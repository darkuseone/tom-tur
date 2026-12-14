/* 047 — 1679, землетрясение. Предгрозовой закат: низкое солнце справа за тучами (главный свет, красно-оранжевый),
   на горизонте Арарат (якорь), за рекой — стены крепости, плоские крыши, купола церквей, тополя.
   «снесла не армия,» — справа маршем входит колонна с копьями и знамёнами (армия ни при чём: это обманка-поворот),
   птицы срываются с крыш раньше удара. «а землетрясение.» — настоящий удар: тряска, земля трескается зигзагом через кадр,
   купол церкви складывается, стена осыпается блоками, пыль стеной; колонна разбегается, рынок пустеет. Без жертв в кадре.
   Том-горожанин (кафтан, папаха) теряет равновесие, хватается за столб навеса. */
(() => {
  const L = YC.ink, SUN = [930, 760];
  EV.qk_army = WT('s5', 'снесла'); EV.qk_hit = WT('s5', 'землетрясение'); EV.qk_birds = EV.qk_army - 0.4;
  SHAKES.push([EV.qk_hit, 1.1, 24]);
  const q = t => clamp((t - EV.qk_hit) / 0.9), qs = t => sm(q(t));

  function sky(t) { vgrad(-300, 1100, ['#2a1a2a', '#5a2a3a', '#a84a3a', '#e88a4a', '#f8c070'], 1); glow(SUN[0], SUN[1], 320, '#ffc080', 0.55); ell(SUN[0], SUN[1], 56, 56, { wash: '#ffe0a8', washA: 1, line: false });
    for (let i = 0; i < 6; i++) { const r = rng(5300 + i), x = ((r() * 1300 + t * 14) % 1600) - 300, y = 300 + i * 80; blob([[x, y], [x + 240, y - 40], [x + 560, y - 10], [x + 470, y + 50], [x + 80, y + 56]], { wash: i % 2 ? '#4a2a3a' : '#6a3a3a', washA: 0.75, line: false }); } }
  function birds(t) { const k = clamp((t - EV.qk_birds) / 1.6); if (k <= 0) return; for (let i = 0; i < 14; i++) { const r = rng(5310 + i), x = 200 + r() * 700 + k * (r() - 0.3) * 700, y = 1060 - k * (300 + r() * 500), fl = Math.sin(t * 22 + i) * 9;
    pencil([[x - 14, y + fl], [x, y], [x + 14, y + fl]], { w: 3, col: '#2a1420', pass2: false }); } }
  function farCity(t) { const sh = qs(t);
    blob([[-300, 1080], [1400, 1060], [1400, 1200], [-300, 1200]], { wash: '#8a6a5a', washA: 1, w: 1.4, col: L, a: 0.4 });
    for (let i = 0; i < 16; i++) { const r = rng(5320 + i), x = -80 + i * 82, h = 40 + r() * 50, dy = sh * r() * 30 * (r() < 0.5 ? 1 : 0); rect(x, 1110 - h + dy, 74, h, { wash: [YC.tuff, '#c88a78', YC.tuffO][i % 3], washA: 1, w: 1.2, col: L, a: 0.6 }); rect(x + 26, 1086 + dy, 18, 24, { wash: '#3a1a14', washA: 0.8, line: false }); }
    for (const [x, s] of [[160, 0.38], [880, 0.34]]) armChurch(x, 1110, s, t, { ruin: sh * (x > 500 ? 1 : 0.4), col: '#c87a6a' });
    for (let i = 0; i < 9; i++) { const x = -40 + i * 140; pencil([[x, 1112], [x, 1040]], { w: 3, col: '#3a2a1a', pass2: false }); ell(x, 1030, 12, 42, { wash: '#4a6a2a', washA: 1, w: 1, col: YC.greenD }); } }
  function walls(t) { const sh = qs(t);                                      // стены крепости над рекой: зубцы, башни; на ударе секция осыпается
    pencil([[-200, 1250], [400, 1236], [800, 1256], [1300, 1240]], { w: 16, col: '#6a8aa8', a: 0.8, pass2: false });
    for (let i = 0; i < 9; i++) { const x = -100 + i * 150, fall = i === 4 || i === 5 ? sh : 0;
      push(x, 1220 + fall * 60, 1, fall * (i === 4 ? -0.3 : 0.25)); rect(0, -120, 150, 120, { wash: '#b87a5a', washA: 1, w: 1.8, col: L }); for (let z = 0; z < 4; z++) rect(6 + z * 38, -142, 24, 22, { wash: '#b87a5a', washA: 1, w: 1.2, col: L }); pop(); }
    for (const x of [-60, 520, 1040]) { rect(x, 1060, 100, 160, { wash: '#a86a4a', washA: 1, w: 2, col: L }); poly([[x - 10, 1060], [x + 50, 1010], [x + 110, 1060]], { wash: '#7a3a2a', washA: 1, w: 1.6, col: L }); }
    if (sh > 0) for (let i = 0; i < 10; i++) { const r = rng(5340 + i), x = 560 + r() * 300, y = 1100 + sh * (100 + r() * 160); rect(x, y, 30 + r() * 30, 22 + r() * 16, { wash: '#b87a5a', washA: 1, w: 1.4, col: L }); } }
  function army(t) {                                                         // колонна входит справа: копья, знамёна; на ударе разбегается
    const ent = clamp((t - EV.qk_army + 0.2) / 0.8), run = q(t);
    for (let i = 0; i < 6; i++) { const x = lerp(1250, 700, sm(ent)) + i * 70 + run * (i % 2 ? 260 : -40) * (1 + i * 0.2), y = 1390 + (i % 2) * 14;
      human(x, y, 0.42, t, { body: i % 3 ? '#4a5a6a' : '#6a3a2a', skin: '#d8a070', hat: 'helmet', legs: '#2a2a2a', armR: run > 0.1 ? 'up' : 'hold', armL: run > 0.1 ? 'up' : 'down', prop: run > 0.1 ? undefined : 'spear', seed: 5350 + i, face: run > 0.1 ? 'shock' : 'angry', flip: run > 0.1 && i % 2 ? 1 : -1 }); }
    if (ent > 0) { const bx = lerp(1300, 760, sm(ent)) + run * 200; pencil([[bx, 1400], [bx, 1180 + run * 120]], { w: 4, col: '#3a2a1a', pass2: false }); blob([[bx, 1180 + run * 120], [bx + 90, 1190 + run * 120 + Math.sin(t * 7) * 8], [bx + 84, 1240 + run * 120], [bx, 1236 + run * 120]], { wash: '#8a2a2a', washA: 1, w: 2, col: L }); } }
  function market(t) {                                                       // рынок: навесы, ковёр, корзины, кувшины; на ударе люди бегут
    const sh = qs(t), run = q(t);
    blob([[-300, 1420], [1400, 1400], [1400, 1560], [-300, 1580]], { wash: '#b0805a', washA: 1, w: 2, col: L });
    for (const [x, c] of [[90, '#c8483a'], [470, '#3a6a9a']]) { pencil([[x - 120, 1560], [x - 120 + sh * 30, 1400]], { w: 6, col: '#4a2a12', pass2: false }); pencil([[x + 120, 1560], [x + 120, 1400]], { w: 6, col: '#4a2a12', pass2: false });
      push(x, 1400, 1, sh * (x < 300 ? 0.2 : -0.12)); for (let s = 0; s < 6; s++) rect(-140 + s * 47, -50, 47, 50, { wash: s % 2 ? c : '#f2e8d0', washA: 1, w: 1.4, col: L }); pop(); }
    carpet(250, 1300, 120, 180, { col: '#8a1a1a' }); fruitBasket(40, 1560, 0.55, 'pom'); fruitBasket(560, 1560, 0.55, 'apr'); karas(350, 1570, 0.45); karas(640, 1575, 0.4, '#a8543a');
    for (let i = 0; i < 4; i++) { const x = 80 + i * 170 + run * (i % 2 ? -300 : 300), y = 1550 + (i % 2) * 10;
      human(x, y, 0.5, t, { body: ['#6a3a8a', '#2a5a8a', '#a8402a', '#3a6a3a'][i], skin: '#d8a070', hat: ['fur', 'scarf', 'fur', 'scarf'][i], legs: '#3a2a1a', armL: run > 0.1 ? 'up' : 'hold', armR: run > 0.1 ? 'up' : 'down', seed: 5360 + i, face: run > 0.1 ? 'shock' : 'calm', long: i % 2, walk: run > 0.1, flip: i % 2 ? -1 : 1 }); } }
  function ground(t) { const k = qs(t);
    rect(-300, 1580, 1680, 600, { wash: '#a07050', washA: 1, line: false }); for (let i = 0; i < 24; i++) { const r = rng(5370 + i); ell(-100 + r() * 1300, 1600 + r() * 300, 10 + r() * 24, 4 + r() * 6, { wash: '#7a5038', washA: 0.6, line: false }); }
    lightPool(700, 1680, 640, 160, 'rgba(255,170,100,0.45)', 0.6);
    for (let i = 0; i < 42; i++) { const r = rng(5375 + i), x = -60 + (i % 14) * 90 + (r() - 0.5) * 30, y = 1740 + Math.floor(i / 14) * 60 + r() * 20; ell(x, y, 34 + r() * 10, 14 + r() * 4, { wash: i % 3 ? '#8a6248' : '#9a7258', washA: 1, w: 1.2, col: L, a: 0.5 }); }
    fruitBasket(860, 1640, 0.5, 'pom'); karas(150, 1650, 0.4, '#8a4a2a');
    if (k > 0) { const top = [], bot = []; for (let i = 0; i <= 14; i++) { const x = -60 + i * 90, y = 1690 + (i % 2 ? -36 : 30) + Math.sin(i * 1.7) * 20, w = k * (10 + (i % 3) * 14); top.push([x, y - w]); bot.push([x, y + w]); }
      shape(top.concat(bot.reverse()), { wash: '#1a0806', washA: 1, w: 3, col: L }); for (let i = 0; i < 6; i++) { const r = rng(5390 + i), x = 100 + i * 170; pencil([[x, 1690], [x + (r() - 0.5) * 80, 1690 + (r() < 0.5 ? -1 : 1) * (60 + r() * 60) * k]], { w: 3, col: '#1a0806', pass2: false }); } } }
  function dust(t) { const k = q(t); if (k <= 0) return; for (let i = 0; i < 12; i++) { const r = rng(5400 + i), x = -100 + i * 110, y = 1200 + r() * 300 - k * 160; ell(x, y, 120 + k * 140, 70 + k * 60, { wash: i % 2 ? '#d8b098' : '#c8a088', washA: 0.5 * Math.min(1, k * 2) * (1 - k * 0.3), line: false }); }
    motes(40, [0, 900, 1080, 1800], '#e8c8a8', t, 5410, { sp: -30, vx: 20, sz: 5, a: 0.6 * k, wob: 50 }); }
  function front(t) { const k = qs(t);
    push(980, 1900, 1.2, k * 0.25); rect(-150, -130, 300, 130, { wash: YC.tuffO, washA: 1, w: 3, col: L }); pop();
    push(80, 1930, 1.1); ell(0, -60, 70, 70, { wash: 'none', washA: 0, w: 8, col: '#4a2a12' }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; pencil([[0, -60], [Math.cos(a) * 66, -60 + Math.sin(a) * 66]], { w: 4, col: '#4a2a12', pass2: false }); } pop();
    if (k > 0) for (let i = 0; i < 7; i++) { const r = rng(5420 + i), x = 200 + r() * 700, y = 1500 + ((t - EV.qk_hit) * (900 + r() * 400)) % 500; rect(x, y, 26 + r() * 20, 18 + r() * 12, { wash: YC.tuff, washA: 1, w: 1.4, col: L }); } }

  WORLD.quake = (t, u, cat) => {
    lay(40, () => sky(t)); lay(24, () => ararat(600, 1010, 0.8, t, { side: -1, glowSnow: 0.6, glowCol: '#ff9a6a', cloud: 0.5 })); lay(16, () => birds(t)); lay(11, () => farCity(t));
    lay(18, () => rays(SUN[0], SUN[1], 3.3, 0.7, 1500, '#ffc080', 0.1, 6, t)); lay(5, () => walls(t)); lay(3, () => army(t)); lay(1.8, () => market(t)); lay(1.4, () => ground(t));
    lay(1, () => { castShadow(320, 1700, 120, 320, 0.9, 0.3, '#2a0a08'); cat(); }); lay(2.2, () => dust(t)); lay(0.6, () => front(t));
    scr(() => moodDark(520, 1250, 560, 1250, '#1a0408', 0.38 + 0.15 * qs(t))); depthFog('#e89070', 0.03);
  };
  DIR.quake = {
    outfit: 'armen', light: { side: 1, rim: '#ff9a6a' }, grade: ['#6a2018', 0.1],
    hud: t => stoneCheck(t, EV.qk_hit + 0.35, 810, 760, [['1679', '#3a2416', 40], ['ГОРОД СНЕСЁН', YC.pom, 34]], { head: 'ЧЕК № 3', seed: 5430, rot: 0.06 }),
    act: () => [[S0.quake, 'neutral'], [EV.qk_army, 'suspicious'], [EV.qk_hit, 'scared']],
    pose: (t, u, b) => { const k = q(t), wob = k > 0 ? Math.sin(t * 30) * 0.08 * (1 - k * 0.5) : 0;
      return Object.assign(b, { x: 300 - k * 30, y: 1700, s: 0.92, rot: wob, look: t > EV.qk_army && t < EV.qk_hit ? [0.8, -0.1] : [0.2, -0.5], hand: k > 0 ? [-180, -360] : [160, -300], handF: k > 0 ? [190, -420] : undefined, point: t > EV.qk_army + 0.2 && t < EV.qk_hit, sweat: k > 0.2, tailUp: k > 0 }); },
    cam: () => [[S0.quake, 560, 1000, 0.02], [EV.qk_hit - 0.05, 540, 980, 0.06], [EV.qk_hit + 0.4, 540, 940, -0.02], [S1.quake, 540, 930, -0.04]]
  };
  TRANS_IN.quake = { a: 0.08, b: 0.3, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); const r = rng(5440), pts = []; for (let y = -20; y <= 1940; y += 60) pts.push([540 + (r() - 0.5) * 120, y]);   // карта трескается пополам и разъезжается
      for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(sd < 0 ? -10 : 1090, -20); pts.forEach(([x, y]) => ctx.lineTo(x + sd * e * 700, y)); ctx.lineTo(sd < 0 ? -10 : 1090, 1940); ctx.closePath(); ctx.clip(); ctx.translate(sd * e * 700, e * e * 300); ctx.rotate(sd * e * 0.12); ctx.drawImage(A, 0, 0); ctx.restore(); } }); } };
})();
