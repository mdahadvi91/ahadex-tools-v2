import { describe, expect, it } from 'vitest';
import type { DiscoveredToolEntry } from '../utils/route-discovery';
import {
  buildToolsSectionMarkdown,
  formatReadmeCategory,
  updateReadmeContent,
} from './generate-readme';

function makeTool(overrides: Partial<DiscoveredToolEntry>): DiscoveredToolEntry {
  const slug = overrides.slug ?? 'sample-tool';
  return {
    slug,
    directory: `/tmp/src/tools/${slug}`,
    entryFile: `/tmp/src/tools/${slug}/index.ts`,
    implemented: true,
    status: 'live',
    indexable: true,
    sitemap: true,
    routePath: `/${slug}/`,
    canonicalUrl: `https://ahadex.online/${slug}/`,
    title: 'Sample Tool',
    description: 'Sample description',
    launchOrder: 1,
    metadata: {
      slug,
      name: 'Sample Tool',
      title: 'Sample Tool',
      canonical: `https://ahadex.online/${slug}/`,
      description: 'Sample description',
      keywords: [],
      category: 'image',
      status: 'live',
      indexable: true,
      sitemap: true,
      launchOrder: 1,
      featured: false,
      requiresConsent: false,
    },
    locales: {
      en: { shortName: 'Sample Tool' },
    },
    ...overrides,
  };
}

describe('generate-readme', () => {
  it('formats known and future tool categories cleanly', () => {
    expect(formatReadmeCategory('image')).toBe('Image Tools');
    expect(formatReadmeCategory('pdf')).toBe('PDF Tools');
    expect(formatReadmeCategory('document')).toBe('Document & Career Tools');
    expect(formatReadmeCategory('audio')).toBe('Audio Tools');
    expect(formatReadmeCategory('qr')).toBe('Qr Tools');
  });

  it('builds dynamic tool count, category ordering, and EN/BN/AR live links', () => {
    const tools = [
      makeTool({
        slug: 'merge-pdf',
        title: 'Merge PDF',
        launchOrder: 4,
        locales: { en: { shortName: 'Merge PDF' } },
        metadata: { ...makeTool({}).metadata!, slug: 'merge-pdf', category: 'pdf' },
      }),
      makeTool({
        slug: 'image-compressor',
        title: 'Image Compressor',
        launchOrder: 1,
        locales: { en: { shortName: 'Image Compressor' } },
        metadata: { ...makeTool({}).metadata!, slug: 'image-compressor', category: 'image' },
      }),
      makeTool({
        slug: 'draft-tool',
        status: 'draft',
        indexable: false,
        title: 'Draft Tool',
      }),
    ];

    const section = buildToolsSectionMarkdown({
      tools,
      routeCount: 27,
      staticPageCount: 7,
      origin: 'https://ahadex.online',
    });

    expect(section).toContain('## All 2 Published Tools');
    expect(section).toContain('[Image Compressor](https://ahadex.online/image-compressor/)');
    expect(section).toContain(
      '[EN](https://ahadex.online/image-compressor/) · [BN](https://ahadex.online/bn/image-compressor/) · [AR](https://ahadex.online/ar/image-compressor/)',
    );
    expect(section).toContain('[Merge PDF](https://ahadex.online/merge-pdf/)');
    expect(section).not.toContain('Draft Tool');
    expect(section).toContain('**2** tools and **7** informational pages');
    expect(section).toContain('**27** static URLs');
    expect(section.indexOf('Image Tools')).toBeLessThan(section.indexOf('PDF Tools'));
  });

  it('updates markers idempotently and throws when markers are missing', () => {
    const doc = [
      '# Title',
      'Count: <!-- TOOLS-COUNT:START -->0<!-- TOOLS-COUNT:END -->',
      'Routes: <!-- ROUTES-COUNT:START -->0<!-- ROUTES-COUNT:END -->',
      '<!-- TOOLS-SECTION:START -->old<!-- TOOLS-SECTION:END -->',
    ].join('\n');

    const section = '<!-- TOOLS-SECTION:START -->\nnew\n<!-- TOOLS-SECTION:END -->';
    const updated = updateReadmeContent(doc, section, { toolCount: 18, routeCount: 75 });

    expect(updated).toContain('<!-- TOOLS-COUNT:START -->18<!-- TOOLS-COUNT:END -->');
    expect(updated).toContain('<!-- ROUTES-COUNT:START -->75<!-- ROUTES-COUNT:END -->');
    expect(updated).toContain('\nnew\n');
    expect(updated).not.toContain('old');

    expect(() =>
      updateReadmeContent('# No markers', section, { toolCount: 1, routeCount: 1 }),
    ).toThrow(/TOOLS-SECTION:START/);
  });
});
