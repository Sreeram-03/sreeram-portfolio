import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio';


@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  private readonly portfolio = inject(PortfolioService);
  readonly columns = this.portfolio.educationColumns;
}
