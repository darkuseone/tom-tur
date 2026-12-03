/* 041 — сцена `capital` (s3): «В восемьсот шестьдесят восьмом сюда переехал император, и Эдо стал Токио — «Восточной столицей».»
   1868, въезд императорской процессии в Эдо: паланкин под балдахином, носильщики, охрана в смешанной форме (кимоно и мундиры), толпа кланяется,
   ворота замка, новая каменная кладка, флажки, первые фонари. Главный свет — зимнее солнце сбоку, длинные тени, золото на паланкине.
   На «император» процессия входит в ворота; на «Токио» вывеска «江戸» сменяется на «東京» с подписью «ТОКИО = ВОСТОЧНАЯ СТОЛИЦА»;
   Том кланяется и разворачивает свиток. */
(() => {
  const L = TKC.ink, GR = 1560, SUN = [980, 480];
  EV.cp_emp = wtk('s3', 'император,'); EV.cp_tokyo = wtk('s3', 'Токио'); EV.cp_east = wtk('s3', '«Восточной');
  KEYW.push('император,', 'столицей».');
  const proc = t => sm(clamp((t - EV.cp_emp + 0.8) / 2.4));
  function sky(t) { vgrad(-900, 1300, ['#5a7ab8', '#b8c8e0', '#f0e8d8'], 1); glow(SUN[0], SUN[1], 180, 'rgba(255,240,210,1)', 0.35); ell(SUN[0], SUN[1], 50, 50, { wash: '#fff8e8', washA: 1, line: false }); fuji(200, 1080, 0.7, t); }
  function gate(t) {                                                 // стены замка, ворота, ров, деревья
    rect(-900, 1000, 2900, 220, { wash: '#8a8a84', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) pencil([[-900, 1020 + q * 26], [2000, 1020 + q * 26]], { w: 1.4, col: '#6a6a64', pass2: false });
    push(560, 1000, 1); rect(-200, -220, 400, 220, { wash: '#f4f0e6', washA: 1, w: 2, col: L }); poly([[-260, -220], [-200, -290], [200, -290], [260, -220]], { wash: '#2e3a3a', washA: 1, w: 2, col: L }); rect(-90, -150, 180, 150, { wash: '#2a1a14', washA: 1, w: 2, col: L });
    rect(-120, -270, 240, 54, { wash: '#1a1a1a', washA: 1, w: 2, col: TKC.gold }); txt(t > EV.cp_tokyo ? 'TOKYO' : 'EDO', 0, -238, 40, { col: TKC.gold, font: 'Osw' }); pop();
    rect(-900, 1220, 2900, 50, { wash: TKC.sea, washA: 1, w: 1.4, col: L }); for (let i = 0; i < 6; i++) { push(-400 + i * 300 + (i > 2 ? 200 : 0), 1000, 0.8); line([[0, 0], [10, -120], [-20, -200]], { w: 12, col: '#4a2e22', pass2: false }); for (let q = 0; q < 5; q++) ell(-20 + (q - 2) * 40, -210 - (q % 2) * 30, 60, 30, { wash: TKC.pine, washA: 1, w: 1.2, col: L }); pop(); }
    depthFog('#e8e8f0', 0.06); }
  function procession(t) {                                           // процессия: охрана, знамёна, паланкин, носильщики, толпа кланяется
    const x0 = lerp(1600, 300, proc(t));
    for (let q = 0; q < 4; q++) human(x0 + q * 120, 1300, 0.7, t, { body: q % 2 ? '#1a2a4a' : '#2a2a2a', hat: q % 2 ? 'police' : 'topknot', hatCol: '#1a1a1a', legs: '#2a2a3a', armR: 'hold', prop: q % 2 ? 'spear' : 'sword', seed: 41300 + q, walk: proc(t) < 1 ? t * 6 : 0, face: 'calm', flip: -1 });
    push(x0 + 640, 1300, 0.8); pencil([[-280, -170], [280, -170]], { w: 10, col: TKC.woodD, pass2: false }); rect(-110, -320, 220, 160, { wash: '#2a1a14', washA: 1, w: 2, col: TKC.gold }); poly([[-140, -320], [0, -380], [140, -320]], { wash: TKC.gold, washA: 1, w: 2, col: L }); rect(-60, -290, 120, 100, { wash: '#f4e8c8', washA: 0.8, w: 1.4, col: TKC.gold });
      for (const d of [-230, -150, 150, 230]) human(d, 0, 1, t, { body: '#f4f0e8', hat: 'straw', hatCol: '#d8b878', legs: '#4a3a2a', armR: 'up', seed: 41310 + Math.abs(d), walk: proc(t) < 1 ? t * 6 : 0, face: 'calm', flip: -1 }); pop();
    for (let q = 0; q < 3; q++) { push(x0 + 1100 + q * 70, 1300, 0.7); pencil([[0, 0], [0, -380]], { w: 5, col: TKC.woodD, pass2: false }); rect(0, -380, 60, 140, { wash: ['#f4f0e8', TKC.cin, '#f4f0e8'][q], washA: 1, w: 1.4, col: L }); pop(); }
    for (let q = 0; q < 7; q++) { const x = -500 + q * 140; push(x, 1340, 0.62); human(0, 0, 1, t, { body: ['#3a4a6a', '#8a3a2a', '#5a5a3a', '#6a4a6a', '#4a4a4a', '#e8e0d0', '#2a5a4a'][q], hat: q % 2 ? 'scarf' : 'topknot', hatCol: '#e8e0d0', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 41320 + q, face: 'calm', look: [0, 1] }); pop(); }
  }
  function ground(t) { rect(-900, GR - 40, 2900, 900, { wash: '#c8b898', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) for (let r = 0; r < 6; r++) rect(-700 + q * 140 + (r % 2) * 70, GR - 30 + r * 70, 130, 62, { wash: (q + r) % 3 ? '#d4c4a4' : '#b8a888', washA: 1, w: 1, col: '#a89878' });
    for (let q = 0; q < 3; q++) lantern(-100 + q * 500, GR - 160, 1.1, t, q % 2 ? TKC.paper : TKC.cin);
    castShadow(330, GR + 120, 100, 600, -0.6, 0.32); lightPool(SUN[0] - 300, GR + 60, 800, 140, 'rgba(255,240,210,1)', 0.2); }
  function hud(t) { if (t < EV.cp_tokyo - 0.1) return; const k = popK(t, EV.cp_tokyo - 0.1, 0.3); push(720, 1060, 0.85 * k, -0.03); rect(-240, -100, 480, 200, { wash: TKC.paper, washA: 1, w: 3, col: L });
    txt('ЭДО', -110, -40, 52, { col: '#8a8a8a', font: 'Osw' }); pencil([[-180, -40], [-40, -40]], { w: 6, col: TKC.cin, pass2: false }); txt('→ ТОКИО', 80, -40, 52, { col: TKC.cin, font: 'Osw' }); if (t > EV.cp_east - 0.1) txt('= ВОСТОЧНАЯ СТОЛИЦА', 0, 50, 34, { col: L, font: 'Osw' }); pop(); }
  function front(t) { push(-250, 2100, 1.2); for (let q = 0; q < 6; q++) ell(-40 + (q % 3) * 60, -600 - Math.floor(q / 3) * 100, 120, 80, { wash: TKC.pine, washA: 1, w: 1.4, col: L }); pencil([[0, 0], [20, -560]], { w: 30, col: '#4a2e22', pass2: false }); pop(); }
  function extras(t) {                                               // вельможи на конях, знаменосцы, телохранители, торговка с детьми, собака
    for (let q = 0; q < 2; q++) { const x = lerp(1700, 700, proc(t)) + q * 260; push(x, 1480, 0.8); blob([[-100, 0], [-90, -90], [70, -100], [100, -50], [90, 0]], { wash: q ? '#f4f0e8' : '#3a2a1a', washA: 1, w: 2, col: L }); ell(120, -120, 36, 28, { wash: q ? '#f4f0e8' : '#3a2a1a', washA: 1, w: 2, col: L }); for (const d of [-80, -50, 50, 80]) pencil([[d, 0], [d + Math.sin(t * 8 + d) * 8, 80]], { w: 7, col: '#2a1a10', pass2: false });
      human(0, -90, 0.9, t, { body: '#1a2a4a', hat: 'police', hatCol: '#1a1a1a', legs: '#2a2a3a', armR: 'hold', seed: 41340 + q, face: 'calm', flip: -1 }); pop(); }
    for (let q = 0; q < 3; q++) human(-250 + q * 150, 1600, 0.72, t, { body: ['#6a4a6a', '#3a5a4a', '#8a3a2a'][q], hat: q === 1 ? 'scarf' : 'topknot', hatCol: '#e8e0d0', long: q === 1 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 41350 + q, face: 'awe', look: [0.6, -0.2] });
    human(-40, 1640, 0.5, t, { body: '#c83a3a', legs: '#2a2a2a', armR: 'wave', seed: 41356, face: 'grin' }); human(40, 1640, 0.5, t, { body: '#3a6ac8', legs: '#2a2a2a', armR: 'up', seed: 41357, face: 'grin' });
    push(1100, 1640, 0.7); blob([[-40, 0], [-30, -30], [30, -34], [44, -14], [34, 2]], { wash: '#d8b878', washA: 1, w: 1.4, col: L }); ell(44, -40, 16, 14, { wash: '#d8b878', washA: 1, w: 1.2, col: L }); pop();
    for (let q = 0; q < 3; q++) { push(700 + q * 180, 1460, 0.8); pencil([[0, 0], [0, -320]], { w: 5, col: TKC.woodD, pass2: false }); rect(0, -320, 70, 160, { wash: q % 2 ? TKC.cin : '#f4f0e8', washA: 1, w: 1.6, col: L }); pop(); } }
  function fg(t) {                                                   // передний план: кланяющиеся горожане спиной к нам, фонарь, гравий, корзина
    for (let q = 0; q < 3; q++) { push(700 + q * 200, 2090, 1.05); human(0, 0, 1, t, { body: ['#3a4a6a', '#5a3a2a', '#2a5a4a'][q], hat: q % 2 ? 'scarf' : 'topknot', hatCol: '#e8e0d0', legs: '#2a2a2a', armR: 'hold', seed: 41360 + q, face: 'calm', flip: -1 }); pop(); }
    push(-60, 1980, 1.2); rect(-70, -60, 140, 60, { wash: '#c8a868', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) ell(-45 + q * 30, -66, 14, 10, { wash: ['#e8b030', '#c83a2a', '#8ab04a'][q % 3], washA: 1, w: 1, col: L }); pop();
    const r = rng(41370); for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(90,70,50,0.35)'; ctx.fillRect(r() * 1600 - 300, 1880 + r() * 160, 8, 5); } }
  WORLD.capital = (t, u, cat) => { lay(40, () => sky(t)); lay(9, () => gate(t)); lay(3.2, () => procession(t)); lay(2, () => extras(t)); lay(1, () => { ground(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); lay(2.4, () => motes(14, [-100, 600, 1200, 1600], '#f4f0e8', t, 41330, { sp: 2, vx: 2, sz: 3, a: 0.4, wob: 8 })); };
  DIR.capital = {
    outfit: 'kimonoTK', light: { side: 1, rim: '#ffe8c0' }, grade: ['#2a2a3a', 0.05], hud,
    act: () => [[S0.capital, 'neutral'], [EV.cp_emp, 'awe'], [EV.cp_tokyo, 'proud'], [EV.cp_east, 'smug']],
    pose: (t, u, b) => { const bow = t > EV.cp_emp && t < EV.cp_tokyo; return Object.assign(b, { x: 300, y: GR + 120, s: 1.0, tilt: bow ? 0.18 : 0, nod: bow ? 0.3 : 0, prop: t > EV.cp_tokyo ? 'scroll' : undefined, hand: t > EV.cp_tokyo ? [200, -340] : [160, -260], look: [0.8, -0.2] }); },
    cam: () => [[S0.capital, 560, 1120, -0.02], [EV.cp_emp, 640, 1100, 0.02, 'x'], [EV.cp_tokyo, 560, 1080, 0.0], [S1.capital, 560, 1080, 0.02]]
  };
  TRANS_IN.capital = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); for (const d of [-1, 1]) { const x = d < 0 ? lerp(-W / 2, 0, a) : lerp(W, W / 2, a); rect(x, 0, W / 2, H, { wash: TKC.paper, washA: 1, w: 4, col: TKC.ink }); for (let q = 0; q < 4; q++) pencil([[x + q * 135, 0], [x + q * 135, H]], { w: 6, col: TKC.wood, pass2: false }); for (let q = 0; q < 8; q++) pencil([[x, q * 240], [x + W / 2, q * 240]], { w: 6, col: TKC.wood, pass2: false }); } }); } };
})();
