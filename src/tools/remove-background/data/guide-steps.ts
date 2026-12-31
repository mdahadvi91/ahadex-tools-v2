/**
 * Measured screenshot asset and callout geometry for the Remove Background
 * 6-step Cutout Studio visual guide (captured from live Chromium at 1280x740
 * and exported as 960x560 WebP assets).
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'remove-background-guide-step-1',
    imagePath: '/guide/remove-background/step-1-upload.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'upload-btn',
        badge: 1,
        targetBox: { x: 36.2, y: 81.1, w: 12.7, h: 5.4 },
        arrowFrom: { x: 26.5, y: 69.5 },
        arrowTo: { x: 37.5, y: 80.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'sample-btn',
        badge: 2,
        targetBox: { x: 49.8, y: 81.0, w: 14.0, h: 5.7 },
        arrowFrom: { x: 69.5, y: 69.5 },
        arrowTo: { x: 58.0, y: 80.5 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'remove-background-guide-step-2',
    imagePath: '/guide/remove-background/step-2-fullscreen-cutout.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'cutout-canvas',
        badge: 1,
        targetBox: { x: 20.1, y: 13.0, w: 59.8, h: 68.9 },
        arrowFrom: { x: 11.5, y: 46.0 },
        arrowTo: { x: 20.5, y: 46.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'history-badge',
        badge: 2,
        targetBox: { x: 90.9, y: 9.0, w: 8.2, h: 4.1 },
        arrowFrom: { x: 85.0, y: 21.5 },
        arrowTo: { x: 93.0, y: 13.8 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'remove-background-guide-step-3',
    imagePath: '/guide/remove-background/step-3-brush-refine.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'erase-brush',
        badge: 1,
        targetBox: { x: 5.0, y: 88.8, w: 4.3, h: 4.1 },
        arrowFrom: { x: 9.0, y: 76.0 },
        arrowTo: { x: 7.2, y: 88.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'restore-brush',
        badge: 2,
        targetBox: { x: 9.6, y: 88.8, w: 5.2, h: 4.1 },
        arrowFrom: { x: 21.0, y: 76.0 },
        arrowTo: { x: 12.8, y: 88.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'undo-btn',
        badge: 3,
        targetBox: { x: 54.8, y: 1.6, w: 5.2, h: 4.1 },
        arrowFrom: { x: 46.0, y: 14.5 },
        arrowTo: { x: 56.5, y: 6.2 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'remove-background-guide-step-4',
    imagePath: '/guide/remove-background/step-4-compare-split.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'compare-toggle',
        badge: 1,
        targetBox: { x: 66.3, y: 1.6, w: 7.4, h: 4.1 },
        arrowFrom: { x: 60.0, y: 13.0 },
        arrowTo: { x: 68.5, y: 6.2 },
        labelAnchor: 'middle',
      },
      {
        id: 'compare-stage',
        badge: 2,
        targetBox: { x: 23.3, y: 13.9, w: 53.3, h: 61.5 },
        arrowFrom: { x: 12.5, y: 45.0 },
        arrowTo: { x: 22.8, y: 45.0 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 5,
    anchorId: 'remove-background-guide-step-5',
    imagePath: '/guide/remove-background/step-5-backdrop-panel.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'backdrop-swatch',
        badge: 1,
        targetBox: { x: 92.5, y: 19.8, w: 5.5, h: 6.9 },
        arrowFrom: { x: 64.0, y: 23.5 },
        arrowTo: { x: 72.8, y: 23.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'include-backdrop',
        badge: 2,
        targetBox: { x: 74.5, y: 42.2, w: 1.1, h: 1.9 },
        arrowFrom: { x: 62.0, y: 44.5 },
        arrowTo: { x: 73.8, y: 43.2 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 6,
    anchorId: 'remove-background-guide-step-6',
    imagePath: '/guide/remove-background/step-6-history-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'history-panel',
        badge: 1,
        targetBox: { x: 73.4, y: 9.0, w: 25.6, h: 25.4 },
        arrowFrom: { x: 62.0, y: 22.0 },
        arrowTo: { x: 72.8, y: 22.0 },
        labelAnchor: 'middle',
      },
      {
        id: 'download-btn',
        badge: 2,
        targetBox: { x: 84.6, y: 1.7, w: 11.0, h: 3.8 },
        arrowFrom: { x: 74.0, y: 6.0 },
        arrowTo: { x: 84.0, y: 4.0 },
        labelAnchor: 'middle',
      },
    ],
  },
];
