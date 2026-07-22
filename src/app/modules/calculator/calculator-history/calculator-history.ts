import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HistoryService } from '@core/services/history.service';

@Component({
  selector: 'app-calculator-history',
  imports: [CommonModule, DatePipe],
  templateUrl: './calculator-history.html',
  styles: ``,
})
export class CalculatorHistory {
  // Inject the service to access the history signal
  public historyService = inject(HistoryService);

  /**
   * Clears the calculation history.
   * Logic is handled inside the service to maintain data integrity.
   */
  clear(): void {
    const confirmed = confirm('Are you sure you want to clear the history?');
    if (confirmed) {
      this.historyService.clearHistory();
    }
  }
}
