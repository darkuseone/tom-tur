/* 039 — сцена `today` (t1): «А Дом Советов — «закопанного робота» — так и не открыли. В двадцать четвёртом его снесли.»
   2024, Королевская гора: серый Дом Советов с «лицом» (окна-глаза, «голова» на двух башнях), экскаваторы-разрушители с длинной стрелой
   грызут бетон, пыль, забор с баннером, горожане снимают на телефоны, собор и Преголя вдали. Главный свет — холодное солнце сквозь пыль.
   На «робота» у здания «проступают» глаза и рот — оно моргает; на «не открыли» — табличка «ЗАКРЫТО 1970–2024»; на «снесли» голова
   робота рушится, столб пыли, Том машет на прощание. */
(() => {
  const L = KGC.ink, GR = 1560, SUN = [880, 460];
  EV.td_robot = wtk('t1', '«закопанного'); EV.td_closed = wtk('t1', 'открыли.'); EV.td_down = wtk('t1', 'снесли.');
  KEYW.push('робота»', 'снесли.');
  const down = t => sm(clamp((t - EV.td_down) / 0.9));
  function sky(t) { vgrad(-900, 1300, ['#7a8aa0', '#b0bcc8', '#e0dcd4'], 1); glow(SUN[0], SUN[1], 180, 'rgba(255,240,210,1)', 0.3); ell(SUN[0], SUN[1], 46, 46, { wash: '#fbf4e4', washA: 1, line: false }); }
  function far(t) { river(1150, t); cathedralK(-120, 1120, 0.5, t); for (let q = 0; q < 5; q++) { push(900 + q * 140, 1150, 0.7); rect(-60, -260, 120, 260, { wash: ['#e8e0d0', '#c8b8a8', '#d8d0c8'][q % 3], washA: 1, w: 2, col: L }); for (let w = 0; w < 6; w++) rect(-44 + (w % 2) * 50, -230 + Math.floor(w / 2) * 70, 38, 40, { wash: '#4a5a6a', washA: 1, w: 1, col: L }); pop(); } depthFog('#d8dce0', 0.07); }
  function robot(t) {                                                // Дом Советов с лицом, экскаваторы, пыль
    const d = down(t); push(620, 1300, 0.85); ctx.save(); ctx.beginPath(); ctx.rect(-600, -1200 + d * 260, 1200, 1400); ctx.clip(); robotK(0, 0, 1, t, { col: '#b8b8b0' });
    if (t > EV.td_robot - 0.05) { const blink = Math.sin(t * 3) > 0.92; for (const dx of [-170, 170]) { ell(dx, -720, 60, blink ? 6 : 40, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); if (!blink) ell(dx + 10, -716, 18, 18, { wash: L, washA: 1, line: false }); } pencil([[-120, -640], [-40, -620], [40, -620], [120, -640]], { w: 6, col: L, pass2: false }); }
    ctx.restore(); if (d > 0) for (let q = 0; q < 10; q++) rect(-300 + q * 70, -40 - (q % 3) * 30, 60, 40, { wash: '#a8a8a0', washA: 1, w: 1.4, col: L, rot: q * 0.4 }); pop();
    for (const [x, dir] of [[150, 1], [1120, -1]]) { push(x, 1320, 0.75, 0, dir); rect(-130, -120, 260, 90, { wash: '#e8b030', washA: 1, w: 2, col: L }); rect(-130, -30, 260, 40, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); rect(-60, -200, 110, 80, { wash: '#e8b030', washA: 1, w: 2, col: L }); rect(-44, -186, 60, 44, { wash: '#8aa8c8', washA: 1, w: 1, col: L });
      const a = -1.0 + Math.sin(t * 1.5 + x) * 0.2; push(40, -150, 1, a); pencil([[0, 0], [520, 0]], { w: 22, col: '#e8b030', pass2: false }); push(520, 0, 1, 1.4 + Math.sin(t * 6) * 0.3); poly([[0, -20], [90, -40], [80, 0], [90, 40], [0, 20]], { wash: '#3a3a3a', washA: 1, w: 2, col: L }); pop(); pop(); pop(); }
    const dd = clamp((t - S0.today) / 6); for (let i = 0; i < 8; i++) { const ph = (t * 0.2 + i / 8) % 1; ell(400 + i * 50 + ph * 80, 900 - ph * 500, 100 + ph * 120 + down(t) * 120, 70 + ph * 80, { wash: '#c8c4bc', washA: (0.4 + down(t) * 0.4) * (1 - ph), line: false }); }
  }
  function fence(t) {                                                // забор с баннером, люди с телефонами
    rect(-900, 1380, 2900, 160, { wash: '#4a6a4a', washA: 1, w: 2, col: L }); for (let q = 0; q < 20; q++) pencil([[-880 + q * 140, 1380], [-880 + q * 140, 1540]], { w: 2, col: '#2a4a2a', pass2: false });
    push(620, 1460, 1); rect(-230, -50, 460, 100, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); txt('ДЕМОНТАЖ · 2024', 0, 6, 44, { col: KGC.brickD, font: 'Osw' }); pop();
    for (let q = 0; q < 6; q++) human(-280 + q * 170 + (q > 2 ? 300 : 0), 1560, 0.78, t, { body: ['#3a6ac8', '#e83a5a', '#4a8a6a', '#f4e070', '#2a2a3a', '#8a4a8a'][q], hat: q % 2 ? 'cap' : 'scarf', hatCol: '#e8e0d0', long: q === 4 ? 1 : undefined, legs: '#2a2a36', armR: 'up', prop: 'phone', seed: 39800 + q, face: t > EV.td_down ? 'shock' : 'smile', flip: x2(q) }); }
  function x2(q) { return q > 2 ? -1 : 1; }
  function ground(t) { rect(-900, GR, 2900, 900, { wash: '#8a8a86', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) for (let r2 = 0; r2 < 6; r2++) rect(-700 + q * 140 + (r2 % 2) * 70, GR + 10 + r2 * 60, 130, 52, { wash: (q + r2) % 3 ? '#9a9a94' : '#7a7a74', washA: 1, w: 1, col: '#5a5a56' });
    push(980, GR + 200, 1); rect(-40, -100, 80, 100, { wash: '#e8b030', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 3; q++) rect(-40, -90 + q * 30, 80, 12, { wash: '#1a1a1a', washA: 1, line: false }); pop();
    push(-200, GR + 220, 1); ell(0, -10, 60, 20, { wash: '#c8c4bc', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 4; q++) rect(-40 + q * 22, -30 - (q % 2) * 10, 20, 20, { wash: '#a8a8a0', washA: 1, w: 1, col: L, rot: q }); pop();
    castShadow(330, GR + 120, 100, 400, -0.4, 0.3); lightPool(SUN[0] - 300, GR + 60, 700, 140, 'rgba(255,240,210,1)', 0.18); }
  function sign(t) { if (t < EV.td_closed - 0.15 || t > EV.td_down + 0.6) return; const k = popK(t, EV.td_closed - 0.15, 0.3); push(720, 1100, 0.85 * k, -0.05); rect(-220, -60, 440, 120, { wash: KGC.brickD, washA: 1, w: 3, col: '#f4f0e8' }); txt('ЗАКРЫТО', 0, -12, 50, { col: '#f4f0e8', font: 'Osw' }); txt('1970 – 2024', 0, 36, 28, { col: '#f4e8d0', font: 'Osw' }); pop(); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -500]], { w: 16, col: '#2a2a2e', pass2: false }); for (const d of [-1, 1]) rect(d * 50 - 24, -580, 48, 70, { wash: '#f8f0d0', washA: 1, w: 2, col: L }); pop(); motes(30, [-100, 600, 1200, 1700], '#c8c4bc', t, 39810, { sp: 3, vx: 6, sz: 4, a: 0.5, wob: 10 }); }
  function extras(t) {                                              // блогер с селфи-палкой, бабушка с внуком, велосипедист, кофейная тележка
    human(1240, 1660, 0.84, t, { body: '#e83a8a', hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a36', armR: 'up', prop: 'phone', seed: 39820, face: 'grin', flip: -1 });
    human(-180, 1660, 0.82, t, { body: '#6a4a6a', hat: 'scarf', hatCol: '#e8e0d0', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 39821, face: 'calm' }); human(-100, 1660, 0.55, t, { body: '#3ac83a', hat: 'cap', hatCol: '#e8283a', legs: '#2a2a2a', armR: 'up', seed: 39822, face: 'grin' });
    const bx = lerp(1600, -500, ((t - S0.today) * 0.2) % 1); push(bx, 1720, 0.85, 0, -1); for (const d of [-60, 60]) pencil(ellPts(d, 0, 40, 40, 0, 0, 24), { w: 5, col: '#2a2a2a', pass2: false, gap: false }); line([[-60, 0], [0, -50], [60, 0]], { w: 5, col: '#2a6ad8', pass2: false }); pop(); human(bx, 1690, 0.6, t, { body: '#e8b030', hat: 'helmet', hatCol: '#e8283a', legs: '#2a2a2a', armR: 'hold', seed: 39823, face: 'smile', flip: -1 });
    push(560, 1740, 1); rect(-90, -110, 180, 100, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); rect(-100, -170, 200, 60, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); txt('КОФЕ', 0, -138, 30, { col: KGC.brickD, font: 'Osw' }); for (const d of [-60, 60]) ell(d, -6, 18, 18, { wash: '#2a2a2a', washA: 1, line: false }); pop();
  }
  function extras2(t) {                                             // туристический кораблик на Преголе, чайки, флажки ограждения
    const bx = ((t * 40) % 2200) - 600; push(bx, 1190, 0.6); blob([[-200, -10], [200, -10], [230, -50], [-220, -50]], { wash: '#f4f0e0', washA: 1, w: 2, col: L }); rect(-140, -120, 280, 70, { wash: '#2a6ad8', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) rect(-120 + q * 52, -110, 36, 40, { wash: '#a8c8e8', washA: 1, w: 1, col: L }); pop();
    for (let q = 0; q < 4; q++) { const x = 100 + q * 260 + Math.sin(t + q) * 40, y = 640 + (q % 2) * 50; pencil([[x - 16, y - Math.sin(t * 8 + q) * 8], [x, y], [x + 16, y - Math.sin(t * 8 + q) * 8]], { w: 3, col: '#3a3a3a', pass2: false }); }
  }
  WORLD.today = (t, u, cat) => { lay(40, () => sky(t)); lay(14, () => far(t)); lay(4, () => robot(t)); lay(2.2, () => fence(t)); lay(1.4, () => extras(t)); lay(12, () => extras2(t)); lay(1, () => { ground(t); cat(); }); lay(0.62, () => front(t)); };
  DIR.today = {
    outfit: 'hoodieKG', light: { side: 1, rim: '#f4e8d0' }, grade: ['#1a2a3a', 0.04], hud: t => sign(t),
    act: () => [[S0.today, 'talk'], [EV.td_robot, 'laugh'], [EV.td_closed, 'smug'], [EV.td_down, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 130, s: 1.0, hand: t > EV.td_down ? [170, -400 + Math.sin(t * 14) * 30] : [170, -300], look: [0.8, -0.6], point: t > EV.td_robot && t < EV.td_closed }),
    cam: () => [[S0.today, 560, 1080, 0.0], [EV.td_robot, 600, 960, 0.04, 'x'], [EV.td_closed, 580, 1060, 0.02], [EV.td_down, 600, 1000, -0.04, 'x'], [S1.today, 600, 1000, -0.02]]
  };
  TRANS_IN.today = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const x = lerp(-600, W + 600, e); push(x, 900, 2.2, -0.5); pencil([[-600, 0], [0, 0]], { w: 40, col: '#e8b030', pass2: false }); poly([[0, -60], [220, -100], [200, 0], [220, 100], [0, 60]], { wash: '#3a3a3a', washA: 1, w: 3, col: KGC.ink }); pop(); }); } };
})();
