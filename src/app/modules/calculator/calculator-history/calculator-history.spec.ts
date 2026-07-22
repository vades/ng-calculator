import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculatorHistory } from './calculator-history';

describe('CalculatorHistory', () => {
  let component: CalculatorHistory;
  let fixture: ComponentFixture<CalculatorHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculatorHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
