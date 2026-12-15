/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX Word Counter.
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
  h1: 'Free Word Counter',
  tagline:
    'Analyze exact word count, characters with or without spaces, sentences, paragraphs, reading time, and top keyword density locally in your browser.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Unicode EN, BN & AR accurate',
    'Zero server text uploads',
    'Live keyword density',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Accurate Unicode Word and Grapheme Counting Matters',
    paragraphs: [
      'Naive JavaScript counters split strings by whitespace and read String.prototype.length directly, which miscounts combined diacritics, Bengali vowel signs (কার), Arabic harakat marks, and multi-codepoint emoji as multiple characters. Social media captions, academic abstracts, SMS gateways, and SEO meta descriptions require accurate visual character counts.',
      'AHADEX Word Counter leverages the standard Intl.Segmenter Unicode segmentation engine directly in your browser so grapheme clusters, sentence boundaries, and non-Latin scripts including Bengali (বাংলা) and Arabic (العربية) are tokenized properly alongside English prose.',
    ],
    list: [
      'Live counters for words, characters with spaces, characters without spaces, sentences, paragraphs, and lines.',
      'UTF-8 byte footprint and unique word count for database column and API payload sizing.',
      'Customizable Reading Speed (default 200 WPM) and Speaking Speed (default 130 WPM) estimators.',
      'Top keyword frequency table with percentage share and optional common stop-word filtering.',
    ],
  },
  {
    heading: 'Reading Time, Speaking Pace, and Essay Planning',
    paragraphs: [
      'Content marketers, technical bloggers, students, and public speakers use word counts not only for minimum length targets, but also to estimate how long an audience will spend reading or listening. Silent adult reading averages roughly 200 to 250 words per minute on general web articles, whereas clear spoken presentations run closer to 120 to 140 words per minute.',
      'By adjusting the Reading WPM and Speaking WPM selectors inside the workspace, you can calibrate estimates for dense academic papers, technical documentation, podcast scripts, or keynote speeches without guessing.',
    ],
  },
  {
    heading: 'Using Keyword Density Without Over-Optimizing Your Writing',
    paragraphs: [
      'Reviewing top repeated words helps editors catch accidental repetition, verify topical balance across long-form articles, and keep landing page copy focused on the reader intent rather than stuffing exact keywords unnaturally.',
      'With Exclude common stop words turned on, filler terms such as "the", "and", "with", and "for" are filtered out so meaningful subject nouns and verbs rise to the top of your top-10 frequency breakdown.',
    ],
  },
  {
    heading: 'Cleaning Text and Importing Local Draft Files',
    paragraphs: [
      'In addition to pasting drafts directly into the editor, you can drag and drop local .txt or .md files up to 5 MB cleanly into the dropzone. All file reads use browser FileReader memory directly without contacting external upload APIs.',
      'One-click Clean Extra Spaces strips redundant horizontal spaces, trailing line blanks, and triple empty line breaks, while Copy Stats Summary and Download Report (.txt) make it easy to attach metrics to client deliverables or editorial checklists.',
    ],
  },
  {
    heading: 'Client-Side Confidentiality for Legal, Academic & Unpublished Drafts',
    paragraphs: [
      'Manuscripts, university essays, contract clauses, confidential emails, and unreleased marketing announcements should never sit in third-party word counter databases. AHADEX performs every segmentation pass inside volatile browser tab memory with zero storage or transmission.',
      'Refreshing or clicking Clear Text immediately drops the text buffer from browser memory, leaving zero copies behind on our servers.',
    ],
  },
  {
    heading: 'Understanding Character Limits Across Platforms',
    paragraphs: [
      'Different platforms measure text length using distinct metrics—some enforce strict visual characters including spaces, while legacy gateways count raw UTF-8 bytes or exclude whitespace.',
    ],
    list: [
      'SEO meta descriptions: Aim for roughly 125 to 160 characters including spaces to avoid search snippet truncation.',
      'Page title tags: Keep titles near 50 to 65 characters for clean desktop and mobile search rendering.',
      'Academic abstracts and essays: Follow explicit word limits and check paragraph balance before submission.',
      'SMS and API payloads: Monitor the UTF-8 Bytes readout when mixing English ASCII with Bengali or Arabic characters.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Paste Text or Drop a Local .txt / .md File',
    body: 'Type directly into the editor, paste any draft, load the sample text, or drag a local plain-text file up to 5 MB.',
  },
  {
    step: 2,
    title: 'Inspect Live Counts & Reading Estimates',
    body: 'Watch words, characters, sentences, paragraphs, average word length, reading time, and top keyword percentages update on every keystroke.',
  },
  {
    step: 3,
    title: 'Tune WPM, Clean Whitespace & Export Report',
    body: 'Adjust reading or speaking WPM, tidy extra spaces if needed, and copy your metrics or download a clean .txt summary.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Academic Essays & Research Abstracts',
    body: 'Verify strict university word limits, sentence clarity, and paragraph balance before uploading final assignments.',
  },
  {
    title: 'SEO Articles & Helpful Content Audits',
    body: 'Ensure blog posts clear target depth guidelines, measure reading time, and spot repetitive phrasing via keyword frequency.',
  },
  {
    title: 'Speech, Video Script & Podcast Pacing',
    body: 'Use adjustable speaking WPM estimates to size a 3-minute demo script or 10-minute presentation accurately.',
  },
  {
    title: 'Multilingual Localization QA',
    body: 'Check Bengali, Arabic, and English character expansion and UTF-8 byte lengths side by side before deploying UI copy.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'Word & Grapheme Tokenization',
    mime: 'Intl.Segmenter',
    handling: 'Locale-neutral Unicode word and grapheme segmentation',
    note: 'Handles English, Bengali, Arabic, numbers, and emoji without split-space bugs.',
  },
  {
    name: 'Local File Drop',
    mime: '.txt / .md (max 5 MB)',
    handling: 'Client-side FileReader text decoding',
    note: 'Reads plain text and Markdown manuscripts without server transmission.',
  },
  {
    name: 'Reading & Speaking Pace',
    mime: '50–600 WPM',
    handling: 'Live adjustable words-per-minute timing',
    note: 'Calibrate silent reading speed and presentation delivery speed separately.',
  },
  {
    name: 'Summary Report Export',
    mime: 'text/plain;charset=utf-8',
    handling: 'Clipboard summary & downloadable .txt metrics report',
    note: 'Preserves multilingual summary labels cleanly for editors and clients.',
  },
] as const;

export const PRIVACY = {
  heading: 'Strict Local Processing for Sensitive Drafts',
  paragraphs: [
    'Whether you are polishing an unreleased product announcement, reviewing legal terms, or checking a student thesis, every keystroke stays inside your local browser memory. Zero words or character counts are uploaded or logged remotely.',
    'Dropped .txt and .md files are validated locally by size and text policy rules and decoded on-device with zero network uploads.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Limitations & Format Scope',
  list: [
    'Supported file uploads are plain text (.txt) and Markdown (.md) up to 5 MB; binary .docx or .pdf files must be copied as text before pasting.',
    'Sentence detection follows standard punctuation delimiters (period, exclamation mark, question mark, Bengali dari ।, and Arabic question mark ؟); stylized lists without punctuation may count together.',
    'Keyword frequency relies on exact word token matching rather than morphological stemming across inflected verb forms.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Is any pasted text or uploaded file sent to a remote server?',
    answer:
      'No. All character segmentation, word counting, reading time math, and keyword frequency analysis execute completely inside your browser tab.',
  },
  {
    question: 'How does the tool handle Bengali, Arabic, and emoji characters?',
    answer:
      'It uses the standard Unicode Intl.Segmenter API so combined vowel marks, diacritics, and multi-codepoint emoji count cleanly as single visual characters rather than inflating length.',
  },
  {
    question: 'What is the difference between characters with spaces and without spaces?',
    answer:
      'Characters with spaces counts every visible letter, digit, punctuation mark, and whitespace break, while characters without spaces excludes spaces, tabs, and line breaks.',
  },
  {
    question: 'How are reading time and speaking time calculated?',
    answer:
      'Reading time divides total words by your chosen Reading WPM (200 by default), and speaking time divides total words by Speaking WPM (130 by default), rounded cleanly to minutes and seconds.',
  },
  {
    question: 'Can I upload a .txt or .md document instead of pasting text?',
    answer:
      'Yes. Drop any plain .txt or .md file up to 5 MB into the file area to load its full text immediately inside the local editor.',
  },
  {
    question: 'What does "Exclude common stop words" change in Keyword Density?',
    answer:
      'Turning it on hides ultra-common English helper words like "the", "and", "of", and "in" so the top-10 table highlights substantive topic words instead.',
  },
  {
    question: 'Why does UTF-8 Bytes differ from Character count for Bengali or Arabic text?',
    answer:
      'English ASCII letters occupy 1 byte each in UTF-8, whereas Bengali and Arabic Unicode characters typically require 2 to 3 bytes each and emoji use 4+ bytes.',
  },
  {
    question: 'Can I save or share my text metrics without copying one number at a time?',
    answer:
      'Yes. Click Copy Summary for clipboard paste or Download Report (.txt) to export a complete formatted breakdown.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'JSON to CSV Converter', path: '/json-to-csv/' },
  { label: 'Online Timer', path: '/online-timer/' },
  { label: 'Scientific Calculator', path: '/scientific-calculator/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'MDN Web Docs – Intl.Segmenter Unicode Text Segmentation',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter',
    note: 'Locale-sensitive grapheme, word, and sentence segmentation specification.',
  },
  {
    label: 'Unicode UAX #29 – Text Segmentation Standard',
    url: 'https://unicode.org/reports/tr29/',
    note: 'International standard defining word boundaries and grapheme clusters across scripts.',
  },
] as const;
