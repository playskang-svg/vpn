// 메인 dist/sitemap.xml(정적 72개)에 info 글 전체를 합쳐 하나로 만든다.
// info 빌드 뒤 실행: dist/sitemap.xml 과 info/public/sitemap-info.xml 을 읽어 union 을 쓴다.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const mainPath = new URL('../dist/sitemap.xml', import.meta.url);
const infoPath = new URL('../info/public/sitemap-info.xml', import.meta.url);
if (!existsSync(mainPath) || !existsSync(infoPath)) {
  console.warn('merge-sitemap: 입력 파일이 없어 건너뜀');
  process.exit(0);
}
const parse = (xml) => {
  const rows = new Map();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (loc) rows.set(loc, m[0]);
  }
  return rows;
};
const merged = parse(readFileSync(infoPath, 'utf8'));
for (const [loc, row] of parse(readFileSync(mainPath, 'utf8'))) {
  if (!merged.has(loc)) merged.set(loc, row);
}
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...merged.values(),
  '</urlset>',
  '',
].join('\n');
writeFileSync(mainPath, xml);
console.log('merge-sitemap', merged.size);
