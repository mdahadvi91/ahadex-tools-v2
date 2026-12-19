/**
 * Measured screenshot asset and callout geometry for the PDF Compressor visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'pdf-compressor-guide-step-1',
    imagePath: '/guide/pdf-compressor/step-1-upload.webp',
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
    anchorId: 'pdf-compressor-guide-step-2',
    imagePath: '/guide/pdf-compressor/step-2-configure.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'compress-action-btn',
        badge: 1,
        targetBox: { x: 16.8, y: 47.3, w: 12, h: 5.4 },
        arrowFrom: { x: 22.8, y: 31 },
        arrowTo: { x: 22.8, y: 46.5 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'pdf-compressor-guide-step-3',
    imagePath: '/guide/pdf-compressor/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'savings-summary',
        badge: 1,
        targetBox: { x: 16.8, y: 48.6, w: 66.5, h: 2.9 },
        arrowFrom: { x: 42, y: 33 },
        arrowTo: { x: 42, y: 47.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'download-compressed-btn',
        badge: 2,
        targetBox: { x: 74, y: 55.3, w: 7.8, h: 4.6 },
        arrowFrom: { x: 78, y: 74 },
        arrowTo: { x: 78, y: 60.8 },
        labelAnchor: 'end',
      },
    ],
  },
];
