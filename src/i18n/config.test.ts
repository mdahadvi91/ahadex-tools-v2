import { describe, expect, it } from 'vitest';
import {
  SUPPORTED_LOCALES,
  buildAlternateUrls,
  extractLocaleFromPath,
  getLocaleDescriptor,
  localizeHref,
  localizePath,
} from './config';

describe('i18n URL, locale, and hreflang helpers', () => {
  it('supports EN, BN, and AR with accurate text directions and font metadata', () => {
    expect(SUPPORTED_LOCALES).toEqual(['en', 'bn', 'ar']);
    expect(getLocaleDescriptor('en').dir).toBe('ltr');
    expect(getLocaleDescriptor('bn').dir).toBe('ltr');
    expect(getLocaleDescriptor('ar').dir).toBe('rtl');
    expect(getLocaleDescriptor('en').fontStylesheetHref).toBeUndefined();
    expect(getLocaleDescriptor('bn').fontStylesheetHref).toContain('Hind+Siliguri');
    expect(getLocaleDescriptor('ar').fontStylesheetHref).toContain('Cairo');
  });

  it('extracts locale and normalizes basePath across localized and legacy routes', () => {
    expect(extractLocaleFromPath('/')).toEqual({ locale: 'en', basePath: '/' });
    expect(extractLocaleFromPath('/bn')).toEqual({ locale: 'bn', basePath: '/' });
    expect(extractLocaleFromPath('/ar/merge-pdf')).toEqual({
      locale: 'ar',
      basePath: '/merge-pdf/',
    });
    expect(extractLocaleFromPath('/en/privacy-policy/')).toEqual({
      locale: 'en',
      basePath: '/privacy-policy/',
    });
  });

  it('localizes paths and href fragments cleanly across locales', () => {
    expect(localizePath('/', 'bn')).toBe('/bn/');
    expect(localizePath('/bn/image-to-pdf/', 'ar')).toBe('/ar/image-to-pdf/');
    expect(localizePath('/ar/image-to-pdf/', 'en')).toBe('/image-to-pdf/');
    expect(localizeHref('/#tools', 'ar')).toBe('/ar/#tools');
  });

  it('builds complete bidirectional hreflang links including x-default', () => {
    expect(buildAlternateUrls('/ar/cv-maker/', 'https://ahadex.online')).toEqual([
      { hreflang: 'en', href: 'https://ahadex.online/cv-maker/' },
      { hreflang: 'bn', href: 'https://ahadex.online/bn/cv-maker/' },
      { hreflang: 'ar', href: 'https://ahadex.online/ar/cv-maker/' },
      { hreflang: 'x-default', href: 'https://ahadex.online/cv-maker/' },
    ]);
  });
});
