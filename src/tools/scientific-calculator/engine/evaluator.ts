/**
 * Safe zero-eval recursive-descent mathematical expression parser and evaluator.
 * Supports arithmetic, right-associative exponentiation, unary signs, postfix %,
 * postfix ! (0..170), constants (pi, e, ans), implicit multiplication, DEG/RAD
 * trigonometry, logarithms, roots, and IEEE 754 floating-point cleanup.
 */

import { CalculatorEngineError, type AngleMode, type EvaluationResult } from '../types';

type Token =
  | { readonly type: 'number'; readonly value: number }
  | { readonly type: 'ident'; readonly value: string }
  | { readonly type: 'op'; readonly value: '+' | '-' | '*' | '/' | '^' | '%' | '!' }
  | { readonly type: 'lparen' }
  | { readonly type: 'rparen' };

export const MAX_EXPRESSION_LENGTH = 512;
export const MAX_TOKEN_COUNT = 256;
export const MAX_NESTING_DEPTH = 32;

const FUNCTION_NAMES = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'sinh',
  'cosh',
  'tanh',
  'ln',
  'log',
  'log2',
  'sqrt',
  'cbrt',
  'abs',
  'exp',
  'floor',
  'ceil',
  'round',
]);

function normalizeInputSymbols(raw: string): string {
  return raw
    .replaceAll('×', '*')
    .replaceAll('·', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-')
    .replaceAll('–', '-')
    .replaceAll('π', 'pi')
    .replaceAll('√', 'sqrt')
    .trim();
}

export function tokenizeExpression(raw: string): Token[] {
  if (raw.length > MAX_EXPRESSION_LENGTH) {
    throw new CalculatorEngineError(
      'SYNTAX_ERROR',
      `Expression exceeds maximum length of ${MAX_EXPRESSION_LENGTH} characters.`,
    );
  }
  const input = normalizeInputSymbols(raw);
  if (!input) {
    throw new CalculatorEngineError('EMPTY_EXPRESSION', 'Expression is empty.');
  }

  const tokens: Token[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if ((ch >= '0' && ch <= '9') || ch === '.') {
      const start = i;
      let dotCount = 0;
      while (i < input.length && ((input[i] >= '0' && input[i] <= '9') || input[i] === '.')) {
        if (input[i] === '.') {
          dotCount++;
          if (dotCount > 1) {
            throw new CalculatorEngineError('SYNTAX_ERROR', 'Invalid decimal number.');
          }
        }
        i++;
      }
      // Scientific notation e.g. 1.5e-4 or 2E6
      if (i < input.length && (input[i] === 'e' || input[i] === 'E')) {
        const expPos = i;
        let next = i + 1;
        if (next < input.length && (input[next] === '+' || input[next] === '-')) {
          next++;
        }
        if (next < input.length && input[next] >= '0' && input[next] <= '9') {
          while (next < input.length && input[next] >= '0' && input[next] <= '9') {
            next++;
          }
          i = next;
        } else {
          i = expPos;
        }
      }

      const rawNum = input.slice(start, i);
      if (rawNum === '.') {
        throw new CalculatorEngineError('SYNTAX_ERROR', 'Standalone decimal point is invalid.');
      }
      const parsed = Number(rawNum);
      if (!Number.isFinite(parsed)) {
        throw new CalculatorEngineError('OVERFLOW', 'Numeric literal exceeds finite bounds.');
      }
      tokens.push({ type: 'number', value: parsed });
      continue;
    }

    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
      const start = i;
      while (
        i < input.length &&
        ((input[i] >= 'a' && input[i] <= 'z') ||
          (input[i] >= 'A' && input[i] <= 'Z') ||
          (input[i] >= '0' && input[i] <= '9'))
      ) {
        i++;
      }
      const ident = input.slice(start, i).toLowerCase();
      if (ident === 'mod') {
        tokens.push({ type: 'op', value: '%' });
      } else {
        tokens.push({ type: 'ident', value: ident });
      }
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }

    if (
      ch === '+' ||
      ch === '-' ||
      ch === '*' ||
      ch === '/' ||
      ch === '^' ||
      ch === '%' ||
      ch === '!'
    ) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    throw new CalculatorEngineError('UNKNOWN_TOKEN', `Unexpected character "${ch}".`);
  }

  const finalTokens = insertImplicitMultiplication(tokens);
  if (finalTokens.length > MAX_TOKEN_COUNT) {
    throw new CalculatorEngineError(
      'SYNTAX_ERROR',
      `Expression exceeds maximum complexity (${MAX_TOKEN_COUNT} tokens).`,
    );
  }
  return finalTokens;
}

function isValueEndToken(tok: Token): boolean {
  if (tok.type === 'number' || tok.type === 'rparen') return true;
  if (tok.type === 'ident' && !FUNCTION_NAMES.has(tok.value)) return true;
  if (tok.type === 'op' && (tok.value === '!' || tok.value === '%')) return true;
  return false;
}

function isValueStartToken(tok: Token): boolean {
  return tok.type === 'number' || tok.type === 'lparen' || tok.type === 'ident';
}

function insertImplicitMultiplication(rawTokens: readonly Token[]): Token[] {
  const result: Token[] = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const curr = rawTokens[i];
    if (result.length > 0) {
      const prev = result[result.length - 1];
      // Wait: if prev was '%' and next is number/lparen/ident, keep '%' as postfix if followed by op,
      // or treat '%' between values as binary? Wait: in our calculator `%` key means percentage (`/ 100`),
      // while `mod` was mapped to binary `%`? Let's distinguish `%` postfix cleanly:
      // Let's treat `%` strictly as postfix percent (`/ 100`) and keep `mod` distinct if ever used.
      if (isValueEndToken(prev) && isValueStartToken(curr)) {
        result.push({ type: 'op', value: '*' });
      }
    }
    result.push(curr);
  }
  return result;
}

function computeFactorial(n: number): number {
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n) || n > 170) {
    throw new CalculatorEngineError(
      'FACTORIAL_DOMAIN',
      'Factorial requires a non-negative integer between 0 and 170.',
    );
  }
  let acc = 1;
  for (let i = 2; i <= n; i++) {
    acc *= i;
  }
  return acc;
}

function applyMathFunction(name: string, arg: number, angleMode: AngleMode): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;

  switch (name) {
    case 'sin': {
      const val = Math.sin(angleMode === 'DEG' ? toRad(arg) : arg);
      return Math.abs(val) < 1e-12 ? 0 : val;
    }
    case 'cos': {
      const val = Math.cos(angleMode === 'DEG' ? toRad(arg) : arg);
      return Math.abs(val) < 1e-12 ? 0 : val;
    }
    case 'tan': {
      const cosVal = Math.cos(angleMode === 'DEG' ? toRad(arg) : arg);
      if (Math.abs(cosVal) < 1e-12) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'Tangent is undefined at 90 deg + 180k.');
      }
      const val = Math.tan(angleMode === 'DEG' ? toRad(arg) : arg);
      return Math.abs(val) < 1e-12 ? 0 : val;
    }
    case 'asin': {
      if (arg < -1 || arg > 1) {
        throw new CalculatorEngineError(
          'DOMAIN_ERROR',
          'asin() requires an input between -1 and 1.',
        );
      }
      const rad = Math.asin(arg);
      return angleMode === 'DEG' ? toDeg(rad) : rad;
    }
    case 'acos': {
      if (arg < -1 || arg > 1) {
        throw new CalculatorEngineError(
          'DOMAIN_ERROR',
          'acos() requires an input between -1 and 1.',
        );
      }
      const rad = Math.acos(arg);
      return angleMode === 'DEG' ? toDeg(rad) : rad;
    }
    case 'atan': {
      const rad = Math.atan(arg);
      return angleMode === 'DEG' ? toDeg(rad) : rad;
    }
    case 'sinh':
      return Math.sinh(arg);
    case 'cosh':
      return Math.cosh(arg);
    case 'tanh':
      return Math.tanh(arg);
    case 'ln':
      if (arg <= 0) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'ln() requires a positive number.');
      }
      return Math.log(arg);
    case 'log':
      if (arg <= 0) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'log() requires a positive number.');
      }
      return Math.log10(arg);
    case 'log2':
      if (arg <= 0) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'log2() requires a positive number.');
      }
      return Math.log2(arg);
    case 'sqrt':
      if (arg < 0) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'sqrt() requires a non-negative number.');
      }
      return Math.sqrt(arg);
    case 'cbrt':
      return Math.cbrt(arg);
    case 'abs':
      return Math.abs(arg);
    case 'exp':
      return Math.exp(arg);
    case 'floor':
      return Math.floor(arg);
    case 'ceil':
      return Math.ceil(arg);
    case 'round':
      return Math.round(arg);
    default:
      throw new CalculatorEngineError('UNKNOWN_TOKEN', `Unknown function "${name}".`);
  }
}

export function formatCalculatorNumber(value: number): string {
  if (!Number.isFinite(value)) {
    throw new CalculatorEngineError('OVERFLOW', 'Result exceeds finite numeric range.');
  }
  const normalizedZero = Math.abs(value) < 1e-13 ? 0 : value;
  const abs = Math.abs(normalizedZero);

  if (normalizedZero !== 0 && (abs >= 1e12 || abs < 1e-8)) {
    return normalizedZero.toExponential(8).replace(/\.?0+e/, 'e');
  }

  const rounded = Number(normalizedZero.toPrecision(12));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

export function evaluateExpression(
  rawExpression: string,
  options: { readonly angleMode?: AngleMode; readonly ans?: number } = {},
): EvaluationResult {
  const angleMode: AngleMode = options.angleMode ?? 'DEG';
  const ansValue = Number.isFinite(options.ans) ? (options.ans as number) : 0;
  const tokens = tokenizeExpression(rawExpression);
  let pos = 0;
  let nestingDepth = 0;

  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token => tokens[pos++];

  function withDepth<T>(fn: () => T): T {
    nestingDepth++;
    if (nestingDepth > MAX_NESTING_DEPTH) {
      throw new CalculatorEngineError(
        'SYNTAX_ERROR',
        `Expression nesting exceeds maximum depth of ${MAX_NESTING_DEPTH}.`,
      );
    }
    try {
      return fn();
    } finally {
      nestingDepth--;
    }
  }

  function parseExpression(): number {
    let left = parseTerm();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.value !== '+' && next.value !== '-')) break;
      consume();
      const right = parseTerm();
      left = next.value === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.value !== '*' && next.value !== '/')) break;
      consume();
      const right = parseUnary();
      if (next.value === '/') {
        if (right === 0) {
          throw new CalculatorEngineError('DIVIDE_BY_ZERO', 'Cannot divide by zero.');
        }
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary(): number {
    const next = peek();
    if (next && next.type === 'op' && (next.value === '+' || next.value === '-')) {
      consume();
      const operand = withDepth(() => parseUnary());
      return next.value === '-' ? -operand : operand;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    const next = peek();
    if (next && next.type === 'op' && next.value === '^') {
      consume();
      const exponent = withDepth(() => parseUnary());
      const res = Math.pow(base, exponent);
      if (Number.isNaN(res)) {
        throw new CalculatorEngineError('DOMAIN_ERROR', 'Invalid power domain.');
      }
      return res;
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.value !== '!' && next.value !== '%')) break;
      consume();
      if (next.value === '!') {
        val = computeFactorial(val);
      } else {
        val = val / 100;
      }
    }
    return val;
  }

  function parsePrimary(): number {
    const tok = peek();
    if (!tok) {
      throw new CalculatorEngineError('SYNTAX_ERROR', 'Unexpected end of expression.');
    }

    if (tok.type === 'number') {
      consume();
      return tok.value;
    }

    if (tok.type === 'lparen') {
      consume();
      const inner = withDepth(() => parseExpression());
      const close = peek();
      if (!close || close.type !== 'rparen') {
        throw new CalculatorEngineError('UNBALANCED_PARENS', 'Missing closing parenthesis ).');
      }
      consume();
      return inner;
    }

    if (tok.type === 'ident') {
      consume();
      if (tok.value === 'pi') return Math.PI;
      if (tok.value === 'e') return Math.E;
      if (tok.value === 'ans') return ansValue;

      if (FUNCTION_NAMES.has(tok.value)) {
        let arg: number;
        if (peek()?.type === 'lparen') {
          consume();
          arg = withDepth(() => parseExpression());
          const close = peek();
          if (!close || close.type !== 'rparen') {
            throw new CalculatorEngineError('UNBALANCED_PARENS', 'Missing closing parenthesis ).');
          }
          consume();
        } else {
          arg = withDepth(() => parseUnary());
        }
        return applyMathFunction(tok.value, arg, angleMode);
      }

      throw new CalculatorEngineError('UNKNOWN_TOKEN', `Unknown symbol "${tok.value}".`);
    }

    throw new CalculatorEngineError('SYNTAX_ERROR', 'Unexpected operator or parenthesis.');
  }

  const value = parseExpression();
  if (pos < tokens.length) {
    const extra = tokens[pos];
    if (extra.type === 'rparen') {
      throw new CalculatorEngineError('UNBALANCED_PARENS', 'Unexpected closing parenthesis ).');
    }
    throw new CalculatorEngineError('SYNTAX_ERROR', 'Incomplete or invalid expression syntax.');
  }

  const formatted = formatCalculatorNumber(value);
  return {
    expression: rawExpression.trim(),
    value: Number(formatted),
    formatted,
  };
}
