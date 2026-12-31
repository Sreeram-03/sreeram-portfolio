import { Component, computed, signal, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { EndpointKey } from '../../models/portfolio.model';
import { PortfolioService } from '../../../services/portfolio';
import { ClipboardService } from '../../../services/clipboard';


@Component({
  selector: 'app-api-console',
  standalone: true,
  imports: [],
  templateUrl: './api-console.html',
  styleUrl: './api-console.scss',
})
export class ApiConsole {
  private readonly portfolio = inject(PortfolioService);
  private readonly clipboard = inject(ClipboardService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly endpoints = this.portfolio.apiEndpoints;
  readonly activeTab = signal<EndpointKey>('profile');
  readonly copied = computed(() => this.clipboard.isCopied('api-console'));

  readonly current = computed(
    () =>
      this.endpoints().find((endpoint) => endpoint.key === this.activeTab()) ??
      this.endpoints()[0],
  );

  readonly highlightedJson = computed<SafeHtml>(() => {
    const entries = Object.entries(this.current().payload);
    const lines: string[] = ['<span class="p">{</span>'];

    entries.forEach(([key, value], index) => {
      const comma = index < entries.length - 1 ? '<span class="p">,</span>' : '';

      if (Array.isArray(value)) {
        lines.push(
          `  <span class="k">"${key}"</span><span class="p">: </span><span class="p">[</span>`,
        );
        value.forEach((item, itemIdx) => {
          const itemComma = itemIdx < value.length - 1 ? '<span class="p">,</span>' : '';
          lines.push(`    <span class="s">"${item}"</span>${itemComma}`);
        });
        lines.push(`  <span class="p">]</span>${comma}`);
      } else {
        lines.push(
          `  <span class="k">"${key}"</span><span class="p">: </span><span class="s">"${value}"</span>${comma}`,
        );
      }
    });

    lines.push('<span class="p">}</span> <span class="cursor" aria-hidden="true"></span>');
    return this.sanitizer.bypassSecurityTrustHtml(lines.join('\n'));
  });

  selectTab(key: EndpointKey): void {
    this.activeTab.set(key);
    this.clipboard.clear('api-console');
  }

  copyResponse(): void {
    void this.clipboard.copy(
      JSON.stringify(this.current().payload, null, 2),
      'api-console',
      1600,
    );
  }
}
