import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { render } from '../app/entry-server';

describe('Phase 3 Homepage & Static Pages SSR Rendering', () => {
  it('renders Homepage with all required sections and JSON-LD without browser globals', () => {
    const html = render('/');
    expect(html).toContain('Fast, Privacy-First Online File Tools');
    expect(html).toContain('Popular Tools');
    expect(html).toContain('All Tools');
    expect(html).toContain('Search tools');
    expect(html).toContain('Browse by Category');
    expect(html).toContain('How It Works');
    expect(html).toContain('Why Choose AHADEX Tools?');
    expect(html).toContain('Related Tools');
    expect(html).toContain('Frequently Asked Questions');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('"@type":"WebSite"');
    expect(html).toContain('"@type":"FAQPage"');
  });

  it('renders required static pages cleanly on trailing-slash paths with accurate localStorage disclosures', () => {
    const aboutHtml = render('/about/');
    expect(aboutHtml).toContain('About AHADEX Tools');
    expect(aboutHtml).toContain('Reset Draft');
    expect(aboutHtml).toContain('localStorage');

    const contactHtml = render('/contact/');
    expect(contactHtml).toContain('Contact Us');
    expect(contactHtml).toContain('contact@ahadex.online');

    const privacyHtml = render('/privacy-policy/');
    expect(privacyHtml).toContain('Privacy Policy');
    expect(privacyHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(privacyHtml).toContain('data URL');
    expect(privacyHtml).toContain('Reset Draft');
    expect(privacyHtml).toContain('Shared or Public Device Privacy Risk');

    const cookieHtml = render('/cookie-policy/');
    expect(cookieHtml).toContain('Cookie &amp; Storage Policy');
    expect(cookieHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(cookieHtml).toContain('ahadex_consent_v1');

    expect(render('/terms/')).toContain('Terms of Service');
    expect(render('/disclaimer/')).toContain('Disclaimer');
  });

  it('keeps package-lock.json root dependency specifiers in sync with package.json for npm ci', () => {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8')) as {
      packages?: Record<
        string,
        { dependencies?: Record<string, string>; devDependencies?: Record<string, string> }
      >;
    };
    const lockRoot = lock.packages?.[''];
    expect(lockRoot).toBeDefined();
    for (const [name, version] of Object.entries(pkg.dependencies ?? {})) {
      expect(lockRoot?.dependencies?.[name]).toBe(version);
      expect(lock.packages?.[`node_modules/${name}`]).toBeDefined();
    }
    for (const [name, version] of Object.entries(pkg.devDependencies ?? {})) {
      expect(lockRoot?.devDependencies?.[name]).toBe(version);
    }
  });
});
