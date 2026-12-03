/* 041 — сцена `fire` (s2): «Удар первый: пожар пятьдесят седьмого года. Сгорело больше половины города — и главная башня замка.»
   1657, Эдо в огне: ветер гонит пламя по крышам матия, пожарные-«хикэси» с баграми и знаменем-«матои» (без гербов) ломают дома на пути огня,
   люди с узлами бегут к мосту (без раненых), над городом горит белая башня замка. Главный свет — оранжево-красное зарево, дым закрывает небо.
   На «Удар первый» — штамп «УДАР 1»; на «половины» карта Эдо заливается красным на 60–70 %; на «башня» башня замка оседает в огне. */
(() => {
  const L = TKC.ink, GR = 1560;
  EV.fr_hit = wtk('s2', 'Удар'); EV.fr_half = wtk('s2', 'половины'); EV.fr_tower = wtk('s2', 'башня');
  KEYW.push('года.', 'замка.');
  SHAKES.push([EV.fr_tower + 0.1, 0.4, 8]);
  const tb = t => sm(clamp((t - EV.fr_tower) / 0.8));
  function sky(t) { vgrad(-900, 1300, ['#2a1010', '#6a2a1a', '#c8542a'], 1); for (let i = 0; i < 8; i++) { const ph = (t * 0.15 + i / 8) % 1; ell(-300 + i * 260 + ph * 200, 1000 - ph * 800, 160 + ph * 200, 110 + ph * 120, { wash: '#2a1a1a', washA: 0.6 * (1 - ph), line: false }); } }
  function city(t) {                                                 // горящие крыши, башня замка в огне
    const b = tb(t); push(560, 1140 + b * 200, 0.55, b * 0.15); edoKeep(0, 0, 1, t, { burn: 0.4 + b * 0.6 }); pop();
    for (let q = 0; q < 6; q++) { const fl = Math.sin(t * 12 + q) * 20; poly([[480 + q * 30, 900 + b * 100], [495 + q * 30, 760 - fl + b * 100], [510 + q * 30, 900 + b * 100]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); }
    for (let i = 0; i < 10; i++) { const x = -500 + i * 200; machiya(x - 80, 1260, 170, 150 + (i % 3) * 30, t, { burn: 1 }); for (let q = 0; q < 4; q++) { const fl = Math.sin(t * 13 + q + i) * 16; poly([[x - 70 + q * 40, 1260 - 150 - (i % 3) * 30], [x - 50 + q * 40, 1260 - 260 - (i % 3) * 30 - fl], [x - 30 + q * 40, 1260 - 150 - (i % 3) * 30]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } }
    glow(540, 1100, 900, 'rgba(255,110,40,1)', 0.35);
  }
  function street(t) {                                               // пожарные-хикэси, знамя-матои, бегущие люди, ведра, багры
    rect(-900, GR - 40, 2900, 900, { wash: '#5a4030', washA: 1, w: 2, col: L }); const r = rng(41200); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(30,20,10,0.4)'; ctx.fillRect(r() * 2600 - 700, GR + r() * 500, 12, 4); }
    push(900, GR + 40, 1); pencil([[0, 0], [0, -460]], { w: 8, col: TKC.woodD, pass2: false }); for (let q = 0; q < 8; q++) pencil([[-60 + q * 16, -360], [-64 + q * 16 + Math.sin(t * 8 + q) * 6, -240]], { w: 6, col: '#f4f0e8', pass2: false }); ell(0, -400, 50, 40, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 4; q++) human(700 + q * 140, GR + 40 + (q % 2) * 40, 0.82, t, { body: '#2a2a3a', hat: 'helmet', hatCol: '#3a3a3a', legs: '#2a2a3a', armR: 'up', prop: q % 2 ? 'spear' : 'axe', propAng: Math.sin(t * 6 + q) * 0.5, seed: 41210 + q, face: 'shock', flip: -1 });
    for (let q = 0; q < 5; q++) { const ph = (t * 0.35 + q / 5) % 1; human(lerp(600, -500, ph), GR + 120 + (q % 3) * 40, 0.8, t, { body: ['#3a4a6a', '#8a3a2a', '#5a5a3a', '#6a4a6a', '#4a4a4a'][q], hat: q % 2 ? 'scarf' : 'topknot', hatCol: '#e8e0d0', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 41220 + q, walk: t * 10, face: 'shock', flip: -1 }); }
    for (let q = 0; q < 3; q++) { push(-200 + q * 60, GR + 300, 1); rect(-20, -40, 40, 40, { wash: TKC.wood, washA: 1, w: 1.4, col: L }); pop(); }
    lightPool(540, GR + 80, 1000, 200, 'rgba(255,110,40,1)', 0.35); castShadow(330, GR + 120, 100, 500, 0.1, 0.35);
  }
  function hud(t) {
    if (t > EV.fr_hit - 0.1 && t < EV.fr_half) { const k = popK(t, EV.fr_hit - 0.1, 0.25); push(700, 1000, 1.1 * k, -0.1); rect(-170, -60, 340, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: TKC.cin }); txt('УДАР 1', 0, 8, 80, { col: TKC.cin, font: 'Osw' }); pop(); }
    if (t > EV.fr_half - 0.1) { const k = popK(t, EV.fr_half - 0.1, 0.3), g = clamp((t - EV.fr_half) / 0.8); push(720, 1060, 0.85 * k, 0.03); rect(-230, -160, 460, 320, { wash: TKC.paper, washA: 1, w: 3, col: L }); txt('ЭДО · 1657', 0, -126, 30, { col: L, font: 'Osw' });
      const P = [[-180, -90], [180, -100], [190, 90], [-170, 100]]; poly(P, { wash: '#d8c8a8', washA: 1, w: 2, col: L }); ctx.save(); ctx.beginPath(); ctx.rect(-190, -110, 380 * 0.65 * g, 220); ctx.clip(); poly(P, { wash: TKC.cin, washA: 0.8, line: false }); ctx.restore();
      txt('СГОРЕЛО 60–70 %', 0, 136, 34, { col: TKC.cinD, font: 'Osw' }); pop(); } }
  function front(t) { push(-260, 1000, 1); rect(-120, -900, 240, 2300, { wash: '#2a1a14', washA: 1, w: 2, col: L }); pop(); motes(50, [-100, 400, 1200, 1800], '#ffb040', t, 41230, { sp: -40, vx: 12, sz: 5, a: 0.8, wob: 14 }); }
  function extras(t) {                                               // пожарные-хикэси с лестницей и баграми, цепочка с вёдрами, знамя-матои без гербов, бегущие с узлами
    push(820, 1480, 0.9); pencil([[-60, 0], [40, -420]], { w: 8, col: TKC.woodD, pass2: false }); pencil([[20, 0], [120, -420]], { w: 8, col: TKC.woodD, pass2: false }); for (let r = 0; r < 9; r++) pencil([[-56 + r * 11, -40 - r * 44], [24 + r * 11, -40 - r * 44]], { w: 5, col: TKC.wood, pass2: false });
      human(90, -330, 0.8, t, { body: '#2a2a3a', hat: 'cap', hatCol: '#1a1a1a', legs: '#2a2a3a', armR: 'up', seed: 41280, face: 'shock', flip: -1 }); pop();
    push(1080, 1480, 0.9); pencil([[0, 0], [0, -380]], { w: 6, col: TKC.woodD, pass2: false }); ell(0, -400, 50, 40, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) { const a = Math.sin(t * 6 + q) * 0.2; pencil([[-40 + q * 11, -360], [-46 + q * 12 + a * 40, -250]], { w: 5, col: '#f4f0e8', pass2: false }); } pop();
    for (let q = 0; q < 5; q++) { const x = 380 + q * 120; human(x, 1500, 0.72, t, { body: ['#2a2a3a', '#3a3a4a'][q % 2], hat: 'cap', hatCol: '#1a1a1a', legs: '#2a2a3a', armR: q % 2 ? 'up' : 'hold', seed: 41281 + q, face: 'shock', flip: q % 2 ? 1 : -1 }); push(x + (q % 2 ? 40 : -40), 1500 - (q % 2 ? 230 : 140) * 0.72, 0.72); rect(-22, -40, 44, 44, { wash: TKC.wood, washA: 1, w: 1.6, col: L }); pop(); }
    for (let q = 0; q < 4; q++) { const ph = (t * 0.3 + q / 4) % 1; human(lerp(-200, -700, ph), 1560 + (q % 2) * 30, 0.7, t, { body: ['#6a4a3a', '#4a5a6a', '#8a6a4a', '#3a3a3a'][q], hat: q % 2 ? 'scarf' : undefined, hatCol: '#a8a098', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 41290 + q, walk: t * 10, face: 'scared', flip: -1 }); }
    push(-60, 1620, 0.7); blob([[-40, 0], [-30, -30], [30, -34], [44, -14], [34, 2]], { wash: '#3a3a3a', washA: 1, w: 1.4, col: L }); ell(44, -40, 16, 14, { wash: '#3a3a3a', washA: 1, w: 1.2, col: L }); pop(); }
  function fg(t) {                                                   // передний план: упавшие балки с огоньками, вёдра, обломки черепицы
    push(860, 1940, 1.2, -0.12); rect(-220, -34, 440, 34, { wash: '#3a2214', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { const fl = Math.sin(t * 13 + q) * 10; poly([[-180 + q * 110, -34], [-166 + q * 110, -100 - fl], [-150 + q * 110, -34]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } pop();
    for (let q = 0; q < 3; q++) { push(60 + q * 90, 1960, 1.1); rect(-30, -60, 60, 60, { wash: TKC.wood, washA: 1, w: 2, col: L }); pencil([[-30, -60], [0, -96], [30, -60]], { w: 2, col: '#3a2a1a', pass2: false }); pop(); }
    push(1200, 1950, 1.2); for (let q = 0; q < 6; q++) poly([[-80 + q * 30, 0], [-70 + q * 30, -24], [-50 + q * 30, -20], [-56 + q * 30, 4]], { wash: TKC.tile, washA: 1, w: 1, col: L }); pop(); }
  WORLD.fire = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => city(t)); lay(2.6, () => extras(t)); lay(1, () => { street(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); moodDark(540, 1000, 700, 1600, '#0a0404', 0.2); };
  DIR.fire = {
    outfit: 'kimonoTK', light: { side: 1, rim: '#ff8a40' }, grade: ['#3a0a0a', 0.08], hud,
    act: () => [[S0.fire, 'shock'], [EV.fr_hit, 'scared'], [EV.fr_half, 'shock'], [EV.fr_tower, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: 'trowel', hand: [190, -330], look: [0.7, -0.7], tilt: -0.05, sweat: true }),
    cam: () => [[S0.fire, 560, 1100, 0.02], [EV.fr_hit, 600, 1060, 0.04], [EV.fr_half, 560, 1100, 0.0], [EV.fr_tower, 560, 980, -0.08, 'x'], [S1.fire, 560, 980, -0.06]]
  };
  TRANS_IN.fire = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A); const y = lerp(H + 200, -400, e); inPath((() => { const p = new Path2D(); p.moveTo(0, H); for (let x = 0; x <= W; x += 30) p.lineTo(x, y + Math.sin(x * 0.03 + t * 20) * 60); p.lineTo(W, H); p.closePath(); return p; })(), () => drawBuf(B));
    scr(() => { const pts = []; for (let x = 0; x <= W; x += 30) pts.push([x, y + Math.sin(x * 0.03 + t * 20) * 60]); pencil(pts, { w: 30, col: TKC.fire, pass2: false, gap: false }); pencil(pts.map(([x, yy]) => [x, yy - 20]), { w: 12, col: '#ffd24a', pass2: false, gap: false }); }); } };
})();
