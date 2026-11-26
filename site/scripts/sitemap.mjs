// Gera sitemap.xml e robots.txt a partir dos dados centrais (roda antes do build).
import fs from 'fs'
const SITE = 'https://www.estanciadasbromelias.com.br'
const src = fs.readFileSync('src/data/lotes.ts', 'utf8')
const ids = [...src.matchAll(/id: '(lote-\d+)'/g)].map((m) => m[1])
const paths = ['/', '/lotes', '/experiencia', '/localizacao', '/contato', ...ids.map((i) => `/lotes/${i}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc><changefreq>weekly</changefreq><priority>${p === '/' ? '1.0' : p.startsWith('/lotes/') ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync('public/sitemap.xml', xml)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log('sitemap:', paths.length, 'urls')
