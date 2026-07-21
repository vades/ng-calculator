import { CalculationService } from './calculation.service';

describe('CalculationService (Pure Logic)', () => {
  let service: CalculationService;

  beforeEach(() => {
    service = new CalculationService();
  });

  it('should add numbers correctly', () => {
    expect(service.evaluate('10 + 5')).toBe(15);
  });

  it('should subtract numbers correctly', () => {
    expect(service.evaluate('10 - 5')).toBe(5);
  });

  it('should multiply numbers correctly', () => {
    expect(service.evaluate('10 * 5')).toBe(50);
  });

  it('should divide numbers correctly', () => {
    expect(service.evaluate('10 / 2')).toBe(5);
  });

  it('should respect operator precedence (Multiplication before Addition)', () => {
    // 2 + (3 * 4) = 14
    expect(service.evaluate('2 + 3 * 4')).toBe(14);
  });

  it('should respect parentheses', () => {
    // (2 + 3) * 4 = 20
    expect(service.evaluate('(2 + 3) * 4')).toBe(20);
  });

  it('should handle decimal numbers', () => {
    expect(service.evaluate('2.5 + 2.5')).toBe(5);
  });

  it('should throw an error on division by zero', () => {
    expect(() => service.evaluate('10 / 0')).toThrowError('Division by zero');
  });

  it('should handle complex nested expressions', () => {
    // 3 + 4 * 2 / ( 1 - 5 ) = 3 + 8 / -4 = 3 + -2 = 1
    expect(service.evaluate('3 + 4 * 2 / (1 - 5)')).toBe(1);
  });
});
