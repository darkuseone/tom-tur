/* 045 — сцена `button` (кнопка, 2026, ночь). Светошоу в Гизе: пирамиды в цветной подсветке, лучи прожекторов, зрители с телефонами.
   «Отправь» — Том держит «ДЕЛО: НОС СФИНКСА · НАПОЛЕОН — ОПРАВДАН», складывает в бумажный самолётик и запускает над пирамидами.
   «винит Наполеона» — на пирамиду Хафра проецируется треуголка и «НЕ ОН!». «Пиши» — ПОДПИШИСЬ (движок, EV.endcard), Том отходит вправо, кадр держится до конца.
   Одна концовка: после голоса ничего не происходит (только тот же кадр ≤ 0,8 с). Петля: ночной Сфинкс анфас ↔ закатный Сфинкс хука. */
(() => {
  const L = CAC.ink, BLU = '#5a7aff', VIO = '#b05aff', GLD = '#ffc040', RD = '#ff3a2a';
  EV.bt_send = wtk('x1', 'Отправь'); EV.bt_nap = wtk('x1', 'Наполеона.'); EV.endcard = wtk('x1', 'Пиши');
  const FOLD = () => EV.bt_send + 0.55, THROW = () => EV.bt_send + 0.85;
  const HX = 290, HY = 960, HS = 0.78;                                          // Сфинкс слева, выше плашки ПОДПИШИСЬ

  function sky(t) { vgrad(-300, 1300, ['#060818', '#101a40', '#2a2050', '#3a2a50'], 1);
    for (let q = 0; q < 70; q++) { const r = rng(46600 + q), x = -300 + r() * 1700, y = -200 + r() * 1100, tw = 0.5 + 0.5 * Math.sin(t * 3 + q); ell(x, y, 2 + r() * 2, 2 + r() * 2, { wash: '#fff6e0', washA: 0.4 + 0.6 * tw, line: false }); }
    glow(900, 300, 120, 'rgba(240,240,255,1)', 0.25); ell(900, 300, 40, 40, { wash: '#f4f0e0', washA: 1, line: false }); ell(888, 292, 8, 6, { wash: '#d8d4c4', washA: 1, line: false }); }
  function beams(t) {                                                            // лучи прожекторов из-за пирамид, медленно ходят
    for (let q = 0; q < 6; q++) { const x = 100 + q * 180, a = -1.57 + Math.sin(t * 0.9 + q * 1.3) * 0.35, c = [BLU, VIO, GLD][q % 3];
      ctx.save(); ctx.globalAlpha = 0.16; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 14, 1180); ctx.lineTo(x + Math.cos(a - 0.05) * 1500, 1180 + Math.sin(a - 0.05) * 1500); ctx.lineTo(x + Math.cos(a + 0.05) * 1500, 1180 + Math.sin(a + 0.05) * 1500); ctx.lineTo(x + 14, 1180); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  function pyramids(t) {                                                         // Хуфу в золоте, Хафра в сине-фиолетовом, малая — в красном; проекция «НЕ ОН!»
    pyramidCA(820, 1200, 760, 520, t, { side: 1, lit: '#7a6ad8', dk: '#2a2060', rows: 18, cap: true }); pyramidCA(120, 1200, 640, 440, t, { side: 1, lit: '#e8b060', dk: '#5a3a20', rows: 16 }); pyramidCA(1260, 1200, 300, 200, t, { side: 1, lit: '#d85a6a', dk: '#4a1a2a', rows: 8 });
    if (t > EV.bt_nap - 0.05) { const k = popK(t, EV.bt_nap - 0.05, 0.3), fl = 0.85 + 0.15 * Math.sin(t * 30); push(820, 960, k); ctx.save(); ctx.globalAlpha = fl; ctx.globalCompositeOperation = 'lighter';
      poly([[-150, 36], [0, -86], [150, 36], [0, 4]], { wash: '#ffe8a0', washA: 0.95, line: false }); ell(0, 8, 16, 16, { wash: '#ff6a6a', washA: 1, line: false });
      txt('НЕ ОН!', 0, 110, 70, { col: '#ffe8a0', font: 'Osw' }); ctx.restore(); ctx.save(); ctx.strokeStyle = RD; ctx.lineWidth = 10; ctx.globalAlpha = k; ctx.beginPath(); ctx.moveTo(-140, -80); ctx.lineTo(140, 50); ctx.stroke(); ctx.restore(); pop(); } }
  function sphinx(t) {                                                           // Сфинкс анфас в тёплой подсветке, грудь в песке, площадка с прожекторами
    glow(HX, HY + 60, 260, 'rgba(255,150,80,1)', 0.18); push(HX, HY, HS); sphinxHead(0, 0, 1, t, { nose: 0, marks: 1 }); pop();
    const sd = blob([[HX - 360, HY + 380], [HX - 260, HY + 230], [HX - 120, HY + 210], [HX + 130, HY + 214], [HX + 270, HY + 230], [HX + 380, HY + 380]], { wash: '#8a5a3a', washA: 1, w: 2.2, col: L }); shadeG(sd.path, 0, HY + 210, 0, HY + 380, '#2a1a10', 0.5);
    for (const x of [HX - 200, HX + 200]) { rect(x - 24, HY + 340, 48, 30, { wash: '#2a2a32', washA: 1, w: 1.4, col: L }); ell(x, HY + 340, 18, 8, { wash: '#ffe0a0', washA: 1, line: false }); } }
  function stands(t) {                                                           // трибуны: ряды кресел, зрители-силуэты с горящими телефонами, звуковые башни
    for (let r = 0; r < 3; r++) { const y = 1440 + r * 90; rect(-600, y, 2300, 26, { wash: '#1a1828', washA: 1, w: 1.4, col: '#000' }); crowd(-200 + r * 40, 1300 - r * 40, y - 4, 14 - r * 2, t, 46610 + r, { s: 0.8 + r * 0.12, phones: 1, cols: ['#1a1a2a', '#22223a', '#2a1a2a', '#1a2a2a', '#2a2a2a'] });
      for (let q = 0; q < 10; q++) { const x = -160 + q * 140 + r * 30; if (hsh(q, r, 46620) % 3 === 0) { ell(x, y - 70 - r * 6, 6, 9, { wash: '#bfe0ff', washA: 1, line: false }); glow(x, y - 70 - r * 6, 22, 'rgba(190,224,255,1)', 0.35); } } }
    for (const x of [-60, 1140]) { rect(x - 40, 1200, 80, 300, { wash: '#14141c', washA: 1, w: 1.6, col: '#000' }); for (let q = 0; q < 3; q++) ell(x, 1250 + q * 80, 26, 26, { wash: '#2a2a3a', washA: 1, w: 2, col: '#000' }); } }
  function ground(t) {                                                           // помост перед трибунами: доски, кабели, пульт техника, бутылки воды, программка
    const g = rect(-600, 1700, 2300, 500, { wash: '#2a2230', washA: 1, line: false }); shadeG(g.path, 0, 1700, 0, 2100, '#0a0810', 0.5); for (let q = 0; q < 10; q++) pencil([[-600, 1720 + q * 36], [1700, 1720 + q * 36]], { w: 1.4, col: '#3a3044', a: 0.6, pass2: false });
    pencil([[-200, 1900], [200, 1860], [500, 1920], [900, 1880]], { w: 6, col: '#0a0a10', pass2: false }); rect(860, 1820, 200, 60, { wash: '#1a1a22', washA: 1, w: 1.6, col: '#000' }); for (let q = 0; q < 6; q++) ell(880 + q * 30, 1840, 6, 6, { wash: [GLD, BLU, VIO][q % 3], washA: 1, line: false });
    for (const x of [120, 146]) { rect(x, 1880, 16, 40, { wash: '#8ad0e8', washA: 0.7, w: 1.2, col: L }); rect(x + 4, 1872, 8, 10, { wash: '#3a6ab0', washA: 1, line: false }); }
    poly([[300, 1940], [380, 1920], [400, 1960], [320, 1980]], { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); }
  function file(t) {                                                             // «дело» Наполеона → самолётик → полёт над пирамидами
    if (t < EV.bt_send - 0.15) return; const f = clamp((t - FOLD()) / 0.3), fl = clamp((t - THROW()) / 1.1);
    if (fl <= 0) { const k = popK(t, EV.bt_send - 0.15, 0.3), sx = lerp(1, 0.35, f), sy = lerp(1, 0.2, f); push(720, 1290, k, -0.08 + f * 0.3);
      if (f < 0.6) { rect(-150 * sx, -110 * sy, 300 * sx, 220 * sy, { wash: '#f4ead4', washA: 1, w: 2.4, col: '#6a4424' }); if (f < 0.2) { txt('ДЕЛО: НОС СФИНКСА', 0, -70, 26, { col: '#3a2410', font: 'Osw' }); poly([[-60, 0], [0, -40], [60, 0], [0, -14]], { wash: '#1a1a22', washA: 1, w: 1.2, col: L }); txt('НАПОЛЕОН', 0, 40, 26, { col: '#3a2410', font: 'Osw' });
        push(10, 70, 1, -0.15); rect(-110, -22, 220, 44, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: RD }); txt('ОПРАВДАН', 0, 6, 32, { col: RD, font: 'Osw' }); pop(); } }
      else poly([[-90, 10], [90, -10], [-60, -40]], { wash: '#f4ead4', washA: 1, w: 2, col: '#6a4424' });
      pop(); return; }
    const e = 1 - Math.pow(1 - fl, 2), x = lerp(720, 1260, e), y = lerp(1290, 380, e) - Math.sin(e * Math.PI) * 120, P = [];
    for (let i = 0; i <= 16; i++) { const u = e * i / 16, uu = u; P.push([lerp(720, 1260, uu), lerp(1290, 380, uu) - Math.sin(uu * Math.PI) * 120]); }
    if (fl < 1) { ctx.save(); ctx.setLineDash([12, 12]); pencil(P, { w: 3, col: '#f4ead4', a: 0.7, pass2: false, gap: false }); ctx.restore();
      push(x, y, 1 - e * 0.5, -0.5 + Math.sin(t * 10) * 0.1); poly([[-60, 10], [60, -8], [-40, -30]], { wash: '#f4ead4', washA: 1, w: 2, col: '#6a4424' }); poly([[-60, 10], [60, -8], [-30, 16]], { wash: '#d8ccb0', washA: 1, w: 2, col: '#6a4424' }); pop(); } }
  function front(t) {                                                             // передний план: силуэты голов первого ряда, край прожектора
    for (let q = 0; q < 5; q++) { const x = -80 + q * 300 + (q % 2) * 60; ell(x, 2010, 90, 100, { wash: '#06060c', washA: 1, w: 2, col: '#000' }); ell(x, 2140, 170, 90, { wash: '#06060c', washA: 1, line: false }); }
    push(1180, 1960, 1.2); rect(-60, -80, 120, 90, { wash: '#14141c', washA: 1, w: 2, col: '#000' }); ell(-60, -36, 20, 40, { wash: '#ffe8b0', washA: 1, line: false }); pop(); }

  WORLD.button = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => beams(t)); lay(12, () => pyramids(t)); lay(5, () => sphinx(t)); lay(2, () => stands(t)); lay(1.5, () => ground(t));
    lay(1, () => { castShadow(560, 1720, 130, 200, 0.4, 0.3, '#000'); cat(); file(t); }); lay(0.6, () => front(t));
    lay(3, () => motes(20, [-100, 1300, 700, 1500], '#d8d0ff', t, 46630, { sp: 3, vx: 4, sz: 2.2, a: 0.35, wob: 6 }));
    scr(() => moodDark(560, 1100, 600, 1400, '#04040c', 0.35)); depthFog('#3040a0', 0.03);
  };
  DIR.button = {
    outfit: 'hoodieCAI', light: { side: -1, rim: '#9a8aff' }, grade: ['#0a0818', 0.05], hud: () => {},
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'wink'], [EV.bt_nap, 'laugh'], [EV.endcard, 'grin']],
    pose: (t, u, b) => { const w = clamp((t - EV.bt_nap - 0.3) / 0.7); return Object.assign(b, { x: lerp(560, 1010, sm(w)), y: 1720, s: 0.97, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.endcard ? [-0.1, 0.1] : [0.6, -0.5],
      hand: t < THROW() ? [150, -330] : t < THROW() + 0.3 ? [180, -480] : [150, -300], point: t > EV.bt_nap && t < EV.endcard, squash: t > THROW() && t < THROW() + 0.15 ? 0.1 : 0 }); },
    cam: () => [[S0.button, 560, 1100, -0.04], [EV.bt_send, 600, 1180, 0.04], [THROW() + 0.4, 700, 1000, -0.02], [EV.bt_nap, 720, 1040, 0], [EV.endcard - 0.2, 600, 1080, -0.06], [S1.button, 600, 1080, -0.06]]
  };
  TRANS_IN.button = { a: 0.0, b: 0.3, fx(k, t, A, B) { const cw = A.width, ch = A.height;   // рубильник: город гаснет с миганием, щёлк — и зажигается светошоу
    scr(() => { if (k < 0.45) { ctx.drawImage(A, 0, 0); const fl = [0.2, 0.7, 0.3, 0.9, 1][Math.min(4, Math.floor(k / 0.09))]; ctx.save(); ctx.globalAlpha = fl; ctx.fillStyle = '#04040a'; ctx.fillRect(0, 0, cw, ch); ctx.restore(); }
      else { ctx.drawImage(B, 0, 0); const d = clamp((k - 0.45) / 0.55); ctx.save(); ctx.globalAlpha = 1 - d; ctx.fillStyle = '#04040a'; ctx.fillRect(0, 0, cw, ch); ctx.restore(); } }); } };
})();
