import { CalculationService } from './src/app/core/services';

const calculator = new CalculationService();

/**
 * Helper to wrap tests in a visual success/fail message
 */
function test(description: string, expression: string, expected: number) {
  try {
    const result = calculator.evaluate(expression);
    if (result === expected) {
      console.log(`✅ PASSED: [${description}] -> "${expression}" = ${result}`);
    } else {
      console.error(`❌ FAILED: [${description}] -> Expected ${expected}, but got ${result}`);
    }
  } catch (error: any) {
    console.error(`❌ ERROR: [${description}] -> ${error.message}`);
  }
}

console.log('--- STARTING CALCULATION LOGIC TESTS ---');

// Test Case 1: Simple Addition
test('Simple Addition', '5 + 5', 10);

// Test Case 2: Operator Precedence (Multiplication before Addition)
test('Precedence (PEMDAS)', '2 + 3 * 4', 14);

// Test Case 3: Parentheses
test('Parentheses', '(2 + 3) * 4', 20);

// Test Case 4: Decimals
test('Decimal Handling', '10.5 / 2', 5.25);

// Test Case 5: Complex Nesting
test('Complex Nesting', '((10 + 5) * 2) / (3 + 3)', 5);

// Test Case 6: Division by Zero (Should throw/catch error)
console.log('\n--- TESTING ERROR HANDLING ---');
try {
  calculator.evaluate('10 / 0');
  console.error('❌ FAILED: Division by zero did not throw an error.');
} catch (e) {
  console.log('✅ PASSED: Division by zero caught correctly.');
}

console.log('--- TESTS COMPLETE ---');
