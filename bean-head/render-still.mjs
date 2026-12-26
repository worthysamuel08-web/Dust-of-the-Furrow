// Usage: node bean-head/render-still.mjs [output.png]   (run from the repo root, after npm install)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = process.cwd(), out = process.argv[2] || 'out/bean-head-still.png', TYPE = { '.js': 'text/javascript', '.html': 'text/html' };
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(root + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': TYPE[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let ok = true;
try {
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  let fail; const failed = new Promise((_, j) => { fail = j; }); failed.catch(() => {});
  pg.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log('page:', m.text().slice(0, 600))); pg.on('pageerror', (e) => fail(e));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/bean-head/index.html`);
  await Promise.race([failed, pg.waitForFunction(() => window.ready || window.err, null, { timeout: 400000 })]);
  const e = await pg.evaluate(() => window.err); if (e) throw new Error(e);
  const d = await pg.evaluate(() => document.getElementById('c').toDataURL('image/png'));
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out);
} catch (e) { ok = false; console.error(e); } finally { await b.close(); srv.close(); }
process.exit(ok ? 0 : 1);
