/**
 * Clean workspace wrapper for AI Image Background Remover Studio.
 * Duplicate QuickVisualGuideDrawer is removed so the primary Visual Guide
 * lives calmly right below the tool inside Content.tsx.
 */

import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { REMOVE_BACKGROUND_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const w = REMOVE_BACKGROUND_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-transparent">
      <Tool />
    </section>
  );
}
