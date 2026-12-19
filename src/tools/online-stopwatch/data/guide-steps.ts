/**
 * Measured screenshot asset and callout geometry for the Online Stopwatch visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'online-stopwatch-guide-step-1',
    imagePath: '/guide/online-stopwatch/step-1-start.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'stopwatch-display',
        badge: 1,
        targetBox: { x: 18.8, y: 44.9, w: 62.3, h: 10.3 },
        arrowFrom: { x: 50, y: 26 },
        arrowTo: { x: 50, y: 44 },
        labelAnchor: 'middle',
      },
      {
        id: 'start-btn',
        badge: 2,
        targetBox: { x: 38.3, y: 69.2, w: 7.1, h: 6.9 },
        arrowFrom: { x: 26, y: 82 },
        arrowTo: { x: 37.5, y: 74 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'online-stopwatch-guide-step-2',
    imagePath: '/guide/online-stopwatch/step-2-laps.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'lap-btn',
        badge: 1,
        targetBox: { x: 47.4, y: 69, w: 6.5, h: 7.1 },
        arrowFrom: { x: 34, y: 82 },
        arrowTo: { x: 46.5, y: 74 },
        labelAnchor: 'end',
      },
      {
        id: 'reset-btn',
        badge: 2,
        targetBox: { x: 54.9, y: 69, w: 7.8, h: 7.1 },
        arrowFrom: { x: 74, y: 82 },
        arrowTo: { x: 63.5, y: 74 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'online-stopwatch-guide-step-3',
    imagePath: '/guide/online-stopwatch/step-3-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'export-csv-btn',
        badge: 1,
        targetBox: { x: 65.2, y: 47.7, w: 8.5, h: 4.6 },
        arrowFrom: { x: 69.5, y: 31 },
        arrowTo: { x: 69.5, y: 46.8 },
        labelAnchor: 'middle',
      },
    ],
  },
];
