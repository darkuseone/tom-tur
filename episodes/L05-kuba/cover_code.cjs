// L05, обложка кодом: node episodes/L05-kuba/cover_code.cjs <film> out.png → потом tools/cover_txt3.py.
// Приём — перетягивание: синий и красный рукава тянут жёлтую Кубу в разные стороны, Том-портье на полкадра.
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')); const path = require('path'); const fs = require('fs');
(async () => {
  const [film, out] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate(() => { try {
    hudFrame = () => {}; const T = S0.answer + 3;
    drawCover = () => {
      CAM = { x: 960, y: 540, z: 0, r: 0 }; if (DIR.answer) DIR.answer.grade = null;
      scr(() => {
        burst(480, 300, '#ff8ac0', '#d8186e', 20, 0.1, 0.35);
        const V = (lo, la) => { const x = (lo + 79.6) * 86, y = -(la - 21.7) * 104, c = Math.cos(-0.16), d = Math.sin(-0.16); return [486 + x * c - y * d, 330 + x * d + y * c]; };
        const land = (Q, c, ex) => { const P = Q.map(q => V(q[0], q[1])); G(P.map(([x, y]) => [x + ex * 0.4, y + ex]), '#1a0a06', 24, { v: 0 }); G(P, '#ffffff', 28, { v: 0 }); G(P, c, 12, { v: 0.25 }); };
        for (const q of (GEOK.cu || GEOK.car.CU)) { const x = q.map(a => a[0]); if (Math.max(...x) - Math.min(...x) > 2) land(q, '#ffd21e', 24); }
        // рука: рукав из-за кадра, манжета, кулак на краю острова
        const arm = (x, y, r, f, c) => { push(x, y, 1.18, r, f); G([[-700, -92], [-96, -78], [-96, 84], [-700, 104]], c, 13, { v: 0.2 }); R(-122, -96, 62, 196, '#fff6e0', 12); blobK([[-64, -70], [20, -92], [98, -66], [112, 10], [92, 82], [10, 94], [-64, 74]], '#f0b98a', 12); for (let i = 0; i < 4; i++) E(80 - i * 3, -58 + i * 42, 46, 25, '#f7c89c', 10); SP([[-30, -58], [24, -36], [40, 6]], 9, NK); pop(); };
        arm(150, 292, 0.62, 1, '#1f62d8'); arm(800, 300, 0.72, -1, '#e8281e');
      });
      tom(Object.assign(catPose('answer', T, 3), { x: 1440, y: 1960, s: 3.6, expr: 'angry', expr2: 'angry', ek: 1, squash: 0, tilt: 0, flip: false, look: [-0.9, -0.15], point: false, vis: { open: 0.55, wid: 0.9, round: 0.1 } }));
    };
    COVER_ON = true; lastFr = -1; draw(T); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + (e.stack || '').split('\n').slice(1, 3).join('|'); } });
  await b.close(); if (r.startsWith('ERR')) { console.log(r); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out);
})();
