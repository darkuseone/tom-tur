/* 037 — сцена `today` (t1): «Но русское в Венеции есть: на острове-кладбище лежат Дягилев, Стравинский и Бродский.»
   2026, остров Сан-Микеле: кирпичная стена с белыми углами из истрийского камня, белый фасад церкви Сан-Микеле-ин-Изола,
   ряды кипарисов, дорожки, надгробия; за стеной лагуна, Мурано и колокольни Венеции, вапоретто у причала.
   Главный свет — тёплое предзакатное солнце слева (длинные тени кипарисов вправо), второй — холодная бирюза лагуны.
   Том приплывает на вапоретто и идёт по дорожке; на «Дягилев» — плита с балетными пуантами, на «Стравинский» — плита рядом,
   на «Бродский» Том кладёт цветок к простому камню; таблички имён с годами. */
(() => {
  const L = VEC.ink, GR = 1560, SUN = [140, 560];
  EV.td_rus = wtk('t1', 'русское'); EV.td_dia = wtk('t1', 'Дягилев,'); EV.td_str = wtk('t1', 'Стравинский'); EV.td_bro = wtk('t1', 'Бродский.');
  KEYW.push('есть:', 'Бродский.');
  function sky(t) { vgrad(-900, 1200, ['#4a7ab8', '#a8c0d8', '#f8d8a8'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,220,160,1)', 0.35); ell(SUN[0], SUN[1], 52, 52, { wash: '#fff2d0', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const dx = (t * 8 + i * 140) % 300; blob([[-200 + dx + i * 300, 280 + i * 50], [40 + dx + i * 300, 250 + i * 50], [260 + dx + i * 300, 270 + i * 50], [60 + dx + i * 300, 300 + i * 50]], { wash: '#fff4e8', washA: 0.6, line: false }); }
    for (let i = 0; i < 4; i++) { const x = 600 + i * 120 + Math.sin(t * 0.8 + i) * 40, y = 460 + (i % 2) * 40; pencil([[x - 16, y - Math.sin(t * 7 + i) * 7], [x, y], [x + 16, y - Math.sin(t * 7 + i) * 7]], { w: 3, col: '#3a3a4a', pass2: false }); } }
  function lagoon(t) {                                               // даль: лагуна, Венеция с колокольнями, Мурано, лодки
    canal(1080, t, { c1: '#4ab0b0', c2: '#2a7a88' });
    for (let i = 0; i < 10; i++) palazzo(-400 + i * 180, 1080, 160, 120 + (i % 3) * 40, [VEC.ochre, VEC.pink, VEC.cream, VEC.terra][i % 4], t, { seed: 90 + i, floors: 2, pali: false, chim: 1, door: false });
    campanile(200, 1080, 0.32, t); campanile(880, 1080, 0.28, t); depthFog('#d8e4f0', 0.1);
    for (let i = 0; i < 3; i++) { const x = (t * (40 + i * 20) + i * 600) % 2200 - 500; push(x, 1110 + i * 20, 0.35); blob([[-200, -10], [200, -10], [230, -50], [-220, -50]], { wash: '#f4f0e0', washA: 1, w: 2, col: L }); rect(-140, -120, 300, 70, { wash: '#e8d070', washA: 1, w: 2, col: L }); pop(); }
  }
  function wall(t) {                                                 // стена острова, церковь, кипарисы, причал вапоретто
    rect(-700, 1160, 2600, 260, { wash: VEC.brick, washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) rect(-700 + q * 230, 1160, 26, 260, { wash: VEC.stone, washA: 1, w: 1.4, col: L }); rect(-700, 1150, 2600, 20, { wash: VEC.stone, washA: 1, w: 1.6, col: L });
    push(860, 1160, 1); rect(-220, -520, 440, 520, { wash: '#f4f0e6', washA: 1, w: 2.2, col: L }); blob([[-220, -520], [-150, -640], [0, -690], [150, -640], [220, -520]], { wash: '#f4f0e6', washA: 1, w: 2, col: L }); ell(0, -580, 50, 50, { wash: '#e8e0d0', washA: 1, w: 1.6, col: L });
    for (let q = 0; q < 4; q++) rect(-200 + q * 120, -500, 30, 500, { wash: '#d8d0c0', washA: 1, w: 1.2, col: L }); vwin(0, -230, 110, 220, { glass: '#3a2e24' }); for (const d of [-1, 1]) vwin(d * 120, -380, 60, 120, { glass: '#3a2e24' }); pop();
    for (let i = 0; i < 9; i++) { const x = -420 + i * 150 + (i > 5 ? 380 : 0), h = 360 + (i % 3) * 60, sw = Math.sin(t * 0.8 + i) * 4; blob([[x - 34, 1170], [x - 40, 1170 - h * 0.4], [x - 16 + sw, 1170 - h * 0.9], [x + sw, 1170 - h], [x + 16 + sw, 1170 - h * 0.9], [x + 40, 1170 - h * 0.4], [x + 34, 1170]], { wash: i % 2 ? '#1e4a2a' : '#2a5a32', washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 4; q++) human(560 + q * 90 + (q > 1 ? 240 : 0), 1170, 0.5, t, { body: ['#2a2a3a', '#e8e0d0', '#5a3a5a', '#3a5a8a'][q], hat: q === 1 ? 'hood' : undefined, hatCol: '#2a2a3a', long: q === 1 ? 1 : undefined, legs: '#2a2a2a', armR: q === 3 ? 'hold' : 'swing', prop: q === 3 ? 'phone' : undefined, seed: 37930 + q, face: 'calm', flip: q % 2 ? -1 : 1 });
    push(-420, 1300, 0.6); blob([[-200, -10], [200, -10], [230, -50], [-220, -50]], { wash: '#f4f0e0', washA: 1, w: 2, col: L }); rect(-140, -140, 300, 90, { wash: '#e8d070', washA: 1, w: 2, col: L }); txt('4.1', 10, -90, 40, { col: L, font: 'Osw' }); pop();
  }
  function graves(t) {                                               // ближний план: газон, дорожка, плиты, люди
    rect(-700, GR - 200, 2600, 900, { wash: '#4a8a4a', washA: 1, w: 2, col: L }); const r = rng(37900); for (let i = 0; i < 90; i++) pencil([[r() * 2400 - 600, GR - 180 + r() * 700], [r() * 2400 - 600 + 4, GR - 196 + r() * 700]], { w: 2, col: i % 2 ? '#6aaa5a' : '#2a6a3a', pass2: false });
    shape([[60, 2400], [340, GR - 200], [460, GR - 200], [700, 2400]], { wash: '#d8ccb0', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 14; q++) ell(lerp(400, 380, q / 14) + (q % 2 ? 40 : -40) * (q / 14 + 0.4), GR - 180 + q * 60, 10, 5, { wash: '#b8ac90', washA: 1, line: false });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const x = -520 + i * 230 + row * 70, y = GR - 160 + row * 150, sc = 0.7 + row * 0.25; if (Math.abs(x - 420) < 160 + row * 60) continue; push(x, y, sc);
      if ((i + row) % 3 === 0) { pencil([[0, 0], [0, -150]], { w: 9, col: '#e8e4da', pass2: false }); pencil([[-40, -110], [40, -110]], { w: 9, col: '#e8e4da', pass2: false }); pencil([[-24, -136], [24, -136]], { w: 6, col: '#e8e4da', pass2: false }); pencil([[-26, -60], [26, -76]], { w: 6, col: '#e8e4da', pass2: false }); }
      else { rect(-40, -110, 80, 110, { wash: '#c8c4b8', washA: 1, w: 1.6, col: L }); poly([[-40, -110], [0, -140], [40, -110]], { wash: '#c8c4b8', washA: 1, w: 1.6, col: L }); }
      rect(-56, -6, 112, 16, { wash: '#a8a49a', washA: 1, w: 1.2, col: L }); ell(30, -16, 10, 12, { wash: ['#e83a5a', '#f4e070', '#ffffff'][(i + row) % 3], washA: 1, w: 1, col: L }); pop(); }
    push(1180, GR + 60, 1); rect(-110, -50, 220, 16, { wash: VEC.woodL, washA: 1, w: 1.6, col: L }); rect(-110, -100, 220, 14, { wash: VEC.woodL, washA: 1, w: 1.6, col: L }); for (const d of [-1, 1]) pencil([[d * 90, -36], [d * 90, 0]], { w: 6, col: '#2a2a2a', pass2: false }); pop();
    for (let i = 0; i < 8; i++) { const x = -500 + i * 280 + (i > 3 ? 200 : 0), y = GR - 150 + (i % 2) * 40; if (i < 99) continue; rect(x - 40, y - 110, 80, 110, { wash: '#c8c4b8', washA: 1, w: 1.6, col: L }); poly([[x - 40, y - 110], [x, y - 140], [x + 40, y - 110]], { wash: '#c8c4b8', washA: 1, w: 1.6, col: L }); }
    const slab = (x, y, name, yrs, t0, extra) => { if (t < t0 - 0.1) return; const k = popK(t, t0 - 0.1, 0.3); push(x, y, k);
      rect(-130, -50, 260, 90, { wash: '#e8e4da', washA: 1, w: 2, col: L }); rect(-120, -40, 240, 70, { wash: '#f4f0e8', washA: 1, w: 1, col: '#a8a49a' }); txt(name, 0, -12, 34, { col: L, font: 'Osw' }); txt(yrs, 0, 22, 24, { col: '#5a5a5a', font: 'Osw' }); if (extra) extra(); pop(); };
    slab(640, GR + 40, 'ДЯГИЛЕВ', '1872 – 1929', EV.td_dia, () => { for (let q = 0; q < 5; q++) { push(-90 + q * 44, -60, 1, q * 0.3 - 0.6); blob([[-10, 0], [-12, -40], [0, -50], [12, -40], [10, 0]], { wash: '#f4b8c8', washA: 1, w: 1.4, col: L }); pencil([[-10, -20], [-20, 6]], { w: 1.4, col: '#e88aa8', pass2: false }); pop(); } });
    slab(940, GR + 140, 'СТРАВИНСКИЙ', '1882 – 1971', EV.td_str);
    if (t > EV.td_bro - 0.1) { const k = popK(t, EV.td_bro - 0.1, 0.3); push(600, GR + 300, k); rect(-90, -170, 180, 170, { wash: '#d8d2c4', washA: 1, w: 2, col: L }); txt('БРОДСКИЙ', 0, -110, 32, { col: L, font: 'Osw' }); txt('1940 – 1996', 0, -70, 24, { col: '#5a5a5a', font: 'Osw' });
      for (let q = 0; q < 4; q++) { ell(-50 + q * 30, 10, 14, 10, { wash: ['#e83a5a', '#f4e070', '#e83a5a', '#ffffff'][q], washA: 1, w: 1, col: L }); } pop(); }
    const P = [[100, '#3a5a8a', 'hold', 'phone'], [-200, '#5a3a5a', 'hold'], [1100, '#8a6a4a', 'hold', 'stick'], [1260, '#2a2a3a', 'swing']];
    P.forEach(([x, c, a, pr], i) => human(x, GR - 60 + (i % 2) * 30, 0.75, t, { body: c, hat: i === 1 ? 'scarf' : (i === 2 ? 'brim' : undefined), hatCol: '#e8e0d0', long: i === 1 ? 1 : undefined, legs: '#2a2a36', armR: a, prop: pr, seed: 37910 + i, face: 'calm', flip: i > 1 ? -1 : 1 }));
    human(1040, GR - 120, 0.62, t, { body: '#4a6a3a', hat: 'cap', hatCol: '#3a4a2a', legs: '#3a3a2a', armR: 'up', prop: 'stick', seed: 37915, face: 'calm', flip: -1 });
    for (let i = 0; i < 2; i++) pigeon(220 + i * 60, GR + 260, 1, t, i + 5);
    push(-280, GR + 200, 1); for (let q = 0; q < 3; q++) { blob([[-20 + q * 30, 0], [-26 + q * 30, -50], [-14 + q * 30, -70], [-2 + q * 30, -50], [-8 + q * 30, 0]], { wash: '#a8302a', washA: 1, w: 1.2, col: L }); } rect(-30, -10, 100, 20, { wash: '#6a6a6a', washA: 1, w: 1.2, col: L }); pop();
    lightPool(SUN[0] + 400, GR + 120, 800, 160, 'rgba(255,220,160,1)', 0.2);
    for (let i = 0; i < 5; i++) castShadow(-300 + i * 300, GR - 150, 60, 380, 0.4, 0.2);
  }
  function front(t) { for (const [x, s] of [[-250, 1.3], [1330, 1.2]]) { push(x, 2100, s); blob([[-110, 0], [-130, -600], [-60, -1300], [0, -1450], [60, -1300], [130, -600], [110, 0]], { wash: '#16301c', washA: 1, w: 2, col: L }); pop(); } }
  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => lagoon(t)); lay(5, () => wall(t)); lay(1, () => { graves(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(16, [-100, 700, 1200, 1700], '#fff0c8', t, 37920, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
  };
  DIR.today = {
    outfit: 'hoodieVE', light: { side: -1, rim: '#ffd8a0' }, grade: ['#2a2a1a', 0.04],
    act: () => [[S0.today, 'talk'], [EV.td_rus, 'smug'], [EV.td_dia, 'neutral'], [EV.td_str, 'awe'], [EV.td_bro, 'proud']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.today) / 1.0), lay_ = t > EV.td_bro && t < EV.td_bro + 0.8;
      return Object.assign(b, { x: lerp(160, 360, sm(w1)), y: 1760, s: 1.0, walk: w1 < 1 ? t * 9 : 0, hand: lay_ ? [230, -140] : [170, -300], look: t > EV.td_dia ? [0.8, 0.4] : [0.5, -0.2], nod: lay_ ? 0.1 : 0 }); },
    cam: () => [[S0.today, 560, 1200, -0.04], [EV.td_rus, 600, 1220, 0.0], [EV.td_dia, 660, 1320, 0.06, 'x'], [EV.td_str, 720, 1340, 0.06], [EV.td_bro, 600, 1420, 0.1, 'x'], [S1.today, 600, 1420, 0.12]]
  };
  TRANS_IN.today = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A); const n = 10, R = e * 1500;                                // мозаика: золотые тессеры складывают новый кадр
    scr(() => { for (let i = 0; i < n * 18; i++) { const cx = (i % n) * 108 + 54, cy = Math.floor(i / n) * 108 + 54, d = Math.hypot(cx - 540, cy - 960); if (d < R) { ctx.save(); ctx.beginPath(); ctx.rect(cx - 52, cy - 52, 104, 104); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); }
      else if (d < R + 200) { ctx.fillStyle = i % 3 ? '#e8b838' : '#c8902a'; ctx.fillRect(cx - 50, cy - 50, 100, 100); } } }); } };
})();
