// L04, обложка кодом: node episodes/L04-usa/cover_code.cjs <film> out.png [ref] → потом tools/cover_txt3.py. Красные лучи, цветные куски карты США, лицо Тома v3 на полкадра. ref — только Том на белом (референс для Grok).
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')); const path = require('path'); const fs = require('fs');
(async () => {
  const [film, out, ref] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate((ref) => { try {
    hudFrame = () => {}; const T = S0.louis + 3;
    drawCover = () => {
      const u = T - S0.louis; CAM = { x: 960, y: 540, z: 0, r: 0 }; if (DIR.louis) DIR.louis.grade = null;
      scr(() => { ctx.fillStyle = ref ? '#ffffff' : '#ffc61e'; ctx.fillRect(0, 0, W, H); if (ref) return; ctx.save(); ctx.translate(560, 360); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; ctx.fillStyle = 'rgba(255,240,140,0.8)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 2000, Math.sin(a) * 2000); ctx.lineTo(Math.cos(a + 0.157) * 2000, Math.sin(a + 0.157) * 2000); ctx.fill(); } ctx.restore();
        const sc = 19.6, P = ([lo, la]) => [560 + (lo + 97) * sc, 300 - (la - 39.5) * sc * 1.27];
        const J = window.__PCS; J.forEach(([rings, col, dx, dy, rot]) => { ctx.save(); ctx.translate(dx, dy); const pth = () => { ctx.beginPath(); rings.forEach(R => { R.forEach((q, i) => { const s = P(q); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); }); ctx.closePath(); }); }; ctx.lineJoin = 'round'; ctx.save(); ctx.translate(10, 16); pth(); ctx.strokeStyle = ctx.fillStyle = '#1a0a06'; ctx.lineWidth = 24; ctx.stroke(); ctx.fill(); ctx.restore(); pth(); ctx.strokeStyle = '#1a0a06'; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 11; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }); });
      tom(Object.assign(catPose('louis', T, u), { x: ref ? 960 : 1450, y: ref ? 1500 : 1930, s: ref ? 2.6 : 3.7, noHat: true, expr: 'shock', expr2: 'shock', ek: 1, squash: 0, tilt: 0, flip: false, look: ref ? [0, 0] : [-0.8, 0.05], point: false, vis: { open: 0.9, wid: 0.6, round: 0.9 } }));
    };
    const g = GEO; window.__PCS = []; const keys = Object.keys(g); if (ref === 'keys') return 'ERR ' + keys.join(',') + ' ' + JSON.stringify(g[keys[0]]).slice(0, 200);
    const C = { col: '#e8402e', w83: '#f58a1f', lou: '#ffffff', fl: '#ec5aa0', tex: '#2fae4a', ore: '#19a3a3', mex: '#8a4ad0', gad: '#c040a0' }; const src = g.pc || g.pieces || g;
    for (const k of ['col', 'w83', 'fl', 'tex', 'ore', 'mex', 'gad', 'lou']) { let R = src[k]; if (!R) continue; if (R.r) R = R.r; if (R.rings) R = R.rings; if (typeof R[0][0] === 'number') R = [R]; window.__PCS.push([R, k === 'lou' ? '#1f62d8' : C[k], k === 'lou' ? 0 : 0, k === 'lou' ? -34 : 0, 0]); }
    COVER_ON = true; lastFr = -1; draw(T); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n')[1]; } }, ref || '');
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
