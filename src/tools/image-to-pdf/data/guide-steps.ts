/**
 * Measured screenshot asset and callout geometry for the Image to PDF visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'image-to-pdf-guide-step-1',
    imagePath: '/guide/image-to-pdf/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-dropzone',
        badge: 1,
        targetBox: { x: 16.1, y: 37.5, w: 67.8, h: 25.1 },
        arrowFrom: { x: 50, y: 22 },
        arrowTo: { x: 50, y: 36.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'image-to-pdf-guide-step-2',
    imagePath: '/guide/image-to-pdf/step-2-layout.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'image-queue',
        badge: 1,
        targetBox: { x: 16.1, y: 29.8, w: 67.8, h: 40.6 },
        arrowFrom: { x: 50, y: 16 },
        arrowTo: { x: 50, y: 29 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-to-pdf-guide-step-3',
    imagePath: '/guide/image-to-pdf/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-pdf-btn',
        badge: 1,
        targetBox: { x: 17.8, y: 33.8, w: 11.1, h: 5.4 },
        arrowFrom: { x: 23.3, y: 18 },
        arrowTo: { x: 23.3, y: 33 },
        labelAnchor: 'start',
      },
      {
        id: 'result-panel',
        badge: 2,
        targetBox: { x: 16.1, y: 23, w: 67.8, h: 54 },
        arrowFrom: { x: 58, y: 86 },
        arrowTo: { x: 58, y: 78 },
        labelAnchor: 'middle',
      },
    ],
  },
];
