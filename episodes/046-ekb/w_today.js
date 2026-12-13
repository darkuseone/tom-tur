/* 046 — сцена `today` (2026). Летний закат над Плотинкой — контраст с зимним хуком. Солнце садится справа за Сити (главный свет),
   розово-оранжевое небо, окна башен загораются, над прудом яхты и сапбордисты, за прудом белый храм с золотыми куполами.
   Начало — «дрон»: камера высоко над прудом и опускается к набережной. На «миллиона» — счётчик «≈ 1 550 000 · 4-Й ГОРОД РОССИИ».
   На «Плотинка» поверх гранитной плотины проступает «призрак» бревенчатой плотины 1723 — линия в линию; плашка «1723 → 2026 · ТО ЖЕ МЕСТО».
   Набережная: люди на ступенях-амфитеатре, скейтер, велосипедист, продавец мороженого, дети с шарами, пара, самокаты, собака. */
(() => {
  const L = EKC.ink, SUN = [900, 760];
  EV.td_now = wtk('t1', 'Сегодня'); EV.td_mln = wtk('t1', 'миллиона'); EV.td_plot = wtk('t1', 'Плотинка'); EV.td_same = wtk('t1', 'том');
  const ghost = t => clamp((t - EV.td_plot + 0.1) / 0.4) * (t > S1.today - 0.3 ? clamp((S1.today - t) / 0.3) : 1);

  function sky(t) { vgrad(-300, 1050, ['#2a2a6a', '#6a4a8a', '#d86a7a', '#f8a060', '#ffd890'], 1); glow(SUN[0], SUN[1], 300, '#ffe0a0', 0.55); ell(SUN[0], SUN[1], 70, 70, { wash: '#fff2c8', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const r = rng(48500 + q), x = ((r() * 1300 + t * 10) % 1500) - 200; blob([[x, 260 + q * 90], [x + 200, 236 + q * 90], [x + 460, 256 + q * 90], [x + 360, 290 + q * 90], [x + 60, 296 + q * 90]], { wash: q % 2 ? '#f8a8a0' : '#b86a9a', washA: 0.6, line: false }); }
    for (let q = 0; q < 5; q++) { const x = ((q * 260 + t * 30) % 1400) - 100, y = 500 + q * 30 + Math.sin(t * 3 + q) * 6; pencil([[x - 10, y], [x, y + 6], [x + 10, y]], { w: 3, col: '#2a2030', pass2: false }); } }
  function city(t) { hills(1010, 26, '#3a2a4a', 61, 1); ekSkyline(1010, t, { col: '#3a3058', colL: '#4a406e', church: 150 }); haze('#f0a080', 0.1); }
  function pond(t) {                                                       // пруд: дорожка от солнца, яхты, сапборды, утки
    rect(-200, 1000, 1480, 120, { wash: '#7a6a9a', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) { const yy = 1006 + q * 11, ww = 30 + q * 12 + Math.sin(t * 3 + q) * 10; ctx.save(); ctx.globalAlpha = 0.7 - q * 0.05; ctx.fillStyle = '#ffd890'; ctx.fillRect(SUN[0] - ww / 2, yy, ww, 5); ctx.restore(); }
    for (let q = 0; q < 3; q++) { const x = ((q * 420 + t * 16) % 1400) - 100; push(x, 1060, 0.5); blob([[-60, 0], [60, 0], [44, 16], [-44, 16]], { wash: '#f2ece0', washA: 1, w: 1.6, col: L }); pencil([[0, 0], [0, -150]], { w: 3, col: L, pass2: false }); shape([[4, -146], [70, -10], [4, -10]], { wash: q % 2 ? '#f2ece0' : '#e85a4a', washA: 1, w: 1.6, col: L }); pop(); }
    for (let q = 0; q < 3; q++) { const x = 200 + q * 300 + Math.sin(t * 0.5 + q) * 30; rect(x - 40, 1080, 80, 8, { wash: '#e8b030', washA: 1, w: 1, col: L }); human(x, 1080, 0.24, t, { body: ['#3a8ae0', '#e83a5a', '#2aa870'][q], skin: '#f0c8a8', hat: 'cap', legs: '#2a2a2a', armR: 'hold', prop: 'oar', seed: 4870 + q }); } }
  function mid(t) { blob([[-200, 1110], [1300, 1100], [1300, 1180], [-200, 1180]], { wash: '#5a8a4a', washA: 1, w: 2, col: L });
    waterTower(150, 1110, 0.62, t, { lit: true }); founders(880, 1120, 0.6, t);
    for (const [x, sd, h] of [[40, 48541, 150], [260, 48542, 130], [560, 48543, 170], [700, 48544, 140], [1040, 48545, 160]]) snowTree(x, 1112, 0.8, sd, { h, snow: false, leaves: '#3a7a3a' });
    for (const x of [470, 640, 760]) lampEK(x, 1112, 0.36, t); }
  function dam(t) { plotinka(540, 1340, 1.02, t, { lamps: true });
    const g = ghost(t); if (g > 0) { ctx.save(); ctx.globalAlpha = 0.62 * g; plotinka(540, 1340, 1.02, t, { era: 1723, wheel: true, flow: 0 }); ctx.restore(); }
    for (let q = 0; q < 5; q++) { const x = (q * 230 + t * (q % 2 ? 22 : -18) + 2000) % 1240 - 80; human(x, 1106, 0.42, t, { body: ['#f2ece0', '#e85a4a', '#3a8ae0', '#e8b030', '#8a5ac0'][q], skin: '#f0c8a8', hat: ['cap', 'bun', 'none', 'cap', 'bun'][q], legs: '#3a3a4a', armL: 'swing', armR: q === 2 ? 'hold' : 'swing', prop: q === 2 ? 'phone' : undefined, seed: 4880 + q, flip: q % 2 ? 1 : -1, long: q % 2 }); } }
  function river(t) { iset(-200, 1280, 1340, 1470, t, { refl: [[200, '#ffd890'], [SUN[0], '#ffe8b0']], flow: 50, col: '#6a6a9a', colD: '#2a2a5a', colL: '#f0c0b0' }); }
  function steps(t) {                                                      // ступени-амфитеатр, люди сидят, скейтер, велосипедист, мороженщик, дети с шарами
    for (let q = 0; q < 4; q++) rect(-200, 1470 + q * 34, 1480, 34, { wash: q % 2 ? '#b8b0a8' : '#a8a098', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 7; q++) { const r = rng(48560 + q), x = 60 + q * 150 + r() * 30, y = 1500 + (q % 3) * 34; human(x, y, 0.5, t, { body: ['#e85a4a', '#3a8ae0', '#f2ece0', '#2aa870', '#e8b030', '#8a5ac0', '#2a2a3a'][q], skin: q % 3 ? '#f0c8a8' : '#c89878', hat: ['cap', 'bun', 'none', 'cap', 'bun', 'none', 'cap'][q], hatCol: '#2a2a3a', long: q % 2, legs: '#2a3a5a', armR: q === 3 ? 'hold' : 'down', prop: q === 3 ? 'phone' : undefined, seed: 4890 + q, face: 'smile' }); }
    const sx = ((t - S0.today) * 220) % 1500 - 200; human(sx, 1620, 0.62, t, { body: '#2a2a2a', skin: '#f0c8a8', hat: 'cap', hatCol: '#e83a3a', legs: '#3a3a5a', armL: 'up', armR: 'swing', seed: 4900, face: 'grin' }); rect(sx - 50, 1620, 100, 10, { wash: '#e8b030', washA: 1, w: 1.4, col: L });
    push(900, 1640, 0.8); rect(-80, -120, 160, 100, { wash: '#f2ece0', washA: 1, w: 2, col: L }); shape([[-100, -120], [0, -200], [100, -120]], { wash: '#e85a8a', washA: 1, w: 2, col: L }); for (const wx of [-50, 50]) ell(wx, -14, 18, 18, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); txt('МОРОЖЕНОЕ', 0, -70, 20, { col: '#c8302a', font: 'Osw' }); pop();
    human(1010, 1650, 0.64, t, { body: '#e85a4a', skin: '#f0c8a8', hat: 'cap', hatCol: '#f2ece0', legs: '#2a2a2a', armR: 'hold', seed: 4901, face: 'smile', flip: -1 }); }
  function ground(t) {                                                     // гранитная плитка, клумба, самокаты, скамья, урна, шары, голуби
    rect(-300, 1640, 1680, 600, { wash: '#b0a8a0', washA: 1, line: false }); for (let q = 0; q < 10; q++) pencil([[-200, 1660 + q * 30], [1300, 1660 + q * 30]], { w: 1.4, col: '#8a827a', a: 0.6, pass2: false }); for (let q = 0; q < 30; q++) pencil([[-200 + q * 50, 1640], [-280 + q * 58, 1920]], { w: 1.2, col: '#8a827a', a: 0.4, pass2: false });
    lightPool(560, 1760, 640, 170, 'rgba(255,210,150,0.45)', 0.6);
    blob([[620, 1900], [660, 1820], [820, 1810], [860, 1880]], { wash: '#4a7a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) { const r = rng(48600 + q); ell(650 + r() * 190, 1830 + r() * 50, 10, 10, { wash: ['#e83a5a', '#ffd040', '#f2ece0'][q % 3], washA: 1, w: 1, col: L }); }
    for (const x of [100, 160]) { push(x, 1800, 0.8); pencil([[-40, 0], [40, 0]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[30, 0], [20, -120]], { w: 5, col: '#2aa870', pass2: false }); pencil([[10, -120], [36, -120]], { w: 5, col: '#2a2a2a', pass2: false }); ell(-40, 4, 10, 10, { wash: '#2a2a2a', washA: 1, line: false }); ell(40, 4, 10, 10, { wash: '#2a2a2a', washA: 1, line: false }); pop(); }
    binEK(980, 1760, 0.8); for (let q = 0; q < 4; q++) { const x = 430 + q * 36 + Math.sin(t * 4 + q) * 5, y = 1840; blob([[x - 14, y], [x - 4, y - 16], [x + 14, y - 12], [x + 18, y], [x, y + 4]], { wash: '#7a7a8a', washA: 1, w: 1.4, col: L }); }
    dogEK(860 - ((t - S0.today) * 40), 1880, 0.55, t, '#e8d8b8', 4902, { flip: -1 }); }
  function front(t) { for (let q = 0; q < 16; q++) { const r = rng(48640 + q), x = q < 8 ? -60 + r() * 160 : 980 + r() * 160, y = 1700 + r() * 260; ell(x, y, 50 + r() * 30, 40 + r() * 20, { wash: q % 3 ? '#2a5a2a' : '#3a7a3a', washA: 1, w: 1.4, col: '#14301a' }); if (q % 3 === 0) ell(x + 10, y - 10, 16, 16, { wash: '#c88ad8', washA: 1, line: false }); } }
  function hud(t) {
    if (t > EV.td_mln - 0.15 && t < EV.td_plot) { const k = popK(t, EV.td_mln - 0.15, 0.35), n = Math.round(lerp(0, 1550, sm(clamp((t - EV.td_mln + 0.15) / 0.7)))) * 1000;
      push(540, 820, k, -0.02); rect(-300, -90, 600, 180, { wash: 'rgba(12,10,20,0.92)', washA: 0.94, w: 3, col: EKC.malL }); txt('≈ ' + n.toLocaleString('ru-RU').replace(/,/g, ' '), 0, -22, 64, { col: EKC.paper, font: 'Osw' }); txt('4-Й ГОРОД РОССИИ', 0, 46, 32, { col: EKC.malXL, font: 'Osw' }); pop(); }
    if (t > EV.td_plot + 0.15) ekPlate(t, EV.td_plot + 0.15, 540, 800, 1.4, '1723 → 2026', 'ТО ЖЕ МЕСТО', { col: EKC.copperL, c2: EKC.goldL }); }

  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => city(t)); lay(10, () => pond(t)); lay(6, () => mid(t)); lay(3.2, () => dam(t)); lay(2.4, () => river(t)); lay(1.8, () => steps(t)); lay(1.5, () => ground(t));
    lay(1, () => { castShadow(300, 1700, 120, 320, -1.0, 0.3, '#3a1a3a'); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(30, [0, 800, 1080, 1700], '#ffe8b0', t, 48680, { sp: 6, vx: 8, sz: 3, a: 0.5, wob: 20, add: true }));
    lay(14, () => rays(SUN[0], SUN[1], 3.6, 0.8, 1400, '#ffe0a0', 0.12, 7, t));
    scr(() => moodDark(500, 1250, 600, 1300, '#1a0a20', 0.3)); depthFog('#f0a080', 0.03);
  };
  DIR.today = {
    outfit: 'hoodieEKB', light: { side: 1, rim: '#ffc890' }, grade: ['#4a2a3a', 0.04], hud,
    act: () => [[S0.today, 'proud'], [EV.td_mln, 'awe'], [EV.td_plot, 'smug'], [EV.td_same, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.today - 0.15) / 0.9);
      return Object.assign(b, { x: lerp(-120, 300, sm(w1)), y: 1700, s: 0.92, walk: w1 > 0 && w1 < 1 ? t * 9 : 0, look: t > EV.td_plot ? [0.7, -0.5] : [0.5, -0.3], point: t > EV.td_plot && t < EV.td_same + 0.3, hand: t > EV.td_mln && t < EV.td_plot ? [220, -620] : [150, -300] }); },
    cam: () => [[S0.today, 540, 700, -0.12], [S0.today + 0.8, 540, 1030, -0.02], [EV.td_plot - 0.1, 540, 1050, 0.04], [EV.td_same, 560, 1070, 0.08], [S1.today, 560, 1070, 0.1]]
  };
  TRANS_IN.today = { a: 0.08, b: 0.34, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); const n = 6, cs = W / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < Math.ceil(H / cs); j++) { const d = clamp(e * 1.8 - (Math.abs(i - 2.5) + Math.abs(j - 5.5)) * 0.07); if (d <= 0) continue; const x = i * cs, y = j * cs, s = d;
      ctx.save(); ctx.beginPath(); ctx.rect(x + cs / 2 * (1 - s), y + cs / 2 * (1 - s), cs * s, cs * s); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      if (d < 1) { ctx.save(); ctx.globalAlpha = 1 - d; ctx.fillStyle = (i + j) % 2 ? '#1d7a5a' : '#5cc69a'; ctx.fillRect(x + cs / 2 * (1 - s), y + cs / 2 * (1 - s), cs * s, cs * s); ctx.restore(); } } }); } };
})();
