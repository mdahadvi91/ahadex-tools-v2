/**
 * Interactive workspace wrapper for Image Compressor Pro Studio.
 * Duplicate QuickVisualGuideDrawer removed so Content.tsx holds the single
 * authoritative illustrated guide (#how-to-use-visual-guide).
 */

import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const w = IMAGE_COMPRESSOR_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-transparent">
      <Tool />
    </section>
  );
}
