/* 037 — сцена `forest` (s7, ОТВЕТ): «Так чья лиственница? Альпийская: её сплавляли по рекам. Дуб — из Истрии. Сибирь — мимо.»
   Кадоре, восточные Альпы: зубцы Доломитов в снегу, склоны золотых осенних лиственниц, лесорубы, лесопилка с водяным колесом,
   река Пьяве с плотами-«дзаттере» и плотогонами. Главный свет — утреннее солнце из-за вершин справа: розовые пики, длинные тени.
   На «чья» Том стучит по срезу бревна на плоту (годичные кольца); на «Альпийская» (EV.answer) камера взмывает к пикам, бирка
   «ЛИСТВЕННИЦА · КАДОРЕ»; на «сплавляли» плоты идут по реке; с «Дуб» — карта-инфографика сплава (Пьяве, Брента, дуб Истрии → лагуна),
   на «Сибирь» — табличка «СИБИРЬ →» перечёркнута. */
(() => {
  const L = VEC.ink, RV = 1500, SUN = [980, 520];
  EV.fo_whose = wtk('s7', 'чья'); EV.answer = wtk('s7', 'Альпийская:'); EV.fo_raft = wtk('s7', 'сплавляли'); EV.fo_oak = wtk('s7', 'Дуб'); EV.fo_sib = wtk('s7', 'Сибирь');
  KEYW.push('Альпийская:', 'мимо.');
  function sky(t) { vgrad(-900, 1300, ['#3a6ab8', '#8ab8e0', '#f8d8b8'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,230,180,1)', 0.35); ell(SUN[0], SUN[1], 50, 50, { wash: '#fff8e0', washA: 1, line: false });
    rays(SUN[0], SUN[1], 2.4, 0.7, 1300, 'rgba(255,236,200,1)', 0.12, 7, t);
    for (let i = 0; i < 6; i++) { const x = 160 + i * 140 + Math.sin(t * 0.7 + i) * 40, y = 430 + (i % 2) * 50; pencil([[x - 16, y - Math.sin(t * 7 + i) * 7], [x, y], [x + 16, y - Math.sin(t * 7 + i) * 7]], { w: 3, col: '#2a3a4a', pass2: false }); } }
  function peaks(t) {                                                // Доломиты: зубцы, снег, розовый свет
    const P = [[-600, 1200], [-420, 560], [-300, 700], [-160, 420], [-40, 640], [120, 360], [260, 600], [420, 300], [560, 560], [720, 380], [880, 640], [1040, 460], [1220, 700], [1400, 520], [1700, 1200]];
    shape(P, { wash: '#b8a8b8', washA: 1, w: 2.4, col: L }); for (let i = 1; i < P.length - 1; i++) { const [x, y] = P[i]; if (y < 600) poly([[x - 70, y + 120], [x, y], [x + 70, y + 120], [x + 20, y + 90], [x - 20, y + 110]], { wash: '#ffffff', washA: 1, w: 1.2, col: L }); pencil([[x, y], [x + 40, y + 300]], { w: 2, col: '#8a7a8a', a: 0.6, pass2: false }); }
    shape(P.map(([x, y]) => [x, y]), { wash: '#ff9a8a', washA: 0.18, line: false }); depthFog('#d8e0f0', 0.1); }
  function larches(t) {                                              // склоны золотых лиственниц, лесорубы, лесопилка
    blob([[-700, 1300], [-200, 960], [300, 1040], [800, 940], [1300, 1000], [1900, 1300], [1900, RV], [-700, RV]], { wash: '#5a7a3a', washA: 1, w: 2, col: L });
    const r = rng(37700); for (let i = 0; i < 46; i++) { const x = -600 + (i % 23) * 110 + r() * 40, base = 1080 + Math.floor(i / 23) * 160 + r() * 40, h = 170 + r() * 90, sw = Math.sin(t * 1.2 + i) * 4;
      pencil([[x, base], [x + sw, base - h]], { w: 4, col: '#5a3a22', pass2: false }); for (let q = 0; q < 5; q++) { const y = base - h * (0.25 + q * 0.16), w = h * (0.22 - q * 0.04); poly([[x - w + sw, y], [x + sw, y - h * 0.2], [x + w + sw, y]], { wash: q % 2 ? '#e8a838' : '#d88a28', washA: 1, w: 1, col: '#6a4a1a' }); } }
    for (let i = 0; i < 3; i++) { const x = 100 + i * 360; human(x, 1300, 0.55, t, { body: ['#8a3a2a', '#3a5a3a', '#5a4a6a'][i], hat: 'cap', hatCol: '#3a2a1a', legs: '#3a2a1a', armR: 'up', prop: 'axe', propAng: Math.sin(t * 6 + i) * 0.7, seed: 37710 + i, face: 'calm', flip: i % 2 ? -1 : 1 }); }
    human(700, 1300, 0.5, t, { body: '#a84a6a', hat: 'scarf', hatCol: '#f4e8c8', long: 1, legs: '#3a2a1a', armR: 'hold', seed: 37740, face: 'smile' }); human(1060, 1290, 0.5, t, { body: '#5a4a3a', hat: 'cap', hatCol: '#3a2a1a', legs: '#3a2a1a', armR: 'up', seed: 37741, face: 'calm', flip: -1 });
    push(860, 1250, 1); rect(-150, -170, 300, 170, { wash: VEC.woodL, washA: 1, w: 2, col: L }); poly([[-170, -170], [0, -260], [170, -170]], { wash: '#6a4a2a', washA: 1, w: 2, col: L }); rect(-40, -120, 80, 120, { wash: '#2a1a10', washA: 1, w: 1.4, col: L });
    push(190, -60, 1, t * 2); pencil(ellPts(0, 0, 90, 90, 0, 0, 30), { w: 6, col: VEC.woodD, pass2: false, gap: false }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; pencil([[0, 0], [Math.cos(a) * 90, Math.sin(a) * 90]], { w: 4, col: VEC.woodD, pass2: false }); rect(Math.cos(a) * 90 - 12, Math.sin(a) * 90 - 8, 24, 16, { wash: VEC.wood, washA: 1, w: 1, col: L }); } pop();
    for (let q = 0; q < 5; q++) pencil([[-300, -10 - q * 14], [-160, -10 - q * 14]], { w: 12, col: VEC.larch, pass2: false }); pop();
    for (let i = 0; i < 4; i++) { const ph = (t * 0.25 + i / 4) % 1; push(lerp(-500, 300, ph), lerp(1060, 1380, ph), 0.8); pencil([[-70, 0], [70, -20]], { w: 14, col: VEC.larch, pass2: false }); pop(); }
  }
  function river(t) {                                                // Пьяве: вода, плоты с плотогонами, камни, берег
    canal(RV, t, { c1: '#4aa0b8', c2: '#2a6a88', hl: '#c8f0ff' });
    for (let b = 0; b < 3; b++) { const ph = clamp((t - EV.fo_raft + 0.6 + b * 0.5) / 3), x = lerp(1400, -300, (ph + b * 0.3) % 1.2); if (x < -600) continue; push(x, RV + 50 + b * 70 + Math.sin(t * 2 + b) * 4, 0.7 + b * 0.08);
      for (let q = 0; q < 6; q++) { pencil([[-260, -30 + q * 14], [260, -30 + q * 14]], { w: 16, col: q % 2 ? VEC.larch : VEC.woodL, pass2: false }); ell(262, -30 + q * 14, 9, 8, { wash: '#f0c88a', washA: 1, w: 1, col: L }); }
      human(-100, -40, 0.6, t, { body: ['#c8502e', '#3a6a8a', '#6a6a3a'][b], hat: 'brim', hatCol: '#5a4a2a', legs: '#3a2a1a', armR: 'hold', prop: 'oar', propAng: -0.6 + Math.sin(t * 2 + b) * 0.2, seed: 37720 + b, face: 'smile' }); pop(); }
    for (let i = 0; i < 6; i++) blob([[-500 + i * 300, RV + 260], [-460 + i * 300, RV + 220], [-400 + i * 300, RV + 230], [-380 + i * 300, RV + 270]], { wash: '#8a8a82', washA: 1, w: 1.4, col: L });
  }
  function raft(t) {                                                 // плот Тома: торцы брёвен, срез с кольцами, верёвки, шест
    push(560, 1780 + Math.sin(t * 1.8) * 6, 1); for (let q = 0; q < 6; q++) { pencil([[-520, -60 + q * 26], [420, -60 + q * 26]], { w: 26, col: q % 2 ? VEC.larch : VEC.woodL, pass2: false }); ell(424, -60 + q * 26, 15, 14, { wash: '#f0c88a', washA: 1, w: 1.2, col: L }); pencil(ellPts(424, -60 + q * 26, 8, 7, 0, 0, 14), { w: 1, col: '#a8784a', pass2: false, gap: false }); }
    for (const x of [-300, 100]) pencil([[x, -76], [x + 10, 80]], { w: 4, col: '#c8a868', pass2: false });
    push(200, -90, 1); ell(0, -60, 80, 76, { wash: VEC.larch, washA: 1, w: 2, col: L }); for (let i = 1; i < 6; i++) pencil(ellPts(4, -60, 80 - i * 13, 76 - i * 12, 0, 0, 30), { w: 1.4, col: VEC.wood, pass2: false, gap: false });
    if (t > EV.answer - 0.1) { const k = popK(t, EV.answer - 0.1, 0.3); push(0, -200, k, -0.05); rect(-170, -32, 340, 64, { wash: '#1e5a3a', washA: 0.95, w: 3, col: '#8ae0a8' }); txt('ЛИСТВЕННИЦА · КАДОРЕ', 0, 4, 30, { col: '#bff0c8', font: 'Osw' }); pop(); } pop();
    rect(-560, 40, 120, 70, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); pop();
  }
  function front(t) { for (const [x, s] of [[-240, 1.4], [1320, 1.2]]) { push(x, 2100, s); pencil([[0, 0], [0, -1500]], { w: 18, col: '#3a2a18', pass2: false }); for (let q = 0; q < 7; q++) { const y = -500 - q * 140, w = 260 - q * 30; poly([[-w, y], [0, y - 200], [w, y]], { wash: q % 2 ? '#c88a28' : '#b87a20', washA: 1, w: 1.4, col: '#5a3a10' }); } pop(); }
    motes(16, [-200, 600, 1300, 1800], '#e8a838', t, 37730, { sp: 20, vx: -6, sz: 6, a: 0.8, wob: 20 }); }
  function woodmap(t) { if (t < EV.fo_oak - 0.25) return; scr(() => { const k0 = sm(clamp((t - EV.fo_oak + 0.25) / 0.25)); ctx.save(); ctx.globalAlpha = k0; veWoodMap(t, EV.fo_oak - 0.6, { stamp: EV.fo_sib }); ctx.restore(); }); }
  WORLD.forest = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => peaks(t)); lay(6, () => larches(t)); lay(3, () => river(t)); lay(1, () => { raft(t); cat(); }); lay(0.62, () => front(t));
    castShadow(330, 1760, 100, 500, -0.4, 0.25); woodmap(t);
  };
  DIR.forest = {
    outfit: 'colono', light: { side: 1, rim: '#ffe0b0' }, grade: ['#2a3a2a', 0.05],
    act: () => [[S0.forest, 'suspicious'], [EV.fo_whose, 'sideeye'], [EV.answer, 'proud'], [EV.fo_raft, 'grin'], [EV.fo_oak, 'smug'], [EV.fo_sib, 'laugh']],
    pose: (t, u, b) => { const knock = t > EV.fo_whose - 0.1 && t < EV.fo_whose + 0.5;
      return Object.assign(b, { x: 330, y: 1700 + Math.sin(t * 1.8) * 6, s: 1.0, hand: knock ? [260, -150 + Math.sin(t * 30) * 20] : [180, -320], look: t > EV.answer ? [0.6, -0.8] : [0.8, 0.3], point: t > EV.answer && t < EV.fo_raft }); },
    cam: () => [[S0.forest, 560, 1380, 0.14], [EV.fo_whose, 600, 1440, 0.18], [EV.answer, 600, 1000, -0.04, 'x'], [EV.fo_raft, 560, 1260, 0.02], [S1.forest, 560, 1260, 0.04]]
  };
  TRANS_IN.forest = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1, 540, 960, 1, null, lerp(0, -W, e) * (e < 0.5 ? 1 : 0) + (e >= 0.5 ? lerp(W, 0, e) : 0) * 0.3);   // бревно-плот проносится поперёк кадра
    scr(() => { const x = lerp(-1400, 1400, e); for (let q = 0; q < 6; q++) { pencil([[x - 900, 400 + q * 220], [x + 900, 500 + q * 220]], { w: 160, col: q % 2 ? VEC.larch : VEC.woodL, pass2: false }); ell(x + 900, 500 + q * 220, 80, 80, { wash: '#f0c88a', washA: 1, w: 3, col: VEC.ink }); } }); } };
})();
