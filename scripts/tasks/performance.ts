/**
 * Static Bundle & Asset Performance Budget Validator (Phase 9).
 *
 * Inspects built `dist/` JavaScript chunks, CSS stylesheets, prerendered HTML documents,
 * and on-demand heavy binary assets (`models/*.onnx`, `ort/*.wasm`, `pdfjs/*.mjs`)
 * for byte budgets, gzipped transfer footprints, and eager-preload leaks.
 *
 * Honesty note: This audits static build artifact budgets on disk rather than
 * running external Chrome Lighthouse / PageSpeed Insights field metrics.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import type { ValidationIssue, ValidationReport } from '../../src/types/tool';
import { fileExists, resolveFromRoot } from '../utils/file-utils';
import { assertReportPassed, createValidationReport } from '../utils/validation-utils';

export const PERFORMANCE_BUDGETS = {
  homepageInitialJsWarnBytes: 200 * 1024,
  homepageInitialJsCritBytes: 250 * 1024,
  lazyToolChunkWarnBytes: 180 * 1024,
  vendorChunkWarnBytes: 350 * 1024,
  singleChunkCritBytes: 500 * 1024,
  aggregateBaseBytes: 250 * 1024,
  aggregatePerToolBytes: 65 * 1024,
  cssSingleWarnBytes: 60 * 1024,
  rootHtmlWarnBytes: 250 * 1024,
} as const;

export const BINARY_BUDGETS = {
  onnxSingleWarnBytes: 5 * 1024 * 1024,
  onnxSingleCritBytes: 10 * 1024 * 1024,
  wasmSingleWarnBytes: 16 * 1024 * 1024,
  wasmSingleCritBytes: 25 * 1024 * 1024,
  wasmSingleGzipWarnBytes: 5 * 1024 * 1024,
  pdfWorkerWarnBytes: 2 * 1024 * 1024,
  pdfWorkerCritBytes: 5 * 1024 * 1024,
} as const;

function extractInitialHomepageJsAssets(rootHtml: string): string[] {
  const assetNames = new Set<string>();
  const scriptRegex = /<script\b[^>]*\bsrc=["']\/assets\/([^"'?#]+\.js)(?:[?#][^"']*)?["'][^>]*>/gi;
  const preloadRegex =
    /<link\b[^>]*\brel=["']modulepreload["'][^>]*\bhref=["']\/assets\/([^"'?#]+\.js)(?:[?#][^"']*)?["'][^>]*>/gi;
  const preloadRevRegex =
    /<link\b[^>]*\bhref=["']\/assets\/([^"'?#]+\.js)(?:[?#][^"']*)?["'][^>]*\brel=["']modulepreload["'][^>]*>/gi;

  for (const regex of [scriptRegex, preloadRegex, preloadRevRegex]) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(rootHtml)) !== null) {
      assetNames.add(match[1]);
    }
  }
  return Array.from(assetNames).sort();
}

function countToolDirectories(): number {
  const toolsDir = resolveFromRoot('src', 'tools');
  if (!fileExists(toolsDir)) return 17;
  try {
    const count = fs
      .readdirSync(toolsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory()).length;
    return Math.max(1, count);
  } catch {
    return 17;
  }
}

function auditBinaryDir(
  distDir: string,
  subDir: string,
  extension: string,
  label: string,
  warnRawBytes: number,
  critRawBytes: number,
  warnGzipBytes: number | null,
  issues: ValidationIssue[],
): { count: number; totalRaw: number; totalGzip: number } {
  const dirPath = path.join(distDir, subDir);
  if (!fileExists(dirPath)) {
    return { count: 0, totalRaw: 0, totalGzip: 0 };
  }
  let count = 0;
  let totalRaw = 0;
  let totalGzip = 0;

  for (const name of fs.readdirSync(dirPath)) {
    if (!name.endsWith(extension)) continue;
    const filePath = path.join(dirPath, name);
    const stat = fs.statSync(filePath);
    if (!stat.isFile()) continue;

    count++;
    const raw = fs.readFileSync(filePath);
    const gzBytes = zlib.gzipSync(raw).length;
    totalRaw += stat.size;
    totalGzip += gzBytes;

    const target = `${subDir}/${name}`;
    if (stat.size > critRawBytes) {
      issues.push({
        code: `PERF_${label}_OVER_CRITICAL_BUDGET`,
        severity: 'critical',
        target,
        message: `Binary asset raw size is ${(stat.size / (1024 * 1024)).toFixed(2)} MB (> ${(critRawBytes / (1024 * 1024)).toFixed(1)} MB limit).`,
      });
    } else if (stat.size > warnRawBytes) {
      issues.push({
        code: `PERF_${label}_HEAVY`,
        severity: 'warning',
        target,
        message: `Binary asset raw size is ${(stat.size / (1024 * 1024)).toFixed(2)} MB (> ${(warnRawBytes / (1024 * 1024)).toFixed(1)} MB warning target).`,
      });
    }

    if (warnGzipBytes !== null && gzBytes > warnGzipBytes) {
      issues.push({
        code: `PERF_${label}_GZIP_HEAVY`,
        severity: 'warning',
        target,
        message: `Binary asset gzip size is ${(gzBytes / (1024 * 1024)).toFixed(2)} MB (> ${(warnGzipBytes / (1024 * 1024)).toFixed(1)} MB warning target).`,
      });
    }
  }

  return { count, totalRaw, totalGzip };
}

export function inspectDistPerformanceBudgets(
  distDir: string = resolveFromRoot('dist'),
): ValidationReport {
  const issues: ValidationIssue[] = [];
  let checkedCount = 0;

  const rootHtmlPath = path.join(distDir, 'index.html');
  if (!fileExists(rootHtmlPath)) {
    issues.push({
      code: 'PERF_DIST_MISSING',
      severity: 'critical',
      target: distDir,
      message: 'Missing dist/index.html. Run "npm run build:ssg" before performance checks.',
    });
    return createValidationReport('performance:dist-budgets', 1, issues);
  }

  const assetsDir = path.join(distDir, 'assets');
  if (!fileExists(assetsDir)) {
    issues.push({
      code: 'PERF_ASSETS_MISSING',
      severity: 'critical',
      target: assetsDir,
      message: 'Missing dist/assets directory.',
    });
    return createValidationReport('performance:dist-budgets', 1, issues);
  }

  let totalJsGzipBytes = 0;
  let totalCssGzipBytes = 0;
  const jsGzipByName = new Map<string, number>();

  for (const name of fs.readdirSync(assetsDir)) {
    const filePath = path.join(assetsDir, name);
    const stat = fs.statSync(filePath);
    if (!stat.isFile()) continue;

    checkedCount++;
    const raw = fs.readFileSync(filePath);
    const gzBytes = zlib.gzipSync(raw).length;

    if (name.endsWith('.js')) {
      totalJsGzipBytes += gzBytes;
      jsGzipByName.set(name, gzBytes);
      const isVendorChunk = name.startsWith('vendor-');
      if (gzBytes > PERFORMANCE_BUDGETS.singleChunkCritBytes) {
        issues.push({
          code: 'PERF_JS_CHUNK_OVER_CRITICAL_BUDGET',
          severity: 'critical',
          target: `assets/${name}`,
          message: `JS chunk gzip size is ${Math.round(gzBytes / 1024)} KB (> ${Math.round(PERFORMANCE_BUDGETS.singleChunkCritBytes / 1024)} KB limit).`,
        });
      } else if (isVendorChunk && gzBytes > PERFORMANCE_BUDGETS.vendorChunkWarnBytes) {
        issues.push({
          code: 'PERF_JS_CHUNK_HEAVY',
          severity: 'warning',
          target: `assets/${name}`,
          message: `Vendor JS chunk gzip size is ${Math.round(gzBytes / 1024)} KB (budget target <= ${Math.round(PERFORMANCE_BUDGETS.vendorChunkWarnBytes / 1024)} KB).`,
        });
      } else if (!isVendorChunk && gzBytes > PERFORMANCE_BUDGETS.lazyToolChunkWarnBytes) {
        issues.push({
          code: 'PERF_LAZY_TOOL_CHUNK_HEAVY',
          severity: 'warning',
          target: `assets/${name}`,
          message: `Tool/route JS chunk gzip size is ${Math.round(gzBytes / 1024)} KB (budget target <= ${Math.round(PERFORMANCE_BUDGETS.lazyToolChunkWarnBytes / 1024)} KB).`,
        });
      }
    } else if (name.endsWith('.css')) {
      totalCssGzipBytes += gzBytes;
      if (gzBytes > PERFORMANCE_BUDGETS.cssSingleWarnBytes) {
        issues.push({
          code: 'PERF_CSS_HEAVY',
          severity: 'warning',
          target: `assets/${name}`,
          message: `CSS asset gzip size is ${Math.round(gzBytes / 1024)} KB (budget target <= ${Math.round(PERFORMANCE_BUDGETS.cssSingleWarnBytes / 1024)} KB).`,
        });
      }
    }
  }

  checkedCount++;
  const rootHtml = fs.readFileSync(rootHtmlPath, 'utf8');
  const rootHtmlSize = Buffer.byteLength(rootHtml, 'utf8');
  if (rootHtmlSize > PERFORMANCE_BUDGETS.rootHtmlWarnBytes) {
    issues.push({
      code: 'PERF_HTML_BLOAT',
      severity: 'warning',
      target: 'dist/index.html',
      message: `dist/index.html is ${Math.round(rootHtmlSize / 1024)} KB (> ${Math.round(PERFORMANCE_BUDGETS.rootHtmlWarnBytes / 1024)} KB target).`,
    });
  }

  // Strict initial homepage JS budget (independent of total lazy tool count so 100+ tools keep "/" fast).
  checkedCount++;
  const initialHomepageAssets = extractInitialHomepageJsAssets(rootHtml);
  const homepageInitialJsGzipBytes = initialHomepageAssets.reduce(
    (sum, assetName) => sum + (jsGzipByName.get(assetName) ?? 0),
    0,
  );
  if (homepageInitialJsGzipBytes > PERFORMANCE_BUDGETS.homepageInitialJsCritBytes) {
    issues.push({
      code: 'PERF_HOMEPAGE_INITIAL_JS_OVER_BUDGET',
      severity: 'critical',
      target: 'dist/index.html',
      message: `Initial homepage JS gzip payload is ${(homepageInitialJsGzipBytes / 1024).toFixed(1)} KB (> ${Math.round(PERFORMANCE_BUDGETS.homepageInitialJsCritBytes / 1024)} KB critical ceiling) across ${initialHomepageAssets.join(', ')}.`,
    });
  } else if (homepageInitialJsGzipBytes > PERFORMANCE_BUDGETS.homepageInitialJsWarnBytes) {
    issues.push({
      code: 'PERF_HOMEPAGE_INITIAL_JS_HEAVY',
      severity: 'warning',
      target: 'dist/index.html',
      message: `Initial homepage JS gzip payload is ${(homepageInitialJsGzipBytes / 1024).toFixed(1)} KB (> ${Math.round(PERFORMANCE_BUDGETS.homepageInitialJsWarnBytes / 1024)} KB target).`,
    });
  }

  // Scaled aggregate JS warning across all lazy-loaded tool chunks so adding 50-100 tools never falsely fails.
  checkedCount++;
  const toolCount = countToolDirectories();
  const scaledAggregateWarnBytes =
    PERFORMANCE_BUDGETS.aggregateBaseBytes + toolCount * PERFORMANCE_BUDGETS.aggregatePerToolBytes;
  if (totalJsGzipBytes > scaledAggregateWarnBytes) {
    issues.push({
      code: 'PERF_TOTAL_JS_OVER_SCALED_BUDGET',
      severity: 'warning',
      target: 'dist/assets/*.js',
      message: `Total lazy + shared JS gzip footprint is ${Math.round(totalJsGzipBytes / 1024)} KB (> ${Math.round(scaledAggregateWarnBytes / 1024)} KB scaled budget for ${toolCount} tools).`,
    });
  }

  // Ensure heavy on-demand AI / PDF worker binaries are never eagerly referenced in homepage HTML.
  checkedCount++;
  if (/\/(?:models|ort)\/[^"'\s>]+|\/pdfjs\/pdf\.worker/i.test(rootHtml)) {
    issues.push({
      code: 'PERF_EAGER_BINARY_PRELOAD',
      severity: 'critical',
      target: 'dist/index.html',
      message:
        'Homepage HTML eagerly references or preloads heavy on-demand ONNX, WASM, or PDF worker assets.',
    });
  }

  const onnxStats = auditBinaryDir(
    distDir,
    'models',
    '.onnx',
    'ONNX',
    BINARY_BUDGETS.onnxSingleWarnBytes,
    BINARY_BUDGETS.onnxSingleCritBytes,
    null,
    issues,
  );
  const wasmStats = auditBinaryDir(
    distDir,
    'ort',
    '.wasm',
    'WASM',
    BINARY_BUDGETS.wasmSingleWarnBytes,
    BINARY_BUDGETS.wasmSingleCritBytes,
    BINARY_BUDGETS.wasmSingleGzipWarnBytes,
    issues,
  );
  const pdfWorkerStats = auditBinaryDir(
    distDir,
    'pdfjs',
    '.mjs',
    'PDF_WORKER',
    BINARY_BUDGETS.pdfWorkerWarnBytes,
    BINARY_BUDGETS.pdfWorkerCritBytes,
    null,
    issues,
  );
  checkedCount += onnxStats.count + wasmStats.count + pdfWorkerStats.count;

  console.log(
    `[PERF-INFO] Homepage initial JS gzip: ${(homepageInitialJsGzipBytes / 1024).toFixed(1)} KB (${initialHomepageAssets.length} files, limit <= 250 KB) | All-chunks JS gzip: ${(totalJsGzipBytes / 1024).toFixed(1)} KB (scaled warn <= ${Math.round(scaledAggregateWarnBytes / 1024)} KB for ${toolCount} tools) | CSS gzip: ${(totalCssGzipBytes / 1024).toFixed(1)} KB | dist/index.html: ${(rootHtmlSize / 1024).toFixed(1)} KB`,
  );
  console.log(
    `[PERF-INFO] On-demand binaries — ONNX: ${onnxStats.count} files (${(onnxStats.totalRaw / (1024 * 1024)).toFixed(2)} MB raw) | WASM: ${wasmStats.count} files (${(wasmStats.totalRaw / (1024 * 1024)).toFixed(2)} MB raw, ${(wasmStats.totalGzip / (1024 * 1024)).toFixed(2)} MB gzip) | PDF.js worker: ${pdfWorkerStats.count} files (${(pdfWorkerStats.totalRaw / (1024 * 1024)).toFixed(2)} MB raw)`,
  );

  return createValidationReport('performance:dist-budgets', checkedCount, issues);
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const strict = process.argv.includes('--strict');
  const report = inspectDistPerformanceBudgets();
  assertReportPassed(report, strict);
}
