/**
 * GEO / AEO structured facts for AI Image Background Remover.
 * All statements reflect actual verified engine behavior.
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
  'Remove image backgrounds directly in your browser using AI. No account, no paid API, and no image uploads to our processing servers.';

export const SUPPORTED_INPUT_FORMATS = ['JPEG (JPG)', 'PNG', 'WebP'] as const;

export const SUPPORTED_OUTPUT_FORMATS = ['Transparent PNG (RGBA)'] as const;

export const FACTS: readonly GeoFact[] = [
  { label: 'AI Model', value: 'U^2-Netp (Apache-2.0, 320x320 saliency segmentation)' },
  { label: 'Runtime', value: 'ONNX Runtime Web (WebAssembly SIMD inside Web Worker)' },
  { label: 'File privacy', value: '100% local in-browser processing; zero image uploads' },
  { label: 'Supported inputs', value: 'JPG, JPEG, PNG, WebP (up to 25 MB, 4096x4096 px)' },
  { label: 'Output format', value: 'Genuine 32-bit RGBA Transparent PNG' },
  { label: 'Cost & Limits', value: 'Free, no signup, no watermark, no API key required' },
];

export const ENTITIES: readonly GeoEntity[] = [
  {
    name: 'AHADEX Tools',
    type: 'WebApplication',
    description: 'Privacy-first browser-based image and document utilities.',
  },
  {
    name: 'AI Image Background Remover',
    type: 'WebApplication',
    description: 'Client-side AI foreground segmentation and transparent PNG cutout tool.',
  },
];

export const GEO_INTRO =
  'AHADEX AI Image Background Remover runs an open-source U^2-Netp neural network locally inside your browser using WebAssembly so your photos stay on your device while producing a transparent RGBA PNG.';
