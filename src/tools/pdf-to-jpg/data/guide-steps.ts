/**
 * Measured screenshot asset and callout geometry for the PDF to JPG visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'pdf-to-jpg-guide-step-1',
    imagePath: '/guide/pdf-to-jpg/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-dropzone',
        badge: 1,
        targetBox: { x: 11.4, y: 37.5, w: 77.2, h: 25.1 },
        arrowFrom: { x: 50, y: 22 },
        arrowTo: { x: 50, y: 36.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'pdf-to-jpg-guide-step-2',
    imagePath: '/guide/pdf-to-jpg/step-2-configure.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'format-select',
        badge: 1,
        targetBox: { x: 12.8, y: 47.2, w: 23.9, h: 5.7 },
        arrowFrom: { x: 24.7, y: 32 },
        arrowTo: { x: 24.7, y: 46.4 },
        labelAnchor: 'middle',
      },
      {
        id: 'dpi-select',
        badge: 2,
        targetBox: { x: 38.1, y: 47.2, w: 23.9, h: 5.7 },
        arrowFrom: { x: 50, y: 32 },
        arrowTo: { x: 50, y: 46.4 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'pdf-to-jpg-guide-step-3',
    imagePath: '/guide/pdf-to-jpg/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-zip-btn',
        badge: 1,
        targetBox: { x: 74.4, y: 28.3, w: 14.2, h: 5.1 },
        arrowFrom: { x: 81.5, y: 16 },
        arrowTo: { x: 81.5, y: 27.5 },
        labelAnchor: 'end',
      },
      {
        id: 'rendered-results',
        badge: 2,
        targetBox: { x: 11.4, y: 24.8, w: 77.2, h: 50.4 },
        arrowFrom: { x: 42, y: 86 },
        arrowTo: { x: 42, y: 76 },
        labelAnchor: 'middle',
      },
    ],
  },
];
