import { Component, computed, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio';
import { ClipboardService } from '../../../services/clipboard';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly portfolio = inject(PortfolioService);
  private readonly clipboard = inject(ClipboardService);

  readonly email = computed(() => this.portfolio.meta().email);
  readonly linkedinUrl = computed(() => this.portfolio.meta().linkedinUrl);
  readonly githubUrl = computed(() => this.portfolio.meta().githubUrl);
  readonly resumeUrl = computed(() => this.portfolio.meta().resumeUrl);
  readonly copied = computed(() => this.clipboard.isCopied('contact-email'));

  copyEmail(): void {
    void this.clipboard.copy(this.email(), 'contact-email', 2000);
  }
}
