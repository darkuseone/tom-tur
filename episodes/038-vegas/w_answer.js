/* 038 — сцена `answer` (s7, ОТВЕТ): «Так кто построил Вегас? Вода, рельсы, плотина и закон. Мафия пришла на готовое.»
   Зал казино: люстры, ковёр с узором, ряды автоматов, игроки, крупье; в центре — гигантский автомат «КТО ПОСТРОИЛ ВЕГАС?».
   Главный свет — золотые люстры сверху + мигающие лампы автомата. На «кто» Том дёргает рычаг; барабаны останавливаются на словах:
   «Вода» (капля), «рельсы» (рельсы), «плотина» (дуга), «закон» (свиток) — EV.answer на «Вода»; табло «ДЖЕКПОТ!»;
   на «Мафия» картонный гангстер въезжает к накрытому столу с табличкой «ГОТОВО» — опоздал. */
(() => {
  const L = VLC.ink, GR = 1560;
  EV.an_pull = wtk('s7', 'кто'); EV.answer = wtk('s7', 'Вода,'); EV.an_rail = wtk('s7', 'рельсы,'); EV.an_dam = wtk('s7', 'плотина'); EV.an_law = wtk('s7', 'закон.'); EV.an_mafia = wtk('s7', 'Мафия'); EV.an_ready = wtk('s7', 'готовое.');
  KEYW.push('закон.', 'готовое.');
  const STOPS = () => [EV.answer, EV.an_rail, EV.an_dam, EV.an_law];
  function hall(t) {                                                 // стены, люстры, ряды автоматов, игроки
    vgrad(-900, 1500, ['#2a0a1a', '#5a1a2a', '#3a1018'], 1); for (let q = 0; q < 10; q++) rect(-700 + q * 260, 300, 20, 1100, { wash: VLC.goldD, washA: 0.8, line: false });
    for (let c = 0; c < 4; c++) { const x = -260 + c * 420, y = 380 + (c % 2) * 40; pencil([[x, 0], [x, y - 60]], { w: 3, col: VLC.goldD, pass2: false }); for (let q = 0; q < 3; q++) pencil(ellPts(x, y + q * 30, 120 - q * 30, 24 - q * 6, 0, 0, 24), { w: 5, col: VLC.gold, pass2: false, gap: false });
      for (let q = 0; q < 10; q++) { const a = q / 10 * 6.283; ell(x + Math.cos(a) * 110, y + Math.sin(a) * 22 + 10, 8, 14, { wash: '#fff0c0', washA: 1, line: false }); } glow(x, y + 20, 160, 'rgba(255,220,150,1)', 0.3); }
    for (let r = 0; r < 2; r++) for (let q = 0; q < 8; q++) { const x = -500 + q * 250 + r * 120; if (Math.abs(x - 560) < 300) continue; slot(x, 1300 + r * 60, 0.9 + r * 0.1, t, q + r); if ((q + r) % 2) human(x + 70, 1310 + r * 60, 0.62, t, { body: ['#e83a5a', '#2a6ad8', '#f4f0e8', '#3a3a44'][q % 4], hat: q % 3 ? undefined : 'brim', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'up', seed: 38700 + q + r * 10, face: 'grin', flip: -1 }); }
    depthFog('#5a1a2a', 0.06);
  }
  function machine(t) {                                              // гигантский автомат: барабаны с ответами, лампы, рычаг
    push(620, 1440, 1); rect(-300, -760, 600, 760, { wash: '#c8282a', washA: 1, w: 3, col: L }); rect(-320, -800, 640, 60, { wash: VLC.gold, washA: 1, w: 2, col: L }); txt('КТО ПОСТРОИЛ ВЕГАС?', 0, -768, 38, { col: L, font: 'Osw' });
    for (let q = 0; q < 22; q++) { const on = Math.sin(t * 10 - q) > 0; ell(-290 + q * 27.6, -730, 8, 8, { wash: on ? '#fff0a0' : '#8a6a2a', washA: 1, line: false }); }
    rect(-270, -660, 540, 300, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); const st = STOPS(), ic = ['drop', 'rail', 'dam', 'law'], lb = ['ВОДА', 'РЕЛЬСЫ', 'ПЛОТИНА', 'ЗАКОН'];
    for (let r = 0; r < 4; r++) { const x = -202 + r * 135, stopped = t > st[r], spin = t > EV.an_pull && !stopped; rect(x - 60, -650, 120, 280, { wash: stopped ? '#fff8e0' : '#e8e0d0', washA: 1, w: 1.6, col: L });
      if (spin) { for (let q = 0; q < 3; q++) { const y = -600 + ((t * 1400 + q * 100 + r * 40) % 300); pencil([[x - 40, y], [x + 40, y]], { w: 10, col: ['#e8283a', '#2a6ad8', VLC.gold][q], a: 0.6, pass2: false }); } }
      else if (stopped) { push(x, -540, popK(t, st[r], 0.25));
        if (ic[r] === 'drop') blob([[0, -60], [30, -10], [26, 20], [0, 34], [-26, 20], [-30, -10]], { wash: '#2a8ad8', washA: 1, w: 2, col: L });
        if (ic[r] === 'rail') { for (const d of [-20, 20]) pencil([[d, -60], [d, 40]], { w: 6, col: '#5a5a6a', pass2: false }); for (let q = 0; q < 5; q++) rect(-34, -56 + q * 22, 68, 8, { wash: '#8a5a32', washA: 1, line: false }); }
        if (ic[r] === 'dam') { shape([[-46, 40], [-40, -40], [0, -50], [40, -40], [46, 40]], { wash: '#b8ac98', washA: 1, w: 2, col: L }); rect(-50, -20, 20, 60, { wash: '#2a8ad8', washA: 1, line: false }); }
        if (ic[r] === 'law') { rect(-34, -50, 68, 90, { wash: '#f4ecd8', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-24, -30 + q * 18], [24, -30 + q * 18]], { w: 2, col: '#8a7a6a', pass2: false }); ell(16, 30, 12, 12, { wash: VLC.red, washA: 1, line: false }); }
        txt(lb[r], 0, 96, 26, { col: L, font: 'Osw' }); pop(); } }
    if (t > EV.an_law + 0.2) { const k = popK(t, EV.an_law + 0.2, 0.3); push(0, -300, k, -0.03); rect(-200, -46, 400, 92, { wash: VLC.gold, washA: 1, w: 3, col: L }); txt('ДЖЕКПОТ!', 0, 6, 64, { col: VLC.red, font: 'Osw' }); pop(); }
    const pull = t > EV.an_pull - 0.1 && t < EV.an_pull + 0.5 ? Math.sin((t - EV.an_pull + 0.1) / 0.6 * Math.PI) : 0; pencil([[-300, -400], [-370, -400 - 200 * (1 - pull) + 60 * pull]], { w: 14, col: '#c8c8c8', pass2: false }); ell(-370, -400 - 200 * (1 - pull) + 60 * pull, 30, 30, { wash: VLC.red, washA: 1, w: 2, col: L });
    rect(-120, -200, 240, 90, { wash: '#3a1a1a', washA: 1, w: 2, col: L }); if (t > EV.an_law + 0.2) for (let q = 0; q < 10; q++) { const k = clamp((t - EV.an_law - 0.2 - q * 0.06) / 0.5); if (k > 0) chip(-80 + (q % 5) * 40, -110 + k * 120, 22, [VLC.gold, VLC.red][q % 2], q); }
    pop();
  }
  function carpet(t) { rect(-900, GR + 20, 2900, 900, { wash: '#6a1a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) for (let r = 0; r < 6; r++) { const x = -700 + q * 180 + (r % 2) * 90, y = GR + 70 + r * 90; poly([[x, y - 30], [x + 40, y], [x, y + 30], [x - 40, y]], { wash: (q + r) % 2 ? VLC.gold : '#2a6a5a', washA: 0.7, line: false }); }
    lightPool(620, GR + 80, 700, 140, 'rgba(255,220,150,1)', 0.3); castShadow(300, GR + 150, 100, 400, 0.3, 0.3);
    if (t > EV.an_mafia - 0.2) { const k = sm(clamp((t - EV.an_mafia + 0.2) / 0.5)); push(980, GR + 180, 1); rect(-150, -110, 300, 20, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); for (const d of [-120, 120]) pencil([[d, -90], [d, 0]], { w: 8, col: '#4a2e18', pass2: false });
      blob([[-80, -130], [-70, -190], [0, -210], [70, -190], [80, -130]], { wash: '#f4d0d8', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-40 + q * 36, -240, 10, 30, { wash: '#ffe08a', washA: 1, line: false });
      rect(30, -40, 110, 44, { wash: '#f4ecd8', washA: 1, w: 1.6, col: L }); txt('ГОТОВО', 85, -16, 24, { col: VLC.green, font: 'Osw' }); pop();
      push(lerp(1600, 1080, k), GR + 200, 0.95); human(0, 0, 1, t, { body: '#2a2a32', bodyD: '#141418', hat: 'brim', hatCol: '#1a1a1e', legs: '#2a2a32', armR: 'wave', seed: 38050, walk: k < 1 ? t * 8 : 0, face: 'grin', flip: -1 });
      if (t > EV.an_ready - 0.1) { push(-40, -420, popK(t, EV.an_ready - 0.1, 0.3), -0.08); txt('ОПОЗДАЛ', 0, 0, 44, { col: VLC.red, font: 'Osw' }); pop(); } pop(); } }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 30, col: '#1a0a10', pass2: false }); pencil([[-60, -900], [60, -900]], { w: 50, col: VLC.goldD, pass2: false }); pop(); }
  function extras(t) {                                              // стол рулетки, крупье, игроки, официантка с подносом
    push(-160, 1500, 0.8); ell(0, -60, 220, 60, { wash: '#1e6a3a', washA: 1, w: 2.4, col: L }); ell(0, -64, 200, 50, { wash: '#2a7a4a', washA: 1, line: false }); push(-60, -70, 0.24, t * 3); for (let i = 0; i < 37; i++) { const a0 = i / 37 * 6.283, a1 = (i + 1) / 37 * 6.283; poly([[0, 0], [Math.cos(a0) * 200, Math.sin(a0) * 200], [Math.cos(a1) * 200, Math.sin(a1) * 200]], { wash: i % 2 ? VLC.red : '#141014', washA: 1, line: false }); } pop();
      for (let q = 0; q < 5; q++) chip(40 + q * 30, -70, 16, [VLC.red, VLC.gold, '#2a6ad8'][q % 3], q); for (const d of [-160, 160]) pencil([[d, -20], [d, 60]], { w: 10, col: '#3a1a10', pass2: false }); pop();
    human(-160, 1400, 0.7, t, { body: '#f4f0e8', bodyD: '#1a1a1a', legs: '#1a1a1a', armR: 'point', seed: 38720, face: 'calm' }); human(-360, 1470, 0.72, t, { body: '#e83a5a', long: 1, hat: 'scarf', hatCol: '#ffc83a', legs: '#1a1a1a', armR: 'up', seed: 38721, face: 'grin' }); human(60, 1480, 0.72, t, { body: '#2a2a3a', hat: 'brim', hatCol: '#1a1a1a', legs: '#1a1a1a', armR: 'hold', seed: 38722, face: 'smile', flip: -1 });
    const wx = lerp(1400, -300, ((t - S0.answer) * 0.12) % 1); human(wx, 1520, 0.72, t, { body: '#1a1a1a', bodyD: '#e83a5a', legs: '#1a1a1a', armR: 'up', seed: 38723, walk: t * 7, face: 'smile', flip: -1 }); push(wx + 40, 1520 - 330 * 0.72, 1); ell(0, 0, 50, 10, { wash: '#c8c8c8', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) { poly([[-30 + q * 24, -6], [-18 + q * 24, -6], [-24 + q * 24, -34]], { wash: ['#e8c040', '#4ad0d8', '#e83a5a'][q], washA: 0.8, w: 1, col: L }); } pop();
  }
  WORLD.answer = (t, u, cat) => { lay(14, () => hall(t)); lay(2.6, () => machine(t)); lay(1, () => { carpet(t); cat(); }); lay(1.8, () => extras(t)); lay(0.62, () => front(t));
    lay(2, () => motes(20, [-100, 500, 1200, 1500], '#ffe8a0', t, 38710, { sp: 2, vx: 1, sz: 3, a: 0.5, wob: 8 })); moodDark(540, 1000, 700, 1500, '#100408', 0.2); };
  DIR.answer = {
    outfit: 'hoodieLV', light: { side: 1, rim: '#ffd890' }, grade: ['#2a0a1a', 0.05],
    act: () => [[S0.answer, 'suspicious'], [EV.an_pull, 'grin'], [EV.answer, 'proud'], [EV.an_law, 'laugh'], [EV.an_mafia, 'sideeye'], [EV.an_ready, 'smug']],
    pose: (t, u, b) => { const pull = t > EV.an_pull - 0.2 && t < EV.an_pull + 0.4; return Object.assign(b, { x: 280, y: GR + 150, s: 0.95, hand: pull ? [140, -480] : [170, -300], look: t > EV.an_mafia ? [0.9, 0] : [0.8, -0.6], point: t > EV.answer && t < EV.an_law + 0.3 }); },
    cam: () => [[S0.answer, 560, 1120, 0.0], [EV.an_pull, 520, 1120, 0.04], [EV.answer, 600, 1040, 0.06, 'x'], [EV.an_law, 600, 1060, 0.04], [EV.an_mafia, 800, 1160, 0.06, 'x'], [S1.answer, 800, 1160, 0.08]]
  };
  TRANS_IN.answer = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1, 540, 960, 1, null, 0, e < 0.5 ? -e * 1400 : (1 - e) * 1400); scr(() => { for (let q = 0; q < 6; q++) pencil([[q * 200 + 60, 0], [q * 200 + 60, H]], { w: 24, col: ['#e8283a', '#2a6ad8', VLC.gold][q % 3], a: Math.sin(e * Math.PI) * 0.8, pass2: false }); }); } };
})();
