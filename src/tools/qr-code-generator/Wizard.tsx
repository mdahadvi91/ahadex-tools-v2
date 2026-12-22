/**
 * Interactive workspace wrapper for QR Code Generator.
 */

import QuickVisualGuideDrawer from '../../components/tools/QuickVisualGuideDrawer';
import { useLocale } from '../../i18n/context';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import Tool from './Tool';
import { QR_CODE_GENERATOR_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

export default function Wizard() {
  const { locale } = useLocale();
  const w = QR_CODE_GENERATOR_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-white/35 backdrop-blur-[2px]">
      <QuickVisualGuideDrawer
        slug="qr-code-generator"
        assets={GUIDE_STEP_ASSETS}
        guide={VISUAL_GUIDE_TRANSLATIONS[locale]}
      />
      <Tool />
    </section>
  );
}
