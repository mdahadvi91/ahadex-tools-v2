import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { assertValidEnvironment, resetEnvironmentCacheForTesting } from '../config/environment';
import {
  FAVORITE_TOOLS_STORAGE_KEY,
  readFavoriteToolPaths,
  writeFavoriteToolPaths,
} from './favorites';
import { formatBytes } from './format-bytes';

describe('formatBytes', () => {
  it('formats zero and binary size tiers accurately', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1024)).toBe('1.0 KB');
    expect(formatBytes(1536, 2)).toBe('1.50 KB');
    expect(formatBytes(1024 * 1024)).toBe('1.0 MB');
    expect(formatBytes(5 * 1024 ** 3, 0)).toBe('5 GB');
  });

  it('rejects negative, NaN, and infinite byte counts', () => {
    expect(() => formatBytes(-1)).toThrow(RangeError);
    expect(() => formatBytes(Number.NaN)).toThrow(RangeError);
    expect(() => formatBytes(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe('environment validation', () => {
  const snapshotEnv = { ...process.env };

  beforeEach(() => {
    resetEnvironmentCacheForTesting();
  });

  afterEach(() => {
    process.env = { ...snapshotEnv };
    resetEnvironmentCacheForTesting();
  });

  it('passes with valid production site URL and optional tracking/monetization IDs', () => {
    process.env.NODE_ENV = 'production';
    process.env.VITE_SITE_URL = 'https://ahadex.online';
    process.env.VITE_GA_MEASUREMENT_ID = 'G-ABC12345';
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '1234567890';
    process.env.VITE_ADSENSE_SLOT_TOOL_BELOW = '0987654321';
    process.env.VITE_CLARITY_PROJECT_ID = 'off';
    resetEnvironmentCacheForTesting();

    expect(() => assertValidEnvironment()).not.toThrow();
  });

  it('throws clear errors on malformed site URL, GA ID, AdSense publisher ID, or manual slot ID', () => {
    process.env.NODE_ENV = 'production';
    process.env.VITE_SITE_URL = 'https://ahadex.online/';
    resetEnvironmentCacheForTesting();
    expect(() => assertValidEnvironment()).toThrow(/VITE_SITE_URL/);

    process.env.VITE_SITE_URL = 'https://ahadex.online';
    process.env.VITE_GA_MEASUREMENT_ID = 'UA-12345';
    resetEnvironmentCacheForTesting();
    expect(() => assertValidEnvironment()).toThrow(/VITE_GA_MEASUREMENT_ID/);

    delete process.env.VITE_GA_MEASUREMENT_ID;
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'pub-invalid';
    resetEnvironmentCacheForTesting();
    expect(() => assertValidEnvironment()).toThrow(/VITE_ADSENSE_PUBLISHER_ID/);

    delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    process.env.VITE_ADSENSE_SLOT_HOME_MID = 'abc';
    resetEnvironmentCacheForTesting();
    expect(() => assertValidEnvironment()).toThrow(/VITE_ADSENSE_SLOT_HOME_MID/);

    delete process.env.VITE_ADSENSE_SLOT_HOME_MID;
    process.env.VITE_ADSENSE_SLOT_TOOL_BELOW = '12';
    resetEnvironmentCacheForTesting();
    expect(() => assertValidEnvironment()).toThrow(/VITE_ADSENSE_SLOT_TOOL_BELOW/);
  });
});

describe('favorites localStorage persistence & resilience', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('handles corrupted localStorage JSON gracefully and reads written paths', () => {
    window.localStorage.setItem(FAVORITE_TOOLS_STORAGE_KEY, '{bad json');
    expect(readFavoriteToolPaths()).toEqual([]);

    writeFavoriteToolPaths(['/merge-pdf', '/cv-maker/']);
    expect(readFavoriteToolPaths()).toEqual(['/merge-pdf/', '/cv-maker/']);
  });
});
