/**
 * Shared display utilities for formatting tool labels, detecting categories,
 * and mapping consistent icon kinds across Navigation, Sidebar, Grid, and Cards.
 */

import type { LocalizedToolMeta } from '../config/tools';
import type { AppLocale } from '../i18n/config';
import { COMMON_TRANSLATIONS } from '../i18n/translations/common';
import type { AppRoute, RouteMeta } from '../router/route-types';

export type DisplayToolCategory = 'image' | 'pdf' | 'document' | 'utility';

export type ToolVisualKind =
  | 'compress'
  | 'resize'
  | 'merge'
  | 'split'
  | 'cv'
  | 'remove-bg'
  | 'image-to-pdf'
  | 'metadata-remover'
  | 'blur-photo'
  | 'json-to-csv'
  | 'favicon'
  | 'timer'
  | 'word-counter'
  | 'calculator'
  | 'pdf-to-jpg'
  | 'stopwatch'
  | 'qr-code'
  | 'color-picker'
  | 'image'
  | 'pdf';

export function getShortToolName(title: string): string {
  const withoutSuffix = title.split(/\s+[–-]\s+/)[0] ?? title;
  return withoutSuffix.replace(/^Free\s+/i, '').trim();
}

export function getLocalizedRouteMeta(meta: RouteMeta, locale: AppLocale): LocalizedToolMeta {
  const localized = meta.locales?.[locale];
  if (localized) {
    return localized;
  }
  const enLocalized = meta.locales?.en;
  if (locale === 'en' && enLocalized) {
    return enLocalized;
  }
  return {
    shortName: enLocalized?.shortName ?? getShortToolName(meta.title),
    title: meta.title,
    description: meta.description,
  };
}

export function detectToolCategory(route: AppRoute): DisplayToolCategory {
  const pathLower = route.path.toLowerCase();
  const titleLower = route.meta.title.toLowerCase();
  if (
    pathLower.includes('cv-') ||
    titleLower.includes('cv maker') ||
    titleLower.includes('resume')
  ) {
    return 'document';
  }
  if (
    pathLower.includes('pdf') ||
    pathLower.includes('merge-') ||
    pathLower.includes('split-') ||
    titleLower.includes('pdf')
  ) {
    return 'pdf';
  }
  if (
    pathLower.includes('image') ||
    pathLower.includes('photo') ||
    pathLower.includes('blur') ||
    pathLower.includes('background') ||
    pathLower.includes('favicon') ||
    titleLower.includes('image') ||
    titleLower.includes('photo') ||
    titleLower.includes('blur') ||
    titleLower.includes('background') ||
    titleLower.includes('favicon') ||
    titleLower.includes('jpg') ||
    titleLower.includes('png')
  ) {
    return 'image';
  }
  return 'utility';
}

export function detectToolVisualKind(route: AppRoute): ToolVisualKind {
  const combined = `${route.path} ${route.meta.title}`.toLowerCase();
  if (
    combined.includes('cv-maker') ||
    combined.includes('cv maker') ||
    combined.includes('resume')
  ) {
    return 'cv';
  }
  if (combined.includes('pdf-to-jpg') || combined.includes('pdf to jpg')) return 'pdf-to-jpg';
  if (combined.includes('online-timer') || combined.includes('countdown timer')) return 'timer';
  if (combined.includes('online-stopwatch') || combined.includes('stopwatch')) return 'stopwatch';
  if (combined.includes('word-counter') || combined.includes('word counter')) return 'word-counter';
  if (combined.includes('scientific-calculator') || combined.includes('scientific calculator')) {
    return 'calculator';
  }
  if (combined.includes('json-to-csv') || combined.includes('json to csv')) {
    return 'json-to-csv';
  }
  if (combined.includes('favicon')) {
    return 'favicon';
  }
  if (combined.includes('qr-code') || combined.includes('qr code')) {
    return 'qr-code';
  }
  if (
    combined.includes('color-picker') ||
    combined.includes('color picker') ||
    combined.includes('colour picker')
  ) {
    return 'color-picker';
  }
  if (combined.includes('image-to-pdf') || combined.includes('image to pdf')) {
    return 'image-to-pdf';
  }
  if (combined.includes('blur-photo') || combined.includes('redact')) return 'blur-photo';
  if (combined.includes('metadata') || combined.includes('exif')) return 'metadata-remover';
  if (combined.includes('remove-background') || combined.includes('background')) return 'remove-bg';
  if (combined.includes('merge')) return 'merge';
  if (combined.includes('split')) return 'split';
  if (combined.includes('resiz')) return 'resize';
  if (combined.includes('compress') && combined.includes('pdf')) return 'pdf';
  if (combined.includes('compress')) return 'compress';
  if (combined.includes('pdf')) return 'pdf';
  return 'image';
}

export function getCategoryLabel(category: DisplayToolCategory, locale: AppLocale = 'en'): string {
  return COMMON_TRANSLATIONS[locale].toolsUi.categoryLabels[category];
}
