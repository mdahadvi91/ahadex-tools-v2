import type { ComponentType } from 'react';
import type { ToolManifest } from '../config/tools';
import type { AppRoute, RouteMeta } from './route-types';

interface ManifestModule {
  manifest?: ToolManifest;
  default?: ToolManifest;
}

type ToolEntryLoader = () => Promise<{ default: ComponentType }>;

// Eagerly import lightweight manifests for navigation/SEO metadata,
// and split each tool's UI/engine entrypoint into its own lazy chunk.
const manifestModules = import.meta.glob<ManifestModule>('../tools/*/manifest.ts', {
  eager: true,
});
const entryModules = import.meta.glob<{ default: ComponentType }>('../tools/*/index.ts');

function extractToolDirName(modulePath: string): string {
  const match = /\.\.\/tools\/([^/]+)\/(?:manifest|index)\.ts$/.exec(modulePath);
  return match?.[1] ?? modulePath;
}

const entryByDir = new Map<string, ToolEntryLoader>();
for (const [modulePath, loader] of Object.entries(entryModules)) {
  entryByDir.set(extractToolDirName(modulePath), loader);
}

export const toolRoutes: AppRoute[] = Object.entries(manifestModules)
  .map(([modulePath, mod]) => {
    const manifest = mod?.manifest ?? mod?.default;
    const dirName = extractToolDirName(modulePath);
    const load = entryByDir.get(dirName);
    return { manifest, load };
  })
  .filter((entry): entry is { manifest: ToolManifest; load: ToolEntryLoader } =>
    Boolean(entry.manifest && entry.manifest.status === 'live' && entry.load),
  )
  .sort((a, b) => a.manifest.launchOrder - b.manifest.launchOrder)
  .map(({ manifest, load }) => {
    const meta: RouteMeta = {
      path: manifest.path,
      title: manifest.title,
      description: manifest.description,
      locales: manifest.locales,
      indexable: manifest.indexable,
      sitemap: manifest.sitemap,
    };

    return {
      slug: manifest.slug,
      path: manifest.path,
      load,
      meta,
    };
  });
