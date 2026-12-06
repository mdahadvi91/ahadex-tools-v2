/**
 * Content quality, helpful editorial depth (>=600 words), cross-tool prose uniqueness,
 * source-to-rendered HTML consistency, internal-link integrity, and verifiable-claims
 * validator across all tools and static informational pages.
 */

import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SUPPORTED_LOCALES, localizePath, type AppLocale } from '../../src/i18n/config';
import type { ValidationIssue, ValidationReport } from '../../src/types/tool';
import { fileExists, readTextFile, resolveFromRoot } from '../utils/file-utils';
import { discoverPublishedRoutes, discoverToolsFromFilesystem } from '../utils/route-discovery';
import { assertReportPassed, createValidationReport } from '../utils/validation-utils';
import { routeToDistHtmlPath } from '../validation/validate-routes';

export const MIN_HELPFUL_TOOL_WORDS = 600;
export const MIN_LOCALIZED_HELPFUL_TOOL_WORDS = 450;

export interface ToolContentShape {
  HERO?: { h1?: string; tagline?: string; subtitle?: string };
  DIRECT_ANSWER?: string;
  SECTIONS?: readonly {
    heading: string;
    paragraphs: readonly string[];
    list?: readonly string[];
  }[];
  HOW_IT_WORKS?: readonly { step: number; title: string; body: string }[];
  USE_CASES?: readonly { title: string; body: string }[];
  PRIVACY?: { heading: string; paragraphs: readonly string[] };
  LIMITATIONS?: { heading: string; list: readonly string[] };
  FAQ?: readonly { question: string; answer: string }[];
  REFERENCES?: readonly { label: string; url: string; note: string }[];
  INTERNAL_LINKS?: readonly { label: string; path: string }[];
}

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0).length;
}

function decodeHtmlEntities(value: string): string {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&#x27;', "'")
    .replaceAll('&apos;', "'")
    .replaceAll('<!-- -->', '');
}

function normalizeWhitespace(value: string): string {
  return decodeHtmlEntities(value).replace(/\s+/g, ' ').trim();
}

export function extractRenderedMainText(html: string): {
  mainVisibleText: string;
  h1Text: string;
} {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch?.[1] ?? html;

  const h1Match = mainHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Text = normalizeWhitespace((h1Match?.[1] ?? '').replace(/<[^>]+>/g, ' '));

  const visible = mainHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');

  return {
    mainVisibleText: normalizeWhitespace(visible),
    h1Text,
  };
}

export function inspectRenderedToolHtmlConsistency(
  html: string,
  content: ToolContentShape,
  target: string,
  issues: ValidationIssue[],
  minWords = MIN_HELPFUL_TOOL_WORDS,
): void {
  const { mainVisibleText, h1Text } = extractRenderedMainText(html);

  const expectedH1 = normalizeWhitespace(content.HERO?.h1 ?? '');
  if (expectedH1 && h1Text !== expectedH1) {
    issues.push({
      code: 'CONTENT_RENDERED_H1_MISMATCH',
      severity: 'critical',
      target,
      message: `Rendered <h1> ("${h1Text}") does not match source HERO.h1 ("${expectedH1}").`,
    });
  }

  const expectedTagline = normalizeWhitespace(content.HERO?.tagline ?? '');
  if (expectedTagline && !mainVisibleText.includes(expectedTagline)) {
    issues.push({
      code: 'CONTENT_RENDERED_TAGLINE_MISSING',
      severity: 'critical',
      target,
      message: 'Rendered HTML does not contain source HERO.tagline text.',
    });
  }

  const expectedDirectAnswer = normalizeWhitespace(content.DIRECT_ANSWER ?? '');
  if (expectedDirectAnswer && !mainVisibleText.includes(expectedDirectAnswer)) {
    issues.push({
      code: 'CONTENT_RENDERED_DIRECT_ANSWER_MISSING',
      severity: 'critical',
      target,
      message: 'Rendered HTML does not contain source DIRECT_ANSWER text.',
    });
  }

  for (const section of content.SECTIONS ?? []) {
    const heading = normalizeWhitespace(section.heading);
    if (heading && !mainVisibleText.includes(heading)) {
      issues.push({
        code: 'CONTENT_RENDERED_SECTION_MISSING',
        severity: 'critical',
        target,
        message: `Source section heading "${heading}" is missing from rendered HTML.`,
      });
    }
  }

  for (const item of content.FAQ ?? []) {
    const question = normalizeWhitespace(item.question);
    if (question && !mainVisibleText.includes(question)) {
      issues.push({
        code: 'CONTENT_RENDERED_FAQ_MISSING',
        severity: 'critical',
        target,
        message: `Source FAQ question "${question}" is missing from rendered HTML.`,
      });
    }
  }

  const renderedWordCount = countWords(mainVisibleText);
  if (renderedWordCount < minWords) {
    issues.push({
      code: 'CONTENT_RENDERED_THIN_HTML',
      severity: 'critical',
      target,
      message: `Rendered visible <main> word count (${renderedWordCount}) is below the ${minWords}-word editorial depth baseline.`,
    });
  }
}

export function checkVerifiableClaims(
  allText: string,
  target: string,
  issues: ValidationIssue[],
): void {
  const lower = allText.toLowerCase();

  if (/\blorem ipsum\b|\bcoming soon\b|\btbd\b|\btodo\b/.test(lower)) {
    issues.push({
      code: 'CONTENT_PLACEHOLDER_DETECTED',
      severity: 'critical',
      target,
      message: 'Content contains placeholder wording (TODO, TBD, coming soon, or lorem ipsum).',
    });
  }

  if (/\b(?:world'?s (?:best|leading|first)|revolutionary|fastest|#1|number one)\b/.test(lower)) {
    issues.push({
      code: 'CONTENT_UNVERIFIED_SUPERLATIVE',
      severity: 'critical',
      target,
      message: 'Content uses prohibited unverified marketing superlatives.',
    });
  }

  const strippedGuarantee = lower.replace(/not guaranteed/g, '');
  if (/\bguaranteed\b|\bguarantee\b/.test(strippedGuarantee)) {
    issues.push({
      code: 'CONTENT_BARE_GUARANTEE',
      severity: 'critical',
      target,
      message: 'Content makes an absolute "guarantee/guaranteed" claim without qualification.',
    });
  }

  if (
    /\boffline\b/.test(lower) &&
    !/(not guaranteed|not currently|may continue|without internet)/.test(lower)
  ) {
    issues.push({
      code: 'CONTENT_UNQUALIFIED_OFFLINE',
      severity: 'warning',
      target,
      message: 'Mentions "offline" without clarifying service worker caching limits.',
    });
  }
}

export function inspectToolContentModule(
  content: ToolContentShape,
  validRoutePaths: ReadonlySet<string>,
  target: string,
  issues: ValidationIssue[],
): void {
  if (!content.HERO?.h1 || !content.HERO.tagline) {
    issues.push({
      code: 'CONTENT_MISSING_HERO',
      severity: 'critical',
      target,
      message: 'content.ts must export HERO.h1 and HERO.tagline.',
    });
  }

  if (!content.DIRECT_ANSWER || content.DIRECT_ANSWER.trim().length < 80) {
    issues.push({
      code: 'CONTENT_WEAK_DIRECT_ANSWER',
      severity: 'critical',
      target,
      message: 'DIRECT_ANSWER is missing or shorter than 80 characters.',
    });
  }

  const sections = content.SECTIONS ?? [];
  if (sections.length < 6) {
    issues.push({
      code: 'CONTENT_FEW_SECTIONS',
      severity: 'critical',
      target,
      message: `Tool needs at least 6 prose sections (found ${sections.length}).`,
    });
  }

  const faq = content.FAQ ?? [];
  if (faq.length < 8) {
    issues.push({
      code: 'CONTENT_FEW_FAQ',
      severity: 'critical',
      target,
      message: `Tool needs at least 8 FAQ items (found ${faq.length}).`,
    });
  }

  if ((content.HOW_IT_WORKS?.length ?? 0) < 3) {
    issues.push({
      code: 'CONTENT_FEW_STEPS',
      severity: 'critical',
      target,
      message: 'HOW_IT_WORKS must have at least 3 steps.',
    });
  }

  if ((content.LIMITATIONS?.list.length ?? 0) < 2) {
    issues.push({
      code: 'CONTENT_MISSING_LIMITATIONS',
      severity: 'critical',
      target,
      message: 'LIMITATIONS section must document at least 2 explicit limits.',
    });
  }

  const references = content.REFERENCES ?? [];
  if (references.length < 2) {
    issues.push({
      code: 'CONTENT_FEW_REFERENCES',
      severity: 'warning',
      target,
      message: 'Include at least 2 external HTTPS technical references.',
    });
  }
  for (const ref of references) {
    if (!ref.url.startsWith('https://')) {
      issues.push({
        code: 'CONTENT_INSECURE_REFERENCE',
        severity: 'critical',
        target,
        message: `Reference URL must use HTTPS: ${ref.url}`,
      });
    }
  }

  const internalLinks = content.INTERNAL_LINKS ?? [];
  if (internalLinks.length < 3) {
    issues.push({
      code: 'CONTENT_FEW_INTERNAL_LINKS',
      severity: 'critical',
      target,
      message: 'Provide at least 3 internal links to tools or core site pages.',
    });
  }
  for (const link of internalLinks) {
    if (!validRoutePaths.has(link.path)) {
      issues.push({
        code: 'CONTENT_BROKEN_INTERNAL_LINK',
        severity: 'critical',
        target,
        message: `Internal link "${link.path}" does not match any live published route.`,
      });
    }
  }

  const combinedProse = [
    content.HERO?.tagline ?? '',
    content.HERO?.subtitle ?? '',
    content.DIRECT_ANSWER ?? '',
    ...sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
    ...faq.flatMap((f) => [f.question, f.answer]),
  ].join(' ');

  const words = countWords(combinedProse);
  if (words < MIN_HELPFUL_TOOL_WORDS) {
    issues.push({
      code: 'CONTENT_THIN_WORD_COUNT',
      severity: 'critical',
      target,
      message: `Tool prose word count (${words}) is below the ${MIN_HELPFUL_TOOL_WORDS}-word helpfulness baseline.`,
    });
  }

  checkVerifiableClaims(combinedProse, target, issues);
}

const REQUIRED_STATIC_PAGE_FILES = [
  'src/pages/About.tsx',
  'src/pages/Contact.tsx',
  'src/pages/PrivacyPolicy.tsx',
  'src/pages/Terms.tsx',
  'src/pages/Disclaimer.tsx',
  'src/pages/CookiePolicy.tsx',
] as const;

export async function runContentValidation(
  optionsInput?:
    | string
    | {
        toolsRoot?: string;
        distDir?: string;
        verifyDist?: boolean;
      },
): Promise<ValidationReport> {
  const options =
    typeof optionsInput === 'string' ? { toolsRoot: optionsInput } : (optionsInput ?? {});
  const distDir = options.distDir ?? resolveFromRoot('dist');
  const verifyDist = Boolean(options.verifyDist);

  const issues: ValidationIssue[] = [];
  const seenH1s = new Map<string, string>();
  let checkedCount = 0;

  const publishedRoutes = await discoverPublishedRoutes(options.toolsRoot);
  const validRoutePaths = new Set(publishedRoutes.map((r) => r.path));

  for (const relPage of REQUIRED_STATIC_PAGE_FILES) {
    checkedCount++;
    const fullPath = resolveFromRoot(relPage);
    if (!fileExists(fullPath)) {
      issues.push({
        code: 'CONTENT_STATIC_PAGE_MISSING',
        severity: 'critical',
        target: relPage,
        message: `Required informational page missing: ${relPage}`,
      });
      continue;
    }
    const source = readTextFile(fullPath);
    if (source.includes('TODO:') || source.includes('Lorem ipsum')) {
      issues.push({
        code: 'CONTENT_STATIC_PAGE_PLACEHOLDER',
        severity: 'critical',
        target: relPage,
        message: `Informational page contains unfinished placeholder text.`,
      });
    }
    if (source.length < 400) {
      issues.push({
        code: 'CONTENT_STATIC_PAGE_THIN',
        severity: 'critical',
        target: relPage,
        message: `Informational page content appears overly thin (${source.length} chars).`,
      });
    }
  }

  const tools = await discoverToolsFromFilesystem(options.toolsRoot);
  const seenParagraphs = new Map<string, string>();
  for (const tool of tools) {
    if (!tool.implemented) continue;
    checkedCount++;
    const target = `tool:${tool.slug}`;
    const contentPath = path.join(tool.directory, 'content.ts');
    if (!fileExists(contentPath)) {
      issues.push({
        code: 'CONTENT_FILE_MISSING',
        severity: 'critical',
        target,
        message: 'Tool is missing content.ts.',
      });
      continue;
    }

    const mod = (await import(pathToFileURL(contentPath).href)) as ToolContentShape;
    inspectToolContentModule(mod, validRoutePaths, target, issues);

    const proseBlocks = [
      ...(mod.SECTIONS ?? []).flatMap((s) => s.paragraphs),
      ...(mod.PRIVACY?.paragraphs ?? []),
      ...(mod.FAQ ?? []).map((f) => f.answer),
    ];
    for (const block of proseBlocks) {
      const normalized = normalizeWhitespace(block).toLowerCase();
      if (countWords(normalized) < 10) continue;
      const previousOwner = seenParagraphs.get(normalized);
      if (previousOwner && previousOwner !== target) {
        issues.push({
          code: 'CONTENT_DUPLICATE_PROSE',
          severity: 'critical',
          target,
          message: `Copied paragraph duplicates content from ${previousOwner}: "${normalized.slice(0, 72)}..."`,
        });
      } else {
        seenParagraphs.set(normalized, target);
      }
    }

    const h1 = mod.HERO?.h1?.trim().toLowerCase();
    if (h1) {
      if (seenH1s.has(h1)) {
        issues.push({
          code: 'CONTENT_DUPLICATE_H1',
          severity: 'critical',
          target,
          message: `HERO.h1 "${mod.HERO?.h1}" duplicates ${seenH1s.get(h1)}.`,
        });
      } else {
        seenH1s.set(h1, target);
      }
    }

    if (verifyDist) {
      checkedCount++;
      const distHtmlPath = routeToDistHtmlPath(tool.routePath, distDir);
      if (!fileExists(distHtmlPath)) {
        issues.push({
          code: 'CONTENT_DIST_HTML_MISSING',
          severity: 'critical',
          target,
          message: `Prerendered HTML missing at ${distHtmlPath} for source-vs-rendered content verification.`,
        });
      } else {
        const renderedHtml = readTextFile(distHtmlPath);
        inspectRenderedToolHtmlConsistency(renderedHtml, mod, `${target}:rendered-html`, issues);
      }

      const translationsPath = path.join(tool.directory, 'translations.ts');
      if (fileExists(translationsPath)) {
        const transMod = (await import(pathToFileURL(translationsPath).href)) as Record<
          string,
          unknown
        >;
        const dictKey = Object.keys(transMod).find((k) => k.endsWith('_TRANSLATIONS'));
        const translationsDict = dictKey
          ? (transMod[dictKey] as Partial<
              Record<
                AppLocale,
                {
                  hero?: { h1?: string; tagline?: string; directAnswer?: string };
                  content?: {
                    sections?: readonly { heading: string }[];
                    faq?: readonly { question: string }[];
                  };
                }
              >
            >)
          : undefined;

        for (const locale of SUPPORTED_LOCALES) {
          if (locale === 'en') continue;
          checkedCount++;
          const localizedRoute = localizePath(tool.routePath, locale);
          const localizedDistPath = routeToDistHtmlPath(localizedRoute, distDir);
          const locTarget = `${target}:${locale}:rendered-html`;
          if (!fileExists(localizedDistPath)) {
            issues.push({
              code: 'CONTENT_DIST_HTML_MISSING',
              severity: 'critical',
              target: locTarget,
              message: `Prerendered localized HTML missing at ${localizedDistPath}.`,
            });
            continue;
          }

          const entry = translationsDict?.[locale];
          if (!entry) continue;

          const localizedHtml = readTextFile(localizedDistPath);
          const localizedShape: ToolContentShape = {
            HERO: {
              h1: entry.hero?.h1,
              tagline: entry.hero?.tagline,
            },
            DIRECT_ANSWER: entry.hero?.directAnswer,
            SECTIONS: (entry.content?.sections ?? []).map((s) => ({
              heading: s.heading,
              paragraphs: [],
            })),
            FAQ: (entry.content?.faq ?? []).map((f) => ({
              question: f.question,
              answer: '',
            })),
          };
          inspectRenderedToolHtmlConsistency(
            localizedHtml,
            localizedShape,
            locTarget,
            issues,
            MIN_LOCALIZED_HELPFUL_TOOL_WORDS,
          );
        }
      }
    }
  }

  if (verifyDist) {
    for (const staticRoute of publishedRoutes.filter((r) => r.kind === 'static')) {
      checkedCount++;
      const distHtmlPath = routeToDistHtmlPath(staticRoute.path, distDir);
      if (!fileExists(distHtmlPath)) {
        issues.push({
          code: 'CONTENT_STATIC_DIST_HTML_MISSING',
          severity: 'critical',
          target: staticRoute.path,
          message: `Prerendered static HTML missing at ${distHtmlPath}.`,
        });
        continue;
      }
      const { mainVisibleText, h1Text } = extractRenderedMainText(readTextFile(distHtmlPath));
      if (!h1Text) {
        issues.push({
          code: 'CONTENT_STATIC_DIST_H1_MISSING',
          severity: 'critical',
          target: staticRoute.path,
          message: `Prerendered static HTML ${staticRoute.path} renders an empty <h1>.`,
        });
      }
      if (countWords(mainVisibleText) < 60) {
        issues.push({
          code: 'CONTENT_STATIC_DIST_THIN',
          severity: 'critical',
          target: staticRoute.path,
          message: `Prerendered static HTML ${staticRoute.path} rendered thin visible content.`,
        });
      }
    }
  }

  return createValidationReport(
    verifyDist ? 'content:source-and-rendered-html' : 'content:quality',
    checkedCount,
    issues,
  );
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const verifyDist = process.argv.includes('--verify-dist');
  const strict = process.argv.includes('--strict');
  const report = await runContentValidation({ verifyDist });
  assertReportPassed(report, strict);
}
