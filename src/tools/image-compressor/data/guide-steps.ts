/**
 * Measured screenshot asset and callout geometry for the Image Compressor visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'image-compressor-guide-step-1',
    imagePath: '/guide/image-compressor/step-1-upload.webp',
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
    anchorId: 'image-compressor-guide-step-2',
    imagePath: '/guide/image-compressor/step-2-settings.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'output-format',
        badge: 1,
        targetBox: { x: 50.7, y: 47.3, w: 33.3, h: 5.3 },
        arrowFrom: { x: 67.3, y: 33 },
        arrowTo: { x: 67.3, y: 46.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'quality-slider',
        badge: 2,
        targetBox: { x: 16.1, y: 58.9, w: 33.3, h: 2.3 },
        arrowFrom: { x: 32.7, y: 45 },
        arrowTo: { x: 32.7, y: 58 },
        labelAnchor: 'middle',
      },
      {
        id: 'compress-btn',
        badge: 3,
        targetBox: { x: 16.1, y: 67.8, w: 11.5, h: 5.4 },
        arrowFrom: { x: 21.8, y: 84 },
        arrowTo: { x: 21.8, y: 74 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-compressor-guide-step-3',
    imagePath: '/guide/image-compressor/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-btn',
        badge: 1,
        targetBox: { x: 75, y: 55.9, w: 7.8, h: 4.6 },
        arrowFrom: { x: 78.9, y: 38 },
        arrowTo: { x: 78.9, y: 55 },
        labelAnchor: 'end',
      },
    ],
  },
];
