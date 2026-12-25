// L03, обложка кодом: node episodes/L03-koreya/cover_code.cjs <film> out.png → потом tools/cover_lines.py. Жёлтые лучи, красная Германия, 8 перечёркнутых шансов, лицо Тома v2 на полкадра.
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
      const t = 26, u = t - S0.shop; CAM = { x: 960, y: 540, z: 0, r: 0 };
      if (DIR.shop) DIR.shop.grade = null; tail2 = () => {};
      scr(() => { ctx.fillStyle = '#ffc61e'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(520, 330); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; ctx.fillStyle = 'rgba(255,240,140,0.8)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 2000, Math.sin(a) * 2000); ctx.lineTo(Math.cos(a + 0.157) * 2000, Math.sin(a + 0.157) * 2000); ctx.fill(); } ctx.restore();
        const V = MAPFLY.view({ lon: 131.9, lat: 36.2, z: 118, tilt: 0, rot: 0 }), cy = V.P([127, 38])[1];
        for (const [q, col, dy] of [[1, '#e81c10', -34], [0, '#1f62d8', 34]]) { ctx.save(); ctx.beginPath(); if (q) ctx.rect(-10, -400, W, cy + 400); else ctx.rect(-10, cy, W, 2000); ctx.translate(0, dy); ctx.clip();
          const pth = () => { ctx.beginPath(); GEO.prov.forEach(g => g[2].forEach(r => { r.forEach((p, i) => { const P = V.P(p); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }); ctx.closePath(); })); };
          ctx.lineJoin = 'round'; pth(); ctx.strokeStyle = '#1a0a06'; ctx.lineWidth = 26; ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 13; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
        scissors(1080, cy, 2.6, Math.PI, 0.16); });
      tom(Object.assign(catPose('shop', t, u), { x: 1450, y: 1950, s: 3.75, noHat: true, expr: EX[0], expr2: EX[0], ek: 1, squash: 0, flip: false, look: [-0.75, 0.05], point: false, vis: EX[1] }));
    };
    COVER_ON = true; lastFr = -1; draw(26); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n')[1]; } });
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
