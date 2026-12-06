import type { ComponentType } from 'react';
import About from '../pages/About';
import Contact from '../pages/Contact';
import CookiePolicy from '../pages/CookiePolicy';
import Disclaimer from '../pages/Disclaimer';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Terms from '../pages/Terms';
import type { ToolManifest } from '../config/tools';

interface SsrToolModule {
  manifest?: ToolManifest;
  default?: ComponentType;
}

// Synchronous registry used exclusively during Node SSR / prerendering
// and server-rendering unit tests so prerendered HTML stays non-empty.
const rawModules = import.meta.glob<SsrToolModule>('../tools/*/index.ts', { eager: true });

export const ssrToolComponents: Record<string, ComponentType> = {};

for (const mod of Object.values(rawModules)) {
  if (mod?.manifest && mod.manifest.status === 'live' && mod.default) {
    ssrToolComponents[mod.manifest.path] = mod.default;
  }
}

export const ssrStaticComponents: Record<string, ComponentType> = {
  about: About,
  contact: Contact,
  'privacy-policy': PrivacyPolicy,
  terms: Terms,
  disclaimer: Disclaimer,
  'cookie-policy': CookiePolicy,
};
