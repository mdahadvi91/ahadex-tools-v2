/**
 * Shared tool manifest contract across routes, SEO, and tool modules.
 */

import type { AppLocale } from '../i18n/config';

export type ToolStatus = 'draft' | 'live' | 'deprecated';

export interface LocalizedToolMeta {
  readonly shortName: string;
  readonly title: string;
  readonly description: string;
}

export interface ToolManifest {
  slug: string;
  path: string;
  title: string;
  description: string;
  locales?: Partial<Record<AppLocale, LocalizedToolMeta>>;
  indexable: boolean;
  sitemap: boolean;
  status: ToolStatus;
  launchOrder: number;
  requiresConsent: boolean;
}
