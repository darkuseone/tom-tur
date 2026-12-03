/* 041 — сцена `quake` (s4): «Удар второй: девятьсот двадцать третий. Землетрясение в обед — и пожары. Погибло больше ста тысяч.»
   1 сентября 1923, полдень: улица Гинзы — кирпичные и деревянные дома, трамвай, вывески, часы на башне показывают 11:58, люди за обедом на улице
   (жаровни, котелки). Главный свет — полуденное солнце, затем — оранжевое зарево пожаров и пыль. На «Удар второй» — штамп «УДАР 2»;
   на «Землетрясение» кадр трясёт, дома кренятся, трамвай съезжает с рельсов, падают вывески; на «пожары» от жаровен поднимается огонь;
   на «ста тысяч» — табло «≈ 105 000». Без раненых и тел. */
(() => {
  const L = TKC.ink, GR = 1560;
  EV.qk_hit = wtk('s4', 'Удар'); EV.qk_eq = wtk('s4', 'Землетрясение'); EV.qk_fire = wtk('s4', 'пожары.'); EV.qk_dead = wtk('s4', 'ста');
  KEYW.push('обед', 'жертв.');
  SHAKES.push([EV.qk_eq, 1.3, 26]);
  const quake = t => t > EV.qk_eq ? Math.min(1, (t - EV.qk_eq) / 0.3) : 0, fire = t => sm(clamp((t - EV.qk_fire + 0.1) / 0.8));
  function sky(t) { const f = fire(t); vgrad(-900, 1300, [lerpC('#6a9ad8', '#3a1a1a', f), lerpC('#c8d8e8', '#8a3a1a', f), lerpC('#f0e8d8', '#e8702a', f)], 1);
    for (let i = 0; i < 6; i++) { const ph = (t * 0.2 + i / 6) % 1; if (f > 0) ell(-200 + i * 300 + ph * 100, 1000 - ph * 700, 140 + ph * 160, 100 + ph * 100, { wash: '#3a2a24', washA: 0.6 * f * (1 - ph), line: false }); } }
  function street(t) {                                               // дома, часы 11:58, трамвай, вывески
    const q = quake(t), sh = Math.sin(t * 40) * 8 * q * (t < EV.qk_eq + 1.3 ? 1 : 0.1);
    for (let i = 0; i < 7; i++) { const x = -500 + i * 260, h = 360 + (i % 3) * 80, tilt = q * (i % 2 ? 0.06 : -0.05); push(x + sh, 1300, 1, tilt);
      rect(-110, -h, 220, h, { wash: ['#a8482e', '#c8b898', '#8a6a4a', '#b8a888'][i % 4], washA: 1, w: 2, col: L }); for (let r = 0; r < Math.floor(h / 90); r++) for (let c = 0; c < 3; c++) rect(-90 + c * 64, -h + 30 + r * 90, 40, 54, { wash: '#2a3a4a', washA: 1, w: 1, col: L });
      rect(-130, -h - 20, 260, 24, { wash: '#4a4a4a', washA: 1, w: 1.6, col: L }); if (i % 2 === 0) { push(60, -h + 80, 1, q * 0.6); rect(-30, -60, 60, 120, { wash: TKC.cin, washA: 1, w: 1.4, col: L }); pop(); }
      if (fire(t) > i / 7) for (let k = 0; k < 4; k++) { const fl = Math.sin(t * 13 + k + i) * 16; poly([[-90 + k * 50, -h], [-70 + k * 50, -h - 110 - fl], [-50 + k * 50, -h]], { wash: k % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } pop(); }
    push(560 + sh, 900, 1); rect(-50, -200, 100, 400, { wash: '#c8b898', washA: 1, w: 2, col: L }); ell(0, -120, 46, 46, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); pencil([[0, -120], [-4, -158]], { w: 4, col: L, pass2: false }); pencil([[0, -120], [-24, -112]], { w: 3, col: L, pass2: false }); pop();
    const tr = q > 0 ? Math.min(1, (t - EV.qk_eq) / 1.0) : 0; push(lerp(600, 680, tr), 1360, 0.8, tr * 0.12); rect(-220, -170, 440, 150, { wash: '#2a6a4a', washA: 1, w: 2, col: L }); for (let k = 0; k < 6; k++) rect(-200 + k * 70, -150, 50, 50, { wash: '#ffe8b0', washA: 1, w: 1, col: L }); pencil([[0, -170], [40, -280]], { w: 3, col: '#2a2a2a', pass2: false }); for (const d of [-140, 140]) ell(d, -16, 24, 24, { wash: '#1a1a1a', washA: 1, line: false }); pop();
    pencil([[-900, 1380], [2000, 1380]], { w: 5, col: '#4a4a4a', pass2: false }); if (fire(t) > 0) glow(540, 1100, 900, 'rgba(255,110,40,1)', 0.3 * fire(t));
  }
  function walk(t) {                                                 // тротуар: обед на улице, жаровни, котелки, люди убегают
    rect(-900, GR - 40, 2900, 900, { wash: '#8a8278', washA: 1, w: 2, col: L }); const q = quake(t); for (let k = 0; k < 6; k++) if (q > 0) pencil([[-500 + k * 300, GR + 20], [-440 + k * 300 + Math.sin(k) * 40, GR + 200], [-460 + k * 300, GR + 400]], { w: 4, col: '#3a3028', pass2: false });
    for (let k = 0; k < 3; k++) { push(700 + k * 200, GR + 160, 1, q * (k - 1) * 0.3); rect(-40, -50, 80, 50, { wash: '#3a3a3a', washA: 1, w: 1.6, col: L }); for (let f = 0; f < 3; f++) { const fl = Math.sin(t * 13 + f + k) * 8; poly([[-26 + f * 20, -50], [-18 + f * 20, -80 - fl - q * 60], [-10 + f * 20, -50]], { wash: f % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } pop(); }
    for (let k = 0; k < 5; k++) { const x = q > 0 ? lerp(-200 + k * 300, -600, Math.min(1, (t - EV.qk_eq) / 3)) : -200 + k * 300; human(x, GR + 60 + (k % 2) * 40, 0.8, t, { body: ['#3a4a6a', '#e8e0d0', '#8a3a2a', '#2a2a3a', '#6a5a3a'][k], hat: ['brim', 'scarf', 'cap', undefined, 'brim'][k], hatCol: '#2a2a2a', long: k === 1 ? 1 : undefined, legs: '#2a2a2a', armR: q > 0 ? 'up' : 'hold', seed: 41400 + k, walk: q > 0 ? t * 10 : 0, face: q > 0 ? 'shock' : 'smile', flip: q > 0 ? -1 : 1 }); }
    lightPool(540, GR + 80, 1000, 180, fire(t) > 0 ? 'rgba(255,110,40,1)' : 'rgba(255,250,220,1)', 0.28); castShadow(330, GR + 120, 100, 300, 0.1, 0.3);
  }
  function hud(t) {
    if (t > EV.qk_hit - 0.1 && t < EV.qk_eq) { const k = popK(t, EV.qk_hit - 0.1, 0.25); push(700, 1000, 1.1 * k, -0.1); rect(-170, -60, 340, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: TKC.cin }); txt('УДАР 2', 0, 8, 80, { col: TKC.cin, font: 'Osw' }); pop(); }
    if (t > EV.qk_eq && t < EV.qk_dead) { const k = popK(t, EV.qk_eq, 0.25); push(720, 1040, 0.85 * k, 0.03); rect(-200, -60, 400, 120, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: '#f4f0e8' }); txt('1.09.1923 · 11:58', 0, -12, 38, { col: '#f4f0e8', font: 'Osw' }); txt('МАГНИТУДА 7,9', 0, 36, 30, { col: TKC.fire, font: 'Osw' }); pop(); }
    if (t > EV.qk_dead - 0.1) { const k = popK(t, EV.qk_dead - 0.1, 0.3), n = Math.round(105000 * sm(clamp((t - EV.qk_dead) / 0.7))); push(720, 1040, 0.85 * k, -0.02); rect(-230, -70, 460, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: '#c8c0b0' }); txt('≈ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 0, -10, 58, { col: '#f4e8d0', font: 'Osw' }); txt('ПОГИБЛИ И ПРОПАЛИ', 0, 42, 26, { col: '#c8c0b0', font: 'Osw' }); pop(); } }
  function front(t) { push(-260, 1000, 1, quake(t) * Math.sin(t * 30) * 0.03); pencil([[0, 1300], [0, -800]], { w: 16, col: '#2a2a2e', pass2: false }); for (let k = 0; k < 4; k++) line([[0, -700 + k * 30], [400, -660 + k * 30 + quake(t) * 80]], { w: 2, col: '#2a2a2e', pass2: false }); pop(); motes(30, [-100, 400, 1200, 1800], fire(t) > 0.3 ? '#ffb040' : '#c8c0b0', t, 41410, { sp: fire(t) > 0.3 ? -30 : 6, vx: 8, sz: 4, a: 0.6, wob: 12 }); }
  function extras(t) {                                               // рикши, автомобиль, конная повозка, падающие вывески, бегущие люди
    const q = quake(t); push(860 + q * 60, 1500, 0.8, q * 0.08); blob([[-150, 0], [-140, -60], [-80, -100], [90, -100], [140, -60], [150, 0]], { wash: '#1a1a1a', washA: 1, w: 2, col: L }); rect(-60, -96, 120, 40, { wash: '#6a8aa8', washA: 1, w: 1.4, col: L }); for (const d of [-90, 90]) ell(d, -6, 30, 30, { wash: '#2a2a2a', washA: 1, w: 2, col: '#888' }); pop();
    push(-120 - q * 80, 1520, 0.8); for (const d of [-50, 50]) pencil(ellPts(d, -40, 44, 44, 0, 0, 20), { w: 5, col: '#2a1a10', pass2: false, gap: false }); rect(-60, -150, 120, 90, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); pencil([[60, -80], [200, -60]], { w: 5, col: TKC.woodD, pass2: false });
      human(220, 0, 1, t, { body: '#e8e0d0', hat: 'straw', hatCol: '#d8b878', legs: '#2a2a2a', armR: 'hold', seed: 41420, walk: q > 0 ? t * 12 : 0, face: q > 0 ? 'shock' : 'calm', flip: -1 }); pop();
    push(1140, 1520, 0.8); blob([[-90, 0], [-80, -80], [60, -90], [90, -40], [80, 0]], { wash: '#6a4a2a', washA: 1, w: 2, col: L }); ell(110, -110 - q * 30, 34, 26, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (const d of [-70, -40, 40, 70]) pencil([[d, 0], [d + q * Math.sin(t * 20 + d) * 20, 70]], { w: 7, col: '#3a2a1a', pass2: false }); pop();
    for (let k = 0; k < 3; k++) { const fall = q > 0 ? clamp((t - EV.qk_eq - k * 0.3) / 0.6) : 0; push(200 + k * 300, lerp(1050, 1460, fall * fall), 0.8, fall * (k - 1) * 0.8); rect(-50, -110, 100, 220, { wash: [TKC.cin, '#2a5a8a', '#e8b030'][k], washA: 1, w: 2, col: L }); for (let r = 0; r < 4; r++) pencil([[-24, -80 + r * 50], [24, -80 + r * 50]], { w: 6, col: '#f4f0e8', pass2: false }); pop(); }
    for (let k = 0; k < 3; k++) human(500 + k * 160, 1600, 0.68, t, { body: ['#4a3a5a', '#6a6a4a', '#3a5a6a'][k], hat: ['brim', 'cap', 'scarf'][k], hatCol: '#2a2a2a', long: k === 2 ? 1 : undefined, legs: '#2a2a2a', armR: q > 0 ? 'up' : 'swing', seed: 41430 + k, walk: q > 0 ? t * 11 : t * 4, face: q > 0 ? 'scared' : 'smile', flip: q > 0 ? -1 : 1 }); }
  function fg(t) {                                                   // передний план: битая черепица, трещина, упавший фонарь, котелок с рисом
    const q = quake(t); push(900, 1950, 1.2); for (let k = 0; k < 7; k++) poly([[-120 + k * 34, 0], [-110 + k * 34, -26 - (k % 3) * 8], [-88 + k * 34, -22], [-94 + k * 34, 4]], { wash: k % 2 ? TKC.tile : '#a8482e', washA: 1, w: 1, col: L }); pop();
    push(120, 1960, 1.2, q * -1.3); pencil([[0, 0], [0, -260]], { w: 10, col: '#3a3a3a', pass2: false }); rect(-30, -320, 60, 70, { wash: '#ffe8b0', washA: 1, w: 2, col: L }); pop();
    push(1250, 1940, 1.2); ell(0, -30, 70, 40, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(0, -56, 60, 14, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); pop();
    if (q > 0) pencil([[-200, 2000], [100, 1900], [300, 1960], [700, 1880], [1100, 1980]], { w: 6, col: '#2a2018', pass2: false }); }
  WORLD.quake = (t, u, cat) => { lay(40, () => sky(t)); lay(5, () => street(t)); lay(2.4, () => extras(t)); lay(1, () => { walk(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); };
  DIR.quake = {
    outfit: 'director', light: { side: 1, rim: '#ffd0a0' }, grade: ['#2a1a1a', 0.06], hud,
    act: () => [[S0.quake, 'talk'], [EV.qk_hit, 'suspicious'], [EV.qk_eq, 'scared'], [EV.qk_fire, 'shock'], [EV.qk_dead, 'annoyed']],
    pose: (t, u, b) => { const q = quake(t); return Object.assign(b, { x: 300 + Math.sin(t * 40) * 6 * q * (t < EV.qk_eq + 1.3 ? 1 : 0), y: GR + 120, s: 1.0, prop: t < EV.qk_eq ? 'goblet' : undefined, hand: q > 0 ? [120, -440] : [180, -300], squash: q > 0 && t < EV.qk_eq + 0.4 ? 0.08 : 0, look: [0.6, -0.6], sweat: q > 0 }); },
    cam: () => [[S0.quake, 560, 1100, 0.02], [EV.qk_hit, 580, 1080, 0.04], [EV.qk_eq, 540, 1040, -0.04, 'x'], [EV.qk_fire, 580, 1000, -0.06], [S1.quake, 580, 1000, -0.04]]
  };
  TRANS_IN.quake = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A); inPath((() => { const p = new Path2D(); p.moveTo(0, 0); const pts = []; for (let i = 0; i <= 10; i++) pts.push([i * 108, 900 + Math.sin(i * 2.3) * 160]); pts.forEach(([x, y]) => p.lineTo(x, y + (1 - e) * 1200)); p.lineTo(W, 0); p.closePath(); return p; })(), () => drawBuf(B, 1, 540, 960, 1, null, 0, (1 - e) * 200));
    scr(() => { const pts = []; for (let i = 0; i <= 10; i++) pts.push([i * 108, 900 + Math.sin(i * 2.3) * 160 + (1 - e) * 1200]); pencil(pts, { w: 14, col: '#1a1410', pass2: false, gap: false }); }); } };
})();
