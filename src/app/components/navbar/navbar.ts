import {
  Component,
  signal,
  computed,
  output,
  inject,
  PLATFORM_ID,
  HostListener,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio';
import { ThemeService } from '../../../services/theme';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly themeService = inject(ThemeService);
  private readonly portfolio = inject(PortfolioService);

  private observer?: IntersectionObserver;
  private scrollRafPending = false;

  readonly openPalette = output<void>();

  readonly brandName = computed(() => this.portfolio.meta().brandName);
  readonly brandTld = computed(() => this.portfolio.meta().brandTld);
  readonly navItems = this.portfolio.navItems;
  readonly theme = this.themeService.theme;

  readonly menuOpen = signal(false);
  readonly activeSection = signal<string>('top');
  readonly scrollProgress = signal(0);
  readonly isScrolled = signal(false);

  readonly shortcutLabel = computed(() => {
    if (!isPlatformBrowser(this.platformId)) return 'Ctrl+K';
    return /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl+K';
  });

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const sectionIds = ['top', ...this.navItems().map((item) => item.id)];
    this.observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 40) {
          this.activeSection.set('top');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          this.activeSection.set(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.observer?.observe(el);
    });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId) || this.scrollRafPending) return;

    this.scrollRafPending = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      this.isScrolled.set(scrollY > 16);

      if (scrollY < 40) {
        this.activeSection.set('top');
      }

      const doc = document.documentElement;
      const scrollableHeight = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollableHeight > 0 ? Math.min(Math.max(scrollY / scrollableHeight, 0), 1) : 0;
      this.scrollProgress.set(ratio);
      this.scrollRafPending = false;
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  onSelect(id: string): void {
    this.activeSection.set(id);
    this.menuOpen.set(false);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
