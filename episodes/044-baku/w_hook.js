/* 044 — сцена `hook`. 0–1,25 с: глобус — старт над Стокгольмом, золотая дуга «Баку → Стокгольм · Нобель», наезд на Апшерон.
   1,25 с: ночной Приморский бульвар — на холме Пламенные башни с бегущим светодиодным огнём, ниже Ичеришехер с Девичьей башней,
   чайхана, продавец ковров, гуляющие. Перед Томом висит огромная Нобелевская медаль. На «динамите» — связка динамита с горящим
   фитилём, на «нашёл» она перечёркнута. На «восьмая» из медали выскакивает огненный ломтик 1/8, табло «≈ 12 %». На «Баку» ломтик
   улетает к башням — фасады вспыхивают огнём. Планы бульвара — window.BQ (кнопка). */
(() => {
  const G1 = 1.25, L = BKC.ink, GR = 1560;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_nob = Math.max(G1 + 0.2, wtk('h1', 'Нобелевка'));
  EV.hk_dyn = Math.max(G1 + 0.4, wtk('h1', 'динамите!')); EV.hk_found = wtk('h1', 'нашёл:'); EV.hk_8 = wtk('h1', 'восьмая');
  EV.hk_krona = wtk('h1', 'крона'); EV.hk_baku = wtk('h1', 'Баку.'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('динамите!', 'восьмая', 'Баку.');
  SHAKES.push([EV.hk_baku + 0.35, 0.25, 6]);
  const fly = t => sm(clamp((t - EV.hk_baku) / 0.45)), ledK = t => 0.35 + 0.65 * sm(clamp((t - EV.hk_baku - 0.35) / 0.3));

  function sky(t) { vgrad(-300, 1500, ['#0a0818', '#26183a', '#5a2a3a'], 1);
    const r = rng(44300); for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,245,220,${0.3 + r() * 0.6})`; ctx.fillRect(-200 + r() * 1500, -300 + r() * 900, 3, 3); }
    ell(880, 60, 46, 46, { wash: '#f4ead0', washA: 1, line: false }); glow(880, 60, 120, 'rgba(255,240,200,1)', 0.15);
    for (let q = 0; q < 5; q++) { const x = ((q * 330 + t * 8) % 1700) - 300; blob([[x, 300 + q * 40], [x + 120, 270 + q * 40], [x + 260, 290 + q * 40], [x + 300, 320 + q * 40], [x + 40, 330 + q * 40]], { wash: '#3a2440', washA: 0.7, line: false }); } }
  function far(t) {                                                          // холм с Пламенными башнями, телебашня, огни нагорной части
    blob([[-400, 1300], [-100, 1090], [300, 1010], [700, 980], [1100, 1000], [1500, 1120], [1600, 1400], [-400, 1400]], { wash: '#2a1a28', washA: 1, w: 2, col: L });
    const r = rng(44310); for (let i = 0; i < 140; i++) { const x = -300 + r() * 1800, y = 1030 + r() * 300; if (y < 1000 + Math.abs(x - 700) * 0.12) continue; ctx.fillStyle = r() > 0.3 ? 'rgba(255,210,140,0.85)' : 'rgba(180,220,255,0.7)'; ctx.fillRect(x, y, 5, 5); }
    pencil([[-160, 1100], [-160, 620]], { w: 14, col: '#3a2a3a', pass2: false }); poly([[-190, 760], [-130, 760], [-150, 700], [-170, 700]], { wash: '#4a3a4a', washA: 1, w: 2, col: L }); ell(-160, 620, 6, 6, { wash: '#ff4a3a', washA: 1, line: false });
    flameTowers(740, 1010, 0.62, t, { led: ledK(t), night: 1 }); glow(740, 760, 360, 'rgba(255,140,50,1)', 0.14 * ledK(t)); }
  function city(t) {                                                         // крепостная стена Ичеришехер, Девичья башня, дома с деревянными балконами, минарет
    maidenTower(150, 1440, 0.62, t);
    for (let x = 280; x < 1400; x += 64) rect(x, 1260, 40, 30, { wash: BKC.stoneD, washA: 1, w: 1.6, col: L });
    const wl = rect(240, 1290, 1200, 170, { wash: '#8a6a40', washA: 1, w: 2.4, col: L }); shadeG(wl.path, 240, 1290, 240, 1460, '#1a0a04', 0.5); hatch(wl.path, wl.bb, { gap: 14, ang: 0, col: '#3a2410', a: 0.25, w: 1.2 });
    [[360, 1150, 170, 140, '#a8845a'], [560, 1120, 150, 170, '#9a7650'], [740, 1170, 190, 120, '#b08c60'], [960, 1130, 160, 160, '#a07a52'], [1160, 1160, 200, 130, '#94704a']].forEach(([x, y, w, h, c], i) => {
      const b = rect(x - w / 2, y, w, h, { wash: lerpC(c, '#1a1020', 0.45), washA: 1, w: 2, col: L }); rect(x - w / 2 - 6, y - 8, w + 12, 12, { wash: '#3a2a20', washA: 1, w: 1.4, col: L });
      rect(x - w * 0.36, y + 34, w * 0.72, 46, { wash: '#4a2e18', washA: 1, w: 1.8, col: L }); for (let q = 0; q < 4; q++) { const wx = x - w * 0.3 + q * w * 0.2; rect(wx, y + 42, w * 0.12, 30, { wash: (i + q) % 3 ? '#ffcf7a' : '#5a3a28', washA: 1, w: 1.2, col: L }); }
      for (let q = 0; q < 6; q++) pencil([[x - w * 0.36 + q * w * 0.144, y + 80], [x - w * 0.36 + q * w * 0.144, y + 96]], { w: 2, col: L, a: 0.6, pass2: false }); });
    pencil([[860, 1120], [860, 920]], { w: 26, col: '#7a5a3a', pass2: false }); ell(860, 910, 20, 14, { wash: '#7a5a3a', washA: 1, w: 1.6, col: L }); poly([[848, 900], [872, 900], [860, 850]], { wash: '#5a4028', washA: 1, w: 1.4, col: L }); rect(846, 980, 28, 12, { wash: '#5a4028', washA: 1, w: 1.2, col: L });
    lightPool(700, 1290, 600, 70, '#ffb060', 0.12); }
  function blvd(t) {                                                         // бульвар: деревья, фонари, чайхана с самоваром, продавец ковров, гуляющие
    const g = rect(-400, 1480, 1900, 520, { wash: '#4a3a34', washA: 1, line: false }); shadeG(g.path, 0, 1480, 0, 2000, '#120a08', 0.55); hatch(g.path, g.bb, { gap: 26, ang: 0.5, col: '#1a120e', a: 0.22, w: 1.4 }); hatch(g.path, g.bb, { gap: 26, ang: -0.5, col: '#1a120e', a: 0.18, w: 1.4 });
    for (const x of [-60, 330, 1040, 1380]) { pencil([[x, 1500], [x, 1300]], { w: 18, col: '#3a2a1a', pass2: false }); blob([[x - 130, 1330], [x - 100, 1200], [x, 1150], [x + 110, 1190], [x + 140, 1320], [x, 1360]], { wash: '#1e3a2a', washA: 1, w: 2, col: L }); blob([[x - 60, 1240], [x, 1190], [x + 70, 1230], [x, 1270]], { wash: '#2e5a3a', washA: 0.8, line: false }); }
    for (const x of [140, 560, 880, 1240]) { pencil([[x, 1500], [x, 1270]], { w: 8, col: '#1a1410', pass2: false }); ell(x, 1260, 16, 22, { wash: '#ffe2a0', washA: 1, w: 1.6, col: L }); glow(x, 1260, 70, 'rgba(255,220,150,1)', 0.28); lightPool(x, 1500, 130, 22, '#ffd08a', 0.22); }
    // чайхана: навес, самовар, стаканы-армуды, нарды
    rect(150, 1360, 260, 18, { wash: BKC.red, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) poly([[150 + q * 44, 1378], [172 + q * 44, 1400], [194 + q * 44, 1378]], { wash: BKC.gold, washA: 1, w: 1, col: L });
    rect(180, 1440, 200, 60, { wash: '#5a3a24', washA: 1, w: 1.8, col: L }); blob([[250, 1440], [236, 1400], [250, 1380], [270, 1380], [284, 1400], [270, 1440]], { wash: '#c8a04a', washA: 1, w: 1.6, col: L }); ell(260, 1374, 8, 6, { wash: '#8a6a2a', washA: 1, w: 1.2, col: L });
    for (const x of [310, 340]) { poly([[x - 6, 1440], [x - 8, 1420], [x - 4, 1428], [x + 4, 1428], [x + 8, 1420], [x + 6, 1440]], { wash: '#c84a2a', washA: 0.9, w: 1, col: L }); }
    rect(200, 1432, 60, 8, { wash: '#e8d4a0', washA: 1, w: 1, col: L });
    human(220, 1500, 0.5, t, { body: '#3a4a6a', hair: '#1a1410', legs: '#2a2a30', armR: 'hold', seed: 44301, face: 'calm' }); human(400, 1500, 0.5, t, { body: '#6a3a2a', hair: '#3a2a1a', legs: '#2a2a30', armR: 'hold', seed: 44302, face: 'happy', flip: -1, hat: 'cap', hatCol: '#2a2a2a' });
    // продавец ковров: развешанные ковры
    for (let q = 0; q < 3; q++) carpetBK(980 + q * 110, 1380, 90, 160, t, { field: [BKC.red, BKC.blue, '#7a2a4a'][q], border: [BKC.seaD, '#c8a04a', BKC.seaD][q] });
    human(1180, 1500, 0.5, t, { body: '#4a6a3a', hair: '#2a1a10', beard: 1, legs: '#3a3028', armR: 'point', seed: 44303, face: 'happy', flip: -1 });
    // гуляющие
    [[660, '#a83a5a', 'happy', 1], [720, '#2a5a8a', 'calm', -1], [900, '#e0c070', 'happy', 1], [1300, '#5a3a6a', 'calm', -1]].forEach(([x, c, f, fl], i) =>
      human(x, 1520 + (i % 2) * 10, 0.54, t, { body: c, hair: ['#1a1410', '#3a2410', '#1a1410', '#5a3a1a'][i], legs: '#2a2a34', armR: i === 2 ? 'hold' : 'swing', prop: i === 2 ? 'phone' : undefined, seed: 44310 + i, face: f, flip: fl, hat: i === 3 ? 'scarf' : undefined }));
    pencil([[-400, 1560], [1500, 1560]], { w: 6, col: '#2a1e18', pass2: false }); for (let x = -380; x < 1500; x += 70) { rect(x, 1560, 14, 60, { wash: '#8a7a6a', washA: 1, w: 1.2, col: L }); }
    rect(-400, 1552, 1900, 14, { wash: '#a89a88', washA: 1, w: 1.4, col: L }); }
  function ground(t) { const g = rect(-400, 1620, 1900, 600, { wash: '#5a4a40', washA: 1, line: false }); shadeG(g.path, 0, 1620, 0, 2200, '#0e0806', 0.6);
    for (let q = 0; q < 9; q++) for (let k = 0; k < 4; k++) rect(-300 + q * 200 + (k % 2) * 100, 1640 + k * 90, 190, 84, { wash: (q + k) % 2 ? '#6a5a4e' : '#5e4e44', washA: 0.9, w: 1.4, col: '#2a1e18', a: 0.6 });
    lightPool(560, 1900, 420, 70, '#ff9a4a', 0.18); for (const [x, y] of [[760, 1760], [180, 1820]]) ell(x, y, 90, 14, { wash: '#ffb060', washA: 0.2, line: false });
    rect(860, 1780, 90, 60, { wash: '#7a4a2a', washA: 1, w: 1.6, col: L }); txt('ÇAY', 905, 1810, 22, { col: BKC.paper, font: 'Osw' }); ell(120, 1880, 40, 12, { wash: '#2a1a10', washA: 0.4, line: false }); }
  function front(t) { pencil([[-260, 2000], [-200, 1500], [-120, 1300]], { w: 26, col: '#1a120a', pass2: false }); for (let q = 0; q < 7; q++) { const y = 1350 + q * 80; blob([[-200, y], [-90, y - 40], [-40, y + 10], [-120, y + 40]], { wash: '#1a2a18', washA: 1, w: 1.4, col: L }); if (q % 2) ell(-60, y + 20, 14, 14, { wash: '#a8282a', washA: 1, w: 1.2, col: L }); }
    rect(1160, 1600, 300, 420, { wash: '#2a221e', washA: 1, w: 2, col: L }); rect(1140, 1580, 340, 30, { wash: '#4a3e36', washA: 1, w: 2, col: L }); }
  window.BQ = { sky, far, city, blvd, ground, front };

  function medal(t) { if (t < EV.hk_nob) return; const k = popK(t, EV.hk_nob, 0.35), fy = Math.sin(t * 2) * 10, sl = popK(t, EV.hk_8, 0.3);
    push(800, 1190 + fy, k, 0); glow(0, 0, 220, 'rgba(255,200,90,1)', 0.2); nobelMedal(0, 0, 150, t, { slice: t > EV.hk_baku ? 0 : sl }); pop();
    if (t > EV.hk_baku) { const f = fly(t), x = lerp(820, 740, f), y = lerp(1120, 700, f), s = lerp(1, 0.25, f); if (f < 1) { push(x, y, s, f * 4); gasFlame(0, 40, 0.9, t, 44330); ell(0, 0, 50, 40, { wash: BKC.fire, washA: 1, w: 2, col: L }); pop(); } }
    if (t > EV.hk_dyn && t < S1.hook) { const kd = popK(t, EV.hk_dyn, 0.3); push(600, 1330, kd * 0.75, -0.2); dynamite(0, 0, 1, t, { lit: t < EV.hk_found, cross: clamp((t - EV.hk_found) / 0.25) }); pop(); } }
  function hud(t) {
    if (t > EV.hk_8 && t < EV.hk_baku + 0.3) { const k = popK(t, EV.hk_8, 0.3); push(760, 1390, k * 0.9, 0.04); rect(-200, -66, 400, 132, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: BKC.fire });
      txt('КАЖДАЯ 8-Я КРОНА', 0, -20, 34, { col: BKC.paper, font: 'Osw' }); txt('≈ 12 % ФОНДА', 0, 30, 36, { col: BKC.fireL, font: 'Osw' }); pop(); }
    if (t > EV.hk_baku + 0.3 && t < S1.hook) { const k = popK(t, EV.hk_baku + 0.3, 0.25); push(620, 900, k * 0.9, -0.05); rect(-190, -50, 380, 100, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 7, col: BKC.fire }); txt('НЕФТЬ БАКУ', 0, 6, 60, { col: BKC.fireL, font: 'Osw' }); pop(); } }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, BK_GLOBE))); return; }
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(8, () => city(t)); lay(3.2, () => blvd(t)); lay(1.6, () => ground(t)); lay(1.4, () => medal(t));
    lay(1, () => { cat(); castShadow(320, 1700, 120, 240, 2.6, 0.3, '#0a0604'); }); lay(0.6, () => front(t));
    lay(2.4, () => motes(26, [100, 600, 1000, 1500], '#ffcf8a', t, 44340, { sp: 14, vx: 4, sz: 3, a: 0.5, wob: 12 }));
    if (t > EV.hk_baku + 0.3 && t < EV.hk_baku + 0.6) scr(() => screenFill('#ff9a3a', 0.25 * (1 - (t - EV.hk_baku - 0.3) / 0.3), 'lighter'));
    scr(() => moodDark(560, 1200, 520, 1300, '#06040a', 0.45)); depthFog('#2a1a2a', 0.05); GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieBAKU', light: { side: 1, rim: '#ffa050' }, grade: ['#2a1428', 0.06], hud,
    act: () => [[0, 'awe'], [EV.hk_land, 'smug'], [EV.hk_dyn, 'sideeye'], [EV.hk_found, 'grin'], [EV.hk_8, 'awe'], [EV.hk_baku, 'shock'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.5);
      return Object.assign(b, { x: lerp(-40, 320, sm(w1)), y: 1700, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.hk_baku ? [0.4, -0.8] : [0.7, -0.3],
        point: t > EV.hk_8 - 0.1 && t < EV.hk_baku + 0.5, hand: t > EV.hk_found && t < EV.hk_8 - 0.1 ? [140, -470] : t > EV.hk_go ? [170, -420] : [150, -300],
        squash: Math.abs(t - EV.hk_baku - 0.35) < 0.12 ? 0.05 : 0, tailUp: t > EV.hk_go, watchInHand: t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 560, 940, -0.12], [EV.hk_dyn - 0.1, 600, 960, -0.04], [EV.hk_8, 680, 1000, 0.08],
      [EV.hk_baku + 0.1, 700, 880, -0.06], [EV.hk_go, 580, 940, -0.02], [S1.hook, 560, 930, 0.06]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.6, 540, 980, 1, null, 0, 0, -e * 1.2); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
