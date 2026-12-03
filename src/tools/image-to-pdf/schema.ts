/**
 * JSON-LD structured data for AHADEX Image to PDF Converter.
 * Emits WebApplication, FAQPage, and BreadcrumbList schemas grounded in verified capabilities.
 */

import { FAQ } from './content';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildSchema(siteUrl: string): JsonLdGraph {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanOrigin}/image-to-pdf/`;

  const webApp = {
    '@type': 'WebApplication',
    '@id': `${pageUrl}#app`,
    name: 'Image to PDF Converter',
    description:
      'Free browser-based Image to PDF converter powered by pdf-lib and native Canvas decoding. Combine up to 50 JPG, PNG, and WebP images into a custom-sized PDF locally.',
    url: pageUrl,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements:
      'Requires a modern browser with HTML5 Canvas, Blob, and JavaScript support.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Convert multiple JPG, JPEG, PNG, and WebP images into one PDF locally',
      'Drag-and-drop and keyboard-accessible page reordering',
      'Page size options: A4, US Letter, Legal, and Fit to Image',
      'Portrait, Landscape, and per-image Auto orientation',
      'Configurable margins, Fit/Fill scaling, background color, and custom output filename',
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
        name: 'Image to PDF Converter',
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
