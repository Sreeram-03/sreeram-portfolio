import { Component, HostListener, OnInit, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { CommandPalette } from './components/command-palette/command-palette';
import { Hero } from './components/hero/hero';
import { Stack } from './components/stack/stack';
import { WorkLog } from './components/work-log/work-log';
import { Education } from './components/education/education';
import { Contact } from './components/contact/contact';
import { PortfolioService } from '../services/portfolio';
import { ThemeService } from '../services/theme';


@Component({
  selector: 'app-root',
  imports: [Navbar, CommandPalette, Hero, Stack, WorkLog, Education, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly themeService = inject(ThemeService);
  private readonly portfolio = inject(PortfolioService);

  private rafPending = false;
  private scrollRafPending = false;

  readonly meta = this.portfolio.meta;
  readonly showScrollTop = signal(false);

  ngOnInit(): void {
    this.themeService.init();

    if (!isPlatformBrowser(this.platformId)) return;

    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  getYear(): number {
    return new Date().getFullYear();
  }

  scrollToTop(event?: Event): void {
    event?.preventDefault();
    this.portfolio.scrollToSection('top');
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId) || this.scrollRafPending) return;

    this.scrollRafPending = true;
    requestAnimationFrame(() => {
      this.showScrollTop.set(window.scrollY > 300);
      this.scrollRafPending = false;
    });
  }

  @HostListener('document:pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId) || this.rafPending) return;

    this.rafPending = true;
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
      this.rafPending = false;
    });
  }

  @HostListener('document:pointerleave')
  onPointerLeave(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.documentElement.style.setProperty('--mouse-x', '-500px');
    document.documentElement.style.setProperty('--mouse-y', '-500px');
  }
}
