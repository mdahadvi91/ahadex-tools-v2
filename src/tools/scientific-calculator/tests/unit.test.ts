import { describe, expect, it } from 'vitest';
import { evaluateExpression } from '../engine/index';
import { CalculatorEngineError } from '../types';

describe('Scientific Calculator Engine Unit Tests', () => {
  it('honors PEMDAS, powers, and implicit multiplication', () => {
    expect(evaluateExpression('2 + 3 * 4^2').formatted).toBe('50');
    expect(evaluateExpression('2(3 + 4)').formatted).toBe('14');
    // Right-associative exponentiation: 2^(3^2) = 512
    expect(evaluateExpression('2^3^2').formatted).toBe('512');
  });

  it('supports DEG vs RAD trigonometry and IEEE float cleanup', () => {
    expect(evaluateExpression('sin(30) + cos(60)', { angleMode: 'DEG' }).formatted).toBe('1');
    expect(evaluateExpression('sin(180)', { angleMode: 'DEG' }).formatted).toBe('0');
    expect(evaluateExpression('sin(pi / 6)', { angleMode: 'RAD' }).formatted).toBe('0.5');
    expect(evaluateExpression('asin(0.5)', { angleMode: 'DEG' }).formatted).toBe('30');
  });

  it('supports logs, roots, factorials, percentages, and ANS', () => {
    expect(evaluateExpression('log(1000) + ln(e) + sqrt(81) - cbrt(27)').formatted).toBe('10');
    expect(evaluateExpression('5! / (3! * 2!)').formatted).toBe('10');
    expect(evaluateExpression('200 * 15% + ANS', { ans: 10 }).formatted).toBe('40');
  });

  it('enforces domain checks and rejects malformed input cleanly', () => {
    expect(() => evaluateExpression('10 / 0')).toThrowError(CalculatorEngineError);
    expect(() => evaluateExpression('tan(90)', { angleMode: 'DEG' })).toThrowError(
      CalculatorEngineError,
    );
    expect(() => evaluateExpression('sqrt(-4)')).toThrowError(CalculatorEngineError);
    expect(() => evaluateExpression('171!')).toThrowError(CalculatorEngineError);
    expect(() => evaluateExpression('(2 + 3')).toThrowError(CalculatorEngineError);
  });
});
