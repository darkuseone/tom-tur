/* 044 — сцена `today` (t1, 2026): «А сегодня огонь Баку — на небоскрёбах: Пламенные башни, больше десяти тысяч огней.»
   Ночь, смотровая терраса Нагорного парка. Главный свет — сами Пламенные башни: их LED-пламя заливает всё оранжевым справа, тени — влево.
   Внизу — бухта, бульвар с колесом обозрения, телебашня, огни города. На террасе: пара с селфи, туристы с телефонами, мальчишка с шариком,
   продавец чая, собака. На «огонь» у Тома на ладони вспыхивает живой огонёк газа (как в 1700-х), на «небоскрёбах» он «перепрыгивает» на башни:
   фасады загораются снизу вверх; на «десяти тысяч» — счётчик огней 0 → 10 000+. Переход — кадр рассыпается на LED-пиксели и загорается заново. */
(() => {
  const L = BKC.ink;
  EV.td_fire = wtk('t1', 'огонь'); EV.td_sky = wtk('t1', 'небоскрёбах:'); EV.td_tow = wtk('t1', 'Пламенные'); EV.td_10k = wtk('t1', 'десяти'); EV.td_lights = wtk('t1', 'огней.');
  KEYW.push('огонь', 'небоскрёбах:', 'огней.');
  const led = t => t < EV.td_sky - 0.1 ? 0 : sm(clamp((t - EV.td_sky + 0.1) / 0.8)), cnt = t => t < EV.td_10k - 0.1 ? 0 : sm(clamp((t - EV.td_10k + 0.1) / 1.1));

  function sky(t) { vgrad(-300, 1400, ['#05040e', '#140c24', '#2a1430', '#4a1e2a'], 1); const r = rng(45100); for (let q = 0; q < 60; q++) { ctx.fillStyle = `rgba(240,230,255,${0.2 + r() * 0.5})`; ctx.fillRect(-200 + r() * 1500, -300 + r() * 1000, 3, 3); }
    ell(160, 330, 46, 46, { wash: '#f4ecd8', washA: 1, line: false }); glow(160, 330, 90, 'rgba(255,250,230,1)', 0.25); }
  function bay(t) {                                                         // бухта: бульвар, колесо обозрения, телебашня, огни, корабли
    caspian(1240, 1420, t, { col: '#141a3a', colD: '#0a0c20', hl: '#ff9a4a' }); for (let q = 0; q < 16; q++) { const x = -200 + q * 100; pencil([[x, 1260 + (q % 4) * 30], [x + 50, 1260 + (q % 4) * 30]], { w: 4, col: '#ffcf6a', a: 0.4, pass2: false }); }
    const g = blob([[-400, 1220], [200, 1200], [700, 1215], [1500, 1190], [1500, 1250], [-400, 1250]], { wash: '#1a1424', washA: 1, w: 1.6, col: '#05040a' });
    for (let q = 0; q < 40; q++) { const r = rng(45110 + q); ell(-300 + r() * 1700, 1200 + r() * 40, 3, 3, { wash: r() > 0.5 ? '#ffd890' : '#8ac8ff', washA: 0.9, line: false }); }
    push(-60, 1210, 0.5); ell(0, -200, 190, 190, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#8ac8ff' }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283 + t * 0.2; pencil([[0, -200], [Math.cos(a) * 190, -200 + Math.sin(a) * 190]], { w: 2, col: '#8ac8ff', a: 0.6, pass2: false }); ell(Math.cos(a) * 190, -200 + Math.sin(a) * 190, 10, 10, { wash: '#ffcf6a', washA: 1, line: false }); } pencil([[-60, 0], [0, -200], [60, 0]], { w: 6, col: '#3a4a6a', pass2: false }); pop();
    push(250, 1180, 0.4); pencil([[0, 0], [0, -600]], { w: 16, col: '#3a3a5a', pass2: false }); ell(0, -460, 40, 24, { wash: '#2a2a4a', washA: 1, w: 1.4, col: L }); ell(0, -600, 6, 6, { wash: '#ff3a2a', washA: 1, line: false }); glow(0, -600, 30, 'rgba(255,60,40,1)', 0.5); pop();
    for (const [x, s] of [[560, 0.4], [880, 0.3]]) { push(x + Math.sin(t * 0.3) * 20, 1330, s); shape([[-200, 0], [200, 0], [230, -50], [-220, -50]], { wash: '#2a2a3a', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 6; q++) ell(-150 + q * 60, -30, 8, 8, { wash: '#ffd890', washA: 1, line: false }); pop(); } }
  function city(t) {                                                         // склон с домами под башнями: окна, крыши, деревья
    const g = blob([[-400, 1400], [200, 1330], [700, 1300], [1500, 1260], [1500, 1700], [-400, 1700]], { wash: '#1e1626', washA: 1, w: 2, col: '#05040a' });
    for (let q = 0; q < 14; q++) { const r = rng(45130 + q), x = -300 + q * 120, h = 80 + r() * 120, y = 1440 - q * 10; rect(x, y - h, 100, h, { wash: '#2a2030', washA: 1, w: 1.2, col: '#05040a' }); for (let w = 0; w < 6; w++) rect(x + 10 + (w % 3) * 30, y - h + 14 + Math.floor(w / 3) * 34, 18, 20, { wash: rng(45140 + q * 7 + w)() > 0.4 ? '#ffcf8a' : '#1a1420', washA: 1, w: 1, col: '#05040a' }); }
    for (let q = 0; q < 8; q++) { const x = -250 + q * 200; blob(ellPts(x, 1440, 60, 40, 0, 0, 9), { wash: '#1a2a1e', washA: 1, w: 1.4, col: '#05040a' }); } }
  function towers(t) { const k = led(t); flameTowers(780, 1470, 0.85, t, { led: k, night: 1 }); if (k > 0 && k < 1) { for (let q = 0; q < 3; q++) { const x = 780 + (q - 1) * 180, y = 1470 - 760 * k; ell(x, y, 120, 20, { wash: '#ffe0a0', washA: 0.6 * (1 - k), line: false }); } }
    glow(780, 1050, 500, 'rgba(255,130,50,1)', 0.16 * k); }
  function terrace(t) {                                                      // смотровая терраса: балюстрада, фонари, люди с телефонами, чай, собака
    const k = led(t), fl = rect(-600, 1660, 2300, 1000, { wash: '#3a2e30', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) pencil([[-600 + q * 200, 1660], [-900 + q * 260, 2660]], { w: 2, col: '#140e10', a: 0.6, pass2: false }); shadeG(fl.path, -600, 0, 1700, 0, '#000000', 0.45);
    rect(-600, 1580, 2300, 30, { wash: '#7a6a5a', washA: 1, w: 2, col: L }); for (let x = -580; x < 1700; x += 46) { blob([[x, 1660], [x - 8, 1640], [x, 1620], [x + 8, 1640]], { wash: '#6a5a4a', washA: 1, w: 1.4, col: L }); pencil([[x, 1660], [x, 1610]], { w: 10, col: '#6a5a4a', pass2: false }); }
    for (const x of [-120, 1180]) { pencil([[x, 1660], [x, 1300]], { w: 10, col: '#2a2a30', pass2: false }); ell(x, 1290, 22, 30, { wash: '#ffe8b0', washA: 1, w: 1.6, col: L }); }
    [[520, '#c8402a', 'hold', 'phone', 1], [620, '#2a3a5a', 'hold', undefined, -1], [960, '#3a5a3a', 'point', undefined, -1], [1080, '#5a2a4a', 'hold', 'phone', -1]].forEach(([x, c, a, pr, fl2], i) =>
      human(x, 1690, 0.74, t, { body: c, legs: '#1a1a24', skin: '#d8a888', hair: ['#1a1410', '#3a2410', '#1a1410', '#6a4a2a'][i], hat: i === 2 ? 'cap' : undefined, hatCol: '#2a2a2a', armR: a, prop: pr, seed: 45150 + i, face: k > 0.5 ? 'happy' : 'calm', flip: fl2, long: i === 3 ? 1 : 0 }));
    human(760, 1700, 0.48, t, { body: '#e8c040', legs: '#2a3a5a', skin: '#d8a888', hair: '#2a1a10', armR: 'up', seed: 45160, face: 'happy' }); pencil([[790, 1360], [800, 1180]], { w: 2, col: '#e8e0d0', pass2: false }); ell(805, 1140, 40, 50, { wash: BKC.red, washA: 1, w: 1.6, col: L });
    push(1300, 1700, 0.7); rect(-80, -120, 160, 120, { wash: '#6a3a2a', washA: 1, w: 2, col: L }); blob([[-30, -120], [-40, -200], [0, -230], [40, -200], [30, -120]], { wash: '#c8a04a', washA: 1, w: 2, col: L }); for (const dx of [-60, 50]) { blob([[dx - 10, -120], [dx - 14, -150], [dx, -162], [dx + 14, -150], [dx + 10, -120]], { wash: '#c8402a', washA: 0.85, w: 1.2, col: L }); } pop();
    human(1420, 1710, 0.72, t, { body: '#e8e0d0', legs: '#1a1a24', skin: '#c8906a', hair: '#1a1410', beard: 1, armR: 'hold', seed: 45170, face: 'calm', flip: -1 });
    push(420, 1720, 0.42); blob([[-60, 0], [-50, -40], [20, -46], [60, -30], [70, 0]], { wash: '#c8a07a', washA: 1, w: 2, col: L }); ell(70, -46, 18, 14, { wash: '#c8a07a', washA: 1, w: 1.6, col: L }); pop();
    lightPool(820, 1700, 900, 90, '#ff9a4a', 0.3 * (0.4 + k)); for (const x of [520, 960, 1080]) castShadow(x, 1690, 60, 220, -0.9, 0.3); }
  function front(t) { push(0, 260, 1); for (let q = 0; q < 6; q++) { const y = 1700 + q * 60; blob([[1200, y], [1330, y - 50], [1460, y - 10], [1340, y + 30]], { wash: q % 2 ? '#1a2a1a' : '#24361e', washA: 1, w: 1.6, col: '#05040a' }); }
    pencil([[1500, 2100], [1300, 1700]], { w: 16, col: '#140e0a', pass2: false }); for (let q = 0; q < 4; q++) ell(1240 + q * 40, 1760 + q * 50, 16, 18, { wash: BKC.red, washA: 1, w: 1.4, col: '#05040a' }); pop(); }
  function palmFlame(t) { if (t < EV.td_fire - 0.1 || t > EV.td_sky + 0.3) return; const k = popK(t, EV.td_fire - 0.1, 0.25) * (t > EV.td_sky ? 1 - (t - EV.td_sky) / 0.3 : 1); gasFlame(470, 1290, 0.32 * k, t, 45180); glow(470, 1260, 80, 'rgba(255,170,80,1)', 0.4 * k);
    if (t > EV.td_sky - 0.05) { const f = clamp((t - EV.td_sky + 0.05) / 0.35); ell(lerp(470, 820, f), lerp(1260, 900, f) - Math.sin(f * Math.PI) * 200, 20, 20, { wash: BKC.fireL, washA: 1, line: false }); glow(lerp(470, 820, f), lerp(1260, 900, f) - Math.sin(f * Math.PI) * 200, 60, 'rgba(255,190,90,1)', 0.6); } }

  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => bay(t)); lay(9, () => city(t)); lay(6, () => towers(t)); lay(1.4, () => terrace(t)); lay(1, () => { cat(); palmFlame(t); castShadow(300, 1760, 110, 260, -0.9, 0.35); }); lay(0.6, () => front(t));
    lay(2.5, () => motes(30, [200, 1300, 600, 1700], '#ffb060', t, 45190, { sp: -16, vx: 4, sz: 3, a: 0.6 * (0.3 + led(t)), wob: 12 }));
    scr(() => moodDark(820, 1000, 600, 1500, '#05030a', 0.45)); depthFog('#2a1426', 0.05);
  };
  DIR.today = {
    outfit: 'hoodieBAKU', light: { side: 1, rim: '#ff9a4a' }, grade: ['#3a1a2a', 0.05],
    hud: t => { bkPlate(t, EV.td_tow, 560, 800, 0.8, 'ПЛАМЕННЫЕ БАШНИ · 182 М', 'LED-ФАСАДЫ: ОГОНЬ ВМЕСТО НЕФТИ');
      if (t > EV.td_10k - 0.1) { const k = popK(t, EV.td_10k - 0.1, 0.3), n = Math.round(cnt(t) * 10000); push(560, 1010, 0.9 * k, 0.02); rect(-230, -50, 460, 100, { wash: 'rgba(16,6,4,0.92)', washA: 1, w: 3, col: BKC.fire });
        txt(`${n.toLocaleString('ru-RU')}${n >= 10000 ? '+' : ''} ОГНЕЙ`, 0, 4, 54, { col: BKC.fireL, font: 'Osw' }); pop(); } },
    act: () => [[S0.today, 'awe'], [EV.td_fire, 'grin'], [EV.td_sky, 'shock'], [EV.td_tow, 'awe'], [EV.td_10k, 'proud'], [EV.td_lights, 'laugh']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.25)), palm = t > EV.td_fire - 0.15 && t < EV.td_sky + 0.2;
      return Object.assign(b, { x: lerp(160, 300, w), y: 1760, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.td_sky ? [0.7, -0.8] : palm ? [0.8, 0.0] : [0.8, -0.3],
        hand: palm ? [190, -500] : t > EV.td_tow ? [200, -520] : [150, -300], point: t > EV.td_tow, squash: t > EV.td_sky && t < EV.td_sky + 0.3 ? 0.05 : 0, tailUp: t > EV.td_sky }); },
    cam: () => [[S0.today, 600, 1200, 0.06], [EV.td_fire, 500, 1230, 0.14], [EV.td_sky, 640, 1100, -0.06], [EV.td_tow, 680, 1060, -0.02], [EV.td_10k, 640, 1120, 0.02], [S1.today, 620, 1130, 0.05]]
  };
  TRANS_IN.today = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = sm(k), cw = 60, cols = Math.ceil(W / cw), rows = Math.ceil(H / cw), r = rng(45195);   // кадр рассыпается на LED-пиксели
    scr(() => { ctx.drawImage(A, 0, 0); for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const th = r() * 0.7 + (rows - j) / rows * 0.3, x = i * cw, y = j * cw;
        if (e > th) { ctx.drawImage(B, x, y, cw, cw, x, y, cw, cw); const g = clamp(1 - (e - th) / 0.15); if (g > 0) { ctx.fillStyle = `rgba(255,140,50,${0.8 * g})`; ctx.fillRect(x + 4, y + 4, cw - 8, cw - 8); } }
        else if (e > th - 0.12) { ctx.fillStyle = 'rgba(10,4,2,0.85)'; ctx.fillRect(x, y, cw, cw); ctx.fillStyle = 'rgba(255,120,40,0.6)'; ctx.fillRect(x + 22, y + 22, 16, 16); } } }); } };
})();
