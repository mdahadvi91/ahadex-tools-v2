import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SUPPORTED_LOCALES,
  buildAlternateUrls,
  extractLocaleFromPath,
  getLocaleDescriptor,
  localizeHref,
  localizePath,
} from '../../src/i18n/config';

test('extractLocaleFromPath parses default, Bengali, and Arabic paths cleanly', () => {
  assert.deepEqual(extractLocaleFromPath('/'), { locale: 'en', basePath: '/' });
  assert.deepEqual(extractLocaleFromPath('/merge-pdf/'), {
    locale: 'en',
    basePath: '/merge-pdf/',
  });
  assert.deepEqual(extractLocaleFromPath('/bn'), { locale: 'bn', basePath: '/' });
  assert.deepEqual(extractLocaleFromPath('/bn/'), { locale: 'bn', basePath: '/' });
  assert.deepEqual(extractLocaleFromPath('/bn/merge-pdf'), {
    locale: 'bn',
    basePath: '/merge-pdf/',
  });
  assert.deepEqual(extractLocaleFromPath('/ar/cv-maker/'), {
    locale: 'ar',
    basePath: '/cv-maker/',
  });
  assert.deepEqual(extractLocaleFromPath('/en/about/'), {
    locale: 'en',
    basePath: '/about/',
  });
});

test('localizePath and localizeHref preserve base paths and hash/query fragments', () => {
  assert.equal(localizePath('/merge-pdf/', 'en'), '/merge-pdf/');
  assert.equal(localizePath('/merge-pdf/', 'bn'), '/bn/merge-pdf/');
  assert.equal(localizePath('/bn/merge-pdf/', 'ar'), '/ar/merge-pdf/');
  assert.equal(localizePath('/ar/about/', 'en'), '/about/');
  assert.equal(localizeHref('/#tools', 'bn'), '/bn/#tools');
  assert.equal(localizeHref('/#categories', 'ar'), '/ar/#categories');
  assert.equal(localizeHref('https://ahadex.online/', 'ar'), 'https://ahadex.online/');
});

test('getLocaleDescriptor marks Arabic as RTL and EN/BN as LTR', () => {
  assert.equal(getLocaleDescriptor('en').dir, 'ltr');
  assert.equal(getLocaleDescriptor('bn').dir, 'ltr');
  assert.equal(getLocaleDescriptor('ar').dir, 'rtl');
  assert.equal(SUPPORTED_LOCALES.length, 3);
});

test('buildAlternateUrls emits en, bn, ar, and x-default canonical alternates', () => {
  const alts = buildAlternateUrls('/bn/split-pdf/', 'https://ahadex.online');
  assert.deepEqual(alts, [
    { hreflang: 'en', href: 'https://ahadex.online/split-pdf/' },
    { hreflang: 'bn', href: 'https://ahadex.online/bn/split-pdf/' },
    { hreflang: 'ar', href: 'https://ahadex.online/ar/split-pdf/' },
    { hreflang: 'x-default', href: 'https://ahadex.online/split-pdf/' },
  ]);
});
