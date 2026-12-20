/* L01 — открытие и финал-круг.
   hook (0–9 с): ночь, императорский вагон в Пскове, 1917. Первый кадр — перо выводит подпись крупно, камера резко отъезжает через весь вагон:
     Николай за столом, два депутата Думы, генерал, адъютант; на стене карта империи. «шестую часть суши» — карта вспыхивает золотом,
     «больше нет» — краска стекает, рама срывается с гвоздя и повисает косо. «двести лет» — латунная табличка 1721 → 1917,
     «Рухнула» — тарелка на столе трескается восемью трещинами, «восемь дней» — отрывной календарь и крупно «РУХНУЛА ЗА 8 ДНЕЙ».
   sting (2,4 с): космос → глобус → резкий наезд на Псков, сверху падают буквы «ТОМ-ТУР».
   pskov: перрон Пскова ночью: снег, газовые фонари, синий царский поезд, часовые, Троицкий собор на холме; «отрекается» — в окне
     силуэт подписи, лист «ОТРЕЧЕНИЕ»; «брат» — корона на подушке едет по телеграфному проводу в Петроград и возвращается, падает в сугроб;
     «триста лет» — табличка 1613 → 1917.
   intro: тот же вагон, пустой после подписи: Том у стола. Карта растёт 1700 → 1914, вспышки войн, «без прикрас» — Том срывает золочёную раму;
     штамп ФАКТ/СЛУХ на бумагу; тарелка в лапах; «Отматываем» — часы.
   unwind: паровозные колёса крутятся назад, пар-воронка, годы летят 1917 → 1700, Том делает полный оборот → вспышка.
   vagon2: «Тот самый вагон» — перо снова пишет, камера отъезжает (зеркало хука).
   mgm: финал-круг в духе старой киностудии (своя версия): бархат, прожекторы, золотое кольцо с киноплёнкой, лента «ТОМ-ТУР» и девиз,
     Том в круге, кнопка «ПОДПИСАТЬСЯ», колокольчик, облачко комментария; после голоса — «рык» (мяу) и диафрагма. */
(() => {
  const L = L1.ink, CV = () => false;
  const cxz = (z, px) => W / 2 + z * (px - W / 2), cyz = (z, py) => H / 2 + z * (py - H / 2);   // куда ставить камеру, чтобы точка слоя z была в центре
  // ---------------- события
  EV.hk_pen = 0.05; EV.hk_pull = 0.45; EV.hk_suha = wtk('h1', 'шестую'); EV.hk_net = wtk('h1', 'нет.'); EV.hk_200 = wtk('h2', 'двести'); EV.hk_crack = wtk('h2', 'Рухнула'); EV.hk_8 = wtk('h2', 'восемь');
  EV.st_globe = S0.sting; EV.st_logo = S0.sting + 0.25; EV.st_zoom = S0.sting + 1.1;
  EV.pk_sign = wtk('p1', 'отрекается'); EV.pk_paper = wtk('p1', 'престола.'); EV.pk_brother = wtk('p2', 'брат'); EV.pk_back = wtk('p2', 'откажется') + 0.2; EV.pk_300 = wtk('p2', 'триста'); EV.pk_none = wtk('p2', 'царя.');
  EV.in_how = LS('p3') + 0.1; EV.in_tom = wtk('p3', 'Том,'); EV.in_emp = wtk('p3', 'Российскую'); EV.in_war = wtk('p3', 'войнами'); EV.in_frame = wtk('p3', 'прикрас.');
  EV.in_fact = WT('p4', 'факт'); EV.in_rumor = WT('p4', 'слух'); EV.in_plate = wtk('p5', 'тарелке'); EV.in_crack = wtk('p5', 'трещина.'); EV.in_split = wtk('p5', 'раскололо.'); EV.in_watch = LS('p6');
  EV.uw_spin = S0.unwind; EV.uw_flash = S1.unwind - 0.12;
  EV.v2_pen = S0.vagon2 + 0.1; EV.v2_nod = wtk('k10', 'самый');
  EV.mg_ring = S0.mgm + 0.05; EV.mg_comment = wtk('x1', 'комментариях.'); EV.mg_sub = wtk('x2', 'Подписывайся'); EV.mg_click = wtk('x2', 'Подписывайся') + 0.55; EV.mg_bell = EV.mg_click + 0.35;
  EV.mg_globe = wtk('x2', 'страну:'); EV.mg_roar = LE('x2') + 0.45; EV.mg_iris = DUR - 2.0;
  EV.endcard = EV.mg_sub;
  SHAKES.push([EV.hk_net, 0.35, 10], [EV.hk_crack, 0.4, 14], [EV.st_zoom + 1.1, 0.25, 8], [EV.uw_flash, 0.2, 10], [EV.mg_roar, 0.5, 12]);

  // ---------------- вагон: снаружи — перрон, стена с окнами, карта, стол, люди, передний план
  function outside(t, o = {}) {                                           // ночь за окнами: платформа, фонари, снег, часовые, пар
    vgrad(-500, 1500, ['#070c1e', '#16223e', '#2a3050', '#3a3448']);
    sil([[-600, 640], [-600, 300], [200, 300], [200, 230], [700, 230], [700, 300], [1500, 300], [1500, 250], [2500, 250], [2500, 640]], '#1a1e30', 1);
    windows(-500, 330, 2900, 230, 34, 3, 3101, 0.45, '#ffcf7a', '#ffe0a0', 0.8);
    [[-260, 760], [430, 760], [1150, 760], [1900, 760]].forEach(([lx, ly], i) => { pencil([[lx, ly], [lx, ly - 330]], { w: 9, col: '#0e0e16', pass2: false }); rect(lx - 18, ly - 370, 36, 44, { wash: '#2a2420', washA: 1, w: 2, col: '#000' });
      glow(lx, ly - 350, 260, 'rgba(255,200,120,1)', 0.55 * flick(t, i)); ell(lx, ly - 348, 12, 16, { wash: '#fff0c0', washA: 1, line: false }); });
    rect(-600, 700, 3100, 600, { wash: '#262838', washA: 1, w: 2, col: '#000' }); pencil([[-600, 702], [2500, 702]], { w: 3, col: '#5a5a70', pass2: false });
    for (let q = 0; q < 7; q++) { const sx = -200 + q * 360 + (o.march ? (t * 20) % 360 : 0); human(sx, 760, 0.62, t, { body: '#3a3a30', bodyD: '#1a1a14', skin: '#c8a080', hat: 'fur', hatCol: '#1a1410', legs: '#22221c', armR: 'hold', prop: 'musket', seed: 3110 + q, face: 'calm', long: q % 2 }); }
    for (let q = 0; q < 5; q++) { const ph = (t * 0.25 + q / 5) % 1; ell(200 + q * 380, 520 - ph * 260, 120 + ph * 160, 70 + ph * 80, { wash: '#c8cad8', washA: 0.22 * (1 - ph), line: false }); }
    motes(90, [-300, -200, 2300, 900], '#ffffff', t, 3120, { sp: 90, vx: -30, sz: 3.4, a: 0.75, wob: 30 });
  }
  const WIN = [[90, 190, 330, 370], [1330, 190, 330, 370]], MAPB = [560, 165, 680, 360];
  function wallMap(t, o = {}) {                                            // карта империи на стене: подложка + история + рама
    const [mx, my, mw, mh] = MAPB, rot = o.rot || 0;
    push(mx + mw / 2, my - 10, 1, rot); ctx.translate(-(mx + mw / 2), -(my - 10));
    pencil([[mx + mw / 2, my - 60], [mx + 40, my + 2]], { w: 3, col: '#8a7a5a', pass2: false }); pencil([[mx + mw / 2, my - 60], [mx + mw - 40, my + 2]], { w: 3, col: '#8a7a5a', pass2: false }); ell(mx + mw / 2, my - 60, 8, 8, { wash: '#c8a040', washA: 1, w: 2, col: L });
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#0a0404'; ctx.fillRect(mx + 12, my + 14, mw, mh); ctx.restore();
    miniBase(mx, my, mw, mh, { land: '#e6d4a6', fn: () => { if (o.inner) o.inner(mx, my, mw, mh); else histMini('R1914', mx, my, mw, mh, o.col || L1.emp, 0.85, { edge: '#6a1e14' });
      if (o.glowK > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; histMini('R1914', mx, my, mw, mh, '#ffd070', 0.5 * o.glowK, { edge: '#fff0a0', ew: 6 }); ctx.restore(); } } });
    if (o.ornate !== false && !(o.frameOff > 0)) ornateFrame(mx, my, mw, mh, 0);
    else { rect(mx - 8, my - 8, mw + 16, mh + 16, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#3a2010' }); }
    txt('РОССІЙСКАЯ ИМПЕРІЯ', mx + mw / 2, my + mh - 26, 30, { font: 'Osw', col: '#3a1a10', a: 0.8 });
    pop();
    if (o.frameOff > 0) { const f = o.frameOff, dy = f * f * 900, rr = f * 0.9; push(mx + mw / 2, my + mh / 2 + dy, 1, rr); ctx.translate(-(mx + mw / 2), -(my + mh / 2)); ornateFrame(mx, my, mw, mh, 0); pop(); }
  }
  function ornateFrame(mx, my, mw, mh) {                                   // золочёная рама с завитками
    const g = '#c89a30', gL = '#f0cc6a', gD = '#6a4a10';
    [[mx - 30, my - 30, mw + 60, 30], [mx - 30, my + mh, mw + 60, 30], [mx - 30, my, 30, mh], [mx + mw, my, 30, mh]].forEach(([x, y, w, h]) => rect(x, y, w, h, { wash: g, washA: 1, w: 2.4, col: gD }));
    pencil([[mx - 18, my - 18], [mx + mw + 18, my - 18], [mx + mw + 18, my + mh + 18], [mx - 18, my + mh + 18], [mx - 18, my - 18]], { w: 3, col: gL, pass2: false, gap: false });
    [[mx - 15, my - 15], [mx + mw + 15, my - 15], [mx - 15, my + mh + 15], [mx + mw + 15, my + mh + 15], [mx + mw / 2, my - 15], [mx + mw / 2, my + mh + 15]].forEach(([x, y], i) => {
      ell(x, y, 26, 22, { wash: gL, washA: 1, w: 2, col: gD }); for (const s of [-1, 1]) line([[x, y], [x + s * 22, y - 16], [x + s * 40, y - 4], [x + s * 30, y + 8]], { w: 3, col: gD, pass2: false }); });
  }
  function wall(t, o = {}) {                                               // стена вагона: панели красного дерева, латунь, окна со шторами
    const p = new Path2D(); p.rect(-700, -400, 3300, 1600); WIN.forEach(([x, y, w, h]) => p.rect(x, y, w, h));
    ctx.save(); ctx.fillStyle = '#3e1e12'; ctx.fill(p, 'evenodd'); ctx.restore();
    rect(-700, -400, 3300, 540, { wash: '#24382c', washA: 1, w: 2, col: L }); hatch(pathOf([[-700, -400], [2600, -400], [2600, 140], [-700, 140]]), [-700, -400, 2600, 140], { gap: 14, a: 0.1, col: '#0a1a10', ang: 0.8, key: 3130 });
    for (let x = -680; x < 2600; x += 160) rect(x, 30, 120, 90, { wash: '#2c4434', washA: 1, w: 1.6, col: '#122016' });
    pencil([[-700, 140], [2600, 140]], { w: 8, col: '#c89a40', pass2: false }); pencil([[-700, 600], [2600, 600]], { w: 8, col: '#c89a40', pass2: false });
    for (let x = -660; x < 2600; x += 220) { if (x > 40 && x < 430 || x > 1290 && x < 1680) continue; rect(x, 620, 180, 380, { wash: '#4e2818', washA: 1, w: 2, col: '#1a0a04' }); rect(x + 18, 640, 144, 340, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#7a4a2a' }); }
    WIN.forEach(([x, y, w, h], i) => { rect(x - 14, y - 14, w + 28, h + 28, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#5a3018' }); pencil([[x + w / 2, y], [x + w / 2, y + h]], { w: 8, col: '#5a3018', pass2: false }); pencil([[x, y + h * 0.42], [x + w, y + h * 0.42]], { w: 8, col: '#5a3018', pass2: false });
      ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#bcd0ff'; ctx.fillRect(x, y, w, h); ctx.restore(); pencil([[x + 20, y + h - 30], [x + w * 0.4, y + 30]], { w: 3, col: '#ffffff', a: 0.25, pass2: false });
      for (const s of [-1, 1]) { const cx = s < 0 ? x - 10 : x + w + 10; blob([[cx - 46 * s, y - 40], [cx + 40 * s, y - 40], [cx + 20 * s, y + h * 0.45], [cx + 44 * s, y + h + 40], [cx - 40 * s, y + h + 40], [cx - 30 * s, y + h * 0.5]], { wash: '#7a1e22', washA: 1, w: 2.4, col: '#2a0608' });
        hatch(pathOf([[cx - 40 * s, y - 40], [cx + 30 * s, y - 40], [cx + 30 * s, y + h + 40], [cx - 40 * s, y + h + 40]]), [Math.min(cx - 40 * s, cx + 30 * s), y - 40, Math.max(cx - 40 * s, cx + 30 * s), y + h + 40], { gap: 9, a: 0.25, col: '#2a0406', ang: 1.45, key: 3140 + i * 2 + s });
        ell(cx + 18 * s, y + h * 0.45, 12, 16, { wash: '#d8a838', washA: 1, w: 2, col: L1.goldD }); } });
    push(480, 330, 1); ell(0, 0, 44, 44, { wash: '#f2e8d0', washA: 1, w: 4, col: '#c89a40' }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; pencil([[Math.cos(a) * 34, Math.sin(a) * 34], [Math.cos(a) * 40, Math.sin(a) * 40]], { w: 2, col: L, pass2: false }); }
    pencil([[0, 0], [0, -28]], { w: 3, col: L, pass2: false }); pencil([[0, 0], [16, 10]], { w: 3, col: L, pass2: false }); pop();
    push(1790, 300, 1); rect(-44, -60, 88, 110, { wash: '#c89a30', washA: 1, w: 2.4, col: L1.goldD }); rect(-32, -48, 64, 86, { wash: '#6a3a1a', washA: 1, w: 1.6, col: L }); ell(0, -16, 16, 18, { wash: '#e8c8a0', washA: 1, w: 1.4, col: L }); ell(0, -16, 24, 26, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#f0cc6a' });
    glow(0, 70, 60, 'rgba(255,120,60,1)', 0.5 * flick(t, 4)); ell(0, 70, 7, 10, { wash: '#c82a1a', washA: 1, w: 1.4, col: L }); pop();
    push(1960, 640, 1); blob([[-50, -60], [50, -60], [70, 260], [-70, 260]], { wash: '#3a3a2a', washA: 1, w: 2.4, col: L }); ell(0, -70, 12, 12, { wash: '#c89a40', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) ell(0, -20 + q * 60, 5, 5, { wash: '#d8b040', washA: 1, w: 1, col: L }); pop();
    rect(-700, -400, 3300, 70, { wash: '#1a120c', washA: 1, w: 2, col: L }); for (let x = -650; x < 2600; x += 90) pencil([[x, -330], [x, -400]], { w: 4, col: '#3a2a1a', pass2: false });
  }
  function people(t, o = {}) {                                             // за столом: генерал, Николай, два депутата, адъютант у двери
    const sg = o.sign ?? 0;
    human(400, 908, 1.1, t, { body: '#2a3a2a', bodyD: '#121a12', trim: '#c8a040', skin: '#e0b494', hat: 'cap', hatCol: '#2a3a2a', legs: '#1a1a20', armR: 'hips', beard: 'short', hair: '#c8c8c0', seed: 3150, face: o.face1 || 'calm', look: 0.5 });
    human(770, 910, 1.12, t, { body: '#7a6e4a', bodyD: '#4a4228', belt: '#3a2a14', skin: '#e8c0a0', legs: '#2a2a2a', armR: sg > 0 && sg < 1 ? 'point' : 'hold', prop: sg > 0 ? undefined : 'paper', beard: 'short', hair: '#6a4a2a', seed: 3151, face: o.face2 || 'calm', look: 0.2 });
    human(1060, 904, 1.08, t, { body: '#26262c', bodyD: '#0e0e12', skin: '#e4bc98', legs: '#1a1a20', armR: 'hold', prop: 'scroll', beard: 'short', hair: '#4a3a2a', seed: 3152, face: o.face3 || 'calm', flip: -1, look: -0.4 });
    human(1170, 906, 1.04, t, { body: '#30302e', bodyD: '#121210', skin: '#e8c4a0', legs: '#1a1a20', armR: 'down', hair: '#2a2018', seed: 3153, face: o.face3 || 'calm', flip: -1, look: -0.5 });
    if (o.adj !== false) human(1560, 900, 0.98, t, { body: '#2a3a2a', bodyD: '#121a12', trim: '#c8a040', skin: '#e0b494', hat: 'cap', hatCol: '#2a3a2a', legs: '#1a1a20', armR: 'down', seed: 3154, face: 'calm', flip: -1 });
  }
  function table(t, o = {}) {                                              // стол: сукно, лампа с зелёным абажуром, акт, чернильница, чай, телеграммы, тарелка
    poly([[280, 700], [1220, 700], [1292, 772], [208, 772]], { wash: '#2e5a3a', washA: 1, w: 2.6, col: L });
    lightPool(520, 735, 420, 60, 'rgba(255,214,140,0.9)', 0.55);
    rect(208, 772, 1084, 260, { wash: '#24482e', washA: 1, w: 2.6, col: L }); hatch(pathOf([[208, 772], [1292, 772], [1292, 1032], [208, 1032]]), [208, 772, 1292, 1032], { gap: 13, a: 0.14, col: '#0a1a10', ang: 1.5, key: 3160 });
    for (let x = 220; x < 1290; x += 36) { pencil([[x, 772], [x + 2, 800]], { w: 3, col: '#c89a40', pass2: false }); ell(x + 2, 804, 4, 6, { wash: '#d8a838', washA: 1, line: false }); }
    push(360, 742, 1, -0.06); for (let q = 0; q < 4; q++) rect(-60 + q * 3, -14 - q * 5, 120, 30, { wash: q % 2 ? '#efe4c8' : '#e2d6b6', washA: 1, w: 1.4, col: '#6a5a3a' }); txt('ТЕЛЕГРАММА', 6, -28, 14, { font: 'Osw', col: '#5a4a2a' }); pop();
    push(470, 748, 1); ell(0, 0, 52, 12, { wash: '#c89a40', washA: 1, w: 2, col: L1.goldD }); pencil([[0, -4], [0, -96]], { w: 7, col: '#b8903a', pass2: false });
    poly([[-60, -96], [60, -96], [36, -140], [-36, -140]], { wash: '#2e7a4a', washA: 1, w: 2.4, col: '#0a2a14' }); glow(0, -90, 140, 'rgba(255,220,150,1)', 0.75 * flick(t, 2)); ell(0, -96, 50, 8, { wash: '#fff2c0', washA: 0.9, line: false }); pop();
    push(630, 752, 1); ell(0, 0, 30, 9, { wash: '#8a8a90', washA: 1, w: 1.6, col: L }); pencil([[10, -6], [34, -10]], { w: 4, col: '#f2ece0', pass2: false });
    for (let q = 0; q < 3; q++) { const ph = (t * 0.4 + q / 3) % 1; ell(34 + Math.sin(t + q) * 14 * ph, -20 - ph * 140, 10 + ph * 26, 6 + ph * 14, { wash: '#d8d4cc', washA: 0.3 * (1 - ph), line: false }); } pop();
    push(775, 742, 1, 0.04); rect(-70, -26, 140, 56, { wash: '#faf4e4', washA: 1, w: 1.6, col: '#6a5a3a' }); for (let q = 0; q < 5; q++) pencil([[-56, -14 + q * 8], [50 - (q % 2) * 20, -14 + q * 8]], { w: 1.4, col: '#7a6a4a', a: 0.7, pass2: false });
    if (o.sig > 0) pencil([[10, 18], [22, 10], [30, 18], [40, 8], [52, 18]].slice(0, 1 + Math.ceil(4 * clamp(o.sig))), { w: 2.4, col: '#1a1a3a', pass2: false }); pop();
    push(905, 738, 1); rect(-22, -24, 44, 30, { wash: '#2a2a32', washA: 1, w: 2, col: L }); ell(0, -24, 22, 6, { wash: '#0a0a10', washA: 1, w: 1.4, col: L }); pencil([[8, -26], [40, -80]], { w: 3, col: '#5a3a1a', pass2: false }); pop();
    push(1010, 742, 1); poly([[-20, -4], [20, -4], [16, -64], [-16, -64]], { wash: '#b8481e', washA: 0.85, w: 1.6, col: L }); rect(-24, -40, 48, 40, { wash: '#a8a8b0', washA: 1, w: 2, col: '#3a3a40' }); line([[24, -34], [40, -26], [24, -12]], { w: 4, col: '#8a8a90', pass2: false }); pop();
    if (o.plate !== false) { push(1140, 742, 1); poly([[-30, 0], [30, 0], [10, -20], [-10, -20]], { wash: '#5a3018', washA: 1, w: 2, col: L }); pop(); plateArt(1140, 684, 58, o.cracks || 0, { grow: o.grow ?? 1, rot: o.prot || 0 }); }
    if (o.pen) { const [px, py] = o.pen; push(px, py, 1, -0.7); rect(-4, -110, 8, 110, { wash: '#2a1a10', washA: 1, w: 1.4, col: L }); poly([[-4, 0], [4, 0], [0, 16]], { wash: '#c8c8d0', washA: 1, w: 1.2, col: L }); pop(); }
  }
  function fore(t, o = {}) {                                               // передний план: штора с кистью, спинка кресла, багажная полка
    blob([[-200, -100], [180, -100], [120, 300], [170, 700], [60, 1200], [-200, 1200]], { wash: '#5a1418', washA: 1, w: 3, col: '#1a0204' });
    hatch(pathOf([[-200, -100], [180, -100], [180, 1200], [-200, 1200]]), [-200, -100, 180, 1200], { gap: 12, a: 0.3, col: '#1a0204', ang: 1.5, key: 3170 }); ell(130, 520, 20, 30, { wash: '#d8a838', washA: 1, w: 2, col: L1.goldD });
    rect(-200, -120, 2400, 60, { wash: '#2a1a10', washA: 1, w: 3, col: L }); for (let x = -180; x < 2300; x += 60) pencil([[x, -60], [x + 20, -20]], { w: 5, col: '#c89a40', pass2: false });
    push(1500, -40, 1, 0.05); rect(0, 0, 260, 90, { wash: '#6a3a1a', washA: 1, w: 3, col: L }); rect(110, 10, 40, 70, { wash: '#c89a40', washA: 1, w: 2, col: L1.goldD }); pop();
    if (o.chair !== false) { blob([[1720, 1100], [1700, 840], [1760, 780], [2000, 770], [2100, 1100]], { wash: '#3a1a10', washA: 1, w: 3, col: '#0a0402' }); for (let q = 0; q < 6; q++) ell(1780 + (q % 3) * 80, 860 + Math.floor(q / 3) * 90, 6, 6, { wash: '#c89a40', washA: 1, w: 1.4, col: L }); }
  }
  function smoke(t, a = 1) { for (let q = 0; q < 6; q++) { const ph = (t * 0.05 + q / 6) % 1; ell(200 + q * 330 + Math.sin(t * 0.3 + q) * 60, 380 + Math.sin(q * 2) * 80, 260 + ph * 120, 50 + ph * 30, { wash: '#c8c0b0', washA: 0.07 * a * Math.sin(ph * Math.PI), line: false }); } }
  function wagon(t, cat, o = {}) {
    lay(4.5, () => outside(t, o));
    lay(1.9, () => { wall(t, o); wallMap(t, o.map || {}); });
    lay(1.85, () => { if (o.wallExtra) o.wallExtra(t); });
    if (o.people !== false) lay(1.35, () => people(t, o.peo || {}));
    lay(1.3, () => { table(t, o.tab || {}); if (o.tableExtra) o.tableExtra(t); });
    lay(1.6, () => { rays(470, 650, 1.57, 1.1, 520, 'rgba(255,214,150,1)', 0.07, 5, t); motes(40, [200, 400, 1300, 800], '#ffe0a8', t, 3180, { sp: 6, vx: 8, sz: 2.4, a: 0.5, add: true }); smoke(t); });
    lay(1, () => { castShadow(o.tx ?? 1420, o.ty ?? 990, 120, 300, -0.9, 0.3, '#140a04'); cat(); });
    lay(0.74, () => fore(t, o));
    lay(0.74, () => scr(() => moodDark(W * 0.3, H * 0.6, 500, 1300, '#06040a', 0.55)));
  }
  globalThis.L1wagon = wagon;


  // ---------------- hook
  WORLD.hook = (t, u, cat) => {
    const net = clamp((t - EV.hk_net) / 0.6), sig = clamp((t - EV.hk_pen) / 0.8), gk = EV.hk_suha <= t ? Math.max(0, 1 - Math.abs(t - EV.hk_suha - 0.35) / 0.5) : 0;
    const crN = t < EV.hk_crack ? 0 : Math.min(8, 1 + Math.floor((t - EV.hk_crack) / 0.07)), crG = t < EV.hk_crack ? 0 : clamp(((t - EV.hk_crack) % 0.07) / 0.07 + (crN >= 8 ? 1 : 0));
    const fr = t < EV.hk_net ? 0 : popK(t, EV.hk_net + 0.15, 0.6) * 0.13;
    wagon(t, cat, { map: { col: lerpC(L1.emp, '#8a8480', net), glowK: gk, rot: fr },
      tab: { sig, cracks: crN, grow: crG, prot: t > EV.hk_crack ? Math.sin((t - EV.hk_crack) * 30) * 0.06 * Math.max(0, 1 - (t - EV.hk_crack) / 0.6) : 0, pen: sig < 1 ? [785 + sig * 50, 750 + Math.sin(sig * 18) * 6] : null },
      peo: { sign: sig, face2: t > EV.hk_net ? 'calm' : 'calm', face1: t > EV.hk_crack ? 'shock' : 'calm', face3: t > EV.hk_net ? 'shock' : 'calm' },
      wallExtra: tt => { const k = popK(tt, EV.hk_200, 0.4); if (k > 0) { push(900, 590, clamp(k, 0, 1.2)); rect(-170, -30, 340, 60, { wash: '#c89a40', washA: 1, w: 3, col: L1.goldD });
        txt(`1721 → ${Math.round(counterV(tt, EV.hk_200, 0.8, 1721, 1917))}`, 0, 2, 40, { font: 'Osw', col: '#3a2008' }); pop(); }
        if (tt > EV.hk_net && tt < EV.hk_net + 1.2) { const f = (tt - EV.hk_net) / 1.2; for (let q = 0; q < 7; q++) pencil([[620 + q * 90, 440 + q % 3 * 20], [626 + q * 90, 440 + f * (120 + q * 20)]], { w: 6, col: '#8a2a1e', a: 0.7 * (1 - f), pass2: false }); } } });
  };
  DIR.hook = {
    outfit: 'architect', light: { side: -1, rim: '#ffcf88' }, grade: ['#3a1a10', 0.1],
    act: () => [[0, 'suspicious'], [EV.hk_suha, 'awe'], [EV.hk_net, 'shock'], [LS('h2'), 'sideeye'], [EV.hk_crack, 'scared'], [EV.hk_8 + 0.2, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 1420, y: 990, s: 1.0, flip: true, look: t < EV.hk_crack ? [0.5, -0.3] : [0.7, 0.1], hand: t > EV.hk_8 ? [120, -300] : [96, -150], point: t > EV.hk_8, tailUp: t > EV.hk_crack && t < EV.hk_crack + 0.8 }),
    cam: () => [[0, cxz(1.3, 790), cyz(1.3, 752), 1.03], [EV.hk_pull, cxz(1.3, 790), cyz(1.3, 752), 1.0], [EV.hk_pull + 0.9, 960, 540, -0.02, 'x'],
      [EV.hk_suha - 0.1, 940, 500, 0.06], [EV.hk_net + 0.3, 900, 420, 0.2, 'x'], [LS('h2') + 0.2, 1000, 520, 0.08], [EV.hk_crack, cxz(1.3, 1140), cyz(1.3, 690), 0.32, 'x'], [S1.hook, 1120, 640, 0.26]],
    hud: t => scr(() => {
      const a1 = 1 - clamp((t - LS('h2') + 0.2) / 0.25);
      if (a1 > 0) { bigT('1 ПОДПИСЬ', W / 2, 190, 110, '#f6e7c8', { k: popK(t, 0.4, 0.35), a: a1 });
        if (t > EV.hk_net) bigT('→ ИМПЕРИИ НЕТ', W / 2, 310, 88, '#ff6a50', { k: popK(t, EV.hk_net, 0.3), a: a1, rot: -0.02 }); else if (t > EV.hk_suha) bigT('⅙ СУШИ', W / 2, 310, 88, '#ffd070', { k: popK(t, EV.hk_suha, 0.3), a: a1 }); }
      if (t > LS('h2')) { bigT('≈ 200 ЛЕТ СТРОИЛИ', W / 2, 190, 92, '#f6e7c8', { k: popK(t, LS('h2'), 0.3) });
        if (t > EV.hk_crack) bigT('РУХНУЛА ЗА 8 ДНЕЙ', W / 2, 320, 124, '#ff5a40', { k: popK(t, EV.hk_crack + 0.15, 0.35), rot: -0.03 });
        if (t > EV.hk_8) MAPFLY.calendar(1600, 600, String(Math.min(8, 1 + Math.floor((t - EV.hk_8) / 0.09))), popK(t, EV.hk_8, 0.3), undefined, 1, { sub: 'ДНЕЙ', s: 0.95 }); }
    })
  };

  // ---------------- sting: глобус + «ТОМ-ТУР»
  const PSK = [28.33, 57.82];
  WORLD.sting = (t, u, cat) => {
    lay(1, () => GLOBE.intro(u, { lon: PSK[0], lat: PSK[1], label: 'ПСКОВ', t1: S1.sting - S0.sting, fromLon: 75, fromLat: 25, zoomAt: 1.0, Rend: 14000 }));
    scr(() => {
      const out = clamp((t - (S1.sting - 0.45)) / 0.3), lk = 'ТОМ-ТУР'.split(''); ctx.save(); ctx.font = '700 250px Osw'; const tw = ctx.measureText('ТОМ-ТУР').width; ctx.restore();
      let x = W / 2 - tw / 2; lk.forEach((ch, i) => { ctx.save(); ctx.font = '700 250px Osw'; const cw = ctx.measureText(ch).width; ctx.restore();
        const k = popK(t, EV.st_logo + i * 0.06, 0.32), dy = (1 - clamp(k)) * -420;
        bigT(ch, x + cw / 2, H / 2 - 40 + dy - out * 40, 250, i === 3 ? '#ff6a40' : '#f6e7c8', { k: k * (1 - out), ow: 26, out: '#1a0a04', sh: 'rgba(180,40,20,0.8)', pop: false }); x += cw; });
      const sk = popK(t, EV.st_logo + 0.5, 0.3) * (1 - out); if (sk > 0) bigT('ОТМАТЫВАЕМ ИСТОРИЮ', W / 2, H / 2 + 120, 54, '#ffd070', { k: sk, ow: 9 });
      if (t > EV.st_logo && t < EV.st_logo + 0.35) { const f = (t - EV.st_logo) / 0.35; ctx.save(); ctx.globalAlpha = 0.6 * (1 - f); ctx.strokeStyle = '#ffe8b0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(W / 2, H / 2, 200 + f * 900, 0, 6.283); ctx.stroke(); ctx.restore(); }
    });
  };
  DIR.sting = { outfit: 'architect', cam: () => [[S0.sting, 960, 540, 0], [S1.sting, 960, 540, 0]], pose: (t, u, b) => Object.assign(b, { x: -900 }) };
  TRANS_IN.sting = { a: 0.22, b: 0.12, fx(k, t, A, B) { scr(() => { if (k < 0.62) { const z = 1 + Math.pow(k / 0.62, 2) * 5; drawBuf(A, z, 1180, 650); whiteOut(Math.pow(k / 0.62, 3) * 0.9, '255,240,210'); } else { ctx.drawImage(B, 0, 0); whiteOut((1 - k) / 0.38 * 0.9, '255,240,210'); } }); } };

  // ---------------- pskov: перрон ночью
  function cathedral(x, y, s, t) {                                         // Троицкий собор Псковского кремля на холме (ночью, луна)
    push(x, y, s); blob([[-700, 0], [-400, -120], [0, -150], [400, -110], [700, 0]], { wash: '#1c2236', washA: 1, w: 2, col: '#0a0c14' });
    rect(-560, -190, 1120, 70, { wash: '#2a3048', washA: 1, w: 2, col: '#0a0c14' }); for (let q = 0; q < 14; q++) rect(-560 + q * 80, -214, 40, 26, { wash: '#2a3048', washA: 1, w: 1.6, col: '#0a0c14' });
    [-480, 470].forEach(tx => { rect(tx - 50, -330, 100, 210, { wash: '#2e3450', washA: 1, w: 2, col: '#0a0c14' }); poly([[tx - 60, -330], [tx, -420], [tx + 60, -330]], { wash: '#3a3020', washA: 1, w: 2, col: '#0a0c14' }); });
    rect(-150, -420, 300, 240, { wash: '#c8c8d0', washA: 1, w: 2.4, col: '#2a2a3a' }); hatch(pathOf([[-150, -420], [150, -420], [150, -180], [-150, -180]]), [-150, -420, 150, -180], { gap: 9, a: 0.25, col: '#5a6080', ang: 0.6, key: 3190 });
    for (let q = 0; q < 3; q++) { rect(-110 + q * 80, -380, 40, 70, { wash: q === 1 ? '#ffd890' : '#4a5070', washA: 1, w: 1.6, col: '#2a2a3a' }); }
    rect(-60, -520, 120, 100, { wash: '#d0d0d8', washA: 1, w: 2, col: '#2a2a3a' }); ell(0, -560, 70, 74, { wash: '#d8a838', washA: 1, w: 2.4, col: '#5a3a08' }); pencil([[0, -634], [0, -700]], { w: 5, col: '#d8a838', pass2: false }); pencil([[-18, -676], [18, -676]], { w: 4, col: '#d8a838', pass2: false });
    [[-120, -460], [120, -460]].forEach(([dx, dy]) => { rect(dx - 26, dy - 30, 52, 50, { wash: '#c8c8d0', washA: 1, w: 1.8, col: '#2a2a3a' }); ell(dx, dy - 50, 32, 36, { wash: '#3a5a50', washA: 1, w: 2, col: '#0a1a14' }); pencil([[dx, dy - 86], [dx, dy - 120]], { w: 3, col: '#d8a838', pass2: false }); });
    pop();
  }
  function trainCar(x, y, s, t, o = {}) {                                  // синий царский вагон: золотая полоса, окна, тележки
    push(x, y, s); rect(-420, -330, 840, 250, { wash: '#1e2e5a', washA: 1, w: 3, col: '#06080e' }); hatch(pathOf([[-420, -330], [420, -330], [420, -80], [-420, -80]]), [-420, -330, 420, -80], { gap: 11, a: 0.18, col: '#0a1022', ang: 1.5, key: 3200 + (o.seed || 0) });
    blob([[-430, -330], [-380, -380], [380, -380], [430, -330]], { wash: '#2a2a32', washA: 1, w: 2.4, col: '#06080e' }); pencil([[-420, -150], [420, -150]], { w: 6, col: '#d8a838', pass2: false }); pencil([[-420, -300], [420, -300]], { w: 3, col: '#d8a838', pass2: false });
    for (let q = 0; q < 6; q++) { const wx = -340 + q * 122, lit = o.lit ? o.lit(q) : 0.7; rect(wx, -280, 80, 100, { wash: lit > 0.5 ? '#ffd890' : '#3a4060', washA: 1, w: 2, col: '#06080e' }); if (lit > 0.5) glow(wx + 40, -230, 120, 'rgba(255,200,120,1)', 0.4 * lit); if (o.win) o.win(q, wx, -280); }
    ell(0, -115, 26, 26, { wash: '#d8a838', washA: 1, w: 2, col: '#5a3a08' }); ICONc(0, -118, 0.5);
    [-280, 280].forEach(bx => { rect(bx - 90, -80, 180, 40, { wash: '#1a1a1e', washA: 1, w: 2, col: '#000' }); [-50, 50].forEach(wx => { ell(bx + wx, -30, 32, 32, { wash: '#2a2a2e', washA: 1, w: 2.4, col: '#000' }); ell(bx + wx, -30, 8, 8, { wash: '#8a8a90', washA: 1, w: 1, col: '#000' }); }); });
    pop();
  }
  function ICONc(x, y, s) { push(x, y, s); poly([[-22, 4], [-24, -22], [-11, -10], [0, -28], [11, -10], [24, -22], [22, 4]], { wash: '#f4d070', washA: 1, w: 2.2, col: '#5a3a08' }); pop(); }
  function crownCushion(x, y, s, t, rot = 0) { push(x, y, s, rot); blob([[-50, 0], [-40, -22], [40, -22], [50, 0], [40, 10], [-40, 10]], { wash: '#a81e2a', washA: 1, w: 2.4, col: '#3a0408' });
    [-46, 46].forEach(dx => ell(dx, 4, 6, 10, { wash: '#d8a838', washA: 1, w: 1.4, col: L1.goldD })); poly([[-30, -18], [-34, -60], [-16, -42], [0, -70], [16, -42], [34, -60], [30, -18]], { wash: '#e8b83a', washA: 1, w: 2.6, col: '#5a3a08' });
    [[-34, -60], [0, -70], [34, -60]].forEach(([cx, cy]) => ell(cx, cy, 6, 6, { wash: '#fff2c0', washA: 1, w: 1.4, col: '#5a3a08' })); ell(0, -34, 7, 9, { wash: '#c82a3a', washA: 1, w: 1.4, col: '#3a0408' }); pop(); }
  function wireP(f) { return [lerp(-120, 2100, f), 260 + Math.sin(f * Math.PI * 3) * 30 + Math.sin(f * Math.PI) * 40]; }
  WORLD.pskov = (t, u, cat) => {
    lay(9, () => { vgrad(-600, 1300, ['#05091a', '#121c3a', '#283458', '#4a4466']); glow(1620, 170, 260, 'rgba(200,210,255,1)', 0.35); ell(1620, 170, 46, 46, { wash: '#eef0ff', washA: 1, line: false });
      const r = rng(3210); for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`; ctx.fillRect(r() * 2400 - 200, r() * 420 - 100, 2.4, 2.4); } });
    lay(6, () => { cathedral(560, 560, 0.75, t); windows(-300, 470, 800, 80, 14, 1, 3211, 0.5, '#ffcf7a', '#ffe8b0', 0.7); windows(1000, 480, 1100, 70, 18, 1, 3212, 0.5, '#ffcf7a', '#ffe8b0', 0.7);
      sil([[-400, 600], [-400, 520], [2400, 500], [2400, 600]], '#141a2c', 1); });
    lay(3.2, () => { rect(980, 280, 900, 360, { wash: '#4a3a3a', washA: 1, w: 2.4, col: '#0a0808' }); poly([[960, 280], [1430, 170], [1900, 280]], { wash: '#2a2a32', washA: 1, w: 2.4, col: '#0a0808' });
      windows(1000, 320, 860, 260, 12, 3, 3213, 0.7, '#ffcf7a', '#ffe0a0', 0.9); rect(1290, 210, 280, 60, { wash: '#1a1a22', washA: 1, w: 2, col: '#000' }); txt('ПСКОВЪ', 1430, 242, 46, { font: 'Osw', col: '#f4e0a8' });
      ell(1430, 150, 34, 34, { wash: '#f2ead8', washA: 1, w: 3, col: '#2a2010' }); pencil([[1430, 150], [1430, 128]], { w: 3, col: L, pass2: false }); pencil([[1430, 150], [1446, 158]], { w: 3, col: L, pass2: false });
      [[-80, 0.95], [700, 1], [1960, 1]].forEach(([px], i) => { pencil([[px, 700], [px, 210]], { w: 10, col: '#1a120c', pass2: false }); pencil([[px - 50, 240], [px + 50, 240]], { w: 7, col: '#1a120c', pass2: false }); });
      ctx.save(); ctx.strokeStyle = '#0e0a08'; ctx.lineWidth = 2.6; ctx.beginPath(); for (let f = 0; f <= 1.001; f += 0.02) { const [wx, wy] = wireP(f); f ? ctx.lineTo(wx, wy) : ctx.moveTo(wx, wy); } ctx.stroke(); ctx.restore();
      txt('→ ПЕТРОГРАД', 1780, 200, 28, { font: 'Osw', col: '#f4e0a8', a: 0.85 });
      const go = clamp((t - EV.pk_brother) / 1.0), back = clamp((t - EV.pk_back) / 0.6);
      if (t > EV.pk_brother && back < 1) { const f = go * 0.85 - back * 0.5, [cx, cy] = wireP(f); crownCushion(cx, cy + 6, 0.9, t, Math.sin(t * 8) * 0.1); }
      if (back >= 1) { const fall = clamp((t - EV.pk_back - 0.6) / 0.5), [cx, cy] = wireP(0.35); crownCushion(cx, lerp(cy, 900, fall * fall), 0.9, t, fall * 2.5); } });
    lay(1.7, () => { [[-80, {}], [880, { seed: 2, lit: q => q === 2 || q === 3 ? 1 : 0.3, win: (q, wx, wy) => { if ((q === 2 || q === 3) && t > EV.pk_sign - 0.3) { push(wx + 40, wy + 100, 0.42); human(0, 0, 1, t, { body: '#1a1410', bodyD: '#000', skin: '#2a1a10', legs: '#000', armR: q === 2 ? 'point' : 'hold', seed: 3220 + q, face: 'calm', flip: q === 3 ? -1 : 1 }); pop(); } } }], [1840, { seed: 3 }]]
      .forEach(([cx, o]) => trainCar(cx, 820, 1, t, o));
      pencil([[-600, 820], [2600, 820]], { w: 10, col: '#3a3a40', pass2: false });
      for (let q = 0; q < 5; q++) { const ph = (t * 0.22 + q / 5) % 1; ell(-280 + q * 80, 360 - ph * 300, 140 + ph * 200, 90 + ph * 110, { wash: '#dcdce6', washA: 0.4 * (1 - ph), line: false }); }
      if (t > EV.pk_paper) { const f = clamp((t - EV.pk_paper) / 1.6); push(lerp(1020, 1240, f), lerp(560, 300, f) + Math.sin(f * 9) * 20, 1, Math.sin(f * 7) * 0.3); rect(-60, -40, 120, 80, { wash: '#faf4e4', washA: 1, w: 2, col: '#6a5a3a' }); txt('ОТРЕЧЕНИЕ', 0, -18, 16, { font: 'Osw', col: '#3a1a0a' }); for (let q = 0; q < 3; q++) pencil([[-44, 4 + q * 10], [44, 4 + q * 10]], { w: 1.4, col: '#7a6a4a', pass2: false }); pop(); } });
    lay(1.25, () => { rect(-600, 830, 3200, 400, { wash: '#4a4a52', washA: 1, w: 2.4, col: '#0a0a10' }); for (let x = -600; x < 2600; x += 140) pencil([[x, 832], [x - 60, 1100]], { w: 2, col: '#2a2a32', a: 0.6, pass2: false });
      blob([[-600, 900], [-200, 870], [400, 900], [900, 880], [1500, 905], [2600, 880], [2600, 1200], [-600, 1200]], { wash: '#e8ecf4', washA: 0.85, line: false });
      lightPool(1060, 900, 500, 90, 'rgba(255,200,120,0.9)', 0.5); lightPool(240, 910, 300, 60, 'rgba(255,200,120,0.9)', 0.4);
      [[240, 0], [1880, 1]].forEach(([lx, i]) => { pencil([[lx, 910], [lx, 520]], { w: 10, col: '#14141a', pass2: false }); rect(lx - 22, 470, 44, 54, { wash: '#2a2420', washA: 1, w: 2, col: '#000' }); glow(lx, 496, 300, 'rgba(255,200,120,1)', 0.6 * flick(t, i)); ell(lx, 498, 14, 18, { wash: '#fff0c0', washA: 1, line: false }); });
      human(80, 930, 1.05, t, { body: '#3a3a30', bodyD: '#1a1a14', belt: '#2a1a0a', skin: '#e0b494', hat: 'fur', hatCol: '#1a1410', legs: '#22221c', armR: 'hold', prop: 'musket', seed: 3230, face: t > EV.pk_none ? 'shock' : 'calm', long: 1 });
      human(560, 930, 1.05, t, { body: '#3a3a30', bodyD: '#1a1a14', belt: '#2a1a0a', skin: '#e4bc98', hat: 'fur', hatCol: '#1a1410', legs: '#22221c', armR: 'hold', prop: 'musket', seed: 3231, face: 'calm', long: 1, flip: -1 });
      human(1120, 925, 1.0, t, { body: '#2a3a2a', bodyD: '#121a12', trim: '#c8a040', skin: '#e0b494', hat: 'cap', hatCol: '#2a3a2a', legs: '#1a1a20', armR: t > EV.pk_sign ? 'point' : 'down', seed: 3232, face: 'calm', beard: 'short' });
      human(760, 935, 0.95, t, { body: '#5a4a3a', skin: '#e8c4a0', hat: 'merchant', legs: '#2a2a2a', armR: 'hold', prop: 'paper', seed: 3233, face: t > EV.pk_none ? 'shock' : 'calm', flip: -1 });
      push(1700, 930, 0.9); cart(0, 0, 1, t, {}); pop(); push(380, 930, 0.6); horseDog(t); pop();
      motes(70, [-200, 0, 2200, 1000], '#ffffff', t, 3234, { sp: 70, vx: -25, sz: 3, a: 0.75, wob: 24 }); });
    lay(1, () => { castShadow(1440, 990, 120, 260, 0.9, 0.3, '#0a0a18'); cat(); });
    lay(0.72, () => { blob([[-300, 1000], [100, 960], [500, 1010], [600, 1200], [-300, 1200]], { wash: '#f2f4fa', washA: 1, w: 2.4, col: '#7a8aa0' });
      push(1820, 1060, 1); rect(-120, -120, 240, 130, { wash: '#5a3a1a', washA: 1, w: 3, col: L }); rect(-120, -120, 240, 24, { wash: '#3a2410', washA: 1, w: 2, col: L }); rect(-20, -96, 40, 30, { wash: '#c89a40', washA: 1, w: 2, col: L1.goldD }); pop();
      push(2000, 180, 1); pencil([[0, -200], [0, 0]], { w: 4, col: '#1a1a1a', pass2: false }); rect(-30, 0, 60, 80, { wash: '#2a2420', washA: 1, w: 2, col: '#000' }); glow(0, 40, 160, 'rgba(255,190,100,1)', 0.6 * flick(t, 7)); ell(0, 40, 12, 18, { wash: '#fff0c0', washA: 1, line: false }); pop(); });
    scr(() => { moodDark(W * 0.55, H * 0.55, 500, 1300, '#04040c', 0.5); GLOBE.burst(t, S0.pskov, 0.35); });
  };
  function horseDog(t) { blob([[-60, -40], [-20, -70], [40, -66], [70, -40], [60, 0], [-50, 0]], { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); ell(70, -76, 26, 22, { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); ell(80, -84, 4, 4, { wash: L, washA: 1, line: false });
    poly([[62, -96], [56, -118], [74, -100]], { wash: '#4a3018', washA: 1, w: 2, col: L }); line([[-60, -40], [-90, -70 + Math.sin(t * 9) * 10]], { w: 6, col: '#6a4a2a', pass2: false }); }
  DIR.pskov = {
    outfit: 'architect', light: { side: -1, rim: '#ffcf88' }, grade: ['#1a2a5a', 0.14],
    act: () => [[S0.pskov, 'awe'], [EV.pk_sign, 'suspicious'], [EV.pk_brother, 'sideeye'], [EV.pk_back, 'shock'], [EV.pk_300, 'awe'], [EV.pk_none + 0.3, 'annoyed']],
    pose: (t, u, b) => { const w = clamp((t - S0.pskov - 0.3) / 1.6); return Object.assign(b, { x: lerp(1620, 1440, sm(w)), y: 990, s: 0.98, flip: true, walk: w > 0 && w < 1 ? t * 8 : undefined, look: t > EV.pk_brother && t < EV.pk_back + 0.8 ? [0.2, -0.8] : [0.6, -0.2],
      point: t > EV.pk_sign && t < EV.pk_sign + 1.4, hand: t > EV.pk_sign && t < EV.pk_sign + 1.4 ? [150, -300] : undefined, frost: 0.3 }); },
    cam: () => [[S0.pskov, 960, 540, 0.12], [EV.pk_sign - 0.4, 1000, 500, 0.02], [EV.pk_sign + 0.2, 1050, 420, 0.22, 'x'], [EV.pk_brother, 1000, 360, 0.1], [EV.pk_back + 0.4, 820, 420, 0.14], [EV.pk_300, 960, 520, 0.04], [S1.pskov, 1100, 560, 0.12]],
    hud: t => scr(() => { if (t > EV.pk_300) plaque(640, 330, 420, 150, '1613 → 1917', 'ДИНАСТИЯ РОМАНОВЫХ · 304 ГОДА', { k: popK(t, EV.pk_300, 0.35), band: '#7a1e22', size: 60, subSize: 24 }); })
  };

  // ---------------- intro: пустой вагон, Том у стола
  const GROW = [['R1700', 1700], ['R1721', 1721], ['R1796', 1796], ['R1866', 1866], ['R1914', 1914]];
  const WARS = [[28.2, 59.4], [34.5, 49.6], [35.8, 55.5], [33.5, 44.6], [40, 42.5], [24, 52.5], [130, 40]];
  function introPlate(P, t) {                                              // тарелка в лапах Тома (после «тарелке» до «сложим»)
    if (t < EV.in_plate || t > EV.in_split + 0.6) return null; const lift = popK(t, EV.in_plate, 0.4), dn = clamp((t - EV.in_split) / 0.5), fl = P.flip ? -1 : 1;
    const hx = P.x + fl * 170 * P.s, hy = P.y + (-280 + dn * 120) * P.s; plateArt(hx, hy - 30 * P.s * lift, 92 * P.s * clamp(lift, 0, 1.1), 0, { rot: Math.sin(t * 2) * 0.05 });
    if (t > EV.in_crack && t < EV.in_crack + 0.9) { const f = (t - EV.in_crack) / 0.9; ctx.save(); ctx.globalAlpha = Math.sin(f * Math.PI) * 0.9; plateArt(hx, hy - 50 * P.s, 92 * P.s, 1, { grow: f, hi: 1 }); ctx.restore(); }
    return [hx, hy];
  }
  WORLD.intro = (t, u, cat) => {
    const fOff = t > EV.in_frame ? clamp((t - EV.in_frame - 0.1) / 0.55) : 0;
    wagon(t, cat, { people: false, map: { ornate: t < EV.in_frame, frameOff: fOff > 0 && fOff < 1 ? fOff : 0, inner: (mx, my, mw, mh) => {
        let shown = 0; GROW.forEach(([key, yr], i) => { const t0 = EV.in_emp + i * 0.3; if (t >= t0) shown = i; });
        if (t < EV.in_emp) histMini('R1914', mx, my, mw, mh, L1.emp, 0.85, { edge: '#6a1e14' });
        else GROW.forEach(([key], i) => { if (i <= shown) histMini(key, mx, my, mw, mh, i === shown ? '#d85a3a' : '#a8382a', i === shown ? 0.9 : 0.5, { edge: '#6a1e14' }); });
        if (t >= EV.in_emp && t < EV.in_war + 0.3) txt(String(GROW[shown][1]), mx + 90, my + 50, 44, { font: 'Osw', col: '#6a1e14' });
        if (t > EV.in_war) WARS.forEach(([lo, la], i) => { const [x, y] = miniP(lo, la, mx, my, mw, mh); mapBang(x, y, 0.45, t, EV.in_war + i * 0.09); }); } },
      tab: { sig: 1, cracks: 0, plate: t < EV.in_plate },
      tableExtra: tt => { [[EV.in_fact, 'ФАКТ', '#1f7a3a', 960], [EV.in_rumor, 'СЛУХ', '#b8321e', 1060]].forEach(([t0, s, col, x]) => { if (tt > t0 + 0.1) { push(x, 742, popK(tt, t0 + 0.1, 0.25) * 0.6, -0.1); rect(-70, -26, 140, 52, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col }); txt(s, 0, 2, 34, { font: 'Osw', col }); pop(); } }); },
      tx: 1380 });
  };
  DIR.intro = {
    outfit: 'architect', light: { side: -1, rim: '#ffcf88' }, grade: ['#3a1a10', 0.1],
    act: () => [[S0.intro, 'suspicious'], [EV.in_tom, 'grin'], [EV.in_emp, 'proud'], [EV.in_war, 'annoyed'], [EV.in_frame, 'smug'], [EV.in_fact, 'talk'], [EV.in_rumor, 'sideeye'],
      [EV.in_plate, 'awe'], [EV.in_crack, 'scared'], [wtk('p5', 'финале'), 'suspicious'], [EV.in_split, 'shock'], [EV.in_watch, 'grin']],
    pose: (t, u, b) => {
      let hand, point = false, prop, propAng;
      if (t < EV.in_tom) hand = [60, -330];                                // чешет затылок: «Как так вышло?»
      else if (t < EV.in_tom + 0.8) hand = [96, -330];                     // приподнимает котелок
      else if (t > EV.in_emp && t < EV.in_frame) { hand = [150, -290]; point = true; }
      else if (t > EV.in_frame && t < EV.in_frame + 0.7) hand = [140, -270];
      else if (t > EV.in_fact - 0.25 && t < EV.in_plate) { const hit = [EV.in_fact, EV.in_rumor].some(x => t > x - 0.25 && t < x + 0.3), dn = [EV.in_fact, EV.in_rumor].some(x => t > x && t < x + 0.3);
        hand = dn ? [150, -250] : [140, -310]; prop = 'mallet'; propAng = hit ? -0.4 : -0.9; }
      else if (t > EV.in_plate && t < EV.in_split + 0.6) hand = [140, -300];
      else if (t > EV.in_watch) hand = [120, -300];
      return Object.assign(b, { x: 1380, y: 990, s: 1.02, flip: true, look: t > EV.in_emp && t < EV.in_frame ? [0.6, -0.6] : [0.3, -0.1], hand, point, prop, propAng,
        watchInHand: t > EV.in_watch, spin: t > EV.in_watch ? (t - EV.in_watch) * 3 : 0, glow: t > EV.in_watch ? clamp((t - EV.in_watch) / 0.6) : 0, noHat: t > EV.in_tom && t < EV.in_tom + 0.8 });
    },
    afterCat: (t, u, P) => { introPlate(P, t); },
    cam: () => [[S0.intro, 1160, 560, 0.18], [EV.in_tom + 0.6, 1220, 560, 0.24], [EV.in_emp - 0.15, 900, 360, 0.32, 'x'], [EV.in_frame + 0.7, 960, 420, 0.22], [LS('p4') - 0.1, 1180, 640, 0.3],
      [LS('p5') - 0.1, 1240, 560, 0.24], [EV.in_plate + 0.2, 1300, 470, 0.42, 'x'], [EV.in_split, 1260, 520, 0.3], [EV.in_watch, 1340, 520, 0.4], [S1.intro, 1360, 500, 0.5]],
    hud: t => scr(() => { if (t > EV.in_plate + 0.3 && t < EV.in_split + 0.4) bigT('8 ЭПОХ = 8 ТРЕЩИН', 640, 240, 72, '#ffd070', { k: popK(t, EV.in_plate + 0.3, 0.35) }); })
  };
  TRANS_IN.intro = { a: 0.35, b: 0.2, fx(k, t, A, B) { scr(() => { if (k < 0.62) { const f = k / 0.62; drawBuf(A, 1 + f * f * 6, 1060, 430); whiteOut(Math.pow(f, 3) * 0.85, '255,226,170'); } else { ctx.drawImage(B, 0, 0); whiteOut((1 - k) / 0.38 * 0.85, '255,226,170'); } }); } };

  // ---------------- unwind: паровозные колёса назад, пар-воронка, годы 1917 → 1700, полный оборот Тома
  function wheel(x, y, R, ang) { push(x, y, 1, ang); ell(0, 0, R, R, { wash: '#2a2420', washA: 1, w: 4, col: '#000' }); ell(0, 0, R * 0.82, R * 0.82, { wash: '#7a1e1a', washA: 1, w: 3, col: '#1a0a08' });
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; pencil([[0, 0], [Math.cos(a) * R * 0.8, Math.sin(a) * R * 0.8]], { w: R * 0.06, col: '#d8c8a8', pass2: false }); }
    ell(0, 0, R * 0.2, R * 0.2, { wash: '#c89a40', washA: 1, w: 3, col: '#3a2408' }); rect(R * 0.3, -R * 0.08, R * 0.5, R * 0.16, { wash: '#8a8a90', washA: 1, w: 2, col: '#000' }); pop(); }
  WORLD.unwind = (t, u, cat) => {
    const p = clamp(u / (S1.unwind - S0.unwind)), spin = -Math.pow(p, 1.6) * 18;
    lay(3, () => { vgrad(-600, 1700, ['#1a0a06', '#3a1a0c', '#140806']); glow(960, 540, 900, 'rgba(255,160,80,1)', 0.35 + p * 0.4);
      for (let q = 0; q < 10; q++) { const a = q / 10 * 6.283 + spin * 0.3, rr = 380 + (q % 3) * 160; ell(960 + Math.cos(a) * rr, 540 + Math.sin(a) * rr * 0.6, 180, 90, { wash: '#e8e0d8', washA: 0.25, line: false, rot: a + 1.57 }); } });
    lay(1.8, () => { [[460, 560, 330, 1], [1460, 560, 330, -1], [960, 1030, 260, 1], [960, 60, 220, -1]].forEach(([x, y, R, s]) => wheel(x, y, R, spin * s));
      pencil([[460, 560], [1460, 560]], { w: 28, col: '#8a8a90', pass2: false }); });
    lay(1.3, () => { const yr = Math.round(lerp(1917, 1700, sm(p))); for (let q = 0; q < 9; q++) { const a = q / 9 * 6.283 - spin * 0.5, rr = 520 - ((p * 3 + q / 9) % 1) * 480; bigT(String(yr - q * 23), 960 + Math.cos(a) * rr * 1.5, 540 + Math.sin(a) * rr, 60 + (520 - rr) * 0.12, '#ffd890', { a: clamp(rr / 200), ow: 8 }); }
      motes(80, [0, 0, W, H], '#fff0d0', t, 3240, { sp: -400, vx: 0, sz: 3, a: 0.6, add: true }); });
    lay(1, () => cat());
    scr(() => { if (t > EV.uw_flash) whiteOut(clamp((t - EV.uw_flash) / 0.1), '255,246,224'); });
  };
  DIR.unwind = { outfit: 'architect', light: { side: 1, rim: '#ffd890' }, grade: ['#6a3010', 0.12], act: () => [[S0.unwind, 'awe'], [S0.unwind + 0.9, 'shock']],
    pose: (t, u, b) => { const p = u / (S1.unwind - S0.unwind), r = 6.283 * sm(clamp(p / 0.85)), sc = 1.0 + 0.1 * sm(clamp(p)); return Object.assign(b, { x: 960 - Math.sin(r) * 260 * sc, y: 580 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.2], watchInHand: true, glow: 1, spin: 4 + p * 8, tailUp: true, hand: [110, -300] }); },
    cam: () => [[S0.unwind, 960, 540, 0], [S1.unwind, 960, 520, 0.3]] };
  TRANS_IN.unwind = { a: 0.2, b: 0.25, fx(k, t, A, B) { scr(() => { ctx.drawImage(A, 0, 0); inCircle(1300, 380, Math.pow(k, 1.8) * 1900, () => drawBuf(B, 1 + (1 - k) * 0.4, 1300, 380, 1, null, 0, 0, (1 - k) * -1.2)); ringFX(1300, 380, Math.pow(k, 1.8) * 1900, t, ['#ffd890', '#c89a40'], 1 - k); }); } };

  // ---------------- vagon2: «Тот самый вагон» — зеркало хука
  WORLD.vagon2 = (t, u, cat) => { const sig = clamp((t - EV.v2_pen) / 1.2);
    wagon(t, cat, { tab: { sig, cracks: CRACK_N(t), pen: sig < 1 ? [785 + sig * 50, 750 + Math.sin(sig * 18) * 6] : null }, peo: { sign: sig, face3: 'calm' }, tx: 1440 }); };
  DIR.vagon2 = { outfit: 'architect', light: { side: -1, rim: '#ffcf88' }, grade: ['#3a1a10', 0.12],
    act: () => [[S0.vagon2, 'suspicious'], [EV.v2_nod, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 1440, y: 990, s: 1.0, flip: true, look: [0.6, -0.1], nod: t > EV.v2_nod && t < EV.v2_nod + 0.6 ? 1 : 0 }),
    cam: () => [[S0.vagon2, cxz(1.3, 800), cyz(1.3, 752), 0.85], [S0.vagon2 + 1.6, 960, 540, 0.02, 'x'], [S1.vagon2, 1000, 540, 0.08]] };
  TRANS_IN.vagon2 = { a: 0.25, b: 0.25, fx(k, t, A, B) { scr(() => { const x = lerp(W + 100, -200, sm(k)); ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, H); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    rect(x - 60, -20, 90, H + 40, { wash: '#1e2e5a', washA: 1, w: 3, col: '#000' }); pencil([[x - 15, -20], [x - 15, H + 20]], { w: 8, col: '#d8a838', pass2: false }); }); } };

  // ---------------- mgm: финал-круг
  const RC = [960, 500], RR = 250;
  function filmRing(t, k) {                                                // золотое кольцо + киноплёнка по кругу
    const [cx, cy] = RC; ctx.save(); ctx.lineWidth = 64; ctx.strokeStyle = '#1a1410'; ctx.beginPath(); ctx.arc(cx, cy, RR + 46, 0, 6.283); ctx.stroke();
    ctx.fillStyle = '#f2e8d0'; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283 + t * 0.15; for (const rr of [RR + 26, RR + 66]) { ctx.save(); ctx.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.rotate(a); ctx.fillRect(-5, -7, 10, 14); ctx.restore(); } }
    ctx.restore();
    for (const [r, w, c] of [[RR + 84, 10, '#c89a30'], [RR + 6, 16, '#d8a838'], [RR - 8, 4, '#f4d070']]) pencil(ellPts(cx, cy, r, r, 0, 0.02, 90), { w, col: c, pass2: false, gap: false });
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; ell(cx + Math.cos(a) * (RR + 84), cy + Math.sin(a) * (RR + 84), 10, 10, { wash: '#f4d070', washA: 1, w: 2, col: L1.goldD }); }
  }
  function ribbon(cx, cy, w, h, s, col, size, curve) {                     // лента-свиток с надписью (дугой)
    const pts = []; for (let i = 0; i <= 20; i++) { const f = i / 20; pts.push([cx - w / 2 + f * w, cy + curve * Math.sin(f * Math.PI)]); }
    [-1, 1].forEach(q => poly([[cx + q * (w / 2 - 10), cy - h / 2 + curve * 0.2], [cx + q * (w / 2 + 70), cy - h / 2 + 14], [cx + q * (w / 2 + 40), cy + 4], [cx + q * (w / 2 + 70), cy + h / 2 + 14], [cx + q * (w / 2 - 10), cy + h / 2 + curve * 0.2]], { wash: lerpC(col, '#000000', 0.3), washA: 1, w: 3, col: L1.ink }));
    const top = pts.map(([x, y]) => [x, y - h / 2]), bot = pts.map(([x, y]) => [x, y + h / 2]).reverse(); poly(top.concat(bot), { wash: col, washA: 1, w: 3, col: L1.ink });
    ctx.save(); ctx.font = `700 ${size}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const n = s.length; ctx.fillStyle = '#fff2d0'; ctx.strokeStyle = '#1a0a04'; ctx.lineWidth = 6;
    s.split('').forEach((ch, i) => { const f = (i + 0.5) / n, x = cx - w * 0.42 + f * w * 0.84, y = cy + curve * Math.sin((0.08 + f * 0.84) * Math.PI); ctx.save(); ctx.translate(x, y); ctx.rotate(curve * 0.0035 * Math.cos((0.08 + f * 0.84) * Math.PI) * -1); ctx.strokeText(ch, 0, 0); ctx.fillText(ch, 0, 0); ctx.restore(); }); ctx.restore();
  }
  WORLD.mgm = (t, u, cat) => {
    const k = popK(t, EV.mg_ring, 0.5), iris = clamp((t - EV.mg_iris) / 1.8);
    lay(3, () => { vgrad(-400, 1500, ['#2a0408', '#5a0a12', '#2a0408']); for (let x = -400; x < 2400; x += 70) { pencil([[x, -400], [x + Math.sin(x) * 20, 1500]], { w: 30, col: '#3a060c', a: 0.6, pass2: false }); pencil([[x + 24, -400], [x + 24, 1500]], { w: 6, col: '#8a1a24', a: 0.5, pass2: false }); }
      [[200, -200, 0.5], [1720, -200, -0.5]].forEach(([x, y, a]) => { rays(x, y, 1.57 + a * 0.8, 0.4, 1600, 'rgba(255,230,180,1)', 0.12, 5, t); }); glow(960, 500, 700, 'rgba(255,190,120,1)', 0.3); });
    lay(1.4, () => { push(960, 500, clamp(k, 0, 1.15)); ctx.translate(-960, -500); filmRing(t, k);
      ribbon(960, 500 - RR - 128, 600, 92, 'ТОМ-ТУР', '#b8281e', 64, -36); ribbon(960, 500 + RR + 122, 560, 66, 'ОТМАТЫВАЕМ ВРЕМЯ', '#1f3f8e', 32, 24); pop(); });
    lay(1, () => { ctx.save(); ctx.beginPath(); ctx.arc(960, 500, Math.max(1, RR * clamp(k, 0, 1.15) - 6), 0, 6.283); ctx.clip(); vgrad(200, 800, ['#f4dca0', '#d89a50', '#8a4a20']); rays(960, 800, -1.57, 1.6, 900, 'rgba(255,250,220,1)', 0.15, 9, t); cat(); ctx.restore(); });
    lay(1, () => { const ck = popK(t, EV.mg_comment, 0.35); if (ck > 0 && t < EV.mg_sub) { push(420, 360, clamp(ck, 0, 1.2)); blob([[-150, -70], [150, -70], [170, 40], [-30, 50], [-90, 100], [-80, 50], [-160, 40]], { wash: '#fff6e6', washA: 1, w: 3, col: L }); txt('ТРЕЩИНА №…?', 0, -10, 40, { font: 'Osw', col: L1.red }); pop(); }
      if (t > EV.mg_sub) { const bk = popK(t, EV.mg_sub, 0.35), done = t > EV.mg_click; push(1530, 560, clamp(bk, 0, 1.2) * (t > EV.mg_click && t < EV.mg_click + 0.15 ? 0.92 : 1));
        rect(-230, -50, 460, 100, { wash: done ? '#5a5a5a' : '#d8281e', washA: 1, w: 4, col: L }); txt(done ? 'ВЫ ПОДПИСАНЫ ✓' : 'ПОДПИСАТЬСЯ', 0, 2, 50, { font: 'Osw', col: '#ffffff' }); pop();
        if (t < EV.mg_click + 0.6) { const hp = clamp((t - EV.mg_sub) / 0.55); push(lerp(1800, 1590, sm(hp)), lerp(760, 585, sm(hp)), 1, -0.4); blob([[-14, 0], [14, 0], [16, 60], [-16, 60]], { wash: '#ffffff', washA: 1, w: 3, col: L }); ell(0, -10, 16, 22, { wash: '#ffffff', washA: 1, w: 3, col: L }); pop(); }
        if (t > EV.mg_bell) { const bk2 = popK(t, EV.mg_bell, 0.3); push(1530, 690, clamp(bk2, 0, 1.2), Math.sin((t - EV.mg_bell) * 20) * 0.3 * Math.max(0, 1 - (t - EV.mg_bell) / 1.2)); blob([[-34, 20], [-28, -24], [0, -40], [28, -24], [34, 20]], { wash: '#f4d070', washA: 1, w: 3, col: L }); ell(0, 28, 9, 9, { wash: '#f4d070', washA: 1, w: 2, col: L }); pop(); } }
      if (t > EV.mg_globe && t < EV.mg_roar) { push(420, 640, clamp(popK(t, EV.mg_globe, 0.35), 0, 1.2)); ell(0, 0, 50, 50, { wash: '#6aa8c8', washA: 1, w: 3, col: L }); blob([[-30, -20], [0, -34], [20, -10], [0, 20], [-20, 10]], { wash: '#8ab060', washA: 1, w: 2, col: L }); txt('?', 36, -40, 50, { font: 'Osw', col: L1.red }); pop(); }
      if (t > EV.mg_roar && t < EV.mg_roar + 1.6) bigT('МЯУ!', 1480, 300, 120, '#ffd070', { k: popK(t, EV.mg_roar, 0.3), rot: 0.1, a: 1 - clamp((t - EV.mg_roar - 1.2) / 0.4) }); });
    if (iris > 0) scr(() => { ctx.save(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(960, 500, Math.max(0.5, 1400 * (1 - sm(iris))), 0, 6.283, true); ctx.fill(); ctx.restore(); });
  };
  DIR.mgm = {
    outfit: 'tux', light: { side: 1, rim: '#fff0c0' }, grade: ['#5a1010', 0.08],
    act: () => [[S0.mgm, 'smug'], [LS('x1'), 'talk'], [EV.mg_comment, 'wink'], [EV.mg_sub, 'grin'], [EV.mg_click, 'proud'], [EV.mg_roar, 'shock'], [EV.mg_roar + 1.1, 'grin']],
    pose: (t, u, b) => { const roar = t > EV.mg_roar && t < EV.mg_roar + 1.1; return Object.assign(b, { x: 960, y: 1060, s: 1.5, flip: false, look: [0, 0], squash: roar ? 0.25 * Math.sin((t - EV.mg_roar) * 14) : b.squash,
      tilt: roar ? -0.15 : 0, hand: t > EV.mg_comment && t < EV.mg_sub ? [120, -300] : undefined, point: t > EV.mg_comment && t < EV.mg_sub }); },
    cam: () => [[S0.mgm, 960, 540, -0.06], [S0.mgm + 1.2, 960, 540, 0], [EV.mg_roar, 960, 530, 0.02], [EV.mg_roar + 0.4, 960, 520, 0.07, 'x'], [DUR, 960, 520, 0.08]]
  };
  TRANS_IN.mgm = { a: 0.1, b: 0.5, fx(k, t, A, B) { scr(() => { ctx.drawImage(A, 0, 0); inCircle(960, 500, Math.pow(sm(k), 1.4) * 1300, () => ctx.drawImage(B, 0, 0)); ringFX(960, 500, Math.pow(sm(k), 1.4) * 1300, t, ['#f4d070', '#c89a30'], 1 - k); }); } };
})();
