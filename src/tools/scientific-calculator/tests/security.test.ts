import { describe, expect, it } from 'vitest';
import {
  evaluateExpression,
  MAX_EXPRESSION_LENGTH,
  MAX_NESTING_DEPTH,
  MAX_TOKEN_COUNT,
} from '../engine/index';
import { CalculatorEngineError } from '../types';

describe('scientific-calculator Security & Parser Safety Guardrails', () => {
  it('rejects arbitrary identifier injection via strict allowlisted parser', () => {
    for (const unsafeInput of [
      'window.location',
      'document.cookie',
      'globalThis.process',
      'alert(1)',
    ]) {
      expect(() => evaluateExpression(unsafeInput)).toThrowError(CalculatorEngineError);
    }
  });

  it('throws OVERFLOW on huge numeric results like 10^1000', () => {
    try {
      evaluateExpression('10^1000');
      expect.unreachable('Expected OVERFLOW');
    } catch (err) {
      expect(err).toBeInstanceOf(CalculatorEngineError);
      expect((err as CalculatorEngineError).code).toBe('OVERFLOW');
    }
  });

  it('enforces max expression length, token count, and recursion nesting depth', () => {
    // 1. Over-length expression
    const tooLong = '1+'.repeat(Math.ceil(MAX_EXPRESSION_LENGTH / 2)) + '1';
    expect(() => evaluateExpression(tooLong)).toThrowError(CalculatorEngineError);

    // 2. Excessive token count within character limit
    const tooManyTokens = '1+'.repeat(Math.floor(MAX_TOKEN_COUNT / 2) + 5) + '1';
    expect(tooManyTokens.length).toBeLessThanOrEqual(MAX_EXPRESSION_LENGTH);
    expect(() => evaluateExpression(tooManyTokens)).toThrowError(CalculatorEngineError);

    // 3. Deeply nested parentheses
    const deepParens = `${'('.repeat(MAX_NESTING_DEPTH + 4)}1${')'.repeat(MAX_NESTING_DEPTH + 4)}`;
    expect(() => evaluateExpression(deepParens)).toThrowError(CalculatorEngineError);

    // 4. Deeply nested unary operators
    const deepUnary = `${'-'.repeat(MAX_NESTING_DEPTH + 5)}1`;
    expect(() => evaluateExpression(deepUnary)).toThrowError(CalculatorEngineError);

    // 5. Deeply nested function calls
    const deepFuncs = `${'sin('.repeat(MAX_NESTING_DEPTH + 2)}1${')'.repeat(MAX_NESTING_DEPTH + 2)}`;
    expect(() => evaluateExpression(deepFuncs)).toThrowError(CalculatorEngineError);

    // Valid moderate nesting still evaluates accurately
    expect(evaluateExpression('((((2+3))))').value).toBe(5);
  });
});
