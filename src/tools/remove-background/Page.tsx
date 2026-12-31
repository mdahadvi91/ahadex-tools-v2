/**
 * AI Image Background Remover page composition.
 * Composes breadcrumbs, compact hero, interactive studio wizard, Visual Guide,
 * helpful long-form content, social sharing card, related tools grid, and JSON-LD.
 */

import Breadcrumbs from '../../components/layout/Breadcrumbs';
import AdSlot from '../../components/monetization/AdSlot';
import RelatedTools from '../../components/sections/RelatedTools';
import ShareToolCard from '../../components/tools/ShareToolCard';
import { getEnvironment } from '../../config/environment';
import { useLocale } from '../../i18n/context';
import { serializeJsonLd } from '../../lib/json-ld';
import { getLocalizedRouteMeta } from '../../lib/tool-display';
import Content from './Content';
import Hero from './Hero';
import { manifest } from './manifest';
import { buildSchema } from './schema';
import './styles.css';
import { REMOVE_BACKGROUND_TRANSLATIONS } from './translations';
import Wizard from './Wizard';

export default function Page() {
  const { locale } = useLocale();
  const t = REMOVE_BACKGROUND_TRANSLATIONS[locale];
  const localizedMeta = getLocalizedRouteMeta(manifest, locale);

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const jsonLd = buildSchema(origin, locale);

  return (
    <div className="rb-studio-page-backdrop min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Breadcrumbs />
      <Hero />
      <Wizard />
      <AdSlot slot="tool-below-workspace" />
      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <Content />
      </div>
      <div className="mx-auto max-w-6xl space-y-10 px-4 pb-16 sm:px-6">
        <ShareToolCard title={t.hero.h1} path={manifest.path} summary={localizedMeta.description} />
        <RelatedTools currentPath={manifest.path} />
      </div>
    </div>
  );
}
