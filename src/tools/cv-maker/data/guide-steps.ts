/**
 * Pure geometry and asset definitions for the 8-step visual CV Maker guide.
 * Every WebP file lives in `src/tools/cv-maker/assets/guide/` and is synced
 * to `public/guide/cv-maker/` during build so static HTML, SSR, and Schema.org
 * reference identical lazy-loaded assets with explicit 960x560 dimensions (0 CLS).
 */

export interface GuideBox {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

export interface GuidePoint {
  readonly x: number;
  readonly y: number;
}

export interface GuideCalloutSpec {
  readonly id: string;
  readonly badge: number;
  readonly targetBox: GuideBox;
  readonly arrowFrom: GuidePoint;
  readonly arrowTo: GuidePoint;
  readonly labelAnchor: 'start' | 'middle' | 'end';
}

export interface CvGuideStepAssetSpec {
  readonly stepNumber: number;
  readonly anchorId: string;
  readonly imagePath: string;
  readonly width: 960;
  readonly height: 560;
  readonly callouts: readonly GuideCalloutSpec[];
}

export const CV_GUIDE_STEP_ASSETS: readonly CvGuideStepAssetSpec[] = [
  {
    stepNumber: 1,
    anchorId: 'cv-guide-step-1',
    imagePath: '/guide/cv-maker/step-1-gallery.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'sidebar-template',
        badge: 1,
        targetBox: { x: 4.4, y: 26.5, w: 17.2, h: 47.0 },
        arrowFrom: { x: 35, y: 31 },
        arrowTo: { x: 22.0, y: 38 },
        labelAnchor: 'start',
      },
      {
        id: 'timeline-template',
        badge: 2,
        targetBox: { x: 78.4, y: 26.5, w: 17.2, h: 47.0 },
        arrowFrom: { x: 64, y: 50 },
        arrowTo: { x: 78.0, y: 50 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 2,
    anchorId: 'cv-guide-step-2',
    imagePath: '/guide/cv-maker/step-2-preview.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'back-gallery',
        badge: 1,
        targetBox: { x: 20.9, y: 89.1, w: 17.3, h: 6.9 },
        arrowFrom: { x: 29.5, y: 72 },
        arrowTo: { x: 29.5, y: 88.5 },
        labelAnchor: 'middle',
      },
      {
        id: 'use-template',
        badge: 2,
        targetBox: { x: 64.7, y: 89.1, w: 14.4, h: 6.9 },
        arrowFrom: { x: 71.8, y: 72 },
        arrowTo: { x: 71.8, y: 88.5 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 3,
    anchorId: 'cv-guide-step-3',
    imagePath: '/guide/cv-maker/step-3-setup.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'choose-profession',
        badge: 1,
        targetBox: { x: 56.8, y: 42.8, w: 39.1, h: 6.9 },
        arrowFrom: { x: 44, y: 31 },
        arrowTo: { x: 56.3, y: 45.8 },
        labelAnchor: 'end',
      },
      {
        id: 'choose-language',
        badge: 2,
        targetBox: { x: 56.8, y: 55.0, w: 39.1, h: 6.9 },
        arrowFrom: { x: 44, y: 58 },
        arrowTo: { x: 56.3, y: 58.3 },
        labelAnchor: 'end',
      },
      {
        id: 'next-to-photo',
        badge: 3,
        targetBox: { x: 89.3, y: 71.5, w: 6.7, h: 6.9 },
        arrowFrom: { x: 75, y: 83 },
        arrowTo: { x: 88.9, y: 75.5 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 4,
    anchorId: 'cv-guide-step-4',
    imagePath: '/guide/cv-maker/step-4-photo.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'select-photo',
        badge: 1,
        targetBox: { x: 58.3, y: 44.5, w: 35.9, h: 7.0 },
        arrowFrom: { x: 47, y: 35 },
        arrowTo: { x: 57.9, y: 47.6 },
        labelAnchor: 'end',
      },
      {
        id: 'move-anywhere',
        badge: 2,
        targetBox: { x: 76.7, y: 69.2, w: 17.5, h: 5.7 },
        arrowFrom: { x: 52, y: 72 },
        arrowTo: { x: 76.2, y: 72 },
        labelAnchor: 'end',
      },
      {
        id: 'live-portrait',
        badge: 3,
        targetBox: { x: 40.3, y: 30.2, w: 5.9, h: 9.6 },
        arrowFrom: { x: 24, y: 41 },
        arrowTo: { x: 39.8, y: 35.5 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 5,
    anchorId: 'cv-guide-step-5',
    imagePath: '/guide/cv-maker/step-5-personal.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'edit-name-contact',
        badge: 1,
        targetBox: { x: 56.8, y: 40.9, w: 18.9, h: 6.3 },
        arrowFrom: { x: 66, y: 24 },
        arrowTo: { x: 66, y: 40.4 },
        labelAnchor: 'middle',
      },
      {
        id: 'live-sync-sheet',
        badge: 2,
        targetBox: { x: 6.5, y: 28.0, w: 41.5, h: 15.0 },
        arrowFrom: { x: 27, y: 56 },
        arrowTo: { x: 27, y: 43.5 },
        labelAnchor: 'middle',
      },
    ],
  },
  {
    stepNumber: 6,
    anchorId: 'cv-guide-step-6',
    imagePath: '/guide/cv-maker/step-6-experience.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'add-experience',
        badge: 1,
        targetBox: { x: 56.8, y: 19.8, w: 13.8, h: 6.3 },
        arrowFrom: { x: 44, y: 12 },
        arrowTo: { x: 56.3, y: 22.8 },
        labelAnchor: 'end',
      },
      {
        id: 'add-bullet',
        badge: 2,
        targetBox: { x: 86.8, y: 62.2, w: 7.3, h: 6.3 },
        arrowFrom: { x: 70, y: 52 },
        arrowTo: { x: 86.4, y: 65.0 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 7,
    anchorId: 'cv-guide-step-7',
    imagePath: '/guide/cv-maker/step-7-hobbies-export-cta.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'add-hobby',
        badge: 1,
        targetBox: { x: 58.6, y: 30.8, w: 28.2, h: 6.3 },
        arrowFrom: { x: 65, y: 15 },
        arrowTo: { x: 69, y: 30.2 },
        labelAnchor: 'middle',
      },
      {
        id: 'export-cv-cta',
        badge: 2,
        targetBox: { x: 83.3, y: 82.0, w: 12.7, h: 6.9 },
        arrowFrom: { x: 63, y: 85.4 },
        arrowTo: { x: 82.8, y: 85.4 },
        labelAnchor: 'end',
      },
    ],
  },
  {
    stepNumber: 8,
    anchorId: 'cv-guide-step-8',
    imagePath: '/guide/cv-maker/step-8-export.webp',
    width: 960,
    height: 560,
    callouts: [
      {
        id: 'choose-page-format',
        badge: 1,
        targetBox: { x: 56.8, y: 33.2, w: 39.1, h: 7.8 },
        arrowFrom: { x: 44, y: 22 },
        arrowTo: { x: 56.3, y: 36.8 },
        labelAnchor: 'end',
      },
      {
        id: 'set-pdf-filename',
        badge: 2,
        targetBox: { x: 56.8, y: 46.1, w: 39.1, h: 6.3 },
        arrowFrom: { x: 44, y: 49.2 },
        arrowTo: { x: 56.3, y: 49.2 },
        labelAnchor: 'end',
      },
      {
        id: 'download-or-print',
        badge: 3,
        targetBox: { x: 56.8, y: 55.3, w: 39.1, h: 15.6 },
        arrowFrom: { x: 44, y: 68 },
        arrowTo: { x: 56.3, y: 62.5 },
        labelAnchor: 'end',
      },
    ],
  },
];

export const GUIDE_STEP_ASSETS = CV_GUIDE_STEP_ASSETS;
