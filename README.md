# AHADEX Tools

**Fast, Privacy-First Browser Utilities — Zero Server Uploads, 100% Free Forever**

- **Live Website:** [https://ahadex.online/](https://ahadex.online/)
- **Multilingual Editions:** English (`/`) · Bengali বাংলা (`/bn/`) · Arabic RTL العربية (`/ar/`)
- **Repository:** [https://github.com/mdahadvi91/ahadex-tools-v2](https://github.com/mdahadvi91/ahadex-tools-v2)
- **Contact Email:** `mdahadvi99@gmail.com`
- **WhatsApp Support:** `+971507975837` ([wa.me/971507975837](https://wa.me/971507975837))

---

## Overview

**AHADEX Tools** is a static, privacy-first web utility suite built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **React Router**, deployed on **Cloudflare Pages**. Every image, PDF, CV, and productivity utility executes strictly inside the user's browser memory (`Canvas`, `WebCodecs`, `Web Workers`, `onnxruntime-web` WebAssembly, and `pdf-lib`)—meaning **0 bytes** of user files are uploaded to remote servers.

### Core Guarantees

- **100% Client-Side Processing:** User documents and photos never leave the browser tab.
- **Free & Open Access:** No signups, no account walls, no daily limits, and no watermarks.
- **Multilingual Accessibility:** Full localized UI, documentation, Open Graph tags, `hreflang` alternates (`en`, `bn`, `ar`, `x-default`), and Arabic `dir="rtl"` layout support.
- **AI & Search Discoverability:** Build-time Static Site Generation (SSG), Schema.org JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`, `AboutPage`, `ContactPage`, `ItemList`), clean `robots.txt` for major search and licensed AI engines, `sitemap.xml` (72 localized URLs), `llms.txt`, and `llms-full.txt`.
- **Consent-First Privacy:** Optional analytics (Microsoft Clarity) and advertising (Google AdSense) remain disabled by default and fail closed unless valid CMP/TFC consent is provided.

---

## Architecture & Filesystem Tool Discovery

Tools are completely self-contained modules discovered directly from `src/tools/[tool-slug]/index.ts`—there is **no central `tools.ts` registry**. Adding or removing a tool directory updates routes, sitemaps, `llms.txt`, SSG HTML output, OG cards, and Cloudflare `_redirects` automatically.

Each tool module (`src/tools/<slug>/`) encapsulates:

- `index.ts` — canonical metadata, lazy component import, category, and SEO manifest
- `Tool.tsx` — interactive browser UI & file-policy enforcement (`src/lib/file-policy.ts`)
- `engine.ts` / `worker` / helpers — pure client-side processing logic + unit tests
- `content.ts`, `translations.ts`, `keywords.ts`, `seo.ts`, `schema.ts` — localized EN/BN/AR educational copy, FAQ, and Schema.org JSON-LD

---

## All 17 Published Tools

| Category            | Tool                   | Canonical Path             |
| ------------------- | ---------------------- | -------------------------- |
| **Image Tools**     | Image Compressor       | `/image-compressor/`       |
| **Image Tools**     | Image Resizer          | `/image-resizer/`          |
| **Image Tools**     | Image to PDF           | `/image-to-pdf/`           |
| **Image Tools**     | Blur Photo             | `/blur-photo/`             |
| **Image Tools**     | Remove Background      | `/remove-background/`      |
| **Image Tools**     | Image Metadata Remover | `/image-metadata-remover/` |
| **Image Tools**     | Favicon Generator      | `/favicon-generator/`      |
| **PDF Tools**       | PDF Compressor         | `/pdf-compressor/`         |
| **PDF Tools**       | Merge PDF              | `/merge-pdf/`              |
| **PDF Tools**       | Split PDF              | `/split-pdf/`              |
| **PDF Tools**       | PDF to JPG             | `/pdf-to-jpg/`             |
| **Career Tools**    | CV Maker               | `/cv-maker/`               |
| **Developer Tools** | JSON to CSV            | `/json-to-csv/`            |
| **Writing Tools**   | Word Counter           | `/word-counter/`           |
| **Productivity**    | Scientific Calculator  | `/scientific-calculator/`  |
| **Productivity**    | Online Timer           | `/online-timer/`           |
| **Productivity**    | Online Stopwatch       | `/online-stopwatch/`       |

All 17 tools and 7 static pages (Home, About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy) are published across English (`/`), Bengali (`/bn/`), and Arabic (`/ar/`), producing **72** static URLs in `sitemap.xml` plus legacy 301 redirects for `/tools/*` and `/tool/*`.

---

## Key Scripts & Quality Orchestration

Requires **Node.js `24.x`** (`>=24 <25`).

```bash
# Install dependencies
npm install

# Start local development server on port 3000
npm run dev

# Run complete production build & quality gate:
# (OG assets -> 72-URL sitemap -> llms.txt -> _redirects -> Prettier -> TypeScript
#  -> ESLint -> pre-build audits -> Vite Client & SSR builds -> SSG prerender
#  -> Vitest coverage -> security/a11y/SEO audits -> 14-bot crawler sim -> Playwright E2E)
npm run build

# Run unit & integration test suite
npm run test

# Run Playwright end-to-end suite against built dist/
npm run test:e2e -- --project=e2e-prod
```

Machine-readable audit artifacts are emitted on every production build in `reports/`:

- `reports/build-summary.json`
- `reports/audit-summary.md`
- `reports/crawler-audit.json`
- `reports/seo-report.json`
- `reports/route-audit.json`

---

## Deployment (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Canonical Redirects (`public/_redirects`):** Enforces `www.ahadex.online` → `https://ahadex.online`, enforces trailing slashes across EN/BN/AR routes, redirects legacy `/tools/*` and `/tool/*` paths with HTTP `301`, and avoids soft-404 catch-alls so missing routes serve genuine `dist/404.html` (`404`).
- **Security & Caching Headers (`public/_headers`):** Configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and immutable caching for fingerprinted `/assets/*`.
