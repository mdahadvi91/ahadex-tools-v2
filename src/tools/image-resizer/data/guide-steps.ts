/**
 * Measured screenshot asset and callout geometry for the Image Resizer visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'image-resizer-guide-step-1',
    imagePath: '/guide/image-resizer/step-1-upload.webp',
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
    anchorId: 'image-resizer-guide-step-2',
    imagePath: '/guide/image-resizer/step-2-dimensions.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'width-input',
        badge: 1,
        targetBox: { x: 16.1, y: 47.3, w: 33.3, h: 5.4 },
        arrowFrom: { x: 32.7, y: 32 },
        arrowTo: { x: 32.7, y: 46.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'format-select',
        badge: 2,
        targetBox: { x: 16.1, y: 65.9, w: 33.3, h: 5.3 },
        arrowFrom: { x: 64, y: 68.5 },
        arrowTo: { x: 50.2, y: 68.5 },
        labelAnchor: 'start',
      },
      {
        id: 'resize-btn',
        badge: 3,
        targetBox: { x: 16.1, y: 74.6, w: 9.3, h: 5.4 },
        arrowFrom: { x: 20.8, y: 88 },
        arrowTo: { x: 20.8, y: 80.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-resizer-guide-step-3',
    imagePath: '/guide/image-resizer/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-btn',
        badge: 1,
        targetBox: { x: 75, y: 47.8, w: 7.8, h: 4.6 },
        arrowFrom: { x: 78.9, y: 32 },
        arrowTo: { x: 78.9, y: 47 },
        labelAnchor: 'end',
      },
    ],
  },
];
