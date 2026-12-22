/**
 * Measured screenshot asset and callout geometry for the QR Code Generator visual guide.
 * Real 960x560 WebP captures are generated from the built production 4-step wizard.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'qr-code-generator-guide-step-1',
    imagePath: '/guide/qr-code-generator/step-1-photo.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'photo-dropzone',
        badge: 1,
        targetBox: { x: 23, y: 30, w: 53, h: 38 },
        arrowFrom: { x: 50, y: 18 },
        arrowTo: { x: 50, y: 29 },
        labelAnchor: 'middle',
      },
      {
        id: 'step1-next',
        badge: 2,
        targetBox: { x: 57, y: 81, w: 19, h: 7 },
        arrowFrom: { x: 66, y: 94 },
        arrowTo: { x: 66, y: 89 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'qr-code-generator-guide-step-2',
    imagePath: '/guide/qr-code-generator/step-2-payload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'payload-grid',
        badge: 1,
        targetBox: { x: 9, y: 25, w: 41, h: 30 },
        arrowFrom: { x: 29, y: 14 },
        arrowTo: { x: 29, y: 24 },
        labelAnchor: 'middle',
      },
      {
        id: 'live-preview',
        badge: 2,
        targetBox: { x: 54, y: 12, w: 38, h: 65 },
        arrowFrom: { x: 73, y: 6 },
        arrowTo: { x: 73, y: 11 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'qr-code-generator-guide-step-3',
    imagePath: '/guide/qr-code-generator/step-3-style.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'style-controls',
        badge: 1,
        targetBox: { x: 9, y: 25, w: 41, h: 20 },
        arrowFrom: { x: 29, y: 14 },
        arrowTo: { x: 29, y: 24 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'qr-code-generator-guide-step-4',
    imagePath: '/guide/qr-code-generator/step-4-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-buttons',
        badge: 1,
        targetBox: { x: 51, y: 47, w: 35, h: 15 },
        arrowFrom: { x: 68, y: 34 },
        arrowTo: { x: 68, y: 46 },
        labelAnchor: 'middle',
      },
    ],
  },
];
