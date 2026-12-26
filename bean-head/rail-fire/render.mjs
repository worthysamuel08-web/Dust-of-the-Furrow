// node bean-head/rail-fire/render.mjs <outDir> [width=540] [fps=24] [times "0.5,2" | "part/of", e.g. "0/3"]   Skips frames that already exist.  FILM=golf picks another film folder.
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [,, dir, w = '540', fps = '24', sel = '0/1'] = process.argv, root = process.cwd(), T = { '.js': 'text/javascript', '.html': 'text/html' };
fs.mkdirSync(dir, { recursive: true });
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(root + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let code = 0;
try {
  const pg = await b.newPage(); let bad; const err = new Promise((_, j) => { bad = j; }); err.catch(() => {}); pg.on('pageerror', bad); pg.on('console', (m) => { if (m.type() === 'error') console.log('page:', m.text().slice(0, 500)); });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/bean-head/${process.env.FILM || "rail-fire"}/index.html?w=${w}&scene=${process.env.SCENE || 1}`); await Promise.race([err, pg.waitForFunction(() => window.ready, null, { timeout: 120000 })]);
  const D = await pg.evaluate(() => window.DUR), jobs = [];
  if (sel.includes('/')) { const [a, n] = sel.split('/').map(Number); for (let f = a; f < Math.round(D * fps); f += n) jobs.push([f / fps, `f${String(f).padStart(4, '0')}.jpg`]); } else for (const t of sel.split(',')) jobs.push([+t, `t${(+t).toFixed(2)}.jpg`]);
  const t0 = Date.now(); let n = 0;
  for (const [t, f] of jobs) { const p = path.join(dir, f); if (sel.includes('/') && fs.existsSync(p)) continue; const d = await pg.evaluate((x) => window.renderAt(x), t); fs.writeFileSync(p + '.tmp', Buffer.from(d.split(',')[1], 'base64')); fs.renameSync(p + '.tmp', p); n++; }
  console.log(`${n} frames, ${((Date.now() - t0) / 1000 / Math.max(1, n)).toFixed(2)} s each`);
} catch (e) { console.error(e); code = 1; } finally { await b.close(); srv.close(); }
process.exit(code);
