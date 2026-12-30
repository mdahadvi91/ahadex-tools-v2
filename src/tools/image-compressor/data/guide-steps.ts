/**
 * Measured screenshot assets and callout geometry for the 6-step
 * Batch Image Compressor Pro Studio visual guide (real Chromium WebP captures).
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
        targetBox: { x: 14.5, y: 41.5, w: 71.0, h: 33.8 },
        arrowFrom: { x: 50, y: 31.5 },
        arrowTo: { x: 50, y: 41.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'sample-batch-btn',
        badge: 2,
        targetBox: { x: 69.5, y: 79.4, w: 14.5, h: 5.8 },
        arrowFrom: { x: 76.5, y: 69.5 },
        arrowTo: { x: 76.5, y: 78.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'image-compressor-guide-step-2',
    imagePath: '/guide/image-compressor/step-2-fullscreen-batch.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'fullscreen-close',
        badge: 1,
        targetBox: { x: 1.0, y: 1.4, w: 3.1, h: 5.2 },
        arrowFrom: { x: 14.5, y: 13.0 },
        arrowTo: { x: 3.6, y: 7.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'add-filmstrip',
        badge: 2,
        targetBox: { x: 0.9, y: 78.8, w: 4.5, h: 6.8 },
        arrowFrom: { x: 13.5, y: 69.5 },
        arrowTo: { x: 4.5, y: 78.3 },
        labelAnchor: 'middle',
      },
      {
        id: 'queue-badge',
        badge: 3,
        targetBox: { x: 87.2, y: 9.0, w: 11.8, h: 5.0 },
        arrowFrom: { x: 74.5, y: 11.5 },
        arrowTo: { x: 86.6, y: 11.5 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'image-compressor-guide-step-3',
    imagePath: '/guide/image-compressor/step-3-settings-savings.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'format-presets',
        badge: 1,
        targetBox: { x: 5.2, y: 88.0, w: 29.8, h: 4.8 },
        arrowFrom: { x: 20.0, y: 76.5 },
        arrowTo: { x: 20.0, y: 87.4 },
        labelAnchor: 'middle',
      },
      {
        id: 'quality-slider',
        badge: 2,
        targetBox: { x: 8.6, y: 94.4, w: 62.0, h: 3.8 },
        arrowFrom: { x: 45.0, y: 83.0 },
        arrowTo: { x: 45.0, y: 93.8 },
        labelAnchor: 'middle',
      },
      {
        id: 'zip-download',
        badge: 3,
        targetBox: { x: 88.4, y: 1.4, w: 10.6, h: 5.2 },
        arrowFrom: { x: 79.0, y: 14.0 },
        arrowTo: { x: 91.5, y: 7.2 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'image-compressor-guide-step-4',
    imagePath: '/guide/image-compressor/step-4-compare-split.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'compare-toggle',
        badge: 1,
        targetBox: { x: 76.2, y: 1.4, w: 8.4, h: 5.2 },
        arrowFrom: { x: 66.5, y: 12.5 },
        arrowTo: { x: 78.5, y: 7.2 },
        labelAnchor: 'end',
      },
      {
        id: 'compare-handle',
        badge: 2,
        targetBox: { x: 47.8, y: 39.5, w: 4.4, h: 8.2 },
        arrowFrom: { x: 38.0, y: 43.5 },
        arrowTo: { x: 47.2, y: 43.5 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 5,
    anchorId: 'image-compressor-guide-step-5',
    imagePath: '/guide/image-compressor/step-5-queue-panel.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'queue-panel',
        badge: 1,
        targetBox: { x: 74.6, y: 8.8, w: 24.4, h: 41.2 },
        arrowFrom: { x: 64.0, y: 29.0 },
        arrowTo: { x: 74.0, y: 29.0 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 6,
    anchorId: 'image-compressor-guide-step-6',
    imagePath: '/guide/image-compressor/step-6-custom-override.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'per-photo-tab',
        badge: 1,
        targetBox: { x: 74.6, y: 8.8, w: 24.4, h: 39.0 },
        arrowFrom: { x: 64.0, y: 28.0 },
        arrowTo: { x: 74.0, y: 28.0 },
        labelAnchor: 'end',
      },
      {
        id: 'scope-toggle',
        badge: 2,
        targetBox: { x: 82.8, y: 94.0, w: 12.2, h: 4.8 },
        arrowFrom: { x: 72.5, y: 85.0 },
        arrowTo: { x: 86.0, y: 93.4 },
        labelAnchor: 'end',
      },
    ],
  },
];
