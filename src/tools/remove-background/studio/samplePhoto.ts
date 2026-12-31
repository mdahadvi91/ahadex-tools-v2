/**
 * Generates a crisp local studio product photograph (matte ceramic pitcher,
 * brass pour-over kettle accent, and studio botanical stem on a warm paper
 * sweep backdrop) plus an instant matching alpha cutout mask.
 *
 * Lets users explore the Fullscreen Cutout Studio, Erase/Restore brushes,
 * Undo/Redo, Compare slider, Backdrop colors, and History panel immediately
 * with zero network dependency — and users can click "Run AI" anytime.
 */

export interface SamplePhotoBundle {
  readonly file: File;
  readonly originalBytes: ArrayBuffer;
  readonly originalRgba: Uint8ClampedArray;
  readonly alphaMask: Uint8Array;
  readonly width: number;
  readonly height: number;
}

const SAMPLE_W = 960;
const SAMPLE_H = 640;

function drawStudioBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  // Warm editorial studio sweep gradient (wall -> tabletop horizon)
  const wallGrad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  wallGrad.addColorStop(0, '#dbe4ef');
  wallGrad.addColorStop(0.55, '#c8d6e6');
  wallGrad.addColorStop(1, '#b6c6d9');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft studio spotlight behind subject
  const glow = ctx.createRadialGradient(w * 0.48, h * 0.34, 24, w * 0.5, h * 0.36, h * 0.62);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  glow.addColorStop(0.45, 'rgba(241, 245, 249, 0.35)');
  glow.addColorStop(1, 'rgba(148, 163, 184, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Tabletop sweep
  const tableGrad = ctx.createLinearGradient(0, h * 0.68, 0, h);
  tableGrad.addColorStop(0, '#e8dfd1');
  tableGrad.addColorStop(0.35, '#dfd3c2');
  tableGrad.addColorStop(1, '#cbbba4');
  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // Horizon crease highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillRect(0, h * 0.68, w, 2);

  // Soft grounded contact shadow beneath the product subjects
  ctx.save();
  ctx.filter = 'blur(18px)';
  ctx.fillStyle = 'rgba(30, 41, 59, 0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.79, 178, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Sharp secondary shadow
  ctx.save();
  ctx.filter = 'blur(6px)';
  ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.beginPath();
  ctx.ellipse(w * 0.48, h * 0.785, 118, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle decorative studio prop line in background (so user sees what gets removed!)
  ctx.fillStyle = 'rgba(100, 116, 139, 0.14)';
  ctx.fillRect(w * 0.08, h * 0.1, 14, h * 0.56);
  ctx.fillRect(w * 0.86, h * 0.14, 22, h * 0.52);
  ctx.beginPath();
  ctx.arc(w * 0.17, h * 0.26, 48, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.fill();
}

function traceCameraBodyPath(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
  // Iconic vintage mirrorless camera silhouette for crisp, realistic product cutout
  ctx.beginPath();
  ctx.roundRect(cx - 172, cy - 68, 344, 212, 26);
  ctx.closePath();
}

function drawSubject(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const cx = w * 0.5;
  const cy = h * 0.49;

  ctx.save();

  // Top viewfinder pentaprism housing
  const prismGrad = ctx.createLinearGradient(cx - 72, cy - 116, cx + 72, cy - 52);
  prismGrad.addColorStop(0, '#334155');
  prismGrad.addColorStop(0.5, '#1e293b');
  prismGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = prismGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 76, cy - 60);
  ctx.lineTo(cx - 56, cy - 114);
  ctx.quadraticCurveTo(cx, cy - 126, cx + 56, cy - 114);
  ctx.lineTo(cx + 76, cy - 60);
  ctx.closePath();
  ctx.fill();

  // Hot shoe metal bar
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.roundRect(cx - 24, cy - 122, 48, 12, 3);
  ctx.fill();

  // Shutter dial & mode dial (left / right brushed aluminum)
  const dialGrad = ctx.createLinearGradient(cx - 150, cy - 92, cx - 90, cy - 92);
  dialGrad.addColorStop(0, '#94a3b8');
  dialGrad.addColorStop(0.5, '#f1f5f9');
  dialGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = dialGrad;
  ctx.beginPath();
  ctx.roundRect(cx - 144, cy - 92, 50, 26, 5);
  ctx.fill();

  const dialRGrad = ctx.createLinearGradient(cx + 92, cy - 98, cx + 150, cy - 98);
  dialRGrad.addColorStop(0, '#94a3b8');
  dialRGrad.addColorStop(0.5, '#f8fafc');
  dialRGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = dialRGrad;
  ctx.beginPath();
  ctx.roundRect(cx + 92, cy - 98, 56, 32, 6);
  ctx.fill();

  // Red shutter release accent button
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.roundRect(cx - 128, cy - 101, 18, 10, 4);
  ctx.fill();

  // Main brushed silver top plate
  traceCameraBodyPath(ctx, cx, cy);
  const bodyGrad = ctx.createLinearGradient(cx - 172, cy - 68, cx + 172, cy + 144);
  bodyGrad.addColorStop(0, '#f8fafc');
  bodyGrad.addColorStop(0.28, '#cbd5e1');
  bodyGrad.addColorStop(0.32, '#1e293b');
  bodyGrad.addColorStop(1, '#0b0f19');
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Matte black leatherette wrap
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.roundRect(cx - 170, cy - 18, 340, 148, 18);
  ctx.fill();

  // Subtle leatherette texture band
  const gripGrad = ctx.createLinearGradient(cx + 88, cy - 16, cx + 170, cy + 128);
  gripGrad.addColorStop(0, '#1f2937');
  gripGrad.addColorStop(0.45, '#0f172a');
  gripGrad.addColorStop(1, '#020617');
  ctx.fillStyle = gripGrad;
  ctx.beginPath();
  ctx.roundRect(cx + 98, cy - 14, 70, 142, 16);
  ctx.fill();

  // Brushed silver bottom plate rim
  const bottomGrad = ctx.createLinearGradient(cx - 172, cy + 126, cx + 172, cy + 144);
  bottomGrad.addColorStop(0, '#94a3b8');
  bottomGrad.addColorStop(0.5, '#e2e8f0');
  bottomGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = bottomGrad;
  ctx.beginPath();
  ctx.roundRect(cx - 168, cy + 122, 336, 22, 10);
  ctx.fill();

  // Subtle amber autofocus lamp
  const afGlow = ctx.createRadialGradient(cx + 122, cy - 42, 2, cx + 122, cy - 42, 12);
  afGlow.addColorStop(0, '#fef08a');
  afGlow.addColorStop(0.6, '#f59e0b');
  afGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = afGlow;
  ctx.beginPath();
  ctx.arc(cx + 122, cy - 42, 12, 0, Math.PI * 2);
  ctx.fill();

  // Crisp studio lens barrel
  const lensCx = cx - 8;
  const lensCy = cy + 44;

  // Outer drop shadow of lens on body
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.arc(lensCx + 3, lensCy + 8, 92, 0, Math.PI * 2);
  ctx.fill();

  // Mount ring (chrome)
  const mountGrad = ctx.createLinearGradient(lensCx - 88, lensCy - 88, lensCx + 88, lensCy + 88);
  mountGrad.addColorStop(0, '#f8fafc');
  mountGrad.addColorStop(0.5, '#94a3b8');
  mountGrad.addColorStop(1, '#334155');
  ctx.fillStyle = mountGrad;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 88, 0, Math.PI * 2);
  ctx.fill();

  // Matte black barrel
  const barrelGrad = ctx.createRadialGradient(lensCx - 16, lensCy - 18, 18, lensCx, lensCy, 80);
  barrelGrad.addColorStop(0, '#334155');
  barrelGrad.addColorStop(0.55, '#0f172a');
  barrelGrad.addColorStop(1, '#020617');
  ctx.fillStyle = barrelGrad;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 80, 0, Math.PI * 2);
  ctx.fill();

  // Signature cobalt-blue optical accent ring
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 70, 0, Math.PI * 2);
  ctx.stroke();

  // Deep multi-coated glass element
  const glassGrad = ctx.createRadialGradient(lensCx - 18, lensCy - 20, 6, lensCx, lensCy, 56);
  glassGrad.addColorStop(0, '#38bdf8');
  glassGrad.addColorStop(0.26, '#1d4ed8');
  glassGrad.addColorStop(0.55, '#0f172a');
  glassGrad.addColorStop(0.84, '#312e81');
  glassGrad.addColorStop(1, '#020617');
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 56, 0, Math.PI * 2);
  ctx.fill();

  // Studio softbox specular reflections on glass
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.beginPath();
  ctx.ellipse(lensCx - 20, lensCy - 22, 16, 8, -Math.PI / 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
  ctx.beginPath();
  ctx.arc(lensCx + 20, lensCy + 18, 7, 0, Math.PI * 2);
  ctx.fill();

  // Aperture iris ring highlight
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 34, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle top brand line mark on pentaprism
  ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
  ctx.font = '700 13px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OPTIX', cx, cy - 78);

  // Small crisp chrome strap lug left & right
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(cx - 178, cy - 28, 11, 0, Math.PI * 2);
  ctx.arc(cx + 178, cy - 28, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(cx - 178, cy - 28, 5, 0, Math.PI * 2);
  ctx.arc(cx + 178, cy - 28, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export async function generateSampleStudioPhoto(): Promise<SamplePhotoBundle> {
  // 1) Render full composite (background + studio subject)
  const fullCanvas = document.createElement('canvas');
  fullCanvas.width = SAMPLE_W;
  fullCanvas.height = SAMPLE_H;
  const fullCtx = fullCanvas.getContext('2d');
  if (!fullCtx) {
    throw new Error('Could not initialize canvas for sample studio photo.');
  }
  drawStudioBackdrop(fullCtx, SAMPLE_W, SAMPLE_H);
  drawSubject(fullCtx, SAMPLE_W, SAMPLE_H);

  // 2) Render subject alone onto transparent canvas to obtain exact clean alpha mask
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = SAMPLE_W;
  maskCanvas.height = SAMPLE_H;
  const maskCtx = maskCanvas.getContext('2d');
  if (!maskCtx) {
    throw new Error('Could not initialize mask canvas for sample studio photo.');
  }
  drawSubject(maskCtx, SAMPLE_W, SAMPLE_H);

  const originalImageData = fullCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H);
  const maskImageData = maskCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H);

  const alphaMask = new Uint8Array(SAMPLE_W * SAMPLE_H);
  for (let i = 0; i < alphaMask.length; i += 1) {
    alphaMask[i] = maskImageData.data[i * 4 + 3] ?? 0;
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    fullCanvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Could not encode sample studio photo.'));
      },
      'image/png',
      1,
    );
  });
  const originalBytes = await blob.arrayBuffer();
  const file = new File([blob], 'studio-camera-sample.png', { type: 'image/png' });

  return {
    file,
    originalBytes,
    originalRgba: new Uint8ClampedArray(originalImageData.data),
    alphaMask,
    width: SAMPLE_W,
    height: SAMPLE_H,
  };
}
