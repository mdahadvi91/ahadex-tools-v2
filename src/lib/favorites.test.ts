import { describe, expect, it } from 'vitest';
import {
  sortRoutesWithFavorites,
  toggleFavoritePathList,
  writeFavoriteToolPaths,
} from './favorites';

describe('favorites helper', () => {
  it('toggles favorite paths cleanly with slash normalization', () => {
    const step1 = toggleFavoritePathList([], '/split-pdf');
    expect(step1.isFavorite).toBe(true);
    expect(step1.nextFavorites).toEqual(['/split-pdf/']);

    const step2 = toggleFavoritePathList(step1.nextFavorites, '/merge-pdf/');
    expect(step2.isFavorite).toBe(true);
    expect(step2.nextFavorites).toEqual(['/merge-pdf/', '/split-pdf/']);

    const step3 = toggleFavoritePathList(step2.nextFavorites, '/split-pdf/');
    expect(step3.isFavorite).toBe(false);
    expect(step3.nextFavorites).toEqual(['/merge-pdf/']);
  });

  it('pins favorite tools to position #1 while preserving original order for unpinned tools', () => {
    const routes = [
      { path: '/cv-maker/' },
      { path: '/image-compressor/' },
      { path: '/merge-pdf/' },
      { path: '/split-pdf/' },
    ];

    const sorted = sortRoutesWithFavorites(routes, ['/split-pdf/', '/image-compressor/']);
    expect(sorted.map((r) => r.path)).toEqual([
      '/split-pdf/',
      '/image-compressor/',
      '/cv-maker/',
      '/merge-pdf/',
    ]);

    const restored = sortRoutesWithFavorites(routes, []);
    expect(restored.map((r) => r.path)).toEqual(routes.map((r) => r.path));
  });

  it('deduplicates paths cleanly in writeFavoriteToolPaths', () => {
    expect(writeFavoriteToolPaths(['/cv-maker', '/cv-maker/', '/split-pdf/'])).toEqual([
      '/cv-maker/',
      '/split-pdf/',
    ]);
  });
});
