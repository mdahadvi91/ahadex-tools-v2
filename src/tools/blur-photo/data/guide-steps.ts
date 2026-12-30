/**
 * Measured screenshot assets and callout geometry for the Photoshop-style
 * Fullscreen Blur Photo Studio visual guide (6 real Chromium WebP captures).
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
        targetBox: { x: 23.6, y: 44.3, w: 52.8, h: 30.2 },
        arrowFrom: { x: 50, y: 34.5 },
        arrowTo: { x: 50, y: 43.8 },
        labelAnchor: 'middle',
      },
      {
        id: 'sample-demo',
        badge: 2,
        targetBox: { x: 64.2, y: 78.2, w: 10.7, h: 5.5 },
        arrowFrom: { x: 76.5, y: 70.5 },
        arrowTo: { x: 70.5, y: 77.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'blur-photo-guide-step-2',
    imagePath: '/guide/blur-photo/step-2-fullscreen-toolbar.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'fullscreen-close',
        badge: 1,
        targetBox: { x: 1.2, y: 1.4, w: 3.1, h: 5.4 },
        arrowFrom: { x: 14.5, y: 12.5 },
        arrowTo: { x: 3.8, y: 7.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'floating-badge',
        badge: 2,
        targetBox: { x: 86.2, y: 9.0, w: 12.6, h: 5.2 },
        arrowFrom: { x: 74.5, y: 11.6 },
        arrowTo: { x: 85.6, y: 11.6 },
        labelAnchor: 'end',
      },
      {
        id: 'zoom-pinch',
        badge: 3,
        targetBox: { x: 0.9, y: 80.2, w: 9.2, h: 4.9 },
        arrowFrom: { x: 14.2, y: 72.5 },
        arrowTo: { x: 7.2, y: 79.8 },
        labelAnchor: 'start',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'blur-photo-guide-step-3',
    imagePath: '/guide/blur-photo/step-3-box-resize-blur.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'plate-resize-handles',
        badge: 1,
        targetBox: { x: 26.2, y: 60.5, w: 20.0, h: 11.2 },
        arrowFrom: { x: 34.0, y: 47.5 },
        arrowTo: { x: 35.5, y: 59.8 },
        labelAnchor: 'middle',
      },
      {
        id: 'blur-presets',
        badge: 2,
        targetBox: { x: 49.0, y: 88.0, w: 24.8, h: 4.6 },
        arrowFrom: { x: 61.4, y: 78.0 },
        arrowTo: { x: 61.4, y: 87.4 },
        labelAnchor: 'middle',
      },
      {
        id: 'blur-slider',
        badge: 3,
        targetBox: { x: 74.0, y: 88.2, w: 16.5, h: 4.2 },
        arrowFrom: { x: 82.2, y: 78.0 },
        arrowTo: { x: 82.2, y: 87.6 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'blur-photo-guide-step-4',
    imagePath: '/guide/blur-photo/step-4-brush-history.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'brush-tool',
        badge: 1,
        targetBox: { x: 15.1, y: 93.4, w: 4.8, h: 5.3 },
        arrowFrom: { x: 17.5, y: 80.5 },
        arrowTo: { x: 17.5, y: 92.8 },
        labelAnchor: 'middle',
      },
      {
        id: 'floating-history',
        badge: 2,
        targetBox: { x: 76.2, y: 8.6, w: 22.8, h: 31.2 },
        arrowFrom: { x: 65.5, y: 24.0 },
        arrowTo: { x: 75.6, y: 24.0 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 5,
    anchorId: 'blur-photo-guide-step-5',
    imagePath: '/guide/blur-photo/step-5-layers-panel.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'add-layer-dock',
        badge: 1,
        targetBox: { x: 78.6, y: 93.4, w: 5.6, h: 5.3 },
        arrowFrom: { x: 71.0, y: 81.0 },
        arrowTo: { x: 80.6, y: 92.8 },
        labelAnchor: 'end',
      },
      {
        id: 'layers-panel',
        badge: 2,
        targetBox: { x: 76.2, y: 8.6, w: 22.8, h: 36.2 },
        arrowFrom: { x: 65.5, y: 26.5 },
        arrowTo: { x: 75.6, y: 26.5 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 6,
    anchorId: 'blur-photo-guide-step-6',
    imagePath: '/guide/blur-photo/step-6-compare-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'compare-handle',
        badge: 1,
        targetBox: { x: 48.0, y: 40.5, w: 4.0, h: 9.0 },
        arrowFrom: { x: 39.5, y: 45.0 },
        arrowTo: { x: 47.4, y: 45.0 },
        labelAnchor: 'end',
      },
      {
        id: 'export-button',
        badge: 2,
        targetBox: { x: 93.2, y: 1.4, w: 5.6, h: 5.4 },
        arrowFrom: { x: 85.0, y: 14.2 },
        arrowTo: { x: 94.8, y: 7.4 },
        labelAnchor: 'end',
      },
    ],
  },
];
