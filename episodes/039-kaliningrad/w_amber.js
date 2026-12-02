/* 039 — сцена `amber` (s2): «В сорок втором нацисты привезли сюда Янтарную комнату из Царского Села.»
   1942, зал Кёнигсбергского замка: готические своды, люстры, янтарные панели вдоль стен, ящики с соломой, носильщики в серой форме
   (без знаков и нашивок), смотритель с описью. Главный свет — тёплые люстры, янтарь отражает золотом; холодный свет из стрельчатых окон.
   На «нацисты» въезжают ящики; на «Янтарную» панели вспыхивают одна за другой; на «Царского» — карта-врезка «ЦАРСКОЕ СЕЛО → КЁНИГСБЕРГ · ≈ 1000 КМ». */
(() => {
  const L = KGC.ink, GR = 1560;
  EV.am_naz = wtk('s2', 'нацисты'); EV.am_room = wtk('s2', 'Янтарную'); EV.am_ts = wtk('s2', 'Царского');
  KEYW.push('комнату', 'Села.');
  const lit = (t, i) => t > EV.am_room + i * 0.12;
  function hall(t) {                                                 // своды, окна, люстры, янтарные панели
    vgrad(-900, 1600, ['#2a1a14', '#4a2a1a', '#2a1810'], 1);
    for (let i = 0; i < 6; i++) { const x = -500 + i * 330; pencil([[x, 1500], [x, 300]], { w: 30, col: '#5a3a2a', pass2: false }); line([[x, 300], [x + 165, 120], [x + 330, 300]], { w: 18, col: '#5a3a2a', pass2: false }); }
    for (let i = 0; i < 3; i++) { const x = -260 + i * 660; shape([[x - 60, 760], [x - 60, 480], [x, 400], [x + 60, 480], [x + 60, 760]], { wash: '#8aa8c8', washA: 1, w: 2, col: L }); pencil([[x, 400], [x, 760]], { w: 3, col: L, pass2: false }); shaft(x, 600, 100, 900, 0.3, 'rgba(180,210,240,1)', 0.1); }
    for (let i = 0; i < 6; i++) { const x = -380 + i * 260, on = lit(t, i); amberPanel(x, 1040, 200, 300, t, { shine: on }); if (!on) rect(x - 100, 890, 200, 300, { wash: '#2a1a10', washA: 0.7, line: false }); }
    for (let c = 0; c < 3; c++) { const x = -100 + c * 520; pencil([[x, 0], [x, 360]], { w: 3, col: '#a8843a', pass2: false }); pencil(ellPts(x, 380, 90, 20, 0, 0, 24), { w: 5, col: '#e8c040', pass2: false, gap: false }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; ell(x + Math.cos(a) * 84, 372 + Math.sin(a) * 18, 6, 12, { wash: '#fff0c0', washA: 1, line: false }); } glow(x, 380, 120, 'rgba(255,210,140,1)', 0.3); }
    if (t > EV.am_room) glow(540, 1040, 600, 'rgba(255,170,60,1)', 0.18 * clamp((t - EV.am_room) / 0.8));
  }
  function floor_(t) {                                               // паркет, ящики, носильщики, смотритель
    rect(-900, 1300, 2900, 1200, { wash: '#6a4026', washA: 1, w: 2, col: L }); for (let q = 0; q < 22; q++) pencil([[-800 + q * 130, 1300], [-900 + q * 150, 2400]], { w: 1.4, col: '#4a2a18', pass2: false }); for (let r2 = 0; r2 < 10; r2++) pencil([[-900, 1340 + r2 * 70 + r2 * r2 * 4], [2000, 1340 + r2 * 70 + r2 * r2 * 4]], { w: 1, col: '#4a2a18', a: 0.6, pass2: false });
    lightPool(540, 1500, 800, 160, 'rgba(255,190,100,1)', 0.3);
    const ck = sm(clamp((t - EV.am_naz + 0.3) / 1.2));
    for (let q = 0; q < 3; q++) { const x = lerp(1500, 620 + q * 200, ck); crate(x, 1500 + q * 30, 1.0, q === 1 ? 'ХРУПКО' : 'KÖNIGSBERG', 0); human(x - 110, 1520 + q * 30, 0.78, t, { body: '#6a6a66', bodyD: '#4a4a46', hat: 'cap', hatCol: '#5a5a56', legs: '#3a3a3a', armR: 'hold', seed: 39200 + q, walk: ck < 1 ? t * 8 : 0, face: 'calm', flip: -1 }); }
    human(80, 1480, 0.78, t, { body: '#3a3a44', hat: 'brim', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'hold', prop: 'scroll', seed: 39210, face: 'calm' });
    for (let q = 0; q < 2; q++) { push(-300 + q * 120, 1600, 1); blob([[-40, 0], [-30, -40], [30, -46], [40, 0]], { wash: '#c8a868', washA: 1, w: 1.4, col: L }); for (let s2 = 0; s2 < 6; s2++) pencil([[-30 + s2 * 12, -40], [-26 + s2 * 12, -60]], { w: 2, col: '#d8c078', pass2: false }); pop(); }
    castShadow(330, GR + 120, 100, 400, 0.3, 0.3);
  }
  function mapcard(t) { if (t < EV.am_ts - 0.15) return; const k = popK(t, EV.am_ts - 0.15, 0.3); push(720, 1080, 0.85 * k, 0.03); rect(-240, -160, 480, 320, { wash: '#e8dcb4', washA: 1, w: 3, col: L });
    const P = ([lo, la]) => [(lo - 25.5) * 36, -(la - 57.2) * 52]; poly([[18, 54], [18, 60.2], [33, 60.2], [33, 54]].map(P), { wash: '#d8cca4', washA: 1, line: false }); poly([[18, 55], [21, 55.2], [21.5, 57], [24, 57.5], [23.5, 59], [22, 60], [18, 60]].map(P), { wash: '#4a7aa8', washA: 1, line: false });
    const [sx, sy] = P(KGG.pushkin), [kx, ky] = P(KGG.kbg), a = clamp((t - EV.am_ts) / 0.6); pencil([[sx, sy], [lerp(sx, kx, a), lerp(sy, ky, a)]], { w: 7, col: KGC.amberD, pass2: false, gap: true });
    ell(sx, sy, 12, 12, { wash: KGC.amber, washA: 1, w: 2, col: L }); ell(kx, ky, 12, 12, { wash: KGC.brick, washA: 1, w: 2, col: L }); txt('ЦАРСКОЕ СЕЛО', sx - 40, sy - 30, 24, { col: L, font: 'Osw' }); txt('КЁНИГСБЕРГ', kx + 40, ky + 34, 24, { col: L, font: 'Osw' }); txt('1941 → 1942', 0, 130, 30, { col: KGC.brickD, font: 'Osw' }); pop(); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 50, col: '#2a1810', pass2: false }); pop(); push(1330, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 50, col: '#2a1810', pass2: false }); pop(); }
  function extras(t) {                                              // реставратор у панели, витрина с янтарём, стремянка, ящик с соломой, рабочий с молотком, подсвечники
    push(900, 1560, 1); pencil([[-60, 0], [-20, -320]], { w: 8, col: '#6a4a2a', pass2: false }); pencil([[60, 0], [20, -320]], { w: 8, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 6; q++) pencil([[-54 + q * 6, -40 - q * 50], [54 - q * 6, -40 - q * 50]], { w: 5, col: '#6a4a2a', pass2: false }); pop();
    human(900, 1290, 0.72, t, { body: '#e8e0d0', legs: '#3a3a3a', armR: 'up', prop: 'stick', seed: 39240, face: 'calm', flip: -1 });
    push(-120, 1700, 1); rect(-110, -150, 220, 150, { wash: '#4a2a18', washA: 1, w: 2, col: L }); rect(-100, -260, 200, 110, { wash: '#a8c8d8', washA: 0.5, w: 2, col: L }); for (let q = 0; q < 7; q++) ell(-70 + q * 24, -190 + (q % 2) * 20, 12, 9, { wash: [KGC.amber, KGC.amberL, '#c86a08'][q % 3], washA: 1, w: 1, col: KGC.amberD }); glow(0, -200, 90, 'rgba(255,190,90,1)', 0.25); pop();
    push(560, 1760, 1); rect(-120, -80, 240, 80, { wash: '#a8844a', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) pencil([[-100 + q * 22, -80], [-110 + q * 24, -120 - (q % 3) * 10]], { w: 2, col: '#e8d080', pass2: false }); amberPanel(0, -140, 120, 70, t); pop();
    human(1180, 1640, 0.82, t, { body: '#6a6a66', hat: 'cap', hatCol: '#5a5a56', legs: '#3a3a3a', armR: 'up', prop: 'axe', propAng: Math.sin(t * 6) * 0.5, seed: 39241, face: 'calm', flip: -1 });
    for (const x of [-360, 1360]) { push(x, 1500, 1); pencil([[0, 0], [0, -260]], { w: 8, col: '#a8843a', pass2: false }); for (let q = 0; q < 3; q++) { pencil([[-40 + q * 40, -260], [-40 + q * 40, -300]], { w: 6, col: '#f4f0e0', pass2: false }); const fl = Math.sin(t * 13 + q) * 3; ell(-40 + q * 40, -312 - fl, 6, 12, { wash: '#ffd24a', washA: 1, line: false }); } glow(0, -310, 60, 'rgba(255,210,130,1)', 0.3); pop(); }
  }
  function extras2(t) {                                             // гобелены по стенам, бюсты на постаментах, ковровая дорожка
    for (const x of [-560, 1560]) { push(x, 900, 1); rect(-90, -200, 180, 400, { wash: '#6a1a1a', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) pencil([[-80, -160 + q * 80], [80, -160 + q * 80]], { w: 3, col: '#c8a040', pass2: false }); ell(0, 0, 50, 70, { wash: '#c8a040', washA: 0.6, w: 1.4, col: L }); pop(); }
    for (const x of [-420, 1420]) { push(x, 1300, 1); rect(-40, -160, 80, 160, { wash: '#d8d0c0', washA: 1, w: 2, col: L }); ell(0, -210, 36, 44, { wash: '#e8e4dc', washA: 1, w: 2, col: L }); blob([[-50, -170], [-40, -200], [40, -200], [50, -170]], { wash: '#e8e4dc', washA: 1, w: 1.6, col: L }); pop(); }
    shape([[440, 1300], [640, 1300], [900, 2400], [180, 2400]], { wash: '#8a1a2a', washA: 0.8, w: 1.4, col: L }); for (let q = 0; q < 6; q++) pencil([[460 - q * 40, 1330 + q * 180], [620 + q * 40, 1330 + q * 180]], { w: 4, col: '#c8a040', pass2: false });
  }
  WORLD.amber = (t, u, cat) => { lay(10, () => hall(t)); lay(1.6, () => extras(t)); lay(9, () => extras2(t)); lay(1, () => { floor_(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(26, [-100, 400, 1200, 1500], '#ffd890', t, 39220, { sp: 2, vx: 1, sz: 3, a: 0.5, wob: 8 })); moodDark(540, 1000, 700, 1600, '#0a0604', 0.2); };
  DIR.amber = {
    outfit: 'suitK', light: { side: 1, rim: '#ffc070' }, grade: ['#3a1a0a', 0.06], hud: t => mapcard(t),
    act: () => [[S0.amber, 'neutral'], [EV.am_naz, 'annoyed'], [EV.am_room, 'awe'], [EV.am_ts, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 280, y: GR + 120, s: 1.0, hand: t > EV.am_room && t < EV.am_ts ? [220, -400] : [170, -300], look: t > EV.am_room ? [0.4, -0.7] : [0.9, 0], point: t > EV.am_room && t < EV.am_ts }),
    cam: () => [[S0.amber, 560, 1090, 0.04], [EV.am_naz, 620, 1130, 0.06], [EV.am_room, 560, 950, -0.06, 'x'], [EV.am_ts, 580, 1050, 0.02], [S1.amber, 580, 1050, 0.04]]
  };
  TRANS_IN.amber = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.06);                // янтарные осколки разлетаются от центра
    scr(() => { const a = Math.sin(e * Math.PI), r = rng(39230); for (let i = 0; i < 40; i++) { const ang = r() * 6.283, d = e * (300 + r() * 1200), x = 540 + Math.cos(ang) * d, y = 960 + Math.sin(ang) * d, s2 = (60 + r() * 120) * a;
      poly([[x, y - s2], [x + s2 * 0.8, y - s2 * 0.2], [x + s2 * 0.5, y + s2 * 0.8], [x - s2 * 0.6, y + s2 * 0.7], [x - s2 * 0.9, y - s2 * 0.1]], { wash: [KGC.amber, KGC.amberL, '#c86a08'][i % 3], washA: 0.95, w: 2, col: KGC.amberD }); } }); } };
})();
