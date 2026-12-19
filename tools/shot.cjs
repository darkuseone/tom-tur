// Быстрые контрольные кадры без HyperFrames: рисует кадры в Chromium и сохраняет PNG + контакт-лист.
//   node tools/shot.cjs <папка film> <папка вывода> 0.5 3 8.2 ...        (опц. SCALE=0.5 — уменьшить PNG)
// Пишет <вывод>/t<время>.png и <вывод>/sheet.jpg (по 4 в ряд, 360 px; красные линии — безопасные зоны SAFE: y 280 / 1600, x 900). JS-ошибки печатает со стеком.
const puppeteer = require('puppeteer-core'); const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
(async () => {
  const [film, out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 }); let errs = 0;   // кадр берётся из canvas (toDataURL), размер окна не важен
  p.on('pageerror', e => { errs++; console.log('ERR(load)', e.message); });
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 800));
  const files = [];
  for (const t of ts.map(Number)) {
    const r = await p.evaluate(t => { try { lastFr = -1; const t0 = performance.now(); draw(t); const ms = performance.now() - t0; return { ms, ok: document.getElementById('c').toDataURL('image/png') }; } catch (e) { return { err: e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 4).join(' | ') }; } }, t);
    if (r.err) { errs++; console.log(t, 'ERR', r.err); continue; }
    console.log(`t=${t.toFixed(2)}  ${Math.round(r.ms)} мс/кадр`); const f = path.join(out, `t${t.toFixed(2)}.png`); fs.writeFileSync(f, Buffer.from(r.ok.split(',')[1], 'base64')); files.push(f);
  }
  await b.close();
  if (files.length) {
    const cols = Math.min(4, files.length), rows = Math.ceil(files.length / cols), inp = [], fl = [];
    const mm = fs.readFileSync(path.join(film, 'index.html'), 'utf8').match(/window\.FW = (\d+); window\.FH = (\d+)/), LAND = !!mm && +mm[1] > +mm[2];   // 16:9 — длинный ролик: лист 480 px без зон шортс
    files.forEach((f, i) => { inp.push('-i', f); fl.push(LAND ? `[${i}]scale=480:-1,drawtext=text='${path.basename(f, '.png').slice(1)}':x=8:y=8:fontsize=24:fontcolor=yellow:box=1:boxcolor=black@0.6[v${i}]` : `[${i}]scale=360:-1,drawbox=x=0:y=93:w=360:h=2:color=red@0.6:t=fill,drawbox=x=0:y=533:w=360:h=2:color=red@0.6:t=fill,drawbox=x=300:y=300:w=2:h=267:color=red@0.6:t=fill,drawtext=text='${path.basename(f, '.png').slice(1)}':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.6[v${i}]`); });
    for (let i = files.length; i < rows * cols; i++) { fl.push(LAND ? `color=black:s=480x270[v${i}]` : `color=black:s=360x640[v${i}]`); }
    const rowsF = []; for (let r = 0; r < rows; r++) { const ins = Array.from({ length: cols }, (_, c) => `[v${r * cols + c}]`).join(''); rowsF.push(cols > 1 ? `${ins}hstack=${cols}[r${r}]` : `${ins}null[r${r}]`); }
    const fin = rows > 1 ? `${Array.from({ length: rows }, (_, r) => `[r${r}]`).join('')}vstack=${rows}[o]` : `[r0]null[o]`;
    try { execFileSync('ffmpeg', ['-v', 'error', '-y', ...inp, '-filter_complex', [...fl, ...rowsF, fin].join(';'), '-map', '[o]', '-frames:v', '1', path.join(out, 'sheet.jpg')]); } catch (e) { console.log('sheet: ошибка ffmpeg', e.message.slice(0, 200)); }
  }
  console.log(errs ? `ошибок: ${errs}` : `ok: ${files.length} кадров`, '→', out); process.exit(errs ? 1 : 0);
})();
