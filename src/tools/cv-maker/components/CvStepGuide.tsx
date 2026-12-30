/**
 * Annotated Visual Step-by-Step Guide for CV Maker.
 * Renders real 960x560 lazy-loaded WebP UI screenshots with precision SVG
 * target highlights + curved arrows and natively shaped EN/BN/AR pointer badges
 * plus rich explanatory guidance and schema-synced HowTo anchors.
 */

import ToolStepGuide from '../../../components/tools/ToolStepGuide';
import { useLocale } from '../../../i18n/context';
import { CV_GUIDE_STEP_ASSETS } from '../data/guide-steps';
import { CV_MAKER_TRANSLATIONS } from '../translations';

export interface GuideCalloutCopy {
  readonly id: string;
  readonly pointerLabel: string;
  readonly explanation: string;
}

export interface GuideStepCopy {
  readonly stepNumber: number;
  readonly title: string;
  readonly caption: string;
  readonly alt: string;
  readonly summary: string;
  readonly proTipLabel: string;
  readonly proTip: string;
  readonly callouts: readonly GuideCalloutCopy[];
}

export default function CvStepGuide() {
  const { locale } = useLocale();
  const guide = CV_MAKER_TRANSLATIONS[locale].visualGuide;

  return <ToolStepGuide slug="cv-maker" assets={CV_GUIDE_STEP_ASSETS} guide={guide} />;
}
