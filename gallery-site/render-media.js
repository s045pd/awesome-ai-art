#!/usr/bin/env node
/* Renders docs/media/* from the shaders, so the README always shows what the code really draws.
   Needs playwright (chromium), ffmpeg with libwebp, and a finished `python gallery-site/build.py`.
   Usage: node gallery-site/render-media.js [stills|hero|all] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'docs/media'), what = process.argv[2] || 'all';
const styles = JSON.parse(fs.readFileSync(path.join(ROOT, 'shaders/styles.json'))), N = styles.length;
const glsl = Object.fromEntries(fs.readdirSync(path.join(ROOT, 'shaders')).filter(f => f.endsWith('.glsl')).map(f => [f.slice(0, -5), fs.readFileSync(path.join(ROOT, 'shaders', f), 'utf8')]));
const count = fs.readFileSync(path.join(ROOT, 'styles.jsonl'), 'utf8').split('\n').filter(l => l.trim()).length.toLocaleString('en-US');
const mid = (N - 1) / 2, WEIGHT = styles.map((_, i) => 1.28 - .62 * (Math.abs(i - mid) / mid) ** 1.6);
const edges = w => { const s = w.reduce((a, b) => a + b); let x = 0; return [0, ...w.map(v => (x += v / s))]; };
const only = i => styles.map((_, k) => k === i ? 1 : 0);
const lead = i => styles.map((_, k) => k === i ? 100 : 1.4);
const ff = a => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);

async function studio(w, h, dpr = 1) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  const font = fs.readFileSync(path.join(__dirname, 'fonts/archivo.woff2')).toString('base64');
  await p.setContent(`<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900;font-stretch:62% 125%}body{margin:0;background:#fff;color:#121212;font-family:Archivo}canvas{display:block}</style><div id="top"></div><canvas id="c"></canvas>`);
  await p.evaluate(() => { window.__CAPTURE = 1; });
  for (const f of ['teapot-data.js', 'teapot.js']) await p.addScriptTag({ path: path.join(__dirname, f) });
  await p.evaluate(async ([ids, g]) => { await document.fonts.load('900 40px Archivo'); window.T = createTeapot(document.getElementById('c'), ids, g); await new Promise(r => setTimeout(r, 150)); }, [styles.map(s => s.id), glsl]);
  const shoot = async (o, file) => fs.writeFileSync(file, Buffer.from((await p.evaluate(o => { T.resize(o.w, o.h); T.render(o); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, o)), 'base64'));
  return { b, p, shoot };
}

async function stills() {
  const { b, p, shoot } = await studio(1280, 640), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pot-')), f = path.join(tmp, 'x.png');
  for (let i = 0; i < N; i++) {
    await shoot({ w: 960, h: 640, unit: 1.15, yaw: .38, pitch: .2, time: 2.3, edges: edges(only(i)) }, f);
    ff(['-i', f, '-vf', 'scale=720:-1:flags=lanczos', '-q:v', '4', path.join(OUT, `style-${styles[i].id}.jpg`)]);
  }
  await shoot({ w: 2000, h: 800, unit: 1.4, yaw: .3, pitch: .2, time: 2.3, edges: edges(WEIGHT) }, f);
  ff(['-i', f, '-q:v', '4', path.join(OUT, 'hero.jpg')]);
  await p.evaluate(([o, n]) => {
    document.getElementById('top').innerHTML = `<div style="height:170px;box-sizing:border-box;padding:0 48px;display:flex;align-items:center;justify-content:space-between"><b style="font-size:58px;line-height:1.02;letter-spacing:-.02em;font-weight:800">${n} art references<br>you can rebuild in code</b><b style="font-size:26px;font-stretch:112%;font-weight:800;align-self:flex-end;padding-bottom:30px">awesome-ai-art</b></div>`;
    T.resize(o.w, o.h); T.render(o);
  }, [{ w: 1280, h: 470, unit: .84, yaw: .3, pitch: .2, time: 2.3, edges: edges(WEIGHT) }, count]);
  await p.screenshot({ path: f }); ff(['-i', f, '-q:v', '2', path.join(OUT, 'social-preview.jpg')]);
  await b.close();
}

async function hero() {
  const W = 1200, H = 500, FPS = 14, HOLD = 15;
  const show = ['print-halftone-dither', 'motion-graphics-ads', 'landing-portfolio-showcase', 'retro-os-pixel', 'webgl-shaders-3d', 'isometric-miniature-toon'].map(id => styles.findIndex(s => s.id === id));
  const plan = [...Array(24).fill(WEIGHT), ...show.flatMap(i => Array(HOLD).fill(lead(i))), ...Array(14).fill(WEIGHT)], total = plan.length;
  const norm = w => { const s = w.reduce((a, b) => a + b); return w.map(v => v / s); };
  let cur = norm(WEIGHT); const frames = plan.map(t => { const n = norm(t); cur = cur.map((v, i) => v + (n[i] - v) * .36); return edges(cur); });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pot-')), LANES = 3;
  await Promise.all(Array.from({ length: LANES }, async (_, l) => {
    const { b, shoot } = await studio(W, H);
    for (let k = l; k < total; k += LANES) await shoot({ w: W, h: H, unit: .92, yaw: .22 + Math.sin(k / total * 2 * Math.PI) * .42, pitch: .2, time: 2 + k / FPS, edges: frames[k] }, path.join(tmp, String(k).padStart(4, '0') + '.png'));
    await b.close();
  }));
  ff(['-framerate', String(FPS), '-i', path.join(tmp, '%04d.png'), '-c:v', 'libwebp_anim', '-loop', '0', '-q:v', '52', '-compression_level', '4', path.join(OUT, 'hero.webp')]);
  console.log('hero.webp', (fs.statSync(path.join(OUT, 'hero.webp')).size / 1e6).toFixed(1) + ' MB', total + ' frames', tmp);
}
fs.mkdirSync(OUT, { recursive: true });
Promise.all([what !== 'hero' && stills(), what !== 'stills' && hero()]).catch(e => { console.error(e); process.exit(1); });
