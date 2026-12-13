/* 045 — сцена `norden` (1737). Раннее утро, низкое солнце справа, золотой свет и длинные тени влево.
   Датский капитан-художник Фредерик Норден у мольберта рисует Сфинкса, засыпанного по шею; слуга держит зонт, проводники с верблюдами, турецкий конвой.
   «Норден» — плашка-имя. «нарисовал» — крупно его лист-гравюра: Сфинкс без носа проявляется штрихами. «без носа» — красный круг на рисунке.
   «шестьдесят» — таймлайн 1737 → 61 год → 1798. «Наполеона» — штамп «АЛИБИ» на карточке Наполеона. Том в камзоле сверяет рисунок с оригиналом. */
(() => {
  const L = CAC.ink, SEP = '#6a3e1a', RD = '#e0302a';
  EV.nd_art = wtk('s6', 'художник'); EV.nd_draw = wtk('s6', 'нарисовал'); EV.nd_nose = wtk('s6', 'без'); EV.nd_60 = wtk('s6', 'шестьдесят'); EV.nd_nap = wtk('s6', 'Наполеона!');
  const HX = 820, HY = 1140, HS = 0.86;                                         // голова Сфинкса (без носа, засыпан по шею)
  const NX = 520, NY = 1770;                                                     // Норден у мольберта

  function sky(t) { vgrad(-300, 1300, ['#6a8ab8', '#c8b8b0', '#f4c890', '#f8b070'], 1);
    glow(980, 760, 380, 'rgba(255,230,170,1)', 0.5); ell(980, 760, 64, 64, { wash: '#fff2d0', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const x = ((q * 330 - t * 6) % 1800) - 300, y = 420 + q * 70; blob([[x, y], [x + 200, y - 16], [x + 380, y + 4], [x + 300, y + 20], [x + 40, y + 18]], { wash: '#ffe0c0', washA: 0.35, line: false }); } }
  function far(t) {                                                              // плато, пирамиды Хафра (с облицовкой на вершине) и Хуфу, караван на гребне
    const d = blob([[-500, 1110], [400, 1080], [1100, 1100], [1600, 1080], [1600, 1300], [-500, 1300]], { wash: '#e8b880', washA: 1, w: 1.8, col: L }); shadeG(d.path, 0, 1080, 0, 1300, '#9a6a3a', 0.4);
    pyramidCA(260, 1110, 700, 470, t, { side: -1, lit: '#f6d8a0', dk: '#9a6a40', rows: 18 }); pyramidCA(1060, 1120, 620, 430, t, { side: -1, lit: '#f2d098', dk: '#946238', rows: 16, cap: true });
    for (let q = 0; q < 6; q++) { const x = ((-200 + q * 70 + t * 10) % 1700); camelCA(x, 1086, 0.16, t, { walk: 1, cloth: '#7a2a1a' }); }
    for (let q = 0; q < 5; q++) palmCA(1300 + q * 60, 1110, 0.3, t, { bend: 0.12 }); }
  function sphinx(t) {                                                           // Сфинкс по шею в песке, без носа; блоки, кустики, вороны
    push(HX, HY, HS); sphinxHead(0, 0, 1, t, { nose: 0, marks: 1 }); pop();
    const sd = blob([[HX - 520, HY + 300], [HX - 380, HY + 150], [HX - 170, HY + 136], [HX + 170, HY + 140], [HX + 360, HY + 150], [HX + 520, HY + 300]], { wash: '#f2c88c', washA: 1, w: 2.2, col: L }); shadeG(sd.path, HX + 400, 0, HX - 400, 0, '#a8763e', 0.45);
    for (let q = 0; q < 6; q++) pencil([[HX - 420 + q * 150, HY + 200 + (q % 2) * 26], [HX - 330 + q * 150, HY + 188 + (q % 2) * 26]], { w: 2, col: '#b07a40', a: 0.6, pass2: false });
    for (const [x, y, w] of [[HX - 470, HY + 250, 120], [HX + 380, HY + 230, 90], [HX + 470, HY + 270, 70]]) { const b = rect(x, y - w * 0.6, w, w * 0.6, { wash: '#d8a868', washA: 1, w: 1.8, col: L }); hatch(b.path, b.bb, { gap: 8, ang: 0.6, col: '#8a5a2a', a: 0.3, w: 1 }); }
    for (let q = 0; q < 2; q++) { const x = HX - 60 + q * 120 + Math.sin(t * 2 + q) * 4, y = HY - 250 - q * 6; ell(x, y, 12, 8, { wash: '#1a1410', washA: 1, w: 1, col: L }); pencil([[x - 14, y - 4], [x - 4, y - 10], [x + 6, y - 4]], { w: 2, col: '#1a1410', pass2: false }); } }
  function guides(t) {                                                           // проводники-бедуины с верблюдами, конвой с длинными ружьями, ослик с поклажей
    camelCA(1060, 1560, 0.7, t, { flip: -1, cloth: '#2a5a8a', saddle: true }); camelCA(1250, 1580, 0.62, t, { flip: -1, cloth: '#8a2a2a' });
    human(960, 1580, 0.6, t, { body: '#f0e8d8', legs: '#6a5a4a', skin: '#8a5a3a', hat: 'scarf', hatCol: '#e8e0d0', armL: 'hold', prop: 'stick', seed: 301, face: 'calm', long: 1, flip: -1 });
    human(1150, 1600, 0.58, t, { body: '#3a2a2a', legs: '#2a2020', skin: '#7a4a2a', hat: 'scarf', hatCol: '#2a2a3a', armR: 'point', seed: 303, face: 'grin', long: 1, flip: -1, look: -0.4 });
    for (const [x, sd] of [[-120, 305], [-30, 307]]) human(x, 1570, 0.6, t, { body: '#8a2a2a', bodyD: '#4a1010', legs: '#e8e0d0', skin: '#c08a5a', hat: 'turban', hatCol: '#f4efe4', armL: 'hold', prop: 'spear', seed: sd, face: 'calm', belt: '#e6b23a', beard: 'short' });   // конвой
    donkeyCA(140, 1600, 0.55, t, { flip: 1 }); rect(100, 1480, 70, 40, { wash: '#a87a48', washA: 1, w: 1.4, col: L }); rect(180, 1484, 50, 34, { wash: '#7a5a36', washA: 1, w: 1.4, col: L });
    human(640, 1590, 0.46, t, { body: '#2a3a6a', legs: '#e8e0d0', skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a22', hair: '#f0ece4', armL: 'hold', prop: 'stick', seed: 309, face: 'calm', look: 0.6 });   // спутник Нордена меряет шестом
    pencil([[700, 1590], [700, 1330]], { w: 4, col: '#f0e0c0', pass2: false }); for (let q = 0; q < 6; q++) rect(696, 1330 + q * 44, 8, 22, { wash: RD, washA: 1, line: false }); }
  function norden(t) {                                                           // Норден: синий морской кафтан, парик, треуголка; мольберт, слуга с зонтом
    const draw = t > EV.nd_draw && t < EV.nd_60, arm = draw ? Math.sin(t * 14) * 6 : 0;
    human(NX + 310, NY - 10, 0.86, t, { body: '#f2ece0', legs: '#5a4a3a', skin: '#8a5a3a', hat: 'turban', hatCol: '#e8e0d0', armL: 'up', armR: 'up', seed: 311, face: 'calm', long: 1, flip: -1 });   // слуга с зонтом
    pencil([[NX + 280, NY - 300], [NX + 60, NY - 640]], { w: 6, col: '#4a3018', pass2: false }); blob([[NX - 110, NY - 610], [NX + 60, NY - 690], [NX + 230, NY - 610], [NX + 60, NY - 634]], { wash: '#2a6a5a', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) pencil([[NX + 60, NY - 684], [NX - 100 + q * 80, NY - 614]], { w: 1.4, col: '#1a3a30', pass2: false });
    human(NX, NY, 1.05, t, { body: '#1f3a7a', bodyD: '#0e1e46', legs: '#e8dcc0', boots: '#1a1a1a', skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a22', hair: '#f4f0e8', armR: 'point', armL: 'hold', seed: 313, face: t > EV.nd_nose ? 'grin' : 'calm', belt: '#e6b23a', look: 0.5 });
    push(NX + 120, NY, 1);                                                       // мольберт с листом (повернут к нам на три четверти)
    for (const [a, b] of [[[-60, 0], [0, -420]], [[60, 0], [0, -420]], [[0, 10], [0, -400]]]) pencil([a, b], { w: 6, col: '#6a4424', pass2: false });
    const bd = poly([[-80, -400], [90, -380], [90, -200], [-80, -220]], { wash: '#f6ead0', washA: 1, w: 2, col: L });
    if (t > EV.nd_draw - 0.2) { const k = clamp((t - EV.nd_draw + 0.2) / 0.9); ctx.save(); ctx.beginPath(); ctx.rect(-80, -400, 170, 200 * k); ctx.clip(); push(4, -290, 0.26); sphinxHead(0, 0, 1, t, { nose: 0 }); pop(); ctx.restore(); }
    pencil([[-40, -200], [-40 + arm, -250]], { w: 3, col: '#1a1410', pass2: false }); pop();
    if (t > EV.nd_art - 0.1 && t < EV.nd_draw + 0.2) { const q = popK(t, EV.nd_art - 0.1, 0.3); push(NX, NY - 560, q, -0.03); rect(-210, -44, 420, 88, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold }); txt('ФРЕДЕРИК НОРДЕН', 0, -12, 32, { col: '#ffe08a', font: 'Osw' }); txt('ДАТСКИЙ МОРЯК И ХУДОЖНИК', 0, 24, 22, { col: '#f2e2bc', font: 'Osw' }); pop(); } }
  function sketch(t) {                                                           // крупный лист-гравюра Нордена (экранные координаты)
    if (t < EV.nd_draw) return; const k = popK(t, EV.nd_draw, 0.35), rv = clamp((t - EV.nd_draw) / 0.9);
    scr(() => { push(640, 1060, 0.95 * k, 0.04);
      const pl = rect(-250, -190, 500, 380, { wash: '#f2e2bc', washA: 1, w: 4, col: '#6a4424' }); shadeG(pl.path, -250, 0, 250, 0, '#c8a070', 0.3);
      ctx.save(); ctx.beginPath(); ctx.rect(-236, -176, 472, 300 * rv + 4); ctx.clip();
      push(0, -16, 0.62); sphinxHead(0, 0, 1, t, { nose: 0, marks: 1 }); pop();
      blob([[-236, 124], [-150, 70], [-60, 64], [70, 66], [160, 76], [236, 124]], { wash: '#e8d0a0', washA: 1, w: 1.6, col: SEP });
      human(-150, 96, 0.2, t, { body: '#1f3a7a', legs: '#e8dcc0', skin: '#f0c8a8', hat: 'tricorn', seed: 321, face: 'calm' });   // человечек для масштаба, как на гравюре
      ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-250, -190, 500, 380);
      ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e8b878'; ctx.fillRect(-250, -190, 500, 380); ctx.restore();
      const hb = rect(-236, -176, 472, 300, { line: false }); hatch(hb.path, hb.bb, { gap: 9, ang: 0.9, col: SEP, a: 0.12, w: 1 });
      txt('Ф. Л. НОРДЕН · ЕГИПЕТ, 1737', 0, 160, 30, { col: '#3a2410', font: 'Osw' });
      if (t > EV.nd_nose) { const q = popK(t, EV.nd_nose, 0.3); ctx.save(); ctx.setLineDash([12, 9]); ctx.strokeStyle = RD; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 4, 46 * q, 52 * q, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
        if (q > 0.6) { push(170, -120, q, 0.08); rect(-96, -28, 192, 56, { wash: RD, washA: 1, w: 2.4, col: '#5a0e0a' }); txt('НОСА НЕТ', 0, 4, 32, { col: '#fff6e8', font: 'Osw' }); pop(); } }
      pop(); }); }
  function timeline(t) {                                                         // 1737 → 61 год → 1798, Наполеон с алиби
    if (t < EV.nd_60 - 0.05) return; const k = popK(t, EV.nd_60 - 0.05, 0.35), g = clamp((t - EV.nd_60) / 0.7);
    scr(() => { push(540, 800, k * 1.12);
      rect(-420, -72, 840, 144, { wash: 'rgba(20,12,6,0.9)', washA: 0.92, w: 3, col: CAC.gold });
      pencil([[-300, 6], [-300 + 560 * g, 6]], { w: 8, col: CAC.gold, pass2: false }); poly([[-300 + 560 * g, -8], [-280 + 560 * g, 6], [-300 + 560 * g, 20]], { wash: CAC.gold, washA: 1, line: false });
      ell(-330, 6, 30, 30, { wash: '#f2e2bc', washA: 1, w: 2.4, col: SEP }); txt('1737', -330, -40, 36, { col: '#f2e2bc', font: 'Osw' }); txt('НОРДЕН', -330, 54, 26, { col: '#f2e2bc', font: 'Osw' });
      txt('61 ГОД', -20, -26, 44, { col: '#ffd870', font: 'Osw' });
      if (g > 0.95) { push(320, 6, 1); rect(-62, -54, 124, 108, { wash: '#2a4a9a', washA: 1, w: 2.4, col: '#f4f0e6' }); poly([[-40, -6], [0, -40], [40, -6], [0, -18]], { wash: '#1a1a22', washA: 1, w: 1.6, col: '#f4f0e6' }); ell(0, 14, 18, 20, { wash: '#f0c8a8', washA: 1, w: 1.4, col: L });
        txt('1798', 0, -70, 36, { col: '#f4f0e6', font: 'Osw' }); pop(); }
      if (t > EV.nd_nap) { const q = popK(t, EV.nd_nap, 0.25); push(330, 10, 1.6 - 0.6 * q, -0.22); ctx.save(); ctx.globalAlpha = clamp(q * 1.5); rect(-110, -36, 220, 72, { wash: 'rgba(255,246,232,0.85)', washA: 0.85, w: 7, col: RD }); txt('АЛИБИ', 0, 8, 50, { col: RD, font: 'Osw' }); ctx.restore(); pop(); }
      pop(); }); }
  function ground(t) {                                                           // песок с рябью, ковёр с кофейником, ящик с тушью, подзорная труба, компас, свёртки
    const g = rect(-600, 1600, 2300, 600, { wash: '#f0c48a', washA: 1, line: false }); shadeG(g.path, 1200, 0, -400, 0, '#a8743e', 0.35); hatch(g.path, g.bb, { gap: 18, ang: 0.05, col: '#c8904a', a: 0.2, w: 1 });
    for (let q = 0; q < 14; q++) { const y = 1640 + q * 26; pencil([[-500 + (q % 3) * 40, y], [200, y + 8], [900, y - 6], [1500, y + 4]], { w: 1.6, col: '#d09a5a', a: 0.45, pass2: false }); }
    const cp = poly([[-40, 1880], [300, 1860], [340, 1940], [-60, 1960]], { wash: '#9a2a2a', washA: 1, w: 2, col: L }); hatch(cp.path, cp.bb, { gap: 10, ang: 1.2, col: '#e6b23a', a: 0.35, w: 1.4 });
    blob([[60, 1870], [50, 1830], [70, 1800], [96, 1800], [110, 1830], [104, 1870]], { wash: '#c89a3a', washA: 1, w: 1.8, col: L }); pencil([[104, 1826], [134, 1810]], { w: 3, col: '#8a6a24', pass2: false });
    for (const x of [160, 200, 240]) { rect(x - 10, 1860, 20, 18, { wash: '#f4efe4', washA: 1, w: 1.2, col: L }); ell(x, 1860, 10, 4, { wash: '#3a1a0a', washA: 1, line: false }); }
    rect(880, 1830, 150, 70, { wash: '#6a4424', washA: 1, w: 1.8, col: L }); for (let q = 0; q < 4; q++) ell(905 + q * 34, 1826, 12, 6, { wash: '#1a1410', washA: 1, w: 1, col: L }); pencil([[1000, 1826], [1040, 1760]], { w: 3, col: '#f4efe4', pass2: false });
    pencil([[1080, 1880], [1260, 1850]], { w: 14, col: '#8a6a24', pass2: false }); ell(1262, 1850, 10, 10, { wash: '#2a2a2a', washA: 1, w: 1.2, col: L });
    ell(780, 1910, 28, 28, { wash: '#e6b23a', washA: 1, w: 2, col: L }); pencil([[780, 1890], [786, 1916]], { w: 2.4, col: RD, pass2: false });
    for (const [x, y] of [[420, 1900], [460, 1916]]) { rect(x - 50, y - 12, 100, 24, { wash: '#f2e2bc', washA: 1, w: 1.4, col: L }); ell(x + 50, y, 8, 12, { wash: '#e0c898', washA: 1, w: 1.2, col: L }); } }
  function front(t) {                                                             // передний план: обломок блока с иероглифами, тёмная пальма
    const b = poly([[-60, 2000], [-40, 1840], [180, 1800], [230, 1960]], { wash: '#8a5a30', washA: 1, w: 2.4, col: '#000' }); shadeG(b.path, 200, 0, -60, 0, '#2a1408', 0.6);
    for (const [x, y] of [[20, 1880], [70, 1870], [120, 1860]]) { ell(x, y, 8, 10, { col: '#2a1408', w: 2 }); pencil([[x - 8, y + 20], [x + 8, y + 20]], { w: 2, col: '#2a1408', pass2: false }); }
    for (let q = 0; q < 6; q++) { const a = 2.0 + q * 0.28; pencil([[1180, -80], [1180 + Math.cos(a) * 300, -80 + Math.sin(a) * 300 + 40]], { w: 24 - q * 2, col: '#2a3418', pass2: false }); } }

  WORLD.norden = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(6, () => sphinx(t)); lay(2.4, () => guides(t)); lay(1.5, () => ground(t)); lay(1.35, () => norden(t));
    lay(1, () => { castShadow(240, 1740, 130, 260, -0.9, 0.34, '#5a3410'); castShadow(NX, NY, 110, 240, -0.9, 0.3, '#5a3410'); cat(); }); lay(0.6, () => front(t));
    lay(2.2, () => motes(28, [-100, 1300, 1000, 1800], '#fff0d0', t, 46200, { sp: 6, vx: -10, sz: 3, a: 0.45, wob: 6 }));
    lay(30, () => rays(980, 760, 3.6, 0.9, 1600, 'rgba(255,230,170,1)', 0.08, 6, t));
    scr(() => moodDark(880, 980, 560, 1400, '#2a1408', 0.3)); depthFog('#ffe0b8', 0.04); sketch(t); timeline(t);
  };
  DIR.norden = {
    outfit: 'kamzol', light: { side: 1, rim: '#ffd8a0' }, grade: ['#2a1408', 0.04], hud: () => {},
    act: () => [[S0.norden, 'suspicious'], [EV.nd_draw, 'awe'], [EV.nd_nose, 'shock'], [EV.nd_60, 'proud'], [EV.nd_nap, 'laugh']],
    pose: (t, u, b) => { const w1 = clamp(u / 0.6); return Object.assign(b, { x: lerp(60, 230, sm(w1)), y: 1740, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.nd_60 ? [0.2, -0.8] : [0.8, -0.4],
      hand: t > EV.nd_60 ? [160, -460] : [170, -320], point: t > EV.nd_60, squash: t > EV.nd_nose && t < EV.nd_nose + 0.2 ? 0.12 : 0 }); },
    cam: () => [[S0.norden, 640, 1100, -0.04], [EV.nd_art + 0.2, 600, 1180, 0.02], [EV.nd_draw + 0.3, 640, 1160, 0.06], [EV.nd_nose + 0.3, 660, 1120, 0.1], [EV.nd_60, 600, 1080, 0.02], [S1.norden, 580, 1060, -0.02]]
  };
  TRANS_IN.norden = { a: 0.0, b: 0.45, fx(k, t, A, B) { const e = sm(k), cw = A.width, ch = A.height, sc = cw / 1080;   // клякса сепии: чернила растекаются из пера и проявляют 1737
    scr(() => { ctx.drawImage(A, 0, 0); const cx = 560 * sc, cy = 1200 * sc, R = (40 + e * 1700) * sc, P = [];
      for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * Math.PI, r = R * (1 + 0.16 * Math.sin(a * 5 + 1.3) + 0.08 * Math.sin(a * 11 + e * 4) + 0.05 * Math.sin(a * 17)); P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
      ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0);
      ctx.globalAlpha = 0.5 * (1 - e); ctx.fillStyle = '#6a3e1a'; ctx.fillRect(0, 0, cw, ch); ctx.restore();
      ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.strokeStyle = '#3a2010'; ctx.globalAlpha = 0.85; ctx.lineWidth = (26 - e * 16) * sc; ctx.stroke(); ctx.restore();
      for (let q = 0; q < 12; q++) { const a = q * 2.1, rr = R * (1.08 + (q % 3) * 0.06); ctx.save(); ctx.globalAlpha = 0.8 * (1 - e); ctx.fillStyle = '#3a2010'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, (10 + (q % 4) * 6) * sc, 0, 2 * Math.PI); ctx.fill(); ctx.restore(); } }); } };
})();
