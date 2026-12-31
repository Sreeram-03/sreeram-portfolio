import {
  Component,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
  computed,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiConsole } from '../api-console/api-console';
import { PortfolioService } from '../../../services/portfolio';


@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ApiConsole],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly portfolio = inject(PortfolioService);
  private clockInterval?: ReturnType<typeof setInterval>;
  private roleInterval?: ReturnType<typeof setInterval>;

  readonly meta = this.portfolio.meta;
  readonly highlights = this.portfolio.heroHighlights;
  readonly experienceYears = this.portfolio.experienceYearsShort;

  readonly roleIndex = signal(0);
  readonly activeRoleLabel = computed(() => {
    const labels = this.meta().roleLabels;
    return labels[this.roleIndex() % labels.length] ?? '';
  });
  readonly chennaiTime = signal<string>('');

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.updateClock();
    this.clockInterval = setInterval(() => this.updateClock(), 15_000);
    this.roleInterval = setInterval(() => {
      const len = this.meta().roleLabels.length;
      if (len > 0) {
        this.roleIndex.update((i) => (i + 1) % len);
      }
    }, 3500);
  }

  private updateClock(): void {
    this.chennaiTime.set(this.portfolio.getChennaiTime());
  }

  ngOnDestroy(): void {
    if (this.clockInterval) clearInterval(this.clockInterval);
    if (this.roleInterval) clearInterval(this.roleInterval);
  }
}
