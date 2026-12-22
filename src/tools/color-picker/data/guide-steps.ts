/**
 * Measured screenshot asset and callout geometry for the Color Picker visual guide.
 * Real 960x560 WebP captures are generated from the built production 3-step wizard.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'color-picker-guide-step-1',
    imagePath: '/guide/color-picker/step-1-pick.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'hex-input-panel',
        badge: 1,
        targetBox: { x: 7, y: 12, w: 45, h: 86 },
        arrowFrom: { x: 29, y: 6 },
        arrowTo: { x: 29, y: 11 },
        labelAnchor: 'middle',
      },
      {
        id: 'photo-sampler',
        badge: 2,
        targetBox: { x: 54, y: 12, w: 38, h: 86 },
        arrowFrom: { x: 73, y: 6 },
        arrowTo: { x: 73, y: 11 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'color-picker-guide-step-2',
    imagePath: '/guide/color-picker/step-2-palette.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'harmonies-grid',
        badge: 1,
        targetBox: { x: 7, y: 12, w: 45, h: 86 },
        arrowFrom: { x: 29, y: 6 },
        arrowTo: { x: 29, y: 11 },
        labelAnchor: 'middle',
      },
      {
        id: 'wcag-checker',
        badge: 2,
        targetBox: { x: 54, y: 12, w: 38, h: 75 },
        arrowFrom: { x: 73, y: 6 },
        arrowTo: { x: 73, y: 11 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'color-picker-guide-step-3',
    imagePath: '/guide/color-picker/step-3-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'export-downloads',
        badge: 1,
        targetBox: { x: 60, y: 80, w: 27, h: 20 },
        arrowFrom: { x: 73, y: 68 },
        arrowTo: { x: 73, y: 79 },
        labelAnchor: 'middle',
      },
    ],
  },
];
