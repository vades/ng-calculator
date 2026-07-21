/**
 * CalculationService.ts
 * Framework-independent logic for parsing and calculating arithmetic expressions.
 */

export class CalculationService {
  private operators: Record<string, { precedence: number; assoc: 'L' | 'R' }> = {
    '+': { precedence: 2, assoc: 'L' },
    '-': { precedence: 2, assoc: 'L' },
    '*': { precedence: 3, assoc: 'L' },
    '/': { precedence: 3, assoc: 'L' },
  };

  /**
   * Main entry point: Evaluates a string expression
   */
  public evaluate(expression: string): number {
    const tokens = this.tokenize(expression);
    const rpn = this.shuntingYard(tokens);
    return this.evaluateRPN(rpn);
  }

  // Basic Math Functions
  public add(a: number, b: number): number {
    return a + b;
  }
  public subtract(a: number, b: number): number {
    return a - b;
  }
  public multiply(a: number, b: number): number {
    return a * b;
  }
  public divide(a: number, b: number): number {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }

  /**
   * Breaks string into numbers, operators, and parentheses
   */
  private tokenize(expression: string): string[] {
    // Regex matches numbers (including decimals) or operators/parentheses
    const regex = /\d+(\.\d+)?|[+\-*/()]/g;
    return expression.replace(/\s+/g, '').match(regex) || [];
  }

  /**
   * Shunting-yard Algorithm: Infix -> Postfix (RPN)
   */
  private shuntingYard(tokens: string[]): string[] {
    const outputQueue: string[] = [];
    const operatorStack: string[] = [];

    for (const token of tokens) {
      if (!isNaN(parseFloat(token))) {
        outputQueue.push(token);
      } else if (token === '(') {
        operatorStack.push(token);
      } else if (token === ')') {
        while (operatorStack.length && operatorStack[operatorStack.length - 1] !== '(') {
          outputQueue.push(operatorStack.pop()!);
        }
        operatorStack.pop(); // Remove '('
      } else {
        // Token is an operator
        while (
          operatorStack.length &&
          operatorStack[operatorStack.length - 1] !== '(' &&
          this.operators[operatorStack[operatorStack.length - 1]].precedence >=
            this.operators[token].precedence
        ) {
          outputQueue.push(operatorStack.pop()!);
        }
        operatorStack.push(token);
      }
    }

    while (operatorStack.length) {
      outputQueue.push(operatorStack.pop()!);
    }

    return outputQueue;
  }

  /**
   * Evaluates Postfix (RPN) expression
   */
  private evaluateRPN(tokens: string[]): number {
    const stack: number[] = [];

    for (const token of tokens) {
      if (!isNaN(parseFloat(token))) {
        stack.push(parseFloat(token));
      } else {
        const b = stack.pop()!;
        const a = stack.pop()!;
        switch (token) {
          case '+':
            stack.push(this.add(a, b));
            break;
          case '-':
            stack.push(this.subtract(a, b));
            break;
          case '*':
            stack.push(this.multiply(a, b));
            break;
          case '/':
            stack.push(this.divide(a, b));
            break;
        }
      }
    }

    return stack[0];
  }
}
