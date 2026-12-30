/**
 * Generates 3 crisp, realistic fictional sample photos entirely inside the
 * browser via Canvas so users can test batch compression, live quality compare,
 * per-photo overrides, and ZIP export without uploading any personal files.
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

function drawNoiseTexture(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number): void {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  ctx.save();
  for (let i = 0; i < 4500; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const alpha = 0.015 + rand() * 0.03;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(15,23,42,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

async function createCoastlineSample(): Promise<File> {
  const w = 1440;
  const h = 960;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, '#0f294a');
  sky.addColorStop(0.48, '#2b6cb0');
  sky.addColorStop(0.82, '#f59e0b');
  sky.addColorStop(1, '#fed7aa');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft sun glow
  const sun = ctx.createRadialGradient(w * 0.68, h * 0.44, 18, w * 0.68, h * 0.44, 280);
  sun.addColorStop(0, 'rgba(255,251,235,0.95)');
  sun.addColorStop(0.35, 'rgba(253,224,71,0.45)');
  sun.addColorStop(1, 'rgba(251,146,60,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  // Layered distant mountains
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.58);
  ctx.lineTo(w * 0.22, h * 0.4);
  ctx.lineTo(w * 0.42, h * 0.52);
  ctx.lineTo(w * 0.62, h * 0.45);
  ctx.lineTo(w * 0.85, h * 0.55);
  ctx.lineTo(w, h * 0.44);
  ctx.lineTo(w, h * 0.66);
  ctx.lineTo(0, h * 0.66);
  ctx.closePath();
  ctx.fill();

  // Ocean gradient & shimmer lines
  const sea = ctx.createLinearGradient(0, h * 0.58, 0, h);
  sea.addColorStop(0, '#1e40af');
  sea.addColorStop(0.4, '#0c4a6e');
  sea.addColorStop(1, '#082f49');
  ctx.fillStyle = sea;
  ctx.fillRect(0, h * 0.58, w, h * 0.42);

  for (let i = 0; i < 65; i++) {
    const y = h * 0.6 + (i / 65) * h * 0.36;
    const width = 90 + (i % 7) * 58;
    const x = w * 0.68 - width * 0.5 + Math.sin(i * 1.4) * 55;
    ctx.fillStyle = `rgba(254, 215, 170, ${0.09 + (1 - i / 65) * 0.26})`;
    ctx.fillRect(x, y, width, 3 + (i % 3));
  }

  // Photographic grain so compression savings match real camera JPEGs
  drawNoiseTexture(ctx, w, h, 4219);

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('Coastal Horizon · Sample Camera Photo', 64, h - 62);
  ctx.font = '400 20px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(226,232,240,0.8)';
  ctx.fillText('1440×960 · Generated locally for batch compression testing', 64, h - 30);

  return canvasToFile(canvas, 'coastal-sunset-photo.jpg', 'image/jpeg', 0.96);
}

async function createProductCardSample(): Promise<File> {
  const w = 1280;
  const h = 900;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#f1f5f9');
  bg.addColorStop(1, '#dbeafe');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(148,163,184,0.22)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Minimalist studio watch illustration
  ctx.save();
  ctx.translate(w * 0.34, h * 0.5);
  ctx.fillStyle = 'rgba(15,23,42,0.12)';
  ctx.beginPath();
  ctx.ellipse(0, 175, 165, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(-48, -250, 96, 175, 18);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(-48, 75, 96, 175, 18);
  ctx.fill();

  const bezel = ctx.createLinearGradient(-150, -150, 150, 150);
  bezel.addColorStop(0, '#94a3b8');
  bezel.addColorStop(0.5, '#f8fafc');
  bezel.addColorStop(1, '#475569');
  ctx.fillStyle = bezel;
  ctx.beginPath();
  ctx.arc(0, 0, 148, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, 0, 130, 0, Math.PI * 2);
  ctx.fill();

  // Dial ticks
  ctx.strokeStyle = '#e2e8f0';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.lineWidth = i % 3 === 0 ? 5 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 102, Math.sin(a) * 102);
    ctx.lineTo(Math.cos(a) * 118, Math.sin(a) * 118);
    ctx.stroke();
  }
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-42, -52);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(68, -28);
  ctx.stroke();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-22, 12);
  ctx.lineTo(28, 74);
  ctx.stroke();
  ctx.restore();

  // Crisp editorial typography
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 62px system-ui, sans-serif';
  ctx.fillText('Studio Series 04', w * 0.56, h * 0.41);
  ctx.fillStyle = '#334155';
  ctx.font = '400 28px system-ui, sans-serif';
  ctx.fillText('Product Catalog Thumbnail', w * 0.56, h * 0.48);
  ctx.fillStyle = '#2563eb';
  ctx.font = '600 24px system-ui, sans-serif';
  ctx.fillText('Try converting JPG/PNG → WebP', w * 0.56, h * 0.55);

  return canvasToFile(canvas, 'product-watch-catalog.png', 'image/png');
}

async function createUiScreenshotSample(): Promise<File> {
  const w = 1360;
  const h = 880;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(70, 66, w - 140, h - 132, 22);
  ctx.fill();

  ctx.fillStyle = '#334155';
  ctx.fillRect(70, 66, w - 140, 62);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 24px system-ui, sans-serif';
  ctx.fillText('Analytics Overview · UI Screenshot (Sample)', 110, 106);

  // Metric cards
  const metrics = [
    ['Monthly Views', '128,420', '#38bdf8'],
    ['Avg. Load Time', '0.84 s', '#34d399'],
    ['Saved Bandwidth', '68.4 GB', '#a78bfa'],
  ];
  metrics.forEach(([label, val, color], i) => {
    const x = 110 + i * 380;
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(x, 168, 350, 140, 14);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 20px system-ui, sans-serif';
    ctx.fillText(label, x + 28, 214);
    ctx.fillStyle = color;
    ctx.font = '700 44px system-ui, sans-serif';
    ctx.fillText(val, x + 28, 274);
  });

  // Bar chart
  const bars = [42, 68, 55, 84, 72, 95, 63, 88, 91, 76, 98, 79];
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(110, 344, w - 220, 410, 14);
  ctx.fill();
  bars.forEach((pct, i) => {
    const bx = 158 + i * 86;
    const bh = (pct / 100) * 300;
    const grad = ctx.createLinearGradient(0, 700 - bh, 0, 700);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(bx, 700 - bh, 52, bh, 8);
    ctx.fill();
  });

  drawNoiseTexture(ctx, w, h, 887);

  return canvasToFile(canvas, 'analytics-ui-screenshot.jpg', 'image/jpeg', 0.94);
}

export async function generateSampleCompressionBatch(): Promise<File[]> {
  return Promise.all([
    createCoastlineSample(),
    createProductCardSample(),
    createUiScreenshotSample(),
  ]);
}
