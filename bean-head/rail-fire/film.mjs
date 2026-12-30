// node bean-head/rail-fire/film.mjs <outDir> [width=540] [fps=30] [times "0.5,2" in film seconds | "part/of"]   The whole film on the final voices (clock.json). Skips frames that already exist.  FILM=golf picks another film folder.
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [,, dir, w = '540', fps = '30', sel = '0/1'] = process.argv, root = process.cwd(), F = process.env.FILM || 'rail-fire', T = { '.js': 'text/javascript', '.html': 'text/html' };
fs.mkdirSync(dir, { recursive: true });
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(root + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let code = 0;
try {
  const pg = await b.newPage(); let bad, lost = false; const err = new Promise((_, j) => { bad = j; }); err.catch(() => {}); pg.on('pageerror', bad); pg.on('console', (m) => { if (/Context Lost|Shader Error/i.test(m.text())) lost = true; if (m.type() === 'error') console.log('page:', m.text().slice(0, 500)); });
  const C = JSON.parse(fs.readFileSync(`bean-head/${F}/clock.json`)), D = C.at(-1).end, jobs = [], cp = `bean-head/${F}/captions.json`, caps = fs.existsSync(cp) ? JSON.parse(fs.readFileSync(cp)) : null, tp = `bean-head/${F}/talk.json`, talk = fs.existsSync(tp) ? JSON.parse(fs.readFileSync(tp)) : null, mouth = (x) => { const l = talk && talk.find((q) => x >= q.start && x < q.end); return l ? [l.name, l.open[Math.min(l.open.length - 1, Math.floor((x - l.start) / .04))]] : [null, 0]; };
  const at = (x) => { const c = C.find((q) => x < q.end - 1e-6) || C.at(-1), i = Math.min(c.t.length - 1.001, Math.max(0, (x - c.start) / c.step)), j = Math.floor(i); return [c.scene, c.t[j] + (c.t[j + 1] - c.t[j]) * (i - j)]; };
  let on = 0; const load = async (n) => { on = n; await pg.goto(`http://127.0.0.1:${srv.address().port}/bean-head/${F}/index.html?w=${w}&scene=${n}`); await Promise.race([err, pg.waitForFunction(() => window.ready, null, { timeout: 120000 })]); };
  if (sel.includes('/')) { const [a, n] = sel.split('/').map(Number); for (let f = a; f < Math.round(D * fps); f += n) jobs.push([f / fps, `f${String(f).padStart(4, '0')}.jpg`]); } else for (const t of sel.split(',')) jobs.push([+t, `t${(+t).toFixed(2).padStart(5, '0')}.jpg`]);
  const t0 = Date.now(); let n = 0;
  for (const [t, f] of jobs) { const p = path.join(dir, f); if (sel.includes('/') && fs.existsSync(p)) continue; const [sc, lt] = at(t); if (sc !== on) await load(sc); let d; for (let k = 0; ; k++) { lost = false; d = await pg.evaluate(([x, ft, caps, m]) => { window.FILM = caps && { t: ft, caps, who: m[0], open: m[1] }; return window.renderAt(x); }, [lt, t, caps, mouth(t)]); await new Promise((r) => setTimeout(r, 30)); if (!lost) break; if (k > 3) throw new Error('graphics context keeps getting lost at ' + t); console.log('graphics context lost at', t, '- reloading'); await load(sc); } /* a lost context would silently draw black frames */ fs.writeFileSync(p + '.tmp', Buffer.from(d.split(',')[1], 'base64')); fs.renameSync(p + '.tmp', p); n++; }
  console.log(`${n} frames, ${((Date.now() - t0) / 1000 / Math.max(1, n)).toFixed(2)} s each`);
} catch (e) { console.error(e); code = 1; } finally { await b.close(); srv.close(); }
process.exit(code);
