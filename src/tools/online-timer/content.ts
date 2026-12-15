/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX Online Timer.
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
  h1: 'Free Online Timer',
  tagline:
    'Run an accurate countdown clock with quick presets, custom hours, minutes, seconds, live tab title updates, and Web Audio chime alerts.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Drift-free monotonic timing',
    'Zero external audio tracking',
    'Fullscreen focus mode',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Use a Monotonic Browser Countdown Timer?',
    paragraphs: [
      'Many basic web countdown scripts subtract one second inside a fixed 1000-millisecond interval counter. When you switch to another browser tab, put a laptop under heavy load, or minimize a window, modern browsers throttle background JavaScript timers to save battery power, causing naive timers to finish minutes late.',
      'AHADEX Online Timer prevents timing drift by anchoring every running countdown to a target completion timestamp measured via high-resolution monotonic browser clocks. Whenever your tab becomes active again or refreshes a tick, the timer calculates the exact remaining milliseconds against the target deadline rather than assuming every frame took exactly 1,000 ms.',
    ],
    list: [
      'Instant one-click presets for 1, 3, 5, 10, 15, 25 (Pomodoro), 45, and 60 minutes.',
      'Custom hours, minutes, and seconds inputs up to 99 hours, 59 minutes, and 59 seconds.',
      'Built-in Web Audio synthesis offering Gentle Chime, Classic Beep, and Soft Bell alerts with volume and mute controls.',
      'Optional live remaining countdown inside the browser tab title so you can monitor progress from other tabs.',
    ],
  },
  {
    heading: 'Study Focus, Pomodoro Blocks, Cooking, and Interval Workflows',
    paragraphs: [
      'Timeboxing works across dozens of daily routines without requiring heavy desktop apps or mobile lock-screen distractions. Students frequently set the 25-minute Pomodoro preset with a custom label such as "Physics Chapter 4" followed by a 5-minute rest countdown to stay consistent during exam preparation.',
      'In kitchens, classrooms, workshops, and remote meetings, you can switch into Fullscreen Focus Mode for clear visibility across the room, test your chosen speaker volume beforehand with Test Sound, and tap +1m or +5m while the clock is running whenever a task needs extra time.',
    ],
  },
  {
    heading: 'How Web Audio Synthesis Generates Alarms Without External Files',
    paragraphs: [
      'Instead of downloading third-party MP3 sound clips from remote content networks, AHADEX Online Timer synthesizes gentle harmonic waveforms directly inside your browser using the standard Web Audio API. Choosing Gentle Chime, Classic Beep, or Soft Bell triggers multi-note oscillator envelopes tuned at clear, audible frequencies.',
      'Because browsers restrict unprompted audio playback before user interaction, pressing Start, Test Sound, or any preset unlocks local audio context permissions smoothly. If you work in a library or shared office, toggling Mute switches the completion feedback to clean visual banner alerts.',
    ],
  },
  {
    heading: 'Keyboard Shortcuts and Focus Mode Best Practices',
    paragraphs: [
      'Fast keyboard controls keep study and lab workflows smooth when you do not want to reach for a trackpad. Pressing the Spacebar toggles Start and Pause whenever focus is outside text or number fields, while pressing R resets the countdown cleanly back to your configured duration.',
      'Turning on Live Tab Title displays the active MM:SS or HH:MM:SS clock beside your timer label inside the browser tab strip. You can also opt in to native browser completion notifications when granted permission, giving both audible and desktop pop-up reminders.',
    ],
  },
  {
    heading: 'Privacy-First Local Timing With Zero Server Telemetry',
    paragraphs: [
      'Timer schedules, study task labels, and work interval lengths reveal personal habits and daily routines. AHADEX keeps every timer label, duration adjustment, and alarm preference strictly inside volatile tab memory without writing your task schedule to remote databases.',
      'Once the page finishes loading in your browser, countdown calculations, progress animation, and Web Audio synthesis execute purely on your device, though reliable long-duration alarms still assume your computer remains awake rather than entering deep system sleep.',
    ],
  },
  {
    heading: 'Troubleshooting Browser Sound and Background Tab Behavior',
    paragraphs: [
      'If a countdown finishes quietly on desktop or mobile, verify three common operating system controls before blaming the browser tab. Ensure system speaker output is unmuted, confirm the timer Mute switch is off with volume above 20 percent, and tap Test Sound once before leaving the tab.',
    ],
    list: [
      'Mobile screen lock behavior: iOS Safari and Android Chrome may suspend JavaScript timers when the device screen locks completely; keep the display awake for critical timed sessions.',
      'Background tab chime timing: Browsers occasionally delay Web Audio playback in minimized tabs until foregrounded, though the countdown deadline itself remains drift-free.',
      'System Do Not Disturb mode: Desktop Focus Assist or Do Not Disturb settings suppress pop-up browser notifications even when permission is granted.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Choose a Preset or Enter Custom Time',
    body: 'Tap a quick preset such as 5m or 25m, or type exact hours, minutes, and seconds along with an optional timer label.',
  },
  {
    step: 2,
    title: 'Pick Alarm Tone & Display Options',
    body: 'Select Gentle Chime, Classic Beep, or Soft Bell, adjust volume or mute, and preview your sound with Test Sound.',
  },
  {
    step: 3,
    title: 'Run, Pause, Extend, or Enter Focus View',
    body: 'Start the countdown, add +1m or +5m on the fly if needed, monitor progress in your browser tab title, and reset anytime.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Pomodoro & Exam Study Blocks',
    body: 'Alternate 25-minute deep study intervals with 5-minute recovery timers without installing phone apps that pull you into notifications.',
  },
  {
    title: 'Presentations & Meeting Timekeeping',
    body: 'Use Fullscreen Focus Mode during team standups, workshops, and student speeches so speakers can pace talks at a glance.',
  },
  {
    title: 'Cooking, Baking & Brewing',
    body: 'Set quick kitchen timers with custom labels like "Tea Steep" or "Sourdough Proof" and add +1m without restarting from zero.',
  },
  {
    title: 'Workouts & Mobility Rest Sets',
    body: 'Count down plank holds, stretching intervals, and recovery breaks using clear high-contrast digits and crisp audible tones.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Countdown Precision',
    mime: 'performance.now()',
    handling: 'Monotonic target timestamp diffing',
    note: 'Eliminates cumulative setInterval drift across background tab switches.',
  },
  {
    name: 'Maximum Duration',
    mime: '99:59:59',
    handling: 'Hours (0–99), Minutes (0–59), Seconds (0–59)',
    note: 'Supports short seconds drills up to multi-day lab or study marathons.',
  },
  {
    name: 'Audio Alarm Engine',
    mime: 'Web Audio API',
    handling: 'Synthesized Gentle Chime, Classic Beep, Soft Bell',
    note: 'Zero external audio file downloads; instant volume slider and mute control.',
  },
  {
    name: 'Tab & Screen Modes',
    mime: 'Fullscreen / Title',
    handling: 'Optional live countdown in document.title',
    note: 'Includes keyboard shortcuts (Spacebar play/pause, R reset) and optional notifications.',
  },
] as const;

export const PRIVACY = {
  heading: 'Local Execution & Zero Schedule Tracking',
  paragraphs: [
    'Your task labels, focus durations, and work intervals remain strictly inside your browser tab memory. AHADEX Online Timer never logs countdown schedules, alarm interactions, or custom labels to remote servers.',
    'Because audio tones are synthesized locally via standard Web Audio oscillators, zero third-party media tracking pixels or external CDN audio requests run when your timer rings.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Limitations & Device Power Behavior',
  list: [
    'Web browsers cannot wake a laptop, desktop, or smartphone that enters full OS sleep or hibernation mode; keep system power awake for critical alarms.',
    'Closing the browser tab stops the active countdown immediately because timers run inside ephemeral tab memory rather than a remote server push service.',
    'If a smartphone screen locks completely, mobile operating systems may suspend audio output until the screen wakes up.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Does AHADEX Online Timer stay accurate if I switch browser tabs?',
    answer:
      'Yes. Rather than counting fixed 1-second ticks that browsers slow down in background tabs, the timer calculates remaining time dynamically against a target monotonic clock deadline.',
  },
  {
    question: 'How do I make sure the alarm sound works before starting?',
    answer:
      'Click the Test Sound button inside the alarm settings panel. That plays your selected tone immediately and verifies your browser and speaker volume levels.',
  },
  {
    question: 'What presets and maximum durations are supported?',
    answer:
      'Built-in quick buttons cover 1, 3, 5, 10, 15, 25, 45, and 60 minutes, while custom inputs accept any duration from 1 second up to 99 hours, 59 minutes, and 59 seconds.',
  },
  {
    question: 'Can I add extra minutes while the countdown is already running?',
    answer:
      'Yes. Use the +1m and +5m quick adjustment buttons anytime during an active or paused countdown to extend your deadline without resetting.',
  },
  {
    question: 'Does this timer require internet access once the page finishes loading?',
    answer:
      'Once loaded in your tab, countdown math and Web Audio tones run locally in browser memory, though continuing after disconnecting from the internet is not guaranteed if you refresh the page without service worker caching.',
  },
  {
    question: 'Are my timer labels or study schedules saved on a server?',
    answer:
      'No. Custom labels such as "Pomodoro" or "Reading" remain strictly in your current browser session and are never transmitted or stored remotely.',
  },
  {
    question: 'What keyboard shortcuts work in AHADEX Online Timer?',
    answer:
      'Press Spacebar to start or pause the active countdown (when not typing in a text or number field) and press R to reset back to the configured duration.',
  },
  {
    question: 'Why did my alarm ring silently?',
    answer:
      'Check that Mute is turned off in the timer controls, increase the volume slider, confirm your computer speaker volume is active, and verify that browser tab audio is not muted.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Online Stopwatch', path: '/online-stopwatch/' },
  { label: 'Word Counter', path: '/word-counter/' },
  { label: 'Scientific Calculator', path: '/scientific-calculator/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'MDN Web Docs – performance.now() High-Resolution Timing',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
    note: 'Monotonic high-resolution timestamp standard used to prevent background timer drift.',
  },
  {
    label: 'MDN Web Docs – Web Audio API Specification Guide',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API',
    note: 'Browser-native oscillator and gain synthesis used for local alarm chimes.',
  },
] as const;
