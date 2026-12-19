/**
 * Measured screenshot asset and callout geometry for the Word Counter visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'word-counter-guide-step-1',
    imagePath: '/guide/word-counter/step-1-input.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'text-editor',
        badge: 1,
        targetBox: { x: 17.1, y: 32.9, w: 65.8, h: 34.1 },
        arrowFrom: { x: 50, y: 18 },
        arrowTo: { x: 50, y: 32 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'word-counter-guide-step-2',
    imagePath: '/guide/word-counter/step-2-stats.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'words-metric',
        badge: 1,
        targetBox: { x: 17.1, y: 43.2, w: 10.1, h: 13.6 },
        arrowFrom: { x: 22.1, y: 27 },
        arrowTo: { x: 22.1, y: 42.3 },
        labelAnchor: 'start',
      },
      {
        id: 'editor-live-sync',
        badge: 2,
        targetBox: { x: 17.1, y: 66.2, w: 65.8, h: 27 },
        arrowFrom: { x: 55, y: 53 },
        arrowTo: { x: 55, y: 65.2 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'word-counter-guide-step-3',
    imagePath: '/guide/word-counter/step-3-pacing-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'reading-wpm',
        badge: 1,
        targetBox: { x: 18.5, y: 47.5, w: 20.1, h: 4.9 },
        arrowFrom: { x: 28.5, y: 33 },
        arrowTo: { x: 28.5, y: 46.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'speaking-wpm',
        badge: 2,
        targetBox: { x: 39.9, y: 47.5, w: 20.1, h: 4.9 },
        arrowFrom: { x: 50, y: 65 },
        arrowTo: { x: 50, y: 53.4 },
        labelAnchor: 'middle',
      },
    ],
  },
];
