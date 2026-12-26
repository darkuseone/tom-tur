// Короткий проверочный клип без полного рендера: node tools/clip.cjs <эп> <сцена.js|-> <t0> <t1> [ключи реплик через запятую] [fps]
//   сцена.js — функция window.CLIP(t) (рисует кадр сама); «-» — обычные сцены выпуска. Звук — build/<эп>/vf/<k>.wav подряд. → build/<эп>/clip.mp4
const puppeteer = require('puppeteer-core'), path = require('path'), fs = require('fs'), { execFileSync, spawnSync } = require('child_process');
(async () => {
  const [ep, js, a, b, keys = '', fps = '30'] = process.argv.slice(2), F = +fps, film = path.resolve(`build/${ep}/film`), dir = `build/${ep}/clip`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const N = Math.round((+b - +a) * F), J = 3; const run = async j => { const br = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] }), p = await br.newPage(); let err = ''; p.on('pageerror', e => err = err || e.message); p.on('console', m => m.type() === 'error' && (err = err || m.text()));
    await p.goto('file://' + film + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 500)); if (js !== '-') await p.addScriptTag({ content: fs.readFileSync(js, 'utf8') });
    for (let i = j; i < N; i += J) { const u = await p.evaluate((t, own) => { if (own) { window.frame = CLIP; window.hudFrame = () => {}; } lastFr = -1; draw(t); return document.getElementById('c').toDataURL('image/jpeg', 0.9); }, +a + i / F, js !== '-'); fs.writeFileSync(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); } await br.close(); return err; };
  const E = (await Promise.all([...Array(J).keys()].map(run))).filter(Boolean); if (E.length) console.log('ОШИБКА', E[0]);
  const K = keys.split(',').filter(Boolean), au = K.length ? [...K.flatMap(k => ['-i', `build/${ep}/vf/${k}.wav`]), '-filter_complex', K.map((_, i) => `[${i + 1}:a]apad=pad_dur=0.35[a${i}];`).join('') + K.map((_, i) => `[a${i}]`).join('') + `concat=n=${K.length}:v=0:a=1[o]`, '-map', '0:v', '-map', '[o]', '-c:a', 'aac', '-b:a', '160k'] : [];
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', fps, '-i', `${dir}/%05d.jpg`, ...au, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-t', String(+b - +a), `build/${ep}/clip.mp4`]); console.log(`→ build/${ep}/clip.mp4, ${N} кадров`);
})();
