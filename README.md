# AHADEX Tools

**Fast, Privacy-First Browser Utilities — Zero Server Uploads, 100% Free Forever**

[![AHADEX Tools Live Preview](public/og/default.png)](https://ahadex.online/)

- **Live Website:** [https://ahadex.online/](https://ahadex.online/)
- **Multilingual Editions:** [English (`/`)](https://ahadex.online/) · [Bengali বাংলা (`/bn/`)](https://ahadex.online/bn/) · [Arabic RTL العربية (`/ar/`)](https://ahadex.online/ar/)
- **AI Knowledge Index:** [`llms.txt`](https://ahadex.online/llms.txt) · [`llms-full.txt`](https://ahadex.online/llms-full.txt) · [`sitemap.xml`](https://ahadex.online/sitemap.xml)
- **Repository:** [https://github.com/mdahadvi91/ahadex-tools-v2](https://github.com/mdahadvi91/ahadex-tools-v2)
- **Contact Email:** [`mdahadvi99@gmail.com`](mailto:mdahadvi99@gmail.com)
- **WhatsApp Support:** [`+971507975837`](https://wa.me/971507975837)

---

## Overview

**AHADEX Tools** is a static, privacy-first web utility suite built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **React Router**, deployed on **Cloudflare Pages**. Every image, PDF, CV, and productivity utility executes strictly inside the user's browser memory (`Canvas`, `WebCodecs`, `Web Workers`, `onnxruntime-web` WebAssembly, `PDF.js`, and `pdf-lib`)—meaning **0 bytes** of user files are uploaded to remote servers.

### Core Guarantees

- **100% Client-Side Processing:** User documents and photos never leave the browser tab.
- **Free & Open Access:** No signups, no account walls, no daily limits, and no watermarks.
- **Multilingual Accessibility:** Full localized UI, documentation, unique real-screenshot Open Graph cards, `hreflang` alternates (`en`, `bn`, `ar`, `x-default`), and Arabic `dir="rtl"` layout support.
- **AI & Search Discoverability:** Build-time Static Site Generation (SSG), Schema.org JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`, `AboutPage`, `ContactPage`, `ItemList`), clean `robots.txt` for major search and licensed AI engines, `sitemap.xml` (<!-- ROUTES-COUNT:START -->99<!-- ROUTES-COUNT:END --> localized URLs), `llms.txt`, and `llms-full.txt`.
- **Consent-First Privacy:** Optional analytics (Microsoft Clarity) and advertising (Google AdSense) remain disabled by default and fail closed unless valid CMP/TCF consent is provided.

---

## Architecture & Filesystem Tool Discovery

Tools are completely self-contained modules discovered directly from `src/tools/[tool-slug]/index.ts`—there is **no central `tools.ts` registry**. Adding or removing a tool directory automatically updates routes, sitemaps, `llms.txt`, SSG HTML output, OG cards, Cloudflare `_redirects`, and this README's tool count and links (<!-- TOOLS-COUNT:START -->19<!-- TOOLS-COUNT:END --> live tools).

Each tool module (`src/tools/<slug>/`) encapsulates:

- `index.ts` — canonical metadata, lazy component import, category, and SEO manifest
- `Tool.tsx` — interactive browser UI & file-policy enforcement (`src/lib/file-policy.ts`)
- `engine.ts` / `worker` / helpers — pure client-side processing logic + unit tests
- `content.ts`, `translations.ts`, `keywords.ts`, `seo.ts`, `schema.ts` — localized EN/BN/AR educational copy, FAQ, and Schema.org JSON-LD

---

<!-- TOOLS-SECTION:START -->

## All 19 Published Tools

<!-- Auto-generated from src/tools/[slug]/index.ts via `npm run generate:readme`. Do not edit this table manually. -->

| Category                     | Tool                                                                  | Live Links                                                                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Image Tools**              | [Image Compressor](https://ahadex.online/image-compressor/)           | [EN](https://ahadex.online/image-compressor/) · [BN](https://ahadex.online/bn/image-compressor/) · [AR](https://ahadex.online/ar/image-compressor/)                   |
| **Image Tools**              | [Image Resizer](https://ahadex.online/image-resizer/)                 | [EN](https://ahadex.online/image-resizer/) · [BN](https://ahadex.online/bn/image-resizer/) · [AR](https://ahadex.online/ar/image-resizer/)                            |
| **Image Tools**              | [Remove Image Background](https://ahadex.online/remove-background/)   | [EN](https://ahadex.online/remove-background/) · [BN](https://ahadex.online/bn/remove-background/) · [AR](https://ahadex.online/ar/remove-background/)                |
| **Image Tools**              | [EXIF Remover](https://ahadex.online/image-metadata-remover/)         | [EN](https://ahadex.online/image-metadata-remover/) · [BN](https://ahadex.online/bn/image-metadata-remover/) · [AR](https://ahadex.online/ar/image-metadata-remover/) |
| **Image Tools**              | [Blur & Redact Photo](https://ahadex.online/blur-photo/)              | [EN](https://ahadex.online/blur-photo/) · [BN](https://ahadex.online/bn/blur-photo/) · [AR](https://ahadex.online/ar/blur-photo/)                                     |
| **Image Tools**              | [Favicon Generator](https://ahadex.online/favicon-generator/)         | [EN](https://ahadex.online/favicon-generator/) · [BN](https://ahadex.online/bn/favicon-generator/) · [AR](https://ahadex.online/ar/favicon-generator/)                |
| **PDF Tools**                | [PDF Compressor](https://ahadex.online/pdf-compressor/)               | [EN](https://ahadex.online/pdf-compressor/) · [BN](https://ahadex.online/bn/pdf-compressor/) · [AR](https://ahadex.online/ar/pdf-compressor/)                         |
| **PDF Tools**                | [Merge PDF](https://ahadex.online/merge-pdf/)                         | [EN](https://ahadex.online/merge-pdf/) · [BN](https://ahadex.online/bn/merge-pdf/) · [AR](https://ahadex.online/ar/merge-pdf/)                                        |
| **PDF Tools**                | [Split PDF](https://ahadex.online/split-pdf/)                         | [EN](https://ahadex.online/split-pdf/) · [BN](https://ahadex.online/bn/split-pdf/) · [AR](https://ahadex.online/ar/split-pdf/)                                        |
| **PDF Tools**                | [Image to PDF Converter](https://ahadex.online/image-to-pdf/)         | [EN](https://ahadex.online/image-to-pdf/) · [BN](https://ahadex.online/bn/image-to-pdf/) · [AR](https://ahadex.online/ar/image-to-pdf/)                               |
| **PDF Tools**                | [PDF to JPG](https://ahadex.online/pdf-to-jpg/)                       | [EN](https://ahadex.online/pdf-to-jpg/) · [BN](https://ahadex.online/bn/pdf-to-jpg/) · [AR](https://ahadex.online/ar/pdf-to-jpg/)                                     |
| **Document & Career Tools**  | [CV Maker](https://ahadex.online/cv-maker/)                           | [EN](https://ahadex.online/cv-maker/) · [BN](https://ahadex.online/bn/cv-maker/) · [AR](https://ahadex.online/ar/cv-maker/)                                           |
| **Productivity & Utilities** | [JSON to CSV](https://ahadex.online/json-to-csv/)                     | [EN](https://ahadex.online/json-to-csv/) · [BN](https://ahadex.online/bn/json-to-csv/) · [AR](https://ahadex.online/ar/json-to-csv/)                                  |
| **Productivity & Utilities** | [Online Timer](https://ahadex.online/online-timer/)                   | [EN](https://ahadex.online/online-timer/) · [BN](https://ahadex.online/bn/online-timer/) · [AR](https://ahadex.online/ar/online-timer/)                               |
| **Productivity & Utilities** | [Word Counter](https://ahadex.online/word-counter/)                   | [EN](https://ahadex.online/word-counter/) · [BN](https://ahadex.online/bn/word-counter/) · [AR](https://ahadex.online/ar/word-counter/)                               |
| **Productivity & Utilities** | [Scientific Calculator](https://ahadex.online/scientific-calculator/) | [EN](https://ahadex.online/scientific-calculator/) · [BN](https://ahadex.online/bn/scientific-calculator/) · [AR](https://ahadex.online/ar/scientific-calculator/)    |
| **Productivity & Utilities** | [Online Stopwatch](https://ahadex.online/online-stopwatch/)           | [EN](https://ahadex.online/online-stopwatch/) · [BN](https://ahadex.online/bn/online-stopwatch/) · [AR](https://ahadex.online/ar/online-stopwatch/)                   |
| **Productivity & Utilities** | [QR Code Generator](https://ahadex.online/qr-code-generator/)         | [EN](https://ahadex.online/qr-code-generator/) · [BN](https://ahadex.online/bn/qr-code-generator/) · [AR](https://ahadex.online/ar/qr-code-generator/)                |
| **Productivity & Utilities** | [Color Picker](https://ahadex.online/color-picker/)                   | [EN](https://ahadex.online/color-picker/) · [BN](https://ahadex.online/bn/color-picker/) · [AR](https://ahadex.online/ar/color-picker/)                               |

All **19** tools and **14** informational pages (Home, About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy, Guides hub, and practical guide articles) are published across English ([`/`](https://ahadex.online/)), Bengali ([`/bn/`](https://ahadex.online/bn/)), and Arabic RTL ([`/ar/`](https://ahadex.online/ar/)), producing **99** static URLs in `sitemap.xml` plus legacy `301` redirects for `/tools/*` and `/tool/*`.
<!-- TOOLS-SECTION:END -->

---

## Key Scripts & Quality Orchestration

Requires **Node.js `24.x`** (`>=24 <25`).

```bash
# Install dependencies
npm install

# Start local development server on port 3000
npm run dev

# Auto-update README tool count, route count, and EN/BN/AR links
npm run generate:readme

# Fast Cloudflare Pages production build & static validation:
# (OG assets -> sitemap -> llms.txt -> README sync -> _redirects -> Prettier
#  -> TypeScript -> ESLint -> pre-build audits -> Vite Client & SSR -> SSG
#  -> security/a11y/SEO/perf audits -> 8-bot crawler simulation)
npm run build

# Full local verification including Vitest coverage & Playwright E2E/a11y
npm run verify:all

# Run unit & integration test suite with coverage
npm run test:coverage

# Run Playwright E2E & WCAG 2.2 AA accessibility suite against built dist/
npm run test:e2e -- --project=e2e-prod

# Regenerate real-screenshot 1200x630 Open Graph preview images
npm run generate:og-real
```

Machine-readable audit artifacts are emitted on every production build in `reports/`:

- `reports/build-summary.json`
- `reports/audit-summary.md`
- `reports/crawler-audit.json`
- `reports/seo-report.json`
- `reports/route-audit.json`

---

## Deployment (Cloudflare Pages)

- **Build command:** `npm run build` (skips Vitest/Playwright in `CF_PAGES=1`; full tests run in GitHub Actions CI)
- **Build output directory:** `dist`
- **Canonical Redirects (`public/_redirects`):** Enforces `www.ahadex.online` → `https://ahadex.online`, enforces trailing slashes across EN/BN/AR routes, redirects legacy `/tools/*` and `/tool/*` paths with HTTP `301`, and avoids soft-404 catch-alls so missing routes serve genuine `dist/404.html` (`404`).
- **Security & Caching Headers (`public/_headers`):** Configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and immutable caching for fingerprinted `/assets/*`.
