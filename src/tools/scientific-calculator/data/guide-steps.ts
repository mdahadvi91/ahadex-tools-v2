/**
 * Measured screenshot asset and callout geometry for the Scientific Calculator visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'scientific-calculator-guide-step-1',
    imagePath: '/guide/scientific-calculator/step-1-expression.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'expression-input',
        badge: 1,
        targetBox: { x: 12.8, y: 46.5, w: 40, h: 7.1 },
        arrowFrom: { x: 32.8, y: 31 },
        arrowTo: { x: 32.8, y: 45.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'live-result',
        badge: 2,
        targetBox: { x: 46.8, y: 57.2, w: 6, h: 5.1 },
        arrowFrom: { x: 64, y: 59.8 },
        arrowTo: { x: 53.6, y: 59.8 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'scientific-calculator-guide-step-2',
    imagePath: '/guide/scientific-calculator/step-2-copy-result.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'copy-result-btn',
        badge: 1,
        targetBox: { x: 45.1, y: 47.6, w: 9.1, h: 4.9 },
        arrowFrom: { x: 49.6, y: 32 },
        arrowTo: { x: 49.6, y: 46.7 },
        labelAnchor: 'middle',
      },
      {
        id: 'evaluated-output',
        badge: 2,
        targetBox: { x: 46.8, y: 73.6, w: 6, h: 5.1 },
        arrowFrom: { x: 65, y: 76.2 },
        arrowTo: { x: 53.6, y: 76.2 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'scientific-calculator-guide-step-3',
    imagePath: '/guide/scientific-calculator/step-3-keypad-history.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'scientific-keypad',
        badge: 1,
        targetBox: { x: 11.4, y: 46.5, w: 42.6, h: 40 },
        arrowFrom: { x: 32.7, y: 92 },
        arrowTo: { x: 32.7, y: 87.3 },
        labelAnchor: 'middle',
      },
      {
        id: 'calculation-history',
        badge: 2,
        targetBox: { x: 59.8, y: 10.6, w: 28.6, h: 20.8 },
        arrowFrom: { x: 74.1, y: 46 },
        arrowTo: { x: 74.1, y: 32.4 },
        labelAnchor: 'middle',
      },
    ],
  },
];
