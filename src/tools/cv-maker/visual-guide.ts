/**
 * Localized EN, BN, and AR editorial copy export for the CV Maker visual step-by-step guide.
 * Re-exports directly from `CV_MAKER_TRANSLATIONS` so all 19 tools share a single
 * `src/tools/<slug>/visual-guide.ts` contract without duplicating copy.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';
import { CV_MAKER_TRANSLATIONS } from './translations';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: CV_MAKER_TRANSLATIONS.en.visualGuide,
  bn: CV_MAKER_TRANSLATIONS.bn.visualGuide,
  ar: CV_MAKER_TRANSLATIONS.ar.visualGuide,
};
