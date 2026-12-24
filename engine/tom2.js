/* ТОМ v2 (владелец, 24.12.2026: «попробуй обновить дизайн самого кота, получше прорисовать»). Подключается в episode.json → worlds ПЕРЕД мирами:
   выпуски без этого файла рисуют прежнего Тома (engine/tom.js). Опорные точки те же — все костюмы, шапки, реквизит и позы подходят без правок:
   голова (0, −372), глаза (±42, −10), плечо (±64, −232), лапа `hand`/`handF`, ноги (0, 0).
   Что нового: лепка объёма (рефлекс, собственная тень, контровой), линия переменной толщины, шерсть по направлению роста (не «кипит» снегом),
   полосы табби клином, миндалевидные глаза с веком-дугой и ресничной линией, нос-сердечко, подушечки с точками усов, складки ткани, манжеты, пальцы лап, пушистый хвост с кольцами. */
Object.assign(TM, { fur: '#957a5c', furM: '#7a6048', furD: '#38271b', furL: '#d6bd96', cream: '#f7eedb', creamD: '#cdbb9c', iris: '#d3a530', irisL: '#f7dd72', irisG: '#8f9a3a', irisD: '#4a3a12', nose: '#c07d70', noseD: '#5e2f2a', line: '#1c120b' });

function inkV(P, w, o = {}) {                                        // контур переменной толщины: толще со стороны тени; P — замкнутая ломаная
  const n = P.length, L = o.side ?? 1, cx = P.reduce((s, p) => s + p[0], 0) / n, r = rng(hsh(FRAME >> 1, (o.key || 1) * 17)), A = [], B = [], xs = bbOf(P), hw = (xs[2] - xs[0]) / 2 || 1, hh = (xs[3] - xs[1]) / 2 || 1, cy = (xs[1] + xs[3]) / 2;
  for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, sh = 0.5 + 0.5 * clamp((-(P[i][0] - cx) / hw * L * 0.7 + (P[i][1] - cy) / hh * 0.7 + 1) / 2, 0, 1), ww = w * (0.45 + 0.75 * sh) * (0.88 + 0.24 * r()) / 2;
    A.push([P[i][0] - dy / l * ww, P[i][1] + dx / l * ww]); B.push([P[i][0] + dy / l * ww, P[i][1] - dx / l * ww]); }
  ctx.save(); ctx.globalAlpha = o.a ?? 0.95; ctx.fillStyle = o.col || TM.line; ctx.beginPath(); A.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); B.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill('evenodd'); ctx.restore();
}
function brushV(cp, w, col, a = 1, o = {}) {                         // мазок клином: тонкие концы, толстая середина
  const C = cp.length > 2 ? spline(cp, false, 7) : cp, n = C.length, A = [], B = [], pk = o.peak ?? 0.4;
  for (let i = 0; i < n; i++) { const u = i / (n - 1), p0 = C[Math.max(0, i - 1)], p1 = C[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, ww = w / 2 * Math.pow(u < pk ? u / pk : (1 - u) / (1 - pk), o.pow ?? 0.6);
    A.push([C[i][0] - dy / l * ww, C[i][1] + dx / l * ww]); B.push([C[i][0] + dy / l * ww, C[i][1] - dx / l * ww]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); A.concat(B.reverse()).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function furV(path, bb, n, dir, len, col, a, w, seed) {              // шерсть: постоянные места, дрожит только кончик; dir(x, y) → угол
  const r = rng(seed), j = rng(hsh(FRAME >> 1, seed)); ctx.save(); ctx.clip(path); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.globalAlpha *= a; ctx.lineWidth = w / S; ctx.beginPath();
  for (let i = 0; i < n; i++) { const x = lerp(bb[0], bb[2], r()), y = lerp(bb[1], bb[3], r()), aa = dir(x, y) + (r() - 0.5) * 0.35 + (j() - 0.5) * 0.06, l = len * (0.55 + r() * 0.8), c = Math.cos(aa), s = Math.sin(aa); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + c * l * 0.5 - s * l * 0.09, y + s * l * 0.5 + c * l * 0.09, x + c * l, y + s * l); }
  ctx.stroke(); ctx.restore();
}
function rGrad(path, x, y, r0, r1, c0, c1, a = 1, op) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.save(); ctx.clip(path); if (op) ctx.globalCompositeOperation = op; ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x - 900, y - 900, 1800, 1800); ctx.restore(); }

/* ---------------------------------------------------------------- голова */
const HD2 = (() => {                                                 // контур головы в покое: круглый череп, широкие щёки-баки, пучки шерсти вниз-наружу
  const T = [[0.02, 9, 0.10], [0.2, 15, 0.12], [0.4, 19, 0.13], [0.6, 16, 0.12], [0.8, 11, 0.11], [1.0, 7, 0.1], [1.22, 5, 0.1]], P = [];
  for (let i = 0; i < 150; i++) { const a = i / 150 * 6.2832, c = Math.cos(a), s = Math.sin(a), rx = 121 + Math.max(0, s) * 15 * Math.abs(c), ry = s < 0 ? 97 : 99; let add = 0;
    if (s > -0.12) { const q = Math.asin(clamp(s, -1, 1)), aa = q; for (const [ta, tl, tw] of T) { const d = aa - ta, k = d < 0 ? clamp(1 + d / (tw * 1.25)) : clamp(1 - d / (tw * 0.75)); add = Math.max(add, tl * Math.pow(k, 1.25)); } }
    else add = 1.6 * Math.abs(Math.sin(a * 17));
    P.push([c * (rx + add), s * (ry + add * 0.55) + 6 + (add > 5 ? add * 0.35 : 0)]); }
  return P; })();
const EARLESS = ['bubble', 'furhood', 'diver', 'ushanka', 'aviator'];
function ear2(s, fx, E, L, t) {                                      // сложенное вперёд ухо (вислоухий): низкий гребень по краю черепа, клапан с острым кончиком лежит на лбу
  const up = (E.ears || 0) * 6, q = Math.sin(t * 5.3 + s) * 0.5, X = v => s * v - fx * 0.12, Y = v => v + 2 + q;
  const back = spline([[X(38), Y(-84)], [X(52), Y(-107 - up)], [X(74), Y(-118 - up * 1.4)], [X(98), Y(-103 - up)], [X(116), Y(-68)], [X(84), Y(-52)]], true, 7), bp = pathOf(back);
  wash(bp, TM.furM, 1); shadeG(bp, 0, Y(-60), 0, Y(-104), TM.furD, 0.75); inkV(back, 3.4, { side: L.side, key: 60 + s });
  const flap = spline([[X(43), Y(-92 - up * 0.6)], [X(58), Y(-108 - up)], [X(77), Y(-114 - up * 1.3)], [X(97), Y(-100 - up)], [X(108), Y(-80 - up * 0.3)], [X(96), Y(-66)], [X(80), Y(-55 - up * 0.8)], [X(64), Y(-70 - up * 0.4)]], true, 7), fp = pathOf(flap);
  ctx.save(); ctx.translate(-s * 1, 6); wash(fp, '#1c1008', 0.42); ctx.restore();
  wash(fp, TM.fur, 1); rGrad(fp, X(76), Y(-104 - up), 2, 42, 'rgba(244,220,182,0.85)', 'rgba(244,220,182,0)'); shadeG(fp, 0, Y(-54), 0, Y(-80), TM.furD, 0.6); furV(fp, bbOf(flap), 46, () => 1.57 + s * 0.12, 11, TM.furD, 0.42, 1.5, 611 + s); furV(fp, bbOf(flap), 24, () => 1.57 + s * 0.12, 9, '#f2dfc0', 0.55, 1.4, 621 + s); inkV(flap, 3, { side: L.side, key: 63 + s });
  for (let k = 0; k < 4; k++) brushV([[X(47 + k * 5), Y(-80 + k * 3)], [X(42 + k * 5), Y(-88 + k * 2)], [X(38 + k * 6), Y(-100 - k * 1)]], 3.2, k % 2 ? TM.furL : TM.cream, 0.85);
}
function eye2(s, fx, fy, E, V, o, t, lx, ly, blink) {
  const ex = s * 42 + fx, ey = -10 + fy, R = 30, br = s < 0 ? E.bL : E.bR, ang = (E.knit || 0) * (br < 0 ? 1 : -1);      // ang > 0 — сердится (внутренний край ниже), < 0 — волнуется
  const lid = blink || (E.winkR && s > 0) || E.closed ? 1 : clamp(E.lid + (s > 0 ? (E.squintR || 0) : 0) + (o.squint || 0), -0.2, 1), low = E.low || 0, wide = Math.max(0, -lid);
  const Pt = (q, k) => { const x = q * R * 1.06, e = Math.sqrt(Math.max(0, 1 - q * q)); return [ex + x, ey + k * e * R * (1 + wide * 0.35) - q * s * 3.2 + (Math.abs(q) > 0.9 ? (Math.abs(q) - 0.9) * 12 * (q * s < 0 ? 1 : -1) : 0)]; };
  const Q = []; for (let i = 0; i <= 22; i++) Q.push(-Math.cos(i / 22 * Math.PI)); const top = Q.map(q => Pt(q, -1)), bot = Q.map(q => Pt(q, 0.94)), eye = top.concat(bot.slice(1, -1).reverse()), ep = pathOf(eye);
  const slope = q => -q * s * ang * 7, up_ = Q.map((q, i) => { const c = Pt(q, 0.3), k = Math.max(0, lid); return [top[i][0], lerp(top[i][1], c[1] + 2, k) + (k < 0.98 && k > 0.02 ? slope(q) : 0)]; }), lo_ = Q.map((q, i) => { const c = Pt(q, 0.15), k = low * 0.95; return [bot[i][0], lerp(bot[i][1], c[1], k)]; });
  // светлая «очковая» шерсть вокруг глаза и тёмная кромка
  const og = ctx.createRadialGradient(ex, ey + 6, R * 0.7, ex, ey + 6, R + 20); og.addColorStop(0, 'rgba(240,220,184,0.75)'); og.addColorStop(1, 'rgba(240,220,184,0)'); ctx.fillStyle = og; ctx.fillRect(ex - 60, ey - 60, 120, 120);
  if (lid < 0.98) { const P = ellPts(ex, ey + 1, R + 4.5, R + 3.5 + wide * 8, 0, 0, 30).map(([x, y]) => [x, Math.max(y, lerp(ey - R - 6, ey + R * 0.6, Math.max(0, lid)))]); wash(pathOf(P), '#2a1a10', 0.85); }
  if (lid < 0.98) {
    ctx.save(); ctx.clip(ep); ctx.fillStyle = '#f3e7c4'; ctx.fillRect(ex - 50, ey - 60, 100, 120);
    const px = ex + lx * 8.5, py = ey + ly * 7, ir = R * 1.04, g = ctx.createRadialGradient(px, py + ir * 0.35, 3, px, py, ir); g.addColorStop(0, TM.irisL); g.addColorStop(0.42, TM.iris); g.addColorStop(0.78, TM.irisG); g.addColorStop(0.93, '#4d5520'); g.addColorStop(1, TM.irisD);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, ir, 0, 6.2832); ctx.fill();
    ctx.lineCap = 'round'; for (const [n, r0, r1, c, w] of [[30, 11, 27, 'rgba(96,66,10,0.5)', 1.1], [22, 13, 22, 'rgba(255,240,170,0.6)', 1]]) { ctx.strokeStyle = c; ctx.lineWidth = w / S; ctx.beginPath(); for (let q = 0; q < n; q++) { const a = q / n * 6.2832 + (n === 22 ? 0.1 : 0), d = (q * 7 % 5) * 0.8; ctx.moveTo(px + Math.cos(a) * (r0 + d), py + Math.sin(a) * (r0 + d)); ctx.lineTo(px + Math.cos(a) * (r1 - d), py + Math.sin(a) * (r1 - d)); } ctx.stroke(); }
    const pr = 5.5 + 14 * E.pupil, ph = Math.max(pr * 1.04, 11 + 8 * E.pupil), pg = ctx.createRadialGradient(px, py, pr * 0.6, px, py, ph + 3); pg.addColorStop(0, '#080403'); pg.addColorStop(0.85, '#0d0705'); pg.addColorStop(1, 'rgba(20,10,5,0)');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(px, py, pr + 3, ph + 3, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = '#080403'; ctx.beginPath(); ctx.ellipse(px, py, pr, ph, 0, 0, 6.2832); ctx.fill();
    const rb = ctx.createLinearGradient(0, ey + R * 0.2, 0, ey + R); rb.addColorStop(0, 'rgba(255,240,170,0)'); rb.addColorStop(1, 'rgba(255,240,170,0.55)'); ctx.fillStyle = rb; ctx.beginPath(); ctx.arc(px, py, ir * 0.94, 0.35, 2.8); ctx.arc(px, py - 5, ir * 0.86, 2.7, 0.45, true); ctx.fill();   // нижний рефлекс
    ctx.save(); ctx.beginPath(); up_.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineTo(ex + 60, ey - 70); ctx.lineTo(ex - 60, ey - 70); ctx.closePath(); ctx.shadowColor = 'rgba(30,14,4,0.75)'; ctx.shadowBlur = 0; ctx.translate(0, 7); ctx.fillStyle = 'rgba(40,20,6,0.42)'; ctx.fill(); ctx.restore();       // тень века на глазу
    ctx.fillStyle = 'rgba(255,255,252,0.97)'; ctx.beginPath(); ctx.ellipse(px - R * 0.3, py - R * 0.36, 7.4, 5.4, -0.5, 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(255,255,250,0.7)'; ctx.beginPath(); ctx.arc(px + R * 0.34, py + R * 0.34, 3, 0, 6.2832); ctx.fill();
    if (E.sparkle) { for (const [dx, dy, q] of [[0.12, -0.56, 3], [-0.46, 0.16, 2.4]]) { ctx.beginPath(); ctx.arc(px + R * dx, py + R * dy, q, 0, 6.2832); ctx.fill(); } }
    ctx.restore();
  }
  ctx.save(); ctx.clip(pathOf(ellPts(ex, ey, R + 1.5, R + 1 + wide * 8)));                                                // веки — дугой, с шерстью
  if (lid > 0.02) { const P = up_.concat([[ex + 60, ey - 70], [ex - 60, ey - 70]]), lp = pathOf(P); wash(lp, '#b0946c', 1); shadeG(lp, 0, ey - R - 8, 0, ey - R * 0.1, '#b89c74', 0.9); shadeG(lp, 0, ey + R * lid * 2 - R + 4, 0, ey + R * lid * 2 - R - 18, '#5a4230', 0.5); furV(lp, [ex - R, ey - R - 8, ex + R, ey + R * (2 * lid - 1)], 26, () => -1.57 + s * 0.35, 8, TM.furL, 0.55, 1.4, 640 + s); }
  if (low > 0 || lid >= 0.98) { const P = (lid >= 0.98 ? up_ : lo_).concat([[ex + 60, ey + 70], [ex - 60, ey + 70]]), lp = pathOf(P); wash(lp, '#cdb48c', 1); shadeG(lp, 0, ey + R * 0.2, 0, ey + R, '#8a6c4c', 0.5); }
  ctx.restore();
  const lash = up_.slice(); lash.unshift([up_[0][0] - 2 * (s > 0 ? 1.6 : 1), up_[0][1] + (s > 0 ? 5 : 0)]); lash.push([up_[22][0] + (s > 0 ? 5 : 3), up_[22][1] + (s < 0 ? 5 : -3)]);                                   // ресничная линия клином, внешний уголок с хвостиком
  if (lid >= 0.98) { const cl = E.closed ? Q.map(q => { const c = Pt(q, -0.34); return [c[0], c[1] + 6]; }) : up_; brushV(cl, 7.5, TM.line, 1, { peak: 0.5, pow: 0.45 }); }
  else { brushV(lash, 8.6, TM.line, 1, { peak: s > 0 ? 0.62 : 0.38, pow: 0.42 }); brushV(lo_, 3, TM.line, 0.75, { peak: 0.5, pow: 0.4 }); if (lid > 0.15) brushV(up_.map(([x, y]) => [x, y - 7 - 3 * (1 - lid)]), 2.6, TM.furD, 0.6, { peak: 0.5 }); }
  brushV([[ex - s * 30, ey + 9], [ex - s * 35, ey + 18], [ex - s * 33, ey + 27]], 5, TM.furD, 0.55);                       // слёзная дорожка у носа
  // бровь: клин шерсти
  const by = ey - R - 15 - br * 13; brushV([[ex - s * 25 + s * Math.abs(ang) * 3, by + 8 + ang * 9], [ex - s * 6, by - 3 + ang * 3], [ex + s * 13, by - 4 - ang * 1], [ex + s * 27, by + 6 - ang * 3]], 9.5, TM.furD, 0.96, { peak: 0.35 });
}
function mouth6(x, y, V, E, t) {
  const op = Math.max(V.open, E.mouth === 'o' ? 0.45 : 0, E.mouth === 'grin' && V.open < 0.1 ? 0.25 : 0), wd = 23 * V.wid * (1 - V.round * 0.35) * (E.mouth === 'grin' ? 1.25 : 1), smk = E.mouth === 'smirk' ? 1 : E.mouth === 'smile' ? 0.6 : 0, fr = E.mouth === 'frown' ? 1 : 0;
  brushV([[x, y - 5], [x + 0.4, y - 1], [x, y + 4]], 3.6, TM.line, 0.95, { pow: 0.3 });
  if (op < 0.06) { const w = V.press ? 5 : 4.4;
    brushV([[x, y + 3], [x - wd * 0.45, y + 10], [x - wd - 8, y + 6 - (E.mouth === 'smile' ? 5 : 0) + fr * 7]], w, TM.line, 1, { peak: 0.35 }); brushV([[x, y + 3], [x + wd * 0.45, y + 10], [x + wd + 8, y + 6 - smk * 10 + fr * 7]], w, TM.line, 1, { peak: 0.35 });
    if (smk) brushV([[x + wd + 5, y + 1 - smk * 9], [x + wd + 12, y - 3 - smk * 8], [x + wd + 13, y + 4 - smk * 8]], 2.6, TM.furD, 0.6);
    brushV([[x - 9, y + 17], [x, y + 19], [x + 9, y + 17]], 2.4, TM.furD, 0.35); return; }
  const top = y + 4, bot = y + 7 + op * 43, rw = wd + 7, sp = spline([[x - rw, top + 2 + fr * 6], [x - rw * 0.5, top + 7], [x, top + 1], [x + rw * 0.5, top + 7], [x + rw, top + 2 - smk * 8 + fr * 6], [x + rw * (0.82 - V.round * 0.2), (top + bot) / 2 + 5], [x + rw * 0.42, bot], [x - rw * 0.42, bot], [x - rw * (0.82 - V.round * 0.2), (top + bot) / 2 + 5]], true, 7), mp = pathOf(sp);
  wash(mp, '#3a120e', 1); shadeG(mp, 0, top - 2, 0, lerp(top, bot, 0.7), '#120302', 0.9);
  ctx.save(); ctx.clip(mp);
  if (V.tongue || E.mouth === 'grin' || op > 0.4) { const ty = V.tongue === 2 ? top + 13 : bot - 1, tg = ctx.createRadialGradient(x - 5, ty - 4, 2, x, ty, rw * 0.8); tg.addColorStop(0, '#ee9a9c'); tg.addColorStop(1, '#a84c55'); ctx.fillStyle = tg; ctx.beginPath(); ctx.ellipse(x, ty, rw * 0.62, 8 + op * 6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = 'rgba(110,30,40,0.6)'; ctx.lineWidth = 1.6 / S; ctx.beginPath(); ctx.moveTo(x, ty - 6 - op * 4); ctx.lineTo(x, ty + 10); ctx.stroke(); }
  if (V.teeth || V.lip || E.mouth === 'grin') { ctx.fillStyle = '#f7efdc'; ctx.beginPath(); for (let q = -3; q < 3; q++) ctx.rect(x + q * 5.2 + 0.5, top, 4.4, 6 + (V.lip ? 3 : 0)); ctx.fill(); }
  ctx.fillStyle = '#fbf6e8'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * rw * 0.68, top + 1); ctx.quadraticCurveTo(x + s * rw * 0.62, top + 9 + op * 3, x + s * rw * 0.53, top + 14 + op * 4); ctx.quadraticCurveTo(x + s * rw * 0.44, top + 8, x + s * rw * 0.42, top + 2); ctx.closePath(); ctx.fill(); }
  ctx.restore(); inkV(sp, 3.8, { side: 0.2, key: 58 });
}
head5 = function (o, E, V, L, t, lx, ly) {
  const fx = lx * 14, fy = ly * 6, OF = OUTFIT[o.outfit] || OUTFIT.puffer, sd = L.side;
  const HD = HD2.map(([x, y]) => [x + (y < 0 ? fx * 0.15 : fx * 0.3), y]), hp = pathOf(HD), bb = bbOf(HD), dir = (x, y) => Math.atan2(y - 14, (x - fx) * 1.15);
  if (OF.hat === 'furhood' && !o.noHat) hoodBack(t); if (HATBACK[OF.hat] && !o.noHat) HATBACK[OF.hat](t, o);
  wash(hp, TM.fur, 1);
  // лепка: свет на лбу и щеке со стороны лампы, собственная тень с другой, рефлекс у подбородка, тёплая маска в середине
  rGrad(hp, fx + sd * 40, -46, 6, 150, 'rgba(226,190,140,0.8)', 'rgba(226,190,140,0)'); rGrad(hp, sd * 50, -30, 96, 215, 'rgba(48,28,16,0)', 'rgba(48,28,16,0.85)');
  rGrad(hp, fx, 42, 10, 104, 'rgba(247,232,205,0.95)', 'rgba(247,232,205,0)'); for (const s of [-1, 1]) rGrad(hp, fx * 0.6 + s * 84, 40, 4, 46, 'rgba(236,212,172,0.55)', 'rgba(236,212,172,0)');
  furV(hp, bb, 300, dir, 15, TM.furD, 0.32, 1.7, 645); furV(hp, bb, 260, dir, 13, TM.furL, 0.5, 1.6, 646); furV(hp, bb, 70, dir, 17, '#fff3da', 0.45, 1.5, 647);
  // табби: «М» на лбу клиньями, тройная стрелка к макушке, двойной росчерк на щеке
  const M = (P, w, a = 0.92) => brushV(P.map(([x, y]) => [x + fx * (y < -60 ? 0.85 : 1), y]), w, TM.furD, a);
  ctx.save(); ctx.clip(hp); M([[0, -36], [1, -62], [0, -100]], 11); for (const s of [-1, 1]) { M([[s * 12, -40], [s * 15, -66], [s * 21, -99]], 10); M([[s * 13, -42], [s * 24, -56], [s * 36, -52]], 7, 0.8); M([[s * 36, -56], [s * 41, -72], [s * 52, -90]], 9); M([[s * 63, -48], [s * 72, -60], [s * 84, -70]], 7, 0.7);
    M([[s * 74, -6], [s * 98, -5], [s * 134, 10]], 9); M([[s * 66, 17], [s * 96, 27], [s * 134, 46]], 9.5); M([[s * 70, 40], [s * 92, 54], [s * 116, 74]], 7, 0.75); } ctx.restore();
  inkV(HD, 4, { side: sd, key: 47 });
  for (const s of [-1, 1]) for (const [a, b, c] of [[92, 58, 0.9], [78, 74, 0.7], [104, 38, 0.6]]) brushV([[s * a + fx * 0.3, b - 14], [s * (a + 10) + fx * 0.3, b - 3], [s * (a + 13) + fx * 0.3, b + 12]], 4.4, s === sd ? TM.furL : TM.furD, c * 0.8);   // пряди баков
  { const RP = HD.filter(([x, y]) => (x - fx * 0.2) * sd > 40 && y < 86).sort((a, b) => a[1] - b[1]).map(([x, y]) => [x - sd * 4.5, y]); if (RP.length > 4) brushV(RP.filter((_, i) => i % 3 === 0), 5, L.rim, 0.7, { pow: 0.5 }); }
  if (!EARLESS.includes(OF.hat) || o.noHat) for (const s of [-1, 1]) ear2(s, fx, E, L, t);
  // подбородок и подушечки
  const jaw = V.open * 30, nx = fx * 1.1, ny = 20 + fy;
  { const g = ctx.createRadialGradient(fx, 52 + jaw, 2, fx, 52 + jaw, 30); g.addColorStop(0, 'rgba(250,242,224,1)'); g.addColorStop(0.55, 'rgba(247,236,214,0.85)'); g.addColorStop(1, 'rgba(247,236,214,0)'); ctx.save(); ctx.fillStyle = g; ctx.translate(fx, 0); ctx.scale(1.15, 1); ctx.translate(-fx, 0); ctx.fillRect(fx - 40, 24, 80, 60 + jaw); ctx.restore(); brushV([[-17 + fx, 57 + jaw], [fx, 67 + jaw], [17 + fx, 57 + jaw]], 3.2, TM.line, 0.6, { peak: 0.5 }); }
  for (const s of [-1, 1]) { const P = ellPts(fx + s * 21, 27 + fy * 0.6, 28, 17.5, s * 0.2, 0, 26), pp = pathOf(P); ctx.save(); const cl = new Path2D(); cl.rect(-300, -300, 600, 300 + ny + 17 + (V.open > 0.06 || E.mouth === 'o' || E.mouth === 'grin' ? 0 : 30)); ctx.clip(cl); wash(pp, TM.cream, 1); rGrad(pp, fx + s * 21 + sd * 6, 20, 2, 28, 'rgba(255,255,250,0.9)', 'rgba(255,255,250,0)'); shadeG(pp, 0, 48, 0, 26, '#b08e68', 0.7); furV(pp, bbOf(P), 20, () => 1.57 - s * 0.7, 8, TM.creamD, 0.8, 1.4, 650 + s); ctx.restore();
    brushV([[fx + s * 44, 12 + fy * 0.6], [fx + s * 51, 26], [fx + s * 42, 40]], 3.4, TM.furD, 0.5);
    ctx.save(); ctx.fillStyle = '#4a3020'; ctx.globalAlpha *= 0.75; for (const [dx, dy] of [[17, 22], [26, 23], [35, 21], [21, 30], [31, 31]]) { ctx.beginPath(); ctx.arc(fx + s * dx, dy + fy * 0.6, 1.7, 0, 6.2832); ctx.fill(); } ctx.restore(); }
  mouth6(nx, ny + 11, V, E, t);
  // переносица и нос-сердечко
  ell(nx, ny - 17, 13, 24, { wash: TM.furL, washA: 0.5, line: false }); for (const s of [-1, 1]) brushV([[nx + s * 12, ny - 34], [nx + s * 14, ny - 18], [nx + s * 11, ny - 7]], 3.2, TM.furM, 0.6);
  { const N = spline([[nx - 14, ny - 5], [nx - 8, ny - 9.5], [nx, ny - 7.5], [nx + 8, ny - 9.5], [nx + 14, ny - 5], [nx + 8, ny + 4.5], [nx, ny + 10], [nx - 8, ny + 4.5]], true, 6), np = pathOf(N); wash(np, TM.nose, 1); shadeG(np, 0, ny + 11, 0, ny - 4, '#7a3a36', 0.8); ctx.save(); ctx.fillStyle = '#3e1a18'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(nx + s * 7, ny + 0.6, 3.4, 1.9, s * 0.55, 0, 6.2832); ctx.fill(); } ctx.fillStyle = 'rgba(255,246,240,0.85)'; ctx.beginPath(); ctx.ellipse(nx + sd * 3.5, ny - 5, 4.4, 1.9, sd * 0.1, 0, 6.2832); ctx.fill(); ctx.restore(); inkV(N, 2.8, { col: TM.noseD, side: sd, key: 57 }); }
  const blink = !o.noBlink && (((t + 0.4) % 3.9) < 0.1 || ((t + 2.1) % 8.3) < 0.1); for (const s of [-1, 1]) eye2(s, fx, fy, E, V, o, t, lx, ly, blink);
  // усы: белые клинья с тонкой тенью — видны и на светлом
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const w = Math.sin(t * 2.6 + k * 1.3) * 2.4, P = [[s * (32 + k * 1.5) + fx, 33 + k * 4], [s * (92 + k * 5) + fx * 0.5, 26 + k * 13 + w * 0.5], [s * (176 - k * 6) + fx * 0.3, 40 + k * 24 + w]]; brushV(P.map(([x, y]) => [x + 1, y + 2.4]), 2.4, '#2a1a10', 0.35, { peak: 0.12 }); brushV(P, 3.2, TM.whisk, 0.98, { peak: 0.12 }); }
  if (o.sweat) { const yy = -60 + ((t * 60) % 36); ell(96, yy, 6, 9, { wash: '#bfe3ff', washA: 0.95, w: 1.8 }); }
  if (o.frost) for (let k = 0; k < 12; k++) { const r = rng(k + 3), x = (r() - 0.5) * 200, y = -70 + r() * 150; line([[x, y], [x + 4, y + 6]], { w: 2, col: '#ffffff', a: 0.9, pass2: false }); }
  if (E.blush) for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#d87a6a'; ctx.beginPath(); ctx.ellipse(s * 70, 22, 18, 9, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  hat5(OF.hat, t, o, fx, L, OF);
};

/* ---------------------------------------------------------------- руки и лапы */
arm5 = function (sh, hand, OF, k, t) {
  const near = k === 'near', el = [(sh[0] + hand[0]) / 2 + (near ? 18 : -18), (sh[1] + hand[1]) / 2 + 12], C = spline([sh, el, [hand[0], hand[1] - 12]], false, 8);
  const c0 = OF.sleeve || (OF.detail === 'overalls' ? OF.shirt : OF.top), col = near ? c0 : shadeC(c0), T0 = tubeP(C, 54, 39), m_ = C.length, a0 = Math.atan2(C[1][1] - C[0][1], C[1][0] - C[0][0]), cap = [0.25, 0.5, 0.75].map(q => { const a = a0 - 1.5708 - q * 3.1416; return [C[0][0] + Math.cos(a) * 27, C[0][1] + Math.sin(a) * 27]; }), T = T0.slice(0, -1).concat(cap, [T0[0]]), p = { path: pathOf(T), bb: bbOf(T) };
  wash(p.path, col, 1);
  { const M = C[Math.floor(C.length / 2)], g = ctx.createRadialGradient(M[0] + 8, M[1] - 12, 4, M[0], M[1], 74); g.addColorStop(0, 'rgba(255,240,210,0.26)'); g.addColorStop(0.5, 'rgba(255,240,210,0)'); g.addColorStop(1, 'rgba(12,6,10,0.42)'); ctx.save(); ctx.clip(p.path); ctx.fillStyle = g; ctx.fillRect(p.bb[0], p.bb[1], p.bb[2] - p.bb[0], p.bb[3] - p.bb[1]); ctx.restore(); }
  hatch(p.path, p.bb, { gap: 8, a: 0.13, col: '#000', ang: 1.0, key: 84 });
  if (OF.detail === 'breton') { ctx.save(); ctx.clip(p.path); for (let y = sh[1] - 60; y < hand[1] + 20; y += 16) { ctx.fillStyle = '#1e2a4a'; ctx.globalAlpha = 0.9; ctx.fillRect(Math.min(sh[0], hand[0]) - 60, y, 160, 7); } ctx.restore(); }
  if (OF.detail === 'quilt' || OF.detail === 'astro') for (let i = 2; i < C.length - 2; i += 3) { const [x, y] = C[i]; pencil([[x - 20, y - 2], [x + 20, y + 4]], { w: 1.8, col: OF.topD, a: 0.8, pass2: false }); }
  const nrm = i => { const a = C[Math.max(0, i - 1)], b = C[Math.min(C.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, mi = Math.floor(C.length / 2);
  ctx.save(); ctx.clip(p.path); for (const q of [-2, 0, 2]) { const i = clamp(mi + q, 0, C.length - 1), [nx, ny, tx, ty] = nrm(i), [x, y] = C[i], s = near ? -1 : 1; brushV([[x + nx * 24 * s, y + ny * 24 * s], [x + nx * 9 * s + tx * 5, y + ny * 9 * s + ty * 5], [x - nx * 5 * s + tx * 3, y - ny * 5 * s + ty * 3]], 4.4, '#120a0a', 0.42, { peak: 0.2 }); } ctx.restore();   // складки у локтя
  inkV(T.slice(0, -1), 4.2, { side: near ? 1 : -1, key: near ? 80 : 83 });
  arm6(C, p, OF, k, t, sh, hand);
  if (!OF.bracer && !OF.mitt && !OF.cuff && !OF.mail) { const Cb = C.slice(-4), i = C.length - 1, [nx, ny] = nrm(i - 1), a = C[C.length - 3], cu = shape(tubeP(Cb, 45, 44), { wash: near ? c0 : shadeC(c0), washA: 1, line: false }); shadeG(cu.path, a[0] + nx * 26, a[1] + ny * 26, a[0] - nx * 14, a[1] - ny * 14, '#0a0608', 0.45); inkV(tubeP(Cb, 45, 44).slice(0, -1), 3.2, { key: near ? 87 : 88 }); }   // манжета
  if (!near) paw5(hand[0], hand[1] + 6, OF, true);
};
paw5 = function (x, y, OF, far, point) {
  push(x, y, 1);
  if (OF.mitt) { mitt5(OF, far); pop(); return; }
  const gl = OF.gloves ? '#8a6a44' : null, c = gl || (far ? '#b89c78' : TM.furL), cd = gl ? '#3e2a18' : TM.furM, s = far ? -1 : 1;
  if (point) { const F = spline([[-2, -12], [10, -25], [30, -44], [42, -50], [50, -44], [47, -34], [30, -14], [20, 2]], true, 6), fp = pathOf(F); wash(fp, c, 1); shadeG(fp, 40, -20, 20, -34, cd, 0.6); inkV(F, 3.4, { key: 95 }); if (!gl) brushV([[43, -45], [50, -51], [57, -52]], 4.6, '#efe2c8', 1, { peak: 0.15 }); }
  const TH = spline([[-s * 14, -6], [-s * 27, -12], [-s * 32, -2], [-s * 25, 9], [-s * 12, 10]], true, 6); wash(pathOf(TH), c, 1); shadeG(pathOf(TH), 0, 12, 0, -8, cd, 0.55); inkV(TH, 3, { side: s, key: 96 });                                 // большой палец
  const P = spline([[-20, -17], [0, -23], [20, -17], [27, 0], [25, 15], [17, 23], [10, 21], [6, 25], [-3, 25], [-7, 21], [-13, 23], [-23, 15], [-26, 0]], true, 6), pp = pathOf(P); wash(pp, c, 1);
  rGrad(pp, s * 5, -10, 2, 34, 'rgba(255,250,235,0.7)', 'rgba(255,250,235,0)'); shadeG(pp, 0, 27, 0, 2, cd, 0.65); if (!gl) furV(pp, bbOf(P), 26, () => 1.57, 8, TM.furM, 0.45, 1.4, 660 + s);
  for (const k of [-1, 1]) brushV([[k * 8 - 1, 2], [k * 9, 11], [k * 8.5, 22]], 3.6, TM.line, 0.85, { peak: 0.7 }); inkV(P, 3.8, { side: s, key: far ? 92 : 93 }); pop();
};

/* ---------------------------------------------------------------- тело целиком */
function tail2(o, t, bob, L) {
  const tw = Math.sin(t * 1.6 + 0.5) * 26 + (o.tailUp ? -60 : 0), tw2 = Math.sin(t * 1.6 + 1.7) * 20;
  const TL = spline([[-44, -118 + bob], [-112, -126 + bob], [-162 + tw * 0.2, -188 + bob], [-172 + tw * 0.6, -268 + bob], [-142 + tw + tw2 * 0.3, -330 + bob], [-102 + tw + tw2, -350 + bob]], false, 9), n = TL.length, A = [], B = [], N = i => { const a = TL[Math.max(0, i - 1)], b = TL[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const wd = u => (22 + 14 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.62)) * (u > 0.86 ? 1 - Math.pow((u - 0.86) / 0.16, 2) : 1);
  for (let i = 0; i < n; i++) { const [nx, ny, tx, ty] = N(i), u = i / (n - 1), w = wd(u), f = [4.5, 3, 1.4, 0, 1.6][i % 5]; A.push([TL[i][0] + nx * (w + f) + tx * f, TL[i][1] + ny * (w + f) + ty * f]); B.push([TL[i][0] - nx * (w + f) + tx * f, TL[i][1] - ny * (w + f) + ty * f]); }
  const tip = TL[n - 1], e = N(n - 1); A.push([tip[0] + e[2] * 20, tip[1] + e[3] * 20]); const T = A.concat(B.reverse()), tp = pathOf(T), bb = bbOf(T);
  wash(tp, TM.fur, 1); ctx.save(); ctx.clip(tp); for (let k = 1; k < 7; k++) { const i = Math.floor(k * (n - 1) / 7), [nx, ny, tx, ty] = N(i), p = TL[i], w = 42; brushV([[p[0] + nx * w, p[1] + ny * w], [p[0] + tx * 9, p[1] + ty * 9], [p[0] - nx * w, p[1] - ny * w]], 20, TM.furD, 0.72, { peak: 0.5, pow: 0.25 }); }
  const g = ctx.createRadialGradient(tip[0], tip[1], 6, tip[0], tip[1], 62); g.addColorStop(0, 'rgba(45,30,20,0.95)'); g.addColorStop(1, 'rgba(45,30,20,0)'); ctx.fillStyle = g; ctx.fillRect(tip[0] - 70, tip[1] - 70, 140, 140); ctx.restore();
  shadeG(tp, bb[0] + (L.side > 0 ? 0 : bb[2] - bb[0]), 0, (bb[0] + bb[2]) / 2, 0, '#1e120a', 0.55);
  const dir = (x, y) => { let bi = 0, bd = 1e9; for (let i = 0; i < n; i += 4) { const d = (TL[i][0] - x) ** 2 + (TL[i][1] - y) ** 2; if (d < bd) { bd = d; bi = i; } } const [nx, ny, tx, ty] = N(bi), s = (x - TL[bi][0]) * nx + (y - TL[bi][1]) * ny > 0 ? 0.55 : -0.55; return Math.atan2(ty + ny * s, tx + nx * s); };
  furV(tp, bb, 220, dir, 17, TM.furL, 0.5, 1.7, 670); furV(tp, bb, 130, dir, 15, TM.furD, 0.4, 1.7, 671); inkV(T, 3.4, { side: L.side, key: 70 });
}
tom = function (o = {}) {
  const t = o.t || 0, E = o.E || mixE(o.expr || 'neutral', o.expr2 || o.expr || 'neutral', o.ek ?? 0), V = o.vis || vzAt(t), OF = OUTFIT[o.outfit] || OUTFIT.puffer, L = o.light || { side: 1, rim: '#ffe3a8' };
  const wk = o.walk, sw = wk !== undefined ? Math.sin(wk) : 0, step = wk !== undefined ? Math.abs(Math.sin(wk)) : 0, breathe = Math.sin(t * 2.4) * 2.4, bob = -step * 10 + breathe * 0.4, sway = Math.sin(t * 0.9) * 3 * (wk === undefined ? 1 : 0), [lx0, ly] = o.look || [0.15, 0], lx = E.side ? lx0 + 0.8 : lx0;
  push(o.x || 0, o.y || 0, o.s || 1, o.rot || 0, o.flip ? -1 : 1); const L2 = o.flip ? { side: -L.side, rim: L.rim } : L; if (o.squash) ctx.scale(1 + o.squash * 0.16, 1 - o.squash * 0.16);
  if (!o.noShadow) { ctx.save(); const sg = ctx.createRadialGradient(0, 2, 4, 0, 2, 130); sg.addColorStop(0, 'rgba(20,12,10,0.55)'); sg.addColorStop(1, 'rgba(20,12,10,0)'); ctx.fillStyle = sg; ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 10, 140, 0, 6.3); ctx.fill(); ctx.restore(); }
  tail2(o, t, bob, L2);
  const shF = [-64, -232 + bob], hf = o.handF || [-82 - sw * 16, -140 + bob]; if (o.prop === 'chisel') prop5('mallet', hf, t, o.propAngF ?? -0.5); arm5(shF, hf, OF, 'far', t);
  for (const [k, dx] of [[0, -28], [1, 28]]) {                       // ноги: штанина со складками, лапа с пальцами
    const s_ = (k ? sw : -sw) * 22, lift = Math.max(0, k ? sw : -sw) * 14, col = OF.pants || TM.fur, G = spline([[dx - 27, -114 + bob * 0.6], [dx + 27, -114 + bob * 0.6], [dx + 27 + s_ * 0.5, -66], [dx + 24 + s_ * 0.8, -20 - lift], [dx - 24 + s_ * 0.8, -19 - lift], [dx - 26 + s_ * 0.5, -66]], true, 6), gp = pathOf(G);
    wash(gp, col, 1); shadeG(gp, dx - L2.side * 30, 0, dx + L2.side * 16, 0, '#0e0806', 0.55); shadeG(gp, 0, -112, 0, -78, '#0e0806', 0.55);
    if (!OF.pants) furV(gp, bbOf(G), 60, () => 1.57, 13, TM.furL, 0.45, 1.6, 680 + k); else { hatch(gp, bbOf(G), { gap: 8, a: 0.14, col: '#000', ang: 1.3, key: 13 + k }); for (const q of [-1, 1]) brushV([[dx + q * 22 + s_ * 0.6, -40 - lift], [dx + q * 6 + s_ * 0.7, -34 - lift], [dx - q * 6 + s_ * 0.7, -38 - lift]], 3.6, '#0e0806', 0.4, { peak: 0.2 }); }
    inkV(G, 4, { side: L2.side, key: 10 + k });
    const fx = dx + 4 + s_, fy = -10 - lift; if (OF.boots) { boot5(fx, fy, dx + s_ * 0.8, bob, OF, k); continue; }
    const F = spline([[fx - 26, fy - 5], [fx - 12, fy - 16], [fx + 10, fy - 17], [fx + 28, fy - 8], [fx + 36, fy + 4], [fx + 30, fy + 13], [fx, fy + 15], [fx - 27, fy + 12]], true, 6), fp = pathOf(F); wash(fp, TM.furL, 1); rGrad(fp, fx + 10, fy - 12, 2, 34, 'rgba(255,248,230,0.8)', 'rgba(255,248,230,0)'); shadeG(fp, 0, fy + 16, 0, fy - 4, TM.furM, 0.7); for (const q of [6, 18]) brushV([[fx + q, fy + 1], [fx + q + 3, fy + 7], [fx + q + 2, fy + 14]], 3.4, TM.line, 0.85, { peak: 0.6 }); inkV(F, 3.8, { side: L2.side, key: 22 + k });
  }
  { const N = []; for (let i = 0; i < 44; i++) { const a = i / 44 * 6.2832, f = [6, 3, 0, 2][i % 4]; N.push([Math.cos(a) * (62 + f), -258 + bob + Math.sin(a) * (38 + f)]); } const np = pathOf(N); wash(np, TM.furM, 1); rGrad(np, L2.side * 14, -236 + bob, 2, 60, 'rgba(240,222,190,0.9)', 'rgba(240,222,190,0)'); shadeG(np, 0, -290 + bob, 0, -236 + bob, '#1c1008', 0.8); furV(np, bbOf(N), 70, () => 1.57, 14, TM.furL, 0.5, 1.7, 690); inkV(N, 3, { key: 32 }); }   // шея-воротник
  const BD = spline([[-58, -242 + bob], [0, -248 + bob], [58, -242 + bob], [82, -194 + bob], [92, -134 + bob], [78, -98 + bob], [0, -84 + bob], [-78, -98 + bob], [-92, -134 + bob], [-82, -194 + bob]], true, 5), bp = { path: pathOf(BD), bb: bbOf(BD) };
  wash(bp.path, OF.top, 1); shadeG(bp.path, -L2.side * 100, -160, L2.side * 60, -160, OF.topD, 0.7);
  costume5(OF, bob, t, bp, L2, o);
  // объём поверх любого костюма: свет на груди, тень с дальней стороны, тень от головы и под рукой, складки от плеча
  { const g = ctx.createRadialGradient(L2.side * 34, -196 + bob, 8, 0, -160 + bob, 128); g.addColorStop(0, 'rgba(255,240,210,0.2)'); g.addColorStop(0.45, 'rgba(255,240,210,0)'); g.addColorStop(1, 'rgba(14,6,12,0.45)'); ctx.save(); ctx.clip(bp.path); ctx.fillStyle = g; ctx.fillRect(-110, -260 + bob, 220, 190);
    const h = ctx.createLinearGradient(0, -250 + bob, 0, -205 + bob); h.addColorStop(0, 'rgba(16,6,8,0.6)'); h.addColorStop(1, 'rgba(16,6,8,0)'); ctx.fillStyle = h; ctx.fillRect(-110, -262 + bob, 220, 60);
    for (const [P, a] of [[[[62, -222], [50, -196], [46, -168]], 0.35], [[[-62, -222], [-50, -194], [-48, -170]], 0.35], [[[78, -150], [62, -138], [44, -134]], 0.3], [[[-80, -146], [-62, -134], [-44, -130]], 0.3]]) brushV(P.map(([x, y]) => [x, y + bob]), 4.6, '#140a0c', a, { peak: 0.25 }); ctx.restore(); }
  if (!OF.long) inkV(BD, 4.6, { side: L2.side, key: 31 }); else inkV(BD.filter(p => p[1] < -100 + bob), 3.6, { side: L2.side, key: 31, a: 0.5 });
  rimL(OF.long ? BD.filter(p => p[1] < -112 + bob) : BD, L2.side, L2.rim, 0.8, 3.4);
  if (!o.watchInHand && !o.noChain) { line([[-30, -176 + bob], [-10, -150 + bob], [14, -158 + bob]], { w: 2.4, col: TM.brass, pass2: false }); ell(16, -156 + bob, 10, 10, { wash: TM.brass, washA: 1, w: 2, col: TM.brassD }); ell(13, -159 + bob, 3, 2.4, { wash: '#fff2c8', washA: 0.9, line: false }); }
  const chin = E.chin ? -8 : 0, hx = (o.chatter ? Math.sin(t * 50) * 2.4 : 0) + sway * 0.4, hy = -372 + bob + chin + (o.nod ? Math.sin(t * 8) * 4 : 0);
  push(hx, hy, 1, (o.tilt || 0) + Math.sin(t * 0.7) * 0.02 + (E.tilt || 0)); head5(o, E, V, L2, t, lx, ly); pop();
  const hn = o.hand || [82 + sw * 16, -138 + bob]; if (o.prop && PROPS[o.prop] && PROPS[o.prop].back) prop5(o.prop, hn, t, o.propAng || 0);
  arm5([64, -232 + bob], hn, OF, 'near', t);
  if (OF.detail === 'diver' && !o.noHat) diverPlate(bob, L2);
  if (o.watchInHand) { line([[30, -176 + bob], [hn[0] - 10, hn[1] + 8], [hn[0] + 4, hn[1] - 20]], { w: 2.4, col: TM.brass, pass2: false }); watch5(hn[0] + 6, hn[1] - 34, 28, t, o.spin || 0, o.glow || 0); }
  if (o.prop && PROPS[o.prop] && !PROPS[o.prop].back) prop5(o.prop, hn, t, o.propAng || 0);
  paw5(hn[0], hn[1], OF, false, o.point); pop();
};
