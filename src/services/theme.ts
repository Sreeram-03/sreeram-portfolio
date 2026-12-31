import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { STORAGE_KEYS } from '../app/constants/portfolio.constants';
import { ThemeMode } from '../app/models/portfolio.model';


@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  readonly theme = signal<ThemeMode>('dark');

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const saved = localStorage.getItem(STORAGE_KEYS.theme) as ThemeMode | null;
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const initial: ThemeMode = saved ?? (prefersLight ? 'light' : 'dark');
    this.setTheme(initial, false);
  }

  toggle(): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next, true);
  }

  setTheme(mode: ThemeMode, persist = true): void {
    this.theme.set(mode);
    if (!isPlatformBrowser(this.platformId)) return;

    document.documentElement.setAttribute('data-theme', mode);
    if (persist) {
      localStorage.setItem(STORAGE_KEYS.theme, mode);
    }
  }
}
