/* 043 — сцена `hook`. 0–1,25 с: глобус — старт над Атлантикой, нулевой меридиан светится золотом, наезд в излучину Темзы.
   1,25 с: Вестминстерский мост в сизом тумане на закате — башня с циферблатом, автобус, кэб, туристы, гид с флажком «BIG BEN →»;
   на «башня» флажок перечёркивается штампом «НЕ БАШНЯ». На «залез» — подъём внутри башни: винтовая лестница, счётчик 0 → 334 ступени,
   циферблат изнутри (светится, цифры наоборот), механизм и маятник. На «колокол» — звонница: Большой колокол 13,7 т, четыре малых,
   смотрители в наушниках, туман и огни Лондона в арках. На «треснутый» камера к трещине, молот бьёт «БОМ», пыль с балок.
   Детали звонницы — window.LQ (ответ, кнопка). */
(() => {
  const G1 = 1.25, L = LDC.ink, GR = 1560;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_tower = Math.max(G1 + 0.1, wtk('h1', 'башня!'));
  EV.hk_up = Math.max(G1 + 0.6, wtk('h1', 'залез')); EV.hk_bell = Math.max(EV.hk_up + 0.9, wtk('h1', 'колокол.'));
  EV.hk_crack = wtk('h1', 'треснутый.'); EV.hk_bom = EV.hk_crack + 0.45; EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('колокол.', 'треснутый.');
  SHAKES.push([EV.hk_bom, 0.3, 8]);
  const CL0 = 1500, CL1 = -1300, climbK = t => sm(clamp((t - EV.hk_up) / (EV.hk_bell - EV.hk_up)));
  const camY = t => lerp(1100, CL1 + 400, climbK(t));

  // ---------- улица: Вестминстерский мост
  function streetSky(t) { vgrad(-400, 1500, ['#2a3a4a', '#5a6a6e', '#c89a6a', '#e8b878'], 1); glow(140, 1180, 260, 'rgba(255,190,120,1)', 0.5);
    fogBank(t, 1050, 0.35, 43201, { n: 6, sp: 8 }); }
  function streetFar(t) {                                              // колесо обозрения, дальний город, Шард
    push(-60, 1240, 1); for (let q = 0; q < 24; q++) { const a = q / 24 * 6.283 + t * 0.05; pencil([[0, -330], [Math.cos(a) * 300, -330 + Math.sin(a) * 300]], { w: 1.4, col: '#6a7a86', a: 0.6, pass2: false }); ell(Math.cos(a) * 300, -330 + Math.sin(a) * 300, 12, 9, { wash: '#cfe0ea', washA: 0.9, w: 1, col: '#4a5a66' }); }
    pencil(ellPts(0, -330, 300, 300, 0, 6.283, 60), { w: 5, col: '#7a8a96', pass2: false, gap: false }); poly([[-40, 0], [0, -330], [40, 0]], { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#6a7a86' }); pop();
    for (let q = 0; q < 14; q++) { const r = rng(43210 + q), x = 260 + q * 90, h = 90 + r() * 160; rect(x, 1240 - h, 70, h, { wash: '#7a8486', washA: 0.85, w: 1.2, col: '#4a5452' }); for (let k = 0; k < 4; k++) rect(x + 10 + (k % 2) * 30, 1240 - h + 16 + Math.floor(k / 2) * 40, 16, 22, { wash: r() < 0.5 ? '#f0c880' : '#5a6466', washA: 1, line: false }); }
    poly([[1080, 1240], [1150, 700], [1220, 1240]], { wash: '#8a96a0', washA: 0.8, w: 1.4, col: '#5a666e' }); }
  function palace(t) {                                                 // речной фасад парламента + башня
    rect(-300, 1060, 1700, 200, { wash: LDC.stone, washA: 1, w: 2.4, col: L }); rect(-300, 1060, 1700, 30, { wash: LDC.stoneL, washA: 1, line: false });
    for (let q = 0; q < 34; q++) { const x = -290 + q * 50; rect(x, 1100, 30, 70, { wash: q % 3 ? '#3a3a40' : '#e8c070', washA: 1, w: 1, col: L }); rect(x, 1186, 30, 54, { wash: '#3a3a40', washA: 1, w: 1, col: L });
      poly([[x - 6, 1060], [x + 15, 1010], [x + 36, 1060]], { wash: LDC.stone, washA: 1, w: 1.2, col: L }); pencil([[x + 15, 1010], [x + 15, 990]], { w: 2, col: LDC.goldD, pass2: false }); }
    rect(1000, 880, 160, 380, { wash: LDC.stone, washA: 1, w: 2, col: L }); poly([[990, 880], [1080, 780], [1170, 880]], { wash: LDC.slate, washA: 1, w: 2, col: L });
    clockTower(640, 1820, 0.86, t, { lit: true, h: 6.283 * 0.62, m: 6.283 * 0.5 }); }
  function river(t) { thamesBand(1250, 1520, t, { col: '#4a6666', colD: '#22383a', hl: '#a8c0b8' });
    for (let q = 0; q < 5; q++) { const r = rng(43230 + q); pencil([[760 + (r() - 0.5) * 30, 1270 + q * 40], [760 + (r() - 0.5) * 50, 1290 + q * 40]], { w: 6, col: '#f0d890', a: 0.5, pass2: false }); }
    const bx = 1300 - ((t * 60) % 1700); push(bx, 1420, 0.7); blob([[-220, 0], [-200, -60], [200, -60], [240, -10], [200, 20], [-200, 20]], { wash: '#f2efe6', washA: 1, w: 2, col: L }); rect(-160, -120, 300, 60, { wash: '#2a3a4a', washA: 1, w: 1.6, col: L });
    for (let k = 0; k < 7; k++) ell(-140 + k * 42, -94, 10, 12, { wash: '#d8a878', washA: 1, w: 1, col: L }); txt('THAMES TOURS', 0, -28, 22, { col: LDC.red, font: 'Osw' }); pop(); }
  function bridge(t) {                                                 // настил моста, фонари, автобус и кэб
    rect(-400, 1480, 1900, 140, { wash: '#4a5a4a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 30; q++) pencil([[-380 + q * 64, 1490], [-380 + q * 64, 1560]], { w: 4, col: '#2e3e30', pass2: false });
    rect(-400, 1474, 1900, 18, { wash: '#6a7a62', washA: 1, w: 2, col: L });
    for (const lx of [-120, 420, 960]) { rect(lx - 8, 1180, 16, 300, { wash: '#2e3e30', washA: 1, w: 1.6, col: L }); for (const dx of [-40, 0, 40]) { ell(lx + dx, 1170 - (dx ? 0 : 30), 16, 22, { wash: '#ffe8a8', washA: 1, w: 1.4, col: L }); glow(lx + dx, 1170 - (dx ? 0 : 30), 50, 'rgba(255,220,150,1)', 0.35); } }
    rect(-400, 1620, 1900, 400, { wash: '#5a5a58', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) pencil([[-400 + q * 160, 1700], [-330 + q * 160, 1700]], { w: 6, col: '#e8e0c8', a: 0.8, pass2: false });
    busRM(1300 - ((t - G1) * 260), 1690, 0.72, t); blackCab(-260 + (t - G1) * 300, 1700, 0.7, t, { flip: false }); }
  function crowd(t) {                                                  // туристы, селфи, продавец сувениров
    human(120, 1790, 0.86, t, { body: '#3a5a8a', hair: '#2a1a10', legs: '#2a2a32', armR: 'up', prop: 'phone', seed: 43241, face: 'smile' });
    human(220, 1800, 0.84, t, { body: '#c87a3a', hair: '#e8c060', legs: '#3a3a46', armL: 'wave', seed: 43242, face: 'grin', long: 1 });
    human(980, 1790, 0.86, t, { body: '#6a3a5a', hair: '#1a1210', legs: '#2a2a2a', armR: 'point', seed: 43243, face: 'shock', flip: -1 });
    human(1120, 1800, 0.84, t, { body: '#4a6a4a', hat: 'cap', hatCol: '#2a3a2a', legs: '#2a2a32', armR: 'hold', prop: 'phone', seed: 43244, face: 'calm', flip: -1 });
    push(860, 1800, 0.9); rect(-90, -150, 180, 150, { wash: LDC.red, washA: 1, w: 2, col: L }); rect(-100, -170, 200, 26, { wash: '#f2efe6', washA: 1, w: 1.6, col: L }); txt('SOUVENIRS', 0, -157, 20, { col: LDC.red, font: 'Osw' });
    for (let k = 0; k < 5; k++) { const sx = -70 + k * 35; rect(sx, -230, 14, 60, { wash: LDC.stone, washA: 1, w: 1, col: L }); poly([[sx - 2, -230], [sx + 7, -256], [sx + 16, -230]], { wash: LDC.gold, washA: 1, w: 1, col: L }); } pop(); }
  function guide(t) { push(720, 1860, 1.0); human(0, 0, 1, t, { body: '#e8c040', hair: '#6a3a1a', legs: '#2a2a32', armR: 'up', seed: 43250, face: t > EV.hk_tower ? 'shock' : 'smile', flip: -1 });
    pencil([[-70, -560], [-70, -900]], { w: 5, col: '#3a2a1a', pass2: false }); rect(-70, -900, 230, 90, { wash: '#f2efe6', washA: 1, w: 2.4, col: L }); txt('BIG BEN →', 45, -855, 40, { col: LDC.red, font: 'Osw' });
    if (t > EV.hk_tower) { const k = popK(t, EV.hk_tower, 0.25); pencil([[-60, -880], [150 * k - 60, -830]], { w: 8, col: '#d8281e', pass2: false }); pencil([[-60, -830], [150 * k - 60, -880]], { w: 8, col: '#d8281e', pass2: false }); } pop(); }
  function streetFront(t) { push(-60, 2000, 1.3); rect(-20, -900, 40, 900, { wash: '#2e3e30', washA: 1, w: 2, col: L }); ell(0, -920, 40, 50, { wash: '#ffe8a8', washA: 1, w: 2, col: L }); glow(0, -920, 120, 'rgba(255,220,150,1)', 0.4); pop();
    rect(-200, 1960, 1500, 80, { wash: '#3e4e3a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 16; q++) rect(-180 + q * 90, 1880, 20, 90, { wash: '#4a5a42', washA: 1, w: 1.4, col: L });
    push(1010, 1930, 1); blob([[-30, 0], [-34, -30], [-10, -46], [20, -40], [34, -10], [20, 6]], { wash: '#8a8a90', washA: 1, w: 1.6, col: L }); ell(14, -44, 10, 9, { wash: '#6a6a72', washA: 1, w: 1, col: L }); pop(); }

  // ---------- подъём: разрез башни, винтовая лестница, циферблат изнутри
  function climb(t) {
    rect(160, CL1 - 600, 760, CL0 - CL1 + 900, { wash: '#7a6a52', washA: 1, w: 2.4, col: L }); rect(100, CL1 - 600, 60, CL0 - CL1 + 900, { wash: LDC.stoneD, washA: 1, w: 2, col: L }); rect(920, CL1 - 600, 60, CL0 - CL1 + 900, { wash: LDC.stoneD, washA: 1, w: 2, col: L });
    for (let q = 0; q < 60; q++) { const y = CL0 - q * 52; pencil([[160, y], [920, y]], { w: 1.2, col: '#5a4a36', a: 0.5, pass2: false }); }
    for (let q = 0; q < 34; q++) { const y = CL0 - q * 70, x0 = q % 2 ? 240 : 840, x1 = q % 2 ? 840 : 240;
      const P = [[x0, y + 26]]; for (let k = 0; k <= 10; k++) { const xx = lerp(x0, x1, k / 10), yy = y - 7 * k; P.push([xx, yy]); if (k < 10) P.push([lerp(x0, x1, (k + 1) / 10), yy]); } P.push([x1, y - 44]);
      blob(P, { wash: q % 2 ? '#6a5236' : '#5a4430', washA: 1, w: 1.6, col: L });
      pencil([[x0, y - 80], [x1, y - 150]], { w: 4, col: LDC.bronzeL, a: 0.9, pass2: false }); for (let k = 1; k < 5; k++) { const xx = lerp(x0, x1, k / 5); pencil([[xx, y - 7 * k * 2], [xx, y - 80 - 14 * k]], { w: 2, col: LDC.bronzeD, pass2: false }); } }
    for (let q = 0; q < 8; q++) { const y = CL0 - 200 - q * 300; blob([[136, y], [136, y - 90], [146, y - 110], [156, y - 90], [156, y]], { wash: '#c8d8e0', washA: 1, w: 1.2, col: L }); }
    const DY = CL1 + 700;                                               // часовой ярус: циферблат изнутри
    rect(170, DY - 360, 740, 720, { wash: '#3a2e22', washA: 1, w: 2, col: L }); push(540, DY, 1); ell(0, 0, 300, 300, { wash: '#fff0c0', washA: 1, w: 3, col: L }); glow(0, 0, 380, 'rgba(255,230,160,1)', 0.5);
    for (let q = 0; q < 12; q++) { const a = -q / 12 * 6.283; push(Math.sin(a) * 220, -Math.cos(a) * 220, 1, 0, -1); txt(LD_ROM[q], 0, 0, 40, { col: 'rgba(40,30,20,0.55)', font: 'Osw' }); pop(); }
    for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; pencil([[0, 0], [Math.sin(a) * 300, Math.cos(a) * 300]], { w: 6, col: '#3a2e22', pass2: false }); } pop();
    push(540, DY + 420, 1); rect(-200, -60, 400, 120, { wash: '#4a4a52', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { push(-140 + q * 90, 0, 1, t * (q % 2 ? 2 : -2)); ell(0, 0, 36, 36, { wash: LDC.bronze, washA: 1, w: 1.6, col: L }); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; pencil([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a) * 44, Math.sin(a) * 44]], { w: 5, col: LDC.bronzeD, pass2: false }); } pop(); }
    push(0, 60, 1, Math.sin(t * 3.2) * 0.25); pencil([[0, 0], [0, 420]], { w: 6, col: '#2a2a2a', pass2: false }); ell(0, 430, 40, 40, { wash: '#6a6a70', washA: 1, w: 2, col: L }); pop(); pop();
    for (let q = 0; q < 6; q++) { const y = CL0 - 300 - q * 480; ell(540, y, 14, 18, { wash: '#ffe8a8', washA: 1, w: 1, col: L }); glow(540, y, 120, 'rgba(255,210,140,1)', 0.35); }
  }
  function climbHud(t) { const k = climbK(t), n = Math.round(334 * k), a = clamp((t - EV.hk_up) / 0.2) * (1 - clamp((t - EV.hk_bell - 0.3) / 0.3));
    if (a <= 0) return; push(870, 1300, 1); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(14,18,18,0.9)'; ctx.fillRect(-150, -70, 300, 140); ctx.restore();
    txt(String(n), 0, -14, 70, { col: n >= 334 ? LDC.goldL : LDC.paper, font: 'Osw', a }); txt('СТУПЕНЕЙ', 0, 44, 26, { col: LDC.gold, font: 'Osw', a }); pop(); }

  // ---------- звонница (window.LQ — для ответа и кнопки)
  function bSky(t, o = {}) { vgrad(-200, 1900, ['#0e1624', '#1e2a3a', '#3a4a58'], 1); for (let q = 0; q < 50; q++) { const r = rng(43260 + q); ctx.fillStyle = r() < 0.5 ? 'rgba(255,210,140,0.85)' : 'rgba(200,220,255,0.6)'; ctx.fillRect(r() * 1300 - 100, 1100 + r() * 500, 5, 5); }
    push(120, 1350, 0.8); pencil(ellPts(0, -300, 260, 260, 0, 6.283, 50), { w: 4, col: '#6a8ac8', a: 0.8, pass2: false, gap: false }); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283 + t * 0.05; ell(Math.cos(a) * 260, -300 + Math.sin(a) * 260, 8, 8, { wash: '#a8c8ff', washA: 1, line: false }); } pop();
    poly([[880, 1500], [940, 760], [1000, 1500]], { wash: '#3a4656', washA: 1, w: 1.4, col: '#1a2230' }); for (let q = 0; q < 10; q++) ctx.fillRect(920 + (q % 3) * 20, 900 + q * 50, 4, 4);
    push(560, 1330, 1); ell(0, -120, 130, 120, { wash: '#4a5464', washA: 1, w: 1.6, col: '#1a2230' }); rect(-150, -120, 300, 160, { wash: '#3a4454', washA: 1, w: 1.4, col: '#1a2230' }); pencil([[0, -240], [0, -290]], { w: 5, col: '#6a7484', pass2: false }); pop();
    fogBank(t, 1420, 0.4, 43270, { n: 6, sp: 10, col: '#8a9aaa' }); }
  function bWall(t, o = {}) {                                          // каменная стена с тремя стрельчатыми арками (сквозь них — город)
    ctx.save(); ctx.beginPath(); ctx.rect(-300, 300, 1680, 1500);
    for (const ax of [150, 540, 930]) { ctx.moveTo(ax - 150, 1420); ctx.lineTo(ax - 150, 900); ctx.quadraticCurveTo(ax - 150, 700, ax, 620); ctx.quadraticCurveTo(ax + 150, 700, ax + 150, 900); ctx.lineTo(ax + 150, 1420); ctx.closePath(); }
    ctx.fillStyle = '#6a5c46'; ctx.fill('evenodd'); ctx.restore();
    for (const ax of [150, 540, 930]) { pencil([[ax - 150, 1420], [ax - 150, 900]], { w: 3, col: L, pass2: false }); pencil([[ax + 150, 1420], [ax + 150, 900]], { w: 3, col: L, pass2: false }); pencil(ellPts(ax, 900, 150, 280, Math.PI, 2 * Math.PI, 24), { w: 3, col: L, pass2: false });
      for (let q = 0; q < 6; q++) pencil([[ax - 150, 1420], [ax + 150, 1420]], { w: 2, col: L, pass2: false }); rect(ax - 166, 1410, 332, 30, { wash: LDC.stoneD, washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 22; q++) { const y = 320 + q * 70; pencil([[-300, y], [1380, y]], { w: 1.2, col: '#4a3e2e', a: 0.4, pass2: false }); }
    for (const qx of [80, 330, 750, 1000]) { push(qx, 600 + (qx % 3) * 20, 1); pencil([[0, -260], [0, -120]], { w: 6, col: '#2a2a2a', pass2: false }); pop(); bigBell(qx, 720 + (qx % 3) * 20, 0.38, t, { crack: 0 }); }
    for (const lx of [-60, 1140]) { rect(lx - 30, 300, 60, 1500, { wash: '#4a3e2e', washA: 1, w: 2, col: L }); } }
  function bRig(t, o = {}) {                                           // пол, балки, Большой колокол с молотом
    rect(-300, GR - 40, 1700, 500, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) pencil([[-300 + q * 100, GR - 40], [-360 + q * 110, GR + 460]], { w: 2, col: '#3a2412', a: 0.7, pass2: false });
    for (let q = 0; q < 6; q++) pencil([[-300, GR - 20 + q * 70], [1400, GR - 20 + q * 70]], { w: 1.4, col: '#3a2412', a: 0.5, pass2: false });
    rect(-300, 520, 1700, 50, { wash: '#3a3a40', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 14; q++) pencil([[-300 + q * 120, 530], [-240 + q * 120, 560]], { w: 2, col: '#1a1a1e', pass2: false });
    for (const bx of [200, 900]) { rect(bx - 22, 540, 44, GR - 560, { wash: '#4a4a52', washA: 1, w: 2.2, col: L }); for (let q = 0; q < 10; q++) ell(bx, 600 + q * 90, 5, 5, { wash: '#8a8a90', washA: 1, line: false }); }
    pencil([[200, 900], [560, 760], [900, 900]], { w: 10, col: '#3a3a42', pass2: false });
    const hk = o.hammer ?? 0; bigBell(560, 1250, 1.2, t, { crack: o.crack ?? 1, crackGlow: o.crackGlow || 0, swing: o.swing || 0, hammer: hk });
    if (o.ring > 0) for (let q = 0; q < 3; q++) { const ph = clamp(o.ring - q * 0.15); if (ph > 0 && ph < 1) pencil(ellPts(560, 1100, 260 + ph * 600, 200 + ph * 460, 0, 6.283, 50), { w: 6 * (1 - ph), col: LDC.goldL, a: 0.7 * (1 - ph), pass2: false, gap: false }); } }
  function keepers(t, o = {}) {                                        // смотрители в наушниках, ящик с инструментом, лампа
    human(930, GR + 40, 0.82, t, { body: '#2a3a5a', hair: '#3a2a1a', legs: '#2a2a36', armR: 'hold', prop: 'scroll', seed: 43281, face: o.bom ? 'shock' : 'calm', flip: -1 });
    push(930, GR + 40, 0.82); ell(0, -560, 56, 22, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: '#c8281e' }); ell(-52, -534, 16, 20, { wash: '#c8281e', washA: 1, w: 1, col: L }); ell(52, -534, 16, 20, { wash: '#c8281e', washA: 1, w: 1, col: L }); pop();
    human(1090, GR + 30, 0.78, t, { body: '#3a4a3a', hat: 'cap', hatCol: '#2a3a2a', legs: '#2a2a2a', armR: 'up', prop: 'stick', propAng: -0.6, seed: 43282, face: 'calm', flip: -1 });
    push(820, GR + 50, 1); rect(-60, -50, 120, 50, { wash: '#8a2a1a', washA: 1, w: 2, col: L }); pencil([[-30, -50], [-20, -70], [20, -70], [30, -50]], { w: 4, col: '#3a3a3a', pass2: false }); pop();
    push(1010, GR + 50, 1); blob([[-20, 0], [-16, -40], [16, -40], [20, 0]], { wash: '#4a4a4a', washA: 1, w: 1.6, col: L }); pencil([[16, -30], [46, -60]], { w: 4, col: '#4a4a4a', pass2: false }); pop();
    push(80, 760, 1); pencil([[0, -260], [0, 0]], { w: 3, col: '#2a2a2a', pass2: false }); blob([[-30, 0], [-40, 40], [40, 40], [30, 0]], { wash: '#2a3a2a', washA: 1, w: 1.6, col: L }); ell(0, 46, 18, 12, { wash: '#ffe8a8', washA: 1, w: 1, col: L }); pop();
    glow(80, 806, 200, 'rgba(255,214,150,1)', 0.5); }
  function bFront(t, o = {}) { rect(-200, 260, 1500, 90, { wash: '#2e2418', washA: 1, w: 2.4, col: L }); for (const x of [-60, 1140]) rect(x - 40, 260, 80, 1800, { wash: '#2e2418', washA: 1, w: 2.4, col: L });
    rect(-200, 1960, 1500, 80, { wash: '#3e2c18', washA: 1, w: 2.4, col: L });
    for (const [px, py, fl] of [[1050, 330, -1], [160, 1950, 1]]) { push(px, py, 1.1, 0, fl); blob([[-30, 0], [-34, -30], [-10, -46], [20, -40], [34, -10], [20, 6]], { wash: '#7a7a84', washA: 1, w: 1.6, col: L }); ell(14, -44, 10, 9, { wash: '#5a5a64', washA: 1, w: 1, col: L }); ell(18, -46, 2.5, 2.5, { wash: '#ff8a2a', washA: 1, line: false }); pop(); }
    push(1000, 1960, 1.1); for (let q = 0; q < 4; q++) pencil(ellPts(0, -10 - q * 8, 80 - q * 6, 20, 0, 6.283, 24), { w: 5, col: '#8a6a3a', pass2: false, gap: false }); pop(); }
  window.LQ = { sky: bSky, wall: bWall, rig: bRig, keepers, front: bFront };

  function hud(t) {
    if (t > EV.hk_up && t < EV.hk_bell + 0.6) climbHud(t);
    if (t > EV.hk_bell && t < EV.hk_go) { const k = popK(t, EV.hk_bell, 0.3); push(300, 860, k, -0.04); rect(-220, -70, 440, 140, { wash: 'rgba(14,18,18,0.9)', washA: 0.92, w: 3, col: LDC.gold });
      txt('БИГ-БЕН = КОЛОКОЛ', 0, -18, 40, { col: LDC.paper, font: 'Osw' }); txt('13,7 ТОННЫ', 0, 36, 34, { col: LDC.gold, font: 'Osw' }); pop(); }
    if (t > EV.hk_crack && t < S1.hook) { const k = popK(t, EV.hk_crack, 0.3); push(700, 1300, k * 0.8, 0.05); rect(-170, -46, 340, 92, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: '#d8281e' }); txt('ТРЕЩИНА', 0, 6, 60, { col: '#d8281e', font: 'Osw' }); pop(); } }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, LD_GLOBE))); return; }
    if (t < EV.hk_up) { lay(40, () => streetSky(t)); lay(14, () => streetFar(t)); lay(8, () => palace(t)); lay(5, () => river(t)); lay(2.6, () => bridge(t)); lay(1.5, () => crowd(t)); lay(1, () => { guide(t); cat(); }); lay(0.62, () => streetFront(t));
      lay(3, () => fogBank(t, 1300, 0.25, 43290, { n: 5, sp: 20 })); GLOBE.burst(t, G1); return; }
    if (t < EV.hk_bell) { lay(1, () => { climb(t); cat(); }); lay(0.62, () => { for (let q = 0; q < 12; q++) { const y = camY(t) - 1000 + q * 200; rect(-200, y, 160, 30, { wash: '#2a2018', washA: 1, w: 1.6, col: L }); rect(1120, y + 100, 160, 30, { wash: '#2a2018', washA: 1, w: 1.6, col: L }); } }); return; }
    const hit = clamp((t - EV.hk_bom + 0.2) / 0.2) * (1 - clamp((t - EV.hk_bom) / 0.35)), ring = clamp((t - EV.hk_bom) / 1.2);
    lay(14, () => bSky(t)); lay(7, () => bWall(t)); lay(2.2, () => bRig(t, { hammer: hit, crack: t > EV.hk_crack ? 1 : 0.999, crackGlow: t > EV.hk_crack ? 0.6 + 0.4 * Math.sin(t * 8) : 0, swing: Math.sin((t - EV.hk_bom) * 9) * 0.01 * (1 - ring), ring: t > EV.hk_bom ? ring * 1.3 : 0 }));
    lay(1, () => { keepers(t, { bom: t > EV.hk_bom }); cat(); }); lay(0.62, () => bFront(t));
    lay(2.5, () => { motes(30, [100, 500, 1000, 1500], '#ffe8b8', t, 43299, { sp: 8, vx: 3, sz: 3, a: 0.5, wob: 10 }); if (t > EV.hk_bom) motes(24, [300, 600, 900, 900], '#c8b080', t, 43298, { sp: 120, vx: 0, sz: 4, a: 0.7 * (1 - ring), wob: 20 }); });
    scr(() => moodDark(540, 1100, 480, 1300, '#06080c', 0.5)); depthFog('#1a2430', 0.05);
  };
  DIR.hook = {
    outfit: 'hoodieLDN', light: { side: -1, rim: '#ffd8a0' }, grade: ['#1a2a2a', 0.06], hud,
    act: () => [[0, 'awe'], [EV.hk_land, 'smug'], [EV.hk_tower, 'sideeye'], [EV.hk_up, 'grin'], [EV.hk_bell, 'awe'], [EV.hk_crack, 'suspicious'], [EV.hk_bom, 'shock'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => {
      if (t < EV.hk_up) { const w1 = clamp((t - G1) / 0.5); return Object.assign(b, { x: lerp(-40, 330, sm(w1)), y: 1900, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: [0.6, -0.4], point: t > EV.hk_tower }); }
      if (t < EV.hk_bell) { const k = climbK(t), seg = k * 18, f = seg % 1, odd = Math.floor(seg) % 2, x = odd ? lerp(840, 240, f) : lerp(240, 840, f), y = lerp(CL0, CL1 + 260, k);
        return Object.assign(b, { x, y, s: 0.62, walk: t * 14, flip: odd ? -1 : 1, look: [0, -0.8], tailUp: true }); }
      const w2 = sm(clamp((t - EV.hk_crack + 0.2) / 0.4));
      return Object.assign(b, { x: lerp(260, 380, w2), y: GR + 60, s: 0.9, walk: w2 > 0 && w2 < 1 ? t * 9 : 0, look: t > EV.hk_crack ? [0.9, -0.3] : [0.6, -0.6],
        point: t > EV.hk_crack - 0.1 && t < EV.hk_bom, hand: t > EV.hk_bom && t < EV.hk_go ? [60, -480] : t > EV.hk_go ? [170, -420] : [150, -300], handF: t > EV.hk_bom && t < EV.hk_go ? [-60, -480] : undefined,
        squash: Math.abs(t - EV.hk_bom) < 0.12 ? 0.06 : 0, tailUp: t > EV.hk_go, watchInHand: t > EV.hk_go }); },
    cam: () => { const K = [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 560, 900, -0.12], [EV.hk_up - 0.05, 600, 860, -0.04]];
      for (let i = 0; i <= 8; i++) { const tt = lerp(EV.hk_up, EV.hk_bell - 0.02, i / 8); K.push([tt, 540, camY(tt), 0.02]); }
      K.push([EV.hk_bell, 540, 1080, -0.14, 'x'], [EV.hk_crack - 0.05, 560, 1100, -0.06], [EV.hk_crack + 0.3, 700, 1160, 0.22], [EV.hk_bom + 0.3, 660, 1120, 0.1], [EV.hk_go, 560, 1080, -0.04], [S1.hook, 560, 1060, 0.08]); return K; }
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.6, 540, 980, 1, null, 0, 0, -e * 1.2); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
