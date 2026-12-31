import {
  Component,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  ElementRef,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommandAction } from '../../models/portfolio.model';
import { ClipboardService } from '../../../services/clipboard';
import { PortfolioService } from '../../../services/portfolio';
import { ThemeService } from '../../../services/theme';


@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [],
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.scss',
})
export class CommandPalette {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly themeService = inject(ThemeService);
  private readonly clipboard = inject(ClipboardService);
  private readonly portfolio = inject(PortfolioService);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  readonly isOpen = signal(false);
  readonly query = signal('');
  readonly selectedIndex = signal(0);
  readonly emailCopied = computed(() => this.clipboard.isCopied('palette-email'));

  readonly commands = computed<CommandAction[]>(() => {
    const meta = this.portfolio.meta();
    return [
      {
        id: 'nav-exp',
        label: 'Go to /experience (GEODIS & CEWIT)',
        category: 'Navigation',
        shortcut: 'G E',
        run: () => this.portfolio.scrollToSection('experience'),
      },
      {
        id: 'nav-stack',
        label: 'Go to /stack (Angular, .NET 10, Oracle)',
        category: 'Navigation',
        shortcut: 'G S',
        run: () => this.portfolio.scrollToSection('stack'),
      },
      {
        id: 'nav-edu',
        label: 'Go to /education & Awards',
        category: 'Navigation',
        run: () => this.portfolio.scrollToSection('education'),
      },
      {
        id: 'nav-contact',
        label: 'Go to /contact',
        category: 'Navigation',
        run: () => this.portfolio.scrollToSection('contact'),
      },
      {
        id: 'act-resume',
        label: `Download Resume (${meta.resumeFileName})`,
        category: 'Actions',
        shortcut: '↓ PDF',
        run: () => this.downloadResume(),
      },
      {
        id: 'act-email',
        label: this.emailCopied() ? `✓ Email Copied (${meta.email})` : 'Copy Email Address',
        category: 'Actions',
        shortcut: 'C',
        run: () => void this.copyEmail(),
      },
      {
        id: 'act-theme',
        label: 'Toggle Light / Dark Theme',
        category: 'Actions',
        shortcut: 'T',
        run: () => this.themeService.toggle(),
      },
      {
        id: 'soc-linkedin',
        label: 'Open LinkedIn Profile',
        category: 'Social',
        shortcut: '↗',
        run: () => window.open(meta.linkedinUrl, '_blank', 'noopener'),
      },
      {
        id: 'soc-github',
        label: 'Open GitHub Profile (@Sreeram-03)',
        category: 'Social',
        shortcut: '↗',
        run: () => window.open(meta.githubUrl, '_blank', 'noopener'),
      },
    ];
  });

  readonly filteredCommands = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.commands();
    return this.commands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q),
    );
  });

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.isOpen() ? this.close() : this.open();
      return;
    }

    if (!this.isOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const len = this.filteredCommands().length;
      if (len) this.selectedIndex.update((i) => (i + 1) % len);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const len = this.filteredCommands().length;
      if (len) this.selectedIndex.update((i) => (i - 1 + len) % len);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const selected = this.filteredCommands()[this.selectedIndex()];
      if (selected) this.execute(selected);
    }
  }

  open(): void {
    this.isOpen.set(true);
    this.query.set('');
    this.selectedIndex.set(0);
    setTimeout(() => this.searchInput()?.nativeElement.focus(), 0);
  }

  close(): void {
    this.isOpen.set(false);
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.selectedIndex.set(0);
  }

  execute(cmd: CommandAction): void {
    cmd.run();
    if (cmd.id !== 'act-email') {
      this.close();
    }
  }

  private downloadResume(): void {
    const meta = this.portfolio.meta();
    const link = document.createElement('a');
    link.href = meta.resumeUrl;
    link.download = meta.resumeFileName;
    link.click();
  }

  private async copyEmail(): Promise<void> {
    await this.clipboard.copy(this.portfolio.meta().email, 'palette-email', 900);
    setTimeout(() => this.close(), 900);
  }
}
