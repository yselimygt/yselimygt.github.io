// Görsellerin küçük sürümlerini üretir: public/k/<klasör>/<ad>-<genişlik>.webp
// Yeni görsel ekledikten sonra: npm run gorsel
import { mkdir, readdir, rm } from 'node:fs/promises';
import sharp from 'sharp';
await rm('public/k', { recursive: true, force: true });
const jobs = [];
for (const dir of ['works', 'shots', 'foto', 'img']) {
  await mkdir(`public/k/${dir}`, { recursive: true });
  for (const f of await readdir(`public/${dir}`)) if (f.endsWith('.webp')) jobs.push([dir, f]);
}
let n = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let j; (j = jobs.pop()); ) {
    const [dir, f] = j, src = `public/${dir}/${f}`;
    const { width } = await sharp(src).metadata();
    for (const w of [360, 720, 1100]) {
      if (width < w * 1.2) continue;
      await sharp(src).resize(w).webp({ quality: 74, effort: 5, smartSubsample: true }).toFile(`public/k/${dir}/${f.replace('.webp', `-${w}.webp`)}`);
      n++;
    }
  }
}));
await sharp('public/ysy-logo.png').resize(96, 96, { fit: 'contain', background: '#0000' }).png({ palette: true }).toFile('public/ikon.png');
console.log(`${n} küçük görsel üretildi`);
