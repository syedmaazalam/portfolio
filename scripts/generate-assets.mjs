import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');
const portraitJpg = path.join(publicDir, 'syed-maaz-alam.jpg');

async function main() {
  // 1. Convert portrait to WebP and AVIF
  if (fs.existsSync(portraitJpg)) {
    await sharp(portraitJpg)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(publicDir, 'syed-maaz-alam.webp'));

    await sharp(portraitJpg)
      .resize({ width: 640, withoutEnlargement: true })
      .avif({ quality: 65 })
      .toFile(path.join(publicDir, 'syed-maaz-alam.avif'));

    console.log('Generated syed-maaz-alam.webp and syed-maaz-alam.avif');
  }

  // 2. Generate brand SVG icon for favicons
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2563EB"/>
        <stop offset="100%" stop-color="#0B1F3B"/>
      </linearGradient>
    </defs>
    <rect width="512" height="512" rx="112" fill="url(#g)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
      font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      font-weight="800" font-size="190" fill="#FFFFFF" letter-spacing="-6">SMA</text>
  </svg>`;

  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), iconSvg, 'utf8');

  for (const [name, size] of [
    ['favicon-16x16.png', 16],
    ['favicon-32x32.png', 32],
    ['apple-touch-icon.png', 180],
    ['android-chrome-192x192.png', 192],
    ['android-chrome-512x512.png', 512],
  ]) {
    await sharp(Buffer.from(iconSvg))
      .resize(size, size)
      .png()
      .toFile(path.join(publicDir, name));
  }
  console.log('Generated favicon set and touch icons');

  // 3. Generate 1200x630 Open Graph preview image
  const ogBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1F3B"/>
        <stop offset="60%" stop-color="#102A52"/>
        <stop offset="100%" stop-color="#1E3A8A"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <circle cx="1050" cy="120" r="240" fill="#2563EB" opacity="0.22"/>
    <circle cx="180" cy="540" r="200" fill="#60A5FA" opacity="0.14"/>
    <rect x="460" y="96" width="210" height="36" rx="18" fill="#2563EB" opacity="0.28" stroke="#60A5FA" stroke-opacity="0.5"/>
    <text x="482" y="120" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="16" font-weight="700" fill="#93C5FD">LAHORE, PAKISTAN</text>
    <text x="460" y="215" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="64" font-weight="800" fill="#FFFFFF">Syed Maaz Alam</text>
    <text x="460" y="275" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="30" font-weight="600" fill="#60A5FA">Full-Stack Web Developer</text>
    <text x="460" y="345" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" fill="#DBEAFE">Real Estate Websites · Offline-First POS · Mobile APKs</text>
    <text x="460" y="388" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="21" fill="#93C5FD">CS Student at UET Lahore · React, TypeScript &amp; Firebase</text>
    <rect x="460" y="455" width="380" height="4" rx="2" fill="#2563EB"/>
    <text x="460" y="520" font-family="monospace" font-size="22" font-weight="700" fill="#FFFFFF">https://syedmaazalam.firebaseapp.com</text>
  </svg>`;

  const composites = [];
  if (fs.existsSync(portraitJpg)) {
    const roundedMask = Buffer.from(
      `<svg width="320" height="420"><rect x="0" y="0" width="320" height="420" rx="28" ry="28" fill="#fff"/></svg>`
    );
    const portraitTile = await sharp(portraitJpg)
      .resize(320, 420, { fit: 'cover', position: 'top' })
      .composite([{ input: roundedMask, blend: 'dest-in' }])
      .png()
      .toBuffer();

    composites.push({ input: portraitTile, left: 85, top: 105 });
  }

  await sharp(Buffer.from(ogBgSvg))
    .composite(composites)
    .jpeg({ quality: 88 })
    .toFile(path.join(publicDir, 'og-image.jpg'));

  console.log('Generated 1200x630 og-image.jpg');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
