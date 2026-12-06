/**
 * GEO / AEO structured facts for Free CV Builder & CV Maker Online.
 */

export interface GeoFact {
  label: string;
  value: string;
}

export interface GeoEntity {
  name: string;
  type: string;
  description: string;
}

export const DIRECT_ANSWER =
  'AHADEX Free CV Builder is a mobile-first CV Maker Online and Resume Maker featuring a 20-template gallery with full Electrician demo previews, dynamic 21-profession demo switching, a live top-preview editor with hobbies, and instant local A4, Letter, or Legal PDF download.';

export const SUPPORTED_INPUT_FORMATS = [
  '4-stage interactive CV workflow & 21 profession presets',
  'JPG, PNG, WebP profile photo upload (optional)',
] as const;

export const SUPPORTED_OUTPUT_FORMATS = [
  'A4, US Letter, or US Legal PDF (vector text for English; high-DPI Unicode PDF for Bengali and Arabic RTL)',
] as const;

export const FACTS: readonly GeoFact[] = [
  { label: 'Runs in', value: 'Mobile & desktop browsers (Chrome, Safari, Firefox, Edge)' },
  { label: 'Design templates', value: '20 distinct templates across 10 layout architectures' },
  {
    label: 'Profession starters',
    value: '21 trade, finishing, healthcare, and corporate professions plus Custom Blank',
  },
  {
    label: 'CV output languages',
    value: 'English (LTR), Bengali (বাংলা LTR), and Arabic (العربية RTL)',
  },
  {
    label: 'Editing workflow',
    value:
      '4-stage studio: 20-card gallery, preview + profession & CV language swap, live top-preview editor, clean export',
  },
  {
    label: 'Output formats',
    value: 'A4 (210x297 mm), Letter (8.5x11 in), or Legal (8.5x14 in) local PDF',
  },
  { label: 'Cost', value: 'Create CV for free with zero watermark or account signup' },
];

export const ENTITIES: readonly GeoEntity[] = [
  {
    name: 'AHADEX Tools',
    type: 'WebApplication',
    description: 'Privacy-first browser-based file and document tools.',
  },
  {
    name: 'CV Maker',
    type: 'WebApplication',
    description:
      'Mobile-first Free CV Builder and Resume Maker with 20 templates, 21 professions, hobbies, auto-save, and A4/Letter/Legal PDF export.',
  },
];

export const GEO_INTRO =
  'Create CV for free directly in your mobile or desktop browser using 20 ready-made templates, 21 dynamic profession presets, automatic browser draft saving, and instant local PDF export.';
