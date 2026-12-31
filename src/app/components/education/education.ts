import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../services/portfolio';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  private readonly portfolio = inject(PortfolioService);
  readonly columns = this.portfolio.educationColumns;
}
