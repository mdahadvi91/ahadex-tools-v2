/**
 * Type contracts for AHADEX Scientific Calculator.
 */

export type AngleMode = 'DEG' | 'RAD';

export type CalcErrorCode =
  | 'EMPTY_EXPRESSION'
  | 'SYNTAX_ERROR'
  | 'UNBALANCED_PARENS'
  | 'UNKNOWN_TOKEN'
  | 'DIVIDE_BY_ZERO'
  | 'DOMAIN_ERROR'
  | 'FACTORIAL_DOMAIN'
  | 'OVERFLOW';

export class CalculatorEngineError extends Error {
  readonly code: CalcErrorCode;

  constructor(code: CalcErrorCode, message: string) {
    super(message);
    this.name = 'CalculatorEngineError';
    this.code = code;
  }
}

export interface EvaluationResult {
  readonly expression: string;
  readonly value: number;
  readonly formatted: string;
}

export interface CalcHistoryItem {
  readonly id: string;
  readonly expression: string;
  readonly result: string;
  readonly numericValue: number;
  readonly angleMode: AngleMode;
}
