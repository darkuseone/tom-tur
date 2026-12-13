/* 044 — сцена `war` (s5, 1941–42): «Сороковые: Баку — больше семидесяти процентов нефти СССР. Гитлер рвётся сюда — не дошёл.»
   Две фазы. 1) Ночной нефтяной причал Баку, светомаскировка: главный свет — один прожектор-фонарь на мачте причала, конусом на танкер,
   вдали лучи ПВО шарят по небу. Танкер под налив, цистерны состава «НЕФТЬ — ФРОНТУ», женщины у задвижек, матросы, сигнальщик, рабочие,
   часовой в шинели, плакат «ВСЁ ДЛЯ ФРОНТА!». На «семидесяти» шкала наполняется до 71 %, Том крутит штурвал задвижки, на «СССР.» танкер
   даёт гудок и отходит. 2) На «Гитлер» — карта-инфографика Кавказа: красная пунктирная стрелка «НЕФТЬ ФРОНТУ» Баку → Астрахань → Волга,
   серая стрелка наступления 1942 с подписью «ЦЕЛЬ — НЕФТЬ БАКУ» тянется к Баку и упирается в заслон у Грозного: «ДАЛЬШЕ НЕ ПРОШЛИ».
   Без символики, без боёв в кадре. Переход в сцену — вой сирены: кадр гаснет полосами светомаскировки. */
(() => {
  const L = BKC.ink;
  EV.wr_40 = wtk('s5', 'Сороковые:'); EV.wr_baku = wtk('s5', 'Баку'); EV.wr_70 = wtk('s5', 'семидесяти'); EV.wr_ussr = wtk('s5', 'СССР.');
  EV.wr_hit = wtk('s5', 'Гитлер'); EV.wr_rush = wtk('s5', 'рвётся'); EV.wr_stop = wtk('s5', 'дошёл.');
  KEYW.push('семидесяти', 'Гитлер', 'дошёл.'); SHAKES.push([EV.wr_stop - 0.1, 0.25, 9]);
  window.BK_MAPON = t => t >= EV.wr_hit - 0.05 && t < S1.war;
  const fill70 = t => sm(clamp((t - EV.wr_70 + 0.1) / 0.9)) * 0.714, go = t => t > EV.wr_ussr ? sm(clamp((t - EV.wr_ussr) / 1.6)) : 0;

  function sky(t) { vgrad(-300, 1300, ['#060a18', '#0e1830', '#1e2a44'], 1); const r = rng(44800); for (let q = 0; q < 50; q++) { ctx.fillStyle = `rgba(230,235,255,${0.2 + r() * 0.5})`; ctx.fillRect(-200 + r() * 1500, -300 + r() * 1100, 3, 3); }
    for (let q = 0; q < 3; q++) { const x = 100 + q * 450, a = -1.57 + Math.sin(t * 0.5 + q * 2) * 0.5; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.1; ctx.fillStyle = '#c8d8ff'; ctx.beginPath(); ctx.moveTo(x, 1150);
      ctx.lineTo(x + Math.cos(a - 0.04) * 1700, 1150 + Math.sin(a - 0.04) * 1700); ctx.lineTo(x + Math.cos(a + 0.04) * 1700, 1150 + Math.sin(a + 0.04) * 1700); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  function far(t) {                                                          // тёмный город и вышки на холмах, полоса залива, редкие синие огни
    const h = blob([[-400, 1160], [0, 1080], [400, 1110], [800, 1060], [1500, 1100], [1500, 1260], [-400, 1260]], { wash: '#161c2a', washA: 1, w: 2, col: '#05070c' });
    for (let q = 0; q < 14; q++) derrickBK(-300 + q * 120, 1120 - (q % 4) * 14, 0.24, t, { boards: q % 2 === 0, boardCol: '#0e121c', wood: '#1a2030' });
    for (let q = 0; q < 10; q++) { const r = rng(44810 + q); ell(-200 + r() * 1500, 1150 + r() * 60, 3, 3, { wash: '#6a8aff', washA: 0.8, line: false }); }
    caspian(1240, 1340, t, { col: '#14243a', colD: '#0a1424', hl: '#3a5a8a' }); }
  function tanker(t) {                                                       // танкер у причала: корпус, надстройка, труба, шланги налива; на «СССР.» отходит
    const dx = go(t) * 900; push(560 + dx, 1380, 0.9); const hb = shape([[-520, -40], [460, -40], [540, -120], [-560, -120]], { wash: '#2a2e36', washA: 1, w: 2.4, col: L }); shadeG(hb.path, 0, -40, 0, -120, '#0a0c10', 0.5);
    rect(-520, -60, 1000, 20, { wash: '#6a2a24', washA: 1, w: 1.4, col: L }); txt('НЕФТЬ — ФРОНТУ', -40, -86, 34, { col: '#e8dcc0', font: 'Osw' });
    rect(240, -260, 200, 140, { wash: '#3a3e48', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) rect(260 + q * 44, -230, 26, 22, { wash: '#ffcf6a', washA: 0.5, w: 1, col: L }); rect(300, -360, 60, 100, { wash: '#2a2e36', washA: 1, w: 2, col: L });
    pencil([[-460, -120], [-460, -320]], { w: 6, col: '#3a3e48', pass2: false }); pencil([[-460, -300], [240, -260]], { w: 2, col: '#3a3e48', pass2: false });
    if (go(t) > 0) smokeBK(330, -380, t); for (const [x, c] of [[-300, '#2a3a5a'], [-180, '#2a3a5a'], [100, '#3a3a3a']]) human(x, -120, 0.42, t, { body: c, legs: '#1a1a24', skin: '#c89a7a', hair: '#1a1410', hat: 'sailor', hatCol: '#1a1a2a', armR: 'wave', seed: 44820 + x, face: 'calm' });
    pop(); if (go(t) < 0.3) for (let q = 0; q < 3; q++) pencil([[300 + q * 60, 1500], [340 + q * 60, 1380 - 40]], { w: 12, col: '#1a1a1a', pass2: false }); }
  function smokeBK(x, y, t) { for (let q = 0; q < 5; q++) { const f = ((t * 0.6 + q / 5) % 1); ell(x - f * 200, y - f * 260, 30 + f * 80, 24 + f * 50, { wash: '#4a4e58', washA: 0.6 * (1 - f), line: false }); } }
  function pier(t) {                                                         // причал: мачта с фонарём (главный свет), цистерны, задвижки, плакат, люди
    const g = shape([[-400, 1500], [1500, 1500], [1500, 2700], [-400, 2700]], { wash: '#3a3632', washA: 1, w: 2, col: L }); shadeG(g.path, 0, 1500, 0, 2300, '#0a0806', 0.5); for (let q = 0; q < 16; q++) pencil([[-400 + q * 130, 1500], [-500 + q * 150, 2700]], { w: 3, col: '#1a1814', a: 0.6, pass2: false });
    for (let q = 0; q < 2; q++) { pencil([[-400, 1700 + q * 40], [1500, 1700 + q * 40]], { w: 7, col: '#5a5a62', pass2: false }); } for (let q = 0; q < 14; q++) rect(-380 + q * 140, 1690, 30, 60, { wash: '#2a2018', washA: 1, w: 1.2, col: L });
    for (const x of [-100, 1250]) { rect(x - 24, 1780, 48, 60, { wash: '#2a2a30', washA: 1, w: 2, col: L }); ell(x, 1780, 30, 10, { wash: '#3a3a42', washA: 1, w: 1.6, col: L }); }
    pencil([[860, 1500], [860, 900]], { w: 14, col: '#2a2a2e', pass2: false }); rect(820, 880, 80, 40, { wash: '#4a4a50', washA: 1, w: 2, col: L }); glow(860, 920, 120, 'rgba(255,230,160,1)', 0.7);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.14; ctx.fillStyle = '#ffe8b0'; ctx.beginPath(); ctx.moveTo(840, 920); ctx.lineTo(200, 1520); ctx.lineTo(980, 1520); ctx.closePath(); ctx.fill(); ctx.restore();
    lightPool(600, 1520, 420, 60, '#ffe0a0', 0.4);
    for (let q = 0; q < 4; q++) { const x = -360 + q * 250; ell(x + 110, 1560, 110, 60, { wash: '#2a2a30', washA: 1, w: 2, col: L }); rect(x, 1500, 220, 120, { wash: '#2a2a30', washA: 1, w: 2, col: L }); txt('НЕФТЬ', x + 110, 1564, 26, { col: '#c8c0b0', font: 'Osw' }); for (const wx of [40, 180]) ell(x + wx, 1630, 22, 22, { wash: '#1a1a1e', washA: 1, w: 1.6, col: L }); }
    push(240, 1240, 1, -0.02); rect(-150, -110, 300, 220, { wash: '#c8281e', washA: 1, w: 3, col: L }); txt('ВСЁ', 0, -50, 56, { col: '#f4ece0', font: 'Osw' }); txt('ДЛЯ ФРОНТА!', 0, 20, 50, { col: '#f4ece0', font: 'Osw' }); txt('1941', 0, 80, 30, { col: '#ffcf6a', font: 'Osw' }); pop();
    [[480, '#4a4a56', 'scarf', 'hold', '#c8402a'], [620, '#3a4a3a', 'scarf', 'up', '#e8e0d0'], [1000, '#3a3a44', 'cap', 'point', '#2a2a2a'], [1160, '#4a4e3a', 'cap', 'hold', '#3a3a2a']].forEach(([x, c, h, a, hc], i) =>
      human(x, 1660, 0.6, t, { body: c, legs: '#1e1e24', skin: '#d0a080', hair: '#2a1a10', hat: h, hatCol: hc, armR: a, armL: a === 'up' ? 'up' : undefined, seed: 44830 + i, face: 'calm', flip: x > 860 ? -1 : 1, long: i < 2 ? 1 : 0 }));
    human(1300, 1670, 0.62, t, { body: '#4a5a3a', bodyD: '#2a3a22', legs: '#2a3022', skin: '#d0a080', hair: '#2a1a10', hat: 'cap', hatCol: '#3a4a2a', long: 1, boots: 1, armR: 'hold', seed: 44840, face: 'calm', flip: -1 });
    castShadow(480, 1660, 60, 200, 2.6, 0.3); castShadow(1000, 1660, 60, 200, 0.6, 0.3); }
  function front(t) { push(0, 260, 1); for (const [x, s] of [[-20, 1.2], [1120, 1.3]]) { push(x, 1900, s); blob([[-52, 0], [-62, -70], [-52, -150], [52, -150], [62, -70], [52, 0]], { wash: '#2a2420', washA: 1, w: 2.4, col: L }); for (const y of [-26, -70, -122]) pencil([[-58, y], [58, y]], { w: 6, col: '#0a0806', pass2: false }); pop(); }
    pencil([[150, 1960], [900, 1920]], { w: 22, col: '#1a1a1e', pass2: false }); pencil([[150, 1960], [900, 1920]], { w: 4, col: '#4a4a52', pass2: false }); pop(); }
  function valve(t) { const a = t > EV.wr_70 - 0.1 && t < EV.wr_ussr ? (t - EV.wr_70) * 6 : 0; pencil([[470, 1770], [470, 1500]], { w: 26, col: '#3a3a42', pass2: false }); pencil([[470, 1600], [700, 1600]], { w: 22, col: '#3a3a42', pass2: false });
    push(470, 1470, 1, a); ell(0, 0, 56, 56, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#c8281e' }); for (let q = 0; q < 3; q++) { const b = q / 3 * Math.PI; pencil([[Math.cos(b) * 54, Math.sin(b) * 54], [-Math.cos(b) * 54, -Math.sin(b) * 54]], { w: 6, col: '#a8201a', pass2: false }); } ell(0, 0, 12, 12, { wash: '#2a2a30', washA: 1, w: 1.6, col: L }); pop(); }
  function gauge(t) { if (t < EV.wr_baku || t > EV.wr_hit) return; const k = popK(t, EV.wr_baku, 0.3), f = fill70(t); push(640, 820, 0.85 * k, -0.02);
    rect(-280, -110, 560, 230, { wash: 'rgba(10,12,20,0.92)', washA: 1, w: 3, col: '#c8281e' }); txt('НЕФТЬ СССР · 1941', 0, -62, 36, { col: '#e8dcc0', font: 'Osw' });
    rect(-240, -24, 480, 56, { wash: '#2a2a30', washA: 1, w: 2, col: '#e8dcc0' }); if (f > 0) rect(-240, -24, 480 * f, 56, { wash: '#c8281e', washA: 1, line: false }); pencil([[-240 + 480 * 0.714, -34], [-240 + 480 * 0.714, 42]], { w: 3, col: '#ffcf6a', pass2: false });
    txt(`БАКУ — ${Math.round(f * 100)} %`, 0, 4, 40, { col: '#ffffff', font: 'Osw' }); txt('23,5 МЛН ТОНН ЗА ГОД', 0, 84, 30, { col: '#ffcf6a', font: 'Osw' }); pop(); }
  function mapPhase(t) {
    scr(() => { const zk = sm(clamp((t - EV.wr_hit) / 1.4)), k = lerp(74, 84, zk);
      const P = GLOBE.map(560, 980, k, 44.4, 44.2, { sea: '#2a4a6a', seaD: '#14283e', land: '#cdbd98' }); GLOBE.fill([[48.4, 41.6], [49.2, 40.9], [49.5, 40.6], [50.4, 40.5], [50.0, 40.25], [49.4, 40.0], [49.0, 39.4], [48.6, 39.6]].map(P), '#cdbd98');
      const r = rng(44850); for (let q = 0; q < 50; q++) { const [x, y] = P([38 + r() * 14, 40 + r() * 9]); ell(x, y, 16 + r() * 20, 10 + r() * 10, { wash: r() > 0.5 ? '#b8a880' : '#a8b080', washA: 0.4, line: false }); }
      const CAUC = [[37.5, 44.8], [40, 43.6], [42.5, 43], [44.5, 42.7], [46.5, 41.8], [48.5, 41.2], [49.5, 40.6]]; pencil(CAUC.map(P), { w: 26, col: '#8a7a60', a: 0.6, pass2: false, gap: false }); pencil(CAUC.map(P), { w: 8, col: '#f4f0e8', a: 0.7, pass2: false, gap: false });
      const cm = P([42.2, 42.6]); txt('КАВКАЗ', cm[0], cm[1] + 40, 30, { col: '#5a4a30', font: 'Osw' });
      const VOL = [[48.0, 46.35], [47.0, 47.5], [45.3, 48.6], [44.5, 48.7]]; pencil(VOL.map(P), { w: 10, col: '#3a6a9a', pass2: false, gap: false });
      for (const [lo, la, n] of [[39.7, 47.2, 'Ростов'], [48.0, 46.35, 'Астрахань'], [44.5, 48.7, 'Сталинград'], [45.7, 43.3, 'Грозный']]) { const [x, y] = P([lo, la]); ell(x, y, 7, 7, { wash: '#2a1a10', washA: 1, line: false }); txt(n, x + (n === 'Астрахань' ? 70 : -70), y - 22, 26, { col: '#2a1a10', font: 'Osw' }); }
      GLOBE.route(P, [[49.87, 40.4], [50.6, 43.5], [48.0, 46.35], [45.5, 48.4]], clamp((t - EV.wr_hit + 0.1) / 0.8), { col: '#c8281e', w: 12, dash: true, label: 'НЕФТЬ ФРОНТУ', lx: 90, ly: 10, size: 30 });
      const ak = clamp((t - EV.wr_rush + 0.3) / 1.0); GLOBE.route(P, [[38.5, 47.8], [42.0, 45.4], [45.2, 43.5]], ak, { col: '#7a7a84', w: 22, label: 'ЦЕЛЬ — НЕФТЬ БАКУ', lx: -40, ly: -60, size: 30, tcol: '#f4ece0' });
      const dk = popK(t, EV.wr_stop - 0.15, 0.25); if (t > EV.wr_stop - 0.15) { const [x, y] = P([45.6, 43.1]); push(x + 30, y + 10, dk, 0.3); for (const sd of [-1, 1]) pencil([[-50 * sd, -50], [50 * sd, 50]], { w: 16, col: '#c8281e', pass2: false }); pop();
        push(x + 60, y + 150, dk, -0.03); rect(-210, -36, 420, 72, { wash: '#c8281e', washA: 1, w: 3, col: '#160f0a' }); txt('ДАЛЬШЕ НЕ ПРОШЛИ · 1942', 0, 2, 34, { col: '#fff6e0', font: 'Osw' }); pop(); }
      GLOBE.city(P, 49.87, 40.4, 'БАКУ', { k: 1, size: 40, col: Math.sin(t * 10) > 0 ? '#ffcf6a' : '#c8281e', left: true });
      vgrad(0, 1920, ['rgba(10,8,6,0.3)', 'rgba(10,8,6,0)', 'rgba(10,8,6,0.4)'], 1);
      if (t < EV.wr_hit + 0.2) { ctx.save(); ctx.globalAlpha = 1 - (t - EV.wr_hit + 0.05) / 0.25; ctx.fillStyle = '#0a0c14'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }); }

  WORLD.war = (t, u, cat) => {
    if (t >= EV.wr_hit - 0.05) { mapPhase(t); lay(1, () => cat()); return; }
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(5, () => tanker(t)); lay(2, () => pier(t)); lay(1, () => { valve(t); cat(); castShadow(300, 1760, 110, 240, 2.5, 0.35); }); lay(0.6, () => front(t));
    lay(3, () => motes(20, [0, 1080, 900, 1600], '#ffe8b0', t, 44860, { sp: -6, vx: 6, sz: 3, a: 0.4, wob: 8 }));
    scr(() => moodDark(620, 1300, 500, 1400, '#02040a', 0.5)); depthFog('#1a2440', 0.06);
  };
  DIR.war = {
    outfit: 'vatnikBK', light: { side: 1, rim: '#ffe0a0' }, grade: ['#1a2a4a', 0.07],
    hud: t => { gauge(t); },
    act: () => [[S0.war, 'grim'], [EV.wr_baku, 'determined'], [EV.wr_70, 'proud'], [EV.wr_hit, 'angry'], [EV.wr_stop, 'grin']],
    pose: (t, u, b) => t >= EV.wr_hit - 0.05
      ? Object.assign(b, { x: 190, y: 1640, s: 0.76, look: [0.6, -0.8], point: true, hand: t > EV.wr_stop ? [300, -600] : [220, -560] })
      : Object.assign(b, { x: lerp(160, 300, sm(clamp((u - 0.05) / 0.25))), y: 1760, s: 0.9, walk: u > 0.05 && u < 0.3 ? t * 9 : 0, look: t > EV.wr_ussr ? [0.9, -0.3] : [0.9, 0.2],
        hand: t > EV.wr_70 - 0.1 && t < EV.wr_ussr ? [170 + Math.cos(t * 6) * 30, -330 + Math.sin(t * 6) * 30] : t > EV.wr_ussr ? [140, -460] : [150, -300], handF: t > EV.wr_70 - 0.1 && t < EV.wr_ussr ? [130 - Math.cos(t * 6) * 30, -330 - Math.sin(t * 6) * 30] : undefined }),
    cam: () => [[S0.war, 600, 1180, -0.06], [EV.wr_baku, 620, 1200, 0.02], [EV.wr_70, 520, 1260, 0.1], [EV.wr_ussr, 660, 1180, 0.02], [EV.wr_hit - 0.06, 700, 1160, 0.06], [EV.wr_hit - 0.05, 540, 960, 0, 'x'], [S1.war, 550, 970, 0.03]]
  };
  TRANS_IN.war = { a: 0.0, b: 0.4, fx(k, t, A, B) { const e = sm(k), n = 12;   // светомаскировка: кадр гаснет чёрными шторами-полосами, сквозь щели — ночь 1941
    scr(() => { ctx.drawImage(e < 0.55 ? A : B, 0, 0); const c = e < 0.55 ? e / 0.55 : 1 - (e - 0.55) / 0.45;
      for (let i = 0; i < n; i++) { const hh = H / n; ctx.fillStyle = '#05060a'; ctx.fillRect(0, i * hh, W, hh * clamp(c * 1.15 - (i % 3) * 0.05)); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.25 * c; ctx.fillStyle = '#c8281e'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
