/**
 * Validator for public/robots.txt and public/llms.txt.
 * Verifies valid crawler directives, authoritative HTTPS Sitemap pointer,
 * zero accidental root disallow rules, and complete llms.txt tool coverage.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../../config/site.config';
import type { ValidationIssue, ValidationReport } from '../../src/types/tool';
import { fileExists, readTextFile, resolveFromRoot } from '../utils/file-utils';
import { discoverPublishedRoutes } from '../utils/route-discovery';
import { assertReportPassed, createValidationReport } from '../utils/validation-utils';

export async function runRobotsAndLlmsValidation(
  options: {
    robotsPath?: string;
    llmsPath?: string;
    toolsRoot?: string;
  } = {},
): Promise<ValidationReport> {
  const issues: ValidationIssue[] = [];
  const robotsPath = options.robotsPath ?? resolveFromRoot('public', 'robots.txt');
  const llmsPath = options.llmsPath ?? resolveFromRoot('public', 'llms.txt');
  let checkedCount = 0;

  checkedCount++;
  if (!fileExists(robotsPath)) {
    issues.push({
      code: 'ROBOTS_MISSING',
      severity: 'critical',
      target: robotsPath,
      message: 'public/robots.txt is missing.',
    });
  } else {
    const robots = readTextFile(robotsPath);
    if (!/User-agent:\s*\*/i.test(robots)) {
      issues.push({
        code: 'ROBOTS_NO_WILDCARD_AGENT',
        severity: 'critical',
        target: robotsPath,
        message: 'robots.txt must declare a "User-agent: *" block.',
      });
    }
    if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) {
      issues.push({
        code: 'ROBOTS_BLOCKS_ALL',
        severity: 'critical',
        target: robotsPath,
        message: 'robots.txt contains a global "Disallow: /" rule that blocks indexing.',
      });
    }
    if (robots.includes('www.')) {
      issues.push({
        code: 'ROBOTS_WWW_DRIFT',
        severity: 'critical',
        target: robotsPath,
        message: 'robots.txt references www. subdomain instead of apex https://ahadex.online.',
      });
    }

    const expectedSitemapDirective = `Sitemap: ${SITE_CONFIG.origin}/sitemap.xml`;
    if (!robots.includes(expectedSitemapDirective)) {
      issues.push({
        code: 'ROBOTS_SITEMAP_MISMATCH',
        severity: 'critical',
        target: robotsPath,
        message: `robots.txt must include exact line "${expectedSitemapDirective}".`,
      });
    }

    for (const agent of [
      'Googlebot',
      'Googlebot-Image',
      'Google-InspectionTool',
      'Mediapartners-Google',
      'Bingbot',
      'Yandex',
      'DuckDuckBot',
      'Applebot',
      'OAI-SearchBot',
      'ChatGPT-User',
      'GPTBot',
      'GoogleOther',
      'Google-Extended',
      'ClaudeBot',
      'Claude-SearchBot',
      'Claude-User',
      'PerplexityBot',
      'Perplexity-User',
      'Applebot-Extended',
      'Meta-ExternalAgent',
      'DuckAssistBot',
      'cohere-ai',
    ]) {
      checkedCount++;
      if (!robots.includes(`User-agent: ${agent}`)) {
        issues.push({
          code: 'ROBOTS_MISSING_EXPLICIT_AGENT',
          severity: 'warning',
          target: robotsPath,
          message: `robots.txt should explicitly welcome User-agent: ${agent}.`,
        });
      }
    }
  }

  checkedCount++;
  if (!fileExists(llmsPath)) {
    issues.push({
      code: 'LLMS_MISSING',
      severity: 'critical',
      target: llmsPath,
      message: 'public/llms.txt is missing. Run prerender or llms generation.',
    });
  } else {
    const llms = readTextFile(llmsPath);
    if (!llms.includes(SITE_CONFIG.name) || !llms.includes(`${SITE_CONFIG.origin}/`)) {
      issues.push({
        code: 'LLMS_HEADER_INVALID',
        severity: 'critical',
        target: llmsPath,
        message: 'llms.txt must reference AHADEX Tools and https://ahadex.online/.',
      });
    }
    if (llms.includes('/tools/') || llms.includes('www.ahadex.online')) {
      issues.push({
        code: 'LLMS_STALE_PATHS',
        severity: 'critical',
        target: llmsPath,
        message: 'llms.txt contains deprecated /tools/ or www.ahadex.online URLs.',
      });
    }

    const routes = await discoverPublishedRoutes(options.toolsRoot);
    const liveTools = routes.filter((r) => r.kind === 'tool' && r.indexable);
    for (const tool of liveTools) {
      checkedCount++;
      if (!llms.includes(tool.canonicalUrl)) {
        issues.push({
          code: 'LLMS_MISSING_TOOL',
          severity: 'critical',
          target: tool.canonicalUrl,
          message: `Live tool ${tool.canonicalUrl} is missing from llms.txt.`,
        });
      }
    }

    const llmsFullPath = path.join(path.dirname(llmsPath), 'llms-full.txt');
    checkedCount++;
    if (!fileExists(llmsFullPath)) {
      issues.push({
        code: 'LLMS_FULL_MISSING',
        severity: 'critical',
        target: llmsFullPath,
        message: 'llms-full.txt is missing alongside llms.txt.',
      });
    } else {
      const llmsFull = readTextFile(llmsFullPath);
      if (llmsFull.includes('/tools/') || llmsFull.includes('www.ahadex.online')) {
        issues.push({
          code: 'LLMS_FULL_STALE_PATHS',
          severity: 'critical',
          target: llmsFullPath,
          message: 'llms-full.txt contains deprecated /tools/ or www.ahadex.online URLs.',
        });
      }
      const enLiveTools = liveTools.filter((t) => t.locale === 'en');
      const expectedCountLine = `All ${enLiveTools.length} utilities`;
      checkedCount++;
      if (/\bAll \d+ utilities\b/.test(llmsFull) && !llmsFull.includes(expectedCountLine)) {
        issues.push({
          code: 'LLMS_FULL_STALE_TOOL_COUNT',
          severity: 'critical',
          target: llmsFullPath,
          message: `llms-full.txt reports a stale utility count; expected "${expectedCountLine}".`,
        });
      }
      for (const tool of liveTools) {
        checkedCount++;
        if (!llmsFull.includes(tool.canonicalUrl)) {
          issues.push({
            code: 'LLMS_FULL_MISSING_TOOL',
            severity: 'critical',
            target: llmsFullPath,
            message: `Live tool ${tool.canonicalUrl} is missing from llms-full.txt.`,
          });
        }
      }
      checkedCount++;
      if (
        !llmsFull.includes(SITE_CONFIG.contactEmail) ||
        !llmsFull.includes(SITE_CONFIG.contactWhatsApp)
      ) {
        issues.push({
          code: 'LLMS_FULL_MISSING_CONTACT',
          severity: 'warning',
          target: llmsFullPath,
          message: `llms-full.txt should include official contact channels (${SITE_CONFIG.contactEmail}, ${SITE_CONFIG.contactWhatsApp}).`,
        });
      }
    }
  }

  return createValidationReport('robots:llms', checkedCount, issues);
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const strict = process.argv.includes('--strict');
  const report = await runRobotsAndLlmsValidation();
  assertReportPassed(report, strict);
}
