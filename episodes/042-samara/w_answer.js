/* 042 — сцена `answer` (1942, ОТВЕТ). Три фазы.
   A) Тот же зал заседаний бункера (window.SQ из хука), но новый и рабочий: связист в наушниках, машинистка, офицер у телефона, часовой у гермодвери.
      Том (гимнастёрка) с большим ключом; на «запасная столица» вскидывает ключ, на карте СССР загорается Куйбышев и штамп «ЗАПАСНАЯ СТОЛИЦА» (EV.answer).
   B) «Но Москва устояла» — карта: фронт у Москвы, синие стрелки контрнаступления отбрасывают его на запад, плашка «5.12.1941 · КОНТРНАСТУПЛЕНИЕ».
   C) «не понадобился» — снова бункер: люди уходят, лампы гаснут, Том проворачивает штурвал гермодвери и поворачивает ключ; штамп «НЕ ПОНАДОБИЛСЯ».
   Вход — гермодверь закрывает кадр, штурвал крутится, дверь распахивается. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.answer = wtk('s8', 'запасная'); EV.an_mos = wtk('s8', 'Москва'); EV.an_no = wtk('s8', 'бункер'); EV.an_need = wtk('s8', 'понадобился.');
  KEYW.push('запасная', 'столица.', 'устояла,', 'понадобился.');
  const MAP0 = EV.an_mos - 0.12, MAP1 = EV.an_no - 0.1;
  window.SM_MAPON2 = t => t >= MAP0 && t < MAP1;
  const FRONT = [[35.9, 56.86], [37.0, 56.3], [37.2, 56.0], [36.6, 55.5], [37.0, 54.9], [37.6, 54.2], [36.07, 52.97]];
  const PUSHED = [[34.5, 56.7], [34.6, 56.0], [34.9, 55.4], [35.1, 54.8], [35.4, 54.2], [35.2, 53.4], [36.07, 52.97]];

  function staff(t, leave) {                                         // люди бункера 1942
    const lx = leave * 900;
    human(-40 - lx, 1500, 0.86, t, { body: '#5a5a38', hat: 'cap', hatCol: '#4a4a2e', legs: '#2a2a22', armR: 'hold', seed: 42810, face: 'calm', flip: leave > 0 ? -1 : 1 });
    push(-40 - lx, 1500, 0.86); ell(0, -540, 40, 20, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#2a2a2a' }); pop();
    human(160 - lx, 1510, 0.84, t, { body: '#6a5a4a', hair: '#3a2010', legs: '#3a2a2a', armR: 'hold', armL: 'hold', seed: 42811, face: 'calm', long: 1 });
    push(170 - lx, 1380, 0.84); rect(-60, -40, 120, 40, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); rect(-40, -80, 80, 44, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); pop();
    human(1180 + lx, 1500, 0.86, t, { body: '#5a5a38', hat: 'cap', hatCol: '#4a4a2e', legs: '#2a2a22', armR: 'hold', prop: 'phone', seed: 42812, face: t > EV.answer ? 'smile' : 'calm', flip: -1 });
    human(1360 + lx, 1520, 0.86, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', armR: 'hold', prop: 'spear', propAng: 0.05, seed: 42813, face: 'calm', flip: -1 }); }
  function staff2(t, leave) {                                        // дальний ряд штаба: офицер у карты, курьер, связистка, часовой у сейфа
    const lx = leave * 700;
    human(120 - lx, 1440, 0.7, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', armR: 'point', prop: 'stick', propAng: -0.9, seed: 42830, face: 'calm', look: [-0.6, -0.4] });
    human(330 - lx * 0.6, 1450, 0.68, t, { body: '#5a4a3a', hair: '#2a1a10', legs: '#2a2a2a', armR: 'hold', prop: 'scroll', seed: 42831, face: t > EV.answer ? 'shock' : 'calm', walk: Math.sin(t * 4) });
    human(930 + lx, 1445, 0.68, t, { body: '#3a4a5a', hair: '#6a4020', legs: '#2a2a32', armL: 'hold', armR: 'hold', seed: 42832, face: 'calm', long: 1, flip: -1 });
    push(930 + lx, 1445, 0.68); ell(0, -560, 46, 18, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#1a1a1a' }); ell(-44, -540, 12, 16, { wash: '#2a2a2a', washA: 1, w: 1, col: L }); ell(44, -540, 12, 16, { wash: '#2a2a2a', washA: 1, w: 1, col: L }); pop();
    push(1060 + lx, 1440, 0.7); rect(-70, -220, 140, 220, { wash: '#5a5c5a', washA: 1, w: 2, col: L }); ell(0, -130, 22, 22, { wash: SMC.bronze, washA: 1, w: 1.6, col: L }); txt('СЕЙФ', 0, -190, 22, { col: '#e8e0d0', font: 'Osw' }); pop();
    human(1180 + lx, 1450, 0.7, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', armR: 'hold', prop: 'spear', propAng: 0.04, seed: 42833, face: 'calm', flip: -1 }); }
  function room(t, dim) {
    const pin = clamp((t - EV.answer) / 0.4);
    lay(12, () => { SQ.wall(t, { pinK: pin }); if (pin > 0) glow(300 - 0.62 * 110, 820 + 0.62 * 20, 60, 'rgba(255,200,80,1)', 0.6 * pin); });
    lay(8, () => { SQ.floor(t); lightPool(560, 1560, 760, 150, 'rgba(255,214,150,1)', 0.32 * (1 - dim)); }); lay(6, () => SQ.table(t, { papers: true })); lay(5, () => staff2(t, sm(clamp((t - MAP1) / 1.4))));
    lay(3, () => { castShadow(560, 1520, 260, 300, 0.5, 0.25); staff(t, sm(clamp((t - MAP1) / 1.2))); });
    const rot = t > MAP1 + 0.3 ? sm(clamp((t - MAP1 - 0.3) / 1.0)) * -3.2 : 0;
    lay(1, () => { lightPool(380, GR - 150, 230, 50, 'rgba(120,255,150,1)', 0.3 * (1 - dim)); shaft(380, GR - 330, 120, 260, 0, 'rgba(150,255,170,0.5)', 0.18 * (1 - dim)); castShadow(lerp(420, 790, sm(clamp((t - MAP1) / 0.5))) + 40, GR + 120, 120, 220, 0.7, 0.3);
      SQ.desk(t); SQ.chair(t, 0); SQ.door(t, rot); window.__cat(); });
    lay(0.62, () => { for (const x of [-140, 1220]) { push(x, 1900, 1.1); rect(-90, -380, 180, 380, { wash: '#4a4c50', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 5; q++) pencil([[-90, -340 + q * 70], [90, -340 + q * 70]], { w: 3, col: '#2a2c30', pass2: false }); txt('ВЕНТ', 0, -180, 28, { col: '#c8c0b0', font: 'Osw' }); pop(); }
      motes(22, [200, 500, 900, 1400], '#ffe8b8', t, 42820, { sp: 6, vx: 3, sz: 3, a: 0.5 * (1 - dim), wob: 10 }); });
    scr(() => moodDark(540, 1060, 420, 1250, '#0a0604', 0.42 + 0.3 * dim));
    if (dim > 0) scr(() => { ctx.save(); ctx.fillStyle = `rgba(6,4,2,${0.55 * dim})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
  function mapPhase(t) {
    scr(() => { const zk = sm(clamp((t - MAP0) / 1.2)), P = GLOBE.map(540, 980, lerp(150, 175, zk), 37.0, 55.2, { sea: '#4a7aa8', seaD: '#2a4a70', land: '#dccca4' });
      const r = rng(42830); for (let q = 0; q < 50; q++) { const [x, y] = P([31 + r() * 12, 51 + r() * 8]); ell(x, y, 18 + r() * 24, 10 + r() * 14, { wash: r() > 0.5 ? '#b8c090' : '#c8b890', washA: 0.45, line: false }); }
      pencil([[36.0, 54.2], [37.2, 54.9], [38.5, 54.8], [39.7, 54.6]].map(P), { w: 5, col: '#5a8ab8', pass2: false, gap: false });
      const pk = sm(clamp((t - EV.an_mos - 0.25) / 0.9)), F = FRONT.map((p, i) => [lerp(p[0], PUSHED[i][0], pk), lerp(p[1], PUSHED[i][1], pk)]);
      GLOBE.zone(P, F.concat([[28, 51], [28, 58]]), '#5a5a62', 0.45, { edge: '#3a3a42', w: 5 }); pencil(F.map(P), { w: 9, col: '#c8281e', pass2: false, gap: false });
      for (const [a, b] of [[[37.4, 56.2], [35.0, 56.3]], [[37.3, 55.5], [35.3, 55.3]], [[37.8, 54.6], [35.6, 54.3]]]) GLOBE.route(P, [a, b], pk, { col: '#2a6ad8', w: 12, bend: 0.12 });
      GLOBE.city(P, 37.62, 55.75, 'МОСКВА', { k: 1, size: 38, col: '#c8281e' });
      for (const [lo, la, n] of [[35.9, 56.86, 'Калинин'], [37.6, 54.2, 'Тула'], [36.03, 55.5, 'Можайск']]) { const [x, y] = P([lo, la]); ell(x, y, 7, 7, { wash: '#3a2a1a', washA: 1, line: false }); txt(n, x + 14, y - 10, 24, { col: '#3a2a1a', font: 'Osw' }); }
      vgrad(0, 1920, ['rgba(20,14,10,0.25)', 'rgba(20,14,10,0)', 'rgba(20,14,10,0.35)'], 1); }); }

  WORLD.answer = (t, u, cat) => {
    window.__cat = cat;
    if (t >= MAP0 && t < MAP1) { mapPhase(t); lay(1, () => cat()); return; }
    const dim = sm(clamp((t - EV.an_need) / 0.8)) * 0.8;
    room(t, dim); depthFog('#2a1a0e', 0.04);
    if (t >= MAP1 && t < MAP1 + 0.2) scr(() => { ctx.save(); ctx.globalAlpha = 1 - (t - MAP1) / 0.2; ctx.fillStyle = '#f4f0e8'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  };
  DIR.answer = {
    outfit: 'voen', light: { side: 1, rim: '#ffd89a' }, grade: ['#2a1a0a', 0.06],
    hud: t => {
      if (t > EV.answer + 0.15 && t < MAP0) { const k = popK(t, EV.answer + 0.15, 0.3); push(600, 1030, k, -0.08); rect(-280, -60, 560, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 9, col: '#d8281e' }); txt('ЗАПАСНАЯ СТОЛИЦА', 0, 14, 60, { col: '#d8281e', font: 'Osw' }); pop(); }
      if (t > EV.an_mos + 0.3 && t < MAP1) { const k = popK(t, EV.an_mos + 0.3, 0.3); push(560, 1300, k, -0.03); rect(-320, -54, 640, 108, { wash: SMC.paper, washA: 0.96, w: 3, col: L }); txt('5.12.1941 · КОНТРНАСТУПЛЕНИЕ', 0, 14, 42, { col: '#2a4a8a', font: 'Osw' }); pop(); }
      if (t > EV.an_need) { const k = popK(t, EV.an_need, 0.3); push(560, 860, k, 0.06); rect(-270, -60, 540, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 9, col: '#e8e0c8' }); txt('НЕ ПОНАДОБИЛСЯ', 0, 14, 60, { col: '#e8e0c8', font: 'Osw' }); pop(); } },
    act: () => [[S0.answer, 'proud'], [EV.answer, 'proud'], [EV.an_mos, 'awe'], [EV.an_no, 'smug'], [EV.an_need, 'wink']],
    pose: (t, u, b) => {
      if (t >= MAP0 && t < MAP1) return Object.assign(b, { x: 200, y: GR + 200, s: 0.8, look: [0.6, -0.8], point: true, hand: [220, -540] });
      if (t < MAP0) return Object.assign(b, { x: 420, y: GR + 120, s: 0.9, look: [0.2, -0.4], prop: 'key', propAng: t > EV.answer ? -1.3 : -0.3, hand: t > EV.answer ? [170, -470] : [160, -280] });
      const w = sm(clamp((t - MAP1) / 0.5));
      return Object.assign(b, { x: lerp(420, 790, w), y: GR + 120, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: [0.9, -0.2], prop: t > EV.an_need ? 'key' : undefined, propAng: 0.4, hand: [150, -330], handF: [120, -350], squash: Math.abs(t - EV.an_need) < 0.1 ? 0.04 : 0 }); },
    cam: () => [[S0.answer, 560, 960, -0.08], [EV.answer, 420, 940, 0.06], [MAP0 - 0.01, 420, 940, 0.1], [MAP0, 540, 960, 0, 'x'], [MAP1 - 0.01, 540, 960, 0.04], [MAP1, 760, 1060, 0.02, 'x'], [EV.an_need, 820, 1080, 0.1], [S1.answer, 840, 1100, 0.16]]
  };
  TRANS_IN.answer = { a: 0.2, b: 0.45, fx(k, t, A, B) { const e = sm(k);                 // гермодверь: наезжает, штурвал, распахивается
    scr(() => { ctx.drawImage(e < 0.55 ? A : B, 0, 0); let sx = 1, ox = 0;
      if (e < 0.3) ox = (1 - e / 0.3) * 1100; else if (e > 0.55) sx = 1 - sm((e - 0.55) / 0.45);
      if (sx <= 0.01) return; ctx.save(); ctx.translate(ox, 0); ctx.scale(sx, 1);
      ctx.fillStyle = '#5c6c74'; ctx.fillRect(0, 0, 1080, 1920); ctx.strokeStyle = '#160f0a'; ctx.lineWidth = 10; ctx.strokeRect(30, 40, 1020, 1840);
      ctx.fillStyle = '#8a9aa2'; for (let q = 0; q < 14; q++) { ctx.beginPath(); ctx.arc(70, 120 + q * 125, 14, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(1010, 120 + q * 125, 14, 0, 6.283); ctx.fill(); } ctx.restore();
      push(540 * sx + ox, 960, sx, 0); hatchWheel(0, 0, 300, (e - 0.3) * 9, { col: '#8a7040', colD: '#4a3a1c', colL: '#d0b070' }); pop(); }); } };
})();
