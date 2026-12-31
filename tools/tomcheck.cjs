// Ворота анатомии: прогоняет весь ролик без рисования и ищет растянутые лапы и ноги, и кадры, где Том едет/идёт вбок, а корпус лицом к зрителю.
//   node tools/tomcheck.cjs <эп> [шаг, с = 0.2]     нужен tomside.js в worlds; страницу собирает сам
const puppeteer = require('puppeteer-core'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const ep = process.argv[2], step = +(process.argv[3] || 0.2); if (!ep) { console.log('node tools/tomcheck.cjs <эп> [шаг]'); process.exit(1); } const root = path.resolve(__dirname, '..');
  execFileSync('python3', ['tools/mkpage.py', ep], { cwd: root });
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] }), p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(root, 'build', ep, 'film', 'index.html')); await new Promise(r => setTimeout(r, 1000));
  if (!await p.evaluate(() => typeof TOMX !== 'undefined')) { if (process.argv.includes('--force')) await p.addScriptTag({ path: path.join(root, 'engine/tomside.js') }); else { console.log('НЕТ tomside.js в worlds (сразу после tom4.js) — Том со старым бликом и без профиля'); process.exit(1); } }
  const r = await p.evaluate(step => {
    for (const k of ['fill', 'stroke', 'fillRect', 'drawImage', 'clip', 'fillText', 'strokeText', 'strokeRect', 'putImageData']) CanvasRenderingContext2D.prototype[k] = () => {};
    const seen = [], T = tom, log = []; let now = 0; tom = o => { seen.push([now, o.x, o.y, o.s || 1, o.side || 0, o.walk !== undefined, o.turn, !!o.rideFront]); const n = TOMX.log.length; const c = Object.assign({}, o); T(o); for (const l of TOMX.log.slice(n)) log.push([now, l[1], l[2], Math.round(o.x), +(o.s || 1).toFixed(2)]); return c; };
    const e = []; for (now = 0.05; now < DUR; now += step) { try { lastFr = -1; draw(now); } catch (x) { e.push([now, x.message]); } } return { log, seen, e: e.slice(0, 5) }; }, step);
  await b.close(); let bad = 0; const grp = {}; for (const [t, k, d] of r.log) { const g = grp[k] = grp[k] || []; const l = g[g.length - 1]; if (l && t - l[1] < step * 2.5) { l[1] = t; l[2] = Math.max(l[2], d); } else g.push([t, t, d]); }
  for (const [k, g] of Object.entries(grp)) for (const [a, z, d] of g) { bad++; console.log(`${a.toFixed(1)}–${z.toFixed(1)} с  ${({ hand: 'ближняя лапа', handF: 'дальняя лапа', feet: 'нога' })[k]} тянулась на ${d} (норма ${k === 'feet' ? 104 : 122}) — обрезана: подвинуть предмет или Тома`); }
  const W = r.seen.filter(s => s[5]); let fr = [], prev = null; for (const s of W) { if (prev && s[0] - prev[0] < step * 1.5 && s[0] > prev[0] && Math.abs(s[1] - prev[1]) / (s[0] - prev[0]) > 60 && s[4] < 0.3) fr.push(s[0]); prev = s; }
  let l = -9; for (const t of fr) { if (t - l > 1) { bad++; console.log(`${t.toFixed(1)} с  Том идёт вбок, а корпус лицом к зрителю — side: 1`); } l = t; }
  if (r.e.length) console.log('ошибки:', JSON.stringify(r.e)); console.log(bad ? `ТОМ: ${bad} — поправить` : 'ok: лапы не тянутся, корпус по ходу'); process.exit(bad || r.e.length ? 1 : 0);
})();
