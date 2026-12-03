/**
 * JSON-LD structured data for the Free CV Builder & CV Maker Online page.
 */

import { FAQ } from './content';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildSchema(siteUrl: string): JsonLdGraph {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanOrigin}/cv-maker/`;

  const webApp = {
    '@type': 'WebApplication',
    additionalType: 'https://schema.org/SoftwareApplication',
    '@id': `${pageUrl}#app`,
    name: 'Free CV Builder & CV Maker Online',
    description:
      'Mobile-first Free CV Builder and Resume Maker featuring 20 ready-made templates, 21 profession presets, live top-preview editing with hobbies, automatic browser draft saving, and A4, Letter, or Legal PDF export.',
    url: pageUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements:
      'Requires a modern mobile or desktop browser with JavaScript and Blob download support.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      '20 distinct CV templates across 10 layout architectures pre-filled with complete Electrician demo data',
      '21 trade, finishing, service, healthcare, and corporate professions (including Painter, Labour, Electrician, Plumber, Driver, Software Engineer) plus Custom Blank',
      'Live top-preview editor with structured Name, Photo, Summary, Experience, Education, Skills, and Hobby sections',
      'Automatic localStorage draft saving with one-tap Reset Draft control',
      'Distraction-free final preview with A4, Letter, and Legal vector PDF export via pdf-lib',
      'Zero server uploads, zero watermarks, no signup required',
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
        name: 'CV Maker',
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
