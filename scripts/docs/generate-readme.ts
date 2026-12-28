/**
 * Automatic README generator for AHADEX Tools.
 *
 * Scans `src/tools/[slug]/index.ts` via the shared filesystem discovery module
 * so adding or removing a live tool automatically updates the tool count,
 * route count, category table, and direct EN/BN/AR live links in `README.md`
 * without any manual editing or central registry.
 *
 * Usage:
 *   npx tsx scripts/docs/generate-readme.ts           # update README.md
 *   npx tsx scripts/docs/generate-readme.ts --check   # fail if README.md is out of date
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG, STATIC_PAGE_ROUTES } from '../../config/site.config';
import { localizePath } from '../../src/i18n/config';
import { readTextFile, resolveFromRoot, writeTextFile } from '../utils/file-utils';
import {
  discoverPublishedRoutes,
  discoverToolsFromFilesystem,
  type DiscoveredToolEntry,
} from '../utils/route-discovery';

const TOOLS_SECTION_PATTERN = /<!-- TOOLS-SECTION:START -->[\s\S]*?<!-- TOOLS-SECTION:END -->/;
const TOOLS_COUNT_PATTERN = /<!-- TOOLS-COUNT:START -->[\s\S]*?<!-- TOOLS-COUNT:END -->/g;
const ROUTES_COUNT_PATTERN = /<!-- ROUTES-COUNT:START -->[\s\S]*?<!-- ROUTES-COUNT:END -->/g;

const CATEGORY_LABELS: Readonly<Record<string, string>> = {
  image: 'Image Tools',
  pdf: 'PDF Tools',
  document: 'Document & Career Tools',
  cv: 'CV & Resume Tools',
  text: 'Writing & Text Tools',
  data: 'Data & Developer Tools',
  developer: 'Developer Tools',
  utility: 'Productivity & Utilities',
  time: 'Time & Focus Tools',
  math: 'Math & Science Tools',
  audio: 'Audio Tools',
  video: 'Video Tools',
};

const CATEGORY_ORDER: readonly string[] = [
  'Image Tools',
  'PDF Tools',
  'Document & Career Tools',
  'CV & Resume Tools',
  'Writing & Text Tools',
  'Data & Developer Tools',
  'Developer Tools',
  'Audio Tools',
  'Video Tools',
  'Time & Focus Tools',
  'Math & Science Tools',
  'Productivity & Utilities',
];

export function formatReadmeCategory(category: string): string {
  const normalized = category.trim().toLowerCase();
  if (!normalized) {
    return 'Online Utilities';
  }
  return (
    CATEGORY_LABELS[normalized] ??
    `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)} Tools`
  );
}

function escapeTableCell(value: string): string {
  return value.replaceAll('|', '\\|').replaceAll('\r', ' ').replaceAll('\n', ' ').trim();
}

export function renderMarkdownTable(
  headers: readonly string[],
  rows: readonly (readonly string[])[],
): string {
  const allRows = [headers, ...rows];
  const widths = headers.map((_, colIndex) =>
    Math.max(3, ...allRows.map((row) => (row[colIndex] ?? '').length)),
  );

  const formatRow = (row: readonly string[]): string =>
    `| ${row.map((cell, colIndex) => cell.padEnd(widths[colIndex])).join(' | ')} |`;

  const separator = `| ${widths.map((width) => '-'.repeat(width)).join(' | ')} |`;
  return [formatRow(headers), separator, ...rows.map(formatRow)].join('\n');
}

function getCategoryRank(label: string): number {
  const index = CATEGORY_ORDER.indexOf(label);
  return index === -1 ? CATEGORY_ORDER.length : index;
}

export interface BuildToolsSectionOptions {
  readonly tools: readonly DiscoveredToolEntry[];
  readonly routeCount: number;
  readonly staticPageCount?: number;
  readonly origin?: string;
}

export function buildToolsSectionMarkdown(options: BuildToolsSectionOptions): string {
  const origin = (options.origin ?? SITE_CONFIG.origin).replace(/\/+$/, '');
  const staticPageCount =
    options.staticPageCount ?? STATIC_PAGE_ROUTES.filter((route) => route.indexable).length;

  const liveTools = options.tools
    .filter((tool) => tool.implemented && tool.status === 'live' && tool.indexable)
    .slice()
    .sort((a, b) => {
      const catA = formatReadmeCategory(a.metadata?.category ?? 'utility');
      const catB = formatReadmeCategory(b.metadata?.category ?? 'utility');
      const rankDiff = getCategoryRank(catA) - getCategoryRank(catB);
      if (rankDiff !== 0) return rankDiff;
      const catCmp = catA.localeCompare(catB);
      if (catCmp !== 0) return catCmp;
      if (a.launchOrder !== b.launchOrder) return a.launchOrder - b.launchOrder;
      return a.slug.localeCompare(b.slug);
    });

  const rows = liveTools.map((tool) => {
    const categoryLabel = formatReadmeCategory(tool.metadata?.category ?? 'utility');
    const displayName = escapeTableCell(tool.locales?.en?.shortName ?? tool.title);
    const basePath = tool.routePath;
    const enUrl = `${origin}${localizePath(basePath, 'en')}`;
    const bnUrl = `${origin}${localizePath(basePath, 'bn')}`;
    const arUrl = `${origin}${localizePath(basePath, 'ar')}`;

    return [
      `**${escapeTableCell(categoryLabel)}**`,
      `[${displayName}](${enUrl})`,
      `[EN](${enUrl}) · [BN](${bnUrl}) · [AR](${arUrl})`,
    ];
  });

  const table = renderMarkdownTable(['Category', 'Tool', 'Live Links'], rows);

  return [
    '<!-- TOOLS-SECTION:START -->',
    '',
    `## All ${liveTools.length} Published Tools`,
    '',
    '<!-- Auto-generated from src/tools/[slug]/index.ts via `npm run generate:readme`. Do not edit this table manually. -->',
    '',
    table,
    '',
    `All **${liveTools.length}** tools and **${staticPageCount}** informational pages (Home, About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy, Guides hub, and practical guide articles) are published across English ([\`/\`](${origin}/)), Bengali ([\`/bn/\`](${origin}/bn/)), and Arabic RTL ([\`/ar/\`](${origin}/ar/)), producing **${options.routeCount}** static URLs in \`sitemap.xml\` plus legacy \`301\` redirects for \`/tools/*\` and \`/tool/*\`.`,
    '<!-- TOOLS-SECTION:END -->',
  ].join('\n');
}

export function updateReadmeContent(
  existingReadme: string,
  sectionMarkdown: string,
  counts: { readonly toolCount: number; readonly routeCount: number },
): string {
  if (!TOOLS_SECTION_PATTERN.test(existingReadme)) {
    throw new Error(
      'README.md is missing required <!-- TOOLS-SECTION:START --> / <!-- TOOLS-SECTION:END --> markers.',
    );
  }

  return existingReadme
    .replace(TOOLS_SECTION_PATTERN, () => sectionMarkdown)
    .replace(
      TOOLS_COUNT_PATTERN,
      () => `<!-- TOOLS-COUNT:START -->${counts.toolCount}<!-- TOOLS-COUNT:END -->`,
    )
    .replace(
      ROUTES_COUNT_PATTERN,
      () => `<!-- ROUTES-COUNT:START -->${counts.routeCount}<!-- ROUTES-COUNT:END -->`,
    );
}

export interface SyncReadmeOptions {
  readonly checkOnly?: boolean;
  readonly readmePath?: string;
  readonly toolsRoot?: string;
}

export interface SyncReadmeResult {
  readonly changed: boolean;
  readonly toolCount: number;
  readonly routeCount: number;
}

export async function syncReadmeFile(options: SyncReadmeOptions = {}): Promise<SyncReadmeResult> {
  const readmePath = options.readmePath ?? resolveFromRoot('README.md');
  const tools = await discoverToolsFromFilesystem(options.toolsRoot);
  const routes = await discoverPublishedRoutes(options.toolsRoot);
  const liveToolCount = tools.filter(
    (tool) => tool.implemented && tool.status === 'live' && tool.indexable,
  ).length;

  const existing = readTextFile(readmePath);
  const section = buildToolsSectionMarkdown({
    tools,
    routeCount: routes.length,
  });
  const next = updateReadmeContent(existing, section, {
    toolCount: liveToolCount,
    routeCount: routes.length,
  });

  const changed = next !== existing;
  if (changed && !options.checkOnly) {
    writeTextFile(readmePath, next);
  }

  return {
    changed,
    toolCount: liveToolCount,
    routeCount: routes.length,
  };
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const checkOnly = process.argv.includes('--check');
  const result = await syncReadmeFile({ checkOnly });

  if (checkOnly && result.changed) {
    console.error(
      `README.md is out of sync with discovered tools (${result.toolCount} live tools, ${result.routeCount} routes). Run \`npm run generate:readme\`.`,
    );
    process.exitCode = 1;
  } else if (result.changed) {
    console.log(
      `Updated README.md with ${result.toolCount} live tools and ${result.routeCount} multilingual routes.`,
    );
  } else {
    console.log(
      `README.md is already up to date (${result.toolCount} live tools, ${result.routeCount} multilingual routes).`,
    );
  }
}
