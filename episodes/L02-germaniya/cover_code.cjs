// L02, обложка кодом: node episodes/L02-germaniya/cover_code.cjs <film> out.png → потом tools/cover_txt3.py. Красный фон с лучами, безликая марионетка на нитях, крупный Том v2.
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')); const path = require('path'); const fs = require('fs');
(async () => {
  const [film, out] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate(() => { try {
    hudFrame = () => {};
    drawCover = () => {
      const t = 25, u = t - S0.office; CAM = { x: 960, y: 540, z: 0, r: 0 };
      scr(() => { ctx.fillStyle = '#e8b41c'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(900, 460); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; ctx.fillStyle = 'rgba(255,240,150,0.6)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 1800, Math.sin(a) * 1800); ctx.lineTo(Math.cos(a + 0.14) * 1800, Math.sin(a + 0.14) * 1800); ctx.fill(); } ctx.restore();
        for (const [x0, x1, y1] of [[300, 384, 520], [430, 452, 360], [550, 528, 360], [680, 596, 520]]) pencil([[x0, -20], [x1, y1]], { w: 13, col: '#d0201a', pass2: false, gap: false });
        SHADOWMAN(490, 760, 1.95, t, { hL: [-52, -150], hR: [52, -150] }); });
      const P = Object.assign(catPose('office', t, u), { x: 1420, y: 1560, s: 3.05, expr: 'shock', expr2: 'shock', ek: 1, squash: 0, flip: false, look: [-0.8, -0.1], point: false, hand: [70, -300] }); tom(P);
    };
    COVER_ON = true; lastFr = -1; draw(25); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n')[1]; } });
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
