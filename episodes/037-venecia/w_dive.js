/* 037 — сцена `dive` (s1): «Под дворцами — лес вверх ногами: миллионы стволов, вбитых в ил.»
   Разрез: верхняя треть — над водой (низ палаццо, набережная с людьми, днище гондолы снизу), граница воды y≈760;
   ниже — бирюзовая толща, каменная плита фундамента (истрийский камень на лиственничных досках) и лес свай до ила.
   Главный свет — солнце сверху: лучи сквозь поверхность, блики-каустика на сваях, темнота к илу. Том в акваланге:
   на «лес» камера отъезжает — свай целый лес; на «вверх ногами» поверх свай проступает перевёрнутое дерево (крона в иле);
   на «миллионы» — табло-счётчик; на «ил» Том тычет в ил — облако мути. */
(() => {
  const L = VEC.ink, WS = 760, PL = 880, MUD = 1840;
  EV.dv_forest = wtk('s1', 'лес'); EV.dv_upside = wtk('s1', 'ногами:'); EV.dv_mil = wtk('s1', 'миллионы'); EV.dv_mud = wtk('s1', 'ил.');
  KEYW.push('ногами:', 'ил.');
  function above(t) {                                                // над водой: небо, низ палаццо, люди, гондола
    vgrad(-600, WS, ['#f0b080', '#ffe0b0'], 1);
    palazzo(-380, WS - 60, 420, 520, VEC.ochre, t, { seed: 11, plants: 1, pali: false }); palazzo(60, WS - 60, 360, 480, VEC.pink, t, { seed: 12, laundry: 1, pali: false });
    palazzo(440, WS - 60, 400, 560, VEC.cin, t, { seed: 13, pali: false, floors: 4 }); palazzo(860, WS - 60, 420, 500, VEC.cream, t, { seed: 14, plants: 1, pali: false });
    rect(-600, WS - 60, 2200, 60, { wash: VEC.stone, washA: 1, w: 2, col: L });
    const P = [[-100, '#2a4a8a', 'hold', 'phone'], [60, '#e8b030', 'wave'], [240, '#c84a3a', 'swing'], [420, '#3a3a44', 'hold', 'stick'], [600, '#4a8a6a', 'wave'], [780, '#e86a8a', 'hold', 'phone'], [980, '#8a5a3a', 'swing'], [1140, '#3a6ac8', 'hold']];
    P.forEach(([x, c, a, pr], i) => human(x + Math.sin(t * 0.6 + i) * 30, WS - 60, 0.6, t, { body: c, hat: i % 3 === 0 ? 'brim' : (i % 3 === 1 ? 'cap' : undefined), hatCol: '#f4f0e8', legs: '#2a2a36', armR: a, prop: pr, seed: 37100 + i, face: 'smile', flip: i % 2 ? -1 : 1 }));
  }
  function surface(t) {                                              // поверхность снизу: зеркальная плёнка, днище гондолы, каустика
    rect(-900, WS - 6, 2900, 22, { wash: VEC.lagoonL, washA: 0.9, line: false });
    const pts = []; for (let x = -900; x <= 2000; x += 40) pts.push([x, WS + Math.sin(x * 0.02 + t * 3) * 6]); pencil(pts, { w: 4, col: '#e8fff8', a: 0.9, pass2: false, gap: false });
    const gx = 200 + ((t * 70) % 1400); push(gx, WS + 8, 0.9); blob([[-330, -10], [330, -10], [300, 26], [0, 40], [-300, 26]], { wash: '#141014', washA: 1, w: 2, col: L }); pencil([[-180, 30], [-150, 160]], { w: 8, col: VEC.woodL, pass2: false }); pop();
  }
  function deep(t) {                                                 // толща: градиент, лучи, плита фундамента, сваи, ил, жизнь
    vgrad(WS, 2300, ['#3ab0a8', '#1a6a70', '#0a3038', '#061a20'], 1);
    for (let i = 0; i < 5; i++) shaft(80 + i * 240 + Math.sin(t * 0.5 + i) * 30, WS, 90, 900, 0.12 - i * 0.04, 'rgba(200,255,240,1)', 0.12);
    rect(-700, PL - 60, 2500, 40, { wash: VEC.stone, washA: 1, w: 2, col: L }); for (let i = 0; i < 18; i++) rect(-700 + i * 140, PL - 20, 130, 30, { wash: i % 2 ? VEC.larch : VEC.woodL, washA: 1, w: 1.4, col: L });
    for (let i = 0; i < 18; i++) pencil([[-640 + i * 140, PL - 18], [-640 + i * 140, PL + 8]], { w: 1.4, col: VEC.woodD, pass2: false });
    const r = rng(37120);
    for (let row = 2; row >= 0; row--) { const sp = [170, 120, 84][row], wd = [44, 28, 18][row], n = Math.ceil(2600 / sp);
      for (let i = 0; i < n; i++) { const x = -700 + i * sp + row * 37 + r() * 14; pile(x, PL + 10, MUD - PL + 60, wd, t, { col: row === 0 ? (i % 3 ? VEC.wood : VEC.larch) : (row === 1 ? '#6a4a2a' : '#3a2a1c') }); }
      if (row > 0) rect(-900, PL, 2900, MUD - PL + 100, { wash: '#1a6a70', washA: row === 2 ? 0.35 : 0.22, line: false }); }
    for (let i = 0; i < 9; i++) lightPool(-300 + i * 220, PL + 300 + (i % 3) * 200, 50, 160, 'rgba(200,255,240,1)', 0.08);
    for (let i = 0; i < 12; i++) { const x = -300 + i * 140 + Math.sin(t * 1.3 + i) * 20, y = PL + 120 + (i % 4) * 90; ell(x, y, 46, 8, { wash: '#e8fff8', washA: 0.12, line: false, rot: 0.3 }); }
    blob([[-900, MUD], [-200, MUD - 30], [500, MUD + 10], [1300, MUD - 20], [2000, MUD], [2000, 2400], [-900, 2400]], { wash: VEC.mud, washA: 1, w: 2.4, col: L });
    for (let i = 0; i < 90; i++) { ctx.fillStyle = i % 2 ? 'rgba(20,14,8,0.45)' : 'rgba(120,100,60,0.35)'; ctx.fillRect(r() * 2600 - 700, MUD + 20 + r() * 600, 5 + r() * 10, 3 + r() * 3); }
    for (let i = 0; i < 6; i++) { push(-200 + i * 300, MUD + 30, 1); ell(0, 0, 22, 12, { wash: '#e8d8c0', washA: 1, w: 1.2, col: L }); pencil([[-18, -4], [18, 4]], { w: 1.2, col: '#a89878', pass2: false }); pop(); }
    for (let i = 0; i < 3; i++) { push(900 + i * 160, MUD + 10, 0.8, 0, i % 2 ? -1 : 1); ell(0, -14, 30, 18, { wash: '#c8502e', washA: 1, w: 1.6, col: L }); for (const d of [-1, 1]) { pencil([[d * 26, -20], [d * 54, -40], [d * 60, -28]], { w: 4, col: '#c8502e', pass2: false }); for (let q = 0; q < 3; q++) pencil([[d * (10 + q * 8), -6], [d * (16 + q * 10), 8]], { w: 3, col: '#a8401e', pass2: false }); } pop(); }
    for (let i = 0; i < 8; i++) fishV(-100 + i * 170, PL + 160 + (i % 3) * 140, 0.8 + (i % 2) * 0.3, t, ['#c8d8d0', '#e8c060', '#a8c0c8', '#f0a070'][i % 4], i * 1.7);
    push(1080 + Math.sin(t * 0.7) * 30, 1320, 1); const ee = []; for (let q = 0; q <= 14; q++) ee.push([-q * 18, Math.sin(t * 4 + q * 0.6) * 12]); pencil(ee, { w: 14, col: '#5a6a3a', pass2: false }); ell(8, 0, 14, 9, { wash: '#6a7a4a', washA: 1, w: 1.4, col: L }); pop();
    for (let i = 0; i < 5; i++) { push(200 + i * 260, MUD - 6, 1); for (let q = 0; q < 4; q++) line([[q * 10 - 15, 0], [q * 12 - 20 + Math.sin(t * 2 + q + i) * 10, -60 - q * 14]], { w: 5, col: '#2a7a4a', pass2: false }); pop(); }
    moodDark(540, 900, 600, 1500, '#02080c', 0.25);
  }
  function upside(t) {                                               // перевёрнутое дерево проступает поверх свай (схема-призрак)
    if (t < EV.dv_upside - 0.05) return; const k = clamp((t - EV.dv_upside + 0.05) / 0.35);
    push(820, PL + 60, 1); ctx.save(); ctx.globalAlpha = 0.85 * k; pencil([[0, 0], [0, 620 * k]], { w: 26, col: '#f4e8c8', pass2: false });
    for (let i = 0; i < 7; i++) { const y = 380 + i * 50, w = 60 + i * 40; line([[0, y * k], [-w * k, (y + 120) * k]], { w: 6, col: '#f4e8c8', pass2: false }); line([[0, y * k], [w * k, (y + 120) * k]], { w: 6, col: '#f4e8c8', pass2: false }); }
    for (let i = 0; i < 9; i++) ell((i - 4) * 50 * k, (640 + Math.abs(i - 4) * -20) * k, 60 * k, 44 * k, { wash: '#7ac08a', washA: 0.6, w: 2, col: '#f4e8c8' }); ctx.restore();
    if (k > 0.6) { push(0, -40, 1); txt('ЛЕС ВВЕРХ НОГАМИ', 0, 0, 46, { col: '#fff6e0', font: 'Osw' }); pop(); } pop();
  }
  function counter(t) { if (t < EV.dv_mil - 0.05) return; const k = popK(t, EV.dv_mil - 0.05, 0.3), n = Math.round(1000000 * sm(clamp((t - EV.dv_mil) / 0.8)));
    push(720, 1420, k, -0.03); rect(-260, -70, 520, 140, { wash: 'rgba(10,20,24,0.9)', washA: 0.9, w: 3, col: VEC.gold }); txt(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (n >= 1000000 ? '+' : ''), 0, -10, 64, { col: VEC.gold, font: 'Osw' }); txt('СТВОЛОВ ПОД ГОРОДОМ', 0, 44, 28, { col: '#e8fff8', font: 'Osw' }); pop(); }
  function silt(t) { if (t < EV.dv_mud - 0.05) return; const k = clamp((t - EV.dv_mud + 0.05) / 1.2), r = rng(37130);
    for (let i = 0; i < 18; i++) { const a = -Math.PI * r(), d = 30 + k * (120 + r() * 160); ell(560 + Math.cos(a) * d, MUD - 20 + Math.sin(a) * d * 0.6, 30 + k * 40, 22 + k * 30, { wash: '#8a7a5a', washA: 0.55 * (1 - k * 0.6), line: false }); } }
  function front(t) { for (const x of [-220, 1300]) { pile(x, PL - 200, 1300, 90, t, { col: '#3a2416' }); } motes(16, [-100, WS + 40, 1200, MUD], '#e8fff8', t, 37140, { sp: -30, vx: 0, sz: 8, a: 0.5, wob: 10 }); }
  WORLD.dive = (t, u, cat) => {
    lay(18, () => above(t)); lay(8, () => surface(t)); lay(3, () => { deep(t); upside(t); }); lay(1, () => { cat(); silt(t); counter(t);
      for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i * 0.17) % 1; ell(470 + Math.sin(i + t * 3) * 10, 1360 - ph * 400, 6 + i, 6 + i, { wash: '#e8fff8', washA: 0.7 * (1 - ph), w: 1, col: '#ffffff' }); } });
    lay(0.65, () => front(t));
  };
  DIR.dive = {
    outfit: 'scuba', light: { side: 1, rim: '#a8fff0' }, grade: ['#0a3a44', 0.08],
    act: () => [[S0.dive, 'awe'], [EV.dv_forest, 'shock'], [EV.dv_upside, 'grin'], [EV.dv_mil, 'awe'], [EV.dv_mud, 'suspicious']],
    pose: (t, u, b) => { const poke = t > EV.dv_mud && t < EV.dv_mud + 0.6, sw = Math.sin(t * 2) * 14;
      return Object.assign(b, { x: 360 + Math.sin(t * 0.8) * 20, y: 1720 + sw, s: 0.95, rot: Math.sin(t * 1.3) * 0.05, look: poke ? [0.3, 0.9] : (t > EV.dv_upside ? [0.6, -0.2] : [0.2, -0.8]), hand: poke ? [200, 40] : [180, -330], point: t > EV.dv_forest && t < EV.dv_mil, walk: t * 4 }); },
    cam: () => [[S0.dive, 560, 1500, 0.2], [EV.dv_forest, 560, 1300, 0.0, 'x'], [EV.dv_upside, 600, 1280, -0.02], [EV.dv_mil, 580, 1280, 0.02], [EV.dv_mud, 540, 1420, 0.1, 'x'], [S1.dive, 540, 1440, 0.12]]
  };
  TRANS_IN.dive = { a: 0.1, b: 0.35, fx(k, t, A, B) { const e = sm(k); drawBuf(B); scr(() => { const r = rng(37150); for (let i = 0; i < 60; i++) { const x = r() * W, y = H - ((r() * H + e * 2400) % (H + 200)); ell(x, y, 10 + r() * 30, 10 + r() * 30, { wash: '#e8fff8', washA: 0.8 * (1 - e), w: 2, col: '#ffffff' }); } ctx.save(); ctx.globalAlpha = 1 - e; ctx.fillStyle = '#0a3a44'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
