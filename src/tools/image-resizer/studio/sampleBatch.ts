/**
 * Generates 3 crisp sample photos with distinct aspect ratios (16:9 landscape,
 * 1:1 square product, 2:3 vertical poster) locally inside the browser so users
 * can immediately test aspect-ratio lock, batch presets, live compare, and ZIP.
 */

function canvasToFile(
  canvas: HTMLCanvasElement,
  fileName: string,
  mime: 'image/jpeg' | 'image/png',
  quality?: number,
): Promise<File> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error(`Failed to render sample image ${fileName}`));
          return;
        }
        resolve(new File([blob], fileName, { type: mime }));
      },
      mime,
      quality,
    );
  });
}

async function createLandscapeSample(): Promise<File> {
  const w = 1600;
  const h = 900;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
  sky.addColorStop(0, '#0b1e3b');
  sky.addColorStop(0.55, '#1e4e8c');
  sky.addColorStop(1, '#93c5fd');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft sunlit glow
  const glow = ctx.createRadialGradient(w * 0.72, h * 0.36, 20, w * 0.72, h * 0.36, 360);
  glow.addColorStop(0, 'rgba(255,251,235,0.95)');
  glow.addColorStop(0.4, 'rgba(254,240,138,0.35)');
  glow.addColorStop(1, 'rgba(254,240,138,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Distant mountain range
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.68);
  ctx.lineTo(w * 0.18, h * 0.43);
  ctx.lineTo(w * 0.34, h * 0.56);
  ctx.lineTo(w * 0.54, h * 0.35);
  ctx.lineTo(w * 0.74, h * 0.54);
  ctx.lineTo(w * 0.89, h * 0.41);
  ctx.lineTo(w, h * 0.58);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Foreground ridge
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.74);
  ctx.lineTo(w * 0.25, h * 0.6);
  ctx.lineTo(w * 0.5, h * 0.72);
  ctx.lineTo(w * 0.78, h * 0.58);
  ctx.lineTo(w, h * 0.7);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Subtle mirror lake
  const lake = ctx.createLinearGradient(0, h * 0.76, 0, h);
  lake.addColorStop(0, 'rgba(30,58,138,0.75)');
  lake.addColorStop(1, 'rgba(7,15,32,0.96)');
  ctx.fillStyle = lake;
  ctx.fillRect(0, h * 0.76, w, h * 0.24);

  // Crisp editorial label & crop frame marks
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  ctx.fillStyle = 'rgba(248,250,252,0.92)';
  ctx.font = '700 42px system-ui, sans-serif';
  ctx.fillText('Alpine Horizon · 16:9 Wide', 84, h - 98);
  ctx.fillStyle = 'rgba(186,230,253,0.9)';
  ctx.font = '500 24px system-ui, sans-serif';
  ctx.fillText('1600 × 900 px · Sample Landscape Photo', 84, h - 62);

  return canvasToFile(canvas, 'alpine-landscape-1600x900.jpg', 'image/jpeg', 0.94);
}

async function createSquareProductSample(): Promise<File> {
  const size = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#f8fafc');
  bg.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Studio grid
  ctx.strokeStyle = 'rgba(100,116,139,0.14)';
  ctx.lineWidth = 1;
  for (let p = 0; p <= size; p += 60) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Soft studio plinth shadow
  ctx.fillStyle = 'rgba(15,23,42,0.11)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.72, 260, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ceramic studio vessel
  const vessel = ctx.createLinearGradient(size * 0.32, 0, size * 0.68, 0);
  vessel.addColorStop(0, '#0f172a');
  vessel.addColorStop(0.32, '#334155');
  vessel.addColorStop(0.6, '#1e293b');
  vessel.addColorStop(1, '#020617');
  ctx.fillStyle = vessel;
  ctx.beginPath();
  ctx.roundRect(size * 0.34, size * 0.33, size * 0.32, size * 0.38, [46, 46, 90, 90]);
  ctx.fill();

  // Neck rim highlight
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.33, size * 0.16, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.33, size * 0.125, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Typography
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.font = '800 54px system-ui, sans-serif';
  ctx.fillText('Ceramic Edition', size * 0.5, 160);
  ctx.fillStyle = '#0369a1';
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('1200 × 1200 px · 1:1 Square Product Shot', size * 0.5, 208);

  return canvasToFile(canvas, 'ceramic-product-1200x1200.png', 'image/png');
}

async function createPortraitPosterSample(): Promise<File> {
  const w = 900;
  const h = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#1e1b4b');
  grad.addColorStop(0.55, '#0f172a');
  grad.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Geometric architectural arch
  ctx.fillStyle = 'rgba(56,189,248,0.16)';
  ctx.beginPath();
  ctx.roundRect(130, 170, w - 260, 740, [320, 320, 24, 24]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(186,230,253,0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(156, 196, w - 312, 688, [294, 294, 18, 18]);
  ctx.stroke();

  // Rising sun disc inside arch
  const disc = ctx.createLinearGradient(0, 340, 0, 680);
  disc.addColorStop(0, '#f59e0b');
  disc.addColorStop(1, '#f43f5e');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(w * 0.5, 530, 165, 0, Math.PI * 2);
  ctx.fill();

  // Poster stripes
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(15,23,42,${0.25 + i * 0.1})`;
    ctx.fillRect(156, 610 + i * 32, w - 312, 14);
  }

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.font = '800 56px system-ui, sans-serif';
  ctx.fillText('METRO ARCH', w * 0.5, 1055);
  ctx.fillStyle = '#7dd3fc';
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('900 × 1350 px · 2:3 Portrait', w * 0.5, 1110);
  ctx.fillStyle = 'rgba(203,213,225,0.8)';
  ctx.font = '400 22px system-ui, sans-serif';
  ctx.fillText('Generated locally for aspect-ratio testing', w * 0.5, 1164);

  return canvasToFile(canvas, 'metro-poster-900x1350.jpg', 'image/jpeg', 0.93);
}

export async function generateSampleResizeBatch(): Promise<File[]> {
  return Promise.all([
    createLandscapeSample(),
    createSquareProductSample(),
    createPortraitPosterSample(),
  ]);
}
