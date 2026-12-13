/* 045 — сцена `hook`. 0–1,25 с: глобус — красный пунктир «Тулон 1798 · НАПОЛЕОН?» через Средиземное море в Египет, наезд на Гизу.
   1,25 с: Гиза на закате — солнце садится за три пирамиды, справа в дымке Каир. Огромная голова Сфинкса анфас, носа нет.
   На «Нос» — красный пунктирный круг на месте носа. На «Наполеон?» — красным мелом «реконструкция»: пушка, треуголка, дуга ядра в нос, «?».
   На «45 веков» — табло «4500 ЛЕТ». На «нашёл» — Том поднимает лупу: в круге-вставке два следа долота (намёк на ответ).
   Внизу — туристы с телефонами, погонщик с верблюдом, торговец сувенирными пирамидками, гид с флажком, полицейский на верблюде. */
(() => {
  const G1 = 1.25, L = CAC.ink;
  EV.hk_land = G1; EV.hk_nose = Math.max(G1 + 0.15, wtk('h1', 'Нос')); EV.hk_nap = Math.max(G1 + 0.5, wtk('h1', 'Наполеон?'));
  EV.hk_wind = wtk('h1', 'отмотал'); EV.hk_45 = wtk('h1', 'веков'); EV.hk_found = wtk('h1', 'нашёл'); EV.hk_who = wtk('h1', 'виновника.');
  EV.hk_go = wtk('h2', 'Отматываем');
  SHAKES.push([EV.hk_nap + 0.45, 0.2, 5]);
  const HX = 720, HY = 980, HS = 0.95;                                         // голова Сфинкса (центр лица)

  function sky(t) { vgrad(-300, 1300, ['#1a1440', '#5a2a5a', '#d8603a', '#f6b860', '#ffe2a0'], 1);
    glow(250, 1050, 520, 'rgba(255,200,110,1)', 0.35); ell(250, 1060, 90, 90, { wash: '#fff0c0', washA: 1, line: false }); glow(250, 1060, 160, 'rgba(255,240,190,1)', 0.4);
    for (let q = 0; q < 6; q++) { const x = ((q * 300 + t * 10) % 1800) - 400, y = 380 + q * 70; blob([[x, y], [x + 160, y - 22], [x + 340, y - 6], [x + 380, y + 16], [x + 60, y + 20]], { wash: q % 2 ? '#e88a5a' : '#a84a5a', washA: 0.55, line: false }); }
    for (let q = 0; q < 5; q++) { const bx = ((q * 230 + t * 40) % 1500) - 200, by = 560 + Math.sin(t + q) * 30 + q * 30, f = Math.sin(t * 9 + q) * 8; pencil([[bx - 16, by - f], [bx, by], [bx + 16, by - f]], { w: 3, col: '#2a1420', pass2: false }); } }
  function far(t) {                                                         // три пирамиды Гизы + пирамиды цариц, дюны, Каир в дымке справа
    blob([[-500, 1160], [-200, 1110], [200, 1120], [600, 1100], [1000, 1120], [1600, 1100], [1600, 1300], [-500, 1300]], { wash: '#c88a58', washA: 1, w: 2, col: L });
    const C = (x, y, w, h, cap, s) => pyramidCA(x, y, w, h, t, { cap, side: s, lit: '#f0b070', dk: '#8a4a3a', rows: 16 });
    C(-80, 1140, 560, 380, false, -1); C(330, 1150, 520, 360, true, -1); C(640, 1160, 240, 160, false, -1);
    for (const [x, w] of [[780, 80], [860, 70], [930, 60]]) C(x, 1166, w, w * 0.62, false, -1);
    const r = rng(45600); for (let i = 0; i < 26; i++) { const x = 1000 + r() * 600, h = 60 + r() * 180; rect(x, 1150 - h, 26 + r() * 40, h, { wash: '#9a6a6a', washA: 0.6, w: 1, col: '#5a3a4a', a: 0.4 }); if (r() > 0.7) minaretCA(x + 10, 1150, 0.3, { col: '#a87a78', colD: '#7a5058', cap: '#8a6a68', win: '#ffd890' }); }
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,220,150,0.8)'; ctx.fillRect(1000 + r() * 600, 1000 + r() * 150, 4, 4); }
    rays(250, 1060, -0.2, 1.6, 1100, 'rgba(255,210,140,1)', 0.08, 7, t); }
  function sphinx(t) {                                                       // голова анфас + грудь и лапы, кладка, «борода»-обломок у груди
    const ch = blob([[HX - 290, 1260], [HX - 250, 1600], [HX + 250, 1600], [HX + 300, 1260], [HX + 150, 1180], [HX - 150, 1180]], { wash: CAC.stone, washA: 1, w: 2.6, col: L });
    shadeG(ch.path, HX + 300, 0, HX - 290, 0, CAC.stoneD, 0.55); hatch(ch.path, ch.bb, { gap: 14, ang: 0.1, col: '#5a3a18', a: 0.25, w: 1.2 });
    for (let q = 0; q < 7; q++) pencil([[HX - 280 + q * 4, 1290 + q * 44], [HX + 290 - q * 4, 1290 + q * 44]], { w: 1.6, col: CAC.stoneD, a: 0.6, pass2: false });
    for (const sx of [-1, 1]) { const p = blob([[HX + sx * 120, 1560], [HX + sx * 150, 1720], [HX + sx * 340, 1720], [HX + sx * 330, 1580]], { wash: CAC.stoneL, washA: 1, w: 2.4, col: L }); shadeG(p.path, HX, 1560, HX, 1720, CAC.stoneD, 0.4);
      for (let q = 0; q < 4; q++) pencil([[HX + sx * (170 + q * 40), 1690], [HX + sx * (180 + q * 40), 1720]], { w: 2, col: L, a: 0.7, pass2: false }); }
    sphinxHead(HX, HY, HS, t, { nose: 0 });
    glow(HX - 160, HY - 120, 260, 'rgba(255,190,110,1)', 0.12);
    if (t > EV.hk_nose) { const k = popK(t, EV.hk_nose, 0.3), sp = t * 1.5; ctx.save(); ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = '#ff3a2a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(HX, HY + 6, 70 * k, 80 * k, sp * 0.05, 0, 6.283); ctx.stroke(); ctx.restore();
      if (t < EV.hk_nap) { push(HX + 150, HY - 30, k * 0.9, 0.08); rect(-70, -30, 140, 60, { wash: 'rgba(16,10,8,0.9)', washA: 0.9, w: 3, col: '#ff3a2a' }); txt('НОС?', 0, 4, 38, { col: '#ff8a7a', font: 'Osw' }); pop(); } } }
  function pit(t) {                                                          // стенки котлована Сфинкса, ограждение, туристы на краю
    for (const sx of [-1, 1]) { const x0 = sx < 0 ? -300 : 1380; const w = blob([[x0, 1100], [x0 + sx * -260, 1140], [x0 + sx * -300, 1460], [x0, 1500]], { wash: '#b07a48', washA: 1, w: 2.4, col: L });
      shadeG(w.path, x0, 0, x0 + sx * -300, 0, '#4a2a14', 0.5); for (let q = 0; q < 6; q++) pencil([[x0, 1150 + q * 55], [x0 + sx * -280, 1160 + q * 55]], { w: 2, col: '#6a4220', a: 0.6, pass2: false }); }
    for (let x = -280; x < 1380; x += 90) { pencil([[x, 1460], [x, 1404]], { w: 5, col: '#3a2a1a', pass2: false }); } pencil([[-280, 1412], [1380, 1412]], { w: 3, col: '#3a2a1a', pass2: false }); pencil([[-280, 1436], [1380, 1436]], { w: 2, col: '#3a2a1a', pass2: false });
    crowd(-260, 120, 1400, 7, t, 45610, { s: 0.75, phones: 0.6, cols: ['#3a5a8a', '#8a3a3a', '#e8d8b0', '#3a6a4a', '#5a4a7a'] });
    crowd(1040, 1360, 1400, 6, t, 45620, { s: 0.75, phones: 0.6, cols: ['#e8c040', '#2a4a6a', '#a84a3a', '#f0e8d8', '#4a3a2a'] }); }
  function plaza(t) {                                                       // площадь: туристы, верблюд, торговец, гид, полицейский на верблюде
    camelCA(1030, 1640, 0.8, t, { flip: -1, cloth: '#2a6aa8' }); human(1110, 1650, 0.58, t, { body: '#f2ece0', hat: 'turban', hatCol: '#f6f0e4', skin: '#a8724a', armL: 'hold', prop: 'stick', seed: 3, face: 'calm', long: 1 });
    camelCA(-40, 1600, 0.7, t, { cloth: '#1a2a4a' }); human(-40, 1450, 0.5, t, { body: '#f0f0f0', hat: 'police', skin: '#a8724a', seed: 5, face: 'calm', armL: 'hold' });
    human(560, 1660, 0.6, t, { body: '#e85a5a', legs: '#2a3a5a', hat: 'cap', hatCol: '#f0f0f0', skin: '#f0c8a8', armR: 'up', prop: 'phone', seed: 7, face: 'shock', look: 0.6 });
    human(640, 1670, 0.58, t, { body: '#4aa0a8', legs: '#d8c8a0', hat: 'straw', skin: '#e8b890', armR: 'up', prop: 'phone', seed: 9, face: 'smile', flip: -1 });
    human(880, 1680, 0.62, t, { body: '#2a4a8a', legs: '#2a2a2a', skin: '#a8724a', armR: 'up', prop: 'stick', seed: 11, face: 'grin', hat: 'brim', hatCol: '#e8d8a0' });
    const fl = Math.sin(t * 5) * 6; poly([[886, 1430], [946 + fl, 1444], [886, 1462]], { wash: '#e83a2a', washA: 1, w: 1.6, col: L });
    human(760, 1700, 0.64, t, { body: '#f6efe0', bodyD: '#b8aa90', hat: 'fez', hatCol: '#b8302a', skin: '#a0683e', armL: 'hold', seed: 13, face: 'grin', long: 1, beard: 'short', hair: '#1a1410' });
    rect(700, 1600, 150, 20, { wash: CAC.wood, washA: 1, w: 1.6, col: L });
    for (let q = 0; q < 4; q++) pyramidCA(712 + q * 34, 1600, 30, 26, t, { lit: CAC.goldL, dk: CAC.goldD, rows: 3, blocks: false });
    donkeyCA(430, 1700, 0.7, t, { load: '#c84a2a' }); }
  function ground(t) {                                                       // песок с плитами, следы, бутылки, сумки, зонт, будка билетов
    const g = rect(-400, 1560, 1900, 600, { wash: CAC.sand, washA: 1, line: false }); shadeG(g.path, 0, 1560, 0, 2100, CAC.sandD, 0.5);
    for (let q = 0; q < 20; q++) { const r = rng(45630 + q), x = -300 + r() * 1700, y = 1620 + r() * 400; blob([[x, y], [x + 80 + r() * 60, y - 6], [x + 160, y + 4], [x + 70, y + 12]], { wash: CAC.sandL, washA: 0.6, line: false }); pencil([[x, y + 14], [x + 70, y + 10]], { w: 2, col: CAC.sandD, a: 0.5, pass2: false }); }
    for (let q = 0; q < 14; q++) { const r = rng(45650 + q); ell(-200 + q * 110 + r() * 30, 1760 + (q % 3) * 50, 10, 6, { wash: '#a87a40', washA: 0.6, line: false }); }
    for (let x = -300; x < 1500; x += 160) rect(x, 1880, 150, 60, { wash: '#d8b07a', washA: 1, w: 1.6, col: '#7a5a30' });
    rect(-120, 1500, 140, 200, { wash: '#e8dcc0', washA: 1, w: 2, col: L }); rect(-130, 1480, 160, 30, { wash: '#2a6aa8', washA: 1, w: 1.6, col: L }); rect(-100, 1540, 100, 60, { wash: '#2a1a10', washA: 1, w: 1.4, col: L }); txt('TICKETS', -50, 1500, 20, { col: '#f6f0e0', font: 'Osw' });
    pencil([[200, 1720], [200, 1560]], { w: 4, col: '#4a3a2a', pass2: false }); blob([[90, 1570], [200, 1520], [310, 1570]], { wash: '#e8a83a', washA: 1, w: 2, col: L });
    for (const [x, c] of [[150, '#4ab0e8'], [175, '#4ab0e8'], [240, '#e84a3a']]) { rect(x, 1690, 18, 40, { wash: c, washA: 0.8, w: 1.2, col: L }); rect(x + 4, 1682, 10, 8, { wash: '#f0f0f0', washA: 1, w: 1, col: L }); }
    rect(250, 1700, 70, 44, { wash: '#2a6a9a', washA: 1, w: 1.6, col: L }); blob([[980, 1760], [1060, 1740], [1080, 1790], [990, 1800]], { wash: '#8a3a2a', washA: 1, w: 1.6, col: L }); }
  function reconstruction(t) {                                               // красный мел: пушка, треуголка, дуга ядра в нос, «?»
    if (t < EV.hk_nap) return; const k = clamp((t - EV.hk_nap) / 0.4), a = t > EV.hk_found ? 0.55 : 1, R = '#ff4a3a';
    ctx.save(); ctx.globalAlpha = a; push(190, 1040, 0.9);
    pencil([[-90, 40], [-40, 0], [120, -40], [130, -22], [-30, 24], [-70, 60]].slice(0, 2 + Math.floor(k * 4)), { w: 6, col: R, pass2: true });
    if (k > 0.5) { ell(-50, 66, 40, 40, { col: R, w: 5 }); ell(-50, 66, 8, 8, { col: R, w: 4 }); for (let q = 0; q < 6; q++) { const a2 = q / 6 * 6.283; pencil([[-50, 66], [-50 + Math.cos(a2) * 40, 66 + Math.sin(a2) * 40]], { w: 3, col: R, pass2: false }); } }
    if (k > 0.7) { blob([[-60, -150], [10, -190], [80, -150], [10, -128]], { col: R, w: 5 }); txt('1798', 10, -110, 30, { col: R, font: 'Osw' }); }
    pop(); const s = clamp((t - EV.hk_nap - 0.2) / 0.5); if (s > 0) { const P = []; for (let i = 0; i <= 20; i++) { const u = i / 20 * s; P.push([lerp(310, HX - 30, u), lerp(1000, HY - 10, u) - Math.sin(u * Math.PI) * 160]); }
      ctx.setLineDash([18, 14]); pencil(P, { w: 6, col: R, pass2: false, gap: false }); ctx.setLineDash([]); if (s >= 1) { const q = popK(t, EV.hk_nap + 0.7, 0.3); txt('?', 470, 780, 150 * q, { col: R, font: 'Osw' }); } }
    ctx.restore(); }
  function loupe(t) {                                                        // лупа: следы долота в круге-вставке
    if (t < EV.hk_found || t > S1.hook) return; const k = popK(t, EV.hk_found, 0.35), cx = HX + 10, cy = HY + 10, r = 125 * k;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.clip(); ctx.fillStyle = CAC.stone; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    push(cx, cy, 2.2, 0); sphinxHead(0, -10, 1, t, { nose: 0, marks: clamp((t - EV.hk_found - 0.2) / 0.5) }); pop(); ctx.restore();
    ell(cx, cy, r, r, { col: '#2a1a0a', w: 12 }); ell(cx, cy, r - 8, r - 8, { col: '#d8b060', w: 4 }); pencil([[cx + r * 0.7, cy + r * 0.7], [cx + r * 1.25, cy + r * 1.25]], { w: 22, col: '#3a2410', pass2: false });
    glow(cx - r * 0.4, cy - r * 0.4, r * 0.5, 'rgba(255,255,255,1)', 0.12);
    if (t > EV.hk_who) { const q = popK(t, EV.hk_who, 0.3); push(300, 740, q, -0.03); rect(-150, -30, 300, 60, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold }); txt('СЛЕДЫ ДОЛОТА?', 0, 4, 32, { col: CAC.goldL, font: 'Osw' }); pop(); } }
  function hud(t) {
    if (t > EV.hk_45 - 0.1 && t < EV.hk_found) { const k = popK(t, EV.hk_45 - 0.1, 0.3); push(300, 760, k * 0.9, -0.04); rect(-170, -62, 340, 124, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold });
      txt('45 ВЕКОВ', 0, -18, 40, { col: CAC.paper, font: 'Osw' }); txt('= 4500 ЛЕТ', 0, 30, 36, { col: CAC.goldL, font: 'Osw' }); pop(); } }
  function front(t) {                                                       // передний план: столбик с канатом, угол сувенирной лавки с платками
    for (const x of [-60, 1120]) { rect(x, 1640, 36, 320, { wash: '#2a1a0e', washA: 1, w: 2, col: '#000' }); ell(x + 18, 1640, 26, 14, { wash: '#c8a040', washA: 1, w: 2, col: '#000' }); }
    const P = []; for (let i = 0; i <= 12; i++) P.push([lerp(-40, 1140, i / 12), 1700 + Math.sin(i / 12 * Math.PI) * 70]); pencil(P, { w: 10, col: '#8a1a1a', pass2: false });
    for (let q = 0; q < 7; q++) { const a = 2.3 + q * 0.22 + Math.sin(t * 1.3 + q) * 0.03, x0 = 1260, y0 = 120, ln = 330 + (q % 3) * 60, ex = x0 + Math.cos(a) * ln, ey = y0 + Math.sin(a) * ln;
      blob([[x0, y0], [lerp(x0, ex, 0.5), lerp(y0, ey, 0.5) - 40], [ex, ey], [lerp(x0, ex, 0.5), lerp(y0, ey, 0.5) + 10]], { wash: '#1a0e10', washA: 1, w: 1.6, col: '#000' }); } } 

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, CA_GLOBE))); return; }
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(6, () => pit(t)); lay(3.4, () => sphinx(t)); lay(2.2, () => reconstruction(t)); lay(1.8, () => plaza(t)); lay(1.5, () => ground(t));
    lay(1.3, () => loupe(t)); lay(1, () => { cat(); castShadow(320, 1700, 120, 260, -0.9, 0.32, '#3a1a08'); }); lay(0.6, () => front(t));
    lay(2.6, () => motes(30, [-100, 700, 1200, 1700], '#ffe0a0', t, 45660, { sp: 10, vx: 14, sz: 3, a: 0.5, wob: 10 }));
    if (t > EV.hk_nap + 0.45 && t < EV.hk_nap + 0.7) scr(() => screenFill('#ff6a4a', 0.2 * (1 - (t - EV.hk_nap - 0.45) / 0.25), 'lighter'));
    scr(() => moodDark(560, 1150, 560, 1350, '#1a0a14', 0.4)); depthFog('#f0a060', 0.03); GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieCAI', light: { side: -1, rim: '#ffc070' }, grade: ['#3a1a10', 0.05], hud,
    act: () => [[0, 'awe'], [EV.hk_land, 'shock'], [EV.hk_nap, 'sideeye'], [EV.hk_wind, 'smug'], [EV.hk_found, 'grin'], [EV.hk_who, 'sly'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.5);
      return Object.assign(b, { x: lerp(-40, 300, sm(w1)), y: 1700, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.hk_found && t < EV.hk_go ? [0.6, -0.9] : [0.8, -0.5],
        point: t > EV.hk_nose && t < EV.hk_wind, hand: t > EV.hk_found && t < EV.hk_go ? [200, -560] : t > EV.hk_go ? [170, -420] : [150, -300],
        squash: Math.abs(t - EV.hk_nap - 0.45) < 0.12 ? 0.05 : 0, tailUp: t > EV.hk_go, watchInHand: t > EV.hk_wind && t < EV.hk_found || t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 620, 960, -0.1], [EV.hk_nap, 640, 950, 0.02], [EV.hk_found, 600, 930, 0.06],
      [EV.hk_go, 560, 950, -0.02], [S1.hook, 540, 940, 0.08]]
  };
  TRANS_IN.tunnel = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.5, 540, 980, 1, null, 0, 0, e * 0.9);
    scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); for (let q = 0; q < 40; q++) { const r = rng(45670 + q); ctx.fillStyle = `rgba(230,180,110,${0.6 * (1 - e)})`; ctx.fillRect(r() * W, r() * H, 60 + r() * 200, 4); } }); } };
})();
