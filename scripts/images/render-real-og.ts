/**
 * Real-Screenshot-Cropped Open Graph Image Generator (V3) for AHADEX Tools.
 *
 * Uses installed Playwright Chromium (zero extra npm dependencies) to composite
 * each tool's real captured UI guide screenshot (`assets/guide/step-1-*.webp`)
 * and the real built homepage (`dist/index.html`) into crisp, unique 1200x630
 * Open Graph PNG cards.
 *
 * Each emitted PNG carries a valid `tEXt` chunk (`Software\0AHADEX-OG-V3`) with
 * recalculated CRC32 so Cloudflare Pages builds (without Chromium) preserve these
 * real-screenshot cards and never overwrite them with bitmap fallbacks.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { SITE_CONFIG } from '../../config/site.config';
import { ensureDir, fileExists, resolveFromRoot } from '../utils/file-utils';
import { discoverToolsFromFilesystem } from '../utils/route-discovery';

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const OG_V3_MARKER = 'AHADEX-OG-V3';
const CONTAINER_SHELL_PATH = '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildPngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, crcInput, crcBuf]);
}

function injectPngTextMarker(pngBuffer: Buffer, keyword: string, text: string): Buffer {
  if (pngBuffer.length < 33 || !pngBuffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error('Cannot inject tEXt marker: invalid PNG buffer.');
  }

  let offset = 8;
  while (offset + 12 <= pngBuffer.length) {
    const length = pngBuffer.readUInt32BE(offset);
    const type = pngBuffer.subarray(offset + 4, offset + 8).toString('ascii');
    if (type === 'IEND') {
      const markerData = Buffer.concat([
        Buffer.from(`${keyword}\0`, 'ascii'),
        Buffer.from(text, 'ascii'),
      ]);
      const markerChunk = buildPngChunk('tEXt', markerData);
      return Buffer.concat([
        pngBuffer.subarray(0, offset),
        markerChunk,
        pngBuffer.subarray(offset),
      ]);
    }
    offset += 12 + length;
  }

  throw new Error('Cannot inject tEXt marker: IEND chunk not found.');
}

/**
 * Lossily quantizes a 1200x630 PNG to an optimal 256-color indexed palette using ffmpeg
 * (`sierra2_4a` dithering) so WhatsApp, Telegram, and mobile crawlers reliably fetch
 * crisp thumbnails well under 300 KB. Falls back gracefully if ffmpeg is unavailable.
 */
function optimizePngForSocialPreviews(pngBuffer: Buffer): Buffer {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ahadex-og-'));
  const inputPath = path.join(tempDir, 'in.png');
  const palettePath = path.join(tempDir, 'pal.png');
  const outputPath = path.join(tempDir, 'out.png');
  try {
    fs.writeFileSync(inputPath, pngBuffer);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-i',
        inputPath,
        '-vf',
        'palettegen=max_colors=256:stats_mode=full',
        palettePath,
      ],
      { stdio: 'ignore' },
    );
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-i',
        inputPath,
        '-i',
        palettePath,
        '-lavfi',
        'paletteuse=dither=sierra2_4a',
        '-compression_level',
        '9',
        outputPath,
      ],
      { stdio: 'ignore' },
    );
    const optimized = fs.readFileSync(outputPath);
    if (optimized.length > 0 && optimized.length < pngBuffer.length) {
      return optimized;
    }
    return pngBuffer;
  } catch {
    return pngBuffer;
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

function resolveChromiumExecutable(): string | undefined {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }
  try {
    const defaultPath = chromium.executablePath();
    if (fs.existsSync(defaultPath)) {
      return undefined;
    }
  } catch {
    // Unsupported platform fallback below.
  }
  if (fs.existsSync(CONTAINER_SHELL_PATH)) {
    return CONTAINER_SHELL_PATH;
  }
  return undefined;
}

interface CardTheme {
  readonly bgFrom: string;
  readonly bgTo: string;
  readonly accent: string;
  readonly accentLight: string;
  readonly accentBorder: string;
  readonly badge: string;
}

const SLUG_THEMES: Record<string, CardTheme> = {
  'ahadex-default': {
    bgFrom: '#0f172a',
    bgTo: '#1d4ed8',
    accent: '#2563eb',
    accentLight: '#dbeafe',
    accentBorder: '#93c5fd',
    badge: 'PRIVACY-FIRST SUITE',
  },
  'split-pdf': {
    bgFrom: '#7f1d1d',
    bgTo: '#dc2626',
    accent: '#dc2626',
    accentLight: '#fee2e2',
    accentBorder: '#fca5a5',
    badge: 'PDF TOOL',
  },
  'merge-pdf': {
    bgFrom: '#1e3a8a',
    bgTo: '#4f46e5',
    accent: '#4338ca',
    accentLight: '#e0e7ff',
    accentBorder: '#a5b4fc',
    badge: 'PDF TOOL',
  },
  'pdf-compressor': {
    bgFrom: '#064e3b',
    bgTo: '#059669',
    accent: '#059669',
    accentLight: '#d1fae5',
    accentBorder: '#6ee7b7',
    badge: 'PDF OPTIMIZER',
  },
  'pdf-to-jpg': {
    bgFrom: '#78350f',
    bgTo: '#d97706',
    accent: '#d97706',
    accentLight: '#fef3c7',
    accentBorder: '#fcd34d',
    badge: 'PDF CONVERTER',
  },
  'image-to-pdf': {
    bgFrom: '#134e4a',
    bgTo: '#0d9488',
    accent: '#0d9488',
    accentLight: '#ccfbf1',
    accentBorder: '#5eead4',
    badge: 'IMAGE & PDF',
  },
  'image-compressor': {
    bgFrom: '#0c4a6e',
    bgTo: '#0284c7',
    accent: '#0284c7',
    accentLight: '#e0f2fe',
    accentBorder: '#7dd3fc',
    badge: 'IMAGE STUDIO',
  },
  'image-resizer': {
    bgFrom: '#1e40af',
    bgTo: '#0ea5e9',
    accent: '#0284c7',
    accentLight: '#e0f2fe',
    accentBorder: '#7dd3fc',
    badge: 'IMAGE STUDIO',
  },
  'blur-photo': {
    bgFrom: '#4c1d95',
    bgTo: '#7c3aed',
    accent: '#7c3aed',
    accentLight: '#ede9fe',
    accentBorder: '#c4b5fd',
    badge: 'PHOTO PRIVACY',
  },
  'remove-background': {
    bgFrom: '#881337',
    bgTo: '#e11d48',
    accent: '#e11d48',
    accentLight: '#ffe4e6',
    accentBorder: '#fda4af',
    badge: 'AI CUTOUT STUDIO',
  },
  'image-metadata-remover': {
    bgFrom: '#0f172a',
    bgTo: '#475569',
    accent: '#334155',
    accentLight: '#e2e8f0',
    accentBorder: '#94a3b8',
    badge: 'EXIF PRIVACY',
  },
  'favicon-generator': {
    bgFrom: '#312e81',
    bgTo: '#6366f1',
    accent: '#4f46e5',
    accentLight: '#e0e7ff',
    accentBorder: '#a5b4fc',
    badge: 'DEVELOPER TOOL',
  },
  'qr-code-generator': {
    bgFrom: '#0f172a',
    bgTo: '#0e7490',
    accent: '#0891b2',
    accentLight: '#cffafe',
    accentBorder: '#67e8f9',
    badge: 'QR & PHOTO BADGE MAKER',
  },
  'color-picker': {
    bgFrom: '#831843',
    bgTo: '#1d4ed8',
    accent: '#db2777',
    accentLight: '#fce7f3',
    accentBorder: '#f9a8d4',
    badge: 'COLOR & WCAG STUDIO',
  },
  'cv-maker': {
    bgFrom: '#065f46',
    bgTo: '#b45309',
    accent: '#0f766e',
    accentLight: '#ccfbf1',
    accentBorder: '#5eead4',
    badge: '20 TEMPLATES · CV MAKER',
  },
  'word-counter': {
    bgFrom: '#1d4ed8',
    bgTo: '#0891b2',
    accent: '#1d4ed8',
    accentLight: '#dbeafe',
    accentBorder: '#93c5fd',
    badge: 'WRITING UTILITY',
  },
  'json-to-csv': {
    bgFrom: '#312e81',
    bgTo: '#059669',
    accent: '#047857',
    accentLight: '#d1fae5',
    accentBorder: '#6ee7b7',
    badge: 'DATA CONVERTER',
  },
  'online-timer': {
    bgFrom: '#7c2d12',
    bgTo: '#ea580c',
    accent: '#ea580c',
    accentLight: '#ffedd5',
    accentBorder: '#fdba74',
    badge: 'TIME UTILITY',
  },
  'online-stopwatch': {
    bgFrom: '#0f172a',
    bgTo: '#2563eb',
    accent: '#2563eb',
    accentLight: '#dbeafe',
    accentBorder: '#93c5fd',
    badge: 'PRECISION TIMING',
  },
  'scientific-calculator': {
    bgFrom: '#581c87',
    bgTo: '#1e3a8a',
    accent: '#6d28d9',
    accentLight: '#ede9fe',
    accentBorder: '#c4b5fd',
    badge: 'MATH & SCIENCE',
  },
};

function getTheme(slug: string, category?: string): CardTheme {
  if (SLUG_THEMES[slug]) return SLUG_THEMES[slug];
  return {
    bgFrom: '#0f172a',
    bgTo: '#1d4ed8',
    accent: '#2563eb',
    accentLight: '#dbeafe',
    accentBorder: '#93c5fd',
    badge: `${(category ?? 'ONLINE').toUpperCase()} TOOL`,
  };
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toCleanTitle(raw: string): string {
  return raw
    .replace(/^Free\s+/i, '')
    .replace(/\s+[—–-]\s+.*$/, '')
    .replace(/\s*\|.*$/, '')
    .trim();
}

function truncateAtWordBoundary(raw: string, maxChars = 175): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced)
    .replace(/[,;:.!?\s-]+$/, '')
    .replace(/\s+(?:and|or|to|for|with|of|in|on|by|a|an|the|&)$/i, '');
  return `${trimmed.replace(/[,;:.!?\s-]+$/, '')}.`;
}

function buildOgCardHtml(params: {
  slug: string;
  title: string;
  subtitle: string;
  routeText: string;
  theme: CardTheme;
  logoDataUri: string | null;
  screenshotDataUri: string;
}): string {
  const { title, subtitle, routeText, theme, logoDataUri, screenshotDataUri } = params;

  const fontSize = title.length > 26 ? 38 : title.length > 18 ? 44 : 50;
  const brandMark = logoDataUri
    ? `<img src="${logoDataUri}" alt="AHADEX" style="width:42px;height:42px;border-radius:10px;object-fit:cover;box-shadow:0 4px 12px rgba(15,23,42,0.18);" />`
    : `<div style="width:42px;height:42px;border-radius:10px;background:${theme.accent};color:#fff;font-weight:900;font-size:24px;display:flex;align-items:center;justify-content:center;">A</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative;
    width: 1200px;
    height: 630px;
    background:
      radial-gradient(circle at 86% 18%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 42%),
      radial-gradient(circle at 12% 88%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 38%),
      linear-gradient(135deg, ${theme.bgFrom} 0%, ${theme.bgTo} 100%);
    padding: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255,255,255,0.16) 1.4px, transparent 1.4px);
    background-size: 28px 28px;
    pointer-events: none;
  }
  .card {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    background: #ffffff;
    border-radius: 26px;
    box-shadow: 0 30px 70px rgba(2, 6, 23, 0.36);
    overflow: hidden;
    display: flex;
  }
  .accent-strip {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 8px;
    background: linear-gradient(90deg, ${theme.bgFrom}, ${theme.accent}, ${theme.bgTo});
  }
  .left {
    width: 468px;
    padding: 46px 36px 40px 44px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #ffffff;
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-text {
    display: flex;
    flex-direction: column;
  }
  .brand-name {
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: #0f172a;
    line-height: 1.1;
  }
  .brand-domain {
    font-size: 13px;
    font-weight: 600;
    color: #64748b;
    margin-top: 2px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    margin-top: 24px;
    padding: 6px 14px;
    border-radius: 8px;
    background: ${theme.accentLight};
    border: 1px solid ${theme.accentBorder};
    color: ${theme.accent};
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }
  .title {
    margin-top: 16px;
    font-size: ${fontSize}px;
    font-weight: 900;
    color: #0f172a;
    line-height: 1.06;
    letter-spacing: -0.025em;
  }
  .subtitle {
    margin-top: 14px;
    font-size: 17px;
    font-weight: 500;
    color: #475569;
    line-height: 1.48;
  }
  .trust-line {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 18px;
    font-size: 13px;
    font-weight: 700;
    color: #334155;
  }
  .trust-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: ${theme.accent};
    flex-shrink: 0;
  }
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-top: 16px;
    border-top: 1px solid #e2e8f0;
  }
  .url-chip {
    display: inline-flex;
    align-items: center;
    padding: 9px 14px;
    border-radius: 10px;
    background: ${theme.accent};
    color: #ffffff;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }
  .lang-chip {
    font-size: 12px;
    font-weight: 700;
    color: #475569;
    white-space: nowrap;
  }
  .right {
    flex: 1;
    padding: 36px 32px 32px 28px;
    background: linear-gradient(160deg, ${theme.accentLight} 0%, #f1f5f9 65%, #e2e8f0 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-left: 1px solid #e2e8f0;
  }
  .browser {
    width: 100%;
    background: #ffffff;
    border-radius: 14px;
    border: 1px solid #cbd5e1;
    box-shadow: 0 22px 46px rgba(15, 23, 42, 0.18);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .browser-bar {
    height: 32px;
    padding: 0 12px;
    background: #f8fafc;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .win-dots {
    display: flex;
    gap: 6px;
  }
  .win-dot {
    width: 9px;
    height: 9px;
    border-radius: 999px;
  }
  .address {
    flex: 1;
    height: 20px;
    padding: 0 10px;
    border-radius: 5px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    font-size: 11px;
    font-weight: 600;
    color: #475569;
    display: flex;
    align-items: center;
    overflow: hidden;
    white-space: nowrap;
  }
  .shot-wrap {
    width: 100%;
    height: 368px;
    overflow: hidden;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .shot {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    background: #ffffff;
  }
  .shot-caption {
    margin-top: 14px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #334155;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="dots"></div>
    <div class="card">
      <div class="accent-strip"></div>
      <div class="left">
        <div>
          <div class="brand-row">
            ${brandMark}
            <div class="brand-text">
              <span class="brand-name">AHADEX Tools</span>
              <span class="brand-domain">ahadex.online</span>
            </div>
          </div>
          <div class="badge">${escapeHtml(theme.badge)}</div>
          <h1 class="title">${escapeHtml(title)}</h1>
          <p class="subtitle">${escapeHtml(subtitle)}</p>
          <div class="trust-line">
            <span class="trust-dot"></span>
            <span>Free &middot; No Signup &middot; Zero Server Uploads</span>
          </div>
        </div>
        <div class="footer">
          <span class="url-chip">${escapeHtml(routeText)}</span>
          <span class="lang-chip">EN &middot; বাংলা &middot; العربية</span>
        </div>
      </div>
      <div class="right">
        <div class="browser">
          <div class="browser-bar">
            <div class="win-dots">
              <span class="win-dot" style="background:#ef4444;"></span>
              <span class="win-dot" style="background:#f59e0b;"></span>
              <span class="win-dot" style="background:#22c55e;"></span>
            </div>
            <div class="address">${escapeHtml(`https://${routeText}`)}</div>
          </div>
          <div class="shot-wrap">
            <img class="shot" src="${screenshotDataUri}" alt="${escapeHtml(title)} real interface preview" />
          </div>
        </div>
        <div class="shot-caption">Actual Interface Screenshot &middot; 100% In-Browser</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
  };
  return map[ext] ?? 'application/octet-stream';
}

function startDistStaticServer(
  distDir: string,
): Promise<{ url: string; close: () => Promise<void> }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url ?? '/').split('?')[0];
      const normalized = path.posix.normalize(reqUrl);
      let filePath = path.join(distDir, normalized === '/' ? 'index.html' : normalized);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!filePath.startsWith(distDir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': getMimeType(filePath) });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') {
        reject(new Error('Could not bind temporary dist static server.'));
        return;
      }
      resolve({
        url: `http://127.0.0.1:${addr.port}`,
        close: () =>
          new Promise<void>((resClose, rejClose) => {
            server.close((err) => (err ? rejClose(err) : resClose()));
          }),
      });
    });
  });
}

function findFirstGuideWebp(toolDir: string): string | null {
  const guideDir = path.join(toolDir, 'assets', 'guide');
  if (!fs.existsSync(guideDir)) return null;
  const files = fs
    .readdirSync(guideDir)
    .filter((name) => name.toLowerCase().endsWith('.webp'))
    .sort();
  if (files.length === 0) return null;
  const stepOne = files.find((name) => name.startsWith('step-1-')) ?? files[0];
  return path.join(guideDir, stepOne);
}

export async function renderRealOgImages(): Promise<{ rendered: number; files: string[] }> {
  const publicDir = resolveFromRoot('public');
  const distDir = resolveFromRoot('dist');
  const hasDist = fileExists(path.join(distDir, 'index.html'));
  const logoPath = path.join(publicDir, 'brand-logo.png');
  const logoDataUri = fileExists(logoPath)
    ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : null;

  const executablePath = resolveChromiumExecutable();
  const browser = await chromium.launch({
    headless: true,
    executablePath,
  });

  const writtenFiles: string[] = [];

  try {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // 1. Capture real cropped homepage screenshot for public/og/default.png
    let homepageShotDataUri: string | null = null;
    if (hasDist) {
      const server = await startDistStaticServer(distDir);
      try {
        const capPage = await browser.newPage({
          viewport: { width: 1280, height: 760 },
          deviceScaleFactor: 1,
        });
        // Block external network so offline renders stay deterministic and instant.
        await capPage.route('**/*', (route) => {
          if (route.request().url().startsWith('http://127.0.0.1:')) {
            return route.continue();
          }
          return route.abort();
        });
        await capPage.goto(`${server.url}/`, { waitUntil: 'load', timeout: 30_000 });
        await capPage.waitForTimeout(300);
        // Hide fixed cookie consent overlay strictly for the homepage OG marketing frame capture.
        await capPage.evaluate(() => {
          for (const el of document.querySelectorAll('div, section, aside')) {
            const style = window.getComputedStyle(el);
            if (
              style.position === 'fixed' &&
              (el.textContent ?? '').includes('Privacy Preferences')
            ) {
              (el as HTMLElement).style.display = 'none';
            }
          }
        });
        await capPage.waitForTimeout(80);
        const rawShot = await capPage.screenshot({
          type: 'jpeg',
          quality: 90,
          clip: { x: 0, y: 0, width: 1280, height: 790 },
        });
        homepageShotDataUri = `data:image/jpeg;base64,${rawShot.toString('base64')}`;
        await capPage.close();
      } finally {
        await server.close();
      }
    }

    const tools = await discoverToolsFromFilesystem();
    const liveTools = tools.filter((t) => t.implemented && t.status === 'live');

    if (!homepageShotDataUri) {
      const fallbackTool = liveTools.find((t) => findFirstGuideWebp(t.directory) !== null);
      const fallbackPath = fallbackTool ? findFirstGuideWebp(fallbackTool.directory) : null;
      if (!fallbackPath) {
        throw new Error('Could not find dist/index.html or any guide screenshot for default OG.');
      }
      homepageShotDataUri = `data:image/webp;base64,${fs.readFileSync(fallbackPath).toString('base64')}`;
    }

    // Render public/og/default.png
    const defaultHtml = buildOgCardHtml({
      slug: 'ahadex-default',
      title: 'Free Privacy-First Online Tools',
      subtitle: `${liveTools.length} fast browser utilities for PDF, images, CV building, text, data, and time.`,
      routeText: `${SITE_CONFIG.domain}/`,
      theme: getTheme('ahadex-default'),
      logoDataUri,
      screenshotDataUri: homepageShotDataUri,
    });
    await page.setContent(defaultHtml, { waitUntil: 'load' });
    await page.waitForTimeout(120);
    const defaultRawPng = await page.screenshot({ type: 'png', fullPage: false });
    const defaultOptimizedPng = optimizePngForSocialPreviews(defaultRawPng);
    const defaultTaggedPng = injectPngTextMarker(defaultOptimizedPng, 'Software', OG_V3_MARKER);
    const defaultPublicPath = path.join(publicDir, 'og', 'default.png');
    ensureDir(path.dirname(defaultPublicPath));
    fs.writeFileSync(defaultPublicPath, defaultTaggedPng);
    writtenFiles.push(path.relative(process.cwd(), defaultPublicPath));
    if (hasDist) {
      const defaultDistPath = path.join(distDir, 'og', 'default.png');
      ensureDir(path.dirname(defaultDistPath));
      fs.writeFileSync(defaultDistPath, defaultTaggedPng);
    }

    // 2. Render unique real-screenshot-cropped 1200x630 OG card for each live tool
    for (const tool of liveTools) {
      const guideWebp = findFirstGuideWebp(tool.directory);
      if (!guideWebp) {
        throw new Error(`Missing guide WebP screenshot for tool "${tool.slug}".`);
      }
      const shotDataUri = `data:image/webp;base64,${fs.readFileSync(guideWebp).toString('base64')}`;
      const displayTitle = toCleanTitle(
        tool.locales?.en?.shortName ?? tool.metadata?.name ?? tool.title,
      );
      const subtitleRaw = tool.locales?.en?.description ?? tool.description;
      const subtitle = truncateAtWordBoundary(subtitleRaw, 175);

      const html = buildOgCardHtml({
        slug: tool.slug,
        title: displayTitle,
        subtitle,
        routeText: `${SITE_CONFIG.domain}/${tool.slug}/`,
        theme: getTheme(tool.slug, tool.metadata?.category),
        logoDataUri,
        screenshotDataUri: shotDataUri,
      });

      await page.setContent(html, { waitUntil: 'load' });
      await page.waitForTimeout(80);
      const rawPng = await page.screenshot({ type: 'png', fullPage: false });
      const optimizedPng = optimizePngForSocialPreviews(rawPng);
      const taggedPng = injectPngTextMarker(optimizedPng, 'Software', OG_V3_MARKER);

      const srcOgPath = path.join(tool.directory, 'assets', 'og-image.png');
      ensureDir(path.dirname(srcOgPath));
      fs.writeFileSync(srcOgPath, taggedPng);

      const publicOgPath = path.join(publicDir, 'og', `${tool.slug}.png`);
      ensureDir(path.dirname(publicOgPath));
      fs.writeFileSync(publicOgPath, taggedPng);
      writtenFiles.push(path.relative(process.cwd(), publicOgPath));

      if (hasDist) {
        const distOgPath = path.join(distDir, 'og', `${tool.slug}.png`);
        ensureDir(path.dirname(distOgPath));
        fs.writeFileSync(distOgPath, taggedPng);
      }
    }

    await context.close();
  } finally {
    await browser.close();
  }

  return { rendered: writtenFiles.length, files: writtenFiles };
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const result = await renderRealOgImages();
  console.log(
    `[PASS] og:render-real — rendered ${result.rendered} unique 1200x630 V3 real-screenshot OG cards.`,
  );
  for (const file of result.files) {
    console.log(`  + ${file}`);
  }
}
