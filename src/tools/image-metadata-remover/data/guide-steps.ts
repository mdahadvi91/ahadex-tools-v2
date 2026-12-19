/**
 * Measured screenshot asset and callout geometry for the Image Metadata Remover visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'image-metadata-remover-guide-step-1',
    imagePath: '/guide/image-metadata-remover/step-1-upload.webp',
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
    anchorId: 'image-metadata-remover-guide-step-2',
    imagePath: '/guide/image-metadata-remover/step-2-options.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'preserve-icc',
        badge: 1,
        targetBox: { x: 17.5, y: 47.4, w: 32, h: 10.6 },
        arrowFrom: { x: 33.5, y: 36 },
        arrowTo: { x: 33.5, y: 46.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'bake-orientation',
        badge: 2,
        targetBox: { x: 50.5, y: 47.4, w: 32, h: 10.6 },
        arrowFrom: { x: 66.5, y: 36 },
        arrowTo: { x: 66.5, y: 46.6 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-metadata-remover-guide-step-3',
    imagePath: '/guide/image-metadata-remover/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-all-btn',
        badge: 1,
        targetBox: { x: 44.2, y: 64.3, w: 12.2, h: 5.4 },
        arrowFrom: { x: 50.3, y: 52 },
        arrowTo: { x: 50.3, y: 63.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'download-clean-btn',
        badge: 2,
        targetBox: { x: 71.4, y: 82.2, w: 11.4, h: 4.6 },
        arrowFrom: { x: 77.1, y: 70 },
        arrowTo: { x: 77.1, y: 81.4 },
        labelAnchor: 'end',
      },
    ],
  },
];
