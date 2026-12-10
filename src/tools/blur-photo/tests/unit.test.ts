/**
 * Unit tests for pure pixel redaction math (multi-pass blur, pixelate mosaic,
 * solid black/color redaction), region geometry/hit-testing, BlazeFace + Face Mesh
 * math, geodesic click segmentation, and filename helpers.
 */

import { describe, expect, it } from 'vitest';
import {
  applyBlurToPixels,
  applyPixelateToPixels,
  applyRedactionsToPixels,
  applySolidRedactToPixels,
  BLAZEFACE_INPUT_SIZE,
  computeFaceMeshRoi,
  decodeBlazeFaceDetections,
  extractFaceOvalFromMesh,
  FACEMESH_FACE_OVAL_INDICES,
  FACEMESH_INPUT_SIZE,
  findTopRegionAtPoint,
  generateBlazeFaceAnchors,
  getRegionMaskAlpha,
  isPointInPolygon,
  isPointInsideRegion,
  moveRegionByDelta,
  normalizeBoxBounds,
  polygonBoundingBox,
  preprocessBlazeFaceInput,
  scalePolygonFromCentroid,
  segmentRegionAtClick,
} from '../engine';
import { buildRedactedFileName, formatFileBytes, type RedactionRegion } from '../types';

function makeCheckerboardRgba(width: number, height: number): Uint8ClampedArray {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const bright = ((x >> 2) + (y >> 2)) % 2 === 0;
      buf[idx] = bright ? 240 : 20;
      buf[idx + 1] = bright ? 40 : 200;
      buf[idx + 2] = bright ? 40 : 220;
      buf[idx + 3] = 255;
    }
  }
  return buf;
}

describe('blur-photo pure redaction engine and geometry', () => {
  it('rewrites RGBA pixels inside solid redact mask without touching surrounding pixels', () => {
    const w = 40;
    const h = 40;
    const pixels = makeCheckerboardRgba(w, h);
    const beforeCorner = Array.from(pixels.subarray(0, 4));

    const region: RedactionRegion = {
      id: 'r1',
      label: 'Solid Box',
      shape: 'rect',
      effect: 'solid',
      strength: 100,
      solidColor: '#0f172a',
      x: 10,
      y: 10,
      width: 12,
      height: 12,
    };

    applySolidRedactToPixels(pixels, w, h, region);

    // Corner at (0,0) must remain completely unchanged
    expect(Array.from(pixels.subarray(0, 4))).toEqual(beforeCorner);

    // Center pixel at (15,15) must be solid #0f172a = (15, 23, 42, 255)
    const centerIdx = (15 * w + 15) * 4;
    expect(Array.from(pixels.subarray(centerIdx, centerIdx + 4))).toEqual([15, 23, 42, 255]);
  });

  it('computes deterministic mosaic pixelation within oval masks and leaves outside pixels sharp', () => {
    const w = 60;
    const h = 60;
    const pixels = makeCheckerboardRgba(w, h);
    const beforeOutside = Array.from(pixels.subarray(0, 4));

    const ellipseRegion: RedactionRegion = {
      id: 'e1',
      label: 'Face Oval',
      shape: 'ellipse',
      effect: 'pixelate',
      strength: 40,
      solidColor: '#0f172a',
      x: 12,
      y: 12,
      width: 36,
      height: 36,
    };

    applyPixelateToPixels(pixels, w, h, ellipseRegion);
    expect(Array.from(pixels.subarray(0, 4))).toEqual(beforeOutside);

    const idxA = (28 * w + 28) * 4;
    const idxB = (29 * w + 29) * 4;
    expect(Array.from(pixels.subarray(idxA, idxA + 4))).toEqual(
      Array.from(pixels.subarray(idxB, idxB + 4)),
    );
    expect(pixels[idxA]).toBeGreaterThan(30);
    expect(pixels[idxA]).toBeLessThan(230);
  });

  it('applies multi-pass blur across brush paths and respects mask hit-testing and nudging', () => {
    const w = 64;
    const h = 64;
    const pixels = makeCheckerboardRgba(w, h);

    const brushRegion: RedactionRegion = {
      id: 'b1',
      label: 'Brush',
      shape: 'brush',
      effect: 'blur',
      strength: 75,
      solidColor: '#0f172a',
      x: 16,
      y: 16,
      width: 32,
      height: 16,
      brushRadius: 10,
      points: [
        { x: 20, y: 24 },
        { x: 44, y: 24 },
      ],
    };

    applyBlurToPixels(pixels, w, h, brushRegion);

    const strokeIdx = (24 * w + 32) * 4;
    expect(pixels[strokeIdx]).toBeGreaterThan(40);
    expect(pixels[strokeIdx]).toBeLessThan(220);

    expect(isPointInsideRegion(32, 24, brushRegion)).toBe(true);
    expect(isPointInsideRegion(2, 2, brushRegion)).toBe(false);
    expect(findTopRegionAtPoint(32, 24, [brushRegion])?.id).toBe('b1');

    const nudged = moveRegionByDelta(brushRegion, 5, -4, w, h);
    expect(nudged.points?.[0].x).toBe(25);
    expect(nudged.points?.[0].y).toBe(20);
  });

  it('applies polygon face-contour and bitmap object masks without touching exterior background', () => {
    const w = 80;
    const h = 80;
    const pixels = makeCheckerboardRgba(w, h);
    const outsideBefore = Array.from(pixels.subarray(0, 4));

    const diamondPts = [
      { x: 40, y: 15 },
      { x: 60, y: 40 },
      { x: 40, y: 65 },
      { x: 20, y: 40 },
    ];
    expect(isPointInPolygon(40, 40, diamondPts)).toBe(true);
    expect(isPointInPolygon(10, 10, diamondPts)).toBe(false);
    expect(polygonBoundingBox(diamondPts, w, h)).toEqual({ x: 20, y: 15, width: 40, height: 50 });

    const shrunk = scalePolygonFromCentroid(diamondPts, 0.5, w, h);
    expect(shrunk[0].y).toBeGreaterThan(15);

    const polyRegion: RedactionRegion = {
      id: 'poly1',
      label: 'Face Contour',
      shape: 'polygon',
      effect: 'solid',
      strength: 100,
      solidColor: '#0f172a',
      x: 20,
      y: 15,
      width: 40,
      height: 50,
      points: diamondPts,
    };

    expect(getRegionMaskAlpha(40, 40, polyRegion)).toBe(1);
    expect(getRegionMaskAlpha(21, 16, polyRegion)).toBe(0);

    applySolidRedactToPixels(pixels, w, h, polyRegion);
    expect(Array.from(pixels.subarray(0, 4))).toEqual(outsideBefore);
    // (21,16) is inside bbox but outside diamond polygon — hair/corner must stay untouched!
    const cornerInBoxIdx = (16 * w + 21) * 4;
    expect(Array.from(pixels.subarray(cornerInBoxIdx, cornerInBoxIdx + 4))).not.toEqual([
      15, 23, 42, 255,
    ]);
    const centerIdx = (40 * w + 40) * 4;
    expect(Array.from(pixels.subarray(centerIdx, centerIdx + 4))).toEqual([15, 23, 42, 255]);
  });

  it('normalizes reversed drag coordinates, composes multiple masks, and formats clean filenames', () => {
    const norm = normalizeBoxBounds(80, 70, 20, 10, 100, 100);
    expect(norm).toEqual({ x: 20, y: 10, width: 60, height: 60 });

    const pixels = makeCheckerboardRgba(100, 100);
    applyRedactionsToPixels(pixels, 100, 100, [
      {
        id: 'm1',
        label: 'Solid',
        shape: 'rect',
        effect: 'solid',
        strength: 50,
        solidColor: '#000000',
        ...norm,
      },
    ]);
    const idx = (30 * 100 + 30) * 4;
    expect(Array.from(pixels.subarray(idx, idx + 4))).toEqual([0, 0, 0, 255]);

    expect(buildRedactedFileName('../private/id-card.jpeg', 'image/png')).toBe(
      'id-card-redacted.png',
    );
    expect(buildRedactedFileName('plate.webp', 'image/jpeg')).toBe('plate-redacted.jpg');
    expect(formatFileBytes(2048)).toBe('2.0 KB');
  });
});

describe('blur-photo smart vision ONNX pre/post-processing and click segmentation', () => {
  it('generates exact 896 BlazeFace anchors and 36 unique Face Mesh oval indices', () => {
    const anchors = generateBlazeFaceAnchors();
    expect(anchors.length).toBe(896 * 2);
    for (let i = 0; i < anchors.length; i++) {
      expect(anchors[i]).toBeGreaterThan(0);
      expect(anchors[i]).toBeLessThan(1);
    }

    expect(FACEMESH_FACE_OVAL_INDICES.length).toBe(36);
    expect(new Set(FACEMESH_FACE_OVAL_INDICES).size).toBe(36);
    for (const idx of FACEMESH_FACE_OVAL_INDICES) {
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(468);
    }
  });

  it('letterboxes image to 128x128 [-1,1] tensor and unmaps decoded weighted-NMS BlazeFace hits cleanly', () => {
    const imgW = 256;
    const imgH = 128;
    const rgba = new Uint8ClampedArray(imgW * imgH * 4).fill(255);
    const { tensor, letterbox } = preprocessBlazeFaceInput(rgba, imgW, imgH);
    expect(tensor.length).toBe(3 * BLAZEFACE_INPUT_SIZE * BLAZEFACE_INPUT_SIZE);
    expect(letterbox.scale).toBeCloseTo(0.5, 5);
    expect(letterbox.padX).toBeCloseTo(0, 5);
    expect(letterbox.padY).toBeCloseTo(32, 5);

    const plane = BLAZEFACE_INPUT_SIZE * BLAZEFACE_INPUT_SIZE;
    // Top border padding row (dy = 4) must be normalized black (-1), center row (dy = 64) white (+1)
    expect(tensor[4 * BLAZEFACE_INPUT_SIZE + 64]).toBeCloseTo(-1, 4);
    expect(tensor[64 * BLAZEFACE_INPUT_SIZE + 64]).toBeCloseTo(1, 4);
    expect(tensor[plane + 64 * BLAZEFACE_INPUT_SIZE + 64]).toBeCloseTo(1, 4);

    // Synthesize two overlapping positive scores on adjacent anchors -> weighted NMS should merge them into 1 detection
    const anchors = generateBlazeFaceAnchors();
    const scoreLogits = new Float32Array(896).fill(-10);
    const regressors = new Float32Array(896 * 16);
    const a0 = 120;
    const targetCx = 0.5;
    const targetCy = 0.5;
    scoreLogits[a0] = 4.0;
    regressors[a0 * 16 + 0] = (targetCx - anchors[a0 * 2]) * BLAZEFACE_INPUT_SIZE;
    regressors[a0 * 16 + 1] = (targetCy - anchors[a0 * 2 + 1]) * BLAZEFACE_INPUT_SIZE;
    regressors[a0 * 16 + 2] = 0.25 * BLAZEFACE_INPUT_SIZE;
    regressors[a0 * 16 + 3] = 0.25 * BLAZEFACE_INPUT_SIZE;

    scoreLogits[a0 + 1] = 2.0;
    regressors[(a0 + 1) * 16 + 0] = (targetCx - anchors[(a0 + 1) * 2]) * BLAZEFACE_INPUT_SIZE;
    regressors[(a0 + 1) * 16 + 1] = (targetCy - anchors[(a0 + 1) * 2 + 1]) * BLAZEFACE_INPUT_SIZE;
    regressors[(a0 + 1) * 16 + 2] = 0.25 * BLAZEFACE_INPUT_SIZE;
    regressors[(a0 + 1) * 16 + 3] = 0.25 * BLAZEFACE_INPUT_SIZE;

    const hits = decodeBlazeFaceDetections(regressors, scoreLogits, letterbox, imgW, imgH, 0.5);
    expect(hits).toHaveLength(1);
    expect(hits[0].bbox[0]).toBeCloseTo(96, 1);
    expect(hits[0].bbox[2]).toBeCloseTo(160, 1);
    expect(hits[0].bbox[1]).toBeCloseTo(32, 1);
    expect(hits[0].bbox[3]).toBeCloseTo(96, 1);
  });

  it('computes eye-aligned Face Mesh ROI and inversely maps 36-point oval landmarks back to full image coordinates', () => {
    const roi = computeFaceMeshRoi(
      [100, 100, 200, 200],
      [
        { x: 130, y: 140 },
        { x: 170, y: 140 },
      ],
      0.25,
    );
    expect(roi.cx).toBe(150);
    expect(roi.cy).toBe(150);
    expect(roi.side).toBe(150);
    expect(roi.angleRad).toBeCloseTo(0, 5);

    const rawLm = new Float32Array(468 * 3);
    // Put all FACEMESH_FACE_OVAL landmarks around the center of the 192 crop
    for (let k = 0; k < FACEMESH_FACE_OVAL_INDICES.length; k++) {
      const idx = FACEMESH_FACE_OVAL_INDICES[k];
      const ang = (k / FACEMESH_FACE_OVAL_INDICES.length) * Math.PI * 2;
      rawLm[idx * 3] = FACEMESH_INPUT_SIZE / 2 + Math.cos(ang) * 48;
      rawLm[idx * 3 + 1] = FACEMESH_INPUT_SIZE / 2 + Math.sin(ang) * 60;
    }

    const mapped = extractFaceOvalFromMesh(rawLm, 3.0, roi, 400, 400);
    expect(mapped).not.toBeNull();
    expect(mapped!.faceOval).toHaveLength(36);
    // Scale = 150 / 192; vertex 0 is at (+48, 0) in crop -> 150 + 48 * (150/192) = 187.5 in full image
    expect(mapped!.faceOval[0].x).toBeCloseTo(187.5, 2);
    expect(mapped!.faceOval[0].y).toBeCloseTo(150, 2);
  });

  it('isolates only the clicked object via edge-aware geodesic segmentation without bleeding into exterior', () => {
    const w = 160;
    const h = 120;
    const rgba = new Uint8ClampedArray(w * h * 4);
    // Dark blue background (#1e3a8a) everywhere, with an orange framed license-plate badge (50..110, 40..75)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const inBorder = x >= 47 && x <= 113 && y >= 37 && y <= 78;
        const inPlate = x >= 50 && x <= 110 && y >= 40 && y <= 75;
        if (inPlate) {
          rgba[i] = 245;
          rgba[i + 1] = 158;
          rgba[i + 2] = 11;
          rgba[i + 3] = 255;
        } else if (inBorder) {
          rgba[i] = 10;
          rgba[i + 1] = 10;
          rgba[i + 2] = 10;
          rgba[i + 3] = 255;
        } else {
          rgba[i] = 30;
          rgba[i + 1] = 58;
          rgba[i + 2] = 138;
          rgba[i + 3] = 255;
        }
      }
    }

    const res = segmentRegionAtClick({
      rgba,
      imgWidth: w,
      imgHeight: h,
      clickX: 80,
      clickY: 58,
    });
    expect(res).not.toBeNull();
    // Bounded close to the clicked orange plate, NOT covering background (0,0) or (150,110)
    expect(res!.x).toBeGreaterThanOrEqual(45);
    expect(res!.x + res!.width).toBeLessThanOrEqual(116);
    expect(res!.y).toBeGreaterThanOrEqual(35);
    expect(res!.y + res!.height).toBeLessThanOrEqual(82);

    const bitmapRegion: RedactionRegion = {
      id: 'obj1',
      label: 'Smart Object',
      shape: 'bitmap',
      effect: 'solid',
      strength: 100,
      solidColor: '#0f172a',
      x: res!.x,
      y: res!.y,
      width: res!.width,
      height: res!.height,
      maskBitmap: res!.maskBitmap,
    };

    expect(getRegionMaskAlpha(80, 58, bitmapRegion)).toBe(1);
    expect(getRegionMaskAlpha(10, 10, bitmapRegion)).toBe(0);

    // Paint vertical dark character bars inside the orange plate and verify BFS still covers the full plate
    for (let y = 45; y <= 70; y++) {
      for (const barX of [72, 73, 88, 89]) {
        const i = (y * w + barX) * 4;
        rgba[i] = 15;
        rgba[i + 1] = 23;
        rgba[i + 2] = 42;
      }
    }
    const plated = segmentRegionAtClick({
      rgba,
      imgWidth: w,
      imgHeight: h,
      clickX: 80,
      clickY: 58,
    });
    expect(plated).not.toBeNull();
    // Should span across both sides of the dark text bars (~50..110), NOT trapped in 74..87!
    // Clicking directly on dark text bar x=73 also anchors on median plate color and covers full plate
    const tappedLetter = segmentRegionAtClick({
      rgba,
      imgWidth: w,
      imgHeight: h,
      clickX: 73,
      clickY: 58,
    });
    expect(tappedLetter).not.toBeNull();
    expect(tappedLetter!.x).toBeLessThanOrEqual(52);
    expect(tappedLetter!.x + tappedLetter!.width).toBeGreaterThanOrEqual(108);
  });
});
