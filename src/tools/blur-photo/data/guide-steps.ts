/**
 * Measured screenshot asset and callout geometry for the Blur Photo visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'blur-photo-guide-step-1',
    imagePath: '/guide/blur-photo/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-dropzone',
        badge: 1,
        targetBox: { x: 10.8, y: 37.4, w: 78.5, h: 25.1 },
        arrowFrom: { x: 50, y: 22 },
        arrowTo: { x: 50, y: 36.7 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'blur-photo-guide-step-2',
    imagePath: '/guide/blur-photo/step-2-controls.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'blur-strength',
        badge: 1,
        targetBox: { x: 31.2, y: 48.9, w: 27.8, h: 2.3 },
        arrowFrom: { x: 45, y: 33 },
        arrowTo: { x: 45, y: 48 },
        labelAnchor: 'middle',
      },
      {
        id: 'output-format',
        badge: 2,
        targetBox: { x: 60.2, y: 48.9, w: 27.8, h: 4.4 },
        arrowFrom: { x: 74, y: 65 },
        arrowTo: { x: 74, y: 54 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'blur-photo-guide-step-3',
    imagePath: '/guide/blur-photo/step-3-canvas-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'interactive-canvas',
        badge: 1,
        targetBox: { x: 12.2, y: 19, w: 48.2, h: 62 },
        arrowFrom: { x: 74, y: 48 },
        arrowTo: { x: 61.2, y: 48 },
        labelAnchor: 'start',
      },
    ],
  },
];
