/**
 * Generative Engine Optimization (GEO) entity facts grounded in blur-photo capabilities.
 */

export const DIRECT_ANSWER =
  'AHADEX Privacy Photo Blur & Redact combines a local 2.8 MB BlazeFace and MediaPipe Face Mesh neural pipeline with edge-aware click-to-segment object isolation and manual Photoshop-style zoom/loupe drawing—rewriting selected regions on JPG, PNG, and WebP photos using irreversible multi-pass box blur, pixel mosaic, or solid redaction directly inside your browser without server uploads.';

export const ENTITIES = [
  'AHADEX Privacy Photo Blur & Redact',
  'Local BlazeFace & 468-Point Face Mesh Contour Engine',
  'Edge-Aware Geodesic Click-to-Segment Isolation',
  'Touch Magnifier Loupe & Manual Mask Studio',
  'Browser-Local Flattened Canvas Export',
] as const;

export const FACTS = [
  'Analyzes photos locally in browser WebAssembly using compact Apache-2.0 BlazeFace (460 KB) and Face Mesh (2.35 MB) ONNX models to trace 36-point face contours excluding hair and background.',
  'Isolates tapped non-face objects (license plates, cards, badges, chat windows) via local Sobel edge-bounded segmentation rather than stamping blind fixed circles.',
  'Includes Manual Draw mode with 1x/1.5x/2x zoom, drag precision guards, a floating 2.4x touch magnifier loupe, and a Selected Mask inspector.',
  'Re-encoding via browser Canvas produces clean PNG, JPEG, or WebP output without embedded camera EXIF or GPS header segments or outbound file uploads.',
] as const;
