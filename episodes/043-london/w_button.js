/* 043 — сцена `button` (2026, петля к хуку): ночь, Том снаружи на карнизе огромного светящегося циферблата башни Елизаветы, внизу
   ночной Лондон: Темза с огнями, мост с автобусами и толпой, Колесо обозрения, голуби спят на карнизе, горгулья, прожектор подсветки.
   На «Отправь» — телефон: чат «Это не Биг-Бен 😼 — башня Елизаветы. Биг-Бен — колокол» и кнопка «ОТПРАВИТЬ»; минутная стрелка щёлкает.
   На «Пиши» — «ПОДПИШИСЬ», Том запрыгивает на минутную стрелку (лицо выше плашки), стрелка прогибается; висит до конца, хвост 0,8 с.
   Здесь же — бейдж-сквозная нить «ЗВУК ЛОНДОНА» (ldBadge из london.js) во всех сценах эпох. */
(() => {
  const L = LDC.ink, GR = 1560;
  EV.bt_send = wtk('x1', 'Отправь'); EV.bt_name = wtk('x1', 'Биг-Беном.'); EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('Отправь', 'Биг-Беном.');
  const DX = 560, DY = 760, DR = 400;
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(820, 1100, 0.85 * k, 0.06);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    rect(-130, -230, 260, 50, { wash: '#1a2a5a', washA: 1, line: false }); txt('Другу', 0, -198, 26, { col: '#ffffff', font: 'Osw' });
    rect(-110, -160, 220, 150, { wash: '#dceaf6', washA: 1, w: 1.4, col: '#8aa0b8' }); txt('Это НЕ Биг-Бен!', 0, -120, 26, { col: '#c8201e', font: 'Osw' }); txt('Это башня', 0, -84, 22, { col: L, font: 'Osw' }); txt('Елизаветы', 0, -54, 22, { col: L, font: 'Osw' });
    push(0, 60); clockTower(0, 60, 0.07, t, {}); pop();
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  function night(t) { vgrad(-400, 2200, ['#060a16', '#121a30', '#2a2a40', '#4a3a3a'], 1);
    for (let q = 0; q < 60; q++) { const r = rng(44701 + q); ell(r() * 1400 - 150, r() * 900 - 200, 2, 2, { wash: '#e0e8ff', washA: 0.5 + 0.4 * Math.sin(t * 3 + q), line: false }); }
    ell(940, 120, 50, 50, { wash: '#f4f0dc', washA: 1, line: false }); glow(940, 120, 160, 'rgba(240,240,220,1)', 0.4); }
  function city(t) { const y0 = 1700;
    for (let i = 0; i < 20; i++) { const r = rng(44710 + i), x = -300 + i * 90, h = 80 + r() * 200; rect(x, y0 - h, 64, h, { wash: '#141a2a', washA: 1, w: 1, col: '#0a0e18' });
      for (let w = 0; w < 6; w++) { if (rng(44740 + i * 10 + w)() > 0.5) rect(x + 8 + (w % 2) * 26, y0 - h + 14 + Math.floor(w / 2) * 34, 16, 20, { wash: '#ffd88a', washA: 0.85, line: false }); } }
    push(1080, y0, 0.9); pencil(ellPts(0, -300, 260, 260, 0, 0, 50), { w: 6, col: '#6a8ac8', pass2: false }); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283 + t * 0.05; ell(Math.cos(a) * 260, -300 + Math.sin(a) * 260, 10, 9, { wash: '#a8c8ff', washA: 1, line: false }); } glow(0, -300, 300, 'rgba(120,160,255,1)', 0.25); pop();
    poly([[160, y0], [210, y0 - 520], [260, y0]], { wash: '#3a4656', washA: 1, w: 1.4, col: '#1a2230' }); for (let q = 0; q < 10; q++) ell(200 + (q % 3) * 14, y0 - 460 + q * 44, 3, 3, { wash: '#ffe0a0', washA: 1, line: false });
    thamesBand(y0, y0 + 200, t, { col: '#0e1828', colD: '#060a14', hl: '#ffd88a' });
    for (let q = 0; q < 14; q++) pencil([[-200 + q * 110, y0 + 40 + (q % 3) * 40], [-140 + q * 110, y0 + 42 + (q % 3) * 40]], { w: 4, col: '#ffd88a', a: 0.4 + 0.3 * Math.sin(t * 3 + q), pass2: false });
    rect(-300, y0 + 90, 1800, 30, { wash: '#2a4a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) { ell(-200 + q * 200, y0 + 70, 8, 10, { wash: '#ffe8b0', washA: 1, line: false }); glow(-200 + q * 200, y0 + 70, 40, 'rgba(255,232,176,1)', 0.6); }
    crowd(-200, 1300, y0 + 90, 16, t, 44750, { s: 0.35, phones: 0.4, dy: 6 });
    for (let q = 0; q < 2; q++) { const x = ((t - S0.button) * 80 + q * 700) % 1700 - 300; push(x, y0 + 90, 0.35); busRM(0, 0, 1, t); pop(); } }
  function dialWall(t) {
    rect(DX - 640, DY - 640, 1280, 1460, { wash: '#8a7a5a', washA: 1, w: 3, col: L });
    for (let q = 0; q < 26; q++) pencil([[DX - 640, DY - 640 + q * 56], [DX + 640, DY - 640 + q * 56]], { w: 1.4, col: '#5a4a30', a: 0.5, pass2: false });
    for (const sx of [-1, 1]) { rect(DX + sx * 560 - 40, DY - 640, 80, 1460, { wash: '#a8946a', washA: 1, w: 3, col: L }); for (let q = 0; q < 10; q++) poly([[DX + sx * 560 - 30, DY - 600 + q * 140], [DX + sx * 560, DY - 660 + q * 140], [DX + sx * 560 + 30, DY - 600 + q * 140]], { wash: LDC.gold, washA: 1, w: 1.5, col: L }); }
    glow(DX, DY, DR * 1.4, 'rgba(255,230,160,1)', 0.35);
    const tick = Math.floor((t - S0.button) * 1) * 0.105 + (t > EV.bt_send ? 0.105 : 0);
    clockFace(DX, DY, DR, t, { lit: true, h: 0.1, m: 1.05 + tick });
    rect(DX - DR - 80, DY + DR + 30, 2 * DR + 160, 46, { wash: '#a8946a', washA: 1, w: 3, col: L });
    txt('DOMINE SALVAM FAC REGINAM NOSTRAM VICTORIAM PRIMAM', DX, DY + DR + 62, 20, { col: LDC.goldL, font: 'Osw' });
    for (let q = 0; q < 3; q++) { const x = DX - 380 + q * 70; ell(x, DY + DR + 20, 24, 16, { wash: '#7a7a84', washA: 1, w: 2, col: L }); ell(x + 18, DY + DR + 6, 10, 9, { wash: '#6a6a74', washA: 1, w: 1.5, col: L }); } }
  function front(t) { push(1080, 1900, 1.2); blob([[-200, 0], [-160, -200], [-60, -260], [40, -220], [60, -120], [0, 0]], { wash: '#6a5a40', washA: 1, w: 4, col: L }); ell(-80, -200, 16, 12, { wash: '#ffcf6a', washA: 1, w: 2, col: L });
    poly([[-40, -250], [-10, -320], [0, -240]], { wash: '#6a5a40', washA: 1, w: 3, col: L }); pop();
    push(-40, 2000, 1.2); rect(-100, -60, 200, 60, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); glow(40, -60, 200, 'rgba(255,240,200,1)', 0.5); pop(); shaft(40, 1920, 260, 1600, -0.25, '#fff4d8', 0.12); }
  WORLD.button = (t, u, cat) => {
    lay(40, () => night(t)); lay(9, () => city(t)); lay(1.5, () => dialWall(t)); lay(1, () => { cat(); phone(t); }); lay(0.6, () => front(t));
    lay(3, () => fogBank(t, 1500, 0.25, 44760, { n: 6, col: '#6a7a9a', sp: 10 })); lay(2, () => motes(20, [100, 400, 1000, 1500], '#ffe8b8', t, 44761, { sp: 6, vx: 4, sz: 3, a: 0.5, wob: 10 })); depthFog('#0a1020', 0.05);
  };
  DIR.button = {
    outfit: 'hoodieLDN', light: { side: 1, rim: '#ffe0a0' }, grade: ['#0a1428', 0.06],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.bt_name, 'sideeye'], [EV.endcard, 'wink']],
    pose: (t, u, b) => { const hp = clamp((t - EV.endcard) / 0.4);
      return Object.assign(b, { x: lerp(330, 420, sm(hp)), y: lerp(1260, 980, sm(hp)) - Math.sin(hp * Math.PI) * 80, s: 0.82, look: t > EV.endcard ? [0, 0] : [0.6, -0.1], hand: t > EV.endcard ? [150, -360] : [170, -330],
        point: t > EV.bt_send && t < EV.endcard, squash: Math.abs(t - S0.button - 0.25) < 0.12 || Math.abs(t - EV.endcard - 0.42) < 0.1 ? 0.06 : 0 }); },
    cam: () => [[S0.button, 560, 1000, 0.02], [EV.bt_send, 600, 1020, 0.08], [EV.endcard - 0.1, 560, 980, 0.04], [EV.endcard + 0.2, 560, 960, -0.02, 'x'], [DUR, 560, 960, -0.02]]
  };
  TRANS_IN.button = { a: 0.1, b: 0.35, fx(k, t, A, B) { const e = sm(k);      // день гаснет: стрелки часов прокручивают ночь
    scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(A, 0, 0); ctx.restore(); ctx.save(); ctx.globalAlpha = Math.sin(e * Math.PI) * 0.8; ctx.translate(540, 900); ctx.rotate(e * 12.566);
      ctx.fillStyle = '#e2b23c'; ctx.fillRect(-12, -700, 24, 700); ctx.rotate(-e * 11); ctx.fillRect(-16, -420, 32, 420); ctx.restore(); }); } };
  // сквозная нить: бейдж «ЗВУК ЛОНДОНА» в каждой эпохе
  Object.keys(LD_SND).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); ldBadge(t, n); }; });
})();
