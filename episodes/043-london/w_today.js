/* 043 — сцена `today` (2012 → 2026): солнечный день, Вестминстерский мост. Отреставрированная башня (золото, синие циферблаты),
   туристы с селфи-палками, гид с флажком, красный даблдекер, чёрное такси, прогулочный катер, чайки, лоток с сувенирами «BIG BEN».
   На «двенадцатого» на башне проступает золотая надпись «ELIZABETH TOWER · 2012»; на «Елизаветы» — стрелка-плашка к башне;
   на «Биг-Бен» башня становится рентгеном: в разрезе видна лестница и наверху колокол — стрелка «БИГ-БЕН = КОЛОКОЛ»;
   на «колокол» колокол в разрезе качается (кольца). Том в худи LONDON указывает лапой. Переход — двухэтажный автобус проезжает и вытирает кадр. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.td_2012 = wtk('t1', 'двенадцатого'); EV.td_eliz = wtk('t1', 'Елизаветы.'); EV.td_bb = wtk('t1', 'Биг-Бен'); EV.td_bell = wtk('t1', 'колокол.');
  KEYW.push('Елизаветы.', 'колокол.');
  const xr = t => sm(clamp((t - EV.td_bb + 0.1) / 0.45));
  const TX = 700, TY = 1680, TS = 0.62;

  function sky(t) { vgrad(-400, 1400, ['#5a9ad0', '#a8cce4', '#eae6d4'], 1); glow(200, 360, 240, 'rgba(255,248,220,1)', 0.8); ell(200, 360, 60, 60, { wash: '#fffaf0', washA: 1, line: false });
    fogBank(t, 480, 0.45, 44601, { n: 6, col: '#ffffff', sp: 10 }); fogBank(t, 820, 0.3, 44602, { n: 6, col: '#f4f0e8', sp: 14 });
    for (let q = 0; q < 5; q++) { const x = (q * 260 + t * 40) % 1400 - 150, y = 300 + q * 70 + Math.sin(t * 2 + q) * 16, fl = Math.sin(t * 9 + q) * 12; pencil([[x - 24, y - fl], [x, y], [x + 24, y - fl]], { w: 4, col: '#f8f8f8', pass2: false }); pencil([[x - 24, y - fl], [x, y], [x + 24, y - fl]], { w: 1.5, col: '#4a4a4a', pass2: false }); } }
  function far(t) { push(160, 1240, 0.8); pencil(ellPts(0, -300, 240, 240, 0, 0, 50), { w: 6, col: '#e8eef4', pass2: false }); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283 + t * 0.04; ell(Math.cos(a) * 240, -300 + Math.sin(a) * 240, 12, 10, { wash: '#f0f4f8', washA: 1, w: 1.5, col: '#5a6a7a' }); pencil([[0, -300], [Math.cos(a) * 240, -300 + Math.sin(a) * 240]], { w: 1, col: '#8a9aaa', pass2: false }); }
      pencil([[-120, 0], [0, -300], [120, 0]], { w: 6, col: '#c8d0d8', pass2: false }); pop();
    for (let i = 0; i < 12; i++) { const r = rng(44610 + i), x = 380 + i * 80, h = 90 + r() * 160; rect(x, 1240 - h, 70, h, { wash: ['#a8b8c8', '#c8c0b0', '#8aa0b8'][i % 3], washA: 1, w: 1.5, col: '#4a5a6a' }); for (let w = 0; w < 4; w++) rect(x + 8 + (w % 2) * 30, 1250 - h + 20 + Math.floor(w / 2) * 40, 20, 24, { wash: '#e8f0f8', washA: 0.8, line: false }); }
    poly([[1040, 1240], [1080, 820], [1120, 1240]], { wash: '#b8c8d8', washA: 1, w: 2, col: '#4a5a6a' }); }
  function palace(t) { const y = 1460; rect(-300, y - 300, 900, 300, { wash: '#e0c890', washA: 1, w: 3, col: L });
    for (let q = 0; q < 22; q++) { const x = -290 + q * 40; pencil([[x, y - 300], [x, y]], { w: 2, col: '#9a8454', pass2: false }); if (q % 2) { rect(x + 6, y - 250, 22, 60, { wash: '#4a6a8a', washA: 1, w: 1.5, col: L }); rect(x + 6, y - 150, 22, 60, { wash: '#4a6a8a', washA: 1, w: 1.5, col: L }); } poly([[x - 6, y - 300], [x, y - 350], [x + 6, y - 300]], { wash: '#e0c890', washA: 1, w: 1.5, col: L }); } }
  function tower(t) { const k = xr(t);
    clockTower(TX, TY, TS, t, { h: 0.1, m: 1.05 });
    if (t > EV.td_2012) { const pk = popK(t, EV.td_2012, 0.4); push(TX, TY - 520 * TS * 1.6, pk * TS * 1.6); rect(-130, -26, 260, 52, { wash: '#1a2a4a', washA: 0.92, w: 3, col: LDC.gold }); txt('ELIZABETH TOWER', 0, 8, 30, { col: LDC.goldL, font: 'Osw' }); pop(); glow(TX, TY - 520 * TS * 1.6, 160, 'rgba(255,220,120,1)', 0.4 * (1 - clamp((t - EV.td_2012 - 0.4) / 1))); }
    if (k > 0) { const top = TY - 1966 * TS, w = 150 * TS * 1.5; ctx.save(); ctx.globalAlpha = k;      // разрез: лестница и колокол наверху
      rect(TX - w, TY - 1560 * TS, w * 2, 1500 * TS, { wash: '#1a2a3a', washA: 0.85, w: 3, col: '#8ac8ff' });
      for (let q = 0; q < 22; q++) { const y = TY - 80 * TS - q * 62 * TS, x0 = q % 2 ? TX - w + 10 : TX - 10; pencil([[x0, y], [x0 + w - 10, y - 30 * TS]], { w: 3, col: '#8ac8ff', pass2: false }); }
      ell(TX, TY - 1270 * TS, 150 * TS, 150 * TS, { wash: false, w: 3, col: '#8ac8ff' });
      const sw = t > EV.td_bell ? Math.sin((t - EV.td_bell) * 10) * 0.12 * (1 - clamp((t - EV.td_bell) / 1.2)) : 0;
      push(TX, TY - 1440 * TS, 1, sw); bigBell(0, 0, 0.55 * TS * 1.6, t, { crack: 1 }); pop(); glow(TX, TY - 1490 * TS, 120, 'rgba(255,220,120,1)', 0.5);
      if (t > EV.td_bell) { const ring = clamp((t - EV.td_bell) / 1.1); for (let q = 0; q < 3; q++) { const ph = clamp(ring * 1.3 - q * 0.2); if (ph > 0 && ph < 1) pencil(ellPts(TX, TY - 1490 * TS, 60 + ph * 400, 40 + ph * 280, 0, 0, 40), { w: 7 * (1 - ph), col: LDC.goldL, a: 0.9 * (1 - ph), pass2: false }); } }
      ctx.restore(); } }
  function river(t) { thamesBand(1460, 1620, t, { col: '#4a7a8a', colD: '#2a5060', hl: '#e8f4f8' });
    const x = 1300 - ((t - S0.today) * 60) % 1700; push(x, 1560, 0.6); blob([[-220, 0], [220, 0], [190, 50], [-190, 50]], { wash: '#f0f0f0', washA: 1, w: 3, col: L }); rect(-170, -70, 300, 70, { wash: '#2a4a6a', washA: 1, w: 3, col: L });
    for (let q = 0; q < 7; q++) rect(-160 + q * 42, -60, 30, 30, { wash: '#a8d0e8', washA: 1, w: 1.5, col: L }); txt('THAMES CLIPPER', -20, -86, 20, { col: '#1a2a4a', font: 'Osw' }); pop(); }
  function bridge(t) { rect(-300, 1600, 1700, 50, { wash: '#3a6a4a', washA: 1, w: 3, col: L }); for (let q = 0; q < 34; q++) pencil([[-300 + q * 50, 1600], [-300 + q * 50, 1560]], { w: 3, col: '#2a4a3a', pass2: false }); pencil([[-300, 1560], [1400, 1560]], { w: 5, col: '#2a4a3a', pass2: false });
    for (const lx of [-80, 520, 1120]) { pencil([[lx, 1600], [lx, 1320]], { w: 8, col: '#2a3a2a', pass2: false }); ell(lx, 1310, 22, 26, { wash: '#f4ecd0', washA: 1, w: 3, col: L }); }
    busRM(980 - ((t - S0.today) * 90) % 600, 1690, 0.8, t); blackCab(140 + ((t - S0.today) * 70) % 500, 1700, 0.7, t, { flip: true }); }
  function tourists(t) { const P = [[480, '#d8401a', 'phone'], [600, '#3a6aa8', 'phone'], [740, '#e8c040', undefined], [880, '#4a8a4a', 'phone'], [1020, '#8a3a8a', undefined]];
    P.forEach((p, i) => human(p[0], 1800 + (i % 2) * 16, 0.62, t, { body: p[1], hair: ['#3a2a1a', '#c8a060', '#1a1a1a', '#8a4a1a', '#5a3a2a'][i], long: i % 2 === 1, hat: i === 2 ? 'cap' : undefined, hatCol: '#c81a1a',
      armR: p[2] ? 'up' : t > EV.td_bb ? 'point' : 'hold', prop: p[2], armL: 'hold', face: t > EV.td_bb ? 'shock' : 'smile', seed: 44620 + i, look: [0.4, -0.7], flip: i % 2 === 0 }));
    push(1180, 1820, 0.62); pencil([[0, 0], [0, -520]], { w: 4, col: '#3a3a3a', pass2: false }); blob([[0, -520], [110, -500], [0, -460]], { wash: '#e8c040', washA: 1, w: 2, col: L }); pop();
    human(1180, 1820, 0.62, t, { body: '#2a4a8a', hair: '#3a2a1a', armR: 'up', armL: 'hold', face: 'calm', seed: 44630, flip: true }); }
  function ground(t) { vgrad(1650, 2600, ['#b0a890', '#7a7260'], 1); lightPool(420, 1760, 640, 110, '#fff4d8', 0.35); castShadow(300, 1800, 130, 320, 0.5, 0.25); castShadow(760, 1840, 90, 240, 0.5, 0.2); for (let q = 0; q < 14; q++) rect(-200 + q * 110, 1650, 106, 30, { wash: '#c8c0a8', washA: 1, w: 2, col: '#5a5444' });
    for (let i = 0; i < 18; i++) { const r = rng(44640 + i); ell(-100 + r() * 1300, 1720 + r() * 300, 10 + r() * 20, 4, { wash: '#6a6250', washA: 0.4, line: false }); }
    push(560, 1900, 0.8); rect(-120, -150, 240, 150, { wash: '#c81a1a', washA: 1, w: 3, col: L }); rect(-130, -190, 260, 40, { wash: '#f0f0f0', washA: 1, w: 3, col: L }); txt('BIG BEN', 0, -162, 26, { col: '#c81a1a', font: 'Osw' });
    for (let q = 0; q < 5; q++) { push(-90 + q * 45, -120, 0.25); clockTower(0, 0, 0.12, t, {}); pop(); } for (let q = 0; q < 4; q++) ell(-80 + q * 52, -40, 16, 20, { wash: ['#1a2a6a', '#c81a1a', '#f0f0f0', '#e8c040'][q], washA: 1, w: 2, col: L }); pop();
    push(1000, 1920, 0.8); rect(-30, -90, 60, 90, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); pop(); }

  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(8, () => palace(t)); lay(4.5, () => tower(t)); lay(3.4, () => river(t)); lay(2.2, () => bridge(t)); lay(1.4, () => tourists(t)); lay(1, () => { ground(t); cat(); });
    lay(0.6, () => { pencil([[1160, 2400], [1180, 900]], { w: 30, col: '#2a3a2a', pass2: false }); ell(1180, 880, 60, 70, { wash: '#f4ecd0', washA: 1, w: 4, col: L }); });
    lay(3, () => motes(14, [0, 700, 1100, 1500], '#ffffff', t, 44650, { sp: 6, vx: 6, sz: 3, a: 0.35, wob: 10 })); depthFog('#e0e8ec', 0.05);
  };
  DIR.today = {
    outfit: 'hoodieLDN', light: { side: -1, rim: '#fff4d8' }, grade: ['#2a4a6a', 0.04],
    hud: t => { if (t > EV.td_eliz) { const k = popK(t, EV.td_eliz, 0.3); push(330, 900, k, -0.03); rect(-220, -60, 440, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('БАШНЯ ЕЛИЗАВЕТЫ', 0, -8, 40, { col: '#1a2a5a', font: 'Osw' }); txt('ИМЯ С 2012 ГОДА', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); }
      if (t > EV.td_bell - 0.1) { const k = popK(t, EV.td_bell - 0.1, 0.3); push(760, 1320, k * 0.9, 0.03); rect(-200, -60, 400, 120, { wash: 'rgba(14,18,18,0.9)', washA: 0.92, w: 3, col: LDC.gold }); txt('БИГ-БЕН = КОЛОКОЛ', 0, 14, 40, { col: LDC.goldL, font: 'Osw' }); pop(); } },
    act: () => [[S0.today, 'talk'], [EV.td_2012, 'awe'], [EV.td_eliz, 'proud'], [EV.td_bb, 'sideeye'], [EV.td_bell, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 200, s: 0.88, look: [0.7, -0.7], hand: t > EV.td_bb ? [220, -470] : [150, -300], point: t > EV.td_2012, squash: Math.abs(t - EV.td_bb) < 0.1 ? 0.06 : 0 }),
    cam: () => [[S0.today, 620, 1020, 0.04], [EV.td_2012, 660, 940, 0.08], [EV.td_eliz, 640, 960, 0.06], [EV.td_bb, 680, 900, 0.12], [S1.today, 680, 920, 0.16]]
  };
  TRANS_IN.today = { a: 0.04, b: 0.5, fx(k, t, A, B) { const e = sm(k), x = lerp(-700, 1300, e);      // двухэтажный автобус вытирает кадр
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, x), 1920); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.fillStyle = '#c8201e'; ctx.fillRect(x - 40, 0, 120, 1920); ctx.fillStyle = '#1a1a1a'; for (let q = 0; q < 8; q++) ctx.fillRect(x - 20, 120 + q * 230, 80, 140); ctx.fillStyle = '#f0e6cc'; ctx.fillRect(x - 40, 940, 120, 30); ctx.restore(); }); } };
})();
