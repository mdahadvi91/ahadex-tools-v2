/**
 * Measured screenshot asset and callout geometry for the Online Timer visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'online-timer-guide-step-1',
    imagePath: '/guide/online-timer/step-1-display.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'countdown-display',
        badge: 1,
        targetBox: { x: 19.8, y: 44.9, w: 60.3, h: 10.3 },
        arrowFrom: { x: 50, y: 26 },
        arrowTo: { x: 50, y: 44 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'online-timer-guide-step-2',
    imagePath: '/guide/online-timer/step-2-setup.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'minutes-input',
        badge: 1,
        targetBox: { x: 28.5, y: 47.6, w: 9.1, h: 4.9 },
        arrowFrom: { x: 28.5, y: 31 },
        arrowTo: { x: 33, y: 46.7 },
        labelAnchor: 'middle',
      },
      {
        id: 'seconds-input',
        badge: 2,
        targetBox: { x: 38.4, y: 47.6, w: 9.1, h: 4.9 },
        arrowFrom: { x: 46, y: 66 },
        arrowTo: { x: 43, y: 53.4 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'online-timer-guide-step-3',
    imagePath: '/guide/online-timer/step-3-sound.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'alert-tone',
        badge: 1,
        targetBox: { x: 52.4, y: 47.6, w: 19.8, h: 4.9 },
        arrowFrom: { x: 62.3, y: 31 },
        arrowTo: { x: 62.3, y: 46.7 },
        labelAnchor: 'middle',
      },
      {
        id: 'volume-slider',
        badge: 2,
        targetBox: { x: 52.4, y: 58.2, w: 29.1, h: 2.3 },
        arrowFrom: { x: 66.9, y: 74 },
        arrowTo: { x: 66.9, y: 61.5 },
        labelAnchor: 'middle',
      },
    ],
  },
];
