import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const root = '..';
const out = (p) => {
  const f = path.join('public/assets', p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  return f;
};

// Generar una versión de alta resolución y proporciones cinematográficas del Hero
const heroSrc = path.join(root, 'HERO/hero.jpg');
await sharp(heroSrc).resize({ width: 2200, withoutEnlargement: true }).webp({ quality: 85 }).toFile(out('hero/hero-principal.webp'));

// Generar versión específica vertical para mobile
await sharp(heroSrc).resize(900, 1600, { fit: 'cover', position: 'center' }).webp({ quality: 82 }).toFile(out('hero/hero-mobile.webp'));

console.log('Hero optimized for desktop and mobile');
