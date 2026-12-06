import assert from 'node:assert/strict';
import test from 'node:test';
import { SUPPORTED_LOCALES } from '../../src/i18n/config';
import { COMMON_TRANSLATIONS, interpolateTemplate } from '../../src/i18n/translations/common';
import {
  HOME_TRANSLATIONS,
  STATIC_META_TRANSLATIONS,
  getLocalizedStaticMeta,
} from '../../src/i18n/translations/home';
import { LEGAL_TRANSLATIONS } from '../../src/i18n/translations/legal';

function extractPlaceholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
}

function assertStructureAndValuesMatch(
  baseValue: unknown,
  candidateValue: unknown,
  path: string,
  locale: string,
): void {
  if (typeof baseValue === 'string') {
    assert.equal(
      typeof candidateValue,
      'string',
      `[${locale}] Expected string at ${path}, received ${typeof candidateValue}`,
    );
    const candidateStr = candidateValue as string;
    assert.ok(candidateStr.trim().length > 0, `[${locale}] Empty translation string at ${path}`);
    assert.deepEqual(
      extractPlaceholders(candidateStr),
      extractPlaceholders(baseValue),
      `[${locale}] Placeholder mismatch at ${path}`,
    );
    return;
  }

  if (Array.isArray(baseValue)) {
    assert.ok(Array.isArray(candidateValue), `[${locale}] Expected array at ${path}`);
    const candidateArr = candidateValue as unknown[];
    assert.equal(
      candidateArr.length,
      baseValue.length,
      `[${locale}] Array length mismatch at ${path} (expected ${baseValue.length}, got ${candidateArr.length})`,
    );
    baseValue.forEach((item, index) => {
      assertStructureAndValuesMatch(item, candidateArr[index], `${path}[${index}]`, locale);
    });
    return;
  }

  if (baseValue && typeof baseValue === 'object') {
    assert.ok(
      candidateValue && typeof candidateValue === 'object' && !Array.isArray(candidateValue),
      `[${locale}] Expected object at ${path}`,
    );
    const baseRecord = baseValue as Record<string, unknown>;
    const candRecord = candidateValue as Record<string, unknown>;
    const baseKeys = Object.keys(baseRecord).sort();
    const candKeys = Object.keys(candRecord).sort();
    assert.deepEqual(candKeys, baseKeys, `[${locale}] Object keys mismatch at ${path}`);
    for (const key of baseKeys) {
      assertStructureAndValuesMatch(baseRecord[key], candRecord[key], `${path}.${key}`, locale);
    }
  }
}

function collectStrings(value: unknown, bucket: string[] = []): string[] {
  if (typeof value === 'string') {
    bucket.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, bucket);
  } else if (value && typeof value === 'object') {
    for (const entry of Object.values(value)) collectStrings(entry, bucket);
  }
  return bucket;
}

test('COMMON, HOME, STATIC_META, and LEGAL dictionaries have full structural & placeholder parity across EN, BN, AR', () => {
  for (const locale of SUPPORTED_LOCALES) {
    assertStructureAndValuesMatch(
      COMMON_TRANSLATIONS.en,
      COMMON_TRANSLATIONS[locale],
      'COMMON_TRANSLATIONS',
      locale,
    );
    assertStructureAndValuesMatch(
      HOME_TRANSLATIONS.en,
      HOME_TRANSLATIONS[locale],
      'HOME_TRANSLATIONS',
      locale,
    );
    assertStructureAndValuesMatch(
      STATIC_META_TRANSLATIONS.en,
      STATIC_META_TRANSLATIONS[locale],
      'STATIC_META_TRANSLATIONS',
      locale,
    );
    assertStructureAndValuesMatch(
      LEGAL_TRANSLATIONS.en,
      LEGAL_TRANSLATIONS[locale],
      'LEGAL_TRANSLATIONS',
      locale,
    );
  }
});

test('BN and AR translations contain authentic Bengali and Arabic script content', () => {
  const bnText = [
    ...collectStrings(COMMON_TRANSLATIONS.bn),
    ...collectStrings(HOME_TRANSLATIONS.bn),
    ...collectStrings(LEGAL_TRANSLATIONS.bn),
  ].join(' ');
  const arText = [
    ...collectStrings(COMMON_TRANSLATIONS.ar),
    ...collectStrings(HOME_TRANSLATIONS.ar),
    ...collectStrings(LEGAL_TRANSLATIONS.ar),
  ].join(' ');

  assert.match(bnText, /[\u0980-\u09FF]{10,}/, 'Bengali dictionary should contain Bengali script');
  assert.match(arText, /[\u0600-\u06FF]{10,}/, 'Arabic dictionary should contain Arabic script');
  assert.ok(
    !bnText.includes('undefined') && !arText.includes('undefined'),
    'Translations must not contain literal undefined strings',
  );
});

test('getLocalizedStaticMeta and interpolateTemplate return clean locale-specific values', () => {
  assert.equal(
    interpolateTemplate(COMMON_TRANSLATIONS.bn.toolsUi.addFavoriteTemplate, { tool: 'Merge PDF' }),
    'Merge PDF পছন্দ তালিকায় যোগ করুন',
  );
  assert.equal(
    interpolateTemplate(COMMON_TRANSLATIONS.ar.toolsUi.addFavoriteTemplate, { tool: 'Merge PDF' }),
    'إضافة Merge PDF إلى المفضلة',
  );

  const bnPrivacyMeta = getLocalizedStaticMeta('privacy-policy', 'bn');
  const arPrivacyMeta = getLocalizedStaticMeta('privacy-policy', 'ar');
  assert.match(bnPrivacyMeta.title, /[\u0980-\u09FF]/);
  assert.match(arPrivacyMeta.title, /[\u0600-\u06FF]/);
});
