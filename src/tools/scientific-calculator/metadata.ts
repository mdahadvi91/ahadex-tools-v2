/**
 * Authoritative tool metadata for Scientific Calculator.
 */

import type { ToolMetadata } from '../../types/tool';

export const metadata: ToolMetadata = {
  slug: 'scientific-calculator',
  name: 'Scientific Calculator',
  title: 'Scientific Calculator – Free Online Trigonometry & Log Tool',
  description:
    'Solve scientific math equations with sin, cos, tan, log, ln, powers, roots, factorials, DEG/RAD toggle, memory, and clickable history locally in your browser.',
  keywords: ['scientific calculator', 'trigonometry calculator', 'log calculator', 'math solver'],
  category: 'utility',
  canonical: 'https://ahadex.online/scientific-calculator/',
  status: 'live',
  indexable: true,
  sitemap: true,
  launchOrder: 15,
  featured: false,
  requiresConsent: false,
  supportedFormats: ['Trigonometry (DEG/RAD)', 'Logarithms (log10 / ln)', 'Powers, Roots & n!'],
  iconPath: '/src/tools/scientific-calculator/assets/tool-icon.svg',
  ogImagePath: '/src/tools/scientific-calculator/assets/og-image.png',
};

export default metadata;
