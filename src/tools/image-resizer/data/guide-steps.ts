/**
 * Measured screenshot asset and callout geometry for the 6-step Image Resizer
 * Pro Studio visual guide (captured from live 1280x740 Chromium screenshots
 * resized to 960x560 WebP).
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
        targetBox: { x: 13.8, y: 26.5, w: 72.3, h: 47.1 },
        arrowFrom: { x: 50, y: 13 },
        arrowTo: { x: 50, y: 25.6 },
        labelAnchor: 'middle',
      },
      {
        id: 'try-sample-btn',
        badge: 2,
        targetBox: { x: 49.3, y: 55.0, w: 13.8, h: 5.9 },
        arrowFrom: { x: 75, y: 58 },
        arrowTo: { x: 63.8, y: 58 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'image-resizer-guide-step-2',
    imagePath: '/guide/image-resizer/step-2-fullscreen-batch.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'filmstrip-add',
        badge: 1,
        targetBox: { x: 1.3, y: 79.1, w: 4.5, h: 6.5 },
        arrowFrom: { x: 10, y: 69 },
        arrowTo: { x: 3.6, y: 78.2 },
        labelAnchor: 'start',
      },
      {
        id: 'queue-badge',
        badge: 2,
        targetBox: { x: 87.8, y: 8.6, w: 11.2, h: 4.9 },
        arrowFrom: { x: 74, y: 11 },
        arrowTo: { x: 87.0, y: 11 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-resizer-guide-step-3',
    imagePath: '/guide/image-resizer/step-3-dimensions-presets.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'width-input',
        badge: 1,
        targetBox: { x: 10.2, y: 94.1, w: 6.8, h: 4.6 },
        arrowFrom: { x: 13.6, y: 78 },
        arrowTo: { x: 13.6, y: 93.2 },
        labelAnchor: 'middle',
      },
      {
        id: 'aspect-lock',
        badge: 2,
        targetBox: { x: 18.2, y: 94.1, w: 7.1, h: 4.6 },
        arrowFrom: { x: 32, y: 78 },
        arrowTo: { x: 22.4, y: 93.2 },
        labelAnchor: 'middle',
      },
      {
        id: 'zip-btn',
        badge: 3,
        targetBox: { x: 85.6, y: 1.1, w: 9.8, h: 4.6 },
        arrowFrom: { x: 78, y: 18 },
        arrowTo: { x: 89.2, y: 6.6 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'image-resizer-guide-step-4',
    imagePath: '/guide/image-resizer/step-4-compare-split.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'compare-toggle',
        badge: 1,
        targetBox: { x: 73.5, y: 1.1, w: 8.2, h: 4.6 },
        arrowFrom: { x: 64, y: 16 },
        arrowTo: { x: 75.5, y: 6.5 },
        labelAnchor: 'end',
      },
      {
        id: 'compare-slider',
        badge: 2,
        targetBox: { x: 18.4, y: 11.6, w: 63.3, h: 61.8 },
        arrowFrom: { x: 50, y: 25 },
        arrowTo: { x: 50, y: 39 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 5,
    anchorId: 'image-resizer-guide-step-5',
    imagePath: '/guide/image-resizer/step-5-queue-panel.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'queue-panel',
        badge: 1,
        targetBox: { x: 74.2, y: 8.6, w: 24.8, h: 45.1 },
        arrowFrom: { x: 62, y: 31 },
        arrowTo: { x: 73.4, y: 31 },
        labelAnchor: 'end',
      },
      {
        id: 'minimize-btn',
        badge: 2,
        targetBox: { x: 95.7, y: 10.1, w: 2.5, h: 4.3 },
        arrowFrom: { x: 84, y: 2 },
        arrowTo: { x: 96.2, y: 9.2 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 6,
    anchorId: 'image-resizer-guide-step-6',
    imagePath: '/guide/image-resizer/step-6-custom-override.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'customize-this',
        badge: 1,
        targetBox: { x: 75.1, y: 41.4, w: 23.1, h: 4.6 },
        arrowFrom: { x: 62, y: 43.7 },
        arrowTo: { x: 74.2, y: 43.7 },
        labelAnchor: 'end',
      },
      {
        id: 'preset-yt',
        badge: 2,
        targetBox: { x: 26.8, y: 94.6, w: 7.3, h: 4.1 },
        arrowFrom: { x: 30.5, y: 78 },
        arrowTo: { x: 30.5, y: 93.7 },
        labelAnchor: 'middle',
      },
      {
        id: 'scope-this',
        badge: 3,
        targetBox: { x: 83.5, y: 89.1, w: 6.3, h: 4.1 },
        arrowFrom: { x: 86.6, y: 75 },
        arrowTo: { x: 86.6, y: 88.2 },
        labelAnchor: 'end',
      },
    ],
  },
];
