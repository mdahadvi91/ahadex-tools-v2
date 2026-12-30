/**
 * Pure coordinate math, bounding-box normalization, polygon/bitmap hit-testing,
 * and keyboard-safe region adjustment helpers for Privacy Photo Blur & Redact.
 */

import type { BrushPoint, RedactionRegion } from '../types';

export interface BoxBounds {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export function clamp(val: number, min: number, max: number): number {
  if (val < min) return min;
  if (val > max) return max;
  return val;
}

export function normalizeBoxBounds(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  imgWidth: number,
  imgHeight: number,
): BoxBounds {
  const left = clamp(Math.round(Math.min(x1, x2)), 0, Math.max(0, imgWidth - 1));
  const top = clamp(Math.round(Math.min(y1, y2)), 0, Math.max(0, imgHeight - 1));
  const right = clamp(Math.round(Math.max(x1, x2)), 0, imgWidth);
  const bottom = clamp(Math.round(Math.max(y1, y2)), 0, imgHeight);

  return {
    x: left,
    y: top,
    width: Math.max(1, right - left),
    height: Math.max(1, bottom - top),
  };
}

export function polygonBoundingBox(
  points: readonly BrushPoint[],
  imgWidth: number,
  imgHeight: number,
): BoxBounds {
  if (points.length === 0) {
    return { x: 0, y: 0, width: 1, height: 1 };
  }
  let minX = imgWidth;
  let minY = imgHeight;
  let maxX = 0;
  let maxY = 0;
  for (const pt of points) {
    if (pt.x < minX) minX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y > maxY) maxY = pt.y;
  }
  return normalizeBoxBounds(minX, minY, maxX, maxY, imgWidth, imgHeight);
}

export function scalePolygonFromCentroid(
  points: readonly BrushPoint[],
  factor: number,
  imgWidth: number,
  imgHeight: number,
): BrushPoint[] {
  if (points.length === 0) return [];
  let cx = 0;
  let cy = 0;
  for (const pt of points) {
    cx += pt.x;
    cy += pt.y;
  }
  cx /= points.length;
  cy /= points.length;
  return points.map((pt) => ({
    x: clamp(Math.round(cx + (pt.x - cx) * factor), 0, imgWidth),
    y: clamp(Math.round(cy + (pt.y - cy) * factor), 0, imgHeight),
  }));
}

export function computeRegionBounds(
  region: RedactionRegion,
  imgWidth: number,
  imgHeight: number,
): BoxBounds {
  if (region.shape === 'brush' && region.points && region.points.length > 0) {
    const r = Math.max(4, Math.round(region.brushRadius ?? 22));
    let minX = imgWidth;
    let minY = imgHeight;
    let maxX = 0;
    let maxY = 0;
    for (const pt of region.points) {
      if (pt.x - r < minX) minX = pt.x - r;
      if (pt.y - r < minY) minY = pt.y - r;
      if (pt.x + r > maxX) maxX = pt.x + r;
      if (pt.y + r > maxY) maxY = pt.y + r;
    }
    return normalizeBoxBounds(minX, minY, maxX, maxY, imgWidth, imgHeight);
  }

  if (region.shape === 'polygon' && region.points && region.points.length >= 3) {
    return polygonBoundingBox(region.points, imgWidth, imgHeight);
  }

  return normalizeBoxBounds(
    region.x,
    region.y,
    region.x + region.width,
    region.y + region.height,
    imgWidth,
    imgHeight,
  );
}

export function distToSegmentSquared(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    return (px - ax) * (px - ax) + (py - ay) * (py - ay);
  }
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1);
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  return (px - projX) * (px - projX) + (py - projY) * (py - projY);
}

export function isPointInPolygon(px: number, py: number, polygon: readonly BrushPoint[]): boolean {
  if (polygon.length < 3) return false;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;

    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Returns opacity 0..1 of pixel (px, py) inside the redaction region.
 * Supports smooth feathered transitions for AI bitmap segmentation masks.
 */
export function getRegionMaskAlpha(px: number, py: number, region: RedactionRegion): number {
  if (region.shape === 'rect') {
    return px >= region.x &&
      px < region.x + region.width &&
      py >= region.y &&
      py < region.y + region.height
      ? 1
      : 0;
  }

  if (region.shape === 'ellipse') {
    const rx = region.width / 2;
    const ry = region.height / 2;
    if (rx <= 0 || ry <= 0) return 0;
    const cx = region.x + rx;
    const cy = region.y + ry;
    const nx = (px - cx) / rx;
    const ny = (py - cy) / ry;
    return nx * nx + ny * ny <= 1 ? 1 : 0;
  }

  if (region.shape === 'polygon') {
    const pts = region.points;
    if (!pts || pts.length < 3) return 0;
    return isPointInPolygon(px, py, pts) ? 1 : 0;
  }

  if (region.shape === 'bitmap') {
    const bmp = region.maskBitmap;
    if (!bmp || bmp.width <= 0 || bmp.height <= 0) return 0;
    if (
      px < region.x ||
      px >= region.x + region.width ||
      py < region.y ||
      py >= region.y + region.height
    ) {
      return 0;
    }
    const localX = clamp(
      Math.floor(((px - region.x) / Math.max(1, region.width)) * bmp.width),
      0,
      bmp.width - 1,
    );
    const localY = clamp(
      Math.floor(((py - region.y) / Math.max(1, region.height)) * bmp.height),
      0,
      bmp.height - 1,
    );
    return bmp.data[localY * bmp.width + localX] / 255;
  }

  const pts = region.points;
  if (!pts || pts.length === 0) return 0;
  const radius = Math.max(4, region.brushRadius ?? 22);
  const rSq = radius * radius;
  let minDistSq = rSq + 1;
  if (pts.length === 1) {
    const dx = px - pts[0].x;
    const dy = py - pts[0].y;
    minDistSq = dx * dx + dy * dy;
  } else {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const dSq = distToSegmentSquared(px, py, a.x, a.y, b.x, b.y);
      if (dSq < minDistSq) {
        minDistSq = dSq;
        if (minDistSq <= radius * radius * 0.36) return 1;
      }
    }
  }
  if (minDistSq > rSq) return 0;
  const distNorm = Math.sqrt(minDistSq) / radius;
  // Full strength core (0..0.60), velvety cubic feather ring (0.60..1.0)
  if (distNorm <= 0.6) return 1;
  const t = (1 - distNorm) / 0.4;
  return t * t * (3 - 2 * t);
}

export function isPointInsideRegion(px: number, py: number, region: RedactionRegion): boolean {
  return getRegionMaskAlpha(px, py, region) >= 0.35;
}

export function findTopRegionAtPoint(
  px: number,
  py: number,
  regions: readonly RedactionRegion[],
): RedactionRegion | null {
  for (let i = regions.length - 1; i >= 0; i--) {
    if (isPointInsideRegion(px, py, regions[i])) {
      return regions[i];
    }
  }
  return null;
}

export function moveRegionByDelta(
  region: RedactionRegion,
  dx: number,
  dy: number,
  imgWidth: number,
  imgHeight: number,
): RedactionRegion {
  if ((region.shape === 'brush' || region.shape === 'polygon') && region.points) {
    const movedPoints: BrushPoint[] = region.points.map((pt) => ({
      x: clamp(pt.x + dx, 0, imgWidth),
      y: clamp(pt.y + dy, 0, imgHeight),
    }));
    const bounds = computeRegionBounds({ ...region, points: movedPoints }, imgWidth, imgHeight);
    return {
      ...region,
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
      points: movedPoints,
    };
  }

  const maxX = Math.max(0, imgWidth - region.width);
  const maxY = Math.max(0, imgHeight - region.height);
  return {
    ...region,
    x: clamp(Math.round(region.x + dx), 0, maxX),
    y: clamp(Math.round(region.y + dy), 0, maxY),
  };
}
