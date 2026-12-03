/* 041 — сцена `bombs` (s5): «Удар третий: март сорок пятого. За одну ночь бомбёжка выжгла восток города.»
   9–10 марта 1945, ночь над рекой Сумида: деревянные кварталы востока горят сплошной стеной, ветер гонит огонь, силуэты самолётов
   без знаков, прожекторы, люди с узлами у моста (без раненых и тел). Главный свет — красно-оранжевое зарево снизу, синие лучи прожекторов.
   На «Удар третий» — штамп «УДАР 3»; на «одну ночь» — часы 0:08 → 2:37; на «восток» — карта Токио: восточная часть выкрашена красным
   «≈ 41 КМ²», подпись «ПОГИБЛИ ≈ 84–100 ТЫС.». */
(() => {
  const L = TKC.ink, GR = 1560;
  EV.bm_hit = wtk('s5', 'Удар'); EV.bm_night = wtk('s5', 'ночь'); EV.bm_east = wtk('s5', 'восток');
  KEYW.push('пятого.', 'города.');
  const burn = t => sm(clamp((t - EV.bm_night + 0.3) / 1.2));
  function sky(t) { vgrad(-900, 1300, ['#0a0a18', '#2a1020', lerpC('#3a1a1a', '#c84a1a', burn(t))], 1);
    for (let q = 0; q < 4; q++) { const a = -1.0 + q * 0.6 + Math.sin(t * 0.6 + q) * 0.3; push(-100 + q * 400, 1250, 1, a); poly([[-10, 0], [10, 0], [120, -1500], [-120, -1500]], { wash: '#c8e0ff', washA: 0.1, line: false }); pop(); }
    for (let p = 0; p < 5; p++) { const x = ((t * 140 + p * 380) % 2200) - 500, y = 260 + p * 60; push(x, y, 0.6); poly([[-110, 0], [110, -8], [120, 4], [-110, 12]], { wash: '#1a1a20', washA: 1, line: false }); poly([[-10, -4], [30, -90], [52, -90], [30, 0]], { wash: '#1a1a20', washA: 1, line: false }); poly([[-10, 8], [30, 90], [52, 90], [30, 8]], { wash: '#1a1a20', washA: 1, line: false }); pop(); } }
  function east(t) {                                                 // горящие кварталы за рекой, мост
    const b = burn(t); for (let i = 0; i < 12; i++) { const x = -600 + i * 180; machiya(x, 1180, 160, 120 + (i % 3) * 30, t, { burn: b }); if (b > 0.2) for (let q = 0; q < 4; q++) { const fl = Math.sin(t * 13 + q + i) * 20; poly([[x + 10 + q * 40, 1180 - 120 - (i % 3) * 30], [x + 26 + q * 40, 1180 - 280 - (i % 3) * 30 - fl], [x + 42 + q * 40, 1180 - 120 - (i % 3) * 30]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } }
    if (b > 0) { glow(540, 1050, 1000, 'rgba(255,90,30,1)', 0.35 * b); for (let i = 0; i < 8; i++) { const ph = (t * 0.25 + i / 8) % 1; ell(-300 + i * 260 + ph * 140, 900 - ph * 700, 150 + ph * 180, 100 + ph * 110, { wash: '#2a1410', washA: 0.6 * b * (1 - ph), line: false }); } }
    rect(-900, 1180, 2900, 120, { wash: lerpC('#1a2a4a', '#6a2a1a', b), washA: 1, w: 1.6, col: L }); for (let q = 0; q < 8; q++) pencil([[-800 + q * 300, 1220 + (q % 2) * 30], [-680 + q * 300, 1222 + (q % 2) * 30]], { w: 4, col: '#ff9a4a', a: 0.6 * b, pass2: false });
    push(1000, 1200, 1); line([[-300, 0], [0, -60], [300, 0]], { w: 16, col: '#3a3a3a', pass2: false }); for (let q = 0; q < 7; q++) pencil([[-260 + q * 86, -10], [-260 + q * 86, -50 + Math.abs(q - 3) * 12]], { w: 4, col: '#3a3a3a', pass2: false }); pop();
  }
  function bank(t) {                                                 // ближний берег: люди с узлами, тележки, вёдра, пожарный насос
    rect(-900, GR - 40, 2900, 900, { wash: '#3a2e2a', washA: 1, w: 2, col: L }); const r = rng(41500); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(10,6,4,0.4)'; ctx.fillRect(r() * 2600 - 700, GR + r() * 500, 12, 4); }
    for (let q = 0; q < 6; q++) { const ph = (t * 0.25 + q / 6) % 1; human(lerp(1500, 500, ph), GR + 60 + (q % 3) * 40, 0.78, t, { body: ['#3a3a4a', '#5a4a3a', '#2a2a2a', '#6a5a4a'][q % 4], hat: q % 2 ? 'scarf' : 'cap', hatCol: '#a8a098', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 41510 + q, walk: t * 9, face: 'shock', flip: -1 }); }
    push(-200, GR + 180, 1); rect(-80, -70, 160, 50, { wash: TKC.wood, washA: 1, w: 2, col: L }); for (const d of [-50, 50]) pencil(ellPts(d, -10, 26, 26, 0, 0, 20), { w: 5, col: '#2a1a10', pass2: false, gap: false }); for (let q = 0; q < 3; q++) blob([[-70 + q * 50, -70], [-64 + q * 50, -120], [-24 + q * 50, -120], [-18 + q * 50, -70]], { wash: '#8a7a6a', washA: 1, w: 1.2, col: L }); pop();
    for (let q = 0; q < 3; q++) { push(140 + q * 60, GR + 300, 1); rect(-20, -40, 40, 40, { wash: '#5a5a5a', washA: 1, w: 1.4, col: L }); pop(); }
    lightPool(540, GR + 60, 1100, 200, 'rgba(255,90,30,1)', 0.3 * burn(t) + 0.05); castShadow(330, GR + 120, 100, 500, 0.0, 0.35);
  }
  function hud(t) {
    if (t > EV.bm_hit - 0.1 && t < EV.bm_east) { const k = popK(t, EV.bm_hit - 0.1, 0.25); push(700, 1000, 1.1 * k, -0.1); rect(-170, -60, 340, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: TKC.cin }); txt('УДАР 3', 0, 8, 80, { col: TKC.cin, font: 'Osw' }); pop(); }
    if (t > EV.bm_east - 0.1) { const k = popK(t, EV.bm_east - 0.1, 0.3), g = clamp((t - EV.bm_east) / 0.7); push(720, 1040, 0.85 * k, 0.03); rect(-230, -170, 460, 340, { wash: TKC.paper, washA: 1, w: 3, col: L }); txt('ТОКИО · 10.03.1945', 0, -136, 28, { col: L, font: 'Osw' });
      blob([[-180, -90], [-40, -110], [60, -80], [180, -100], [170, 80], [-170, 90]], { wash: '#d8c8a8', washA: 1, w: 2, col: L }); pencil([[20, -100], [10, 90]], { w: 8, col: '#4a7ab0', pass2: false }); ctx.save(); ctx.beginPath(); ctx.rect(20, -110, 170 * g, 200); ctx.clip(); blob([[20, -100], [180, -100], [170, 80], [10, 90]], { wash: TKC.cin, washA: 0.8, line: false }); ctx.restore();
      txt('41 КВ. КМ', 100, 0, 28, { col: '#ffffff', font: 'Osw' }); txt('ПОГИБЛИ ≈ 84–100 ТЫС.', 0, 136, 30, { col: TKC.cinD, font: 'Osw' }); pop(); } }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 30, col: '#140c0a', pass2: false }); pop(); push(1330, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 30, col: '#140c0a', pass2: false }); pop(); motes(50, [-100, 300, 1200, 1800], '#ffa040', t, 41520, { sp: -40, vx: 16, sz: 5, a: 0.8, wob: 16 }); }
  function extras(t) {                                               // мост через Сумиду с людьми, ручная помпа с расчётом, лодки с людьми
    const b = burn(t); push(1000, 1200, 1); for (let q = 0; q < 6; q++) { const ph = (t * 0.2 + q / 6) % 1; human(lerp(250, -250, ph), -60 + Math.abs(lerp(250, -250, ph)) * 0.2 - 60, 0.4, t, { body: '#2a2a2a', hat: q % 2 ? 'scarf' : 'cap', hatCol: '#a8a098', legs: '#2a2a2a', armR: 'hold', seed: 41530 + q, walk: t * 9, face: 'scared', flip: -1 }); } pop();
    for (let q = 0; q < 2; q++) { const x = 200 + q * 420 + Math.sin(t * 0.8 + q) * 20; push(x, 1260, 0.8); blob([[-130, 0], [-110, 30], [110, 30], [130, 0]], { wash: TKC.woodD, washA: 1, w: 2, col: L }); for (let k = 0; k < 3; k++) human(-60 + k * 60, 0, 0.7, t, { body: ['#3a3a4a', '#5a4a3a', '#2a2a2a'][k], hat: 'scarf', hatCol: '#a8a098', legs: '#2a2a2a', armR: 'hold', seed: 41540 + q * 3 + k, face: 'scared', flip: -1 }); pencil([[120, 0], [200, 60]], { w: 4, col: TKC.wood, pass2: false }); pop(); }
    push(780, 1520, 0.85); rect(-80, -90, 160, 90, { wash: TKC.cin, washA: 1, w: 2, col: L }); for (const d of [-60, 60]) pencil(ellPts(d, 0, 26, 26, 0, 0, 20), { w: 5, col: '#2a1a10', pass2: false, gap: false }); pencil([[0, -90], [Math.sin(t * 8) * 30, -150]], { w: 6, col: '#3a3a3a', pass2: false });
      for (const d of [-130, 130]) human(d, 20, 0.9, t, { body: '#3a3a4a', hat: 'cap', hatCol: '#1a1a1a', legs: '#2a2a2a', armR: 'up', seed: 41550 + Math.abs(d), face: 'annoyed', flip: d > 0 ? -1 : 1 }); line([[80, -60], [300, -200], [520, -260]], { w: 5, col: '#3a3a3a', pass2: false }); pop();
    glow(1000, 1050, 260, 'rgba(255,120,40,1)', 0.25 * b); }
  function fg(t) {                                                   // передний план: бочки с водой, мешки, узлы, подсвеченные огнём края
    for (let q = 0; q < 2; q++) { push(820 + q * 160, 1950, 1.2); ell(0, -80, 60, 90, { wash: '#4a3a2a', washA: 1, w: 2, col: L }); for (let r = 0; r < 3; r++) pencil([[-58, -140 + r * 50], [58, -140 + r * 50]], { w: 3, col: '#2a1a10', pass2: false }); ell(0, -168, 50, 12, { wash: '#3a5a8a', washA: 1, w: 1, col: L }); pop(); }
    push(100, 1970, 1.2); for (let q = 0; q < 4; q++) blob([[-90 + q * 50, 0], [-80 + q * 50, -50], [-44 + q * 50, -56], [-36 + q * 50, 0]], { wash: ['#8a7a6a', '#6a5a4a'][q % 2], washA: 1, w: 1.2, col: L }); pop();
    lightPool(600, 1960, 900, 120, 'rgba(255,90,30,1)', 0.25 * burn(t)); }
  WORLD.bombs = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => east(t)); lay(2.6, () => extras(t)); lay(1, () => { bank(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); moodDark(540, 1000, 700, 1600, '#050208', 0.25); };
  DIR.bombs = {
    outfit: 'vatnikBJ', light: { side: 1, rim: '#ff7a30' }, grade: ['#2a0a0a', 0.08], hud,
    act: () => [[S0.bombs, 'neutral'], [EV.bm_hit, 'scared'], [EV.bm_night, 'shock'], [EV.bm_east, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: [170, -300], look: [0.7, -0.5], tilt: -0.04 }),
    cam: () => [[S0.bombs, 560, 1080, 0.0], [EV.bm_hit, 580, 1060, 0.02], [EV.bm_night, 560, 980, -0.08, 'x'], [EV.bm_east, 580, 1060, 0.0], [S1.bombs, 580, 1060, 0.02]]
  };
  TRANS_IN.bombs = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#0a0606'; ctx.fillRect(0, 0, W, H); ctx.restore(); for (let q = 0; q < 6; q++) pencil([[q * 200, -100], [q * 200 + 60, H + 100]], { w: 10, col: '#c8e0ff', a: a * 0.4, pass2: false }); }); } };
})();
