/* TOMSIDE — надстройка над Томом v4 для новых роликов (замечания владельца к L05, 31.12.2026). Подключать в episode.json → worlds сразу после tom4.js, до ink.js.
   tom4.js не меняется (общий с «ТОМ НА ВКУС»); без этого файла Том рисуется по-прежнему, выпущенные ролики не меняются.
   1. ЖИВОЙ БЛИК: белый блик в глазу меньше, стоит на глазном яблоке (зрачок ходит под ним), сторона — от света сцены, размер — от эмоции, иногда пропадает на 1–2 с.
      Правка в позе: glint: 0 — без блика, 1.4 — крупнее.
   2. ТУЛОВИЩЕ БОКОМ: P.side 0…1 — корпус, плечи, ноги и хвост в профиль (вправо; влево — flip: true), лицо остаётся к зрителю, повёрнуто по ходу. walkPath ставит side сам, пока Том идёт вбок
      (o.front: true — идти лицом). Едет, сидит верхом, гребёт, тянет, толкает — side: 1; транспорт — tomRide(P, {…}).
      P.feet = [[x, y] ближняя, [x, y] дальняя] — куда стоят ступни (локальные координаты Тома, земля y = 0): колени гнутся, ноги не тянутся.
   3. СТРАХОВКА: лапы не дальше TOMX.arm от плеча, ноги не длиннее TOMX.leg, хвост постоянной длины. Каждое срабатывание — в TOMX.log (ворота — tools/tomcheck.cjs). */
const TOMX = { arm: 122, leg: 104, tail: 330, glint: 0.62, log: [], shN: [64, -232], shF: [-64, -232], sideN: [6, -228], sideF: [24, -231], hipN: [-10, -108], hipF: [14, -108] };

/* ---------------------------------------------------------------- 1. живой блик */
{ const EMO = { grave: 0.4, angry: 0.45, smug: 0.7, sideeye: 0.6, suspicious: 0.5, skeptic: 0.6, annoyed: 0.5, cold: 0.8, shock: 0.75, scared: 1.15, sad: 1.2, tender: 1.15, awe: 1.3, excited: 1.2, laugh: 1, proud: 0.9 };
  TOMX.glintAt = (o, t) => {                                                              // сила блика 0…1,3: эмоция × медленное «дыхание» × паузы без блика
    if (o.glint !== undefined) return o.glint; const a = EMO[o.expr] ?? 1, b = EMO[o.expr2 || o.expr] ?? 1, e = lerp(a, b, o.ek ?? 0), n = Math.floor(t / 5.3), r = rng(n * 17 + 5), at = r() * 2.6 + 0.6, len = 1 + r() * 1.1, u = t - n * 5.3, off = r() < 0.55 ? clamp((u - at) / 0.12) * clamp((at + len - u) / 0.12) : 0;
    return e * (1 + 0.13 * Math.sin(t * 1.7) + 0.07 * Math.sin(t * 4.1 + 1)) * (1 - off); };
  const headB = head5; head5 = function (o, E, V, L, t, lx, ly) {
    const g = TOMX.glintAt(o, t), pr = 12.5 + 10.5 * E.pupil, q = Math.max(11, pr * 0.62), sd = L.side < 0 ? -1 : 1, C = ctx, el = C.ellipse, dx = Math.sin(t * 0.9) * 0.9, wet = E.mouth === 'frown' && (E.knit || 0) > 0.55 && E.pupil > 0.7;
    C.ellipse = function (x, y, rx, ry, rot, a, b, cc) {                                   // блики tom4.js узнаются по наклону −0,4 и радиусам 7,2 / 3,6 / 2,1 / 4 / 2
      if (rot === -0.4 && Math.abs(rx / ry - 1.05) < 1e-6) {
        const px = x + (ry === 7.2 ? 0.6 : ry === 3.6 ? -0.7 : ry === 2.1 ? 0.75 : ry === 4 ? -0.7 : 0) * q, cx = px - lx * 5.6, cy = y - ly * 4.8; let k = TOMX.glint * g, X = x, Y = cy;
        if (ry === 7.2) { X = cx + sd * q * 0.56 + dx; Y = cy + (wet ? Math.sin(t * 9) * 0.7 : 0); } else if (ry === 3.6) { X = cx - sd * q * 0.62; k *= wet ? 1.3 : 0.7; } else if (ry === 2.1) k *= wet ? 1.4 : 0; else k *= 1.05;
        if (k < 0.05) return; return el.call(C, X, Y, rx * k, ry * k * 1.12, sd * 0.35, a, b, cc); }
      return el.call(C, x, y, rx, ry, rot, a, b, cc); };
    try { headB(o, E, V, L, t, lx, ly); } finally { delete C.ellipse; } }; }

/* ---------------------------------------------------------------- 3. страховка конечностей */
TOMX.limb = (P, key, sh, max, t) => { const h = P[key]; if (!h) return; const dx = h[0] - sh[0], dy = h[1] - sh[1], d = Math.hypot(dx, dy); if (d <= max) return; if (d > max * 1.04) TOMX.log.push([t, key, Math.round(d)]); P[key] = [sh[0] + dx / d * max, sh[1] + dy / d * max]; };
{ const tail0 = TOM4.tail; TOM4.tail = (C, t, L) => { let s = 0; for (let i = 1; i < C.length; i++) s += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); const k = TOMX.tail / s, [x, y] = C[0]; return tail0(Math.abs(k - 1) < 0.01 ? C : C.map(p => [x + (p[0] - x) * k, y + (p[1] - y) * k]), t, L); }; }

/* ---------------------------------------------------------------- 2. туловище боком */
/* нога: бедро → колено (вперёд) → ступня; стопа не уходит дальше TOMX.leg */
TOMX.legSide = (hip, foot, OF, k, L, bob, tilt = 0, t = 0) => {
  let dx = foot[0] - hip[0], dy = foot[1] - hip[1], d = Math.hypot(dx, dy) || 1; if (d > TOMX.leg * 1.12) TOMX.log.push([t, 'feet', Math.round(d)]); if (d > TOMX.leg) { dx *= TOMX.leg / d; dy *= TOMX.leg / d; d = TOMX.leg; } const f = [hip[0] + dx, hip[1] + dy], h = Math.sqrt(Math.max(0, (TOMX.leg / 2) ** 2 - (d / 2) ** 2)), kn = [(hip[0] + f[0]) / 2 + dy / d * h, (hip[1] + f[1]) / 2 - dx / d * h];
  const T = tubeP(spline([hip, [lerp((hip[0] + f[0]) / 2, kn[0], 0.82), lerp((hip[1] + f[1]) / 2, kn[1], 0.82)], f], false, 10), 52, 40), base = OF.pants || (k ? TM.furM : TM.fur);
  const p = shape(T, { wash: k && OF.pants ? shadeC(base) : base, washA: 0.99, w: 3.6, col: TM.line, key: 910 + k }); shadeG(p.path, -L.side * 40, -60, L.side * 20, -60, '#120818', 0.4);
  push(f[0] + 4, f[1], 1, tilt); if (OF.boots) boot5(0, 0, 0, bob, OF, k); else TOM4.foot(0, 0, k, L); pop(); };
const tomFront = tom;
tom = function (o = {}) {
  const t = o.t || 0, k = clamp(o.side || 0), mx = (a, b) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], SN = mx(TOMX.shN, TOMX.sideN), SF = mx(TOMX.shF, TOMX.sideF);
  TOMX.limb(o, 'hand', SN, TOMX.arm, t); TOMX.limb(o, 'handF', SF, TOMX.arm, t); if (k < 0.02) return tomFront(o);
  const E = o.E || mixE(o.expr || 'neutral', o.expr2 || o.expr || 'neutral', o.ek ?? 0), V = o.vis || vzAt(t), OF = OUTFIT[o.outfit] || OUTFIT.puffer, L0 = o.light || { side: 1, rim: '#ffe3a8' }, L = o.flip ? { side: -L0.side, rim: L0.rim } : L0, acc = o.vis ? 0 : accAt(t);
  const wk = o.walk, sw = wk !== undefined ? Math.sin(wk) : 0, step = Math.abs(sw), ride = !!o.feet, bob = (ride ? 0 : -step * 9) + Math.sin(t * 2.4), [lx0, ly] = o.look || [0.15, 0], lx = lerp(E.side ? lx0 + 0.8 : lx0, Math.max(o.face === 'camera' ? 0.2 : 0.75, lx0), k), lean = k * (o.lean ?? (wk !== undefined ? 0.05 : 0));
  push(o.x || 0, o.y || 0, o.s || 1, o.rot || 0, o.flip ? -1 : 1); if (o.turn !== undefined) ctx.scale(Math.max(0.12, Math.abs(o.turn)), 1); if (o.squash) ctx.scale(1 + o.squash * 0.16, 1 - o.squash * 0.16);
  if (!o.noShadow) { ctx.save(); const g = ctx.createRadialGradient(0, 2, 4, 0, 2, 130); g.addColorStop(0, 'rgba(20,12,10,0.5)'); g.addColorStop(1, 'rgba(20,12,10,0)'); ctx.fillStyle = g; ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 10, 140, 0, 6.3); ctx.fill(); ctx.restore(); }
  const legs = [[[-8, -10], [18, -10]], [[-28, -10], [32, -10]]][0].map((f, i) => { const s = i ? -sw : sw, w = wk !== undefined ? Math.cos(wk) * (i ? -1 : 1) : 0; return [f[0] + s * 42 * k, f[1] - Math.max(0, w) * 12]; }), F = o.feet || (k > 0.5 ? legs : [mx([32, -10], legs[0]), mx([-24, -10], legs[1])]), HN = mx([28, -108], TOMX.hipN), HF = mx([-28, -108], TOMX.hipF);
  // корпус наклоняется от бёдер: хвост, руки, туловище и голова — вместе, ноги остаются на месте
  const up = f => { ctx.save(); ctx.translate(0, -100); ctx.rotate(lean); ctx.translate(0, 100); f(); ctx.restore(); };
  up(() => { const tw = Math.sin(t * 1.6 + 0.5) * 22, tw2 = Math.sin(t * 1.6 + 1.7) * 16, B = [[-44, -120], [-108, -122], [-158, -172], [-172 + tw * 0.5, -248], [-148 + tw, -314], [-112 + tw + tw2, -334]]; TOM4.tail(spline(B.map(([x, y]) => [x + 4 * k, y + bob + (o.tailUp ? -14 : 0)]), false, 8), t, L);
    arm5(SF.map((v, i) => v + (i ? bob : 0)), o.handF || mx([-82, -140 + bob], [40 - sw * 52, -146 + bob]), OF, 'far', t); });
  if (!OF.long) TOMX.legSide(HF, F[1], OF, 1, L, bob, o.footTilt || 0, t);
  else TOMX.legSide([HF[0], -60], F[1], OF, 1, L, bob, 0, t); TOMX.legSide(OF.long ? [HN[0], -60] : HN, F[0], OF, 0, L, bob, o.footTilt || 0, t);
  up(() => {
    // туловище: фронтальный рисунок костюма «повёрнут» — застёжка уходит к переднему краю, спина шире, грудь уже
    const c = lerp(0, 40, k), sl = (c + lerp(92, 56, k)) / 92, sr = (lerp(92, 66, k) - c) / 92, torso = () => { const BD = fluff([[-60, -240 + bob], [60, -240 + bob], [84, -190 + bob], [92, -130 + bob], [76, -96 + bob], [0, -84 + bob], [-76, -96 + bob], [-92, -130 + bob], [-84, -190 + bob]], 4, 30), bp = shape(BD.concat([BD[0]]), { wash: OF.top, washA: 0.98, w: 3.6, col: TM.line, key: 31 });
      shadeG(bp.path, -L.side * 100, -160, L.side * 60, -160, OF.topD, 0.7); costume5(OF, bob, t, bp, L, o); TOM4.body(bp, bob, L, OF); rimL(OF.long ? BD.filter(p => p[1] < -112 + bob) : BD, L.side, L.rim, 0.75, 3);
      if (!o.watchInHand && !o.noChain && (typeof TOM_WATCH === 'undefined' || TOM_WATCH)) { line([[-30, -176 + bob], [-10, -150 + bob], [14, -158 + bob]], { w: 2.4, col: TM.brass, pass2: false }); ell(16, -156 + bob, 10, 10, { wash: TM.brass, washA: 1, w: 2, col: TM.brassD }); } };
    for (const [s, a, b] of [[sl, -400, 0.6], [sr, -0.6, 400]]) { ctx.save(); ctx.translate(c, 0); ctx.scale(s, 1); ctx.beginPath(); ctx.rect(a, -700, b - a, 900); ctx.clip(); torso(); ctx.restore(); }
    const hx = 12 * k + (o.chatter ? Math.sin(t * 50) * 2.4 : 0), hy = -372 + bob + (E.chin ? -8 : 0) + (o.nod ? Math.sin(t * 8) * 4 : 0);
    { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 100); g.addColorStop(0, 'rgba(30,14,10,0.45)'); g.addColorStop(1, 'rgba(30,14,10,0)'); ctx.save(); ctx.translate(6 * k, -254 + bob); ctx.scale(lerp(1, 0.72, k), 0.45); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 100, 0, 6.3); ctx.fill(); ctx.restore(); }
    push(hx, hy, 1, (o.tilt || 0) - lean * 0.7 + Math.sin(t * 0.7) * 0.02 + (E.tilt || 0) + acc * 0.02); if (acc) ctx.translate(0, acc * 3); head5(o, acc ? Object.assign({}, E, { bL: E.bL + acc * 0.3, bR: E.bR + acc * 0.3 }) : E, V, L, t, lx, ly); pop();
    const hn = o.hand || mx([82, -138 + bob], [16 + sw * 52, -144 + bob]), PB = o.prop && PROPS[o.prop], back = PB && PB.back; if (back) prop5(o.prop, hn, t, o.propAng || 0); arm5([SN[0], SN[1] + bob], hn, OF, 'near', t);
    if (o.watchInHand) { line([[30, -176 + bob], [hn[0] - 10, hn[1] + 8], [hn[0] + 4, hn[1] - 20]], { w: 2.4, col: TM.brass, pass2: false }); watch5(hn[0] + 6, hn[1] - 34, 28, t, o.spin || 0, o.glow || 0); }
    if (PB && !back) prop5(o.prop, hn, t, o.propAng || 0); paw5(hn[0], hn[1], OF, false, o.point); });
  pop();
};

/* Том верхом (велосипед, мотоцикл, лошадь, лодка): точки — в координатах кадра. seat — седло; bar — руль/поводья/вёсла; pedal — ось педалей, r — длина шатуна, a — угол (без pedal — feet: [[x, y], [x, y]]) */
function tomRide(P, R) {
  const s = P.s || 1, f = P.flip ? -1 : 1; P.side = 1; P.noShadow = true; P.lean = R.lean ?? 0.16; P.x = R.seat[0]; P.y = R.seat[1] + 104 * s; const loc = ([x, y]) => [(x - P.x) / s * f, (y - P.y) / s], c = Math.cos(-P.lean), n = Math.sin(-P.lean), un = ([x, y]) => [x * c - (y + 100) * n, x * n + (y + 100) * c - 100];
  if (R.bar) { const b = un(loc(R.bar)); P.hand = b; P.handF = [b[0] + 8, b[1] - 8]; }
  P.feet = R.pedal ? [0, Math.PI].map(q => { const [x, y] = loc(R.pedal), a = (R.a || 0) + q; return [x + Math.cos(a) * (R.r || 26) / s, y + Math.sin(a) * (R.r || 26) / s - 10]; }) : R.feet.map(loc); return P;
}
/* шаг вбок — корпус сам поворачивается по ходу, на остановке возвращается к зрителю */
{ const walk0 = walkPath; walkPath = function (P, t, K, o = {}) { walk0(P, t, K, o); if (o.front || o.noFlip || !P.moving) return P; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const dx = Math.abs(K[i + 1][1] - K[i][1]), dy = Math.abs(K[i + 1][2] - K[i][2]); if (dx > dy * 0.8) { P.side = sm(clamp(P.moving * 1.4)); if (P.side > 0.5) P.rot = (P.rot || 0) * 0.4; } return P; }; }
