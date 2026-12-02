/* 037 — сцена `refuge` (s2): «Вбивать начали беглецы: в пятом веке они прятались в болоте от Аттилы.»
   452 г., лагуна на рассвете: камыши, илистые островки, хижины на сваях под камышовыми крышами, копёр-тренога, люди тянут верёвку.
   На горизонте слева горит материк (Аквилея) — главный свет: оранжевое зарево и дым; вокруг холодный голубой туман.
   Том (льняная рубаха) на «Вбивать» бьёт киянкой по свае — свая уходит в ил, брызги; на «беглецы» к берегу подходят лодки с
   людьми, козой и узлами; на «прятались» люди пригибаются в камышах; на «Аттилы» на дальнем берегу встаёт цепь всадников-силуэтов. */
(() => {
  const L = VEC.ink, WL = 1260, FIRE = [200, 860];
  EV.rf_hit = wtk('s2', 'Вбивать'); EV.rf_boats = wtk('s2', 'беглецы:'); EV.rf_hide = wtk('s2', 'прятались'); EV.rf_hun = wtk('s2', 'Аттилы.');
  KEYW.push('беглецы:', 'Аттилы.');
  function sky(t) { vgrad(-900, WL, ['#2a3a5a', '#5a6a8a', '#c89a8a', '#f0a868'], 1); glow(FIRE[0], FIRE[1], 380, 'rgba(255,130,60,1)', 0.3);
    for (let i = 0; i < 8; i++) { const ph = (t * 0.12 + i / 8) % 1; blob([[FIRE[0] - 60 + ph * 200, FIRE[1] - 60 - ph * 700], [FIRE[0] + 40 + ph * 260, FIRE[1] - 120 - ph * 720], [FIRE[0] + 140 + ph * 300, FIRE[1] - 40 - ph * 700], [FIRE[0] + 20 + ph * 220, FIRE[1] - ph * 680]], { wash: '#3a2a2a', washA: 0.5 * (1 - ph), line: false }); }
    for (let i = 0; i < 6; i++) { const x = 500 + i * 110 + Math.sin(t + i) * 30, y = 420 + (i % 2) * 40; pencil([[x - 14, y - Math.sin(t * 7 + i) * 6], [x, y], [x + 14, y - Math.sin(t * 7 + i) * 6]], { w: 3, col: '#2a2a3a', pass2: false }); } }
  function far(t) {                                                  // материк: горящий город, цепь всадников, дальние островки
    blob([[-900, WL - 40], [-500, WL - 300], [0, WL - 420], [400, WL - 380], [800, WL - 300], [1300, WL - 220], [2000, WL - 120], [2000, WL], [-900, WL]], { wash: '#4a5a5a', washA: 1, w: 1.6, col: L });
    for (let i = 0; i < 16; i++) { const x = -300 + i * 120, y = WL - 300 + Math.abs(i - 4) * 18; ell(x, y - 30, 40, 50, { wash: i % 2 ? '#3a4a3a' : '#4a5a3a', washA: 1, w: 1.2, col: L }); pencil([[x, y], [x, y + 30]], { w: 5, col: '#2a2a20', pass2: false }); }
    push(FIRE[0], FIRE[1] - 40, 1.6); rect(-30, -330, 70, 330, { wash: '#2a2020', washA: 1, w: 1.4, col: L }); poly([[-36, -330], [5, -400], [46, -330]], { wash: '#2a2020', washA: 1, w: 1.4, col: L }); rect(-160, -140, 120, 140, { wash: '#2a2020', washA: 1, w: 1.4, col: L }); poly([[-170, -140], [-100, -200], [-30, -140]], { wash: '#2a2020', washA: 1, w: 1.4, col: L }); pop();
    push(FIRE[0], FIRE[1] + 10, 1.4); for (let i = 0; i < 6; i++) rect(-200 + i * 70, -80 - (i % 3) * 40, 60, 80 + (i % 3) * 40, { wash: '#2a2020', washA: 1, w: 1.2, col: L }); rect(-40, -220, 50, 140, { wash: '#2a2020', washA: 1, w: 1.2, col: L });
    for (let i = 0; i < 9; i++) { const fl = Math.sin(t * 12 + i * 2) * 10; poly([[-220 + i * 50, -60], [-200 + i * 50, -150 - fl - (i % 3) * 30], [-180 + i * 50, -60]], { wash: i % 2 ? '#ff8a2a' : '#ffd24a', washA: 0.95, line: false }); } pop();
    if (t > EV.rf_hun - 0.1) { const k = sm(clamp((t - EV.rf_hun + 0.1) / 0.4)); push(740, WL - 330, 1.8); for (let i = 0; i < 11; i++) { const x = -330 + i * 64, y = -k * 10; ctx.save(); ctx.globalAlpha = k;
      sil([[x - 26, y], [x - 22, y - 26], [x - 4, y - 34], [x + 14, y - 30], [x + 26, y - 40], [x + 30, y - 30], [x + 20, y - 20], [x + 22, y], [x + 14, y], [x + 10, y - 14], [x - 12, y - 14], [x - 16, y]], '#1a1418', 1);
      sil([[x - 4, y - 34], [x - 8, y - 62], [x + 6, y - 66], [x + 6, y - 34]], '#1a1418', 1); if (i % 3 === 0) pencil([[x + 4, y - 66], [x + 6, y - 120]], { w: 2, col: '#1a1418', pass2: false }); ctx.restore(); } pop(); }
    for (let i = 0; i < 4; i++) { const x = 600 + i * 260; blob([[x - 140, WL - 20], [x - 60, WL - 50], [x + 80, WL - 46], [x + 150, WL - 18]], { wash: '#5a6a4a', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 6; q++) pencil([[x - 100 + q * 40, WL - 40], [x - 104 + q * 40, WL - 90]], { w: 2, col: '#6a7a4a', pass2: false }); }
    depthFog('#b8c8d8', 0.1);
  }
  function huts(t) {                                                 // средний план: хижины на сваях, мостки, сети, лодки, люди
    for (let h = 0; h < 3; h++) { const x = 600 + h * 300, base = WL - 10; for (let q = 0; q < 4; q++) pencil([[x - 90 + q * 60, base + 40], [x - 90 + q * 60, base - 60]], { w: 7, col: VEC.woodD, pass2: false });
      rect(x - 110, base - 70, 220, 16, { wash: VEC.woodL, washA: 1, w: 1.4, col: L }); rect(x - 90, base - 190, 180, 120, { wash: '#a8884a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 8; q++) pencil([[x - 86 + q * 22, base - 186], [x - 86 + q * 22, base - 74]], { w: 1.2, col: '#7a5a2a', pass2: false });
      poly([[x - 120, base - 180], [x, base - 290], [x + 120, base - 180]], { wash: '#c8a858', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 10; q++) pencil([[x - 110 + q * 22, base - 182], [x - 4 + q * 2, base - 280]], { w: 1, col: '#8a6a2a', a: 0.7, pass2: false });
      rect(x - 22, base - 150, 44, 76, { wash: '#2a1a10', washA: 1, w: 1.2, col: L }); const sm2 = (t * 0.5 + h * 0.3) % 1; ell(x + 40 + sm2 * 40, base - 300 - sm2 * 120, 16 + sm2 * 20, 12 + sm2 * 14, { wash: '#c8c0b8', washA: 0.4 * (1 - sm2), line: false }); }
    pencil([[560, WL - 70], [1500, WL - 76]], { w: 6, col: VEC.woodL, pass2: false });
    push(760, WL - 80, 1); for (let q = 0; q < 6; q++) pencil([[q * 20, 0], [q * 22 + 10, -70]], { w: 1, col: '#5a4a3a', a: 0.8, pass2: false }); pencil([[0, -70], [140, -60]], { w: 2, col: '#5a4a3a', pass2: false }); pop();
    const P = [[640, '#8a6a4a', 'hold', 'spear'], [900, '#6a5a4a', 'wave'], [1180, '#a87a4a', 'hold', 'axe']]; P.forEach(([x, c, a, pr], i) => human(x, WL - 76, 0.6, t, { body: c, hat: i === 1 ? 'hood' : undefined, hatCol: '#6a5a4a', legs: '#4a3a2a', armR: a, prop: pr, long: i === 1 ? 1 : undefined, seed: 37200 + i, face: t > EV.rf_hun ? 'shock' : 'calm', flip: -1 }));
  }
  function water(t) {                                                // вода, лодки беглецов, копёр-тренога, камыши
    canal(WL, t, { c1: '#4a7a7a', c2: '#2a4a50', hl: '#a8c8c8' });
    lightPool(FIRE[0] + 200, WL + 60, 600, 80, 'rgba(255,140,70,1)', 0.25);
    const bk = sm(clamp((t - EV.rf_boats + 0.3) / 1.2));
    for (let b = 0; b < 3; b++) { const x = lerp(-500 - b * 200, 260 + b * 330, bk), y = WL + 70 + b * 50; push(x, y + Math.sin(t * 2 + b) * 3, 0.85);
      blob([[-200, -20], [200, -20], [170, 20], [-170, 20]], { wash: VEC.woodD, washA: 1, w: 2, col: L }); rect(-60, -70, 50, 50, { wash: '#c8b88a', washA: 1, w: 1.2, col: L }); ell(40, -50, 40, 30, { wash: '#a89878', washA: 1, w: 1.2, col: L });
      human(-120, -20, 0.6, t, { body: ['#8a5a3a', '#6a7a5a', '#a86a4a'][b], hat: 'hood', hatCol: '#5a4a3a', long: 1, legs: '#3a2a1a', armR: 'hold', prop: 'oar', propAng: 0.5 + Math.sin(t * 2.5 + b) * 0.25, seed: 37210 + b, face: 'calm' });
      human(110, -20, 0.5, t, { body: ['#c89a6a', '#7a5a8a', '#5a7a8a'][b], hat: b === 1 ? 'scarf' : undefined, hatCol: '#e8d8b8', legs: '#3a2a1a', armR: 'hold', seed: 37220 + b, face: t > EV.rf_hide && t < EV.rf_hun + 0.8 ? 'shock' : 'calm', flip: -1 });
      if (b === 1) { push(30, -30, 0.7); blob([[-30, -10], [-20, -40], [30, -40], [40, -10]], { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); ell(46, -48, 16, 12, { wash: '#e8e0d0', washA: 1, w: 1.2, col: L }); pencil([[40, -60], [36, -76]], { w: 2, col: '#6a5a4a', pass2: false }); pencil([[52, -60], [58, -74]], { w: 2, col: '#6a5a4a', pass2: false }); pop(); }
      pop(); }
    push(760, WL + 160, 1); for (const d of [-1, 0, 1]) pencil([[d * 120, 40], [0, -380]], { w: 9, col: VEC.woodD, pass2: false }); const hk = Math.sin(t * 3) * 0.5 + 0.5;
    rect(-26, -330 + hk * 160, 52, 70, { wash: '#6a6a62', washA: 1, w: 1.6, col: L }); pencil([[0, -380], [0, -330 + hk * 160]], { w: 2, col: '#c8b888', pass2: false }); pencil([[0, -380], [200, -120]], { w: 2, col: '#c8b888', pass2: false }); pile(0, -150 + hk * 20, 200, 34, t, { col: VEC.larch }); pop();
    for (let i = 0; i < 3; i++) human(900 + i * 70, WL + 220, 0.7, t, { body: ['#7a6a4a', '#8a4a3a', '#5a6a7a'][i], legs: '#3a2a1a', armR: 'up', seed: 37230 + i, face: 'calm', flip: -1 });
  }
  function bank(t) {                                                 // ближний берег Тома: ил, камыши, свая, корзина, сеть, костёр
    blob([[-700, 1640], [-200, 1610], [300, 1620], [600, 1660], [660, 1760], [520, 1880], [-700, 1920]], { wash: '#5a4a30', washA: 1, w: 2.4, col: L });
    const r = rng(37240); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(30,20,10,0.4)'; ctx.fillRect(r() * 1200 - 700, 1650 + r() * 230, 8 + r() * 10, 3); }
    for (let i = 0; i < 26; i++) { const x = -600 + i * 40 + r() * 20, h = 160 + r() * 200, sw = Math.sin(t * 1.4 + i) * 10; line([[x, 1640], [x + sw * 0.5, 1640 - h * 0.6], [x + sw, 1640 - h]], { w: 3, col: i % 3 ? '#6a7a3a' : '#8a8a4a', pass2: false }); if (i % 4 === 0) ell(x + sw, 1640 - h, 6, 18, { wash: '#6a4a2a', washA: 1, w: 1, col: L }); }
    const sink = t > EV.rf_hit ? Math.min(1, (t - EV.rf_hit) / 0.25) : 0; pile(560, 1360 + sink * 50, 340, 42, t, { col: VEC.larch });
    if (t > EV.rf_hit && t < EV.rf_hit + 0.5) { const k = (t - EV.rf_hit) / 0.5; for (let i = 0; i < 10; i++) { const a = -Math.PI * (0.1 + i / 12); ell(560 + Math.cos(a) * k * 160, 1600 + Math.sin(a) * k * 120 + k * k * 120, 8, 10, { wash: '#a8c8b8', washA: 0.9 * (1 - k), line: false }); } }
    push(-140, 1680, 1); blob([[-60, 0], [-50, -70], [50, -70], [60, 0]], { wash: '#b8944a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) pencil([[-54, -14 - q * 16], [54, -14 - q * 16]], { w: 1.2, col: '#7a5a2a', pass2: false }); for (let q = 0; q < 3; q++) fishV(-20 + q * 20, -80, 0.4, 0, '#a8b8b0', q); pop();
    push(120, 1720, 1); for (let q = 0; q < 4; q++) pencil([[-40 + q * 10, 0], [10 - q * 6, -30]], { w: 5, col: '#5a3a1a', pass2: false }); for (let q = 0; q < 3; q++) { const fl = Math.sin(t * 14 + q) * 8; poly([[-24 + q * 16, -20], [-16 + q * 16, -70 - fl], [-8 + q * 16, -20]], { wash: q % 2 ? '#ffd24a' : '#ff8a2a', washA: 1, line: false }); } glow(-8, -40, 60, 'rgba(255,160,80,1)', 0.3); pop();
    push(-380, 1700, 1); for (let q = 0; q < 5; q++) pencil([[q * 30, 0], [q * 30 + 20, -90]], { w: 1.2, col: '#6a5a4a', pass2: false }); for (let q = 0; q < 4; q++) pencil([[0, -q * 22], [140, -q * 22 - 10]], { w: 1.2, col: '#6a5a4a', pass2: false }); pop();
    push(820, 1990 + Math.sin(t * 1.6) * 4, 1); for (let q = 0; q < 7; q++) rect(-260 + q * 74, -30, 70, 40, { wash: q % 2 ? VEC.woodL : VEC.wood, washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) blob([[-200 + q * 110, -30], [-190 + q * 110, -110], [-130 + q * 110, -116], [-120 + q * 110, -30]], { wash: '#c8b07a', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 2; q++) { push(160 + q * 60, -40, 1); blob([[-20, 0], [-26, -60], [-10, -86], [10, -86], [26, -60], [20, 0]], { wash: VEC.terra, washA: 1, w: 1.4, col: L }); pop(); } pop();
    for (let i = 0; i < 7; i++) ell(-100 + i * 170, 2060 + (i % 2) * 50, 46, 14, { wash: '#4a7a3a', washA: 1, w: 1.2, col: L });
    castShadow(330, 1700, 100, 520, 0.3, 0.3);
  }
  function front(t) { for (let i = 0; i < 14; i++) { const x = i < 7 ? -260 + i * 26 : 1180 + (i - 7) * 28, sw = Math.sin(t * 1.2 + i) * 14; line([[x, 2200], [x + sw * 0.4, 1400], [x + sw, 800 + (i % 3) * 120]], { w: 8, col: '#2a3a1a', pass2: false }); ell(x + sw, 790 + (i % 3) * 120, 10, 30, { wash: '#3a2a14', washA: 1, w: 1, col: L }); } }
  WORLD.refuge = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(4.5, () => huts(t)); lay(3, () => water(t)); lay(1, () => { bank(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(26, [-200, 600, 1300, 1500], '#ffb070', t, 37250, { sp: -10, vx: 6, sz: 3, a: 0.6, wob: 8 }));
    lay(4, () => haze('#c8d4e0', 0.06));
    if (t > EV.rf_hun && t < EV.rf_hun + 0.25) screenFill('#ff6a2a', 0.08 * (1 - (t - EV.rf_hun) / 0.25), 'lighter');
  };
  DIR.refuge = {
    outfit: 'rubakha', light: { side: -1, rim: '#ffa060' }, grade: ['#2a2a4a', 0.06],
    act: () => [[S0.refuge, 'neutral'], [EV.rf_hit, 'grin'], [EV.rf_boats, 'talk'], [EV.rf_hide, 'scared'], [EV.rf_hun, 'shock']],
    pose: (t, u, b) => { const sw = t > EV.rf_hit - 0.3 && t < EV.rf_hit + 0.3 ? (t < EV.rf_hit ? -0.8 : 0.4) : 0, crouch = t > EV.rf_hide && t < EV.rf_hun ? 0.08 : 0;
      return Object.assign(b, { x: 320, y: 1700, s: 1.0, mallet: sw, hand: [230, -210 + sw * 60], squash: crouch || (Math.abs(t - EV.rf_hit) < 0.1 ? 0.06 : 0), look: t > EV.rf_hun ? [-0.9, -0.3] : (t > EV.rf_boats ? [-0.6, 0] : [0.8, 0.2]), tilt: crouch ? 0.05 : 0 }); },
    afterCat: (t, u, P) => { const x = P.x + P.hand[0] * P.s, y = P.y + P.hand[1] * P.s; push(x, y, P.s, 0.9 + (P.mallet || 0) * 1.4); pencil([[0, 10], [0, -130]], { w: 9, col: VEC.woodD, pass2: false }); rect(-50, -190, 100, 64, { wash: VEC.woodL, washA: 1, w: 2, col: VEC.ink }); pencil([[-40, -170], [40, -170]], { w: 1.2, col: VEC.wood, pass2: false }); pop(); },
    cam: () => [[S0.refuge, 560, 1300, 0.1], [EV.rf_hit, 560, 1320, 0.14], [EV.rf_boats, 520, 1260, 0.0, 'x'], [EV.rf_hide, 540, 1280, 0.04], [EV.rf_hun, 480, 1200, 0.06, 'x'], [S1.refuge, 480, 1190, 0.1]]
  };
  TRANS_IN.refuge = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.05, 540, 960, 1, null, 0, (e < 0.5 ? -e : 1 - e) * 300);
    scr(() => { const r = rng(37260); for (let i = 0; i < 30; i++) { const x = r() * W, h = Math.sin(e * Math.PI) * (300 + r() * 600); pencil([[x, H], [x + (r() - 0.5) * 60, H - h]], { w: 6 + r() * 8, col: '#e8fff8', a: 0.8, pass2: false }); ell(x, H - h, 14, 18, { wash: '#e8fff8', washA: 0.8 * Math.sin(e * Math.PI), line: false }); } }); } };
})();
