import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DEFAULT_PORTFOLIO_DATA } from '../app/constants/portfolio.constants';
import { PortfolioData, HeroHighlight, EndpointItem } from '../app/models/portfolio.model';
import { environment } from '../environments/environment.development';


@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly http = inject(HttpClient);

  private readonly state = signal<PortfolioData>(DEFAULT_PORTFOLIO_DATA);

  readonly meta = computed(() => this.state().meta);
  readonly navItems = computed(() => this.state().navItems);
  readonly stackCategories = computed(() => this.state().stackCategories);
  readonly workRoles = computed(() => this.state().workRoles);
  readonly educationColumns = computed(() => this.state().educationColumns);

  readonly experienceYearsNumeric = computed(() => {
    const { geodisStartYear, geodisStartMonthIndex, internMonths } = this.meta();
    const now = new Date();
    const geodisMonths =
      (now.getFullYear() - geodisStartYear) * 12 +
      (now.getMonth() - geodisStartMonthIndex) +
      1;
    const totalYears = (internMonths + Math.max(geodisMonths, 0)) / 12;
    return totalYears.toFixed(1);
  });

  readonly experienceYearsShort = computed(() => `${this.experienceYearsNumeric()}+`);
  readonly experienceYearsLabel = computed(() => `${this.experienceYearsNumeric()}+ years`);

  readonly heroHighlights = computed<HeroHighlight[]>(() =>
    this.state().heroHighlights.map((item) =>
      item.value === 'dynamic' ? { ...item, value: this.experienceYearsShort() } : item,
    ),
  );

  readonly apiEndpoints = computed<EndpointItem[]>(() =>
    this.state().apiEndpoints.map((ep) =>
      ep.key === 'profile'
        ? {
            ...ep,
            payload: {
              ...ep.payload,
              experience: this.experienceYearsLabel(),
            },
          }
        : ep,
    ),
  );

  private readonly istFormatter = new Intl.DateTimeFormat(environment.locale, {
    timeZone: environment.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  async load(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      const data = await firstValueFrom(
        this.http.get<PortfolioData>(environment.portfolioDataUrl),
      );
      this.state.set(data);
    } catch {
      // Falls back cleanly to DEFAULT_PORTFOLIO_DATA
    }
  }

  getChennaiTime(): string {
    return `${this.istFormatter.format(new Date()).toUpperCase()} IST`;
  }

  scrollToSection(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
