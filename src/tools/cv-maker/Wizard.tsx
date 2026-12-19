/**
 * Interactive CV Builder studio workspace wrapper with collapsible quick visual guide.
 */

import QuickVisualGuideDrawer from '../../components/tools/QuickVisualGuideDrawer';
import { useLocale } from '../../i18n/context';
import { CV_GUIDE_STEP_ASSETS } from './data/guide-steps';
import Tool from './Tool';
import { CV_MAKER_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const t = CV_MAKER_TRANSLATIONS[locale];

  return (
    <section
      aria-label={t.wizard.workspaceLabel}
      data-cv-wizard-section="true"
      className="bg-white/35 backdrop-blur-[2px]"
    >
      <QuickVisualGuideDrawer
        slug="cv-maker"
        assets={CV_GUIDE_STEP_ASSETS}
        guide={t.visualGuide}
        maxWidthClass="max-w-7xl"
      />
      <Tool />
    </section>
  );
}
