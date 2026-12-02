/* 039 — сцена `bombs` (s3): «Но в сорок четвёртом британские бомбы сожгли старый город. Замок выгорел.»
   Август 1944, ночь: старый город — кирпичные дома с фахверком и ступенчатыми фронтонами, замок с башней на холме, Преголя;
   прожекторы режут небо, силуэты бомбардировщиков (без опознавательных знаков), вспышки, пожар волной, люди бегут с узлами (без раненых).
   Главный свет — оранжевое зарево пожара снизу, голубые лучи прожекторов. На «бомбы» — вспышки по горизонту, тряска; на «сожгли» огонь
   охватывает дома слева направо; на «выгорел» шпиль башни замка рушится, окна замка — чёрные. */
(() => {
  const L = KGC.ink, GR = 1560;
  EV.bb_bomb = wtk('s3', 'бомбы'); EV.bb_burn = wtk('s3', 'сожгли'); EV.bb_out = wtk('s3', 'выгорел.');
  KEYW.push('город.', 'выгорел.');
  SHAKES.push([EV.bb_bomb + 0.05, 0.5, 10]);
  const fire = t => sm(clamp((t - EV.bb_burn + 0.2) / 1.2)), out = t => sm(clamp((t - EV.bb_out) / 0.6));
  function sky(t) { vgrad(-900, 1300, ['#0a0e1a', '#1a1a2a', lerpC('#2a1a1a', '#8a2a10', fire(t))], 1);
    for (let i = 0; i < 4; i++) { const a = -1.1 + i * 0.5 + Math.sin(t * 0.7 + i) * 0.3; push(-200 + i * 450, 1250, 1, a); poly([[-10, 0], [10, 0], [120, -1500], [-120, -1500]], { wash: '#c8e0ff', washA: 0.12, line: false }); pop(); }
    for (let p = 0; p < 4; p++) { const x = ((t * 120 + p * 400) % 2200) - 500, y = 300 + p * 70; push(x, y, 0.7); poly([[-90, 0], [90, -6], [100, 4], [-90, 10]], { wash: '#1a1a20', washA: 1, line: false }); poly([[-10, -4], [20, -70], [40, -70], [20, 0]], { wash: '#1a1a20', washA: 1, line: false }); poly([[-10, 6], [20, 70], [40, 70], [20, 6]], { wash: '#1a1a20', washA: 1, line: false }); pop(); }
    if (t > EV.bb_bomb - 0.05) for (let i = 0; i < 5; i++) { const ph = (t - EV.bb_bomb - i * 0.15); if (ph > 0 && ph < 0.4) glow(-200 + i * 330, 1150, 260, 'rgba(255,220,150,1)', 0.7 * (1 - ph / 0.4)); } }
  function town(t) {                                                 // замок на холме, дома с фронтонами, огонь
    const o = out(t); castleK(560, 1060, 0.6, t, { burn: o, lit: o < 0.2, tower: true });
    if (o > 0) { push(560, 1060 - 900 * 0.6, 0.6, o * 0.6); poly([[-110, 0], [0, -300 * (1 - o)], [110, 0]], { wash: '#2a2a2a', washA: 1 - o * 0.5, w: 2, col: L }); pop(); }
    for (let i = 0; i < 9; i++) { const x = -500 + i * 230, h = 300 + (i % 3) * 60, f = fire(t) > (i / 9) ? 1 : 0; push(x, 1260, 1);
      rect(-100, -h, 200, h, { wash: f ? '#3a2420' : ['#c8a888', '#d8c0a0', '#b89878'][i % 3], washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { pencil([[-100, -h + 50 + q * 60], [100, -h + 50 + q * 60]], { w: 4, col: '#4a2a1a', pass2: false }); }
      poly([[-110, -h], [-110, -h - 40], [-70, -h - 40], [-70, -h - 80], [-30, -h - 80], [-30, -h - 120], [30, -h - 120], [30, -h - 80], [70, -h - 80], [70, -h - 40], [110, -h - 40], [110, -h]], { wash: f ? '#2a1a14' : KGC.brick, washA: 1, w: 2, col: L });
      for (let q = 0; q < 6; q++) rect(-80 + (q % 3) * 60, -h + 70 + Math.floor(q / 3) * 110, 40, 50, { wash: f ? (Math.sin(t * 9 + q + i) > 0 ? '#ffb040' : '#ff7a20') : '#2a2a3a', washA: 1, w: 1, col: L });
      if (f) for (let q = 0; q < 5; q++) { const fl = Math.sin(t * 12 + q * 2 + i) * 20; poly([[-90 + q * 40, -h - 40], [-74 + q * 40, -h - 160 - fl - (q % 2) * 50], [-58 + q * 40, -h - 40]], { wash: q % 2 ? KGC.fire : '#ffd24a', washA: 1, line: false }); }
      pop(); }
    if (fire(t) > 0) { glow(540, 1150, 900, 'rgba(255,110,30,1)', 0.3 * fire(t)); for (let i = 0; i < 6; i++) { const ph = (t * 0.25 + i / 6) % 1; ell(-300 + i * 300 + ph * 100, 900 - ph * 700, 120 + ph * 160, 80 + ph * 100, { wash: '#2a1a1a', washA: 0.6 * (1 - ph), line: false }); } }
    river(1300, t, { col: '#2a2020' }); lightPool(540, 1340, 900, 80, 'rgba(255,120,40,1)', 0.35 * fire(t));
  }
  function street(t) {                                               // ближний план: мостовая, бегущие люди с узлами, тележка, вода из шланга
    rect(-900, GR - 40, 2900, 900, { wash: '#4a3a36', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) for (let r2 = 0; r2 < 8; r2++) rect(-700 + q * 140 + (r2 % 2) * 70, GR - 30 + r2 * 60, 130, 52, { wash: (q + r2) % 3 ? '#5a4844' : '#3a2e2a', washA: 1, w: 1, col: '#2a201c' });
    for (let q = 0; q < 6; q++) { const ph = (t * 0.3 + q / 6) % 1; human(lerp(1500, -500, ph), GR + 40 + (q % 3) * 50, 0.8, t, { body: ['#5a4a3a', '#3a3a4a', '#6a3a2a'][q % 3], hat: q % 2 ? 'scarf' : 'cap', hatCol: '#c8c0b0', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', prop: q === 2 ? 'stick' : undefined, seed: 39300 + q, walk: t * 10, face: 'shock', flip: -1 }); }
    push(980, GR + 220, 1); rect(-110, -80, 220, 60, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (const d of [-70, 70]) pencil(ellPts(d, -10, 30, 30, 0, 0, 20), { w: 6, col: '#2a1a10', pass2: false, gap: false }); for (let q = 0; q < 3; q++) blob([[-90 + q * 60, -80], [-80 + q * 60, -140], [-30 + q * 60, -140], [-20 + q * 60, -80]], { wash: '#a89878', washA: 1, w: 1.4, col: L }); pop();
    lightPool(540, GR + 100, 1000, 200, 'rgba(255,120,40,1)', 0.3 * fire(t) + 0.05); castShadow(330, GR + 120, 100, 500, 0.2, 0.35);
  }
  function front(t) { push(-260, 1000, 1); rect(-120, -900, 240, 2300, { wash: '#1a1210', washA: 1, w: 2, col: L }); pop(); push(1330, 1000, 1); rect(-120, -900, 240, 2300, { wash: '#1a1210', washA: 1, w: 2, col: L }); pop();
    motes(40, [-100, 400, 1200, 1800], '#ff9a3a', t, 39310, { sp: -40, vx: 10, sz: 5, a: 0.8, wob: 14 }); }
  function extras(t) {                                              // пожарные с насосом, шланг, ведра, кошка убегает, фонарь, мешки с песком
    push(860, 1480, 0.9); rect(-200, -160, 400, 140, { wash: '#a8282a', washA: 1, w: 2, col: L }); for (const d of [-120, 120]) ell(d, -10, 40, 40, { wash: '#1a1a1a', washA: 1, w: 1.4, col: '#666' }); pencil([[-180, -170], [160, -190]], { w: 8, col: '#c8c8c8', pass2: false }); pop();
    for (let q = 0; q < 2; q++) human(700 + q * 300, 1500, 0.72, t, { body: '#3a3a3a', hat: 'helmet', hatCol: '#a8a8a8', legs: '#2a2a2a', armR: 'up', seed: 39320 + q, face: 'calm', flip: -1 });
    line([[700, 1400], [500, 1300], [380, 1120]], { w: 8, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 10; q++) { const ph = (t * 2 + q / 10) % 1; ell(lerp(380, 300, ph), lerp(1120, 900, ph) + ph * ph * 200, 8, 8, { wash: '#a8d0f0', washA: 0.8 * (1 - ph), line: false }); }
    for (let q = 0; q < 6; q++) blob([[-460 + (q % 3) * 70, 1560 - Math.floor(q / 3) * 40], [-450 + (q % 3) * 70, 1520 - Math.floor(q / 3) * 40], [-400 + (q % 3) * 70, 1520 - Math.floor(q / 3) * 40], [-390 + (q % 3) * 70, 1560 - Math.floor(q / 3) * 40]], { wash: '#a89878', washA: 1, w: 1.2, col: L });
    const cx = lerp(1200, -300, ((t - S0.bombs) * 0.4) % 1); push(cx, 1600, 0.8, 0, -1); blob([[-30, 0], [-20, -24], [20, -26], [34, -10], [24, 4]], { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); line([[-30, -10], [-56, -30]], { w: 4, col: '#2a2a2a', pass2: false }); pop();
    for (let q = 0; q < 3; q++) { push(-200 + q * 60, 1620, 1); rect(-20, -40, 40, 40, { wash: '#8a8a8a', washA: 1, w: 1.4, col: L }); pop(); }
  }
  function extras2(t) {                                             // искры и дым на среднем плане, падающая черепица
    for (let q = 0; q < 6; q++) { const ph = (t * 0.7 + q / 6) % 1; rect(-300 + q * 300, 900 + ph * 500, 30, 16, { wash: KGC.brick, washA: 1, w: 1, col: L, rot: ph * 6 }); }
    for (let q = 0; q < 4; q++) { const ph = (t * 0.3 + q / 4) % 1; ell(-200 + q * 400, 1200 - ph * 500, 80 + ph * 100, 60 + ph * 60, { wash: '#3a2a24', washA: 0.5 * (1 - ph), line: false }); }
  }
  WORLD.bombs = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => town(t)); lay(2.6, () => extras(t)); lay(3, () => extras2(t)); lay(1, () => { street(t); cat(); }); lay(0.62, () => front(t)); moodDark(540, 1000, 700, 1600, '#05030a', 0.25); };
  DIR.bombs = {
    outfit: 'director', light: { side: 1, rim: '#ff9a4a' }, grade: ['#2a0a0a', 0.08],
    act: () => [[S0.bombs, 'neutral'], [EV.bb_bomb, 'scared'], [EV.bb_burn, 'shock'], [EV.bb_out, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t > EV.bb_bomb && t < EV.bb_burn ? [120, -420] : [170, -300], look: [0.7, -0.6], squash: t > EV.bb_bomb && t < EV.bb_bomb + 0.3 ? 0.08 : 0, tilt: t > EV.bb_bomb && t < EV.bb_burn ? -0.06 : 0 }),
    cam: () => [[S0.bombs, 560, 1080, 0.02], [EV.bb_bomb, 600, 1000, -0.04, 'x'], [EV.bb_burn, 560, 1060, 0.02], [EV.bb_out, 600, 960, -0.02, 'x'], [S1.bombs, 600, 960, 0.0]]
  };
  TRANS_IN.bombs = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); ctx.save(); const g = ctx.createRadialGradient(540, H, 100, 540, H, 1800); g.addColorStop(0, `rgba(255,140,40,${a})`); g.addColorStop(1, 'rgba(120,20,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
