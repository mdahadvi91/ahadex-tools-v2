import type { ComponentType } from 'react';
import About from '../pages/About';
import Contact from '../pages/Contact';
import CookiePolicy from '../pages/CookiePolicy';
import Disclaimer from '../pages/Disclaimer';
import Guides from '../pages/Guides';
import BuildAtsFriendlyCvPdf from '../pages/guides/BuildAtsFriendlyCvPdf';
import CompressImageUnder100Kb from '../pages/guides/CompressImageUnder100Kb';
import CreatePhotoBadgeQrCode from '../pages/guides/CreatePhotoBadgeQrCode';
import PickHexColorsWcagContrast from '../pages/guides/PickHexColorsWcagContrast';
import RemoveGpsExifBeforeSharing from '../pages/guides/RemoveGpsExifBeforeSharing';
import ShrinkPdfForEmail from '../pages/guides/ShrinkPdfForEmail';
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
  guides: Guides,
  'guides/compress-image-under-100kb': CompressImageUnder100Kb,
  'guides/remove-gps-exif-before-sharing': RemoveGpsExifBeforeSharing,
  'guides/shrink-pdf-for-email': ShrinkPdfForEmail,
  'guides/build-ats-friendly-cv-pdf': BuildAtsFriendlyCvPdf,
  'guides/create-photo-badge-qr-code': CreatePhotoBadgeQrCode,
  'guides/pick-hex-colors-wcag-contrast': PickHexColorsWcagContrast,
};
