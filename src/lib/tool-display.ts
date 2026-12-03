/**
 * Shared display utilities for formatting tool labels, detecting categories,
 * and mapping consistent icon kinds across Navigation, Sidebar, Grid, and Cards.
 */

import type { AppRoute } from '../router/route-types';

export type DisplayToolCategory = 'image' | 'pdf' | 'document' | 'utility';

export type ToolVisualKind =
  'compress' | 'resize' | 'merge' | 'split' | 'cv' | 'remove-bg' | 'image-to-pdf' | 'image' | 'pdf';

export function getShortToolName(title: string): string {
  const withoutSuffix = title.split(' - ')[0] ?? title;
  return withoutSuffix.replace(/^Free\s+/i, '').trim();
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
    pathLower.includes('background') ||
    titleLower.includes('image') ||
    titleLower.includes('background') ||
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
  if (combined.includes('image-to-pdf') || combined.includes('image to pdf')) {
    return 'image-to-pdf';
  }
  if (combined.includes('remove-background') || combined.includes('background')) return 'remove-bg';
  if (combined.includes('merge')) return 'merge';
  if (combined.includes('split')) return 'split';
  if (combined.includes('resiz')) return 'resize';
  if (combined.includes('compress') && combined.includes('pdf')) return 'pdf';
  if (combined.includes('compress')) return 'compress';
  if (combined.includes('pdf')) return 'pdf';
  return 'image';
}

export function getCategoryLabel(category: DisplayToolCategory): string {
  switch (category) {
    case 'image':
      return 'Image Tool';
    case 'pdf':
      return 'PDF Tool';
    case 'document':
      return 'CV & Document';
    default:
      return 'Browser Utility';
  }
}
