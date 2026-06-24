import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-service-stats',
  standalone: true,
  templateUrl: './service-stats.html',
  styleUrl: './service-stats.css'
})
export class ServiceStatsComponent {
  totalServices = input.required<number>();
  totalCost = input.required<number>();

  clearSearch = output<void>();

  onClearSearch() {
    this.clearSearch.emit();
  }
}