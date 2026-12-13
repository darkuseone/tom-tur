/* 046 — сцена `u2` (1 мая 1960). Начало — карта: пунктир-маршрут U-2 из Пешавара (Пакистан) на север, к Свердловску («Первое мая
   шестидесятого»). На «над Свердловском» карта ныряет в точку города — площадь 1905 года, весеннее утро, солнце слева-сверху (главный свет).
   Колонны демонстрантов с красными флагами, шарами и бумажными цветами, духовой оркестр, трибуна с транспарантом «МИР · ТРУД · МАЙ»,
   горсовет с башней и шпилем. Высоко в небе серебристый крестик U-2 с белым следом. На «сбивают» с горизонта поднимается дымный след ракеты,
   облачко разрыва рядом с самолётом. На «самолёт-шпион» самолёт разваливается, раскрывается парашют, плашка «U-2 · ПИЛОТ ФРЭНСИС ПАУЭРС / СБИТ РАКЕТОЙ С-75».
   На «Прямо в праздник!» шары улетают в небо, Том (серый костюм, шарик в лапе) косится в камеру. */
(() => {
  const L = EKC.ink, PESH = [71.6, 34.0], SVE = [60.6, 56.84];
  EV.u2_may = wtk('s5', 'Первое'); EV.u2_over = wtk('s5', 'над'); EV.u2_hit = wtk('s5', 'сбивают'); EV.u2_spy = wtk('s5', 'самолёт-шпион.'); EV.u2_fest = wtk('s5', 'Прямо');
  EV.u2_boom = EV.u2_hit + 0.55; SHAKES.push([EV.u2_boom, 0.15, 3]);
  const MAP1 = EV.u2_over - 0.1, plane = t => { const u = (t - MAP1) / 4; return [lerp(1010, 500, clamp(u * 0.9)), 540 + u * 30]; };

  function mapPhase(t) { scr(() => {
    const zk = sm(clamp((t - S0.u2) / (MAP1 - S0.u2))), dive = sm(clamp((t - MAP1 + 0.35) / 0.35)), k = lerp(36, 40, zk) * (1 + dive * 6);
    const cx0 = 540, cy0 = 1150, lon0 = lerp(64, SVE[0], dive), lat0 = lerp(46, SVE[1], dive), cy = lerp(cy0, 960, dive);
    const P = GLOBE.map(cx0, cy, k, lon0, lat0, { sea: '#3a6a9a', seaD: '#1e3e66', land: '#dccca4' });
    pencil([[60.0, 51.5], [59.2, 54.0], [59.6, 56.0], [59.4, 58.5], [59.3, 61.0], [60.0, 63.5]].map(P), { w: 10, col: '#8a6a4a', a: 0.5, pass2: false, gap: false });
    GLOBE.zone(P, [[61, 36], [75, 36.5], [75, 32], [70, 30], [66, 31.5], [61, 33]], '#c8a060', 0.25, { edge: '#8a6a3a', w: 3 });
    const rk = clamp((t - S0.u2 - 0.15) / (MAP1 - S0.u2 - 0.3)); GLOBE.route(P, [PESH, [66.5, 45], SVE], rk, { col: '#3a8ae0', w: 10, dash: true, label: 'U-2 · 1 МАЯ 1960', t, t0: S0.u2 + 0.6, lx: 120, ly: 0,
      icon: (x, y, a) => { push(x, y, 1.1, a + 1.57); pencil([[0, -26], [0, 26]], { w: 7, col: '#e8eef8', pass2: false }); pencil([[-46, -4], [46, -4]], { w: 6, col: '#e8eef8', pass2: false }); pencil([[-14, 22], [14, 22]], { w: 4, col: '#e8eef8', pass2: false }); pop(); } });
    GLOBE.city(P, PESH[0], PESH[1], 'ПЕШАВАР · ПАКИСТАН', { size: 30 }); GLOBE.city(P, SVE[0], SVE[1], 'СВЕРДЛОВСК', { size: 36, left: true, col: '#ff3a2a' });
    if (dive > 0) { ctx.save(); ctx.globalAlpha = dive; ctx.fillStyle = '#f2f6ff'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }); }
  function sky(t) { vgrad(-300, 1000, ['#3a7ad8', '#6aa8e8', '#a8d0f0', '#e8f0f0'], 1); glow(120, 200, 300, '#fff6d8', 0.5); ell(120, 200, 64, 64, { wash: '#fffbe8', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const r = rng(47900 + q), x = ((r() * 1300 + t * 8) % 1500) - 200; blob([[x, 520 + q * 60], [x + 140, 490 + q * 60], [x + 340, 506 + q * 60], [x + 280, 540 + q * 60], [x + 40, 546 + q * 60]], { wash: '#ffffff', washA: 0.75, line: false }); }
    if (t < EV.u2_spy + 0.1) { const [px, py] = plane(t); pencil([[px + 20, py], [1300, py - 24]], { w: 5, col: '#ffffff', a: 0.8, pass2: false }); push(px, py, 0.8, -0.03); pencil([[-60, 0], [60, 0]], { w: 4, col: '#c8ccd8', pass2: false }); pencil([[0, -8], [18, 0], [0, 8]], { w: 4, col: '#c8ccd8', pass2: false }); pencil([[-36, 0], [-36, -10]], { w: 3, col: '#c8ccd8', pass2: false }); pop(); }
    if (t > EV.u2_hit) { const k = clamp((t - EV.u2_hit) / 0.55), [px, py] = plane(EV.u2_boom), sx = 760, sy = 860, P = []; for (let i = 0; i <= 20; i++) { const u = i / 20 * k; P.push([lerp(sx, px + 30, u) + Math.sin(u * 9) * 10, lerp(sy, py + 20, u) + Math.sin(u * 3.1) * 40]); }
      pencil(P, { w: 16, col: '#e8e8ec', a: 0.85, pass2: false }); pencil(P, { w: 6, col: '#ffffff', pass2: false }); if (k < 1) { const tp = P[P.length - 1]; glow(tp[0], tp[1], 40, '#ffb040', 0.8); } }
    if (t > EV.u2_boom) { const [px, py] = plane(EV.u2_boom), b = clamp((t - EV.u2_boom) / 1.2); for (let q = 0; q < 7; q++) { const r = rng(47920 + q); ell(px + 30 + (r() - 0.5) * 80 * (0.5 + b), py + 20 + (r() - 0.5) * 60 * (0.5 + b), 20 + b * 30, 18 + b * 26, { wash: q % 2 ? '#5a5a62' : '#8a8a92', washA: 0.85 * (1 - b * 0.4), line: false }); }
      if (b < 0.3) glow(px + 30, py + 20, 90, '#ffd060', 1 - b / 0.3);
      if (t > EV.u2_spy - 0.3) { const f = t - (EV.u2_spy - 0.3); for (const [dx, sp, r0] of [[-40, 1, 0.5], [30, 1.3, -0.8]]) { push(px + dx - f * 20 * sp, py + 30 + f * f * 90 * sp, 0.8, r0 + f * 2 * sp); pencil([[-40, 0], [40, 0]], { w: 4, col: '#c8ccd8', pass2: false }); pop(); }
        const cy = py + 60 + f * 70, cx = px + 60 + Math.sin(f * 2) * 10; blob([[cx - 50, cy - 50], [cx, cy - 76], [cx + 50, cy - 50], [cx + 34, cy - 40], [cx, cy - 50], [cx - 34, cy - 40]], { wash: '#f2ece0', washA: 1, w: 2, col: L });
        pencil([[cx - 46, cy - 48], [cx, cy]], { w: 1.4, col: L, pass2: false }); pencil([[cx + 46, cy - 48], [cx, cy]], { w: 1.4, col: L, pass2: false }); ell(cx, cy + 4, 6, 8, { wash: '#4a5a3a', washA: 1, line: false }); } } }
  function city(t) {                                                       // горсовет с башней и шпилем, гостиница-конструктивизм, дома с флагами
    rect(-200, 840, 1500, 220, { wash: '#d8c8a8', washA: 1, w: 2, col: L }); for (let i = 0; i < 26; i++) for (let j = 0; j < 2; j++) rect(-180 + i * 58, 870 + j * 80, 30, 46, { wash: '#6a7a9a', washA: 1, w: 1, col: L });
    push(540, 1060, 0.9); rect(-260, -320, 520, 320, { wash: '#e8d8b0', washA: 1, w: 2.4, col: L }); for (let i = 0; i < 8; i++) { rect(-240 + i * 62, -280, 34, 90, { wash: '#5a6a8a', washA: 1, w: 1.4, col: L }); rect(-240 + i * 62, -160, 34, 90, { wash: '#5a6a8a', washA: 1, w: 1.4, col: L }); }
    rect(-70, -620, 140, 300, { wash: '#e8d8b0', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 4; q++) pencil([[-70 + q * 46, -620], [-70 + q * 46, -320]], { w: 2, col: '#b8a888', pass2: false }); ell(0, -540, 40, 40, { wash: '#f2ece0', washA: 1, w: 2, col: L }); pencil([[0, -540], [0, -568]], { w: 3, col: L, pass2: false }); pencil([[0, -540], [20, -540]], { w: 3, col: L, pass2: false });
    shape([[-50, -620], [0, -800], [50, -620]], { wash: '#c8a850', washA: 1, w: 2, col: L }); pencil([[0, -800], [0, -860]], { w: 4, col: '#c8a850', pass2: false });
    for (const fx of [-200, 200]) { pencil([[fx, -320], [fx, -420]], { w: 4, col: L, pass2: false }); const wv = Math.sin(t * 5 + fx) * 6; shape([[fx, -420], [fx + 70, -414 + wv], [fx + 70, -370 + wv], [fx, -376]], { wash: '#d82a2a', washA: 1, w: 1.6, col: L }); } pop();
    for (const x of [60, 980]) { pencil([[x, 1060], [x, 880]], { w: 4, col: L, pass2: false }); const wv = Math.sin(t * 5 + x) * 8; shape([[x, 880], [x + 90, 888 + wv], [x + 90, 940 + wv], [x, 932]], { wash: '#d82a2a', washA: 1, w: 1.6, col: L }); }
    haze('#c8d8f0', 0.12); }
  function tribune(t) {                                                    // трибуна: гранит, транспарант, громкоговорители, люди в шляпах машут
    rect(220, 1080, 640, 150, { wash: '#8a6a6a', washA: 1, w: 2.4, col: L }); rect(200, 1060, 680, 26, { wash: '#a88a8a', washA: 1, w: 2, col: L });
    rect(250, 1110, 580, 64, { wash: '#c8302a', washA: 1, w: 2, col: L }); txt('МИР · ТРУД · МАЙ', 540, 1144, 42, { col: '#fff6d8', font: 'Osw' });
    for (let q = 0; q < 7; q++) human(290 + q * 85, 1080, 0.42, t, { body: q % 2 ? '#3a3a42' : '#4a4a52', skin: '#f0c8a8', hat: 'cap', hatCol: '#2a2a30', legs: '#2a2a30', armR: Math.sin(t * 3 + q) > 0.3 ? 'wave' : 'down', seed: 4790 + q, face: 'smile' });
    for (const x of [200, 880]) { pencil([[x, 1230], [x, 930]], { w: 5, col: '#3a3a42', pass2: false }); shape([[x, 930], [x + (x < 500 ? 50 : -50), 900], [x + (x < 500 ? 50 : -50), 960]], { wash: '#8a8a92', washA: 1, w: 1.6, col: L }); } }
  function columns(t) {                                                    // колонны демонстрантов с флагами и шарами, оркестр
    crowd(-200, 1300, 1300, 46, t, 47940, { s: 0.55, flags: 0.35, cols: ['#3a4a6a', '#6a3a3a', '#d8c8a8', '#4a6a4a', '#8a6a3a'], skin: '#f0c8a8' });
    for (let q = 0; q < 10; q++) { const r = rng(47960 + q), x = r() * 1200 - 60, y = 1160 + Math.sin(t * 2 + q) * 6; pencil([[x, 1300], [x + 4, y + 30]], { w: 1.2, col: L, pass2: false }); ell(x + 4, y, 22, 28, { wash: ['#e82a2a', '#ffcf30', '#3a8ae0', '#ffffff'][q % 4], washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 4; q++) { const x = 120 + q * 120 + ((t - S0.u2) * 26); human(x, 1420, 0.56, t, { body: '#2a3a5a', skin: '#f0c8a8', hat: 'cap', hatCol: '#2a3a5a', legs: '#2a2a30', armL: 'hold', armR: 'hold', seed: 4800 + q, face: 'calm' });
      push(x + 30, 1420 - 220 * 0.56, 0.56); ell(0, 0, 40, 40, { wash: '#e8b030', washA: 1, w: 2, col: L }); ell(0, 0, 20, 20, { wash: '#a87010', washA: 1, w: 1.4, col: L }); pop(); }
    for (let q = 0; q < 4; q++) { const x = 640 + q * 140 + ((t - S0.u2) * 26); human(x, 1440, 0.6, t, { body: ['#e8e0d0', '#5a8ac0', '#c84a5a', '#f0d070'][q], skin: '#f0c8a8', hat: q % 2 ? 'bun' : 'cap', hatCol: '#6a3a2a', long: q % 2, legs: '#3a3a4a', armR: 'up', seed: 4810 + q, face: 'grin' });
      const bx = x + 40, by = 1440 - 380 * 0.6 - 60 - (t > EV.u2_fest ? (t - EV.u2_fest) * 500 * (q % 2 ? 1 : 0.8) : 0); pencil([[x + 30, 1440 - 330 * 0.6], [bx, by + 30]], { w: 1.2, col: L, pass2: false }); ell(bx, by, 24, 30, { wash: ['#e82a2a', '#3a8ae0', '#ffcf30', '#e82a2a'][q], washA: 1, w: 1.6, col: L }); } }
  function ground(t) {                                                     // брусчатка, бумажные цветы, конфетти, упавший шарик, скамья, урна, мальчик на плечах
    rect(-300, 1460, 1680, 700, { wash: '#a8a098', washA: 1, line: false }); for (let q = 0; q < 16; q++) pencil([[-200, 1480 + q * 30], [1300, 1480 + q * 30]], { w: 1.4, col: '#7a7268', a: 0.6, pass2: false });
    for (let q = 0; q < 30; q++) pencil([[-200 + q * 50, 1460], [-260 + q * 56, 1920]], { w: 1.2, col: '#7a7268', a: 0.4, pass2: false });
    lightPool(420, 1720, 640, 170, 'rgba(255,240,200,0.4)', 0.6);
    for (let q = 0; q < 40; q++) { const r = rng(47990 + q); rect(r() * 1200 - 60, 1500 + r() * 420, 8, 5, { wash: ['#e82a2a', '#ffcf30', '#3a8ae0', '#ffffff'][q % 4], washA: 0.9, line: false, rot: r() * 3 }); }
    for (const [x, y] of [[700, 1800], [900, 1700], [150, 1880]]) { for (let p = 0; p < 5; p++) { const a = p / 5 * 6.283; ell(x + Math.cos(a) * 14, y + Math.sin(a) * 10, 12, 9, { wash: '#f2a0b0', washA: 1, w: 1.2, col: L }); } ell(x, y, 7, 7, { wash: '#ffcf30', washA: 1, line: false }); pencil([[x, y + 8], [x + 20, y + 60]], { w: 3, col: '#3a6a2a', pass2: false }); }
    push(1000, 1860, 0.7); ell(0, 0, 30, 36, { wash: '#3a8ae0', washA: 0.7, w: 1.6, col: L }); pencil([[0, 36], [-40, 70]], { w: 1.2, col: L, pass2: false }); pop();
    human(860, 1620, 0.78, t, { body: '#4a4a52', skin: '#f0c8a8', hat: 'cap', hatCol: '#2a2a30', legs: '#2a2a30', armL: 'up', armR: 'up', seed: 4820, face: 'smile', flip: -1 });
    human(860, 1620 - 300 * 0.78, 0.4, t, { body: '#e8e0d0', skin: '#f0c8a8', hat: 'cap', hatCol: '#c8302a', legs: '#2a3a6a', armR: t > EV.u2_over ? 'point' : 'wave', seed: 4821, face: t > EV.u2_hit ? 'shock' : 'grin', flip: -1 }); }
  function front(t) { for (const [x, ph] of [[-30, 0], [1110, 1.5]]) { pencil([[x, 2000], [x + (x < 500 ? 40 : -40), 1300]], { w: 10, col: '#5a3a1e', pass2: false });
      const P = [], Q = []; for (let i = 0; i <= 10; i++) { const u = i / 10, wv = Math.sin(t * 6 + ph - u * 4) * 24 * u; P.push([x + (x < 500 ? 40 : -40) + (x < 500 ? 1 : -1) * u * 200, 1300 + wv]); Q.push([x + (x < 500 ? 40 : -40) + (x < 500 ? 1 : -1) * u * 200, 1440 + wv]); }
      shape(P.concat(Q.reverse()), { wash: '#d82a2a', washA: 1, w: 2.4, col: L }); for (let k = 1; k < 3; k++) pencil(P.map(p => [p[0], p[1] + k * 46]), { w: 2, col: '#a81a1a', a: 0.5, pass2: false }); } }
  function hud(t) { if (t > EV.u2_over) ekPlate(t, EV.u2_spy - 0.1, 540, 800, 0.95, 'U-2 · ПИЛОТ ФРЭНСИС ПАУЭРС', 'СБИТ РАКЕТОЙ С-75', { col: '#3a8ae0', c2: '#a8d0ff', t1: EV.u2_fest + 0.2 });
    if (t > EV.u2_fest) { const k = popK(t, EV.u2_fest, 0.3); push(640, 820, k * 1.05, -0.08); rect(-170, -60, 340, 120, { wash: '#d82a2a', washA: 1, w: 4, col: L }); txt('1 МАЯ', 0, -10, 60, { col: '#fff6d8', font: 'Osw' }); txt('ПРЯМО В ПРАЗДНИК', 0, 38, 24, { col: '#ffe0c8', font: 'Osw' }); pop(); } }

  WORLD.u2 = (t, u, cat) => {
    if (t < MAP1) { mapPhase(t); return; }
    lay(40, () => sky(t)); lay(14, () => city(t)); lay(5, () => tribune(t)); lay(2.6, () => columns(t)); lay(1.6, () => ground(t));
    lay(1, () => { castShadow(320, 1700, 120, 260, 0.6, 0.3, '#2a2a40'); cat();
      const bx = 450, by = 1060 - (t > EV.u2_fest + 0.2 ? (t - EV.u2_fest - 0.2) * 420 : 0); pencil([[440, 1180], [bx, by + 36]], { w: 1.6, col: L, pass2: false }); ell(bx, by, 32, 40, { wash: '#e82a2a', washA: 1, w: 2, col: L }); ell(bx - 10, by - 14, 8, 10, { wash: '#ffffff', washA: 0.6, line: false }); });
    lay(0.62, () => front(t)); lay(3, () => motes(30, [0, 700, 1080, 1600], '#ffffff', t, 48010, { sp: 10, vx: 8, sz: 3, a: 0.5, wob: 16 }));
    lay(20, () => rays(120, 200, 0.9, 0.6, 1600, '#fff6d8', 0.1, 6, t));
    if (t < MAP1 + 0.3) scr(() => screenFill('#f2f6ff', 1 - (t - MAP1) / 0.3)); depthFog('#c8d8f0', 0.025);
  };
  DIR.u2 = {
    outfit: 'soviet', light: { side: -1, rim: '#fff6d8' }, grade: ['#3a4a6a', 0.03], hud,
    act: () => [[S0.u2, 'grin'], [EV.u2_over, 'suspicious'], [EV.u2_hit, 'shock'], [EV.u2_spy, 'awe'], [EV.u2_fest, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: 1700, s: 0.92, look: t > EV.u2_over && t < EV.u2_fest ? [0.6, -1] : t > EV.u2_fest ? [-0.2, 0.1] : [0.6, -0.3],
      hand: t > EV.u2_fest + 0.2 ? [180, -620] : [150, -560], point: t > EV.u2_hit && t < EV.u2_spy, squash: Math.abs(t - EV.u2_boom) < 0.12 ? 0.05 : 0 }),
    cam: () => [[S0.u2, 540, 960, 0], [MAP1, 540, 1000, 0.04], [EV.u2_hit, 640, 820, 0.08], [EV.u2_spy, 680, 760, 0.1], [EV.u2_fest, 520, 1000, 0.04], [S1.u2, 520, 1020, 0.08]]
  };
  TRANS_IN.u2 = { a: 0.08, b: 0.34, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); const xW = W * (e * 1.3 - 0.15), P = new Path2D(); P.moveTo(0, 0);
    for (let y = 0; y <= H; y += 60) P.lineTo(xW + Math.sin(y * 0.006 + t * 10) * 90, y); P.lineTo(0, H); P.closePath(); ctx.save(); ctx.clip(P); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.strokeStyle = '#d82a2a'; ctx.lineWidth = 60; ctx.beginPath(); for (let y = 0; y <= H; y += 60) { const x = xW + Math.sin(y * 0.006 + t * 10) * 90; y ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); } };
})();
