import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { PortfolioService } from '../../../services/portfolio';
import { RevealDirective } from '../../directives/reveal.directive';


interface StackCategoryView {
  title: string;
  iconSvg: SafeHtml;
  items: string[];
}

@Component({
  selector: 'app-stack',
  standalone: true,
  imports:[RevealDirective],
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  private readonly portfolio = inject(PortfolioService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly categories = computed<StackCategoryView[]>(() =>
    this.portfolio.stackCategories().map((cat) => ({
      title: cat.title,
      iconSvg: this.svg(cat.svgPaths),
      items: cat.items,
    })),
  );

  private svg(paths: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`,
    );
  }
}
