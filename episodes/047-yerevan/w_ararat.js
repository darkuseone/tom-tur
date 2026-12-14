/* 047 — 1921, Карсский договор. Утро, солнце слева (главный свет): Арарат во весь кадр, Араратская долина, река Аракс.
   «границу провели» — гигантский карандаш проводит красный пунктир по Араксу слева направо, у пунктира встают полосатые
   пограничные столбы; «Арарат отошёл» — гора буквально «отъезжает» на шаг назад и чуть мельчает (сухая шутка),
   на «Турции.» по склону — штамп-печать «ТУРЦИЯ». На нашем берегу — крестьяне с мотыгами, арба, пастух с овцами,
   пограничники; Том-комиссар (кожанка) держит свёрнутый договор и смотрит на гору. Каменный «ЧЕК № 4: АРАРАТ → ТУРЦИЯ». */
(() => {
  const L = YC.ink, SUN = [140, 640];
  EV.ar_line = WT('s7', 'границу'); EV.ar_move = WT('s7', 'Арарат'); EV.ar_tur = WT('s7', 'Турции');
  const dr = t => clamp((t - EV.ar_line) / 1.3), mv = t => sm(clamp((t - EV.ar_move - 0.1) / 0.9));
  const RIV = x => 1270 + Math.sin(x * 0.006) * 26 + Math.sin(x * 0.017) * 10;

  function sky(t) { vgrad(-300, 1150, ['#5a7ab8', '#9ab0d0', '#e8c8b0', '#f8e0c0'], 1); glow(SUN[0], SUN[1], 300, '#fff0c0', 0.55); ell(SUN[0], SUN[1], 54, 54, { wash: '#fff8dc', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const r = rng(5500 + i), x = ((r() * 1200 + t * 10) % 1500) - 200, y = 320 + i * 90; blob([[x, y], [x + 200, y - 26], [x + 420, y], [x + 330, y + 30], [x + 50, y + 30]], { wash: '#fbf2ea', washA: 0.6, line: false }); } }
  function mountain(t) { const m = mv(t); ararat(640 + m * 50, 1150 - m * 30, 1.15 - m * 0.1, t, { side: 1, glowSnow: 0.35, glowCol: '#ffd8b0', cloud: 0.55 });
    if (t > EV.ar_tur) { const k = popK(t, EV.ar_tur, 0.25); push(760, 820, 1.2 * k, -0.12); rect(-190, -58, 380, 116, { wash: 'none', washA: 0, w: 8, col: '#b8281e' }); txt('ТУРЦИЯ', 0, 4, 84, { col: '#b8281e', font: 'Osw', a: 0.85 }); pop(); } }
  function farSide(t) {                                                       // тот берег: деревушка, тополя, крошечные фигуры
    blob([[-300, 1150], [1400, 1140], [1400, 1270], [-300, 1280]], { wash: '#b8a878', washA: 1, w: 1.4, col: L, a: 0.4 });
    for (let i = 0; i < 10; i++) { const x = -40 + i * 125; pencil([[x, 1200], [x, 1140]], { w: 3, col: '#3a2a14', pass2: false }); ell(x, 1130, 11, 34, { wash: '#6a8a3a', washA: 1, w: 1, col: YC.greenD }); }
    for (let i = 0; i < 5; i++) { push(150 + i * 200, 1200, 0.42); rect(-50, -50, 100, 50, { wash: '#d8b090', washA: 1, w: 1.4, col: L }); rect(-54, -56, 108, 8, { wash: '#8a6a4a', washA: 1, line: false }); pop(); }
    for (let i = 0; i < 2; i++) human(330 + i * 420, 1220, 0.16, t, { body: '#6a5a4a', skin: '#d8a070', hat: 'fez', legs: '#3a2a1a', armR: 'hold', prop: 'stick', seed: 5510 + i, face: 'calm' });
    for (let i = 0; i < 3; i++) human(560 + i * 56, 1222, 0.15, t, { body: ['#a83a2a', '#e8d8b0', '#3a5a8a'][i], skin: '#d8a070', hat: ['scarf', 'fur', 'cap'][i], legs: '#3a2a1a', armR: t > EV.ar_move && (FRAME >> 3 + i) % 2 ? 'wave' : 'up', seed: 5515 + i, face: 'calm' }); }   // родня на том берегу машет через Аракс
  function river(t) { const pts = []; for (let x = -200; x <= 1300; x += 40) pts.push([x, RIV(x)]);
    shape(pts.concat(pts.slice().reverse().map(([x, y]) => [x, y + 34])), { wash: '#6a9ac0', washA: 1, w: 2, col: L }); for (let i = 0; i < 12; i++) { const x = ((i * 120 + t * 40) % 1400) - 100; pencil([[x, RIV(x) + 14], [x + 40, RIV(x + 40) + 14]], { w: 2, col: '#e8f4ff', a: 0.7, pass2: false }); }
    const d = dr(t); if (d > 0) { const xe = -100 + d * 1300, P = []; for (let x = -100; x <= xe; x += 20) P.push([x, RIV(x) - 10]);
      ctx.save(); ctx.setLineDash([26, 18]); pencil(P, { w: 9, col: '#c8201a', pass2: false, gap: false }); ctx.restore();
      for (let i = 0; i < 6; i++) { const x = 40 + i * 210; if (x > xe) break; const k = popK(t, EV.ar_line + (x + 100) / 1300 * 1.3, 0.3); push(x, RIV(x) - 6, 0.9 * k);
        for (let s = 0; s < 5; s++) rect(-7, -130 + s * 26, 14, 26, { wash: s % 2 ? '#c8201a' : '#2a6a3a', washA: 1, w: 1.2, col: L }); pop(); }
      push(xe, RIV(xe) - 10, 1, -0.6); rect(-14, -360, 28, 300, { wash: '#e8b030', washA: 1, w: 2.4, col: L }); poly([[-14, -60], [14, -60], [0, 0]], { wash: '#f2d8b0', washA: 1, w: 2, col: L }); poly([[-5, -18], [5, -18], [0, 0]], { wash: '#2a2a2a', washA: 1, line: false }); rect(-14, -390, 28, 30, { wash: '#e88a9a', washA: 1, w: 2, col: L }); pop(); } }
  function field(t) {                                                         // наш берег: поле, крестьяне, арба, пастух с овцами, пограничники
    blob([[-300, 1300], [1400, 1300], [1400, 1560], [-300, 1580]], { wash: '#a8a050', washA: 1, w: 2, col: L });
    for (let i = 0; i < 10; i++) pencil([[-200, 1320 + i * 24], [1300, 1316 + i * 24]], { w: 2, col: '#7a7a30', a: 0.5, pass2: false });
    for (let i = 0; i < 3; i++) human(420 + i * 150, 1460, 0.4, t, { body: ['#e8d8b0', '#6a3a2a', '#3a5a8a'][i], skin: '#d8a070', hat: ['fur', 'scarf', 'cap'][i], legs: '#3a2a1a', armR: 'hold', prop: 'axe', seed: 5520 + i, face: t > EV.ar_move ? 'shock' : 'calm', flip: i === 1 ? -1 : 1 });
    for (let i = 0; i < 7; i++) { const r = rng(5530 + i), x = 860 + r() * 220 + Math.sin(t + i) * 6, y = 1420 + r() * 80; ell(x, y, 30, 20, { wash: '#f2ece0', washA: 1, w: 1.6, col: L }); ell(x + 26, y - 8, 10, 9, { wash: '#3a3030', washA: 1, w: 1, col: L }); }
    human(1000, 1470, 0.42, t, { body: '#8a6a3a', skin: '#d8a070', hat: 'fur', legs: '#3a2a1a', armR: 'hold', prop: 'stick', seed: 5540, face: 'calm', flip: -1 });
    for (let i = 0; i < 2; i++) human(140 + i * 90, 1430, 0.42, t, { body: '#5a6a4a', skin: '#d8a070', hat: 'helmet', legs: '#2a2a2a', armR: 'hold', prop: 'spear', seed: 5545 + i, face: 'calm' }); }
  function ground(t) { rect(-300, 1580, 1680, 600, { wash: '#9a8a4a', washA: 1, line: false });
    for (let i = 0; i < 30; i++) { const r = rng(5550 + i), x = -100 + r() * 1300, y = 1600 + r() * 300; pencil([[x, y], [x + (r() - 0.5) * 16, y - 20 - r() * 20]], { w: 3, col: i % 2 ? '#6a7a2a' : '#8a8a3a', pass2: false }); }
    push(820, 1700, 0.75); for (const wx of [-90, 90]) { ell(wx, -50, 60, 60, { wash: 'none', washA: 0, w: 7, col: '#4a2a12' }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; pencil([[wx, -50], [wx + Math.cos(a) * 56, -50 + Math.sin(a) * 56]], { w: 3, col: '#4a2a12', pass2: false }); } }
    rect(-140, -170, 280, 60, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); for (let i = 0; i < 4; i++) ell(-100 + i * 66, -186, 26, 18, { wash: '#e8c070', washA: 1, w: 1.4, col: L }); pop();
    lightPool(400, 1720, 640, 160, 'rgba(255,230,170,0.5)', 0.6); }
  function front(t) { for (let i = 0; i < 12; i++) { const r = rng(5560 + i), x = i < 6 ? -40 + r() * 200 : 880 + r() * 240; pencil([[x, 1920], [x + (r() - 0.5) * 40, 1780 - r() * 80]], { w: 5, col: i % 2 ? '#5a6a2a' : '#7a7a2a', pass2: false }); if (i % 3 === 0) ell(x, 1770 - r() * 60, 12, 12, { wash: '#e8402a', washA: 1, w: 1, col: L }); }
    push(1000, 1910, 1); rect(-14, -200, 28, 200, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); rect(-90, -200, 180, 70, { wash: '#f2e8d0', washA: 1, w: 2, col: L }); txt('1921', 0, -165, 40, { col: '#3a2416', font: 'Osw' }); pop(); }

  WORLD.ararat = (t, u, cat) => {
    lay(40, () => sky(t)); lay(20, () => mountain(t)); lay(12, () => farSide(t)); lay(26, () => rays(SUN[0], SUN[1], 0.4, 0.9, 1500, '#fff0c0', 0.1, 6, t));
    lay(6, () => river(t)); lay(3, () => field(t)); lay(1.6, () => ground(t));
    lay(1, () => { castShadow(320, 1700, 120, 320, -0.9, 0.3, '#2a2a10'); cat(); }); lay(0.6, () => front(t));
    lay(2.4, () => motes(26, [0, 800, 1080, 1800], '#fff0c8', t, 5570, { sp: 6, vx: 10, sz: 3, a: 0.45, wob: 20, add: true }));
    scr(() => moodDark(540, 1200, 600, 1300, '#1a1a2a', 0.28)); depthFog('#c8d0e0', 0.04);
  };
  DIR.ararat = {
    outfit: 'komissar', light: { side: -1, rim: '#fff0c0' }, grade: ['#3a4a6a', 0.06],
    hud: t => stoneCheck(t, EV.ar_tur + 0.15, 830, 1180, [['АРАРАТ', '#3a2416', 40], ['→ ТУРЦИЯ', YC.pom, 40]], { head: 'ЧЕК № 4', seed: 5580, s: 0.85, rot: 0.05 }),
    act: () => [[S0.ararat, 'neutral'], [EV.ar_line, 'suspicious'], [EV.ar_move, 'shock'], [EV.ar_tur, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 290, y: 1700, s: 0.92, look: t > EV.ar_move ? [0.6, -0.7] : [0.7, -0.2], prop: 'scroll', propAng: -0.3, hand: t > EV.ar_move ? [140, -280] : [190, -330], point: t > EV.ar_line && t < EV.ar_move }),
    cam: () => [[S0.ararat, 540, 1000, 0.04], [EV.ar_move, 560, 940, -0.02], [S1.ararat, 580, 900, -0.06]]
  };
  TRANS_IN.ararat = { a: 0.14, b: 0.3, fx(k, t, A, B) { const e = k; scr(() => { if (e < 0.5) { ctx.drawImage(A, 0, 0); screenFill('#d8b098', e * 2); } else { ctx.drawImage(B, 0, 0); screenFill('#d8b098', (1 - e) * 2); }
    const r = rng(5590); for (let i = 0; i < 14; i++) ell(r() * 1080, r() * 1920, 200 + r() * 200, 120 + r() * 100, { wash: '#e8c8a8', washA: 0.5 * Math.sin(e * Math.PI), line: false }); }); } };
})();
