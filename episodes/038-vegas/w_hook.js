/* 038 — сцена `hook`. 0–1,25 с: глобус — Невада, полигон и Вегас рядом (пунктир), плашка «ПУСТЫНЯ» → наезд → облака →
   Стрип перед рассветом: башни казино в неоне, знак «Welcome to Fabulous Las Vegas», машины со следами фар, туристы.
   Главный свет — неон (розовый и бирюза), второй — фиолетовое небо. На «Мафия» справа выезжает картонный гангстер со штампом «МАФИЯ?»;
   Том стучит по нему — тот качается; на «атомную бомбу» на горизонте вспышка и растёт гриб, кадр белеет, тряска. Планы — window.LQ (петля). */
(() => {
  const G1 = 1.25, L = VLC.ink, GR = 1560;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_mafia = wtk('h1', 'Мафия'); EV.hk_check = wtk('h1', 'проверил'); EV.hk_bomb = wtk('h1', 'бомбу.'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('Вегас?', 'бомбу.');
  SHAKES.push([EV.hk_bomb + 0.15, 0.5, 14]);
  const bk = t => clamp((t - EV.hk_bomb + 0.05) / 0.9);
  function sky(t) { vgrad(-900, 1300, ['#140a3a', '#3a1a6a', '#a83a8a', '#f08a6a'], 1); const r = rng(38020); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(255,250,240,0.7)'; ctx.fillRect(r() * 1600 - 260, r() * 700 - 300, 3, 3); }
    mountainsV(1060, t, { col: '#5a2a5a', colD: '#3a1a3a' }); }
  function skyline(t) {                                              // башни казино, Сфера, телебашня
    const T = [[-300, 520, '#2a2a5a'], [-120, 700, '#3a1a4a'], [80, 600, '#2a3a5a'], [300, 820, '#1a2a4a'], [560, 640, '#3a2a5a'], [760, 760, '#2a1a3a'], [980, 560, '#1a3a4a'], [1180, 680, '#3a1a4a']];
    T.forEach(([x, h, c], i) => { rect(x, 1200 - h, 170, h, { wash: c, washA: 1, w: 2, col: L }); windows(x + 14, 1200 - h + 30, 142, h - 60, 5, Math.floor(h / 40), 38030 + i, 0.55, i % 2 ? '#ff8ac8' : '#ffd890', '#1a1028', 1); rect(x, 1200 - h - 14, 170, 14, { wash: i % 2 ? VLC.pink : VLC.cyan, washA: 1, line: false }); });
    push(1000, 1200, 1); ell(0, -240, 230, 230, { wash: '#1a1a3a', washA: 1, w: 3, col: L }); ctx.save(); ctx.beginPath(); ctx.arc(0, -240, 226, 0, 6.283); ctx.clip(); vgrad(-470, -10, ['#f8f4f0', '#e0e8f0'], 1); ell(0, -240, 110, 110, { wash: '#4a8ad8', washA: 1, w: 3, col: L }); ell(0, -240, 52, 52, { wash: '#141014', washA: 1, line: false }); ell(-20, -260, 16, 16, { wash: '#ffffff', washA: 1, line: false }); ctx.restore(); pop();
    if (t > EV.hk_bomb - 0.05 && t < S1.hook) mushroom(260, 1200, 0.75, bk(t), t, { cap: '#f0a0a0', stem: '#d89090' });
    depthFog('#6a3a8a', 0.08); }
  function street(t) {                                               // фасады казино у дороги, дорога со следами фар
    casino(-520, 1360, 360, 380, 'CASINO', VLC.pink, t, { seed: 1 }); casino(560, 1360, 420, 420, 'JACKPOT', VLC.cyan, t, { seed: 2, flick: 1 }); casino(1060, 1360, 320, 360, 'SLOTS', VLC.gold, t, { seed: 3 });
    for (let i = 0; i < 6; i++) { const x = -300 + i * 300; pencil([[x, 1360], [x, 1060]], { w: 6, col: '#2a2a3a', pass2: false }); ell(x, 1050, 18, 30, { wash: '#2a8a4a', washA: 1, w: 1, col: L }); for (let q = 0; q < 5; q++) line([[x, 1050], [x + Math.cos(q * 1.3) * 70, 1030 + Math.sin(q) * 20]], { w: 6, col: '#2a7a3a', pass2: false }); }
    rect(-900, 1380, 2900, 200, { wash: '#2a2430', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) rect(-800 + q * 240, 1474, 120, 10, { wash: '#f4f0e0', washA: 0.8, line: false });
    for (let c = 0; c < 4; c++) { const dir = c % 2 ? -1 : 1, x = ((t * (300 + c * 60) * dir + c * 700) % 2600 + 2600) % 2600 - 800, y = 1430 + (c % 2) * 90; pencil([[x - dir * 600, y], [x, y]], { w: 6, col: dir > 0 ? '#ff4a4a' : '#ffffd0', a: 0.6, pass2: false });
      push(x, y, 0.8, 0, dir); blob([[-110, 0], [-100, -40], [-40, -70], [50, -70], [100, -40], [110, 0]], { wash: ['#e8283a', '#f4f0e8', '#2a6ad8', '#ffc83a'][c], washA: 1, w: 2, col: L }); for (const d of [-60, 60]) ell(d, 4, 22, 22, { wash: '#141014', washA: 1, line: false }); pop(); }
  }
  function sidewalk(t) {                                             // тротуар, туристы, знак, гангстер-картонка
    rect(-900, GR, 2900, 900, { wash: '#8a7a8a', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-700 + q * 170, GR], [-760 + q * 170, 2400]], { w: 1.4, col: '#6a5a6a', pass2: false }); pencil([[-900, GR + 4], [2000, GR + 4]], { w: 8, col: '#c8b8c8', pass2: false });
    lightPool(700, GR + 60, 800, 120, 'rgba(255,90,170,1)', 0.25); lightPool(200, GR + 80, 500, 100, 'rgba(40,230,240,1)', 0.18);
    welcome(860, GR - 20, 0.75, t);
    const P = [[60, '#ffc83a', 'up', 'phone', 'brim'], [180, '#2a6ad8', 'hold'], [1060, '#e8283a', 'wave', null, 'cap'], [1180, '#3a3a4a', 'hold', 'phone'], [-140, '#4a8a6a', 'swing', null, 'cap']];
    P.forEach(([x, c, a, pr, h], i) => human(x, GR + 20, 0.8, t, { body: c, hat: h || undefined, hatCol: '#f4f0e8', legs: '#2a2a36', armR: t > EV.hk_bomb + 0.2 && i < 3 ? 'up' : a, prop: pr || undefined, seed: 38040 + i, face: t > EV.hk_bomb ? 'shock' : 'smile', flip: x > 600 ? -1 : 1 }));
    if (t > EV.hk_mafia - 0.15) { const k = sm(clamp((t - EV.hk_mafia + 0.15) / 0.3)), wob = t > EV.hk_check && t < EV.hk_check + 0.8 ? Math.sin((t - EV.hk_check) * 18) * 0.12 * (1 - (t - EV.hk_check) / 0.8) : 0;
      push(lerp(1500, 620, k), GR + 30, 1, wob); rect(-14, -20, 28, 30, { wash: '#8a6a3a', washA: 1, w: 1.6, col: L }); human(0, 0, 1.0, t, { body: '#2a2a32', bodyD: '#141418', hat: 'brim', hatCol: '#1a1a1e', legs: '#2a2a32', armR: 'hold', prop: 'stick', seed: 38050, face: 'calm', flip: -1 });
      for (let q = 0; q < 4; q++) pencil([[-40 + q * 22, -300], [-40 + q * 22, -140]], { w: 1.2, col: '#6a6a7a', pass2: false });
      push(-60, -420, popK(t, EV.hk_mafia, 0.3), -0.1); rect(-120, -36, 240, 72, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: VLC.red }); txt('МАФИЯ?', 0, 4, 52, { col: VLC.red, font: 'Osw' }); pop(); pop(); }
    slot(1080, GR + 160, 1.0, t, 1); slot(1220, GR + 170, 1.0, t, 2);
    push(-160, GR + 220, 1); rect(-50, -140, 100, 140, { wash: '#2a6ad8', washA: 1, w: 2, col: L }); rect(-40, -120, 80, 50, { wash: '#f4f0e8', washA: 1, w: 1.2, col: L }); txt('NEWS', 0, -94, 22, { col: L, font: 'Osw' }); pop();
    push(520, GR + 230, 1); rect(-40, -110, 80, 110, { wash: '#3a3a44', washA: 1, w: 2, col: L }); ell(0, -112, 44, 12, { wash: '#4a4a54', washA: 1, w: 1.4, col: L }); pop();
    for (let i = 0; i < 6; i++) chip(-60 + i * 110, GR + 320 + (i % 2) * 40, 26, [VLC.red, '#2a6ad8', VLC.green, '#141014'][i % 4], i);
    card(260, GR + 360, 1, 0.3, 'A', '♠'); card(330, GR + 380, 1, -0.2, '7', '♥'); card(700, GR + 340, 1, 0.5, 'K', '♦');
    push(760, GR + 250, 1); rect(-30, -90, 60, 90, { wash: VLC.red, washA: 1, w: 2, col: L }); ell(0, -92, 30, 14, { wash: VLC.red, washA: 1, w: 1.4, col: L }); for (const d of [-1, 1]) rect(d * 30 - (d < 0 ? 16 : 0), -60, 16, 20, { wash: VLC.red, washA: 1, w: 1.2, col: L }); pop();
    castShadow(330, GR + 120, 100, 500, 0.4, 0.3);
  }
  function front(t) { push(-260, 900, 1); pencil([[0, 1500], [0, -500]], { w: 22, col: '#1a1428', pass2: false }); rect(-40, -560, 220, 80, { wash: '#141018', washA: 1, w: 2, col: L }); txt('MOTEL', 70, -520, 46, { col: VLC.cyan, font: 'Osw' }); pop();
    for (let i = 0; i < 3; i++) chip(1240 + i * 30, 2000 - i * 30, 46, [VLC.red, '#2a6ad8', VLC.green][i], 0.2 * i); }
  window.LQ = { sky, skyline, street, sidewalk, front };
  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, LV_GLOBE))); return; }
    lay(40, () => sky(t)); lay(14, () => skyline(t)); lay(4, () => street(t)); lay(1, () => { sidewalk(t); cat(); }); lay(0.62, () => front(t));
    lay(2.2, () => motes(16, [-100, 600, 1200, 1500], '#ff8ac8', t, 38060, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
    if (t > EV.hk_bomb && t < EV.hk_bomb + 0.35) screenFill('#fff6e0', 0.75 * (1 - (t - EV.hk_bomb) / 0.35), 'lighter');
    GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieLV', light: { side: 1, rim: '#ff8ac8' }, grade: ['#2a0a3a', 0.05],
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_mafia, 'sideeye'], [EV.hk_check, 'smug'], [EV.hk_bomb, 'shock'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.8), knock = t > EV.hk_check - 0.1 && t < EV.hk_check + 0.4;
      return Object.assign(b, { x: lerp(-40, 330, sm(w1)), y: GR + 120, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: t > EV.hk_bomb && t < EV.hk_go ? [-0.6, -0.8] : [0.8, -0.2], hand: knock ? [230, -300 + Math.sin(t * 30) * 20] : (t > EV.hk_go ? [170, -360] : [160, -300]), squash: Math.abs(t - EV.hk_bomb - 0.15) < 0.12 ? 0.08 : 0, watchInHand: t > EV.hk_go, glow: t > EV.hk_go ? 0.5 : 0, tailUp: t > EV.hk_bomb }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 620, 1000, -0.1], [G1 + 0.8, 580, 1140, 0.0], [EV.hk_mafia, 620, 1160, 0.06, 'x'], [EV.hk_check, 600, 1180, 0.08], [EV.hk_bomb, 460, 1040, -0.06, 'x'], [EV.hk_go, 480, 1200, 0.12], [S1.hook, 480, 1220, 0.2]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.4, 540, 960, 1, null, 0, 0, -e * 1.2); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
