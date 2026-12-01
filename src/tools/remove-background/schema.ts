/**
 * JSON-LD structured data for AI Image Background Remover.
 * Includes WebApplication, FAQPage, and BreadcrumbList schemas grounded in verified code capabilities.
 */

import { FAQ } from './content';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildSchema(siteUrl: string): JsonLdGraph {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanOrigin}/remove-background/`;

  const webApp = {
    '@type': 'WebApplication',
    '@id': `${pageUrl}#app`,
    name: 'AI Image Background Remover',
    description:
      'Free browser-based AI image background remover using U^2-Netp and ONNX Runtime WebAssembly. Exports genuine transparent RGBA PNG images with zero server uploads.',
    url: pageUrl,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements:
      'Requires a modern browser with WebAssembly, Web Worker, and Canvas support.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Client-side AI background removal via U^2-Netp (Apache-2.0)',
      'Genuine 32-bit RGBA transparent PNG export',
      'Interactive before/after comparison slider and edge feathering',
      'Preview cutouts over transparent checkerboard, white, black, or custom colors',
      'Supports JPG, JPEG, PNG, and WebP up to 25 MB locally with zero server uploads',
    ],
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${cleanOrigin}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Remove Image Background',
        item: pageUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [webApp, faqPage, breadcrumb],
  };
}

export default buildSchema;
