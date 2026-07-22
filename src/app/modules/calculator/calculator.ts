import { Component } from '@angular/core';
import { CalculatorTool } from './calculator-tool/calculator-tool';
import { CalculatorHistory } from './calculator-history/calculator-history';

@Component({
  selector: 'app-calculator',
  imports: [CalculatorTool, CalculatorHistory],
  templateUrl: './calculator.html',
  styles: ``,
})
export class Calculator {}
