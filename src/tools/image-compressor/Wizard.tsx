/**
 * Interactive workspace wrapper for Image Compressor with collapsible quick visual guide.
 */

import QuickVisualGuideDrawer from '../../components/tools/QuickVisualGuideDrawer';
import { useLocale } from '../../i18n/context';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import Tool from './Tool';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

export default function Wizard() {
  const { locale } = useLocale();
  const w = IMAGE_COMPRESSOR_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-white/35 backdrop-blur-[2px]">
      <QuickVisualGuideDrawer
        slug="image-compressor"
        assets={GUIDE_STEP_ASSETS}
        guide={VISUAL_GUIDE_TRANSLATIONS[locale]}
      />
      <Tool />
    </section>
  );
}
