/**
 * Interactive Scientific Calculator workspace.
 * Evaluates mathematical expressions via a safe recursive-descent AST parser
 * with DEG/RAD trigonometry, memory registers, ANS recall, keyboard support,
 * and clickable session history.
 */

import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { useLocale } from '../../i18n/context';
import { evaluateExpression, MAX_EXPRESSION_LENGTH } from './engine';
import './styles.css';
import { SCIENTIFIC_CALCULATOR_TRANSLATIONS } from './translations';
import {
  CalculatorEngineError,
  type AngleMode,
  type CalcErrorCode,
  type CalcHistoryItem,
} from './types';

interface KeypadButtonDef {
  readonly label: string;
  readonly insert?: string;
  readonly ariaLabel?: string;
  readonly tone: 'sci' | 'num' | 'op' | 'mem' | 'action' | 'equals';
  readonly action?: 'clear' | 'del' | 'eval' | 'mc' | 'mr' | 'mplus' | 'mminus' | 'ans';
}

const SCIENTIFIC_KEY_ROWS: readonly (readonly KeypadButtonDef[])[] = [
  [
    { label: 'MC', tone: 'mem', action: 'mc', ariaLabel: 'MC — Memory Clear' },
    { label: 'MR', tone: 'mem', action: 'mr', ariaLabel: 'MR — Memory Recall' },
    { label: 'M+', tone: 'mem', action: 'mplus', ariaLabel: 'M+ — Memory Add' },
    { label: 'M-', tone: 'mem', action: 'mminus', ariaLabel: 'M- — Memory Subtract' },
    { label: 'ANS', tone: 'mem', action: 'ans', ariaLabel: 'ANS — Insert last answer' },
  ],
  [
    { label: 'sin', insert: 'sin(', tone: 'sci' },
    { label: 'cos', insert: 'cos(', tone: 'sci' },
    { label: 'tan', insert: 'tan(', tone: 'sci' },
    { label: 'ln', insert: 'ln(', tone: 'sci' },
    { label: 'log', insert: 'log(', tone: 'sci' },
  ],
  [
    { label: 'asin', insert: 'asin(', tone: 'sci' },
    { label: 'acos', insert: 'acos(', tone: 'sci' },
    { label: 'atan', insert: 'atan(', tone: 'sci' },
    { label: 'log2', insert: 'log2(', tone: 'sci' },
    { label: 'exp', insert: 'exp(', tone: 'sci' },
  ],
  [
    { label: '√', insert: 'sqrt(', tone: 'sci', ariaLabel: 'Square root' },
    { label: '∛', insert: 'cbrt(', tone: 'sci', ariaLabel: 'Cube root' },
    { label: 'x²', insert: '^2', tone: 'sci', ariaLabel: 'x² — Square' },
    { label: 'xʸ', insert: '^', tone: 'sci', ariaLabel: 'xʸ — Power' },
    { label: 'n!', insert: '!', tone: 'sci', ariaLabel: 'n! — Factorial' },
  ],
  [
    { label: '(', insert: '(', tone: 'sci' },
    { label: ')', insert: ')', tone: 'sci' },
    { label: 'π', insert: 'pi', tone: 'sci', ariaLabel: 'Pi' },
    { label: 'e', insert: 'e', tone: 'sci', ariaLabel: 'Euler number e' },
    { label: '%', insert: '%', tone: 'sci', ariaLabel: 'Percent' },
  ],
];

const STANDARD_KEY_ROWS: readonly (readonly KeypadButtonDef[])[] = [
  [
    { label: '7', insert: '7', tone: 'num' },
    { label: '8', insert: '8', tone: 'num' },
    { label: '9', insert: '9', tone: 'num' },
    { label: 'DEL', tone: 'action', action: 'del' },
    { label: 'AC', tone: 'action', action: 'clear' },
  ],
  [
    { label: '4', insert: '4', tone: 'num' },
    { label: '5', insert: '5', tone: 'num' },
    { label: '6', insert: '6', tone: 'num' },
    { label: '×', insert: '*', tone: 'op', ariaLabel: 'Multiply' },
    { label: '÷', insert: '/', tone: 'op', ariaLabel: 'Divide' },
  ],
  [
    { label: '1', insert: '1', tone: 'num' },
    { label: '2', insert: '2', tone: 'num' },
    { label: '3', insert: '3', tone: 'num' },
    { label: '+', insert: '+', tone: 'op', ariaLabel: 'Add' },
    { label: '−', insert: '-', tone: 'op', ariaLabel: 'Subtract' },
  ],
  [
    { label: '0', insert: '0', tone: 'num' },
    { label: '.', insert: '.', tone: 'num' },
    { label: '|x|', insert: 'abs(', tone: 'sci', ariaLabel: '|x| — Absolute value' },
    { label: '10ˣ', insert: '10^', tone: 'sci', ariaLabel: '10ˣ — Ten to the power' },
    { label: '=', tone: 'equals', action: 'eval', ariaLabel: 'Evaluate' },
  ],
];

function toneClasses(tone: KeypadButtonDef['tone']): string {
  switch (tone) {
    case 'equals':
      return 'border-brand-700 bg-brand-600 text-white hover:bg-brand-700 shadow-xs';
    case 'action':
      return 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100';
    case 'mem':
      return 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200';
    case 'sci':
      return 'border-[#e6e2d8] bg-[#faf8f5] text-slate-800 hover:border-brand-300 hover:bg-brand-50/60';
    case 'op':
      return 'border-slate-300 bg-slate-100 text-slate-900 hover:bg-slate-200 text-base';
    case 'num':
      return 'border-[#e6e2d8] bg-white text-slate-900 hover:border-brand-300 hover:bg-slate-50 shadow-2xs text-base';
  }
}

export default function Tool() {
  const { locale } = useLocale();
  const t = SCIENTIFIC_CALCULATOR_TRANSLATIONS[locale].tool;

  const [expression, setExpression] = useState('sin(30) + 2^3 * sqrt(9)');
  const [resultText, setResultText] = useState('24.5');
  const [lastAnswer, setLastAnswer] = useState(24.5);
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState<readonly CalcHistoryItem[]>([]);
  const [errorCode, setErrorCode] = useState<CalcErrorCode | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const evaluateCurrent = useCallback(
    (exprOverride?: string, modeOverride?: AngleMode): number | null => {
      const targetExpr = exprOverride ?? expression;
      const activeMode = modeOverride ?? angleMode;
      setErrorCode(null);

      try {
        const solved = evaluateExpression(targetExpr, {
          angleMode: activeMode,
          ans: lastAnswer,
        });
        setResultText(solved.formatted);
        setLastAnswer(solved.value);
        setHistory((prev) => {
          const entry: CalcHistoryItem = {
            id: `${Date.now()}-${prev.length}`,
            expression: solved.expression,
            result: solved.formatted,
            numericValue: solved.value,
            angleMode: activeMode,
          };
          return [entry, ...prev].slice(0, 25);
        });
        return solved.value;
      } catch (err) {
        if (err instanceof CalculatorEngineError) {
          setErrorCode(err.code);
        } else {
          setErrorCode('SYNTAX_ERROR');
        }
        return null;
      }
    },
    [angleMode, expression, lastAnswer],
  );

  const insertToken = useCallback(
    (token: string) => {
      setErrorCode(null);
      const input = inputRef.current;
      if (
        input &&
        typeof input.selectionStart === 'number' &&
        typeof input.selectionEnd === 'number'
      ) {
        const start = input.selectionStart;
        const end = input.selectionEnd;
        const nextExpr = expression.slice(0, start) + token + expression.slice(end);
        setExpression(nextExpr);
        const caret = start + token.length;
        window.requestAnimationFrame(() => {
          input.focus();
          input.setSelectionRange(caret, caret);
        });
      } else {
        setExpression((prev) => prev + token);
      }
    },
    [expression],
  );

  const handleBackspace = useCallback(() => {
    setErrorCode(null);
    const input = inputRef.current;
    if (
      input &&
      typeof input.selectionStart === 'number' &&
      typeof input.selectionEnd === 'number'
    ) {
      const start = input.selectionStart;
      const end = input.selectionEnd;
      if (start !== end) {
        const nextExpr = expression.slice(0, start) + expression.slice(end);
        setExpression(nextExpr);
        window.requestAnimationFrame(() => {
          input.focus();
          input.setSelectionRange(start, start);
        });
        return;
      }
      if (start > 0) {
        const nextExpr = expression.slice(0, start - 1) + expression.slice(start);
        setExpression(nextExpr);
        window.requestAnimationFrame(() => {
          input.focus();
          input.setSelectionRange(start - 1, start - 1);
        });
        return;
      }
    }
    setExpression((prev) => prev.slice(0, -1));
  }, [expression]);

  const handleClearAll = useCallback(() => {
    setExpression('');
    setResultText('0');
    setErrorCode(null);
    inputRef.current?.focus();
  }, []);

  const handleKeypadClick = useCallback(
    (def: KeypadButtonDef) => {
      if (def.action === 'eval') {
        evaluateCurrent();
        return;
      }
      if (def.action === 'clear') {
        handleClearAll();
        return;
      }
      if (def.action === 'del') {
        handleBackspace();
        return;
      }
      if (def.action === 'ans') {
        insertToken('ANS');
        return;
      }
      if (def.action === 'mc') {
        setMemory(0);
        return;
      }
      if (def.action === 'mr') {
        insertToken(String(memory));
        return;
      }
      if (def.action === 'mplus' || def.action === 'mminus') {
        const val = expression.trim() ? evaluateCurrent() : lastAnswer;
        if (val !== null && Number.isFinite(val)) {
          setMemory((prev) => (def.action === 'mplus' ? prev + val : prev - val));
        }
        return;
      }
      if (def.insert) {
        insertToken(def.insert);
      }
    },
    [evaluateCurrent, expression, handleBackspace, handleClearAll, insertToken, lastAnswer, memory],
  );

  const handleInputKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        evaluateCurrent();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleClearAll();
      }
    },
    [evaluateCurrent, handleClearAll],
  );

  const handleCopyResult = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resultText);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      // Clipboard blocked in restricted headless context; no fatal error
    }
  }, [resultText]);

  const handleModeSwitch = useCallback(
    (mode: AngleMode) => {
      setAngleMode(mode);
      if (expression.trim()) {
        evaluateCurrent(expression, mode);
      }
    },
    [evaluateCurrent, expression],
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Main Calculator Chassis */}
        <div className="ahadex-panel-glass rounded-2xl border p-4 sm:p-6">
          {/* Top Mode & Memory Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d8] pb-3.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">{t.angleModeLabel}:</span>
              <div
                className="inline-flex rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-0.5"
                role="group"
                aria-label={t.angleModeLabel}
              >
                <button
                  type="button"
                  onClick={() => handleModeSwitch('DEG')}
                  aria-pressed={angleMode === 'DEG'}
                  className={`min-h-[34px] rounded-md px-3 text-xs font-bold transition-colors ${
                    angleMode === 'DEG'
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.degLabel}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('RAD')}
                  aria-pressed={angleMode === 'RAD'}
                  className={`min-h-[34px] rounded-md px-3 text-xs font-bold transition-colors ${
                    angleMode === 'RAD'
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.radLabel}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {memory !== 0 && (
                <span
                  data-testid="memory-badge"
                  className="sc-display-num inline-flex items-center rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700"
                >
                  {t.memoryIndicatorLabel} = {memory}
                </span>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopyResult}
                data-testid="copy-result-btn"
              >
                {t.copyResultButton}
              </Button>
            </div>
          </div>

          {/* Expression & Result Display */}
          <div className="mt-4 rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-4">
            <label
              htmlFor="calc-expression-input"
              className="block text-xs font-semibold tracking-wide text-slate-600 uppercase"
            >
              {t.expressionLabel}
            </label>
            <input
              ref={inputRef}
              id="calc-expression-input"
              type="text"
              dir="ltr"
              maxLength={MAX_EXPRESSION_LENGTH}
              spellCheck={false}
              autoComplete="off"
              value={expression}
              onChange={(e) => {
                setExpression(e.target.value);
                setErrorCode(null);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder={t.expressionPlaceholder}
              className="sc-display-num mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none sm:text-lg"
            />

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#e6e2d8] pt-3">
              <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                {t.resultLabel} ({angleMode})
              </span>
              <output
                htmlFor="calc-expression-input"
                dir="ltr"
                data-testid="calc-result-output"
                className="sc-display-num font-mono text-2xl font-extrabold break-all text-slate-900 sm:text-3xl"
              >
                {resultText}
              </output>
            </div>
          </div>

          {copiedNotice && (
            <p className="mt-2.5 text-xs font-medium text-emerald-700" role="status">
              {t.toastCopiedResult}
            </p>
          )}

          {errorCode && (
            <div className="mt-3">
              <ErrorMessage title={t.errorTitle} message={t.errorByCode[errorCode]} />
            </div>
          )}

          {/* Scientific Functions Keypad */}
          <div className="mt-4 space-y-2" dir="ltr">
            {SCIENTIFIC_KEY_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-5 gap-2">
                {row.map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    aria-label={btn.ariaLabel}
                    onClick={() => handleKeypadClick(btn)}
                    className={`min-h-[42px] rounded-lg border px-2 py-2 font-mono text-xs font-semibold transition-colors sm:text-sm ${toneClasses(btn.tone)}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="my-2 border-t border-[#e6e2d8]" />

            {STANDARD_KEY_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-5 gap-2">
                {row.map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    aria-label={btn.ariaLabel}
                    onClick={() => handleKeypadClick(btn)}
                    className={`min-h-[46px] rounded-lg border px-2 py-2 font-mono font-bold transition-colors ${toneClasses(btn.tone)}`}
                  >
                    {btn.label === 'AC'
                      ? t.clearAllButton
                      : btn.label === 'DEL'
                        ? t.backspaceButton
                        : btn.label}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>{t.shortcutHint}</span>
            <Button variant="primary" size="sm" onClick={() => evaluateCurrent()}>
              {t.solveButton}
            </Button>
          </div>
        </div>

        {/* Right Column: Clickable Session History */}
        <aside className="ahadex-panel-glass flex flex-col rounded-2xl border p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#e6e2d8] pb-3">
            <h2 className="font-display text-base font-bold text-slate-900">{t.historyHeading}</h2>
            <Button
              variant="secondary"
              size="sm"
              disabled={history.length === 0}
              onClick={() => setHistory([])}
            >
              {t.clearHistoryButton}
            </Button>
          </div>

          {history.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-600">
              {t.historyEmptyHint}
            </p>
          ) : (
            <ul className="mt-3 max-h-[460px] space-y-2.5 overflow-y-auto pe-1">
              {history.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-3 transition-colors hover:border-brand-300"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
                    <span>{item.angleMode}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setExpression(item.expression);
                        setAngleMode(item.angleMode);
                        setErrorCode(null);
                      }}
                      className="text-brand-700 hover:underline"
                    >
                      {t.useExprLabel}
                    </button>
                  </div>
                  <p
                    dir="ltr"
                    className="sc-display-num mt-1 font-mono text-xs break-all text-slate-700"
                  >
                    {item.expression}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[#e6e2d8] pt-1.5">
                    <span
                      dir="ltr"
                      className="sc-display-num font-mono text-sm font-bold text-slate-900"
                    >
                      = {item.result}
                    </span>
                    <button
                      type="button"
                      onClick={() => insertToken(item.result)}
                      className="text-xs font-semibold text-brand-700 hover:underline"
                    >
                      + {t.useResultLabel}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      <ToolNextWorkflow links={t.nextWorkflowLinks} />
    </div>
  );
}
