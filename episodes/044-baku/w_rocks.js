/* 044 — сцена `rocks` (s6, 1949): «А в сорок девятом нефть находят в море — и строят город на сваях.»
   Открытый Каспий, раннее утро: главный свет — низкое солнце слева у горизонта, розово-бирюзовое небо, золотая дорожка по воде.
   Посреди моря — буровое основание: на «находят» из скважины бьёт фонтан, на «море» — камера уходит вширь, на «строят» эстакада на сваях
   вырастает к горизонту (копёр забивает сваю, Том бьёт кувалдой по оголовку), на «город» на сваях встают дома, на «сваях» камера опускается
   под воду: разрез — сваи уходят в дно, рыбы, затопленный старый корабль-основание. Чайки, катер, грузовик на эстакаде, рабочие в касках.
   Переход — каспийская волна накатывает справа и смывает прошлую эпоху. */
(() => {
  const L = BKC.ink, WL = 1800;                                                // линия воды (для слоёв 1.2–2)
  EV.rk_49 = wtk('s6', 'сорок'); EV.rk_found = wtk('s6', 'находят'); EV.rk_sea = wtk('s6', 'море'); EV.rk_build = wtk('s6', 'строят'); EV.rk_city = wtk('s6', 'город'); EV.rk_piles = wtk('s6', 'сваях.');
  KEYW.push('нефть', 'море', 'сваях.'); for (let q = 0; q < 3; q++) SHAKES.push([EV.rk_build + 0.1 + q * 0.3, 0.1, 5]);
  const grow = t => sm(clamp((t - EV.rk_build + 0.1) / 1.2)), town = t => sm(clamp((t - EV.rk_city + 0.1) / 0.6));

  function sky(t) { vgrad(-300, 1300, ['#3a5a8a', '#8ab0c8', '#f0c0a0', '#ffd8a0'], 1); glow(-60, 1150, 300, 'rgba(255,220,160,1)', 0.55); ell(-60, 1150, 90, 90, { wash: '#fff0c8', washA: 1, line: false });
    rays(-60, 1150, -0.15, 0.6, 1700, '#ffe0b0', 0.1, 8, t);
    for (let q = 0; q < 5; q++) { const x = ((q * 360 + t * 10) % 1900) - 400, y = 380 + q * 90; blob([[x, y], [x + 160, y - 30], [x + 360, y - 10], [x + 400, y + 22], [x + 40, y + 26]], { wash: '#f4d0c0', washA: 0.7, w: 1.2, col: '#c89a9a', a: 0.4 }); }
    for (let q = 0; q < 7; q++) { const x = ((q * 190 + t * 60) % 1500) - 200, y = 600 + (q % 4) * 50 + Math.sin(t * 2 + q) * 10, f = Math.sin(t * 9 + q) * 8; pencil([[x - 22, y + f], [x, y], [x + 22, y + f]], { w: 4, col: '#2a2a34', pass2: false }); } }
  function sea(t) { caspian(1180, 1700, t, { col: '#2aa0a8', colD: '#146a7a', hl: '#bff0ea' }); for (let q = 0; q < 14; q++) { const x = -60 + q * 40 + Math.sin(t * 2 + q) * 8; pencil([[x, 1190 + q * 30], [x + 120, 1190 + q * 30]], { w: 5, col: '#ffe0a0', a: 0.55, pass2: false }); } }
  function far(t) {                                                         // эстакады к горизонту, далёкие основания с вышками, грузовик
    const g = grow(t); for (const [y, x0, x1, s] of [[1200, 300, 1500, 0.3], [1230, 500, 1400, 0.4]]) { const xe = lerp(x0, x1, g); if (xe <= x0 + 5) continue;
      rect(x0, y - 10 * s, xe - x0, 12 * s, { wash: '#4a3a30', washA: 1, w: 1.2, col: L }); for (let x = x0; x < xe; x += 40 * s) pencil([[x, y], [x, y + 30 * s]], { w: 3 * s + 1, col: '#3a2a24', pass2: false }); }
    for (const [x, s] of [[820, 0.32], [1040, 0.26], [1240, 0.22]]) { rect(x - 90 * s, 1185, 180 * s, 20, { wash: '#5a4a40', washA: 1, w: 1.2, col: L }); derrickBK(x, 1185, s, t, { wood: '#5a5a62' }); }
    const tx = 300 + ((t * 60) % 900); if (g > 0.5) { rect(tx, 1180, 40, 16, { wash: '#4a6a3a', washA: 1, w: 1, col: L }); rect(tx + 30, 1176, 14, 12, { wash: '#3a5a2a', washA: 1, w: 1, col: L }); } }
  function base(t) {                                                        // основание первой скважины: площадка на сваях, стальная вышка, фонтан нефти, катер, баржа
    rect(380, 1330, 420, 40, { wash: '#5a4a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) pencil([[400 + q * 54, 1370], [400 + q * 54, 1460]], { w: 10, col: '#3a2a20', pass2: false });
    derrickBK(590, 1330, 0.62, t, { wood: '#6a6a72' }); if (t > EV.rk_found - 0.1) gusherBK(590, 1300, 420, t, clamp((t - EV.rk_found + 0.1) / 0.6), { rim: '#ffd8a0' });
    for (const [x, c] of [[440, '#e0a020'], [740, '#e0a020']]) human(x, 1330, 0.36, t, { body: '#3a4a6a', legs: '#2a2a3a', skin: '#d0a080', hair: '#2a1a10', hat: 'helmet', hatCol: c, armR: t > EV.rk_found ? 'up' : 'hold', armL: t > EV.rk_found ? 'up' : undefined, seed: 44900 + x, face: t > EV.rk_found ? 'happy' : 'calm' });
    push(1050 + Math.sin(t * 0.5) * 30, 1420 + Math.sin(t * 2) * 6, 0.6); shape([[-130, 0], [130, 0], [160, -40], [-150, -40]], { wash: '#e8e0d0', washA: 1, w: 2, col: L }); rect(-40, -100, 90, 60, { wash: '#c8402a', washA: 1, w: 1.8, col: L }); pencil([[0, -100], [0, -150]], { w: 4, col: L, pass2: false });
    for (let q = 0; q < 4; q++) pencil([[-140 - q * 40, 6], [-180 - q * 50, 10]], { w: 3, col: '#e8fff8', a: 0.6, pass2: false }); pop();
    push(110, 1440, 0.55); shape([[-200, 0], [200, 0], [220, -50], [-220, -50]], { wash: '#4a4a52', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) { pencil([[-160 + q * 60, -50], [-160 + q * 60, -110]], { w: 8, col: '#6a4a30', pass2: false }); } pop(); }
  function trestle(t) {                                                     // ближняя эстакада: настил, перила, сваи под водой (разрез), копёр, город на сваях, рабочие
    const g = grow(t), tk = town(t);
    vgrad(WL, 2600, ['#1a8a96', '#0c4a5a', '#06242e'], 0.96); pencil([[-400, WL], [1500, WL]], { w: 4, col: '#bff0ea', a: 0.8, pass2: false });
    for (let q = 0; q < 18; q++) { const r = rng(44910 + q), x = r() * 1700 - 300; pencil([[x, WL + 4 + Math.sin(t * 2 + q) * 3], [x + 60 + r() * 60, WL + 4 + Math.sin(t * 2 + q) * 3]], { w: 3, col: '#e8fff8', a: 0.6, pass2: false }); }
    const bed = blob([[-400, 2280], [100, 2250], [600, 2290], [1100, 2240], [1500, 2270], [1500, 2700], [-400, 2700]], { wash: '#6a5a3a', washA: 1, w: 2, col: L }); hatch(bed.path, bed.bb, { gap: 14, ang: 0.3, col: '#2a2014', a: 0.35, w: 1.2 });
    push(780, 2250, 0.9, 0.12); shape([[-300, 0], [-260, -110], [260, -120], [320, 0]], { wash: '#3a3a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) ell(-200 + q * 80, -60, 14, 14, { wash: '#0a2a30', washA: 1, w: 1.4, col: L }); rect(-60, -220, 120, 100, { wash: '#3a3a3a', washA: 1, w: 1.8, col: L }); pop();
    for (let q = 0; q < 6; q++) { const f = ((t * 0.12 + q / 6) % 1), x = -200 + f * 1600, y = 1900 + q * 50 + Math.sin(t * 2 + q) * 10; push(x, y, 0.6 + (q % 3) * 0.2, 0, q % 2 ? 1 : -1); blob([[-40, 0], [0, -14], [36, 0], [0, 14]], { wash: q % 2 ? '#c8a03a' : '#8ab0b0', washA: 1, w: 1.4, col: L }); poly([[-40, 0], [-60, -14], [-60, 14]], { wash: '#8ab0b0', washA: 1, w: 1.2, col: L }); pop(); }
    for (let q = 0; q < 6; q++) { const r = rng(44920 + q); blob([[r() * 1700 - 300, 2260], [r() * 1700 - 280, 2180 - r() * 60], [r() * 1700 - 260, 2260]], { wash: '#3a6a3a', washA: 0.8, line: false }); }
    const xe = lerp(560, 1500, g); rect(-400, 1720, Math.max(0, xe + 400), 40, { wash: '#7a5a3a', washA: 1, w: 2.2, col: L }); for (let x = -380; x < xe; x += 50) pencil([[x, 1722], [x, 1758]], { w: 1.4, col: '#3a2414', a: 0.6, pass2: false });
    for (let x = -360; x < xe; x += 180) { pencil([[x, 1760], [x, 2270]], { w: 22, col: '#4a3a30', pass2: false }); pencil([[x - 6, 1760], [x - 6, 2270]], { w: 4, col: '#7a6a5a', a: 0.6, pass2: false }); pencil([[x, 1800], [x + 180, 2000]], { w: 8, col: '#3a2a20', a: 0.8, pass2: false }); }
    for (let x = -380; x < xe; x += 60) pencil([[x, 1720], [x, 1680]], { w: 4, col: '#5a4030', pass2: false }); pencil([[-400, 1680], [xe, 1680]], { w: 5, col: '#5a4030', pass2: false });
    push(xe - 40, 1720, 1); pencil([[0, 0], [0, -380]], { w: 14, col: '#c84a2a', pass2: false }); pencil([[-60, 0], [0, -380], [60, 0]], { w: 6, col: '#c84a2a', pass2: false }); const hy = -330 + Math.abs(Math.sin(t * 6)) * 160 * (g < 1 ? 1 : 0); rect(-24, hy, 48, 60, { wash: '#3a3a42', washA: 1, w: 1.6, col: L }); pop();
    if (tk > 0) for (const [x, h, c] of [[880, 210, '#e8d8b8'], [1100, 260, '#d8c0a0'], [1300, 190, '#e0c8a8']]) { const hh = h * tk; const b = rect(x - 90, 1720 - hh, 180, hh, { wash: c, washA: 1, w: 2, col: L }); shadeG(b.path, x - 90, 0, x + 90, 0, '#5a4030', 0.35);
      for (let r = 0; r < Math.floor(hh / 52); r++) for (let k = 0; k < 3; k++) rect(x - 70 + k * 50, 1720 - hh + 20 + r * 52, 30, 30, { wash: (r + k + x) % 3 ? '#4a6a8a' : '#ffd890', washA: 1, w: 1.2, col: L }); poly([[x - 100, 1720 - hh], [x, 1720 - hh - 40 * tk], [x + 100, 1720 - hh]], { wash: '#8a4a3a', washA: 1, w: 1.6, col: L }); }
    [[60, '#3a4a6a', '#e0a020', 'hold'], [620, '#4a4a3a', '#e8e0d0', 'swing'], [760, '#3a4a6a', '#e0a020', 'point']].forEach(([x, c, hc, a], i) => { if (x < xe) human(x, 1720, 0.56, t, { body: c, legs: '#2a2a3a', skin: '#d0a080', hair: '#2a1a10', hat: 'helmet', hatCol: hc, armR: a, prop: a === 'swing' ? 'axe' : undefined, seed: 44930 + i, face: 'calm', flip: x > 500 ? -1 : 1 }); });
    for (let q = 0; q < 3; q++) { ell(-200 + q * 60, 1700, 30, 18, { wash: '#6a6a72', washA: 1, w: 1.4, col: L }); } rect(470, 1660, 80, 60, { wash: '#4a6a3a', washA: 1, w: 1.6, col: L }); rect(520, 1640, 40, 40, { wash: '#3a5a2a', washA: 1, w: 1.4, col: L });
    lightPool(300, 1720, 600, 50, '#ffd8a0', 0.3); }
  function front(t) { push(0, 260, 1); vgrad(1900, 2300, ['rgba(6,36,46,0)', 'rgba(6,36,46,0.6)'], 1); for (let q = 0; q < 8; q++) { const r = rng(44940 + q), y = (1900 + ((t * 40 + r() * 500) % 400)); ell(r() * 1200 - 60, 2300 - (y - 1900), 6 + r() * 8, 6 + r() * 8, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#bff0ea', a: 0.6 }); }
    pencil([[1100, 2300], [1180, 1960], [1200, 1880]], { w: 18, col: '#2a5a4a', pass2: false }); pencil([[1150, 2300], [1240, 2000]], { w: 14, col: '#3a6a4a', pass2: false }); pop(); }

  WORLD.rocks = (t, u, cat) => {
    lay(40, () => sky(t)); lay(20, () => sea(t)); lay(14, () => far(t)); lay(5, () => base(t)); lay(1, () => { trestle(t); cat(); castShadow(300, 1720, 100, 220, 0.9, 0.3); }); lay(0.6, () => front(t));
    lay(2.5, () => motes(16, [0, 1080, 900, 1500], '#fff0d0', t, 44950, { sp: -4, vx: 10, sz: 3, a: 0.4, wob: 8 }));
    scr(() => moodDark(300, 1100, 700, 1500, '#0a1a2a', 0.25)); depthFog('#c8e0e8', 0.04);
  };
  DIR.rocks = {
    outfit: 'iron', light: { side: -1, rim: '#ffd8a0' }, grade: ['#8ac8d0', 0.04],
    hud: t => { if (t < EV.rk_piles - 0.05) bkPlate(t, EV.rk_49, 560, 790, 0.8, 'НЕФТЯНЫЕ КАМНИ · 1949', 'ГОРОД НА СВАЯХ В ОТКРЫТОМ МОРЕ');
      if (t > EV.rk_piles) { const k = popK(t, EV.rk_piles, 0.3); push(820, 1320, k, -0.04); rect(-110, -30, 220, 60, { wash: 'rgba(6,30,40,0.9)', washA: 1, w: 2.4, col: '#bff0ea' }); txt('СВАИ ↓ ДНО', 0, 2, 32, { col: '#e8fff8', font: 'Osw' }); pop(); } },
    act: () => [[S0.rocks, 'awe'], [EV.rk_found, 'shock'], [EV.rk_sea, 'awe'], [EV.rk_build, 'determined'], [EV.rk_city, 'proud'], [EV.rk_piles, 'awe']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.3)), hit = t > EV.rk_build - 0.1 && t < EV.rk_city, ph = hit ? Math.abs(Math.sin((t - EV.rk_build) * Math.PI / 0.3)) : 0;
      return Object.assign(b, { x: lerp(120, 300, w), y: 1720, s: 0.88, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.rk_piles ? [0.5, 0.8] : t > EV.rk_city ? [0.9, -0.3] : [0.8, -0.2],
        hand: hit ? [150, -440 + ph * 220] : t > EV.rk_city ? [180, -460] : [150, -300], handF: hit ? [110, -430 + ph * 220] : undefined, squash: hit ? ph * 0.05 : 0, prop: hit ? 'mallet' : undefined, tailUp: t > EV.rk_found }); },
    cam: () => [[S0.rocks, 560, 1200, 0.06], [EV.rk_found, 600, 1180, 0.1], [EV.rk_sea, 620, 1080, -0.1], [EV.rk_build, 560, 1160, 0.0], [EV.rk_city, 680, 1140, -0.04], [EV.rk_piles, 600, 1420, 0.0], [S1.rocks, 580, 1500, 0.04]]
  };
  TRANS_IN.rocks = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = sm(k);    // каспийская волна накатывает справа налево и смывает прошлое
    scr(() => { ctx.drawImage(A, 0, 0); const fx = y => W * (1.15 - e * 1.5) + Math.sin(y * 0.008 + t * 6) * 70 + (y / H) * 120;
      ctx.save(); ctx.beginPath(); ctx.moveTo(W + 10, -10); for (let y = -10; y <= H + 10; y += 30) ctx.lineTo(fx(y), y); ctx.lineTo(W + 10, H + 10); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0);
      ctx.fillStyle = 'rgba(40,160,170,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#effffa'; ctx.lineWidth = 34; ctx.globalAlpha = 0.9; ctx.beginPath(); for (let y = -10; y <= H + 10; y += 30) y < 0 ? ctx.moveTo(fx(y), y) : ctx.lineTo(fx(y), y); ctx.stroke();
      ctx.lineWidth = 10; ctx.strokeStyle = '#2aa0a8'; ctx.beginPath(); for (let y = -10; y <= H + 10; y += 30) y < 0 ? ctx.moveTo(fx(y) - 40, y) : ctx.lineTo(fx(y) - 40, y); ctx.stroke(); ctx.restore(); }); } };
})();
