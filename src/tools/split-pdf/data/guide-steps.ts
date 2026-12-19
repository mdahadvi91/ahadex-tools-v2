/**
 * Measured screenshot asset and callout geometry for the Split PDF visual guide.
 * Coordinates are percentages of the 960x560 (12:7) WebP frames.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'split-pdf-guide-step-1',
    imagePath: '/guide/split-pdf/step-1-upload.webp',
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
    anchorId: 'split-pdf-guide-step-2',
    imagePath: '/guide/split-pdf/step-2-configure.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'split-mode',
        badge: 1,
        targetBox: { x: 50.5, y: 31, w: 32.8, h: 9.1 },
        arrowFrom: { x: 66.9, y: 18 },
        arrowTo: { x: 66.9, y: 30.2 },
        labelAnchor: 'middle',
      },
      {
        id: 'page-range-input',
        badge: 2,
        targetBox: { x: 16.8, y: 47.3, w: 37.3, h: 5.4 },
        arrowFrom: { x: 35.4, y: 34 },
        arrowTo: { x: 35.4, y: 46.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'extract-button',
        badge: 3,
        targetBox: { x: 16.8, y: 59, w: 15.8, h: 5.1 },
        arrowFrom: { x: 24.7, y: 76 },
        arrowTo: { x: 24.7, y: 65 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'split-pdf-guide-step-3',
    imagePath: '/guide/split-pdf/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'result-summary',
        badge: 1,
        targetBox: { x: 16.8, y: 48.6, w: 66.5, h: 2.9 },
        arrowFrom: { x: 42, y: 34 },
        arrowTo: { x: 42, y: 47.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'download-pdf-btn',
        badge: 2,
        targetBox: { x: 74, y: 55.3, w: 7.8, h: 4.6 },
        arrowFrom: { x: 78, y: 74 },
        arrowTo: { x: 78, y: 60.8 },
        labelAnchor: 'end',
      },
    ],
  },
];
