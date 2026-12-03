/* 040 — сцена `oil` (s5): «А нефть нашли только в шестьдесят шестом — и то на дне моря.»
   1966, шельф в заливе, ночь: буровая платформа на сваях с факелом, вертолётная площадка, рабочие в касках, судно снабжения;
   разрез под водой: бурильная колонна идёт сквозь дно к чёрному карману нефти. Главный свет — оранжевый факел платформы + холодная луна.
   На «только» — календарь «1966»; на «дне» бур уходит вниз, на «моря» — нефть бьёт вверх по трубе, плашка «ФАТЕХ · ШЕЛЬФ». */
(() => {
  const L = DBC.ink, WS = 1150, SEA = 1620;
  EV.oi_only = wtk('s5', 'только'); EV.oi_bottom = wtk('s5', 'дне'); EV.oi_sea = wtk('s5', 'моря.');
  KEYW.push('шестьдесят шестом', 'моря.');
  const drill = t => sm(clamp((t - EV.oi_bottom + 0.2) / 0.9)), gush = t => clamp((t - EV.oi_sea) / 0.8);
  function sky(t) { vgrad(-900, WS, ['#0a1030', '#1a2450', '#3a3a6a'], 1); ell(200, 360, 44, 44, { wash: '#f0f4ff', washA: 1, line: false }); glow(200, 360, 110, 'rgba(220,230,255,1)', 0.25); const r = rng(40400); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(255,255,240,0.6)'; ctx.fillRect(r() * 1600 - 260, r() * 800 - 200, 3, 3); } }
  function rig(t) {                                                  // платформа, факел, вертолёт, судно
    push(640, WS, 1); for (const d of [-220, -80, 80, 220]) pencil([[d, 40], [d * 0.9, -260]], { w: 14, col: '#5a5a5a', pass2: false }); for (let q = 0; q < 3; q++) pencil([[-220, -60 - q * 70], [220, -60 - q * 70]], { w: 5, col: '#4a4a4a', pass2: false });
    rect(-300, -320, 600, 60, { wash: '#7a7a7a', washA: 1, w: 2, col: L }); rect(-260, -440, 200, 120, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-240 + q * 60, -420, 40, 30, { wash: '#ffd890', washA: 1, w: 1, col: L });
    pencil([[60, -320], [120, -760]], { w: 8, col: '#e8b030', pass2: false }); pencil([[180, -320], [120, -760]], { w: 8, col: '#e8b030', pass2: false }); for (let q = 0; q < 6; q++) pencil([[66 + q * 9, -380 - q * 66], [174 - q * 9, -380 - q * 66]], { w: 3, col: '#e8b030', pass2: false });
    pencil([[280, -320], [460, -480]], { w: 8, col: '#6a6a6a', pass2: false }); for (let q = 0; q < 5; q++) { const fl = Math.sin(t * 12 + q) * 16; poly([[440 + q * 10, -480], [460 + q * 12, -580 - fl - q * 10], [480 + q * 10, -480]], { wash: q % 2 ? '#ff8a2a' : '#ffd24a', washA: 1, line: false }); } glow(470, -520, 160, 'rgba(255,150,60,1)', 0.35);
    ell(-180, -330, 90, 16, { wash: '#4a4a4a', washA: 1, w: 1.4, col: L }); txt('H', -180, -326, 22, { col: '#f4f0e8', font: 'Osw' });
    for (let q = 0; q < 4; q++) human(-120 + q * 90, -320, 0.46, t, { body: '#e8781a', hat: 'helmet', hatCol: '#f4f0e8', legs: '#2a2a3a', armR: q % 2 ? 'up' : 'hold', seed: 40410 + q, face: 'calm' }); pop();
    const hx = ((t * 80) % 2200) - 600; push(hx, 520, 0.6); ell(0, 0, 80, 34, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); pencil([[60, 0], [200, -10]], { w: 6, col: '#a8a8a8', pass2: false }); pencil([[-100, -40], [100, -40 + Math.sin(t * 40) * 4]], { w: 4, col: '#4a4a4a', pass2: false }); pop();
    push(-260, WS + 20, 0.6); blob([[-200, -20], [200, -20], [170, 20], [-170, 20]], { wash: '#c8282a', washA: 1, w: 2, col: L }); rect(-60, -110, 140, 90, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); pop();
  }
  function under(t) {                                                // вода, дно, бур, нефтяной карман, рыбы
    waterD(WS + 40, t, { col: '#1a4a6a', d: '#0a2a4a', l: '#4a7aa8' }); lightPool(1110, WS + 40, 300, 30, 'rgba(255,150,60,1)', 0.35);
    blob([[-900, SEA], [-200, SEA - 20], [600, SEA + 10], [1400, SEA - 10], [2000, SEA], [2000, 2600], [-900, 2600]], { wash: '#6a5a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-900, SEA + 120 + q * 120], [2000, SEA + 100 + q * 120]], { w: 3, col: '#4a3a24', pass2: false });
    blob([[300, SEA + 420], [500, SEA + 360], [900, SEA + 370], [1100, SEA + 430], [900, SEA + 500], [400, SEA + 500]], { wash: '#141010', washA: 1, w: 2, col: '#4a3a2a' }); txt('НЕФТЬ', 700, SEA + 440, 34, { col: '#e8c890', font: 'Osw' });
    const d = drill(t); pencil([[760, WS + 40], [760, lerp(WS + 40, SEA + 400, d)]], { w: 10, col: '#8a8a8a', pass2: false });
    if (gush(t) > 0) { const g = gush(t); pencil([[760, SEA + 400], [760, lerp(SEA + 400, WS - 120, g)]], { w: 16, col: '#141010', pass2: false }); for (let q = 0; q < 6; q++) ell(760 + Math.sin(t * 8 + q) * 20, lerp(SEA + 400, WS, (g + q / 6) % 1), 12, 12, { wash: '#2a2420', washA: 0.9, line: false }); }
    for (let q = 0; q < 5; q++) { const x = -200 + q * 260 + Math.sin(t + q) * 30, y = WS + 200 + (q % 3) * 90; push(x, y, 0.7, 0, q % 2 ? -1 : 1); blob([[-40, 0], [-10, -16], [30, -8], [40, 0], [30, 10], [-10, 14]], { wash: '#8aa8c0', washA: 1, w: 1.2, col: L }); pop(); }
  }
  function hud(t) {
    if (t > EV.oi_only - 0.1 && t < EV.oi_sea) { const k = popK(t, EV.oi_only - 0.1, 0.3); push(720, 1060, 0.85 * k, 0.04); rect(-120, -110, 240, 220, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); rect(-120, -110, 240, 50, { wash: DBC.red, washA: 1, w: 2, col: L }); txt('ГОД', 0, -84, 30, { col: '#ffffff', font: 'Osw' }); txt('1966', 0, 20, 80, { col: L, font: 'Osw' }); pop(); }
    if (t > EV.oi_sea - 0.1) { const k = popK(t, EV.oi_sea - 0.1, 0.3); push(720, 1060, 0.85 * k, -0.03); rect(-210, -50, 420, 100, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold }); txt('ФАТЕХ · ШЕЛЬФ', 0, 6, 46, { col: DBC.gold, font: 'Osw' }); pop(); } }
  function extras(t) {                                              // буровики на палубе, трубы, катушка шланга, бочки, чайки, судно снабжения ближе
    push(-80, 1500, 1); for (let q = 0; q < 5; q++) pencil([[-120, -q * 22], [140, -q * 22 - 6]], { w: 16, col: '#6a6a6a', pass2: false }); pop();
    for (let q = 0; q < 3; q++) { push(1100 + q * 70, 1520, 1); ell(0, -50, 34, 46, { wash: ['#2a2a2e', '#c8282a', '#2a2a2e'][q], washA: 1, w: 1.6, col: L }); pencil([[-32, -80], [32, -80]], { w: 3, col: '#6a6a6a', pass2: false }); pop(); }
    for (let q = 0; q < 3; q++) human(820 + q * 110, 1530, 0.7, t, { body: '#e8781a', hat: 'helmet', hatCol: '#f4f0e8', legs: '#2a2a3a', armR: q === 1 ? 'up' : 'hold', prop: q === 2 ? 'stick' : undefined, seed: 40430 + q, face: 'calm', flip: -1 });
    push(-320, 1520, 1); pencil(ellPts(0, -50, 60, 60, 0, 0, 30), { w: 10, col: '#3a3a3a', pass2: false, gap: false }); pencil(ellPts(0, -50, 36, 36, 0, 0, 30), { w: 10, col: '#e8b030', pass2: false, gap: false }); pop();
  }
  function extras2(t) {                                             // дальние платформы с огнями, танкер на горизонте
    for (let q = 0; q < 3; q++) { push(-300 + q * 700 + (q > 1 ? 400 : 0), 1140, 0.3); for (const d of [-100, 100]) pencil([[d, 0], [d, -200]], { w: 12, col: '#4a4a4a', pass2: false }); rect(-140, -240, 280, 40, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); glow(100, -300, 60, 'rgba(255,150,60,1)', 0.35); ell(100, -300, 16, 24, { wash: '#ffb040', washA: 1, line: false }); pop(); }
    push(1300, 1140, 0.4); blob([[-300, -30], [300, -30], [340, -90], [-280, -90]], { wash: '#2a2a3a', washA: 1, w: 2, col: L }); rect(160, -170, 100, 80, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); pop();
  }
  WORLD.oil = (t, u, cat) => { lay(40, () => sky(t)); lay(5, () => rig(t)); lay(2.4, () => under(t)); lay(1.6, () => extras(t)); lay(10, () => extras2(t)); lay(1, () => cat()); lay(0.62, () => { push(-260, 1500, 1); pencil([[0, 900], [0, -900]], { w: 40, col: '#2a2a2e', pass2: false }); for (let q = 0; q < 6; q++) pencil([[0, -700 + q * 260], [160, -580 + q * 260]], { w: 10, col: '#2a2a2e', pass2: false }); pop(); motes(20, [-100, WS + 60, 1200, SEA], '#a8c8e0', t, 40420, { sp: -20, vx: 0, sz: 5, a: 0.4, wob: 8 }); }); moodDark(540, 1000, 700, 1600, '#02040a', 0.2); };
  DIR.oil = {
    outfit: 'stroyCH', light: { side: 1, rim: '#ff9a4a' }, grade: ['#0a1a2a', 0.08], hud,
    act: () => [[S0.oil, 'smug'], [EV.oi_only, 'sideeye'], [EV.oi_bottom, 'suspicious'], [EV.oi_sea, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: 1560, s: 0.95, prop: 'lantern', glow: 0.4, hand: [190, -300], look: t > EV.oi_bottom ? [0.7, 0.7] : [0.7, -0.5], point: t > EV.oi_sea, rot: Math.sin(t * 1.3) * 0.04 }),
    cam: () => [[S0.oil, 560, 1000, -0.06], [EV.oi_only, 580, 1020, -0.04], [EV.oi_bottom, 620, 1420, 0.06, 'x'], [EV.oi_sea, 640, 1300, 0.02], [S1.oil, 640, 1260, 0.0]]
  };
  TRANS_IN.oil = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A); inPath((() => { const p = new Path2D(); for (let i = 0; i <= 30; i++) { const a = i / 30 * 6.283, rr = e * 1400 * (0.8 + Math.sin(i * 3) * 0.2); i ? p.lineTo(540 + Math.cos(a) * rr, 960 + Math.sin(a) * rr) : p.moveTo(540 + rr, 960); } p.closePath(); return p; })(), () => drawBuf(B));
    scr(() => { pencil(ellPts(540, 960, e * 1400, e * 1400, 0, 0, 40), { w: 40, col: '#141010', a: Math.sin(e * Math.PI), pass2: false, gap: false }); }); } };
})();
