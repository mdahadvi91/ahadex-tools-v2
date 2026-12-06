/**
 * Route type definitions.
 */

import type { ComponentType } from 'react';
import type { LocalizedToolMeta } from '../config/tools';
import type { AppLocale } from '../i18n/config';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  locales?: Partial<Record<AppLocale, LocalizedToolMeta>>;
  indexable: boolean;
  sitemap: boolean;
}

export interface AppRoute {
  slug: string;
  path: string;
  load: () => Promise<{ default: ComponentType }>;
  meta: RouteMeta;
}
