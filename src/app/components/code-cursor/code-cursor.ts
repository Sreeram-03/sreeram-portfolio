import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  selector: 'app-code-cursor',
  imports: [],
  templateUrl: './code-cursor.html',
  styleUrl: './code-cursor.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeCursor {
  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!matchMedia('(pointer: fine)').matches) return;

      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const dot = this.dot().nativeElement;
      const frame = this.frame().nativeElement;
      const root = document.documentElement;
      const events = new AbortController();
      const opts = { signal: events.signal, passive: true };
      let x = 0,
        y = 0,
        fx = 0,
        fy = 0,
        raf = 0;

      const follow = () => {
        const ease = reduced.matches ? 1 : 0.18;
        fx += (x - fx) * ease;
        fy += (y - fy) * ease;
        frame.style.transform = `translate(${fx}px, ${fy}px)`;
        raf = requestAnimationFrame(follow);
      };

      addEventListener(
        'pointermove',
        (e) => {
          x = e.clientX;
          y = e.clientY;
          if (!root.classList.contains('cc-on')) {
            fx = x;
            fy = y;
            root.classList.add('cc-on');
          }
          dot.style.transform = `translate(${x}px, ${y}px)`;
        },
        opts,
      );
      addEventListener(
        'pointerover',
        (e) => {
          const link = (e.target as Element).closest(
            'a, button, [role="button"], [role="tab"], [role="option"]',
          );
          frame.classList.toggle('is-link', !!link);
        },
        opts,
      );
      addEventListener('pointerdown', () => frame.classList.add('is-down'), opts);
      addEventListener('pointerup', () => frame.classList.remove('is-down'), opts);
      root.addEventListener('pointerleave', () => root.classList.remove('cc-on'), opts);
      follow();

      destroyRef.onDestroy(() => {
        events.abort();
        cancelAnimationFrame(raf);
        root.classList.remove('cc-on');
      });
    });
  }
}
