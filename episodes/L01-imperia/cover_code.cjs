// L01, обложка «по коду» (1280×720 после tools/cover_txt.py): node episodes/L01-imperia/cover_code.cjs build/L01-imperia/film out.png 0
// Обложка B кодом: вагон-кабинет в полумраке, тарелка-империя в 8 светящихся трещинах начинает разлетаться, крупный Том в шоке справа.
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')); const path = require('path'); const fs = require('fs');
(async () => {
  const [film, out, shs] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate((sh) => { try {
    hudFrame = () => {};
    drawCover = () => {
      const t = 412.6, u = t - S0.finale; CAM = { x: 960, y: 540, z: 0.06, r: 0 };
      const P = Object.assign(catPose('finale', t, u), { x: 1530, y: 1240, s: 1.7, expr: 'shock', expr2: 'shock', ek: 1, squash: 0, flip: true, look: [-0.85, -0.15], point: false, hand: [58, -326] });
      L1wagon(t, () => tom(P), { people: false, tab: { plate: false }, tx: 1530 });
      scr(() => {
        ctx.save(); const gd = ctx.createLinearGradient(0, 0, W, 0); gd.addColorStop(0, 'rgba(6,4,10,0.66)'); gd.addColorStop(0.55, 'rgba(6,4,10,0.45)'); gd.addColorStop(0.72, 'rgba(6,4,10,0.05)'); gd.addColorStop(1, 'rgba(6,4,10,0.2)'); ctx.fillStyle = gd; ctx.fillRect(0, 0, W, H);
        const cx = 820, cy = 735, R = 238, gl = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 2.1); gl.addColorStop(0, 'rgba(255,170,60,0.55)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(cx + 14, cy + R + 40, R * 0.8, 22, 0, 0, 6.3); ctx.fill(); ctx.restore();
        plateArt(cx, cy, R, 8, { grow: 1, hiAll: true, shatter: sh, rot: -0.05 });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (const c of plateCracks()) for (const [w, col, op] of [[R * 0.13, 'rgba(255,110,20,0.4)', 'lighter'], [R * 0.05, '#2a0e08', 'source-over'], [R * 0.022, '#ff9a1a', 'source-over'], [R * 0.008, '#fff2a0', 'source-over']]) { ctx.globalCompositeOperation = op;
          ctx.lineWidth = w; ctx.strokeStyle = col; ctx.beginPath(); c.P.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * R, cy + y * R) : ctx.moveTo(cx + x * R, cy + y * R)); ctx.stroke();
          ctx.lineWidth = w * 0.5; ctx.beginPath(); c.br.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * R, cy + y * R) : ctx.moveTo(cx + x * R, cy + y * R)); ctx.stroke(); }
        ctx.restore();
        const r = rng(5); ctx.save(); ctx.fillStyle = '#f2ede2'; ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 3;            // мелкие осколки
        for (let i = 0; i < 0; i++) { const a = r() * 6.28, d = R * (1.15 + r() * 0.5), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9, s = 10 + r() * 16; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.8, y + s * 0.3); ctx.lineTo(x - s * 0.5, y + s * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        ctx.restore();
      });
    };
    COVER_ON = true; lastFr = -1; draw(412.6); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n')[1]; } }, +(shs || 0.1));
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
