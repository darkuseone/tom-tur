/* 047 — 1924, генплан Таманяна. Мастерская архитектора: большое окно, в окне — Арарат (якорь), дневной свет из окна
   (главный источник) падает пятном на чертёжный стол. На столе лист генплана в перспективе: Том-архитектор ведёт карандашом —
   проявляются кольцевой бульвар, лучи улиц, овал главной площади. «из розового туфа» — из бумаги вырастают розовые
   макеты: Дом правительства с арками, круглая опера, кварталы. «на сто пятьдесят тысяч» — счётчик 0 → 150 000,
   каменный «ЧЕК № 5». Вокруг: помощники за кульманами, рулоны чертежей, рейсшина, лампа, гипсовый бюст, за окном рабочие
   несут туфовый блок, строительные леса. */
(() => {
  const L = YC.ink, WIN = [580, 700];
  EV.tm_draw = WT('s8', 'нарисовал'); EV.tm_new = WT('s8', 'заново'); EV.tm_tuff = WT('s8', 'розового'); EV.tm_150 = WT('s8', 'сто');
  const dk = t => clamp((t - S0.tamanyan - 0.2) / (EV.tm_tuff - S0.tamanyan - 0.3)), rise = t => clamp((t - EV.tm_tuff) / 0.9);
  const PC = [640, 1430], SH = -0.42, SQ = 0.5;                            // центр плана, наклон и сжатие листа
  const PP = (x, y) => [PC[0] + x + SH * y, PC[1] + SQ * y];

  function wall(t) { rect(-300, -300, 1680, 1600, { wash: '#d8c0a0', washA: 1, line: false }); for (let i = 0; i < 18; i++) pencil([[-200 + i * 90, 200], [-200 + i * 90, 1300]], { w: 1.2, col: '#b8a080', a: 0.35, pass2: false });
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0] - 270, WIN[1] - 230, 540, 460); ctx.clip();
    vgrad(WIN[1] - 240, WIN[1] + 240, ['#7aa0d0', '#c8d8e8', '#f8e8d0'], 1); ararat(WIN[0] + 40, WIN[1] + 150, 0.5, t, { side: 1, glowSnow: 0.3, cloud: 0.4 });
    rect(WIN[0] - 280, WIN[1] + 150, 560, 100, { wash: '#b8a070', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const x = WIN[0] - 220 + i * 130; rect(x, WIN[1] + 90, 80, 60, { wash: YC.tuff, washA: 1, w: 1.2, col: L }); }
    pencil([[WIN[0] + 140, WIN[1] + 150], [WIN[0] + 140, WIN[1] - 10]], { w: 3, col: '#6a4a22', pass2: false }); pencil([[WIN[0] + 200, WIN[1] + 150], [WIN[0] + 200, WIN[1] - 10]], { w: 3, col: '#6a4a22', pass2: false }); for (let i = 0; i < 4; i++) pencil([[WIN[0] + 130, WIN[1] + 140 - i * 40], [WIN[0] + 210, WIN[1] + 140 - i * 40]], { w: 3, col: '#6a4a22', pass2: false });
    const wx = WIN[0] - 260 + ((t - S0.tamanyan) * 60) % 560; for (let i = 0; i < 2; i++) human(wx + i * 60, WIN[1] + 196, 0.18, t, { body: '#6a5a4a', skin: '#d8a070', hat: 'cap', legs: '#3a2a1a', armL: 'up', armR: 'up', seed: 5600 + i, face: 'calm' });
    rect(wx - 10, WIN[1] + 120, 80, 24, { wash: YC.tuffO, washA: 1, w: 1.2, col: L });
    for (let i = 0; i < 3; i++) human(WIN[0] + 150 + (i % 2) * 40, WIN[1] + 140 - i * 40, 0.12, t, { body: ['#e8d8b0', '#6a5a4a', '#3a5a8a'][i], skin: '#d8a070', hat: 'cap', legs: '#3a2a1a', armR: (FRAME >> 2) % 2 ? 'up' : 'hold', seed: 5605 + i, face: 'calm', flip: i % 2 ? -1 : 1 });   // каменщики на лесах
    ctx.restore();
    rect(WIN[0] - 280, WIN[1] - 240, 560, 480, { wash: 'none', washA: 0, w: 14, col: '#5a3a1e' }); pencil([[WIN[0], WIN[1] - 236], [WIN[0], WIN[1] + 236]], { w: 10, col: '#5a3a1e', pass2: false }); pencil([[WIN[0] - 276, WIN[1]], [WIN[0] + 276, WIN[1]]], { w: 10, col: '#5a3a1e', pass2: false });
    rect(WIN[0] - 300, WIN[1] + 236, 600, 26, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); }
  function shelves(t) {                                                       // стеллажи: рулоны, папки, гипсовый бюст, макет купола, лампа
    for (const sx of [-60, 960]) { rect(sx, 420, 200, 860, { wash: '#6a4428', washA: 1, w: 2.4, col: L }); for (let i = 0; i < 4; i++) { rect(sx, 520 + i * 200, 200, 14, { wash: '#4a2a14', washA: 1, line: false });
      for (let j = 0; j < 5; j++) { const r = rng(5610 + i * 5 + j + sx); if (r() < 0.5) ell(sx + 24 + j * 36, 500 + i * 200, 14, 14, { wash: '#f2e8d0', washA: 1, w: 1.4, col: L }); else rect(sx + 10 + j * 38, 430 + i * 200 + r() * 30, 30, 90 - r() * 30, { wash: ['#8a2a2a', '#2a4a6a', '#3a5a3a', '#a8743a'][j % 4], washA: 1, w: 1.2, col: L }); } } }
    push(1060, 900, 0.8); ell(0, -60, 40, 50, { wash: '#f2ece0', washA: 1, w: 2, col: L }); blob([[-50, 0], [50, 0], [40, -30], [-40, -30]], { wash: '#e8e2d6', washA: 1, w: 2, col: L }); pop();
    pencil([[540, -200], [540, 300]], { w: 3, col: '#2a2a2a', pass2: false }); poly([[480, 300], [600, 300], [570, 250], [510, 250]], { wash: '#3a6a4a', washA: 1, w: 2, col: L }); }
  function helpers(t) {                                                       // помощники за кульманами
    for (const [x, fl, sd] of [[120, 1, 5620], [960, -1, 5621]]) { push(x, 1290, 0.8); pencil([[-60, 0], [-40, -200]], { w: 5, col: '#5a3a1e', pass2: false }); pencil([[60, 0], [40, -200]], { w: 5, col: '#5a3a1e', pass2: false });
      push(0, -230, 1, fl * 0.3); rect(-110, -100, 220, 160, { wash: '#f6f0e2', washA: 1, w: 2, col: L }); for (let i = 0; i < 4; i++) pencil([[-90, -70 + i * 34], [80 - i * 20, -70 + i * 34]], { w: 1.4, col: '#3a5a8a', a: 0.7, pass2: false }); pop(); pop();
      human(x + fl * 110, 1300, 0.5, t, { body: fl > 0 ? '#3a3a4a' : '#6a5a4a', skin: '#e2b48e', hat: 'none', legs: '#2a2a2a', armR: 'point', seed: sd, face: t > EV.tm_150 ? 'shock' : 'calm', flip: -fl }); }
    human(860, 1330, 0.46, t, { body: '#e8e0d0', skin: '#d8a070', hat: 'cap', legs: '#3a3a4a', armR: 'hold', prop: 'scroll', seed: 5622, face: t > EV.tm_tuff ? 'smile' : 'calm', flip: -1 }); }
  function table(t) { const k = dk(t), r = rise(t);
    poly([[-200, 1300], [1300, 1300], [1300, 1680], [-200, 1680]], { wash: '#7a4a28', washA: 1, w: 3, col: L }); for (let i = 0; i < 6; i++) pencil([[-200, 1330 + i * 56], [1300, 1328 + i * 56]], { w: 1.4, col: '#4a2a14', a: 0.5, pass2: false });
    const sheet = [PP(-330, -240), PP(330, -240), PP(330, 240), PP(-330, 240)]; ctx.save(); ctx.globalAlpha = 0.3; poly(sheet.map(([x, y]) => [x + 12, y + 12]), { wash: '#1a0a04', washA: 1, line: false }); ctx.restore();
    poly(sheet, { wash: '#f4ecd8', washA: 1, w: 2.4, col: L });
    push(PC[0], PC[1]); ctx.transform(1, 0, SH, SQ, 0, 0);
    const ring = []; for (let i = 0; i <= 60 * clamp(k * 1.6); i++) { const a = i / 60 * 6.283 - 1.6; ring.push([Math.cos(a) * 210 + Math.sin(a * 3) * 8, Math.sin(a) * 170]); } if (ring.length > 1) pencil(ring, { w: 7, col: '#3a7a3a', pass2: false });
    for (let i = 0; i < 8; i++) { const kk = clamp(k * 2 - 0.5 - i * 0.05); if (kk <= 0) continue; const a = i / 8 * 6.283; pencil([[Math.cos(a) * 40, Math.sin(a) * 34], [Math.cos(a) * (40 + 260 * kk), Math.sin(a) * (34 + 200 * kk)]], { w: 3, col: '#3a3a5a', pass2: false }); }
    if (k > 0.4) pencil(ellPts(0, 10, 60 * clamp((k - 0.4) * 3), 44 * clamp((k - 0.4) * 3), 0, 0.05, 30), { w: 4, col: YC.pom, pass2: false });
    if (k > 0.6) for (let i = 0; i < 16; i++) { const r2 = rng(5630 + i), a = r2() * 6.283, d = 80 + r2() * 180; rect(Math.cos(a) * d - 14, Math.sin(a) * d * 0.8 - 10, 28, 20, { wash: 'none', washA: 0, w: 1.4, col: '#5a5a6a', a: clamp((k - 0.6) * 3) }); }
    txt('ЕРЕВАН · 1924', 0, 205, 26, { col: '#3a2416', font: 'Osw', a: clamp(k * 3) }); pop();
    if (r > 0) { const B = [[0, 10, 'gov'], [-120, 110, 'opera'], [150, -80, 'blk'], [-180, -60, 'blk'], [190, 90, 'blk'], [40, -150, 'blk'], [-60, 170, 'blk'], [260, -10, 'blk']];
      B.sort((a, b) => a[1] - b[1]).forEach(([x, y, kind], i) => { const rr = clamp(r * 1.6 - i * 0.08); if (rr <= 0) return; const [sx, sy] = PP(x, y); push(sx, sy, 0.62); ctx.transform(1, 0, 0, sm(rr), 0, 0);
        if (kind === 'gov') { rect(-110, -110, 220, 110, { wash: YC.tuff, washA: 1, w: 2, col: L }); for (let j = 0; j < 6; j++) poly([[-96 + j * 34, 0], [-96 + j * 34, -60], [-82 + j * 34, -76], [-68 + j * 34, -60], [-68 + j * 34, 0]], { wash: YC.tuffD, washA: 1, w: 1.2, col: L }); rect(-30, -160, 60, 50, { wash: YC.tuffL, washA: 1, w: 1.6, col: L }); }
        else if (kind === 'opera') { ell(0, -40, 90, 40, { wash: YC.tuffL, washA: 1, w: 2, col: L }); rect(-90, -40, 180, 40, { wash: YC.tuff, washA: 1, w: 2, col: L }); ell(0, -80, 50, 24, { wash: YC.tuffO, washA: 1, w: 1.6, col: L }); }
        else { rect(-44, -70, 88, 70, { wash: i % 2 ? YC.tuff : YC.tuffO, washA: 1, w: 1.6, col: L }); for (let j = 0; j < 3; j++) rect(-34 + j * 26, -56, 14, 16, { wash: '#5a2a22', washA: 1, line: false }); }
        pop(); }); }
    push(980, 1600, 1); rect(-150, -10, 300, 16, { wash: '#c8a060', washA: 1, w: 1.6, col: L }); rect(-170, -30, 30, 56, { wash: '#a8743a', washA: 1, w: 1.6, col: L }); pop();
    push(160, 1520, 1); ell(0, 0, 50, 18, { wash: '#2a2a3a', washA: 1, w: 2, col: L }); rect(-20, -40, 40, 40, { wash: '#2a2a3a', washA: 1, w: 1.4, col: L }); pop();
    for (let i = 0; i < 3; i++) { push(1080 + i * 40, 1460 + i * 30, 1, 0.3); rect(-120, -16, 240, 32, { wash: '#f2e8d0', washA: 1, w: 1.6, col: L }); ell(120, 0, 10, 16, { wash: '#e8dcc0', washA: 1, w: 1.4, col: L }); pop(); }
    lightPool(620, 1420, 560, 200, 'rgba(255,240,200,0.5)', 0.7); }
  function front(t) { push(80, 1880, 1.3, -0.1); rect(-140, -60, 280, 60, { wash: '#5a3a1e', washA: 1, w: 2.4, col: L }); for (let i = 0; i < 5; i++) pencil([[-120 + i * 50, -60], [-130 + i * 54, -110]], { w: 6, col: ['#c8201a', '#2a5a9a', '#e8b030', '#3a7a3a', '#1a1a1a'][i], pass2: false }); pop();
    push(980, 1900, 1.2, 0.12); poly([[-160, 0], [160, 0], [0, -200]], { wash: 'rgba(200,220,240,0.4)', washA: 1, w: 3, col: '#2a3a4a' }); poly([[-90, -20], [90, -20], [0, -130]], { wash: '#d8c0a0', washA: 1, w: 2, col: '#2a3a4a' }); pop(); }

  WORLD.tamanyan = (t, u, cat) => {
    lay(9, () => wall(t)); lay(7, () => shelves(t)); lay(9, () => rays(WIN[0], WIN[1], 1.9, 0.6, 1300, '#fff2d0', 0.12, 6, t)); lay(4, () => helpers(t));
    lay(1.3, () => table(t)); lay(1, () => { castShadow(240, 1720, 110, 300, 0.7, 0.28, '#2a1a0a'); cat(); }); lay(0.62, () => front(t));
    lay(2, () => motes(30, [200, 500, 1000, 1500], '#fff4d8', t, 5640, { sp: 4, vx: 8, sz: 3, a: 0.5, wob: 20, add: true }));
    scr(() => moodDark(580, 1100, 520, 1200, '#1a0e08', 0.42)); depthFog('#f0e0c0', 0.02);
  };
  DIR.tamanyan = {
    outfit: 'architect', light: { side: 1, rim: '#fff0c8' }, grade: ['#5a4a2a', 0.06],
    hud: t => { if (t > EV.tm_150 - 0.05) { const n = Math.round(lerp(0, 150, sm(clamp((t - EV.tm_150) / 0.9)))) * 1000; stoneCheck(t, EV.tm_150 - 0.05, 820, 820, [['ГЕНПЛАН', '#3a2416', 36], [n.toLocaleString('ru-RU').replace(/\s|,/g, ' '), YC.pom, 52], ['ЖИТЕЛЕЙ', '#3a2416', 30]], { head: 'ЧЕК № 5', seed: 5650 }); } },
    act: () => [[S0.tamanyan, 'proud'], [EV.tm_draw, 'smug'], [EV.tm_tuff, 'awe'], [EV.tm_150, 'grin']],
    pose: (t, u, b) => { const k = dk(t), a = k * 6.283 * 1.5; return Object.assign(b, { x: 250, y: 1720, s: 0.92, look: [0.8, 0.4], prop: 'brush', propAng: 0.6, hand: k > 0 && k < 1 ? [330 + Math.cos(a) * 40, -280 + Math.sin(a) * 20] : t > EV.tm_150 ? [180, -420] : [300, -300], point: t > EV.tm_150 }); },
    cam: () => [[S0.tamanyan, 560, 980, -0.02], [EV.tm_new, 600, 1180, 0.1], [EV.tm_150, 600, 1160, 0.12], [S1.tamanyan, 600, 1140, 0.1]]
  };
  TRANS_IN.tamanyan = { a: 0.1, b: 0.3, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.translate(0, -e * 1950); ctx.drawImage(A, 0, 0);   // лист-калька уезжает вверх, как сдёрнутый с кульмана
      ctx.fillStyle = '#f2ead6'; ctx.fillRect(0, 1910, 1080, 40); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.strokeRect(0, 1910, 1080, 40); ctx.restore(); }); } };
  KEYW.push('заново:');
})();
