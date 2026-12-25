// L02, обложка 2 кодом: node episodes/L02-germaniya/cover2_code.cjs <film> out.png → потом tools/cover_lines.py. Жёлтые лучи, красная Германия, 8 перечёркнутых шансов, лицо Тома v2 на полкадра.
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')); const path = require('path'); const fs = require('fs');
(async () => {
  const [film, out, ex] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  if (ex) await p.evaluate(x => { window.__EX = JSON.parse(x); }, ex);
  const r = await p.evaluate(() => { try {
    hudFrame = () => {};
    const EX = window.__EX || ['scared', { open: 0.95, wid: 0.62, round: 0.95 }]; drawCover = () => {
      const t = 25, u = t - S0.office; CAM = { x: 960, y: 540, z: 0, r: 0 };
      DIR.office.grade = null; tail2 = () => {};
      scr(() => { ctx.fillStyle = '#ffc61e'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(620, 330); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; ctx.fillStyle = 'rgba(255,240,140,0.75)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 2000, Math.sin(a) * 2000); ctx.lineTo(Math.cos(a + 0.157) * 2000, Math.sin(a + 0.157) * 2000); ctx.fill(); } ctx.restore();
        const V = MAPFLY.view({ lon: 15.4, lat: 48.6, z: 88, tilt: 0, rot: 0 });
        ctx.save(); ctx.translate(12, 16); MAPFLY.territory(V, 'GER', '#5a1a08', 1, [11, 51], { a: 0.8 }); ctx.restore(); MAPFLY.territory(V, 'GER', '#e81c10', 1, [11, 51], { a: 1 });
        for (let i = 0; i < 8; i++) { const x = 130 + (i % 4) * 205, y = 150 + Math.floor(i / 4) * 215; ell(x + 6, y + 10, 82, 82, { wash: '#3a0a04', washA: 0.5, line: false }); ell(x, y, 80, 80, { wash: '#fff8e4', washA: 1, w: 9, col: '#1a0a06' }); T_(String(i + 1), x, y + 5, 118, '#1a0a06', { w: 700 });
          for (const q of [[[-66, -62], [64, 66]], [[62, -66], [-64, 62]]]) { pencil(q.map(([a, b]) => [x + a, y + b]), { w: 22, col: '#ffffff', pass2: false, gap: false }); pencil(q.map(([a, b]) => [x + a, y + b]), { w: 14, col: '#e81c10', pass2: false, gap: false }); } } });
      tom(Object.assign(catPose('office', t, u), { x: 1440, y: 1950, s: 3.75, noHat: true, expr: EX[0], expr2: EX[0], ek: 1, squash: 0, flip: false, look: [-0.75, 0.05], point: false, vis: EX[1] }));
    };
    COVER_ON = true; lastFr = -1; draw(25); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n')[1]; } });
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
