// Ворота камеры: ловит дёрганье «вперёд-назад» (жалоба владельца на 049). Читает реальную камеру (camFor + тряска) по кадрам, картинку не рисует — секунды.
//   node tools/camcheck.cjs <эп>      → список рывков; «ok», если их нет
// СКАЧОК — зум меняется больше чем на 2,5 % за один кадр. ТУДА-ОБРАТНО — зум ушёл и вернулся на ≥ 3 % быстрее чем за 1,2 с (внутри одной сцены).
const puppeteer = require('puppeteer-core'); const path = require('path');
(async () => {
  const ep = process.argv[2], film = path.resolve(__dirname, '..', 'build', ep, 'film', 'index.html');
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.goto('file://' + film); await new Promise(r => setTimeout(r, 1000));
  const D = await p.evaluate(() => SC.map(([n, a, z]) => { const F = []; for (let t = a; t < Math.min(z, DUR); t += 1 / 30) { const c = camFor(n, t); F.push([t, c.x, c.y, c.z]); } return [n, F]; }).concat([['__shake', SHAKES.map(s => [s[0], s[1], s[2]])]]));
  await b.close(); let bad = 0; const say = (n, t, s) => { bad++; console.log(`${n.padEnd(9)} ${t.toFixed(2)} с  ${s}`); };
  for (const [n, F] of D) { if (n === '__shake') { console.log('тряска: ' + (F.length ? F.map(s => `${s[0].toFixed(2)} (${s[1]} с, ${s[2]} px)`).join(', ') : 'нет')); continue; }
    for (let i = 1; i < F.length; i++) if (Math.abs(F[i][3] - F[i - 1][3]) > 0.025) { let j = i; while (j + 1 < F.length && Math.abs(F[j + 1][3] - F[j][3]) > 0.025 && Math.sign(F[j + 1][3] - F[j][3]) === Math.sign(F[i][3] - F[i - 1][3])) j++; const total = F[j][3] - F[i - 1][3]; if (Math.abs(total) < 0.12) say(n, F[i][0], `СКАЧОК зума ${(total * 100).toFixed(1)} % за ${j - i + 1} кадр.`); i = j; }
    let last = -9; for (let i = 0; i < F.length; i++) { if (F[i][0] - last < 0.8) continue; const z0 = F[i][3]; let ext = i; for (let j = i + 1; j < F.length && F[j][0] - F[i][0] < 1.2; j++) { if (Math.abs(F[j][3] - z0) > Math.abs(F[ext][3] - z0)) ext = j; const go = F[ext][3] - z0, back = F[ext][3] - F[j][3]; if (Math.abs(go) > 0.03 && Math.sign(go) === Math.sign(back) && Math.abs(back) > 0.03) { say(n, F[ext][0], `ТУДА-ОБРАТНО ${(go * 100).toFixed(0)} % / ${(-back * 100).toFixed(0)} % за ${(F[j][0] - F[i][0]).toFixed(2)} с`); last = F[ext][0]; break; } } } }
  console.log(bad ? `РЫВКИ КАМЕРЫ: ${bad}` : 'ok: камера без рывков'); process.exit(bad ? 1 : 0);
})();
