/* 043 — сцена `answer` (1863): ответ на хук. Звонница, утро, тот же колокол с трещиной. На «Переплавлять» — плашка: плавильный тигель
   (первый колокол уже переливали) перечёркнут; на «повернули» — двое рабочих с канатами и ломом проворачивают колокол на оси, трещина
   уезжает от места удара (стрелка вращения); на «молот полегче» — тяжёлый молот уносят на тачке, вешают лёгкий, плашка «МОЛОТ ЛЕГЧЕ»
   с двумя силуэтами молотов; на «звонит» — удар, золотые кольца, трещина мерцает; на «трещиной» — камера в упор к трещине,
   Том тычет в неё пальцем. Свет — утреннее солнце в арках, контровой тёплый. Переход — шестерёнка часового механизма раскрывается ирисом. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.an_melt = wtk('s8', 'Переплавлять'); EV.answer = wtk('s8', 'повернули'); EV.an_ham = wtk('s8', 'молот'); EV.an_ring = wtk('s8', 'звонит'); EV.an_crack = wtk('s8', 'трещиной.');
  KEYW.push('повернули', 'молот', 'звонит');
  const HIT = () => EV.an_ring + 0.05, rot = t => 0.95 * sm(clamp((t - EV.answer) / 1.1));
  SHAKES.push([HIT(), 0.3, 7]);

  function skyM(t) { vgrad(-200, 1900, ['#a8c0d4', '#e0e0d4', '#f6e2b8'], 1); glow(760, 1000, 300, 'rgba(255,240,200,1)', 0.6);
    for (let i = 0; i < 14; i++) { const r = rng(44501 + i), x = -100 + i * 100, h = 60 + r() * 120; rect(x, 1500 - h, 90, h, { wash: '#b8b0a0', washA: 1, w: 1.5, col: '#5a564c' }); pencil([[x + 30, 1500 - h], [x + 30, 1470 - h]], { w: 6, col: '#6a5a4a', pass2: false }); smoke(x + 30, 1470 - h, t, 3, '#a8a498', 0.35, 44510 + i, { sp: 0.4, s0: 10, grow: 26, rise: 140, dx: 40 }); }
    thamesBand(1500, 1640, t, { col: '#8aa8a8', colD: '#5a7a7a', hl: '#f8f8f0' }); fogBank(t, 1300, 0.3, 44520, { n: 6, col: '#f0ece0', sp: 10 }); }
  function crackR(t) { const ph = rot(t), cx = 560 + 140 * Math.cos(ph + 0.0) * 1.2 * 0.83, vis = Math.cos(ph) > -0.2;   // трещина, уехавшая при повороте
    if (!vis) return; const sx = Math.max(0.25, Math.cos(ph)), gl = t > HIT() ? 0.6 + 0.4 * Math.sin(t * 10) : 0.4;
    const P = []; for (let q = 0; q <= 8; q++) P.push([cx + (q % 2 ? 8 : -6) * sx, 1250 - q * 18]);
    pencil(P, { w: 5, col: '#1a0e04', pass2: false }); glow(cx, 1180, 60, 'rgba(255,200,90,1)', 0.5 * gl); pencil(P, { w: 2, col: '#ffcf6a', a: gl, pass2: false }); }
  function crew(t) { const pull = t > EV.answer - 0.1 && t < EV.answer + 1.2, k = Math.sin(t * 8) * (pull ? 12 : 0);
    human(930 + k, GR + 40, 0.8, t, { body: '#e8e0d0', legs: '#3a3a3a', hair: '#5a3a1a', beard: 'long', hat: 'brim', hatCol: '#2a2420', armR: 'hold', armL: 'hold', face: pull ? 'angry' : 'smile', seed: 44530, flip: true, walk: pull ? Math.sin(t * 8) * 0.3 : 0 });
    human(1090 + k, GR + 30, 0.76, t, { body: '#5a4a3a', legs: '#2a2a2a', hair: '#2a1a10', hat: 'cap', hatCol: '#3a3020', armR: 'hold', armL: 'hold', face: pull ? 'angry' : 'grin', seed: 44531, flip: true });
    if (t < EV.answer + 1.3) { pencil([[760, 1150], [880 + k, 1250], [1040 + k, 1270]], { w: 5, col: '#a88a5a', pass2: false }); pencil([[740, 1190], [1060 + k, 1300]], { w: 5, col: '#a88a5a', pass2: false }); }
    // тачка с тяжёлым молотом уезжает, рабочий вешает лёгкий
    const go = clamp((t - EV.an_ham) / 1.4); push(lerp(200, -200, go), GR + 50, 0.85); rect(-90, -70, 180, 60, { wash: LDC.wood, washA: 1, w: 3, col: L }); ell(80, -6, 26, 26, { wash: '#2a2a2a', washA: 1, w: 2, col: L });
    pencil([[-90, -50], [-160, -20]], { w: 6, col: LDC.woodD, pass2: false }); rect(-60, -130, 110, 60, { wash: '#3a3a40', washA: 1, w: 3, col: L }); pencil([[50, -100], [130, -150]], { w: 8, col: LDC.woodD, pass2: false }); pop();
    if (t > EV.an_ham - 0.2) human(lerp(140, -220, go), GR + 50, 0.7, t, { body: '#3a4a3a', hair: '#3a2a1a', hat: 'cap', hatCol: '#2a3a2a', armR: 'hold', armL: 'hold', face: 'grin', seed: 44532, flip: true, walk: go > 0 && go < 1 ? t * 9 : 0 });
    push(140, GR + 50); rect(-40, -120, 80, 120, { wash: '#4a4a4a', washA: 1, w: 3, col: L }); txt('1863', 0, -50, 26, { col: LDC.goldL, font: 'Osw' }); pop();
    push(1000, GR + 50); ell(0, -30, 40, 30, { wash: '#c8a870', washA: 1, w: 2, col: L }); pop(); }
  function arrow(t) { if (t < EV.answer || t > EV.answer + 1.6) return; const k = clamp((t - EV.answer) / 1.1);
    const P = ellPts(560, 1120, 300, 70, 0, 0, 40).filter((p, i) => i / 40 < 0.15 + k * 0.45 && i / 40 > 0.1); if (P.length > 1) { pencil(P, { w: 10, col: LDC.gold, pass2: false }); const e = P[P.length - 1]; ell(e[0], e[1], 16, 16, { wash: LDC.gold, washA: 1, line: false }); } }

  WORLD.answer = (t, u, cat) => { const hit = clamp((t - HIT() + 0.2) / 0.2) * (1 - clamp((t - HIT()) / 0.35)), ring = clamp((t - HIT()) / 1.3);
    lay(14, () => skyM(t)); lay(7, () => LQ.wall(t)); lay(2.2, () => { LQ.rig(t, { hammer: hit, crack: 0, swing: Math.sin((t - HIT()) * 9) * 0.01 * (1 - ring), ring: t > HIT() ? ring * 1.3 : 0 }); crackR(t); arrow(t); });
    lay(1, () => { crew(t); cat(); }); lay(0.62, () => LQ.front(t));
    lay(2.5, () => { motes(30, [100, 500, 1000, 1500], '#fff0c8', t, 44540, { sp: 8, vx: 3, sz: 3, a: 0.5, wob: 10 }); if (t > HIT()) motes(24, [200, 600, 900, 900], '#c8b080', t, 44541, { sp: 120, vx: 0, sz: 4, a: 0.7 * (1 - ring), wob: 20 }); });
    lay(2.2, () => { lightPool(560, GR - 20, 600, 80, '#fff0c8', 0.3); shaft(760, 640, 260, 1100, 0.35, '#fff4d8', 0.14); });
    scr(() => moodDark(560, 1100, 520, 1300, '#0a0806', 0.32));
  };
  function plates(t) {
    if (t > EV.an_melt && t < EV.answer) { const k = popK(t, EV.an_melt, 0.3); push(700, 1300, k * 0.85, 0.03); rect(-230, -100, 460, 200, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L });
      blob([[-150, -60], [-60, -60], [-70, 30], [-140, 30]], { wash: '#5a5a5a', washA: 1, w: 3, col: L }); ell(-105, -60, 45, 12, { wash: '#ff8a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) blob([[-130 + q * 18, -64], [-122 + q * 18, -100 - q * 6], [-114 + q * 18, -64]], { wash: LDC.fireL, washA: 1, line: false });
      pencil([[-180, -90], [-30, 60]], { w: 10, col: '#c8281e', pass2: false }); pencil([[-30, -90], [-180, 60]], { w: 10, col: '#c8281e', pass2: false });
      txt('ПЕРЕЛИВАТЬ', 100, -20, 36, { col: '#3a3022', font: 'Osw' }); txt('ЕЩЁ РАЗ? НЕТ', 100, 30, 32, { col: '#c8281e', font: 'Osw' }); pop(); }
    if (t > EV.an_ham) { const k = popK(t, EV.an_ham, 0.3); push(700, 1300, k * 0.85, -0.03); rect(-230, -100, 460, 200, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L });
      push(-130, 10, 1.2); rect(-40, -60, 80, 50, { wash: '#3a3a40', washA: 1, w: 3, col: L }); pencil([[0, -10], [0, 60]], { w: 10, col: LDC.woodD, pass2: false }); pop();
      pencil([[-60, 0], [10, 0]], { w: 6, col: L, pass2: false }); poly([[10, -14], [34, 0], [10, 14]], { wash: L, washA: 1, line: false });
      push(80, 10, 0.7); rect(-40, -60, 80, 50, { wash: '#6a6a70', washA: 1, w: 3, col: L }); pencil([[0, -10], [0, 60]], { w: 10, col: LDC.woodD, pass2: false }); pop();
      txt('МОЛОТ ЛЕГЧЕ', 0, -60, 34, { col: '#8a2a1a', font: 'Osw' }); txt('КОЛОКОЛ ПОВЕРНУЛИ', 0, 84, 24, { col: '#3a3022', font: 'Osw' }); pop(); } }
  DIR.answer = {
    outfit: 'victorian', light: { side: 1, rim: '#fff0c8' }, grade: ['#3a3020', 0.04], hud: plates,
    act: () => [[S0.answer, 'talk'], [EV.an_melt, 'annoyed'], [EV.answer, 'smug'], [EV.an_ham, 'grin'], [HIT(), 'shock'], [HIT() + 0.4, 'proud'], [EV.an_crack, 'wink']],
    pose: (t, u, b) => { const pushB = t > EV.answer - 0.1 && t < EV.answer + 1.1, near = t > EV.an_crack - 0.2;
      return Object.assign(b, { x: near ? 430 : 300, y: GR + 120, s: 0.86, look: near ? [0.9, -0.3] : [0.7, -0.5], walk: t > EV.an_crack - 0.5 && t < EV.an_crack - 0.1 ? t * 9 : 0,
        hand: pushB ? [210, -360] : near ? [240, -430] : [150, -300], point: near || (t > EV.an_melt && t < EV.answer), squash: Math.abs(t - HIT()) < 0.1 ? 0.07 : 0, tailUp: Math.abs(t - HIT()) < 0.5 }); },
    cam: () => [[S0.answer, 560, 1020, 0.06], [EV.answer, 600, 1060, 0.12], [EV.an_ham, 520, 1100, 0.1], [HIT(), 560, 1040, 0.1], [EV.an_crack, 640, 1160, 0.3], [S1.answer, 650, 1170, 0.34]]
  };
  TRANS_IN.answer = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);      // шестерёнка часового механизма раскрывается ирисом
    scr(() => { ctx.drawImage(A, 0, 0); const R = e * 1500, n = 16, rot = e * 2; ctx.save(); ctx.beginPath();
      for (let q = 0; q <= n * 2; q++) { const a = q / (n * 2) * 6.283 + rot, r = q % 2 ? R : R * 0.86; const x = 540 + Math.cos(a) * r, y = 960 + Math.sin(a) * r; q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); ctx.save(); ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 14 * (1 - e); ctx.beginPath();
      for (let q = 0; q <= n * 2; q++) { const a = q / (n * 2) * 6.283 + rot, r = q % 2 ? R : R * 0.86; const x = 540 + Math.cos(a) * r, y = 960 + Math.sin(a) * r; q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }); } };
})();
