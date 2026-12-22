import assert from 'node:assert/strict';
import test from 'node:test';
import { SUPPORTED_LOCALES, type AppLocale } from '../../src/i18n/config';
import { getLocalizedRouteMeta } from '../../src/lib/tool-display';
import type { RouteMeta } from '../../src/router/route-types';
import blurPhotoManifest from '../../src/tools/blur-photo/manifest';
import { buildSchema as buildBlurPhotoSchema } from '../../src/tools/blur-photo/schema';
import { BLUR_PHOTO_TRANSLATIONS } from '../../src/tools/blur-photo/translations';
import cvMakerManifest from '../../src/tools/cv-maker/manifest';
import { buildSchema as buildCvMakerSchema } from '../../src/tools/cv-maker/schema';
import { CV_MAKER_TRANSLATIONS } from '../../src/tools/cv-maker/translations';
import faviconGeneratorManifest from '../../src/tools/favicon-generator/manifest';
import { buildSchema as buildFaviconGeneratorSchema } from '../../src/tools/favicon-generator/schema';
import { FAVICON_GENERATOR_TRANSLATIONS } from '../../src/tools/favicon-generator/translations';
import imageCompressorManifest from '../../src/tools/image-compressor/manifest';
import { buildSchema as buildImageCompressorSchema } from '../../src/tools/image-compressor/schema';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from '../../src/tools/image-compressor/translations';
import imageMetadataRemoverManifest from '../../src/tools/image-metadata-remover/manifest';
import { buildSchema as buildImageMetadataRemoverSchema } from '../../src/tools/image-metadata-remover/schema';
import { IMAGE_METADATA_REMOVER_TRANSLATIONS } from '../../src/tools/image-metadata-remover/translations';
import imageResizerManifest from '../../src/tools/image-resizer/manifest';
import { buildSchema as buildImageResizerSchema } from '../../src/tools/image-resizer/schema';
import { IMAGE_RESIZER_TRANSLATIONS } from '../../src/tools/image-resizer/translations';
import imageToPdfManifest from '../../src/tools/image-to-pdf/manifest';
import { buildSchema as buildImageToPdfSchema } from '../../src/tools/image-to-pdf/schema';
import { IMAGE_TO_PDF_TRANSLATIONS } from '../../src/tools/image-to-pdf/translations';
import jsonToCsvManifest from '../../src/tools/json-to-csv/manifest';
import { buildSchema as buildJsonToCsvSchema } from '../../src/tools/json-to-csv/schema';
import { JSON_TO_CSV_TRANSLATIONS } from '../../src/tools/json-to-csv/translations';
import mergePdfManifest from '../../src/tools/merge-pdf/manifest';
import { buildSchema as buildMergePdfSchema } from '../../src/tools/merge-pdf/schema';
import { MERGE_PDF_TRANSLATIONS } from '../../src/tools/merge-pdf/translations';
import onlineStopwatchManifest from '../../src/tools/online-stopwatch/manifest';
import { buildSchema as buildOnlineStopwatchSchema } from '../../src/tools/online-stopwatch/schema';
import { ONLINE_STOPWATCH_TRANSLATIONS } from '../../src/tools/online-stopwatch/translations';
import onlineTimerManifest from '../../src/tools/online-timer/manifest';
import { buildSchema as buildOnlineTimerSchema } from '../../src/tools/online-timer/schema';
import { ONLINE_TIMER_TRANSLATIONS } from '../../src/tools/online-timer/translations';
import pdfCompressorManifest from '../../src/tools/pdf-compressor/manifest';
import { buildSchema as buildPdfCompressorSchema } from '../../src/tools/pdf-compressor/schema';
import { PDF_COMPRESSOR_TRANSLATIONS } from '../../src/tools/pdf-compressor/translations';
import pdfToJpgManifest from '../../src/tools/pdf-to-jpg/manifest';
import { buildSchema as buildPdfToJpgSchema } from '../../src/tools/pdf-to-jpg/schema';
import { PDF_TO_JPG_TRANSLATIONS } from '../../src/tools/pdf-to-jpg/translations';
import removeBackgroundManifest from '../../src/tools/remove-background/manifest';
import { buildSchema as buildRemoveBackgroundSchema } from '../../src/tools/remove-background/schema';
import { REMOVE_BACKGROUND_TRANSLATIONS } from '../../src/tools/remove-background/translations';
import scientificCalculatorManifest from '../../src/tools/scientific-calculator/manifest';
import { buildSchema as buildScientificCalculatorSchema } from '../../src/tools/scientific-calculator/schema';
import { SCIENTIFIC_CALCULATOR_TRANSLATIONS } from '../../src/tools/scientific-calculator/translations';
import splitPdfManifest from '../../src/tools/split-pdf/manifest';
import { buildSchema as buildSplitPdfSchema } from '../../src/tools/split-pdf/schema';
import { SPLIT_PDF_TRANSLATIONS } from '../../src/tools/split-pdf/translations';
import wordCounterManifest from '../../src/tools/word-counter/manifest';
import { buildSchema as buildWordCounterSchema } from '../../src/tools/word-counter/schema';
import { WORD_COUNTER_TRANSLATIONS } from '../../src/tools/word-counter/translations';

const BANNED_COPY_PATTERNS = [
  /\bTODO\b/i,
  /\bcoming soon\b/i,
  /\blorem ipsum\b/i,
  /\bworld's best\b/i,
  /\brevolutionary\b/i,
  /(?:^|\s)#1(?:\s|$)/,
];

const TOOLS_UNDER_TEST = [
  {
    slug: 'merge-pdf',
    manifest: mergePdfManifest,
    translations: MERGE_PDF_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildMergePdfSchema,
  },
  {
    slug: 'split-pdf',
    manifest: splitPdfManifest,
    translations: SPLIT_PDF_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildSplitPdfSchema,
  },
  {
    slug: 'pdf-compressor',
    manifest: pdfCompressorManifest,
    translations: PDF_COMPRESSOR_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildPdfCompressorSchema,
  },
  {
    slug: 'image-compressor',
    manifest: imageCompressorManifest,
    translations: IMAGE_COMPRESSOR_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildImageCompressorSchema,
  },
  {
    slug: 'image-resizer',
    manifest: imageResizerManifest,
    translations: IMAGE_RESIZER_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildImageResizerSchema,
  },
  {
    slug: 'image-to-pdf',
    manifest: imageToPdfManifest,
    translations: IMAGE_TO_PDF_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildImageToPdfSchema,
  },
  {
    slug: 'remove-background',
    manifest: removeBackgroundManifest,
    translations: REMOVE_BACKGROUND_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildRemoveBackgroundSchema,
  },
  {
    slug: 'cv-maker',
    manifest: cvMakerManifest,
    translations: CV_MAKER_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildCvMakerSchema,
  },
  {
    slug: 'image-metadata-remover',
    manifest: imageMetadataRemoverManifest,
    translations: IMAGE_METADATA_REMOVER_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildImageMetadataRemoverSchema,
  },
  {
    slug: 'blur-photo',
    manifest: blurPhotoManifest,
    translations: BLUR_PHOTO_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildBlurPhotoSchema,
  },
  {
    slug: 'json-to-csv',
    manifest: jsonToCsvManifest,
    translations: JSON_TO_CSV_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildJsonToCsvSchema,
  },
  {
    slug: 'favicon-generator',
    manifest: faviconGeneratorManifest,
    translations: FAVICON_GENERATOR_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildFaviconGeneratorSchema,
  },
  {
    slug: 'online-timer',
    manifest: onlineTimerManifest,
    translations: ONLINE_TIMER_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildOnlineTimerSchema,
  },
  {
    slug: 'word-counter',
    manifest: wordCounterManifest,
    translations: WORD_COUNTER_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildWordCounterSchema,
  },
  {
    slug: 'scientific-calculator',
    manifest: scientificCalculatorManifest,
    translations: SCIENTIFIC_CALCULATOR_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildScientificCalculatorSchema,
  },
  {
    slug: 'pdf-to-jpg',
    manifest: pdfToJpgManifest,
    translations: PDF_TO_JPG_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildPdfToJpgSchema,
  },
  {
    slug: 'online-stopwatch',
    manifest: onlineStopwatchManifest,
    translations: ONLINE_STOPWATCH_TRANSLATIONS as Record<AppLocale, unknown>,
    buildSchema: buildOnlineStopwatchSchema,
  },
] as const;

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
    assert.ok(candidateStr.trim().length > 0, `[${locale}] Empty string at ${path}`);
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

test('all 17 tool manifests provide complete EN, BN, and AR metadata', () => {
  for (const tool of TOOLS_UNDER_TEST) {
    assert.ok(tool.manifest.locales, `${tool.slug} should define locales`);
    for (const locale of SUPPORTED_LOCALES) {
      const entry = tool.manifest.locales?.[locale];
      assert.ok(entry, `${tool.slug} missing locales.${locale}`);
      assert.ok(entry.shortName.trim().length > 0, `${tool.slug}.${locale}.shortName empty`);
      assert.ok(entry.title.trim().length > 0, `${tool.slug}.${locale}.title empty`);
      assert.ok(entry.description.trim().length > 0, `${tool.slug}.${locale}.description empty`);
    }
    assert.match(tool.manifest.locales!.bn!.shortName, /[\u0980-\u09FF]/);
    assert.match(tool.manifest.locales!.bn!.title, /[\u0980-\u09FF]/);
    assert.match(tool.manifest.locales!.ar!.shortName, /[\u0600-\u06FF]/);
    assert.match(tool.manifest.locales!.ar!.title, /[\u0600-\u06FF]/);

    const routeMeta: RouteMeta = {
      path: tool.manifest.path,
      title: tool.manifest.title,
      description: tool.manifest.description,
      locales: tool.manifest.locales,
      indexable: tool.manifest.indexable,
      sitemap: tool.manifest.sitemap,
    };
    assert.equal(
      getLocalizedRouteMeta(routeMeta, 'bn').shortName,
      tool.manifest.locales!.bn!.shortName,
    );
    assert.equal(
      getLocalizedRouteMeta(routeMeta, 'ar').shortName,
      tool.manifest.locales!.ar!.shortName,
    );
  }
});

test('all 17 tool dictionaries maintain full structural parity, placeholder alignment, authentic scripts, and zero banned phrases', () => {
  for (const tool of TOOLS_UNDER_TEST) {
    for (const locale of SUPPORTED_LOCALES) {
      assertStructureAndValuesMatch(
        tool.translations.en,
        tool.translations[locale],
        `${tool.slug}.translations`,
        locale,
      );

      const strings = collectStrings(tool.translations[locale]);
      const joined = strings.join(' ');
      assert.ok(
        !joined.includes('undefined'),
        `${tool.slug}.${locale} contains literal "undefined"`,
      );
      for (const pattern of BANNED_COPY_PATTERNS) {
        assert.ok(
          !pattern.test(joined),
          `${tool.slug}.${locale} matched banned copy pattern ${pattern.source}`,
        );
      }
    }

    const bnJoined = collectStrings(tool.translations.bn).join(' ');
    const arJoined = collectStrings(tool.translations.ar).join(' ');
    const bnCharCount = (bnJoined.match(/[\u0980-\u09FF]/g) ?? []).length;
    const arCharCount = (arJoined.match(/[\u0600-\u06FF]/g) ?? []).length;
    assert.ok(bnCharCount >= 500, `${tool.slug}.bn lacks Bengali script (${bnCharCount} chars)`);
    assert.ok(arCharCount >= 500, `${tool.slug}.ar lacks Arabic script (${arCharCount} chars)`);
  }
});

test('all tool schema builders emit localized canonical URLs, inLanguage, and breadcrumbs with 1-arg EN default', () => {
  const origin = 'https://ahadex.online';

  const findNode = (graph: ReadonlyArray<unknown>, type: string) =>
    graph.find((n) => (n as Record<string, unknown>)['@type'] === type) as
      Record<string, unknown> | undefined;

  for (const tool of TOOLS_UNDER_TEST) {
    const defaultSchema = tool.buildSchema(origin);
    const defaultWebApp = findNode(defaultSchema['@graph'], 'WebApplication')!;
    assert.equal(defaultWebApp.url, `${origin}${tool.manifest.path}`);
    assert.equal(defaultWebApp.inLanguage, 'en');

    const bnSchema = tool.buildSchema(origin, 'bn');
    const bnWebApp = findNode(bnSchema['@graph'], 'WebApplication')!;
    const bnFaq = findNode(bnSchema['@graph'], 'FAQPage')!;
    const bnBreadcrumbs = findNode(bnSchema['@graph'], 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    assert.equal(bnWebApp.url, `${origin}/bn${tool.manifest.path}`);
    assert.equal(bnWebApp.inLanguage, 'bn');
    assert.equal(bnFaq.inLanguage, 'bn');
    assert.equal(bnBreadcrumbs.itemListElement[0].item, `${origin}/bn/`);
    assert.equal(bnBreadcrumbs.itemListElement[1].item, `${origin}/bn${tool.manifest.path}`);
    assert.match(bnBreadcrumbs.itemListElement[1].name, /[\u0980-\u09FF]/);

    const arSchema = tool.buildSchema(origin, 'ar');
    const arWebApp = findNode(arSchema['@graph'], 'WebApplication')!;
    const arFaq = findNode(arSchema['@graph'], 'FAQPage')!;
    const arBreadcrumbs = findNode(arSchema['@graph'], 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    assert.equal(arWebApp.url, `${origin}/ar${tool.manifest.path}`);
    assert.equal(arWebApp.inLanguage, 'ar');
    assert.equal(arFaq.inLanguage, 'ar');
    assert.equal(arBreadcrumbs.itemListElement[0].item, `${origin}/ar/`);
    assert.equal(arBreadcrumbs.itemListElement[1].item, `${origin}/ar${tool.manifest.path}`);
    assert.match(arBreadcrumbs.itemListElement[1].name, /[\u0600-\u06FF]/);
  }
});
