import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculatorTool } from './calculator-tool';

describe('CalculatorTool', () => {
  let component: CalculatorTool;
  let fixture: ComponentFixture<CalculatorTool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorTool],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculatorTool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
