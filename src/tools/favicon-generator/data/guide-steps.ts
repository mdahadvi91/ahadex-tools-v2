/**
 * Measured screenshot asset and callout geometry for the Favicon Generator visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'favicon-generator-guide-step-1',
    imagePath: '/guide/favicon-generator/step-1-upload.webp',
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
    anchorId: 'favicon-generator-guide-step-2',
    imagePath: '/guide/favicon-generator/step-2-customize.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'bg-mode-select',
        badge: 1,
        targetBox: { x: 17.5, y: 51.3, w: 31.8, h: 5.3 },
        arrowFrom: { x: 33.4, y: 36 },
        arrowTo: { x: 33.4, y: 50.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'padding-slider',
        badge: 2,
        targetBox: { x: 50.7, y: 52.4, w: 31.8, h: 2.3 },
        arrowFrom: { x: 66.6, y: 36 },
        arrowTo: { x: 66.6, y: 51.4 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'favicon-generator-guide-step-3',
    imagePath: '/guide/favicon-generator/step-3-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'html-snippet',
        badge: 1,
        targetBox: { x: 17.5, y: 39.7, w: 65, h: 20.4 },
        arrowFrom: { x: 50, y: 24 },
        arrowTo: { x: 50, y: 38.8 },
        labelAnchor: 'middle',
      },
    ],
  },
];
