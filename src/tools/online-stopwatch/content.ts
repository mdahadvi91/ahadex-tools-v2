/**
 * Authoritative English editorial content, FAQ, limitations, and references
 * for AHADEX Online Stopwatch.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export const HERO = {
  eyebrow: ['Precision Timing Utility', '100% Client-Side', 'Laps + CSV Export'] as const,
  h1: 'Free Online Stopwatch',
  tagline:
    'Track elapsed time with centisecond precision, unlimited lap splits, quickest/slowest lap highlights, keyboard shortcuts, and CSV/TXT export.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Monotonic anti-drift precision',
    'Quickest & slowest lap analysis',
    'One-click CSV & TXT export',
  ] as const,
};

export interface ContentSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Use a Monotonic Browser Stopwatch Instead of Naive Intervals?',
    paragraphs: [
      'Basic JavaScript stopwatches increment a counter inside setInterval(10ms) and suffer severe clock drift whenever your computer dims the display, throttles background tabs, or switches CPU power states. Over a twenty-minute workout or lab experiment, a naive counter can fall behind by seconds.',
      'AHADEX Online Stopwatch calculates elapsed time by comparing performance.now() against your session start timestamp and accumulated pause duration. Even if you switch browser tabs or minimize the window, elapsed time jumps straight to the exact millisecond when you return.',
    ],
    list: [
      'Live centisecond readout (MM:SS.cc and HH:MM:SS.cc) rendered in steady tabular-nums digits.',
      'Dedicated current-lap split counter showing how long the ongoing interval has lasted.',
      'Unlimited lap split recording with automatic quickest (green) and slowest (amber) badges.',
      'Live browser tab title readout, fullscreen display mode, and instant CSV/TXT downloads.',
    ],
  },
  {
    heading: 'Understanding Lap Splits, Cumulative Total Time, and Average Pace',
    paragraphs: [
      'Every time you click Lap (or press L), the stopwatch records two distinct measurements: the Split duration since the previous lap marker, and the Cumulative Total elapsed time from the beginning of your session.',
      'Once at least two laps exist, the analytics strip computes your average split automatically and highlights the quickest and slowest splits—ideal for interval sprints, Rubik’s cube solves, speech rehearsals, and repeatable manufacturing benchmarks.',
    ],
  },
  {
    heading: 'Fast Keyboard Controls for Hands-Free Timing',
    paragraphs: [
      'When timing fast physical runs, lab pours, or slide transitions, reaching for a small mouse target costs fractions of a second. Our stopwatch binds intuitive keyboard shortcuts whenever focus is outside text inputs.',
      'Tap Space to Start or Pause immediately, press L while running to capture a lap split, or press R while paused to clear the clock cleanly back to zero.',
    ],
  },
  {
    heading: 'Exporting Clean Spreadsheets (CSV) and Plain Text Logs',
    paragraphs: [
      'Sports coaches, educators, and software engineers often need a permanent record of split benchmarks without retyping numbers manually. Clicking Export CSV downloads a UTF-8 BOM spreadsheet readable directly by Microsoft Excel, Google Sheets, and LibreOffice Calc.',
      'Formula-injection sanitization guards exported text cells, while Copy Laps and Export TXT give you an instant readable summary containing average, quickest, and slowest lap metrics.',
    ],
  },
  {
    heading: 'Distraction-Free Fullscreen and Browser Tab Title Mode',
    paragraphs: [
      'During classroom quizzes, kitchen prep, or gym workouts across the room, tap Fullscreen to expand the elapsed clock cleanly over the viewport without visual clutter.',
      'Keeping Show in Tab Title enabled surfaces live minutes and seconds right in your browser tab header while you research, code, or read in other windows.',
    ],
  },
  {
    heading: 'Everyday Scenarios Where Split Timing Matters',
    paragraphs: [
      'Measuring individual phases reveals bottlenecks that a single final total hides completely.',
    ],
    list: [
      'Track interval running, swimming laps, or HIIT sets alongside your average recovery pace.',
      'Rehearse keynote talks section-by-section to keep each slide deck chapter on budget.',
      'Measure algorithm, build, or user-task completion times during QA benchmarking.',
      'Time science experiments, roasting stages, or coffee extraction yields consistently.',
    ],
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Press Start or Tap Space',
    body: 'Launch the stopwatch immediately from zero—elapsed centiseconds and the active split counter begin smoothly.',
  },
  {
    step: 2,
    title: 'Capture Laps Anytime',
    body: 'Click Lap (or press L) at each checkpoint to log split time, cumulative total, and fastest/slowest comparisons.',
  },
  {
    step: 3,
    title: 'Pause, Analyze & Export',
    body: 'Pause whenever finished, review average split stats, and copy or export your lap table as CSV or TXT.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Track Athletics & Interval Training',
    body: 'Spot pace consistency immediately with fastest/slowest lap highlights and average split readouts.',
  },
  {
    title: 'Presentation & Speech Rehearsal',
    body: 'Log each presentation section as a lap so you know exactly which chapter runs long.',
  },
  {
    title: 'Study Drills & Mock Test Sections',
    body: 'Measure per-question reading speed and export split logs to CSV to track improvement over weeks.',
  },
  {
    title: 'Lab Experiments & QA Benchmarks',
    body: 'Record repeatable step durations reliably without server latency or distracting ads mid-run.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Monotonic Clock',
    mime: 'performance.now()',
    handling: 'High-resolution microsecond-grade timestamp delta',
    note: 'Immune to background tab interval throttling.',
  },
  {
    name: 'Tabular Display',
    mime: 'MM:SS.cc / HH:MM:SS.cc',
    handling: 'Fixed-width tabular digits prevent layout jitter',
    note: 'Smooth visual readability even in fullscreen.',
  },
  {
    name: 'CSV Export',
    mime: 'text/csv (.csv)',
    handling: 'UTF-8 BOM + RFC 4180 escaping & formula protection',
    note: 'Opens cleanly in Excel and Google Sheets.',
  },
  {
    name: 'TXT Report',
    mime: 'text/plain (.txt)',
    handling: 'Formatted lap list + average/fastest/slowest summary',
    note: 'Ready to paste into notes, chat, or emails.',
  },
] as const;

export const PRIVACY = {
  heading: 'Private In-Memory Session Timing',
  paragraphs: [
    'Every timestamp, recorded lap split, and generated CSV or TXT export stays strictly inside your local browser memory.',
    'Nothing is synced to external analytics clouds, and resetting or closing the tab clears your lap history immediately.',
  ],
};

export const LIMITATIONS = {
  heading: 'Browser Timing Boundaries',
  list: [
    'Display refresh updates on screen every ~33 ms (30+ FPS) while underlying math remains aligned to browser monotonic clocks.',
    'Browser tab titles update roughly every second per browser throttling rules when the tab runs in the background.',
    'If you reload or close the active browser tab, unsaved laps in session memory are cleared unless exported first.',
  ],
};

export const FAQ = [
  {
    question: 'Does this online stopwatch stay accurate if I switch tabs?',
    answer:
      'Yes. Elapsed time is computed from monotonic performance.now() timestamps and accumulated pauses rather than tick counting, so tab switching never introduces drift.',
  },
  {
    question: 'What keyboard shortcuts work with the stopwatch?',
    answer:
      'Press Space to Start or Pause, L while running to record a Lap, and R while paused to Reset back to zero.',
  },
  {
    question: 'What is the difference between Split time and Total time?',
    answer:
      'Split time measures only the duration of that individual lap since the previous checkpoint, while Total time records cumulative elapsed time from start.',
  },
  {
    question: 'How does the stopwatch determine quickest and slowest laps?',
    answer:
      'Once at least two laps are recorded, it compares each lap split duration and highlights the shortest split in green and longest split in amber.',
  },
  {
    question: 'Can I download my recorded lap times into Excel or Google Sheets?',
    answer:
      'Yes. Click Export CSV to download a UTF-8 spreadsheet file containing every lap number, split time, and cumulative total.',
  },
  {
    question: 'Does the stopwatch include a countdown alarm feature?',
    answer:
      'A stopwatch counts upward from zero. If you want a countdown clock with chime alerts, open our companion Online Timer tool.',
  },
  {
    question: 'Can I view the stopwatch across a room on a projector or monitor?',
    answer:
      'Yes. Click Fullscreen to enlarge the centisecond clock cleanly for classroom, gym, or workshop visibility.',
  },
  {
    question: 'Are my recorded session times uploaded anywhere?',
    answer:
      'No. All timing state, lap splits, and exports remain strictly in your device browser memory.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Online Timer', path: '/online-timer/' },
  { label: 'Scientific Calculator', path: '/scientific-calculator/' },
  { label: 'Word Counter', path: '/word-counter/' },
  { label: 'JSON to CSV', path: '/json-to-csv/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'MDN Web Docs – Performance.now() High Resolution Time',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
    note: 'Monotonic sub-millisecond browser clock reference used to prevent timer drift.',
  },
  {
    label: 'MDN Web Docs – Page Visibility API',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API',
    note: 'Specification for resynchronizing display readouts immediately when tabs regain focus.',
  },
] as const;
