/**
 * Generates an instant, zero-upload 1200x760 sample receipt + ID demo card right
 * inside browser canvas so new visitors can test Blur Photo Studio in one click.
 * Uses purely fictional placeholder data.
 */

export async function generateSamplePrivacyPhoto(fileName: string): Promise<File> {
  const width = 1200;
  const height = 760;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize sample canvas.');
  }

  // Soft desk surface backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#dbe4f0');
  bg.addColorStop(0.5, '#e8eef5');
  bg.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Left card: Fictional ID / Membership Card
  const drawRoundedCard = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.stroke();
  };

  drawRoundedCard(70, 95, 520, 355, 24);
  const headerGrad = ctx.createLinearGradient(70, 95, 590, 175);
  headerGrad.addColorStop(0, '#0f172a');
  headerGrad.addColorStop(1, '#1d4ed8');
  ctx.fillStyle = headerGrad;
  ctx.beginPath();
  ctx.roundRect(70, 95, 520, 82, [24, 24, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('DEMO MEMBER PASS', 102, 143);
  ctx.font = '600 13px ui-monospace, monospace';
  ctx.fillStyle = '#93c5fd';
  ctx.fillText('SAMPLE ONLY · NOT REAL', 382, 142);

  // Portrait placeholder avatar inside ID card
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.roundRect(102, 204, 142, 176, 16);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(173, 266, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(173, 342, 50, 34, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#64748b';
  ctx.font = '600 13px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('FULL NAME', 270, 224);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('A. Rahman (Sample)', 270, 256);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 13px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('ID NUMBER', 270, 298);
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 23px ui-monospace, monospace';
  ctx.fillText('4920 - 8814 - 0031', 270, 328);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 13px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('PHONE', 270, 366);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px ui-monospace, monospace';
  ctx.fillText('+000 555 019 4482', 270, 394);

  // Bottom-left card: License plate demo
  drawRoundedCard(70, 488, 520, 175, 22);
  ctx.fillStyle = '#64748b';
  ctx.font = '600 14px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('TRY BLURRING THIS SAMPLE PLATE', 102, 528);
  ctx.fillStyle = '#fefce8';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(102, 548, 456, 86, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(106, 552, 46, 78);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('EX', 117, 597);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 42px ui-monospace, monospace';
  ctx.fillText('DXB  48291', 194, 606);

  // Right card: Transfer Receipt demo
  drawRoundedCard(630, 95, 500, 568, 24);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('Payment Receipt (Demo)', 668, 152);
  ctx.fillStyle = '#64748b';
  ctx.font = '500 15px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('Try Pixelate, Blur, or Solid Redact on private lines', 668, 182);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(668, 208);
  ctx.lineTo(1092, 208);
  ctx.stroke();

  const rows: Array<[string, string, string]> = [
    ['Account Number', '0084 7712 9903 1140', '#b91c1c'],
    ['Email Address', 'demo.user@example.invalid', '#1e40af'],
    ['Home Address', 'Unit 12, Sample Ave, Block B', '#0f172a'],
    ['Reference Code', 'REF-9824-XZ-2026', '#0f172a'],
    ['Total Amount', 'USD $1,480.00', '#15803d'],
  ];

  let ry = 258;
  for (const [label, value, color] of rows) {
    ctx.fillStyle = '#64748b';
    ctx.font = '600 14px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(label, 668, ry);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(668, ry + 10, 424, 46, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText(value, 686, ry + 40);
    ry += 78;
  }

  ctx.fillStyle = '#64748b';
  ctx.font = '500 13px ui-sans-serif, system-ui, sans-serif';
  ctx.fillText('Generated locally inside your browser · Fictional demo data', 668, 636);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((res) => resolve(res), 'image/png', 1),
  );
  canvas.width = 0;
  canvas.height = 0;

  if (!blob) {
    throw new Error('Could not encode sample demo image.');
  }
  return new File([blob], fileName, { type: 'image/png' });
}
