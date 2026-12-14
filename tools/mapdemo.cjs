// Стенд для карты-полёта без озвучки: node tools/mapdemo.cjs <эп> <demo.js> <папка> t1 t2 …  (или --mp4 <сек> — короткий ролик без звука)
// Страница = engine.js + core.js + globe.js + mapfly.js + episodes/<эп>/geo.js + demo.js (в нём function demo(t)).
const puppeteer = require('puppeteer-core'); const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
(async () => {
  const [ep, demo, outDir, ...rest] = process.argv.slice(2); const R = path.resolve(__dirname, '..'), F = path.resolve(outDir, 'page'); fs.mkdirSync(F, { recursive: true });
  for (const f of ['engine.js', 'core.js', 'globe.js', 'mapfly.js']) fs.copyFileSync(`${R}/engine/${f}`, `${F}/${f}`);
  for (const f of fs.readdirSync(`${R}/assets/fonts`)) fs.copyFileSync(`${R}/assets/fonts/${f}`, `${F}/${f}`);
  fs.copyFileSync(`${R}/episodes/${ep}/geo.js`, `${F}/geo.js`); fs.copyFileSync(path.resolve(demo), `${F}/demo.js`);
  fs.writeFileSync(`${F}/index.html`, `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:'Hand';src:url('Caveat.ttf')}@font-face{font-family:'Osw';src:url('Oswald600.ttf');font-weight:100 900}html,body{margin:0}</style></head><body>
<div style="font:20px Hand;position:absolute;left:-999px">Том</div><div style="font:600 20px Osw;position:absolute;left:-999px">ТОМ</div><canvas id="c" width="1080" height="1920"></canvas>
<script>var SC=[], DUR=99;</script><script src="engine.js"></script><script src="core.js"></script><script src="globe.js"></script><script src="mapfly.js"></script><script src="geo.js"></script>
<script>function scr(fn){ctx.save();ctx.setTransform(1,0,0,1,0,0);const pS=S;S=1;fn();S=pS;ctx.restore();}</script><script src="demo.js"></script>
<script>function draw(t){FRAME=Math.floor(t*15+1e-6);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);S=1;SS.length=0;demo(t);out.setTransform(1,0,0,1,0,0);out.fillStyle='#000';out.fillRect(0,0,W,H);out.drawImage(ink,0,0);}</script></body></html>`);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('file://' + F + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 500));
  const shot = async (t, file) => { const r = await p.evaluate(t => { try { const t0 = performance.now(); draw(t); return { ms: performance.now() - t0, url: document.getElementById('c').toDataURL('image/jpeg', 0.9) }; } catch (e) { return { err: e.stack }; } }, t);
    if (r.err) { console.log('ERR t=' + t, r.err.split('\n').slice(0, 3).join(' | ')); return 0; } fs.writeFileSync(file, Buffer.from(r.url.split(',')[1], 'base64')); return r.ms; };
  if (rest[0] === '--mp4') { const dur = +rest[1], fd = path.resolve(outDir, 'fr'); fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd); let mx = 0;
    for (let i = 0; i < Math.round(dur * 30); i++) mx = Math.max(mx, await shot(i / 30, `${fd}/${String(i).padStart(5, '0')}.jpg`));
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', '30', '-i', `${fd}/%05d.jpg`, '-vf', 'scale=720:1280', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', path.resolve(outDir, 'demo.mp4')]); console.log('mp4 ok, макс мс/кадр', Math.round(mx));
  } else { const files = []; let mx = 0; for (const t of rest.map(Number)) { const f = path.resolve(outDir, `t${t.toFixed(2)}.jpg`); mx = Math.max(mx, await shot(t, f)); files.push(f); }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...files.flatMap(f => ['-i', f]), '-filter_complex', files.map((_, i) => `[${i}]scale=360:640[v${i}]`).join(';') + ';' + files.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${files.length}:layout=` + files.map((_, i) => `${(i % 4) * 360}_${Math.floor(i / 4) * 640}`).join('|'), path.resolve(outDir, 'sheet.jpg')]); console.log('sheet ok, макс мс/кадр', Math.round(mx)); }
  await b.close();
})();
