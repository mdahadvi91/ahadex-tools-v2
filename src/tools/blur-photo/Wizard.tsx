/**
 * Interactive workspace wrapper for Privacy Photo Blur & Redact Pro Studio.
 * Duplicate QuickVisualGuideDrawer intentionally removed so Content.tsx holds
 * the single authoritative illustrated guide (#how-to-use-visual-guide).
 */

import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { BLUR_PHOTO_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const w = BLUR_PHOTO_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-transparent">
      <Tool />
    </section>
  );
}
