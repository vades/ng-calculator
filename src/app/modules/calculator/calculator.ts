import { Component } from '@angular/core';
import { CalculatorTool } from './calculator-tool/calculator-tool';

@Component({
  selector: 'app-calculator',
  imports: [CalculatorTool],
  templateUrl: './calculator.html',
  styles: ``,
})
export class Calculator {}
