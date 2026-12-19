/**
 * Measured screenshot asset and callout geometry for the Remove Background visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'remove-background-guide-step-1',
    imagePath: '/guide/remove-background/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-dropzone',
        badge: 1,
        targetBox: { x: 16.1, y: 37.4, w: 67.8, h: 25.1 },
        arrowFrom: { x: 50, y: 22 },
        arrowTo: { x: 50, y: 36.7 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'remove-background-guide-step-2',
    imagePath: '/guide/remove-background/step-2-preview.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'cutout-preview',
        badge: 1,
        targetBox: { x: 18, y: 10, w: 64, h: 66 },
        arrowFrom: { x: 50, y: 86 },
        arrowTo: { x: 50, y: 77 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'remove-background-guide-step-3',
    imagePath: '/guide/remove-background/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-png-btn',
        badge: 1,
        targetBox: { x: 48.3, y: 47.2, w: 18.7, h: 5.4 },
        arrowFrom: { x: 57.6, y: 31 },
        arrowTo: { x: 57.6, y: 46.4 },
        labelAnchor: 'middle',
      },
    ],
  },
];
