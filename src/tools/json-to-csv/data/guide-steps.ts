/**
 * Measured screenshot asset and callout geometry for the JSON to CSV visual guide.
 */

import type { GuideStepAssetSpec } from '../../../components/tools/ToolStepGuide';

export const GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'json-to-csv-guide-step-1',
    imagePath: '/guide/json-to-csv/step-1-input.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'json-input',
        badge: 1,
        targetBox: { x: 16.1, y: 35.3, w: 67.8, h: 29.4 },
        arrowFrom: { x: 50, y: 20 },
        arrowTo: { x: 50, y: 34.4 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'json-to-csv-guide-step-2',
    imagePath: '/guide/json-to-csv/step-2-options.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'delimiter-select',
        badge: 1,
        targetBox: { x: 17.5, y: 47.4, w: 32, h: 5.3 },
        arrowFrom: { x: 33.5, y: 32 },
        arrowTo: { x: 33.5, y: 46.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'array-mode-select',
        badge: 2,
        targetBox: { x: 50.5, y: 47.4, w: 32, h: 5.3 },
        arrowFrom: { x: 66.5, y: 32 },
        arrowTo: { x: 66.5, y: 46.5 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'json-to-csv-guide-step-3',
    imagePath: '/guide/json-to-csv/step-3-preview-download.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'download-csv-btn',
        badge: 1,
        targetBox: { x: 54.8, y: 47.2, w: 13.6, h: 5.4 },
        arrowFrom: { x: 61.6, y: 32 },
        arrowTo: { x: 61.6, y: 46.4 },
        labelAnchor: 'middle',
      },
    ],
  },
];
