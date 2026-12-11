// 공개된(date <= 지금) 글로 public/sitemap-info.xml 을 다시 만든다. astro build 전에 실행.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const DIR = new URL('../src/content/posts/', import.meta.url);
const now = Date.now();
const rows = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(new URL(file, DIR), 'utf8');
  const m = text.match(/^date:\s*["']?([0-9T:\-.+Z]+)/m);
  if (!m) continue;
  const date = new Date(m[1]);
  if (date.valueOf() > now) continue;
  rows.push({ slug: file.replace(/\.md$/, ''), lastmod: date.toISOString().slice(0, 10) });
}
rows.sort((a, b) => b.lastmod.localeCompare(a.lastmod));
const latest = rows[0]?.lastmod ?? new Date().toISOString().slice(0, 10);
const url = (loc, lastmod, freq, pri) =>
  `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  url('https://vpn.adbles.com/info/', latest, 'daily', '0.8'),
  ...rows.map((r) => url(`https://vpn.adbles.com/info/${r.slug}/`, r.lastmod, 'monthly', '0.7')),
  '</urlset>',
  '',
].join('\n');
writeFileSync(new URL('../public/sitemap-info.xml', import.meta.url), xml);
console.log('sitemap-info', rows.length);
