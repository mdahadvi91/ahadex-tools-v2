import { describe, expect, it } from 'vitest';
import type { AppRoute } from '../../router/route-types';
import { rankRelatedToolRoutes } from './RelatedTools';

const dummyLoad = async () => ({ default: () => null });

function makeRoute(slug: string, title: string): AppRoute {
  return {
    slug,
    path: `/${slug}/`,
    load: dummyLoad,
    meta: {
      path: `/${slug}/`,
      title,
      description: `${title} description`,
      indexable: true,
      sitemap: true,
    },
  };
}

const SAMPLE_ROUTES: AppRoute[] = [
  makeRoute('image-compressor', 'Image Compressor'),
  makeRoute('image-resizer', 'Image Resizer'),
  makeRoute('pdf-compressor', 'PDF Compressor'),
  makeRoute('merge-pdf', 'Merge PDF'),
  makeRoute('split-pdf', 'Split PDF'),
  makeRoute('pdf-to-jpg', 'PDF to JPG'),
  makeRoute('cv-maker', 'CV Maker'),
  makeRoute('word-counter', 'Word Counter'),
];

describe('rankRelatedToolRoutes', () => {
  it('excludes the current route and prioritizes same-category PDF tools first', () => {
    const ranked = rankRelatedToolRoutes(SAMPLE_ROUTES, '/pdf-compressor/', [], 4);
    expect(ranked.map((r) => r.slug)).toEqual([
      'merge-pdf',
      'split-pdf',
      'pdf-to-jpg',
      'image-compressor',
    ]);
  });

  it('pins favorite tools ahead within the same category before falling back to other categories', () => {
    const ranked = rankRelatedToolRoutes(
      SAMPLE_ROUTES,
      '/pdf-compressor/',
      ['/pdf-to-jpg/', '/word-counter/'],
      4,
    );
    expect(ranked.map((r) => r.slug)).toEqual([
      'pdf-to-jpg',
      'merge-pdf',
      'split-pdf',
      'word-counter',
    ]);
  });

  it('fills remaining slots gracefully when current category has no sibling tools', () => {
    const ranked = rankRelatedToolRoutes(SAMPLE_ROUTES, '/cv-maker/', [], 4);
    expect(ranked).toHaveLength(4);
    expect(ranked.some((r) => r.slug === 'cv-maker')).toBe(false);
  });

  it('keeps global favorite ordering when no currentPath is provided (homepage)', () => {
    const ranked = rankRelatedToolRoutes(SAMPLE_ROUTES, undefined, ['/word-counter/'], 3);
    expect(ranked.map((r) => r.slug)).toEqual([
      'word-counter',
      'image-compressor',
      'image-resizer',
    ]);
  });
});
