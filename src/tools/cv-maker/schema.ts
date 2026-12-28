/**
 * JSON-LD structured data for the Free CV Builder & CV Maker Online page.
 */

import { FOUNDER_PROFILE } from '../../config/author';
import { getLocaleDescriptor, localizePath, type AppLocale } from '../../i18n/config';
import { CV_GUIDE_STEP_ASSETS } from './data/guide-steps';
import { CV_MAKER_TRANSLATIONS } from './translations';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildSchema(siteUrl: string, locale: AppLocale = 'en'): JsonLdGraph {
  const cleanOrigin = siteUrl.replace(/\/+$/, '');
  const homeUrl = `${cleanOrigin}${localizePath('/', locale)}`;
  const pageUrl = `${cleanOrigin}${localizePath('/cv-maker/', locale)}`;
  const descriptor = getLocaleDescriptor(locale);
  const t = CV_MAKER_TRANSLATIONS[locale];

  const webApp = {
    '@type': 'WebApplication',
    additionalType: 'https://schema.org/SoftwareApplication',
    '@id': `${pageUrl}#app`,
    name: t.schema.name,
    description: t.schema.description,
    url: pageUrl,
    isPartOf: { '@id': `${homeUrl}#website` },
    publisher: { '@id': `${cleanOrigin}/#organization` },
    provider: { '@id': `${cleanOrigin}/#organization` },
    inLanguage: descriptor.htmlLang,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: t.schema.browserRequirements,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    image: `${cleanOrigin}/og/cv-maker.png`,
    screenshot: `${cleanOrigin}/og/cv-maker.png`,
    featureList: t.schema.featureList,
  };

  const howToSteps = CV_GUIDE_STEP_ASSETS.map((asset) => {
    const copy = t.visualGuide.steps.find((s) => s.stepNumber === asset.stepNumber);
    return {
      '@type': 'HowToStep',
      position: asset.stepNumber,
      name: copy?.title ?? `Step ${asset.stepNumber}`,
      text: copy ? `${copy.summary} ${copy.proTipLabel}: ${copy.proTip}` : '',
      url: `${pageUrl}#${asset.anchorId}`,
      image: {
        '@type': 'ImageObject',
        url: `${cleanOrigin}${asset.imagePath}`,
        width: asset.width,
        height: asset.height,
        caption: copy?.caption ?? '',
      },
    };
  });

  const howTo = {
    '@type': 'HowTo',
    '@id': `${pageUrl}#howto`,
    name: t.visualGuide.heading,
    description: t.visualGuide.intro,
    inLanguage: descriptor.htmlLang,
    totalTime: 'PT3M',
    author: {
      '@type': 'Person',
      '@id': `${cleanOrigin}/${FOUNDER_PROFILE.idFragment}`,
      name: FOUNDER_PROFILE.name,
      url: `${cleanOrigin}/about/${FOUNDER_PROFILE.idFragment}`,
    },
    tool: [
      {
        '@type': 'HowToTool',
        name: t.schema.name,
      },
    ],
    image: {
      '@type': 'ImageObject',
      url: `${cleanOrigin}${CV_GUIDE_STEP_ASSETS[0].imagePath}`,
      width: CV_GUIDE_STEP_ASSETS[0].width,
      height: CV_GUIDE_STEP_ASSETS[0].height,
    },
    step: howToSteps,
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

  return {
    '@context': 'https://schema.org',
    '@graph': [webApp, howTo, faqPage, breadcrumb],
  };
}

export default buildSchema;
