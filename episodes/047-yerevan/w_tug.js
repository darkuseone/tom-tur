/* 047 — «14 раз», 1513–1737. Вторая карта MAPFLY (инфографика смены власти).
   Карта Армянского нагорья при свече: слева разливается зелёным Османская империя, справа красным — Персия.
   Из бумаги встают две армии и тянут канат, посередине — Ереван с флагштоком: область Армении плавно перекрашивается
   туда-сюда (без резких вспышек), каменный «ЧЕК № 2» щёлкает счётчиком «×1 … ×14» ровно к слову «четырнадцать».
   «Местные уже спрашивали…» — камера ныряет к Еревану: бумажный городок (плоские крыши, церковь, рынок), горожане,
   пузырь «ЧЕЙ ГОРОД?» перечёркивается → «НАДОЛГО ЛИ?». Том-горожанин (кафтан, папаха) пожимает плечами.
   Свет — свеча справа внизу (тёплое пятно, тени влево), передний план — край карты, циркуль, свеча, песочные часы. */
(() => {
  const L = YC.ink, OSM = '#3f8a5a', PER = '#c8483a';
  EV.tg_per = WT('s3', 'Персия'); EV.tg_osm = WT('s3', 'Османы'); EV.tg_14 = WT('s3', 'четырнадцать'); EV.tg_zoom = LS('s4') - 0.05; EV.tg_who = WT('s4', 'чей'); EV.tg_long = WT('s4', 'надолго');
  const n14 = t => t < EV.tg_per + 0.3 ? 0 : 1 + Math.floor(13 * Math.pow(clamp((t - EV.tg_per - 0.3) / (EV.tg_14 + 0.1 - EV.tg_per - 0.3)), 0.8));
  const own = t => t < EV.tg_per + 0.3 ? 0 : t > EV.tg_zoom ? 1 : 0.5 - 0.5 * Math.cos((t - EV.tg_per - 0.3) * 2.4 * 6.283 * 0.5);
  const TK = [[S0.tug, 44.3, 39.9, 78, 0.26, 0], [S0.tug + 1.3, 44.5, 40.1, 112, 0.32, 0], [EV.tg_zoom, 44.51, 40.16, 125, 0.34, 0], [EV.tg_zoom + 0.8, 44.51, 40.18, 640, 0.46, -0.05], [S1.tug, 44.51, 40.18, 760, 0.5, -0.04]];
  const MT = [[44.298, 39.702, 1.0, 'АРАРАТ'], [44.40, 39.65, 0.6], [44.20, 40.53, 0.8, 'АРАГАЦ']];
  const LBL = [[50.6, 42.0, 'Каспий', 44, { hand: true, col: '#2a5a6a' }], [35.0, 43.2, 'Чёрное море', 46, { hand: true, col: '#2a5a6a' }], [44.6, 41.0, 'ЕРЕВАН', 30, { col: '#3a2416' }]];
  const army = (t, col, hat, fl, sd) => { for (let q = 0; q < 3; q++) human(q * 80 * fl, 0, 1, t, { body: col, skin: '#d8a070', hat, legs: '#3a2a1a', armL: 'up', armR: 'up', seed: sd + q, face: 'angry', flip: fl }); };
  function town(t) {                                                         // бумажный городок: плоские крыши, церковь, лавки, тополя
    for (let q = 0; q < 6; q++) { const x = -260 + q * 100, h = 60 + (q % 3) * 24; rect(x, -h, 90, h, { wash: [YC.tuff, YC.tuffO, '#c8a080'][q % 3], washA: 1, w: 1.6, col: L }); rect(x - 4, -h - 8, 98, 10, { wash: '#8a5a3a', washA: 1, w: 1.2, col: L }); rect(x + 30, -30, 26, 30, { wash: '#3a1a0a', washA: 1, line: false }); }
    armChurch(330, 0, 0.45, t); for (const x of [-320, 240, 420]) { pencil([[x, 0], [x, -90]], { w: 4, col: '#4a2a14', pass2: false }); ell(x, -110, 16, 46, { wash: YC.green, washA: 1, w: 1.2, col: YC.greenD }); } }
  function cityFolk(t) { const C = ['#6a3a8a', '#2a5a8a', '#8a5a2a', '#3a6a3a', '#a8402a'];
    for (let q = 0; q < 5; q++) human(-220 + q * 110, 0, 1, t, { body: C[q], skin: '#d8a070', hat: ['fur', 'scarf', 'fur', 'cap', 'scarf'][q], legs: '#3a2a1a', armL: q === 2 ? 'hips' : 'down', armR: q % 2 ? 'hips' : 'hold', prop: q === 3 ? 'stick' : undefined, seed: 5200 + q, face: t > EV.tg_long ? 'calm' : 'shock', long: q % 2, flip: q > 2 ? -1 : 1 }); }
  function mapW(t) {
    const o = own(t), cA = lerpC(OSM, PER, o);
    const V = yerMap(t, MAPFLY.fly(t, TK), { cy: 1000, labels: LBL, mountains: MT, fills: { TUR: [OSM, clamp((t - EV.tg_osm + 0.4) / 0.9), [32, 39]], SYR: [OSM, clamp((t - EV.tg_osm) / 0.9), [37, 35]], IRQ: [OSM, clamp((t - EV.tg_osm) / 0.9), [43, 34]],
      IRN: [PER, clamp((t - EV.tg_per) / 0.9), [53, 32]], AZE: [PER, clamp((t - EV.tg_per - 0.2) / 0.9), [48, 40]], ARM: [cA, clamp((t - EV.tg_per - 0.2) / 0.5), YER_LL] } });
    const zs = Math.pow(V.z / 112, 0.9), pull = Math.sin((t - EV.tg_per) * 2.4 * 3.1416) * 0.35;
    const out = clamp((EV.tg_zoom + 0.3 - t) / 0.3), ka = popK(t, EV.tg_osm, 0.4) * out, kb = popK(t, EV.tg_per, 0.4) * out, px = pull * 60;
    const [yx, yy] = V.P(YER_LL), sg = Math.sin(t * 7) * 6;
    if (ka > 0 && kb > 0) { const R = [[330 + px, 1040], [yx, yy - 90 + sg], [750 + px, 1040]]; pencil(R, { w: 8, col: '#c8a060', pass2: false, gap: false }); pencil(R, { w: 2, col: '#5a3a14', a: 0.6, pass2: false, gap: false }); }
    if (ka > 0) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.ellipse(230 + px, 1142, 150, 16, 0, 0, 6.28); ctx.fill(); ctx.restore(); push(150 + px, 1140, 0.36); ctx.transform(1, 0, 0, ka, 0, 0); army(t, OSM, 'turban', 1, 5210); pop(); }
    if (kb > 0) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.ellipse(850 + px, 1142, 150, 16, 0, 0, 6.28); ctx.fill(); ctx.restore(); push(930 + px, 1140, 0.36); ctx.transform(1, 0, 0, kb, 0, 0); army(t, PER, 'helmet', -1, 5220); pop(); }
    MAPFLY.stand(V, 44.51, 40.192, popK(t, EV.tg_zoom + 0.2, 0.4), 0.2 * zs, () => town(t), { sw: 380 });
    MAPFLY.stand(V, 44.505, 40.17, popK(t, EV.tg_zoom + 0.35, 0.4), 0.13 * zs, () => cityFolk(t), { sw: 320 });
    MAPFLY.stand(V, ...YER_LL, popK(t, EV.tg_per + 0.1, 0.4), 0.4 * Math.min(zs, 2.5), () => { pencil([[0, 0], [0, -240]], { w: 6, col: L, pass2: false }); blob([[0, -240], [110 + Math.sin(t * 8) * 10, -226], [104, -170], [0, -180]], { wash: cA, washA: 1, w: 2.4, col: L }); }, { sw: 40 });
    for (const [x, nm, col, kk] of [[240 + px, 'ОСМАНЫ', OSM, ka], [840 + px, 'ПЕРСИЯ', PER, kb]]) if (kk > 0.05) { push(x, 930, clamp(kk)); rect(-118, -34, 236, 68, { wash: col, washA: 1, w: 3, col: L }); txt(nm, 0, 2, 44, { col: '#fff6e6', font: 'Osw' }); pop(); }
    MAPFLY.weather(t, 'dust', 0.5 * clamp((t - EV.tg_osm) / 0.5) * clamp((EV.tg_zoom + 0.6 - t) / 0.5), 5);
    return V;
  }
  function bubbles(t) { if (t < EV.tg_who - 0.05) return;
    const k1 = popK(t, EV.tg_who - 0.05, 0.3), st = clamp((t - EV.tg_long + 0.15) / 0.25);
    push(320, 770, k1, -0.05); blob([[-190, -60], [190, -66], [200, 50], [40, 56], [0, 100], [10, 54], [-196, 50]], { wash: '#fbf6ea', washA: 1, w: 3, col: L }); txt('ЧЕЙ ГОРОД?', 0, -4, 52, { col: '#3a2416', font: 'Osw' });
    if (st > 0) pencil([[-170, 10], [-170 + 340 * st, -14]], { w: 9, col: YC.pom, pass2: false, gap: false }); pop();
    if (t > EV.tg_long) { push(740, 800, popK(t, EV.tg_long, 0.3), 0.05); blob([[-210, -64], [210, -70], [220, 52], [-20, 58], [-60, 104], [-50, 56], [-216, 52]], { wash: '#fff2c8', washA: 1, w: 3, col: L }); txt('НАДОЛГО ЛИ?', 0, -4, 56, { col: YC.pom, font: 'Osw' }); pop(); } }
  function front(t) {                                                       // край стола: загнутый край карты, свеча, циркуль, песочные часы
    rect(-200, 1810, 1480, 200, { wash: '#5a3018', washA: 1, w: 3, col: L }); for (let q = 0; q < 6; q++) pencil([[-200, 1830 + q * 16], [1300, 1834 + q * 16]], { w: 1.4, col: '#2a1208', a: 0.5, pass2: false });
    blob([[-200, 1812], [1300, 1806], [1300, 1830], [-200, 1840]], { wash: '#e8d8a8', washA: 1, w: 2, col: L });
    candle(930, 1840, 1.2, t, 0, 1); glow(930, 1700, 160, 'rgba(255,190,110,1)', 0.45);
    push(620, 1850, 1); pencil([[0, -10], [-60, 40]], { w: 5, col: YC.bronzeD, pass2: false }); pencil([[0, -10], [50, 40]], { w: 5, col: YC.bronzeD, pass2: false }); ell(0, -12, 10, 10, { wash: YC.bronze, washA: 1, w: 1.6, col: L }); pop();
    push(470, 1860, 0.9); rect(-40, -100, 80, 12, { wash: '#6a4220', washA: 1, w: 1.6, col: L }); rect(-40, 0, 80, 12, { wash: '#6a4220', washA: 1, w: 1.6, col: L });
    const sf = (t * 0.2) % 1; shape([[-30, -88], [30, -88], [4, -46], [4, -42], [30, 0], [-30, 0], [-4, -42], [-4, -46]], { wash: 'rgba(220,240,255,0.3)', washA: 1, w: 2, col: L }); poly([[-24 + sf * 20, -80 + sf * 34], [24 - sf * 20, -80 + sf * 34], [0, -48]], { wash: '#e8c070', washA: 1, line: false }); poly([[-26, 0], [26, 0], [0, -30 * sf - 4]], { wash: '#e8c070', washA: 1, line: false }); pop(); }

  WORLD.tug = (t, u, cat) => {
    lay(1, () => scr(() => { mapW(t); lightPool(860, 1500, 820, 620, 'rgba(255,200,130,0.3)', 0.8); moodDark(640, 1100, 620, 1300, '#1a0a06', 0.48); MAPFLY.paper(0.8); }));
    lay(1.5, () => motes(22, [0, 400, 1080, 1700], '#ffe0b0', t, 5240, { sp: 6, vx: -6, sz: 3, a: 0.4, wob: 20, add: true }));
    lay(2.5, () => scr(() => glow(1000, 1650, 380, 'rgba(255,180,100,0.9)', 0.25)));
    lay(1, () => { castShadow(210, 1700, 120, 300, -0.9, 0.3, '#1a0a04'); cat(); });
    lay(0.72, () => front(t));
  };
  DIR.tug = {
    outfit: 'armen', light: { side: 1, rim: '#ffb870' }, grade: ['#4a2a1a', 0.08],
    hud: t => { bubbles(t); const n = n14(t), m = clamp((t - EV.tg_zoom) / 0.4); if (n > 0) stoneCheck(t, EV.tg_per + 0.3, lerp(540, 860, sm(m)), lerp(1300, 1250, sm(m)), [['ХОЗЯИН СМЕНИЛСЯ', '#3a2416', 28], ['×' + n, YC.pom, 84]], { head: 'ЧЕК № 2', seed: 5250, s: lerp(1, 0.7, sm(m)) }); },
    act: () => [[S0.tug, 'annoyed'], [EV.tg_osm, 'suspicious'], [EV.tg_14, 'shock'], [EV.tg_zoom, 'sideeye'], [EV.tg_long, 'smug']],
    pose: (t, u, b) => { const sh = t > EV.tg_long; return Object.assign(b, { x: 200, y: 1700, s: 0.9, look: t > EV.tg_zoom ? [0.5, -0.4] : [0.7, -0.5], point: t > EV.tg_osm && t < EV.tg_zoom, hand: sh ? [140, -300] : [230, -430], handF: sh ? [-140, -300] : undefined, tilt: sh ? 0.06 : 0 }); },
    cam: () => [[S0.tug, 540, 960, 0], [S1.tug, 540, 960, 0]]
  };
  TRANS_IN.tug = { a: 0.12, b: 0.26, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); const r = rng(5260); ctx.moveTo(0, 0);   // карта «раскатывается» свитком сверху вниз поверх камня
      const y0 = e * 2100 - 80; for (let x = 0; x <= 1080; x += 40) ctx.lineTo(x, y0 + (r() - 0.5) * 30); ctx.lineTo(1080, 0); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.fillStyle = '#e8d8a8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.fillRect(-10, y0 - 30, 1100, 60); ctx.strokeRect(-10, y0 - 30, 1100, 60); ctx.restore(); }); } };
})();
