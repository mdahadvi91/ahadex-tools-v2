import Sidebar from '../components/layout/Sidebar';
import AdSlot from '../components/monetization/AdSlot';
import AllToolsSection from '../components/sections/AllToolsSection';
import BenefitsSection from '../components/sections/BenefitsSection';
import FAQSection from '../components/sections/FAQSection';
import HeroSection from '../components/sections/HeroSection';
import HowItWorks from '../components/sections/HowItWorks';
import PopularTools from '../components/sections/PopularTools';
import RelatedTools from '../components/sections/RelatedTools';
import SEOArticle from '../components/sections/SEOArticle';
import ToolCategories from '../components/sections/ToolCategories';
import ShareToolCard from '../components/tools/ShareToolCard';
import { FOUNDER_PROFILE, buildFounderPersonJsonLd } from '../config/author';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { HOME_TRANSLATIONS } from '../i18n/translations/home';
import { serializeJsonLd } from '../lib/json-ld';
import { getLocalizedRouteMeta } from '../lib/tool-display';
import { toolRoutes } from '../router/route-registry';

export default function Home() {
  const { descriptor, locale, localizePath } = useLocale();
  const seo = HOME_TRANSLATIONS[locale].seoJsonLd;

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const localizedHomeUrl = `${origin}${localizePath('/')}`;

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${localizedHomeUrl}#website`,
        url: localizedHomeUrl,
        name: seo.siteName,
        alternateName: 'AHADEX',
        inLanguage: descriptor.htmlLang,
        isAccessibleForFree: true,
        publisher: { '@id': `${origin}/#organization` },
        description: seo.websiteDescription,
      },
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: seo.siteName,
        url: `${origin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/icon-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: [
          'https://github.com/mdahadvi91/ahadex-tools-v2',
          FOUNDER_PROFILE.socialLinks.linkedin,
          FOUNDER_PROFILE.socialLinks.facebook,
        ],
        founder: buildFounderPersonJsonLd(origin, locale),
        knowsAbout: [
          'Client-side PDF compression, merging, splitting, and PDF-to-JPG conversion',
          'Browser-based image compression, resizing, EXIF metadata removal, and background removal',
          'Privacy-first CV Maker and structured developer/productivity utilities',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: seo.contactType,
          email: 'mdahadvi99@gmail.com',
          telephone: '+971507975837',
          url: `${origin}${localizePath('/contact/')}`,
          availableLanguage: seo.availableLanguages,
        },
      },
      {
        '@type': 'ItemList',
        name: seo.itemListName,
        numberOfItems: toolRoutes.length,
        itemListElement: toolRoutes.map((route, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: getLocalizedRouteMeta(route.meta, locale).shortName,
          url: `${origin}${localizePath(route.path)}`,
          image: `${origin}/og/${route.slug}.png`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <HeroSection />
      <div className="mx-auto flex max-w-7xl items-start gap-10 px-4 py-8 sm:px-6 sm:py-10">
        <Sidebar />
        <div className="min-w-0 flex-1 space-y-10 sm:space-y-12">
          <AllToolsSection />
          <AdSlot slot="home-mid" />
          <PopularTools />
          <ToolCategories />
          <HowItWorks />
          <BenefitsSection />
          <SEOArticle />
          <ShareToolCard title={seo.siteName} path="/" summary={seo.shareSummary} />
          <RelatedTools />
          <FAQSection />
        </div>
      </div>
    </>
  );
}
