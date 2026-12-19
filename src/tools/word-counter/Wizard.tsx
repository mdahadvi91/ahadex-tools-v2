/**
 * Interactive workspace wrapper for Word Counter with collapsible quick visual guide.
 */

import QuickVisualGuideDrawer from '../../components/tools/QuickVisualGuideDrawer';
import { useLocale } from '../../i18n/context';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import Tool from './Tool';
import { WORD_COUNTER_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

export default function Wizard() {
  const { locale } = useLocale();
  const w = WORD_COUNTER_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-white/35 backdrop-blur-[2px]">
      <QuickVisualGuideDrawer
        slug="word-counter"
        assets={GUIDE_STEP_ASSETS}
        guide={VISUAL_GUIDE_TRANSLATIONS[locale]}
      />
      <Tool />
    </section>
  );
}
