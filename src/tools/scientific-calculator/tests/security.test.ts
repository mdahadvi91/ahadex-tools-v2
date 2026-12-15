import { describe, expect, it } from 'vitest';
import { evaluateExpression } from '../engine/index';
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

  it('prevents infinite recursion or overflow on deeply nested or huge calculations', () => {
    try {
      evaluateExpression('10^1000');
      expect.unreachable('Expected OVERFLOW');
    } catch (err) {
      expect(err).toBeInstanceOf(CalculatorEngineError);
      expect((err as CalculatorEngineError).code).toBe('OVERFLOW');
    }
  });
});
