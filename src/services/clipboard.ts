import { Injectable, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ClipboardService implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly copiedKey = signal<string | null>(null);
  private copyTimeout?: ReturnType<typeof setTimeout>;

  async copy(text: string, key = 'default', resetMs = 2000): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) return false;

    try {
      await navigator.clipboard.writeText(text);
      this.copiedKey.set(key);

      if (this.copyTimeout) {
        clearTimeout(this.copyTimeout);
      }

      this.copyTimeout = setTimeout(() => {
        if (this.copiedKey() === key) {
          this.copiedKey.set(null);
        }
        this.copyTimeout = undefined;
      }, resetMs);

      return true;
    } catch {
      this.copiedKey.set(null);
      return false;
    }
  }

  clear(key?: string): void {
    if (!key || this.copiedKey() === key) {
      this.copiedKey.set(null);
    }
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
      this.copyTimeout = undefined;
    }
  }

  isCopied(key = 'default'): boolean {
    return this.copiedKey() === key;
  }

  ngOnDestroy(): void {
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
    }
  }
}
