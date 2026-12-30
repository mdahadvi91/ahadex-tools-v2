/**
 * JSON-LD structured data for the Image Compressor tool page.
 * Only facts declared in manifest.ts, content.ts and engine code
 * are included. Nothing here is speculative.
 */

import { getLocaleDescriptor, localizePath, type AppLocale } from '../../i18n/config';
import { buildHowToSchemaNode } from '../../platform/seo/howto-schema';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import { keywords } from './keywords';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildSchema(siteUrl: string, locale: AppLocale = 'en'): JsonLdGraph {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const homeUrl = `${cleanOrigin}${localizePath('/', locale)}`;
  const pageUrl = `${cleanOrigin}${localizePath('/image-compressor/', locale)}`;
  const descriptor = getLocaleDescriptor(locale);
  const t = IMAGE_COMPRESSOR_TRANSLATIONS[locale];
  const kw = keywords.localized[locale];

  const webApp = {
    '@type': 'WebApplication',
    '@id': `${pageUrl}#app`,
    name: t.schema.name,
    description: t.schema.description,
    url: pageUrl,
    isPartOf: { '@id': `${homeUrl}#website` },
    publisher: { '@id': `${cleanOrigin}/#organization` },
    provider: { '@id': `${cleanOrigin}/#organization` },
    inLanguage: descriptor.htmlLang,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    browserRequirements: t.schema.browserRequirements,
    keywords: [kw.primary, ...kw.secondary, ...kw.guide].join(', '),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    image: `${cleanOrigin}/og/image-compressor.png`,
    screenshot: `${cleanOrigin}/og/image-compressor.png`,
    featureList: t.schema.featureList,
  };

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage: descriptor.htmlLang,
    mainEntity: t.content.faq.map((item) => ({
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
        name: t.schema.breadcrumbHome,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.schema.breadcrumbTool,
        item: pageUrl,
      },
    ],
  };

  const howTo = buildHowToSchemaNode({
    cleanOrigin,
    pageUrl,
    inLanguage: descriptor.htmlLang,
    toolName: t.schema.name,
    assets: GUIDE_STEP_ASSETS,
    guide: VISUAL_GUIDE_TRANSLATIONS[locale],
    totalTime: 'PT1M',
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [webApp, howTo, faqPage, breadcrumb],
  };
}

export default buildSchema;
