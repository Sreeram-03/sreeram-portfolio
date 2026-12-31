import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  numberAttribute,
} from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective {
  /** Delay in ms, used to stagger cards in a row */
  readonly delay = input(0, { alias: 'appReveal', transform: numberAttribute });

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      el.style.opacity = '0';
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          el.style.opacity = '';
          el.animate(
            [
              { opacity: 0, transform: 'translateY(32px)', filter: 'blur(6px)' },
              { opacity: 1, transform: 'none', filter: 'none' },
            ],
            {
              duration: 600,
              delay: this.delay(),
              easing: 'cubic-bezier(.2,.7,.2,1)',
              fill: 'backwards',
            },
          );
        },
        { threshold: 0.1 },
      );

      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
