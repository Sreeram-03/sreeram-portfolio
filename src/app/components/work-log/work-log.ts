import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio';


@Component({
  selector: 'app-work-log',
  standalone: true,
  templateUrl: './work-log.html',
  styleUrl: './work-log.scss',
})
export class WorkLog {
  private readonly portfolio = inject(PortfolioService);
  readonly roles = this.portfolio.workRoles;
}
