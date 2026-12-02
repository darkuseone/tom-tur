/* 038 — сцена `atomic` (s6): «С пятьдесят первого рядом взорвали сотню атомных бомб — туристы смотрели с крыш.»
   1950-е, рассвет на крыше казино: шезлонги, бар с коктейлями, официант, туристы в тёмных очках, вывеска «ATOMIC VIEW», перила;
   вдали пустыня и горы. Главный свет — вспышка взрыва на горизонте (белая → оранжевая), потом розовый свет гриба; до неё — синие сумерки.
   На «рядом» — плашка-карта «ПОЛИГОН · 105 КМ»; на «взорвали» — вспышка, тряска, гриб растёт, люди закрывают глаза; на «сотню» — счётчик
   из грибков 1 → 100 «1951–1962»; на «крыш» — Том чокается коктейлем с туристами. */
(() => {
  const L = VLC.ink, GR = 1560, BX = 760;
  EV.at_near = wtk('s6', 'рядом'); EV.at_boom = wtk('s6', 'взорвали'); EV.at_100 = wtk('s6', 'сотню'); EV.at_roof = wtk('s6', 'крыш.');
  KEYW.push('бомб', 'крыш.');
  SHAKES.push([EV.at_boom + 0.1, 0.6, 16]);
  const bk = t => clamp((t - EV.at_boom) / 1.4), fl = t => t > EV.at_boom ? Math.max(0, 1 - (t - EV.at_boom) / 0.6) : 0;
  function sky(t) { const b = bk(t); vgrad(-900, 1300, [lerpC('#1a2a5a', '#5a3a6a', b), lerpC('#4a4a8a', '#e88a7a', b), lerpC('#d8907a', '#ffd0a0', b)], 1);
    if (t > EV.at_boom - 0.05) { glow(BX, 1150, 600, 'rgba(255,230,180,1)', 0.5 * fl(t) + 0.15); } mountainsV(1170, t, { col: lerpC('#3a2a4a', '#8a4a4a', b), colD: '#2a1a2a' });
    if (t > EV.at_boom - 0.05) mushroom(BX, 1150, 0.85, b, t, { cap: '#f0b0a0', stem: '#e8a090' }); }
  function desert(t) { sandGround(1260, t, { col: lerpC('#6a5a6a', '#d8a080', bk(t)), seed: 7 }); for (let i = 0; i < 6; i++) joshua(-300 + i * 320, 1300, 0.6, t, i); for (let i = 0; i < 5; i++) { push(-200 + i * 380, 1290, 0.5); rect(-60, -80, 120, 80, { wash: '#6a5a5a', washA: 1, w: 1.6, col: L }); rect(-20, -50, 40, 30, { wash: '#ffd890', washA: 1, line: false }); pop(); } depthFog('#d8a8a8', 0.08); }
  function roof(t) {                                                 // крыша: перила, бар, шезлонги, туристы, вывеска
    rect(-900, 1380, 2900, 900, { wash: '#c8b8a8', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) pencil([[-800 + q * 180, 1380], [-860 + q * 180, 2300]], { w: 1.4, col: '#a89888', pass2: false });
    pencil([[-900, 1300], [2000, 1300]], { w: 8, col: '#e8e0d0', pass2: false }); for (let q = 0; q < 30; q++) pencil([[-880 + q * 100, 1300], [-880 + q * 100, 1390]], { w: 5, col: '#e8e0d0', pass2: false }); pencil([[-900, 1388], [2000, 1388]], { w: 6, col: '#a89888', pass2: false });
    push(1040, 1420, 1); neon(0, -330, 340, 90, 'ATOMIC VIEW', VLC.cyan, t, 1, { font: 'Osw' }); pencil([[-100, -280], [-100, -40]], { w: 6, col: '#3a3a3a', pass2: false }); pencil([[100, -280], [100, -40]], { w: 6, col: '#3a3a3a', pass2: false });
    rect(-180, -110, 360, 110, { wash: '#8a3a4a', washA: 1, w: 2, col: L }); rect(-190, -124, 380, 20, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) { push(-150 + q * 56, -128, 1); poly([[-14, -40], [14, -40], [2, -12], [-2, -12]], { wash: ['#e8c040', '#e83a5a', '#4ad0d8'][q % 3], washA: 0.8, w: 1.2, col: L }); pencil([[0, -12], [0, 0]], { w: 2, col: '#e8e0d0', pass2: false }); pop(); } pop();
    for (let q = 0; q < 4; q++) { push(-280 + q * 240, 1520, 0.9); pencil([[-90, 0], [70, -30], [110, -90]], { w: 8, col: '#f4f0e8', pass2: false }); for (let s2 = 0; s2 < 5; s2++) pencil([[-80 + s2 * 34, -4 - s2 * 6], [-80 + s2 * 34, 6 - s2 * 6]], { w: 4, col: ['#e8283a', '#2a6ad8'][q % 2], pass2: false }); pop(); }
    const P = [[-120, '#e83a5a', 1], [140, '#f4f0e8', 0], [600, '#2a6ad8', 1], [860, '#ffc83a', 0], [1240, '#2a2a3a', 1], [360, '#4a8a6a', 0]];
    P.forEach(([x, c, lng], i) => { const cover = t > EV.at_boom && t < EV.at_boom + 0.7; human(x, 1470 + (i % 2) * 30, 0.75, t, { body: c, hat: i % 2 ? 'brim' : 'scarf', hatCol: i % 2 ? '#f4f0e8' : '#e8283a', long: lng || undefined, legs: '#2a2a36', armR: cover ? 'up' : (t > EV.at_roof && i % 2 === 0 ? 'up' : 'hold'), prop: i === 3 ? 'camera' : undefined, seed: 38600 + i, face: cover ? 'shock' : (t > EV.at_boom ? 'grin' : 'smile'), flip: x > 500 ? -1 : 1 });
      rect(x - 30, 1350 + (i % 2) * 30 - 330 * 0.75 + 50, 60, 12, { wash: '#141014', washA: 1, line: false }); });
    human(480, 1520, 0.8, t, { body: '#f4f0e8', bodyD: '#a8a098', legs: '#1a1a1a', armR: 'hold', seed: 38610, face: 'smile', flip: -1 }); ell(520, 1290, 50, 10, { wash: '#c8c8c8', washA: 1, w: 1.4, col: L });
  }
  function floor_(t) { lightPool(BX, GR + 40, 1000, 200, 'rgba(255,210,160,1)', 0.3 * bk(t) + 0.3 * fl(t)); castShadow(330, GR + 150, 100, 500, 0.6, 0.35 * (t > EV.at_boom ? 1 : 0.3));
    for (let q = 0; q < 3; q++) { push(-180 + q * 70, GR + 320, 1); rect(-14, -50, 28, 50, { wash: ['#3a6a3a', '#c8c0b0', '#6a3a1a'][q], washA: 0.9, w: 1.4, col: L }); pop(); }
    push(700, GR + 330, 1); ell(0, -20, 90, 30, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); pencil([[0, -20], [0, 60]], { w: 6, col: '#3a3a3a', pass2: false }); ell(-30, -36, 14, 10, { wash: '#e8c040', washA: 0.9, w: 1, col: L }); pop(); }
  function hud(t) {
    if (t > EV.at_near - 0.1 && t < EV.at_100) { const k = popK(t, EV.at_near - 0.1, 0.3); push(720, 1060, 0.85 * k, 0.03); rect(-220, -100, 440, 200, { wash: '#f4ecd8', washA: 1, w: 3, col: L });
      ell(-130, 20, 30, 30, { wash: '#ffd24a', washA: 1, w: 2, col: L }); txt('ПОЛИГОН', -130, -50, 28, { col: L, font: 'Osw' }); ell(130, 20, 16, 16, { wash: VLC.pink, washA: 1, w: 2, col: L }); txt('ВЕГАС', 130, -40, 28, { col: L, font: 'Osw' });
      pencil([[-96, 20], [110, 20]], { w: 5, col: VLC.red, pass2: false, gap: true }); txt('105 КМ', 0, 70, 40, { col: VLC.red, font: 'Osw' }); pop(); }
    if (t > EV.at_100 - 0.1) { const k = popK(t, EV.at_100 - 0.1, 0.3), n = Math.max(1, Math.round(100 * sm(clamp((t - EV.at_100) / 0.9)))); push(700, 1080, 0.85 * k, -0.03);
      rect(-240, -120, 480, 240, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VLC.gold }); for (let q = 0; q < Math.min(20, Math.ceil(n / 5)); q++) { const cx = -200 + (q % 10) * 44, cy = -70 + Math.floor(q / 10) * 50; ell(cx, cy - 10, 16, 10, { wash: '#f0b0a0', washA: 1, w: 1, col: L }); pencil([[cx, cy - 2], [cx, cy + 16]], { w: 5, col: '#e8a090', pass2: false }); }
      txt('ВЗРЫВОВ: ' + n, 0, 52, 46, { col: VLC.gold, font: 'Osw' }); txt('1951 – 1962', 0, 96, 26, { col: '#f4e8d0', font: 'Osw' }); pop(); } }
  function front(t) { push(-250, 1000, 1); pencil([[0, 1300], [0, -700]], { w: 22, col: '#2a1a2a', pass2: false }); poly([[-200, -700], [0, -860], [260, -700]], { wash: '#e8283a', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) pencil([[-180 + q * 74, -700], [0, -860]], { w: 1.4, col: '#f4f0e8', pass2: false }); pop(); }
  function extras(t) {                                              // фотограф со штативом, тележка коктейлей, бинокли, шезлонги вдали
    push(1100, 1480, 0.9); for (const d of [-40, 0, 40]) pencil([[0, -200], [d, 0]], { w: 4, col: '#3a3a3a', pass2: false }); rect(-50, -260, 100, 70, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(50, -226, 26, 26, { wash: '#4a6a8a', washA: 1, w: 2, col: L }); if (t > EV.at_boom && t < EV.at_boom + 0.15) glow(50, -226, 60, 'rgba(255,255,255,1)', 0.6); pop();
    human(1180, 1500, 0.74, t, { body: '#5a4a3a', hat: 'brim', hatCol: '#3a2a1a', legs: '#2a2a2a', armR: 'hold', seed: 38620, face: 'calm', flip: -1 });
    push(-420, 1520, 0.9); rect(-80, -90, 160, 70, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); for (const d of [-60, 60]) ell(d, -10, 18, 18, { wash: '#2a2a2a', washA: 1, line: false }); for (let q = 0; q < 5; q++) { rect(-66 + q * 28, -126, 16, 36, { wash: ['#e8c040', '#e83a5a', '#4ad0d8', '#f4f0e8', '#3a6a3a'][q], washA: 0.85, w: 1, col: L }); } pop();
    for (let q = 0; q < 3; q++) { human(-60 + q * 260, 1340, 0.5, t, { body: ['#e8b030', '#2a6ad8', '#e83a5a'][q], hat: 'brim', hatCol: '#f4f0e8', legs: '#2a2a36', armR: 'up', prop: 'binoc', seed: 38630 + q, face: t > EV.at_boom ? 'shock' : 'smile' }); }
    for (let q = 0; q < 6; q++) pencil([[-700 + q * 300, 1300], [-660 + q * 300, 1300 - 30]], { w: 3, col: '#e8283a', pass2: false });
  }
  WORLD.atomic = (t, u, cat) => { lay(40, () => sky(t)); lay(16, () => desert(t)); lay(3, () => roof(t)); lay(1, () => { floor_(t); cat(); }); lay(2.0, () => extras(t)); lay(0.62, () => front(t));
    if (fl(t) > 0) screenFill('#fff8e8', 0.85 * fl(t) * fl(t), 'lighter'); };
  DIR.atomic = {
    outfit: 'tux', light: { side: 1, rim: '#ffd0a0' }, grade: ['#2a1a2a', 0.05], hud,
    act: () => [[S0.atomic, 'smug'], [EV.at_near, 'suspicious'], [EV.at_boom, 'shock'], [EV.at_100, 'awe'], [EV.at_roof, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 150, s: 1.0, prop: 'goblet', hand: t > EV.at_roof ? [200, -420] : [180, -300], look: [0.9, -0.4], squash: t > EV.at_boom && t < EV.at_boom + 0.3 ? 0.08 : 0, squint: t > EV.at_boom && t < EV.at_boom + 0.8 }),
    cam: () => [[S0.atomic, 560, 1170, 0.04], [EV.at_near, 600, 1150, 0.02], [EV.at_boom, 640, 1000, -0.08, 'x'], [EV.at_100, 600, 1120, 0.0], [EV.at_roof, 560, 1170, 0.06], [S1.atomic, 560, 1170, 0.08]]
  };
  TRANS_IN.atomic = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); whiteOut(Math.sin(e * Math.PI) * 0.9, '255,246,225'); } };
})();
