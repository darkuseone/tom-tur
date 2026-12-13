/* 046 — сцена `button` (кнопка, 2026, зимний вечер на Плотинке — петля к хуку). Тот же прохожий с кофе, теперь слева; Том достаёт телефон.
   «Отправь» — над Томом крупно чат: сообщение друга «ЕКБ НАЗВАЛИ В ЧЕСТЬ ЕКАТЕРИНЫ II», Том печатает (три точки).
   «Вторую» — «II» зачёркнуто красным, сверху зелёное «I», зелёный ответ «НЕТ — ПЕРВОЙ! · 1723» с ✓✓; у прохожего звякает телефон — он читает и хохочет.
   «Пиши» — телефон улетает, ПОДПИШИСЬ (движок, EV.endcard), Том отходит вправо и машет, кадр держится до конца. Одна концовка: после голоса ничего не происходит.
   Переход: летнее «сегодня» → зима — метель-вихрь снега заметает кадр справа налево. */
(() => {
  const L = EKC.ink, GR = '#2a9a6a', GRL = '#6ad8a0', RD = '#ff3a2a';
  EV.bt_send = wtk('x1', 'Отправь'); EV.bt_who = wtk('x1', 'думает'); EV.bt_two = wtk('x1', 'Вторую.'); EV.endcard = wtk('x1', 'Пиши');
  const PX = 620, PY = 860;                                                     // экранный телефон-чат (HUD 680–1080)
  const REPLY = () => EV.bt_two + 0.12, DING = () => EV.bt_two + 0.45, FLY = () => EV.endcard + 0.02;

  function phoneHUD(t) {
    if (t < EV.bt_send - 0.12 || t > FLY() + 0.4) return; const k = popK(t, EV.bt_send - 0.12, 0.32), f = sm(clamp((t - FLY()) / 0.38));
    push(lerp(PX, 1180, f), lerp(PY, 380, f), 1.3 * k * (1 - f * 0.6), -0.04 + f * 0.5);
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-172, -196, 360, 420); ctx.restore();
    rect(-180, -210, 360, 420, { wash: '#14161e', washA: 1, w: 3, col: '#0a0a10' }); rect(-166, -192, 332, 384, { wash: '#e8ecf2', washA: 1, line: false });
    rect(-166, -192, 332, 54, { wash: '#2a3a4a', washA: 1, line: false }); ell(-130, -165, 18, 18, { wash: '#c8502a', washA: 1, w: 1.4, col: L }); txt('ДРУГ', -96, -160, 26, { col: '#f2ece0', font: 'Osw', align: 'left' });
    txt('в сети', -96, -140, 16, { col: '#9ad8b8', font: 'Osw', align: 'left' }); rect(-34, -204, 68, 8, { wash: '#0a0a10', washA: 1, line: false });
    // 1. сообщение друга
    const b1 = popK(t, EV.bt_send + 0.08, 0.28); push(-150, -122, b1); rect(0, 0, 250, 124, { wash: '#ffffff', washA: 1, w: 1.6, col: '#a8b0bc' });
    txt('ЕКБ НАЗВАЛИ', 14, 30, 28, { col: '#1a1e28', font: 'Osw', align: 'left' }); txt('В ЧЕСТЬ', 14, 62, 28, { col: '#1a1e28', font: 'Osw', align: 'left' }); txt('ЕКАТЕРИНЫ', 14, 94, 28, { col: '#1a1e28', font: 'Osw', align: 'left' });
    ctx.save(); ctx.font = `700 ${28 / S}px Osw`; const xII = 14 + ctx.measureText('ЕКАТЕРИНЫ').width * S + 22; ctx.restore(); txt('II', xII, 94, 34, { col: '#1a1e28', font: 'Osw' }); txt('18:42', 240, 114, 14, { col: '#8a94a4', font: 'Osw', align: 'right' });
    if (t > EV.bt_two - 0.05) { const s = clamp((t - EV.bt_two + 0.05) / 0.2); pencil([[xII - 18, 74], [lerp(xII - 18, xII + 18, s), lerp(74, 112, s)]], { w: 7, col: RD, pass2: false }); if (s > 0.5) pencil([[xII + 18, 74], [lerp(xII + 18, xII - 18, s * 2 - 1), lerp(74, 112, s * 2 - 1)]], { w: 7, col: RD, pass2: false });
      const q = popK(t, EV.bt_two + 0.12, 0.3); push(xII + 36, 50, q, 0.12); ell(0, 0, 30, 30, { wash: GR, washA: 1, w: 2.4, col: L }); txt('I', 0, 12, 40, { col: '#ffffff', font: 'Osw' }); pop(); }
    pop();
    // 2. Том печатает
    if (t > EV.bt_who - 0.1 && t < REPLY()) { push(150, 30); rect(-90, 0, 90, 44, { wash: '#d8f0e0', washA: 1, w: 1.4, col: '#9ac8b0' }); for (let q = 0; q < 3; q++) ell(-66 + q * 22, 22 - Math.max(0, Math.sin(t * 12 - q)) * 6, 7, 7, { wash: GR, washA: 1, line: false }); pop(); }
    // 3. ответ Тома
    if (t > REPLY()) { const b2 = popK(t, REPLY(), 0.3); push(150, 34, b2); rect(-270, 0, 270, 100, { wash: '#c8f0d4', washA: 1, w: 1.6, col: GR });
      txt('НЕТ — ПЕРВОЙ!', -256, 40, 34, { col: '#0e3a24', font: 'Osw', align: 'left' }); txt('ГОРОД 1723 · II — 1729', -256, 78, 22, { col: '#1e5a3a', font: 'Osw', align: 'left' });
      txt('✓✓', -16, 92, 16, { col: '#2a7ad8', font: 'Osw', align: 'right' }); pop(); }
    rect(-150, 160, 260, 26, { wash: '#ffffff', washA: 1, w: 1.2, col: '#a8b0bc' }); ell(136, 173, 16, 16, { wash: GR, washA: 1, line: false }); poly([[130, 165], [144, 173], [130, 181]], { wash: '#ffffff', washA: 1, line: false });
    pop(); }

  function passerL(t) {                                                         // прохожий из хука, теперь слева; на «Вторую» ему приходит ответ
    const ding = t > DING(), laugh = t > DING() + 0.35;
    EKH.passer2(120, 1700, 1.22, t, { talk: laugh && Math.sin(t * 16) > 0, face: laugh ? 'grin' : ding ? 'shock' : 'smile', flip: 1 });
    if (ding && t < EV.endcard + 1.6) { const q = popK(t, DING(), 0.3); push(130, 960, q, -0.1); rect(-34, -26, 68, 52, { wash: GR, washA: 1, w: 2, col: L }); poly([[-10, 26], [0, 42], [10, 26]], { wash: GR, washA: 1, line: false }); txt('1', 0, 12, 34, { col: '#ffffff', font: 'Osw' }); pop();
      for (let q = 0; q < 3; q++) { const a = -1.2 + q * 0.4, r0 = 60 + ((t - DING()) * 120) % 40; pencil([[130 + Math.cos(a) * r0, 960 + Math.sin(a) * r0], [130 + Math.cos(a) * (r0 + 18), 960 + Math.sin(a) * (r0 + 18)]], { w: 3, col: GRL, pass2: false }); } } }
  function paw(t) {                                                             // маленький телефон в лапе Тома (пока не улетел в чат)
    if (t > EV.endcard) return; const p = DIR.button.pose(t, 0, {}); push(p.x + 200 * 0.95, 1700 - 500 * 0.95, 0.9, -0.2);
    rect(-26, -46, 52, 92, { wash: '#14161e', washA: 1, w: 2, col: '#0a0a10' }); rect(-20, -38, 40, 74, { wash: '#bfe8ff', washA: 1, line: false }); glow(0, 0, 70, '#bfe8ff', 0.25); pop(); }
  function extra(t) {                                                           // добавка к набережной хука: пара на коньках-самокатах, мальчик со снежком, голуби
    human(860, 1640, 0.66, t, { body: '#2a6aa8', skin: '#f0c8a8', hat: 'fur', hatCol: '#e8e0d0', legs: '#2a2a3a', armL: 'hold', armR: 'swing', seed: 4950, face: 'smile', flip: -1 });
    human(920, 1645, 0.64, t, { body: '#e85a6a', skin: '#f0c8a8', hat: 'scarf', hatCol: '#f2ece0', long: 1, legs: '#3a3a4a', armL: 'hold', seed: 4951, face: 'grin', flip: -1 });
    const sb = ((t - S0.button) * 1.1) % 1; human(700, 1660, 0.5, t, { body: '#e8b030', skin: '#f0c8a8', hat: 'hood', hatCol: '#2a6aa8', legs: '#2a2a3a', armR: sb < 0.3 ? 'up' : 'swing', seed: 4952, face: 'grin' });
    if (sb > 0.3) ell(lerp(740, 980, sb), 1500 - Math.sin(sb * Math.PI) * 120, 12, 12, { wash: '#ffffff', washA: 1, w: 1.4, col: EKC.snowD });
    for (let q = 0; q < 3; q++) { const x = 380 + q * 34 + Math.sin(t * 5 + q) * 5, y = 1880; blob([[x - 14, y], [x - 4, y - 16], [x + 14, y - 12], [x + 18, y], [x, y + 4]], { wash: '#6a6a7a', washA: 1, w: 1.4, col: L }); } }

  WORLD.button = (t, u, cat) => {
    lay(40, () => EKH.sky(t)); lay(18, () => EKH.city(t)); lay(10, () => EKH.pond(t)); lay(6, () => EKH.mid(t)); lay(3.2, () => EKH.dam(t)); lay(2.4, () => EKH.river(t)); lay(1.9, () => EKH.quay(t)); lay(1.5, () => { EKH.ground(t); extra(t); });
    lay(1, () => { castShadow(DIR.button.pose(t, 0, {}).x, 1700, 120, 260, -0.7, 0.34, '#1a1430'); passerL(t); cat(); paw(t); }); lay(0.6, () => EKH.front(t));
    lay(1.3, () => motes(70, [-100, 0, 1200, 1900], '#ffffff', t, 49880, { sp: 80, vx: -16, sz: 4, a: 0.85, wob: 18 }));
    scr(() => moodDark(560, 1300, 560, 1300, '#06081a', 0.42)); depthFog('#6a7ab0', 0.03);
  };
  DIR.button = {
    outfit: 'hoodieEKB', light: { side: -1, rim: '#ffc880' }, grade: ['#1a2050', 0.05], hud: phoneHUD,
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'talk'], [EV.bt_two, 'sideeye'], [REPLY() + 0.1, 'grin'], [EV.endcard, 'wink'], [EV.endcard + 0.9, 'laugh']],
    pose: (t, u, b) => { const w = clamp((t - EV.endcard - 0.15) / 0.8), bye = t > EV.endcard + 0.9;
      return Object.assign(b, { x: lerp(330, 1000, sm(w)), y: 1700, s: 0.95, walk: w > 0 && w < 1 ? t * 9 : 0, flip: false,
        look: t > EV.endcard + 0.8 ? [-0.1, 0.1] : t > DING() ? [-0.8, -0.2] : [0.6, -0.6], hand: t < EV.endcard ? [200, -500] : bye ? [140, -660 + Math.sin(t * 14) * 30] : [150, -300],
        squash: Math.abs(t - REPLY()) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.button, 600, 1100, 0.1], [EV.bt_send, 560, 1080, 0.03], [EV.bt_two, 520, 1070, 0.0], [EV.endcard, 540, 1080, -0.04], [S1.button, 540, 1090, -0.06]]
  };
  TRANS_IN.button = { a: 0.06, b: 0.36, fx(k, t, A, B) { const e = sm(k); scr(() => {                 // метель: снежный вихрь справа налево, за ним — зима
    const edge = lerp(W + 300, -300, e); ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(edge, 0, W - edge + 300, H); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    const g = ctx.createLinearGradient(edge - 260, 0, edge + 260, 0); g.addColorStop(0, 'rgba(240,246,255,0)'); g.addColorStop(0.5, 'rgba(240,246,255,0.95)'); g.addColorStop(1, 'rgba(240,246,255,0)'); ctx.fillStyle = g; ctx.fillRect(edge - 260, 0, 520, H);
    for (let q = 0; q < 90; q++) { const r = rng(49900 + q), y = r() * H, x = edge + (r() - 0.5) * 700, sz = 3 + r() * 9; ctx.globalAlpha = 0.9; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x - e * 120 * r(), y, sz * 2.4, sz, -0.2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; }); } };
})();
