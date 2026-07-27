import { Component, OnInit, signal, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CalculationService } from '@core/services/calculation.service';
import { HistoryService } from '@core/services/history.service';

@Component({
  selector: 'app-calculator-tool',
  imports: [ReactiveFormsModule],
  templateUrl: './calculator-tool.html',
  styles: ``,
})
export class CalculatorTool implements OnInit {
  private calcService = inject(CalculationService);
  public historyService = inject(HistoryService);

  expressionControl = new FormControl('');
  liveResult = signal<string | number>('');

  buttons = [
    '(',
    ')',
    'C',
    '/',
    '7',
    '8',
    '9',
    '*',
    '4',
    '5',
    '6',
    '-',
    '1',
    '2',
    '3',
    '+',
    '0',
    '.',
    '', // Empty strings can be used for spacing if needed
  ];

  ngOnInit() {
    this.expressionControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.calculatePreview(value || '');
      });
  }

  onButtonClick(char: string) {
    if (!char) return;
    if (char === 'C') {
      this.expressionControl.setValue('');
      return;
    }
    const current = this.expressionControl.value || '';
    this.expressionControl.setValue(current + char);
  }

  private calculatePreview(expression: string) {
    if (!expression.trim()) {
      this.liveResult.set('');
      return;
    }
    try {
      const result = this.calcService.evaluate(expression);
      this.liveResult.set(Number.isNaN(result) ? '' : result);
    } catch {
      this.liveResult.set('...');
    }
  }

  submitCalculation() {
    const expr = this.expressionControl.value;
    if (!expr) return;

    try {
      const res = this.calcService.evaluate(expr);
      this.historyService.addEntry(expr, res); // <--- Save to History
      this.expressionControl.setValue(res.toString()); // Update input to result
    } catch (e) {
      // Handle error
    }
  }
}
