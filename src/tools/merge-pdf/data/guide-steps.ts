/**
 * Measured screenshot asset and callout geometry for the Merge PDF visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'merge-pdf-guide-step-1',
    imagePath: '/guide/merge-pdf/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-dropzone',
        badge: 1,
        targetBox: { x: 16.8, y: 37.5, w: 66.5, h: 25.1 },
        arrowFrom: { x: 50, y: 22 },
        arrowTo: { x: 50, y: 36.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'merge-pdf-guide-step-2',
    imagePath: '/guide/merge-pdf/step-2-reorder.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'output-filename',
        badge: 1,
        targetBox: { x: 16.8, y: 47.3, w: 37.3, h: 5.4 },
        arrowFrom: { x: 35.4, y: 33 },
        arrowTo: { x: 35.4, y: 46.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'merge-action-btn',
        badge: 2,
        targetBox: { x: 16.8, y: 56.2, w: 10.7, h: 5.4 },
        arrowFrom: { x: 22.1, y: 74 },
        arrowTo: { x: 22.1, y: 62.5 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'merge-pdf-guide-step-3',
    imagePath: '/guide/merge-pdf/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-merged-btn',
        badge: 1,
        targetBox: { x: 66.7, y: 47.8, w: 15.2, h: 4.6 },
        arrowFrom: { x: 74.3, y: 32 },
        arrowTo: { x: 74.3, y: 47 },
        labelAnchor: 'middle',
      },
    ],
  },
];
