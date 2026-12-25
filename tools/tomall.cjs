// Все костюмы каталога на листах 7×6 (проверка после правки рига): python3 tools/mkpage.py <эп> && node tools/tomall.cjs <эп> [эмоция] → build/<эп>/tomall_N.jpg
const puppeteer = require('puppeteer-core'), path = require('path'), fs = require('fs');
(async () => {
  const [ep, expr = 'talk'] = process.argv.slice(2); if (!ep) { console.log('node tools/tomall.cjs <эп> [эмоция]'); process.exit(1); }
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(`build/${ep}/film`) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 600));
  const all = await p.evaluate(() => Object.keys(OUTFIT)), N = 42; let bad = [];
  for (let k = 0; k * N < all.length; k++) {
    const r = await p.evaluate((L, expr) => { const bad = []; window.frame = t => { screenFill('#d8cdb6', 1); L.forEach((o, i) => { const x = 80 + (i % 6) * 184, y = 262 + Math.floor(i / 6) * 272;
        ctx.save(); try { tom({ t, x, y, s: 0.36, outfit: o, expr, expr2: expr, ek: 1, look: [0.2, 0], light: { side: 1, rim: '#ffe3a8' } }); } catch (e) { bad.push(o + ': ' + e.message); } ctx.restore(); txt(o, x, y + 14, 22, { font: 'Osw', col: '#2a1a10' }); }); };
      window.hudFrame = () => {}; lastFr = -1; draw(1.0); return { u: document.getElementById('c').toDataURL('image/jpeg', 0.9), bad }; }, all.slice(k * N, k * N + N), expr);
    bad = bad.concat(r.bad); fs.writeFileSync(`build/${ep}/tomall_${k}.jpg`, Buffer.from(r.u.split(',')[1], 'base64'));
  }
  await b.close(); console.log('костюмов', all.length, bad.length || errs.length ? 'ОШИБКИ ' + [...new Set(bad.concat(errs))].join(' | ') : 'ok');
})();
