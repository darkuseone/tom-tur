/* 041 — сцена `hook`. 0–1,25 с: глобус — Япония, пунктир «Киото → Эдо», над Токио огонёк → наезд → облака →
   перекрёсток Сибуя ночью: неоновые вывески, экраны, толпа на «зебре», такси, поезд на эстакаде, Скайтри вдали.
   Главный свет — неон (розовый, бирюза) и экраны. На «Трижды» над небоскрёбами вспыхивают три штампа-пожара «1657 · 1923 · 1945»,
   на «дотла» город на миг становится пепельным силуэтом с огнём; на «вставал» башни вырастают обратно. Планы — window.TQ (петля). */
(() => {
  const G1 = 1.25, L = TKC.ink, GR = 1560;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_three = Math.max(G1 + 0.05, wtk('h1', 'Трижды')); EV.hk_ash = wtk('h1', 'дотла!'); EV.hk_rise = wtk('h1', 'вставал?'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('дотла!', 'вставал?');
  SHAKES.push([EV.hk_ash, 0.35, 8]);
  const ash = t => t > EV.hk_ash - 0.05 && t < EV.hk_rise + 0.3 ? sm(clamp((t - EV.hk_ash + 0.05) / 0.3)) * (1 - sm(clamp((t - EV.hk_rise) / 0.4))) : 0;
  function sky(t) { vgrad(-900, 1300, ['#0a0a2a', '#2a1a4a', '#5a2a5a'], 1); const r = rng(41010); for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,250,240,0.5)'; ctx.fillRect(r() * 1600 - 260, r() * 700 - 300, 3, 3); }
    push(1100, 1200, 0.9); pencil([[0, 0], [0, -1100]], { w: 22, col: '#c8d0d8', pass2: false }); for (let q = 0; q < 3; q++) ell(0, -700 - q * 160, 50 - q * 10, 16, { wash: '#a8b8c8', washA: 1, w: 1.4, col: L }); pencil([[0, -1100], [0, -1300]], { w: 6, col: '#c8d0d8', pass2: false }); ell(0, -1300, 8, 8, { wash: '#ff4a4a', washA: 1, line: false }); pop(); }
  function towers(t) {                                               // небоскрёбы с экранами и неоном; пепельный режим на «дотла»
    const a = ash(t), T = [[-460, 640], [-260, 760], [-60, 560], [140, 700], [560, 620], [760, 800], [960, 580], [1160, 700]];
    T.forEach(([x, h], i) => { const hh = h * (1 - a * 0.55); rect(x, 1300 - hh, 180, hh, { wash: lerpC(['#2a2a4a', '#3a2a5a', '#1a2a4a'][i % 3], '#3a3434', a), washA: 1, w: 2, col: L });
      if (a < 0.5) { windows(x + 14, 1300 - hh + 30, 152, hh - 60, 5, Math.floor(hh / 40), 41020 + i, 0.6, i % 2 ? '#ff8ac8' : '#ffd890', '#1a1028', 1); if (i % 2 === 0) { rect(x + 20, 1300 - hh + 60, 140, 90, { wash: ['#2ae0f0', '#ff3a9a', '#ffd24a'][i % 3], washA: 0.9, w: 1.4, col: L }); } }
      else for (let q = 0; q < 3; q++) { const fl = Math.sin(t * 12 + q + i) * 14; poly([[x + 20 + q * 50, 1300 - hh], [x + 40 + q * 50, 1300 - hh - 80 - fl], [x + 60 + q * 50, 1300 - hh]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } });
    if (a > 0) glow(540, 1100, 800, 'rgba(255,110,40,1)', 0.3 * a);
    for (let i = 0; i < 4; i++) { const x = -300 + i * 380; neon(x, 1060, 220, 70, ['SHIBUYA', 'RAMEN', 'KARAOKE', 'SUSHI'][i], [TKC.neonP, TKC.neonC, '#ffd24a', TKC.neonP][i], t, 1 - a, { font: 'Osw' }); }
    depthFog('#4a2a5a', 0.06); }
  function crossing(t) {                                             // перекрёсток: зебра, толпа, такси, поезд на эстакаде
    rect(-900, 1300, 2900, 260, { wash: '#2a2830', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) rect(-700 + q * 160, 1380, 90, 120, { wash: '#e8e8e8', washA: 0.85, line: false, rot: 0 });
    rect(-900, 1200, 2900, 30, { wash: '#6a6a70', washA: 1, w: 2, col: L }); const tx = ((t * 300) % 2800) - 900; push(tx, 1200, 0.5); rect(-500, -120, 1000, 110, { wash: '#a8d8a8', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) rect(-480 + q * 98, -106, 76, 50, { wash: '#ffe8b0', washA: 1, w: 1, col: L }); pop();
    for (let q = 0; q < 14; q++) { const ph = (t * 0.12 + q / 14) % 1, x = lerp(-500, 1500, q % 2 ? ph : 1 - ph); human(x, 1460 + (q % 3) * 30, 0.5, t, { body: ['#2a2a3a', '#e8e0d0', '#3a6ac8', '#e83a5a', '#4a4a4a'][q % 5], hat: q % 4 === 0 ? 'cap' : undefined, hatCol: '#1a1a1a', legs: '#1a1a24', armR: q % 3 ? 'swing' : 'hold', prop: q % 3 === 0 ? 'phone' : undefined, seed: 41030 + q, walk: t * 7, face: 'calm', flip: q % 2 ? 1 : -1 }); }
    for (let c = 0; c < 2; c++) { const x = ((t * (200 + c * 80) + c * 1100) % 2600) - 800; push(x, 1340, 0.55); blob([[-120, 0], [-110, -40], [-40, -70], [60, -70], [110, -40], [120, 0]], { wash: c ? '#2a2a2a' : '#e8c040', washA: 1, w: 2, col: L }); rect(-10, -90, 40, 20, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); pop(); }
  }
  function walk(t) {                                                 // тротуар: торговый автомат, фонари-тётин, велосипеды, кошка
    rect(-900, GR - 40, 2900, 900, { wash: '#5a5660', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) pencil([[-800 + q * 170, GR - 40], [-860 + q * 170, 2300]], { w: 1.4, col: '#4a4650', pass2: false });
    push(1060, GR + 120, 1); rect(-90, -320, 180, 320, { wash: '#e8e8ec', washA: 1, w: 2, col: L }); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rect(-74 + c * 38, -296 + r * 66, 30, 50, { wash: ['#e83a3a', '#2a8ad8', '#e8b030', '#2a8a4a'][(r + c) % 4], washA: 1, w: 1, col: L }); glow(0, -200, 140, 'rgba(220,240,255,1)', 0.25); pop();
    for (let q = 0; q < 3; q++) lantern(-160 + q * 130, GR - 220, 1, t);
    for (let q = 0; q < 2; q++) { push(640 + q * 110, GR + 200, 0.9); for (const d of [-50, 50]) pencil(ellPts(d, 0, 34, 34, 0, 0, 20), { w: 4, col: '#2a2a2a', pass2: false, gap: false }); line([[-50, 0], [0, -46], [50, 0]], { w: 4, col: ['#2a8a4a', '#e8b030'][q], pass2: false }); pop(); }
    push(-120, GR + 280, 1); blob([[-30, 0], [-20, -26], [20, -28], [34, -10], [24, 4]], { wash: '#f4f0e8', washA: 1, w: 1.4, col: L }); ell(34, -32, 14, 12, { wash: '#f4f0e8', washA: 1, w: 1.2, col: L }); pop();
    lightPool(540, GR + 80, 900, 160, 'rgba(255,90,170,1)', 0.22); castShadow(330, GR + 120, 100, 400, 0.2, 0.3);
  }
  function stamps(t) { if (t < EV.hk_three - 0.1 || t > EV.hk_go) return; [['1657', 260], ['1923', 540], ['1945', 820]].forEach(([y, x], i) => { const k = popK(t, EV.hk_three - 0.1 + i * 0.15, 0.25); if (k <= 0) return; push(x, 820, k, -0.08 + i * 0.08);
    rect(-110, -50, 220, 100, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: TKC.cin }); txt(y, 0, 6, 60, { col: TKC.cin, font: 'Osw' }); pop(); }); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -600]], { w: 14, col: '#2a2a2e', pass2: false }); lantern(30, -560, 1.4, t); pop(); push(1330, 1000, 1); rect(-100, -900, 200, 2300, { wash: '#1a1a2a', washA: 1, w: 2, col: L }); neon(0, -400, 160, 60, 'BAR', TKC.neonC, t, 1, { font: 'Osw' }); pop(); }
  window.TQ = { sky, towers, crossing, walk, front };
  function extras(t) {                                               // такси, кошка у автомата, прохожие с зонтами
    for (let c = 0; c < 2; c++) { const x = ((t * (240 + c * 80) + c * 900) % 2400) - 600; push(x, 1470, 0.7); blob([[-120, 0], [-110, -50], [-60, -90], [70, -90], [110, -50], [120, 0]], { wash: ['#e8b030', '#2a2a2a'][c], washA: 1, w: 2, col: L }); rect(-20, -110, 40, 20, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); for (const d of [-70, 70]) ell(d, -4, 24, 24, { wash: '#1a1a1a', washA: 1, line: false }); pop(); }
    push(1060, 1640, 0.6); blob([[-40, 0], [-30, -30], [30, -34], [44, -14], [34, 2]], { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); ell(44, -40, 16, 14, { wash: '#2a2a2a', washA: 1, w: 1.2, col: L }); pop();
    for (let q = 0; q < 2; q++) { const x = 560 + q * 200; push(x, 1300, 0.55); ell(0, -10, 80, 30, { wash: [TKC.neonP, TKC.neonC][q], washA: 0.9, w: 1.4, col: L }); pencil([[0, -10], [0, 60]], { w: 3, col: '#2a2a2a', pass2: false }); pop(); } }
  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, TK_GLOBE))); return; }
    lay(40, () => sky(t)); lay(10, () => towers(t)); lay(4, () => crossing(t)); lay(2.4, () => extras(t)); lay(1, () => { walk(t); cat(); }); lay(0.62, () => front(t));
    lay(2.2, () => motes(18, [-100, 600, 1200, 1500], ash(t) > 0.2 ? '#ff9a4a' : '#ff8ac8', t, 41040, { sp: ash(t) > 0.2 ? -20 : 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
    GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieTK', light: { side: 1, rim: '#ff8ac8' }, grade: ['#1a0a2a', 0.05], hud: t => stamps(t),
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_three, 'shock'], [EV.hk_ash, 'scared'], [EV.hk_rise, 'awe'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.8); return Object.assign(b, { x: lerp(-40, 320, sm(w1)), y: GR + 120, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: [0.6, -0.7], hand: t > EV.hk_go ? [170, -360] : [160, -300], squash: Math.abs(t - EV.hk_ash) < 0.12 ? 0.06 : 0, point: t > EV.hk_rise && t < EV.hk_go, watchInHand: t > EV.hk_go, glow: t > EV.hk_go ? 0.5 : 0, tailUp: t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 600, 980, -0.14], [G1 + 0.6, 580, 1060, -0.08], [EV.hk_ash, 560, 1000, -0.12, 'x'], [EV.hk_rise, 600, 1060, -0.04], [EV.hk_go, 480, 1160, 0.1], [S1.hook, 480, 1180, 0.18]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.4, 540, 960, 1, null, 0, 0, e * 1.0); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
