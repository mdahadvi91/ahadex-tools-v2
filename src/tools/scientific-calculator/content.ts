/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX Scientific Calculator.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export interface ContentSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export interface FAQItem {
  readonly question: string;
  readonly answer: string;
}

export const HERO = {
  h1: 'Free Scientific Calculator',
  tagline:
    'Evaluate trigonometry, logarithms, exponents, roots, factorials, and multi-step formulas with DEG/RAD switching, memory keys, and clickable history.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Safe zero-eval AST parser',
    'DEG & RAD trigonometry',
    'Clickable history & memory',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Use a Safe Recursive-Descent Expression Calculator?',
    paragraphs: [
      'Typing long homework formulas, physics equations, or financial interest expressions one step at a time on a basic four-function calculator quickly causes bracket mistakes. You want to see the complete formula, verify parentheses balance, and adjust a single exponent without starting over.',
      'AHADEX Scientific Calculator parses your entire mathematical expression using a dedicated recursive-descent tokenizer and syntax evaluator built specifically for math operators. It supports standard PEMDAS order of operations, implicit multiplication such as 2pi or 3(4+5), right-associative powers (2^3^2), and clean floating-point rounding.',
    ],
    list: [
      'Trigonometric and inverse functions: sin, cos, tan, asin, acos, atan, plus hyperbolic sinh, cosh, and tanh.',
      'Logarithmic and exponential operations: base-10 log, natural ln, log2, e^x, x^2, x^y, sqrt, and cbrt.',
      'Domain-safe factorial (n! from 0 to 170), percentage conversion (%), mathematical pi, Euler e, and ANS recall.',
      'Memory registers (MC, MR, M+, M-) paired with an interactive clickable history tape.',
    ],
  },
  {
    heading: 'DEG vs RAD Angle Modes Explained Clearly',
    paragraphs: [
      'One of the most frequent sources of exam errors in trigonometry is evaluating angles in the wrong unit. When DEG mode is active, inputs to sin, cos, and tan are treated as degrees (for example, sin(30) returns 0.5 and cos(90) returns exactly 0), while inverse functions asin, acos, and atan return degrees.',
      'Switching the angle toggle to RAD interprets trigonometric arguments in radians so sin(pi/6) equals 0.5 and cos(pi) equals -1. Each entry saved in the calculation history remembers whether it ran under DEG or RAD so you can review past steps confidently.',
    ],
  },
  {
    heading: 'Floating-Point Precision Cleanup and Asymptote Checks',
    paragraphs: [
      'Raw IEEE 754 binary arithmetic in standard computers often prints awkward artifacts like 0.1 + 0.2 = 0.30000000000000004 or sin(180°) = 1.2246467991473532e-16. Our formatter normalizes near-zero trigonometric residuals cleanly and trims rounding dust to deliver human-readable scientific answers.',
      'Just as importantly, out-of-domain asymptotes such as tan(90°), division by zero, negative square roots, logarithms of zero or negative values, and non-integer factorials raise explicit domain error banners instead of displaying confusing nonsense values.',
    ],
  },
  {
    heading: 'Keyboard Shortcuts, Clickable History Tape, and Memory Registers',
    paragraphs: [
      'Desktop users can type expressions rapidly using standard number keys, arithmetic keys (+, -, *, /, ^), parentheses, Enter to solve, Backspace to trim a character, and Escape to clear all. You can also mix keyboard typing with mouse clicks for functions such as sqrt( or ln(.',
      'Every solved equation appears in the History Tape on the side. Clicking any prior row restores either its original expression or its numerical value back into the input line, and clicking ANS inserts your most recent calculated result automatically.',
    ],
  },
  {
    heading: 'Privacy-First Local Calculation Without Remote Logging',
    paragraphs: [
      'Engineering estimates, tuition budgets, payroll formulas, and lab measurements never need to travel over the network just to solve an equation. All expression tokenizing, calculation history, and memory storage stay strictly inside your browser tab memory.',
      'Reloading or clicking Clear resets volatile session history immediately with zero telemetry or cloud syncing.',
    ],
  },
  {
    heading: 'Quick Examples of Supported Mathematical Formulas',
    paragraphs: [
      'You can enter nested expressions, constants, and functions together on a single line just like on a physical engineering calculator.',
    ],
    list: [
      'Right triangle hypotenuse: sqrt(3^2 + 4^2) = 5',
      'Trigonometry in DEG mode: sin(30) + cos(60) = 1',
      'Compound growth factor: 1000 * (1 + 0.08)^5 = 1469.3280768',
      'Combinatorics factorial ratio: 8! / (3! * 5!) = 56',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Enter Numbers & Scientific Functions',
    body: 'Click keypad buttons or type formulas directly using keyboard shortcuts, including sin(), cos(), log(), ln(), sqrt(), powers (^), and constants.',
  },
  {
    step: 2,
    title: 'Select DEG or RAD Angle Mode',
    body: 'Verify the DEG/RAD indicator before solving trigonometry, inverse trig, or radian-based engineering equations.',
  },
  {
    step: 3,
    title: 'Solve, Store Memory & Reuse History',
    body: 'Press = or Enter to evaluate safely, store values via M+/M-/MR, recall ANS, or click past equations in the history tape.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'High School & University Math',
    body: 'Solve algebra, trigonometry, logarithm identities, and permutations quickly with clear bracket visibility.',
  },
  {
    title: 'Physics & Electrical Engineering',
    body: 'Switch seamlessly between degrees and radians for wave phase, projectile kinematics, and decibel ratios.',
  },
  {
    title: 'Statistics & Probability Ratios',
    body: 'Compute integer factorials up to 170! alongside exponential growth and natural logarithm factors.',
  },
  {
    title: 'Finance & Multi-Step Budgeting',
    body: 'Accumulate sub-totals in memory (M+ / M-) and inspect every intermediate equation in the history tape.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Arithmetic & Powers',
    mime: '+ − × ÷ ^ % ()',
    handling: 'Standard PEMDAS precedence with implicit multiplication',
    note: 'Supports right-associative exponentiation and nested parentheses.',
  },
  {
    name: 'Trigonometry & Inverse',
    mime: 'sin / cos / tan / asin / acos / atan',
    handling: 'DEG and RAD conversion with asymptote checks',
    note: 'Clean zero output for sin(180°)/cos(90°) and clear error at tan(90°).',
  },
  {
    name: 'Logarithms & Roots',
    mime: 'log / ln / log2 / sqrt / cbrt / exp',
    handling: 'Strict positive/non-negative domain validation',
    note: 'Catches invalid domains clearly without NaN propagation.',
  },
  {
    name: 'Memory & Tape',
    mime: 'MC / MR / M+ / M- / ANS',
    handling: 'Session-local numeric register & 25-entry history',
    note: 'Click any past result or expression to insert it into new calculations.',
  },
] as const;

export const PRIVACY = {
  heading: 'Strict Browser-Only Execution & Zero Expression Logging',
  paragraphs: [
    'Every expression is tokenized and evaluated locally using our deterministic recursive-descent math parser in TypeScript. No remote API or dynamic script injection is ever invoked.',
    'Calculation history and M+/M- memory values live exclusively in your current browser tab and vanish when cleared or closed.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Mathematical & Numeric Boundaries',
  list: [
    'Standard IEEE 754 double-precision floating-point numbers handle magnitudes up to roughly 1.79e308; factorials above 170! overflow finite IEEE doubles and return an explicit range message.',
    'The calculator operates on real numbers (complex/imaginary numbers like sqrt(-1) return a domain error rather than i notation).',
    'Symbolic calculus integration, graphing plots, and matrix algebra are outside the scope of this fast numeric scientific calculator.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Does AHADEX Scientific Calculator handle order of operations (PEMDAS) correctly?',
    answer:
      'Yes. Parentheses evaluate first, followed by postfix factorials/percentages, right-associative exponents (^), unary signs, multiplication/division, and addition/subtraction.',
  },
  {
    question: 'How do I switch between Degrees (DEG) and Radians (RAD)?',
    answer:
      'Use the DEG / RAD toggle at the top of the calculator panel. The active mode applies to sin, cos, tan, and inverse functions asin, acos, and atan.',
  },
  {
    question: 'Why does sin(180) equal 0 instead of a tiny 1e-16 scientific number?',
    answer:
      'Raw IEEE binary floating-point math produces tiny rounding dust near multiples of pi. AHADEX normalizes sub-1e-12 trigonometric residuals to clean exact zero.',
  },
  {
    question: 'What happens if I enter tan(90) in DEG mode or divide by zero?',
    answer:
      'Instead of showing an inaccurate huge float or Infinity, the calculator catches the mathematical asymptote and displays a clear domain or divide-by-zero message.',
  },
  {
    question: 'How do ANS and the Memory buttons (MC, MR, M+, M-) work?',
    answer:
      'ANS inserts your most recently solved result into the current formula. M+ adds the active result to memory, M- subtracts from memory, MR recalls the stored memory value, and MC clears memory to zero.',
  },
  {
    question: 'Can I reuse calculations from my history tape?',
    answer:
      'Yes. Click any entry in the History Tape panel to reload its expression or insert its answer straight back into the display.',
  },
  {
    question: 'What is the largest factorial (n!) the calculator can compute?',
    answer:
      'You can calculate exact IEEE double factorials for any non-negative integer from 0! up to 170!. Inputs above 170 or negative decimals trigger a clear domain notice.',
  },
  {
    question: 'Are my formulas or calculation history sent to an external server?',
    answer:
      'No. All math parsing runs locally inside your browser without dynamic code injection or external API requests.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Online Timer', path: '/online-timer/' },
  { label: 'Online Stopwatch', path: '/online-stopwatch/' },
  { label: 'Word Counter', path: '/word-counter/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'IEEE 754 Standard for Floating-Point Arithmetic (ECMA-262 Number)',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number',
    note: 'Double-precision binary arithmetic specification and safe finite bounds.',
  },
  {
    label: 'MDN Web Docs – Standard Math Functions & Trigonometry',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math',
    note: 'Reference documentation for trigonometric, logarithmic, and exponential math primitives.',
  },
] as const;
