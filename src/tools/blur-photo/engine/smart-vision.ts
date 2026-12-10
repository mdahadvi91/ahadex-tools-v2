/**
 * Pure computer-vision & post-processing module for low-MB client-side privacy masking:
 *   1) MediaPipe BlazeFace short-range anchor generation, letterbox preprocessing & weighted NMS
 *   2) MediaPipe 468-point Face Mesh ROI affine warp & FACEMESH_FACE_OVAL contour extraction
 *      (strictly isolates facial features while excluding hair, ears, and background)
 *   3) Edge-aware geodesic region segmentation around a user click for non-face objects
 *      (license plates, badges, cards, devices, text blocks)
 */

import type { BrushPoint, RegionAlphaMask } from '../types';
import { clamp, normalizeBoxBounds } from './geometry';

export const BLAZEFACE_INPUT_SIZE = 128;
export const FACEMESH_INPUT_SIZE = 192;
export const BLAZEFACE_KEYPOINT_COUNT = 6;

/**
 * Exact 36-vertex perimeter ring for MediaPipe Face Mesh (`FACEMESH_FACE_OVAL`),
 * tracing forehead-below-hairline -> right jaw -> chin -> left jaw.
 */
export const FACEMESH_FACE_OVAL_INDICES: readonly number[] = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148,
  176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109,
];

export interface BlazeFaceDetection {
  readonly bbox: readonly [number, number, number, number]; // x1, y1, x2, y2
  readonly keypoints: readonly BrushPoint[]; // 6 keypoints: [rightEye, leftEye, nose, mouth, rEar, lEar]
  readonly score: number;
}

export interface FaceMeshRoi {
  readonly cx: number;
  readonly cy: number;
  readonly side: number;
  readonly angleRad: number;
}

export interface LetterboxInfo {
  readonly scale: number;
  readonly padX: number;
  readonly padY: number;
}

function sigmoid(x: number): number {
  if (x >= 0) {
    const z = Math.exp(-x);
    return 1 / (1 + z);
  }
  const z = Math.exp(x);
  return z / (1 + z);
}

function sampleBilinearRgb(
  rgba: Uint8ClampedArray,
  imgW: number,
  imgH: number,
  sx: number,
  sy: number,
): [number, number, number] {
  if (sx < 0 || sy < 0 || sx >= imgW || sy >= imgH) {
    return [0, 0, 0];
  }
  const x0 = Math.floor(sx);
  const y0 = Math.floor(sy);
  const x1 = Math.min(imgW - 1, x0 + 1);
  const y1 = Math.min(imgH - 1, y0 + 1);
  const fx = sx - x0;
  const fy = sy - y0;

  const i00 = (y0 * imgW + x0) * 4;
  const i10 = (y0 * imgW + x1) * 4;
  const i01 = (y1 * imgW + x0) * 4;
  const i11 = (y1 * imgW + x1) * 4;

  const w00 = (1 - fx) * (1 - fy);
  const w10 = fx * (1 - fy);
  const w01 = (1 - fx) * fy;
  const w11 = fx * fy;

  return [
    rgba[i00] * w00 + rgba[i10] * w10 + rgba[i01] * w01 + rgba[i11] * w11,
    rgba[i00 + 1] * w00 + rgba[i10 + 1] * w10 + rgba[i01 + 1] * w01 + rgba[i11 + 1] * w11,
    rgba[i00 + 2] * w00 + rgba[i10 + 2] * w10 + rgba[i01 + 2] * w01 + rgba[i11 + 2] * w11,
  ];
}

/**
 * Generates exact 896 SSD anchor centers (normalized 0..1) for MediaPipe BlazeFace short-range.
 */
export function generateBlazeFaceAnchors(): Float32Array {
  const anchors: number[] = [];
  const strides = [8, 16, 16, 16];
  let idx = 0;
  while (idx < strides.length) {
    let last = idx;
    while (last < strides.length && strides[last] === strides[idx]) {
      last++;
    }
    const repeats = 2 * (last - idx);
    const cells = BLAZEFACE_INPUT_SIZE / strides[idx];
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        const cx = (x + 0.5) / cells;
        const cy = (y + 0.5) / cells;
        for (let r = 0; r < repeats; r++) {
          anchors.push(cx, cy);
        }
      }
    }
    idx = last;
  }
  return new Float32Array(anchors);
}

/**
 * Converts full-image RGBA pixels into a 128x128 letterboxed CHW Float32 tensor normalized to [-1, 1].
 */
export function preprocessBlazeFaceInput(
  rgba: Uint8ClampedArray,
  imgW: number,
  imgH: number,
): { tensor: Float32Array; letterbox: LetterboxInfo } {
  const scale = BLAZEFACE_INPUT_SIZE / Math.max(imgW, imgH);
  const padX = (BLAZEFACE_INPUT_SIZE - imgW * scale) / 2;
  const padY = (BLAZEFACE_INPUT_SIZE - imgH * scale) / 2;
  const plane = BLAZEFACE_INPUT_SIZE * BLAZEFACE_INPUT_SIZE;
  const tensor = new Float32Array(3 * plane);

  for (let dy = 0; dy < BLAZEFACE_INPUT_SIZE; dy++) {
    const sy = (dy - padY) / scale;
    for (let dx = 0; dx < BLAZEFACE_INPUT_SIZE; dx++) {
      const sx = (dx - padX) / scale;
      const [r, g, b] = sampleBilinearRgb(rgba, imgW, imgH, sx, sy);
      const outIdx = dy * BLAZEFACE_INPUT_SIZE + dx;
      tensor[outIdx] = (r - 127.5) / 127.5;
      tensor[plane + outIdx] = (g - 127.5) / 127.5;
      tensor[2 * plane + outIdx] = (b - 127.5) / 127.5;
    }
  }

  return { tensor, letterbox: { scale, padX, padY } };
}

/**
 * Decodes raw BlazeFace regressors (896 x 16) + score logits (896 x 1) with MediaPipe weighted NMS.
 */
export function decodeBlazeFaceDetections(
  regressors: Float32Array,
  scoreLogits: Float32Array,
  letterbox: LetterboxInfo,
  imgW: number,
  imgH: number,
  threshold = 0.52,
): BlazeFaceDetection[] {
  const anchors = generateBlazeFaceAnchors();
  const anchorCount = Math.min(scoreLogits.length, anchors.length / 2);
  const candidates: number[][] = [];

  for (let i = 0; i < anchorCount; i++) {
    const prob = sigmoid(scoreLogits[i]);
    if (prob < threshold) continue;
    const ax = anchors[i * 2];
    const ay = anchors[i * 2 + 1];
    const rBase = i * 16;

    const row: number[] = [
      prob,
      regressors[rBase] / BLAZEFACE_INPUT_SIZE + ax,
      regressors[rBase + 1] / BLAZEFACE_INPUT_SIZE + ay,
      regressors[rBase + 2] / BLAZEFACE_INPUT_SIZE,
      regressors[rBase + 3] / BLAZEFACE_INPUT_SIZE,
    ];
    for (let k = 0; k < BLAZEFACE_KEYPOINT_COUNT; k++) {
      row.push(
        regressors[rBase + 4 + k * 2] / BLAZEFACE_INPUT_SIZE + ax,
        regressors[rBase + 5 + k * 2] / BLAZEFACE_INPUT_SIZE + ay,
      );
    }
    candidates.push(row);
  }

  if (candidates.length === 0) return [];
  candidates.sort((a, b) => b[0] - a[0]);

  const weightedNms: number[][] = [];
  let remaining = candidates;
  const iouThreshold = 0.3;

  while (remaining.length > 0) {
    const top = remaining[0];
    const tx1 = top[1] - top[3] / 2;
    const ty1 = top[2] - top[4] / 2;
    const tx2 = top[1] + top[3] / 2;
    const ty2 = top[2] + top[4] / 2;
    const tArea = Math.max(1e-9, (tx2 - tx1) * (ty2 - ty1));

    const overlapping: number[][] = [];
    const nextRemaining: number[][] = [];

    for (const cand of remaining) {
      const cx1 = cand[1] - cand[3] / 2;
      const cy1 = cand[2] - cand[4] / 2;
      const cx2 = cand[1] + cand[3] / 2;
      const cy2 = cand[2] + cand[4] / 2;
      const interW = Math.max(0, Math.min(cx2, tx2) - Math.max(cx1, tx1));
      const interH = Math.max(0, Math.min(cy2, ty2) - Math.max(cy1, ty1));
      const inter = interW * interH;
      const cArea = Math.max(1e-9, (cx2 - cx1) * (cy2 - cy1));
      const iou = inter / Math.max(1e-9, tArea + cArea - inter);

      if (iou > iouThreshold) {
        overlapping.push(cand);
      } else {
        nextRemaining.push(cand);
      }
    }

    const blended = [...top];
    let weightSum = 0;
    for (let col = 1; col < blended.length; col++) blended[col] = 0;
    for (const ov of overlapping) {
      const w = ov[0];
      weightSum += w;
      for (let col = 1; col < blended.length; col++) {
        blended[col] += ov[col] * w;
      }
    }
    if (weightSum > 0) {
      for (let col = 1; col < blended.length; col++) {
        blended[col] /= weightSum;
      }
    }
    weightedNms.push(blended);
    remaining = nextRemaining;
  }

  const unmap = (normVal: number, pad: number): number =>
    (normVal * BLAZEFACE_INPUT_SIZE - pad) / letterbox.scale;

  return weightedNms
    .map((row): BlazeFaceDetection => {
      const cx = unmap(row[1], letterbox.padX);
      const cy = unmap(row[2], letterbox.padY);
      const halfW = (row[3] * BLAZEFACE_INPUT_SIZE) / letterbox.scale / 2;
      const halfH = (row[4] * BLAZEFACE_INPUT_SIZE) / letterbox.scale / 2;

      const x1 = clamp(cx - halfW, 0, imgW);
      const y1 = clamp(cy - halfH, 0, imgH);
      const x2 = clamp(cx + halfW, 0, imgW);
      const y2 = clamp(cy + halfH, 0, imgH);

      const keypoints: BrushPoint[] = [];
      for (let k = 0; k < BLAZEFACE_KEYPOINT_COUNT; k++) {
        keypoints.push({
          x: unmap(row[5 + k * 2], letterbox.padX),
          y: unmap(row[6 + k * 2], letterbox.padY),
        });
      }

      return {
        bbox: [x1, y1, x2, y2],
        keypoints,
        score: row[0],
      };
    })
    .filter((d) => d.bbox[2] - d.bbox[0] >= 10 && d.bbox[3] - d.bbox[1] >= 10);
}

/**
 * Computes MediaPipe's rotated square ROI (`1.5x` max box side, aligned along eye line).
 */
export function computeFaceMeshRoi(
  bbox: readonly [number, number, number, number],
  keypoints?: readonly BrushPoint[],
  margin = 0.25,
): FaceMeshRoi {
  const [x1, y1, x2, y2] = bbox;
  const side = Math.max(16, (1 + 2 * margin) * Math.max(x2 - x1, y2 - y1));
  let angleRad = 0;
  if (keypoints && keypoints.length >= 2) {
    const dx = keypoints[1].x - keypoints[0].x;
    const dy = keypoints[1].y - keypoints[0].y;
    angleRad = Math.atan2(dy, dx);
  }
  return {
    cx: (x1 + x2) / 2,
    cy: (y1 + y2) / 2,
    side,
    angleRad,
  };
}

/**
 * Extracts a 192x192 rotated square RGB crop normalized to [0, 1] for Face Mesh inference.
 */
export function preprocessFaceMeshInput(
  rgba: Uint8ClampedArray,
  imgW: number,
  imgH: number,
  roi: FaceMeshRoi,
): Float32Array {
  const size = FACEMESH_INPUT_SIZE;
  const plane = size * size;
  const tensor = new Float32Array(3 * plane);
  const cos = Math.cos(roi.angleRad);
  const sin = Math.sin(roi.angleRad);
  const scale = roi.side / size;
  const half = size / 2;

  for (let dy = 0; dy < size; dy++) {
    const oy = (dy - half) * scale;
    for (let dx = 0; dx < size; dx++) {
      const ox = (dx - half) * scale;
      const sx = roi.cx + ox * cos - oy * sin;
      const sy = roi.cy + ox * sin + oy * cos;
      const [r, g, b] = sampleBilinearRgb(rgba, imgW, imgH, sx, sy);
      const outIdx = dy * size + dx;
      tensor[outIdx] = r / 255;
      tensor[plane + outIdx] = g / 255;
      tensor[2 * plane + outIdx] = b / 255;
    }
  }

  return tensor;
}

/**
 * Maps Face Mesh output (`468 x 3` landmarks in 192-crop coordinates + presence logit)
 * back into full-image coordinates and extracts the 36-point `FACEMESH_FACE_OVAL` ring
 * (excluding hair, ears, neck, and background).
 */
export function extractFaceOvalFromMesh(
  rawLandmarks: Float32Array,
  presenceLogit: number,
  roi: FaceMeshRoi,
  imgW: number,
  imgH: number,
): { faceOval: BrushPoint[]; presenceScore: number } | null {
  const presenceScore = sigmoid(presenceLogit);
  if (presenceScore < 0.35 || rawLandmarks.length < 468 * 3) {
    return null;
  }

  const cos = Math.cos(roi.angleRad);
  const sin = Math.sin(roi.angleRad);
  const scale = roi.side / FACEMESH_INPUT_SIZE;
  const half = FACEMESH_INPUT_SIZE / 2;

  const faceOval = FACEMESH_FACE_OVAL_INDICES.map((lmIdx) => {
    const cxCrop = rawLandmarks[lmIdx * 3];
    const cyCrop = rawLandmarks[lmIdx * 3 + 1];
    const ox = (cxCrop - half) * scale;
    const oy = (cyCrop - half) * scale;
    return {
      x: clamp(roi.cx + ox * cos - oy * sin, 0, imgW),
      y: clamp(roi.cy + ox * sin + oy * cos, 0, imgH),
    };
  });

  return { faceOval, presenceScore };
}

/**
 * Fast, deterministic edge-aware geodesic region segmentation around a clicked point `(clickX, clickY)`.
 * Isolates only the clicked object/patch (license plate, card, phone, shirt, text block) bounded by
 * local contrast/Sobel edge barriers and optional salient foreground map, with hole-filling and
 * smooth 1px edge feathering.
 */
export function segmentRegionAtClick(params: {
  rgba: Uint8ClampedArray;
  imgWidth: number;
  imgHeight: number;
  clickX: number;
  clickY: number;
  saliencyGrid?: { width: number; height: number; scores: Float32Array };
}): { x: number; y: number; width: number; height: number; maskBitmap: RegionAlphaMask } | null {
  const { rgba, imgWidth, imgHeight, clickX, clickY, saliencyGrid } = params;
  if (imgWidth <= 0 || imgHeight <= 0) return null;

  const maxWorkDim = 240;
  const scale = Math.min(1, maxWorkDim / Math.max(imgWidth, imgHeight));
  const w = Math.max(16, Math.round(imgWidth * scale));
  const h = Math.max(16, Math.round(imgHeight * scale));
  const total = w * h;

  const seedX = clamp(Math.round((clickX / imgWidth) * (w - 1)), 0, w - 1);
  const seedY = clamp(Math.round((clickY / imgHeight) * (h - 1)), 0, h - 1);

  // Downsample RGB & luminance on work grid
  const rBuf = new Float32Array(total);
  const gBuf = new Float32Array(total);
  const bBuf = new Float32Array(total);
  const luma = new Float32Array(total);

  for (let wy = 0; wy < h; wy++) {
    const sy = Math.min(imgHeight - 1, Math.floor((wy / h) * imgHeight));
    for (let wx = 0; wx < w; wx++) {
      const sx = Math.min(imgWidth - 1, Math.floor((wx / w) * imgWidth));
      const sIdx = (sy * imgWidth + sx) * 4;
      const dIdx = wy * w + wx;
      const r = rgba[sIdx];
      const g = rgba[sIdx + 1];
      const b = rgba[sIdx + 2];
      rBuf[dIdx] = r;
      gBuf[dIdx] = g;
      bBuf[dIdx] = b;
      luma[dIdx] = 0.299 * r + 0.587 * g + 0.114 * b;
    }
  }

  // Pick robust 5x5 median-luminance pixel around the tap so dark text ink inside a license plate/card
  // never skews the surface seed color away from the surrounding plate/badge surface.
  const neighborhood: { r: number; g: number; b: number; l: number; x: number; y: number }[] = [];
  for (let oy = -2; oy <= 2; oy++) {
    const ny = seedY + oy;
    if (ny < 0 || ny >= h) continue;
    for (let ox = -2; ox <= 2; ox++) {
      const nx = seedX + ox;
      if (nx < 0 || nx >= w) continue;
      const idx = ny * w + nx;
      neighborhood.push({
        r: rBuf[idx],
        g: gBuf[idx],
        b: bBuf[idx],
        l: luma[idx],
        x: nx,
        y: ny,
      });
    }
  }
  neighborhood.sort((a, b) => a.l - b.l);
  const medianSample = neighborhood[Math.floor(neighborhood.length / 2)];
  const rawCenterIdx = seedY * w + seedX;
  const centerDiffFromMedian = Math.hypot(
    rBuf[rawCenterIdx] - medianSample.r,
    gBuf[rawCenterIdx] - medianSample.g,
    bBuf[rawCenterIdx] - medianSample.b,
  );
  // If user tapped directly on thin text/edge ink, anchor seed to the clean median surface pixel nearby
  const effectiveSeedX = centerDiffFromMedian > 45 ? medianSample.x : seedX;
  const effectiveSeedY = centerDiffFromMedian > 45 ? medianSample.y : seedY;
  const seedR = medianSample.r;
  const seedG = medianSample.g;
  const seedB = medianSample.b;

  const sampleSaliency = (wx: number, wy: number): number | null => {
    if (!saliencyGrid) return null;
    const gx = clamp(Math.floor((wx / w) * saliencyGrid.width), 0, saliencyGrid.width - 1);
    const gy = clamp(Math.floor((wy / h) * saliencyGrid.height), 0, saliencyGrid.height - 1);
    return saliencyGrid.scores[gy * saliencyGrid.width + gx];
  };
  const seedSal = sampleSaliency(effectiveSeedX, effectiveSeedY);
  const enforceForeground = seedSal !== null && seedSal >= 0.55;

  // Compute Sobel gradient magnitude as strong boundary barrier
  const grad = new Float32Array(total);
  for (let wy = 1; wy < h - 1; wy++) {
    for (let wx = 1; wx < w - 1; wx++) {
      const idx = wy * w + wx;
      const gx =
        -luma[idx - w - 1] +
        luma[idx - w + 1] -
        2 * luma[idx - 1] +
        2 * luma[idx + 1] -
        luma[idx + w - 1] +
        luma[idx + w + 1];
      const gy =
        -luma[idx - w - 1] -
        2 * luma[idx - w] -
        luma[idx - w + 1] +
        luma[idx + w - 1] +
        2 * luma[idx + w] +
        luma[idx + w + 1];
      grad[idx] = Math.hypot(gx, gy) * 0.25;
    }
  }

  // BFS geodesic color/edge-bounded flood fill with spatial containment limit
  const mask = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const maxRegionPixels = Math.round(total * 0.38);
  const maxStepColorDiff = 44;
  const maxSeedColorDiff = 66;
  const maxEdgeBarrier = 46;
  const maxRadius = Math.round(Math.max(w, h) * 0.45);

  const startIdx = effectiveSeedY * w + effectiveSeedX;
  queue[tail++] = startIdx;
  visited[startIdx] = 1;
  mask[startIdx] = 1;
  let collected = 1;

  let minX = effectiveSeedX;
  let minY = effectiveSeedY;
  let maxX = effectiveSeedX;
  let maxY = effectiveSeedY;

  const pushPixel = (idx: number, px: number, py: number) => {
    if (mask[idx]) return;
    mask[idx] = 1;
    queue[tail++] = idx;
    collected++;
    if (px < minX) minX = px;
    if (px > maxX) maxX = px;
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;
  };

  const stepDeltas: readonly [number, number][] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (head < tail && collected < maxRegionPixels) {
    const cur = queue[head++];
    const cx = cur % w;
    const cy = Math.floor(cur / w);

    for (const [dx, dy] of stepDeltas) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      const nIdx = ny * w + nx;
      if (visited[nIdx]) continue;
      visited[nIdx] = 1;

      if (Math.hypot(nx - seedX, ny - seedY) > maxRadius) continue;

      if (enforceForeground) {
        const sal = sampleSaliency(nx, ny);
        if (sal !== null && sal < 0.3) continue;
      }

      const stepDiff = Math.hypot(
        rBuf[nIdx] - rBuf[cur],
        gBuf[nIdx] - gBuf[cur],
        bBuf[nIdx] - bBuf[cur],
      );
      const seedDiff = Math.hypot(rBuf[nIdx] - seedR, gBuf[nIdx] - seedG, bBuf[nIdx] - seedB);

      const blockedByEdge = grad[nIdx] > maxEdgeBarrier && seedDiff > 28;
      if (stepDiff <= maxStepColorDiff && seedDiff <= maxSeedColorDiff && !blockedByEdge) {
        pushPixel(nIdx, nx, ny);
        continue;
      }

      // Bridge narrow 1-3px ink strokes (e.g., digits/letters printed inside a license plate or badge)
      // when pixels immediately on the far side match the clicked surface color cleanly.
      for (let jump = 2; jump <= 4; jump++) {
        const jx = cx + dx * jump;
        const jy = cy + dy * jump;
        if (jx < 0 || jx >= w || jy < 0 || jy >= h) break;
        if (Math.hypot(jx - seedX, jy - seedY) > maxRadius) break;
        const jIdx = jy * w + jx;
        const jSeedDiff = Math.hypot(rBuf[jIdx] - seedR, gBuf[jIdx] - seedG, bBuf[jIdx] - seedB);
        if (jSeedDiff <= 46 && grad[jIdx] <= maxEdgeBarrier) {
          for (let k = 1; k <= jump; k++) {
            const bx = cx + dx * k;
            const by = cy + dy * k;
            const bIdx = by * w + bx;
            visited[bIdx] = 1;
            pushPixel(bIdx, bx, by);
          }
          break;
        }
      }
    }
  }

  // Fallback compact elliptical patch if clicked on tiny 1-2px edge detail
  if (collected < 12) {
    const rx = Math.max(4, Math.round(w * 0.05));
    const ry = Math.max(4, Math.round(h * 0.05));
    minX = clamp(seedX - rx, 0, w - 1);
    maxX = clamp(seedX + rx, 0, w - 1);
    minY = clamp(seedY - ry, 0, h - 1);
    maxY = clamp(seedY + ry, 0, h - 1);
    for (let ny = minY; ny <= maxY; ny++) {
      for (let nx = minX; nx <= maxX; nx++) {
        const dx = (nx - seedX) / rx;
        const dy = (ny - seedY) / ry;
        if (dx * dx + dy * dy <= 1) {
          mask[ny * w + nx] = 1;
        }
      }
    }
  }

  // Fill enclosed horizontal spans inside the segmented plate/card so letters inside remain covered
  for (let wy = minY; wy <= maxY; wy++) {
    let rowLeft = -1;
    let rowRight = -1;
    for (let wx = minX; wx <= maxX; wx++) {
      if (mask[wy * w + wx] === 1) {
        if (rowLeft === -1) rowLeft = wx;
        rowRight = wx;
      }
    }
    if (rowLeft !== -1 && rowRight - rowLeft >= 4) {
      for (let wx = rowLeft; wx <= rowRight; wx++) {
        mask[wy * w + wx] = 1;
      }
    }
  }

  // Slight 1px dilation + hole fill inside bounding box for smooth feathered border
  const padMinX = clamp(minX - 1, 0, w - 1);
  const padMinY = clamp(minY - 1, 0, h - 1);
  const padMaxX = clamp(maxX + 1, 0, w - 1);
  const padMaxY = clamp(maxY + 1, 0, h - 1);
  const cropW = padMaxX - padMinX + 1;
  const cropH = padMaxY - padMinY + 1;
  const alphaData = new Uint8Array(cropW * cropH);

  for (let cy = 0; cy < cropH; cy++) {
    const gy = padMinY + cy;
    for (let cx = 0; cx < cropW; cx++) {
      const gx = padMinX + cx;
      const center = mask[gy * w + gx];
      if (center === 1) {
        alphaData[cy * cropW + cx] = 255;
        continue;
      }
      let neighbors = 0;
      if (gx > 0 && mask[gy * w + (gx - 1)] === 1) neighbors++;
      if (gx + 1 < w && mask[gy * w + (gx + 1)] === 1) neighbors++;
      if (gy > 0 && mask[(gy - 1) * w + gx] === 1) neighbors++;
      if (gy + 1 < h && mask[(gy + 1) * w + gx] === 1) neighbors++;

      if (neighbors >= 3) {
        alphaData[cy * cropW + cx] = 255;
      } else if (neighbors >= 1) {
        alphaData[cy * cropW + cx] = 150;
      }
    }
  }

  const outBounds = normalizeBoxBounds(
    (padMinX / w) * imgWidth,
    (padMinY / h) * imgHeight,
    ((padMaxX + 1) / w) * imgWidth,
    ((padMaxY + 1) / h) * imgHeight,
    imgWidth,
    imgHeight,
  );

  return {
    x: outBounds.x,
    y: outBounds.y,
    width: outBounds.width,
    height: outBounds.height,
    maskBitmap: {
      width: cropW,
      height: cropH,
      data: alphaData,
    },
  };
}
