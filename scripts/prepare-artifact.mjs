// Copies ./out to ./preview-artifact with paths the artifact host accepts:
// top-level names starting with "_" are reserved there, so /_next/ becomes /nx/.
// Also adds extension-less copies of each page so /about resolves.
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const src = 'out', dst = 'preview-artifact';
rmSync(dst, { recursive: true, force: true });
cpSync(src, dst, { recursive: true });
renameSync(join(dst, '_next'), join(dst, 'nx'));
for (const f of readdirSync(dst)) if (f.startsWith('_')) rmSync(join(dst, f), { recursive: true, force: true });

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const text = /\.(html|txt|js|css|json|xml)$/;
for (const f of walk(dst)) {
  if (!text.test(f)) continue;
  const s = readFileSync(f, 'utf8');
  // The host rejects literal U+FFFD; inside JS strings the escape is identical.
  let t = s.split('/_next/').join('/nx/');
  if (f.endsWith('.js')) t = t.split('\uFFFD').join('\\uFFFD');
  if (t !== s) writeFileSync(f, t);
}
const map = {};
for (const f of walk(dst)) {
  const p = relative(dst, f);
  if (p === 'index.html') continue;
  map[p] = p;
  if (p.endsWith('.html') && p !== '404.html') map[p.slice(0, -5)] = { from: p, contentType: 'text/html' };
}
writeFileSync('preview-files.json', JSON.stringify(map));
console.log(Object.keys(map).length, 'files mapped');
