/* ТОМ v3 (владелец, 26.12.2026: «с такими же большими глазами, но более взросло… больше эмоций, но не нейрослоп… рот в такт озвучки… больше взаимодействовать с объектами и картой»).
   Подключается сразу ПОСЛЕ tom2.js. Без него выпуск рисует Тома v2 — сданные ролики не меняются. Костюмы, шапки, реквизит, позы — прежние.
   Дизайн: голова меньше к телу, корпус выше; лицо длиннее, скулы и баки взрослого кота, подбородок, тяжёлое верхнее веко, брови-клинья, лёгкая проседь.
   Мимика: рот, веки и щёки — числа, а не картинки: mc (уголки −1…1), ma (кривая усмешка), ul (приподнятая губа), ch (щёки). Моргание с движением века, микровзгляд, бровь и кивок на ударных словах.
   Липсинк: LIP из data.js (tools/align.py — звук каждой буквы по времени), без него — прежние формы Rhubarb.
   Действия: reachTo, walkPath, pawTrail, holdAt — см. конец файла. */
Object.assign(TM, { fur: '#8f7659', furM: '#735b45', furD: '#33241a', furL: '#d3bc98', iris: '#cfa02c', irisL: '#f3d768', irisG: '#87923a' });
const BODY3 = { kx: 1.04, ky: 1.09, head: 0.9, dy: 6 };              // пропорции: корпус шире и выше, голова меньше

/* ---------- эмоции: добавлены числа рта и новые состояния; сила сдержанная */
const M3 = { neutral: [0, 0], talk: [0.12, 0], shock: [-0.15, 0], awe: [0.15, 0], smug: [0.45, 0.7], sideeye: [-0.1, 0.35], annoyed: [-0.6, 0.1, 0.3], grin: [0.9, 0.15], laugh: [1, 0], scared: [-0.55, 0], cold: [-0.45, 0], proud: [0.45, 0.1], suspicious: [-0.15, -0.35], wink: [0.55, 0.6] };
for (const k in M3) Object.assign(TE[k], { mc: M3[k][0], ma: M3[k][1], ul: M3[k][2] || 0, ch: Math.max(0, M3[k][0]) * 0.5 });
Object.assign(TE.shock, { lid: -0.08, pupil: 0.34, bL: 0.9, bR: 0.9 }); Object.assign(TE.neutral, { lid: 0.2, pupil: 0.5 }); Object.assign(TE.talk, { lid: 0.13, pupil: 0.54 });
Object.assign(TE, {
  sad: { lid: 0.36, low: 0.08, pupil: 0.7, bL: 0.35, bR: 0.35, knit: -0.85, ears: -0.7, mouth: 'flat', mc: -0.6, ma: 0, ul: 0, ch: 0, tilt: 0.05 },
  grave: { lid: 0.34, low: 0.06, pupil: 0.45, bL: -0.2, bR: -0.2, knit: 0.25, ears: -0.3, mouth: 'flat', mc: -0.3, ma: 0, ul: 0, ch: 0 },
  angry: { lid: 0.3, low: 0.22, pupil: 0.3, bL: -0.7, bR: -0.7, knit: 1.1, ears: -1, mouth: 'flat', mc: -0.55, ma: 0, ul: 0.8, ch: 0.1 },
  think: { lid: 0.32, low: 0.05, pupil: 0.45, bL: -0.25, bR: 0.75, knit: 0.1, ears: 0.1, mouth: 'flat', mc: -0.1, ma: -0.5, ul: 0, ch: 0, tilt: -0.05 },
  skeptic: { lid: 0.46, low: 0.12, pupil: 0.4, bL: 0.85, bR: -0.35, knit: 0.1, ears: 0, mouth: 'flat', mc: -0.25, ma: 0.6, ul: 0.15, ch: 0 },
  tender: { lid: 0.34, low: 0.2, pupil: 0.8, bL: 0.35, bR: 0.35, knit: -0.4, ears: 0.1, mouth: 'smile', mc: 0.45, ma: 0, ul: 0, ch: 0.3 },
  firm: { lid: 0.28, low: 0.1, pupil: 0.4, bL: -0.35, bR: -0.35, knit: 0.55, ears: 0.1, mouth: 'flat', mc: -0.12, ma: 0, ul: 0, ch: 0 },
  excited: { lid: 0.02, low: 0.08, pupil: 0.75, bL: 0.7, bR: 0.7, knit: 0, ears: 0.8, mouth: 'smile', mc: 0.7, ma: 0.1, ul: 0, ch: 0.35, sparkle: 1 } });

/* ---------- липсинк по звукам: LIP = [[t, код, сила], …], t — середина звука */
const PH3 = {                                                        // open, wid, round, teeth, lip, tongue, press
  a: [0.86, 1.02, 0.05, 1, 0, 1, 0], A: [0.46, 0.94, 0.08, 1, 0, 0, 0], o: [0.66, 0.78, 0.8, 0, 0, 0, 0], u: [0.34, 0.5, 1, 0, 0, 0, 0], e: [0.52, 1.06, 0, 1, 0, 1, 0], E: [0.3, 1.02, 0, 1, 0, 0, 0], i: [0.26, 1.16, 0, 1, 0, 0, 0], y: [0.32, 1.04, 0, 1, 0, 0, 0],
  m: [0, 0.8, 0, 0, 0, 0, 1], f: [0.12, 0.84, 0.05, 1, 1, 0, 0], t: [0.17, 0.96, 0, 1, 0, 0, 0], l: [0.32, 0.92, 0, 1, 0, 2, 0], r: [0.24, 0.92, 0.05, 1, 0, 0, 0], s: [0.24, 0.6, 0.65, 1, 0, 0, 0], k: [0.27, 0.92, 0.05, 0, 0, 0, 0], x: [0, 0.92, 0, 0, 0, 0, 0] };
function lipAt(t) {
  if (typeof LIP === 'undefined' || !LIP.length) return null; t += 0.03;                                              // рот чуть опережает звук, как в жизни
  let lo = 0, hi = LIP.length - 1, i = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (LIP[m][0] <= t) { i = m; lo = m + 1; } else hi = m - 1; }
  const P = j => { const q = LIP[clamp(j, 0, LIP.length - 1)], p = PH3[q[1]] || PH3.x; return [p[0] * q[2], p[1], p[2], p[3], p[4], p[5], p[6]]; };
  if (i < 0) return { open: 0, wid: 0.92, round: 0 }; const a = P(i), b = P(i + 1), ta = LIP[i][0], tb = (LIP[i + 1] || [ta + 1])[0], d = Math.max(0.001, tb - ta); let k = clamp((t - ta) / d);
  const ha = LIP[i][1] === 'm' ? 0.3 : 0.08, hb = LIP[i + 1] && LIP[i + 1][1] === 'm' ? 0.3 : 0.08; k = sm(clamp((k - ha) / Math.max(0.05, 1 - ha - hb)));              // смыкание губ держится, гласные перетекают
  const n = k < 0.5 ? a : b; return { open: lerp(a[0], b[0], k), wid: lerp(a[1], b[1], k), round: lerp(a[2], b[2], k), teeth: n[3], lip: n[4], tongue: n[5], press: k < 0.35 ? a[6] : k > 0.65 ? b[6] : 0 };
}
function accAt(t) { if (typeof ACC === 'undefined') return 0; let v = 0; for (const a of ACC) { const u = t - a + 0.08; if (u > 0 && u < 0.42) v = Math.max(v, Math.sin(Math.pow(u / 0.42, 0.6) * Math.PI)); if (a > t + 0.2) break; } return v; }   // толчок брови и головы на ударном слове

/* ---------- голова */
const HD3 = (() => {                                                   // круглее (владелец, 26.12.2026) + пышные баки, как у сибирского кота
  const top = spline([[0, -101], [40, -98], [80, -83], [110, -50], [123, -14], [125, 2]], false, 14), F = [[[138, 23], [130, 25]], [[156, 51], [135, 47]], [[153, 71], [130, 65]], [[142, 95], [109, 85]], [[106, 110], [86, 100]], [[76, 118], [50, 110]]], R = top.map(([x, y], i) => [x + 0.5 * Math.abs(Math.sin(i * 0.7)), y]);
  let q = [125, 2]; for (const [tp, nt] of F) { const c = [lerp(q[0], tp[0], 0.62) + 7, lerp(q[1], tp[1], 0.38)], d = [lerp(tp[0], nt[0], 0.6), lerp(tp[1], nt[1], 0.35) + 2]; for (let i = 1; i <= 7; i++) { const u = i / 7, v = 1 - u; R.push([v * v * q[0] + 2 * u * v * c[0] + u * u * tp[0], v * v * q[1] + 2 * u * v * c[1] + u * u * tp[1]]); } for (let i = 1; i <= 4; i++) { const u = i / 4, v = 1 - u; R.push([v * v * tp[0] + 2 * u * v * d[0] + u * u * nt[0], v * v * tp[1] + 2 * u * v * d[1] + u * u * nt[1]]); } q = nt; }   // пряди: выпуклая спинка, вогнутый низ
  for (const p of spline([[48, 111], [26, 117], [0, 119]], false, 6).slice(1)) R.push(p); const P = R.concat(R.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
  return P; })();
/* ухо растёт из головы: общий мех у основания, видна ушная раковина с пучками, загнут только кончик */
function ear3(s, fx, E, L, t) {
  const up = (E.ears || 0) * 6, q = Math.sin(t * 5.3 + s) * 0.5, X = v => s * v - fx * 0.1, Y = v => v + 3 + q, sd = L.side;
  const arc = spline([[X(30), Y(-90)], [X(38), Y(-104 - up * 0.4)], [X(51), Y(-120 - up)], [X(70), Y(-128 - up * 1.3)], [X(89), Y(-121 - up * 1.1)], [X(103), Y(-101 - up * 0.6)], [X(107), Y(-78)], [X(105), Y(-58)]], false, 8);
  const ep = pathOf(arc.concat([[X(92), Y(-46)], [X(68), Y(-64)], [X(40), Y(-78)]]));
  wash(ep, TM.fur, 1); shadeG(ep, X(80), Y(-112), X(74), Y(-58), 'rgba(222,188,142,0.4)', 0.4); furV(ep, bbOf(arc), 60, () => -1.57 + s * 0.35, 12, TM.furD, 0.4, 1.6, 611 + s);
  const cup = pathOf(spline([[X(50), Y(-84)], [X(55), Y(-106 - up)], [X(76), Y(-114 - up)], [X(94), Y(-94 - up * 0.5)], [X(97), Y(-66)], [X(82), Y(-66)], [X(66), Y(-74)]], true, 7));
  ctx.save(); ctx.clip(ep); wash(cup, '#7a4c3c', 0.95); shadeG(cup, X(76), Y(-70), X(78), Y(-108), '#24120c', 0.85); ctx.restore();                                                        // раковина
  for (let k = 0; k < 9; k++) { const u = k / 8, bx = lerp(44, 99, u), by = lerp(-76, -56, u), h = 20 + 9 * Math.sin(u * 3.1) + (k % 2) * 5; brushV([[X(bx), Y(by + 7)], [X(bx + lerp(5, -4, u)), Y(by - h * 0.55)], [X(bx + lerp(13, -9, u)), Y(by - h)]], 6.4, k % 3 === 1 ? TM.furL : k % 3 ? TM.cream : TM.fur, 0.95, { peak: 0.25 }); }   // пучки из основания
  const flap = spline([[X(42), Y(-109 - up * 0.6)], [X(53), Y(-122 - up)], [X(71), Y(-129 - up * 1.3)], [X(89), Y(-122 - up * 1.1)], [X(104), Y(-100 - up * 0.6)], [X(94), Y(-91 - up * 0.2)], [X(81), Y(-81 - up * 0.1)], [X(72), Y(-77)], [X(62), Y(-88 - up * 0.2)], [X(52), Y(-100 - up * 0.4)]], true, 8), fp = pathOf(flap);
  ctx.save(); ctx.clip(ep); ctx.translate(0, 6); wash(fp, '#1c0e08', 0.5); ctx.restore();
  wash(fp, TM.fur, 1); shadeG(fp, 0, Y(-76), 0, Y(-104), TM.furD, 0.55); rGrad(fp, X(74), Y(-118 - up), 2, 34, 'rgba(236,206,162,0.75)', 'rgba(236,206,162,0)'); furV(fp, bbOf(flap), 44, () => 1.57 - s * 0.12, 11, TM.furD, 0.42, 1.5, 613 + s); furV(fp, bbOf(flap), 22, () => 1.57 - s * 0.12, 9, '#f2dfc0', 0.5, 1.4, 621 + s);
  brushV(flap.slice(38), 3.6, TM.line, 0.9, { peak: 0.5, pow: 0.45 }); brushV(arc, 6.2, TM.line, 1, { peak: 0.55, pow: 0.3 }); if (s === sd) brushV(arc.slice(26, 50).map(([x, y]) => [x - s * 5, y + 2]), 4.2, L.rim, 0.65);
  for (let k = 0; k < 5; k++) brushV([[X(22 + k * 5), Y(-76 + k * 2)], [X(28 + k * 5), Y(-88 + k * 2)], [X(35 + k * 5), Y(-97 + k * 2)]], 4.4, k % 2 ? TM.furL : TM.fur, 0.85, { peak: 0.3 }); for (let k = 0; k < 4; k++) brushV([[X(90 + k * 6), Y(-44 + k * 5)], [X(94 + k * 5), Y(-56 + k * 4)], [X(97 + k * 3), Y(-69 + k * 4)]], 4.4, k % 2 ? TM.furL : TM.fur, 0.85, { peak: 0.3 });   // мех головы заходит на ухо
}
function eye3(s, fx, fy, E, o, t, lx, ly, bl, acc) {
  const ex = s * 45.5 + fx, ey = -14 + fy, R = 35, br = (s < 0 ? E.bL : E.bR) + acc * 0.28, ang = E.knit || 0;
  const base = clamp(E.lid + (s > 0 ? (E.squintR || 0) : 0) + (o.squint || 0) + (E.ch || 0) * 0.12, -0.2, 1), full = (E.winkR && s > 0) || E.closed ? 1 : 0, lid = full ? 1 : lerp(base, 1, bl), low = clamp((E.low || 0) + (E.ch || 0) * 0.3), wide = Math.max(0, -lid);
  const slant = 4.6, Pt = (q, k) => { const e = Math.sqrt(Math.max(0, 1 - q * q)); return [ex + q * R * 1.08, ey + k * e * R * (k < 0 ? 0.94 : 0.97) * (1 + wide * 0.35) - q * s * slant + (Math.abs(q) > 0.9 ? (Math.abs(q) - 0.9) * 14 * (q * s < 0 ? 1 : -1) : 0)]; };
  const Q = []; for (let i = 0; i <= 22; i++) Q.push(-Math.cos(i / 22 * Math.PI)); const top = Q.map(q => Pt(q, -1)), bot = Q.map(q => Pt(q, 0.94)), eye = top.concat(bot.slice(1, -1).reverse()), ep = pathOf(eye);
  const up_ = Q.map((q, i) => { const c = Pt(q, 0.34), k = Math.max(0, lid); return [top[i][0], lerp(top[i][1], c[1] + 2, k) + (k < 0.98 && k > 0.02 ? -q * s * ang * 8 : 0)]; }), lo_ = Q.map((q, i) => { const c = Pt(q, 0.12); return [bot[i][0], lerp(bot[i][1], c[1], low * 0.9)]; });
  const og = ctx.createRadialGradient(ex, ey + 8, R * 0.7, ex, ey + 8, R + 18); og.addColorStop(0, 'rgba(238,218,184,0.7)'); og.addColorStop(1, 'rgba(238,218,184,0)'); ctx.fillStyle = og; ctx.fillRect(ex - 60, ey - 60, 120, 120);
  if (lid < 0.98) {
    wash(pathOf(eye.map(([x, y]) => [ex + (x - ex) * 1.12, ey + (y - ey) * 1.1 + 0.5])), '#241610', 0.85);
    ctx.save(); ctx.clip(ep); ctx.fillStyle = '#efe4c6'; ctx.fillRect(ex - 50, ey - 60, 100, 120);
    const px = ex + lx * 9.5, py = ey + 1 + ly * 8, ir = R * 0.97, g = ctx.createRadialGradient(px, py + ir * 0.35, 3, px, py, ir); g.addColorStop(0, TM.irisL); g.addColorStop(0.42, TM.iris); g.addColorStop(0.78, TM.irisG); g.addColorStop(0.93, '#4d5520'); g.addColorStop(1, TM.irisD);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, ir, 0, 6.2832); ctx.fill();
    ctx.lineCap = 'round'; for (const [n, r0, r1, c, w] of [[30, 12, 31, 'rgba(96,66,10,0.5)', 1.1], [22, 14, 24, 'rgba(255,240,170,0.55)', 1]]) { ctx.strokeStyle = c; ctx.lineWidth = w / S; ctx.beginPath(); for (let q = 0; q < n; q++) { const a = q / n * 6.2832 + (n === 22 ? 0.1 : 0), d = (q * 7 % 5) * 0.8; ctx.moveTo(px + Math.cos(a) * (r0 + d), py + Math.sin(a) * (r0 + d)); ctx.lineTo(px + Math.cos(a) * (r1 - d), py + Math.sin(a) * (r1 - d)); } ctx.stroke(); }
    const pr = 5 + 15.5 * E.pupil, ph = Math.max(pr * 1.06, 14 + 8.5 * E.pupil); ctx.fillStyle = 'rgba(16,8,5,0.45)'; ctx.beginPath(); ctx.ellipse(px, py, pr + 2.4, ph + 2.2, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = '#080403'; ctx.beginPath(); ctx.ellipse(px, py, pr, ph, 0, 0, 6.2832); ctx.fill();
    ctx.save(); ctx.beginPath(); up_.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineTo(ex + 60, ey - 70); ctx.lineTo(ex - 60, ey - 70); ctx.closePath(); ctx.translate(0, 8); ctx.fillStyle = 'rgba(40,20,6,0.45)'; ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,252,0.96)'; ctx.beginPath(); ctx.ellipse(px - R * 0.3, py - R * 0.3, 6.6, 5, -0.5, 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(255,255,250,0.55)'; ctx.beginPath(); ctx.arc(px + R * 0.33, py + R * 0.36, 2.4, 0, 6.2832); ctx.fill(); if (E.sparkle) { ctx.beginPath(); ctx.arc(px + R * 0.14, py - R * 0.5, 2.4, 0, 6.2832); ctx.fill(); }
    ctx.restore();
  }
  ctx.save(); ctx.clip(pathOf(eye.map(([x, y]) => [ex + (x - ex) * 1.05, ey + (y - ey) * 1.06])));
  if (lid > 0.02) { const P = up_.concat([[ex + 60, ey - 70], [ex - 60, ey - 70]]), lp = pathOf(P); wash(lp, '#a5896a', 1); shadeG(lp, 0, ey - R - 6, 0, ey + R * 0.1, '#6d543f', 0.55); furV(lp, [ex - R, ey - R - 8, ex + R, ey + R * (2 * lid - 1)], 24, () => -1.57 + s * 0.35, 8, TM.furL, 0.5, 1.4, 640 + s); }
  if (low > 0.02 || lid >= 0.98) { const P = (lid >= 0.98 ? up_ : lo_).concat([[ex + 60, ey + 70], [ex - 60, ey + 70]]), lp = pathOf(P); wash(lp, '#c3a882', 1); shadeG(lp, 0, ey + R * 0.2, 0, ey + R, '#8a6c4c', 0.5); }
  ctx.restore();
  const out = s > 0 ? 22 : 0, lash = up_.slice(), tipL = [up_[out][0] + s * 8, up_[out][1] - 4]; if (s > 0) lash.push(tipL); else lash.unshift(tipL);                                       // верхнее веко — тяжёлая линия с хвостиком наружу
  if (lid >= 0.98) brushV(E.closed ? Q.map(q => { const c = Pt(q, -0.3); return [c[0], c[1] + 8]; }) : up_, 8, TM.line, 1, { peak: 0.5, pow: 0.45 });
  else { brushV(lash, 10.5, TM.line, 1, { peak: s > 0 ? 0.6 : 0.4, pow: 0.42 }); brushV(lo_, 3.2, TM.line, 0.75, { peak: 0.5, pow: 0.4 }); brushV(up_.slice(2, 21).map(([x, y]) => [x, y - 6.5 - 4 * (1 - Math.max(0, lid))]), 3, TM.furD, 0.62, { peak: 0.5 }); }
  brushV([[ex - s * 24, ey + R + 2 - low * 4], [ex - s * 4, ey + R + 8 - low * 5], [ex + s * 18, ey + R + 1 - low * 5]], 2.8, TM.furD, 0.3 + (E.ch || 0) * 0.4);                       // складка под глазом
  brushV([[ex - s * 30, ey + 10], [ex - s * 35, ey + 20], [ex - s * 32, ey + 31]], 5, TM.furD, 0.55);
  const by = ey - R - 11 - br * 12, kn = Math.max(0, ang), wv = Math.max(0, -ang);                                                                                                    // бровь: гуще, с изломом
  brushV([[ex - s * (27 + kn * 4), by + 8 + kn * 13 - wv * 13], [ex - s * 8, by - 2 + kn * 4 - wv * 3], [ex + s * 12, by - 6 - kn * 1], [ex + s * 32, by + 6 - kn * 3 + wv * 9]], 14, '#241710', 1, { peak: 0.34 });
  for (const k of [0, 1]) brushV([[ex + s * (2 + k * 9), by - 6], [ex + s * (9 + k * 10), by - 15 - k * 2], [ex + s * (20 + k * 12), by - 21]], 1.7, TM.whisk, 0.6, { peak: 0.1 });       // вибриссы над глазом
  if (kn > 0.35) brushV([[fx + s * 7, ey - 27], [fx + s * 5.5, ey - 16], [fx + s * 7, ey - 6]], 3.2, TM.furD, 0.55 * clamp((kn - 0.35) * 2));                                                  // складка у переносицы
}
function mouth7(x, y, V, E, t) {
  const op = clamp(Math.max(V.open, E.mouth === 'o' && V.open < 0.12 ? 0.3 : 0, E.closed && V.open < 0.25 ? 0.42 : 0, E.mouth === 'grin' && V.open < 0.12 ? 0.16 : 0)), mc = clamp(E.mc || 0, -1, 1) * (1 - V.round * 0.6), ma = (E.ma || 0) * (1 - V.round * 0.6), wd = 25 * V.wid * (1 - V.round * 0.3) + Math.abs(mc) * 4, ul = (E.ul || 0) * 4;
  const rd = V.round * clamp(op * 3), cy = s => y + 7 - mc * 9 - (s > 0 ? ma : -ma * 0.4) * 7 + rd * op * 17, cx = s => x + s * (wd + 7 * (1 - V.round * 0.75) + (s > 0 ? Math.max(0, ma) * 6 : 0));
  brushV([[x, y - 7], [x + 0.4, y - 2], [x, y + 4]], 3.6, TM.line, 0.95, { pow: 0.3 });
  if (op < 0.055) { const p = V.press ? 1 : 0;
    for (const s of [-1, 1]) brushV([[x, y + 3], [x + s * wd * 0.3, y + 10 - mc * 1.5], [x + s * wd * 0.72, y + 9 - mc * 4 - (s > 0 ? ma * 3 : 0)], [cx(s), cy(s)]], 4.6 + p, TM.line, 1, { peak: 0.35 });
    for (const s of [-1, 1]) if (mc > 0.25 || (s > 0 && ma > 0.3)) brushV([[cx(s) - s * 2, cy(s) - 6], [cx(s) + s * 6, cy(s) - 2], [cx(s) + s * 5, cy(s) + 6]], 2.6, TM.furD, 0.6);
    brushV([[x - 11, y + 18], [x, y + 20.5], [x + 11, y + 18]], 2.6, TM.furD, 0.35 + p * 0.25); return; }
  const top = y + 4 - ul, bot = y + 7 + op * 40, r2 = 0.84 + V.round * 0.06, sp = spline([[cx(-1), cy(-1)], [x - wd * (0.55 + rd * 0.15), top + 6.5 - mc * 2 - rd * 2], [x, top + 0.5], [x + wd * (0.55 + rd * 0.15), top + 6.5 - mc * 2 - rd * 2], [cx(1), cy(1)], [x + (wd + 7 * (1 - V.round * 0.75)) * r2, lerp(cy(1), bot, 0.55)], [x + wd * 0.46, bot], [x, bot + 1.5], [x - wd * 0.46, bot], [x - (wd + 7 * (1 - V.round * 0.75)) * r2, lerp(cy(-1), bot, 0.55)]], true, 7), mp = pathOf(sp), rw = wd + 7;
  wash(mp, '#3a120e', 1); shadeG(mp, 0, top - 2, 0, lerp(top, bot, 0.7), '#120302', 0.9);
  ctx.save(); ctx.clip(mp);
  if (V.tongue || op > 0.36) { const ty = V.tongue === 2 ? top + 13 : bot + 1, tg = ctx.createRadialGradient(x - 5, ty - 4, 2, x, ty, rw * 0.8); tg.addColorStop(0, '#de8b8e'); tg.addColorStop(1, '#9c464f'); ctx.fillStyle = tg; ctx.beginPath(); ctx.ellipse(x, ty, rw * 0.58, 6 + op * 6, 0, 0, 6.2832); ctx.fill(); }
  if ((V.teeth && op < 0.62) || V.lip || mc > 0.6) { ctx.fillStyle = '#efe6d0'; ctx.beginPath(); for (let q = -3; q < 3; q++) ctx.rect(x + q * 4.8 + 0.4, top, 4.1, 5 + (V.lip ? 3 : 0)); ctx.fill(); }
  ctx.fillStyle = '#f6f0de'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * rw * 0.66, top); ctx.quadraticCurveTo(x + s * rw * 0.6, top + 9 + op * 3, x + s * rw * 0.53, top + 13 + op * 4 + ul); ctx.quadraticCurveTo(x + s * rw * 0.45, top + 8, x + s * rw * 0.42, top + 1); ctx.closePath(); ctx.fill(); }
  ctx.restore(); inkV(sp, 4, { side: 0.2, key: 58 });
}
const headV2 = head5;
head5 = function (o, E, V0, L, t, lx, ly) {
  if (o.v2) return headV2(o, E, V0, L, t, lx, ly);
  const V = V0, acc = o.speaking ? accAt(t) : 0, sac = o.noBlink ? 0 : 1, sn = Math.floor((t + 0.7) / 1.7), sr = rng(sn * 7 + 3), sx = (sr() - 0.5) * 0.16 * sac, sy = (sr() - 0.5) * 0.1 * sac; lx = clamp(lx + sx, -1, 1); ly = clamp(ly + sy, -1, 1);                    // микровзгляд раз в 1,7 с
  ctx.save(); ctx.translate(0, BODY3.dy + acc * 3.2); ctx.rotate(acc * 0.012 * (sn % 2 ? 1 : -1)); ctx.scale(BODY3.head / BODY3.kx, BODY3.head / BODY3.ky);
  const fx = lx * 14, fy = ly * 6, OF = OUTFIT[o.outfit] || OUTFIT.puffer, sd = L.side, mcv = clamp(E.mc || 0, -1, 1), chk = E.ch || 0, jaw = V.open * 20;
  const HD = HD3.map(([x, y]) => { const k = clamp((y - 30) / 80), w = 1 - Math.pow(Math.min(1, Math.abs(x) / 118), 2); return [x + (y < 0 ? fx * 0.15 : fx * 0.3) + Math.sign(x) * chk * 5 * clamp(1 - Math.abs(y - 30) / 40), y + jaw * k * w - V.press * 1.5 * k * w]; }), hp = pathOf(HD), bb = bbOf(HD), dir = (x, y) => Math.atan2(y - 14, (x - fx) * 1.15);
  if (OF.hat === 'furhood' && !o.noHat) hoodBack(t); if (HATBACK[OF.hat] && !o.noHat) HATBACK[OF.hat](t, o);
  wash(hp, TM.fur, 1);
  rGrad(hp, fx + sd * 40, -46, 6, 150, 'rgba(222,188,142,0.75)', 'rgba(222,188,142,0)'); rGrad(hp, sd * 46, -26, 92, 210, 'rgba(44,26,16,0)', 'rgba(44,26,16,0.92)');
  rGrad(hp, fx, 50, 8, 94, 'rgba(244,230,205,0.92)', 'rgba(244,230,205,0)'); for (const s of [-1, 1]) { rGrad(hp, fx * 0.6 + s * 92, 34, 4, 40, 'rgba(232,208,170,0.5)', 'rgba(232,208,170,0)'); rGrad(hp, fx * 0.5 + s * 76, 66, 4, 40, 'rgba(60,38,24,0.42)', 'rgba(60,38,24,0)'); }    // скула светлая, под ней тень — взрослое лицо
  furV(hp, bb, 300, dir, 15, TM.furD, 0.34, 1.7, 645); furV(hp, bb, 260, dir, 13, TM.furL, 0.5, 1.6, 646); furV(hp, bb, 60, dir, 17, '#fff3da', 0.4, 1.5, 647);
  const M = (P, w, a = 0.94) => brushV(P.map(([x, y]) => [x + fx * (y < -60 ? 0.85 : 1), y]), w, TM.furD, a);
  ctx.save(); ctx.clip(hp); M([[0, -72], [1, -84], [0, -106]], 11); for (const s of [-1, 1]) { M([[s * 15, -76], [s * 18, -88], [s * 23, -106]], 10); M([[s * 36, -80], [s * 42, -89], [s * 50, -100]], 9); M([[s * 74, -52], [s * 82, -60], [s * 94, -66]], 7.5, 0.75);
    M([[s * 78, -10], [s * 98, -8], [s * 132, 6]], 9.5); M([[s * 70, 15], [s * 98, 25], [s * 140, 44]], 10.5); M([[s * 74, 40], [s * 96, 54], [s * 124, 76]], 8.5, 0.85); M([[s * 62, 66], [s * 78, 80], [s * 92, 98]], 6.5, 0.7); } ctx.restore();
  inkV(HD, 4.4, { side: sd, key: 47 });
  for (const s of [-1, 1]) for (const [x0, y0, x1, y1] of [[90, 24, 150, 49], [98, 44, 147, 70], [78, 58, 136, 93], [66, 78, 101, 107], [46, 88, 72, 114]]) { const F_ = v => v + fx * 0.3 * s, B3 = (o1, w, c, a) => brushV([[s * F_(x0) , y0 + o1], [s * F_(lerp(x0, x1, 0.55) + 6), lerp(y0, y1, 0.42) + o1], [s * F_(x1 - 5), y1 - 3 + o1 * 0.4]], w, c, a, { peak: 0.45 }); B3(8, 3.6, TM.furD, 0.55); B3(1, 8, TM.furL, 0.42); B3(-8, 3, TM.furL, 0.5); B3(15, 2.4, TM.furL, 0.4); }
  { const RP = HD.filter(([x, y]) => (x - fx * 0.2) * sd > 40 && y < 8 && y > -60).sort((a, b) => a[1] - b[1]).map(([x, y]) => [x - sd * 4.5, y]); if (RP.length > 4) brushV(RP.filter((_, i) => i % 3 === 0), 5, L.rim, 0.7, { pow: 0.5 }); }
  if (!EARLESS.includes(OF.hat) || o.noHat) for (const s of [-1, 1]) ear3(s, fx, E, L, t);
  const nx = fx * 1.1, ny = 29 + fy - chk * 1.2 - (E.ul || 0) * 1.5, my = ny + 13;
  { const cy = 90 + jaw; rGrad(hp, fx, cy, 2, 34, 'rgba(250,242,226,0.95)', 'rgba(250,242,226,0)'); ctx.save(); ctx.clip(hp); furV(hp, [fx - 30, cy - 14, fx + 30, cy + 22], 40, () => 1.57, 11, '#fffaf0', 0.75, 1.5, 655); brushV([[fx - 17, cy + 8], [fx, cy + 15], [fx + 17, cy + 8]], 3.2, TM.furD, 0.4); ctx.restore(); }          // подбородок: светлый, без края
  for (const s of [-1, 1]) { const lift = -mcv * 3 - (s > 0 ? (E.ma || 0) * 2.5 : 0), P = ellPts(fx + s * (23 + Math.max(0, mcv) * 2.5 - V.round * 3), 40 + fy * 0.6 + lift, 33, 21, s * (0.2 - mcv * 0.06), 0, 28), pp = pathOf(P); ctx.save(); const cl = new Path2D(); cl.rect(-300, -300, 600, 300 + my + 6 + (V.open > 0.055 || E.mouth === 'grin' ? 0 : 30)); ctx.clip(cl); wash(pp, TM.cream, 1); rGrad(pp, fx + s * 21 + sd * 6, 32 + lift, 2, 32, 'rgba(255,255,250,0.85)', 'rgba(255,255,250,0)'); shadeG(pp, 0, 64, 0, 40, '#a98760', 0.5); furV(pp, bbOf(P), 22, () => 1.57 - s * 0.7, 8, TM.creamD, 0.8, 1.4, 650 + s); furV(pp, bbOf(P), 10, () => 1.57 - s * 0.7, 8, '#a9a296', 0.7, 1.4, 657 + s); ctx.restore();
    brushV([[fx + s * 49, 21 + lift], [fx + s * 58, 37 + lift], [fx + s * 49, 55 + lift]], 3.8, TM.furD, 0.55 + chk * 0.3);
    ctx.save(); ctx.fillStyle = '#4a3020'; ctx.globalAlpha *= 0.75; for (const [dx, dy] of [[18, 34], [28, 35], [38, 33], [22, 42], [33, 43]]) { ctx.beginPath(); ctx.arc(fx + s * dx, dy + fy * 0.6 + lift, 1.7, 0, 6.2832); ctx.fill(); } ctx.restore(); }
  mouth7(nx, my, V, E, t);
  ell(nx, ny - 20, 14, 27, { wash: TM.furL, washA: 0.5, line: false }); for (const s of [-1, 1]) brushV([[nx + s * 12, ny - 42], [nx + s * 15.5, ny - 22], [nx + s * 12.5, ny - 7]], 3.6, TM.furM, 0.7);
  { const N = spline([[nx - 16, ny - 5], [nx - 9, ny - 10], [nx, ny - 8], [nx + 9, ny - 10], [nx + 16, ny - 5], [nx + 9, ny + 5], [nx, ny + 11], [nx - 9, ny + 5]], true, 6), np = pathOf(N); wash(np, TM.nose, 1); shadeG(np, 0, ny + 12, 0, ny - 4, '#6e332f', 0.85); ctx.save(); ctx.fillStyle = '#3a1816'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(nx + s * 8, ny + 0.8, 3.8, 2.1, s * 0.55, 0, 6.2832); ctx.fill(); } ctx.fillStyle = 'rgba(255,246,240,0.8)'; ctx.beginPath(); ctx.ellipse(nx + sd * 4, ny - 5.4, 4.6, 1.9, sd * 0.1, 0, 6.2832); ctx.fill(); ctx.restore(); inkV(N, 3, { col: TM.noseD, side: sd, key: 57 }); }
  let bl = 0; if (!o.noBlink) for (const [p, off] of [[3.9, 0.4], [8.3, 2.1], [8.3, 1.82]]) { const q = (t + off) % p; if (q < 0.2) bl = Math.max(bl, q < 0.07 ? q / 0.07 : 1 - (q - 0.07) / 0.13); }
  for (const s of [-1, 1]) eye3(s, fx, fy, E, o, t, lx, ly, sm(bl), acc);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const w = Math.sin(t * 2.6 + k * 1.3) * 2.4 - V.open * 6 - chk * 5, P = [[s * (34 + k * 1.5) + fx, 40 + k * 4], [s * (98 + k * 5) + fx * 0.5, 30 + k * 13 + w * 0.5], [s * (178 - k * 6) + fx * 0.3, 44 + k * 24 + w]]; brushV(P.map(([x, y]) => [x + 1, y + 2.4]), 2.6, '#2a1a10', 0.35, { peak: 0.12 }); brushV(P, 3.4, TM.whisk, 0.98, { peak: 0.12 }); }
  if (o.sweat) { const yy = -60 + ((t * 60) % 36); ell(98, yy, 6, 9, { wash: '#bfe3ff', washA: 0.95, w: 1.8 }); }
  if (o.frost) for (let k = 0; k < 12; k++) { const r = rng(k + 3), x = (r() - 0.5) * 200, y = -70 + r() * 150; line([[x, y], [x + 4, y + 6]], { w: 2, col: '#ffffff', a: 0.9, pass2: false }); }
  hat5(OF.hat, t, o, fx, L, OF); ctx.restore();
};

/* ---------- тело: выше и шире, лапы остаются ровно в заданных точках */
const tomV2 = tom;
tom = function (o = {}) {
  if (o.v2) return tomV2(o);
  const { kx, ky } = BODY3, q = Object.assign({}, o, { x: 0, y: 0, s: 1, rot: 0, flip: false }), h = p => p && [p[0] / kx, p[1] / ky]; q.hand = h(o.hand); q.handF = h(o.handF); if (!o.hand) delete q.hand; if (!o.handF) delete q.handF; if (!o.vis) { const v = lipAt(o.t || 0); if (v) q.vis = v; } if (q.vis) q.vis = Object.assign({ press: 0 }, q.vis);
  const Lg = o.light || { side: 1, rim: '#ffe3a8' }; if (o.flip) q.light = { side: -Lg.side, rim: Lg.rim }; q.speaking = !o.vis;
  push(o.x || 0, o.y || 0, o.s || 1, o.rot || 0, o.flip ? -1 : 1); if (o.turn !== undefined) ctx.scale(Math.max(0.12, Math.abs(o.turn)), 1); ctx.scale(kx, ky); tomV2(q); pop();
};

/* ================================================================ ДЕЙСТВИЯ: Том работает с предметами и ходит по карте */
const SH3 = { near: [64 * BODY3.kx, -232 * BODY3.ky], far: [-64 * BODY3.kx, -232 * BODY3.ky] }, ARM3 = 128;
/* лапа тянется к точке кадра (X, Y): считает локальную цель, не растягивает руку, наклоняет корпус и переводит взгляд; k 0→1 — насколько дотянулся */
function reachTo(P, X, Y, k = 1, o = {}) {
  const s = P.s || 1, f = P.flip ? -1 : 1, rest = o.far ? [-84, -150] : [84, -150], sh = o.far ? SH3.far : SH3.near, tx = (X - P.x) / s * f, ty = (Y - P.y) / s, d = Math.hypot(tx - sh[0], ty - sh[1]), c = d > ARM3 ? ARM3 / d : 1, T = [sh[0] + (tx - sh[0]) * c, sh[1] + (ty - sh[1]) * c], e = sm(clamp(k)), H = [lerp(rest[0], T[0], e), lerp(rest[1], T[1], e)];
  P[o.far ? 'handF' : 'hand'] = H; if (o.both) { const g = o.gap ?? 44; P.handF = [lerp(-84, clamp(T[0] - g, -170, 40), e), lerp(-150, T[1] + (o.dy || 6), e)]; }
  if (!o.noLean) P.rot = (P.rot || 0) + clamp((d - ARM3) / 500, 0, 0.12) * Math.sign(X - P.x) * e; if (!o.noLook) { const a = Math.atan2(ty + 380, tx); P.look = [lerp((P.look || [0, 0])[0], Math.cos(a) * 0.85, e), lerp((P.look || [0, 0])[1], clamp(Math.sin(a) * 0.9, -0.8, 0.9), e)]; }
  P.reach = [P.x + H[0] * s * f, P.y + H[1] * s]; return P;                                                              // reach — где лапа на самом деле: туда и рисовать предмет
}
/* путь ногами: ключи [[t, x, y], …]; шаг привязан к пройденному расстоянию (лапы не скользят), разворот за 0,18 с, наклон вперёд, приседание на остановке */
function walkPath(P, t, K, o = {}) {
  const s = P.s || 1, stride = (o.stride || 62) * s; let D = 0, x = K[0][1], y = K[0][2], dir = 0, mv = 0, tTurn = -9, last = 0, stop = -9;
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]), dx = Math.sign(b[1] - a[1]); if (t < a[0]) break; if (L > 2 && dx && dx !== last) { if (last) tTurn = a[0]; last = dx; }
    const k = clamp((t - a[0]) / Math.max(0.01, b[0] - a[0])), e = k < 0.12 ? k * k / 0.2112 : k > 0.88 ? 1 - (1 - k) * (1 - k) / 0.2112 : (k - 0.06) / 0.88; D += L * clamp(e); x = lerp(a[1], b[1], clamp(e)); y = lerp(a[2], b[2], clamp(e)); mv = k < 1 && L > 2 ? Math.min(1, k * 8, (1 - k) * 8) : 0; dir = dx; if (k >= 1) stop = b[0]; }
  P.x = x; P.y = y; if (mv > 0.02) { P.walk = D / stride * Math.PI; P.rot = (P.rot || 0) + 0.045 * dir * mv; } const f = last < 0; if (!o.noFlip) P.flip = f; const tq = (t - tTurn) / 0.18; if (tq < 1 && tq >= 0) { P.turn = Math.abs(Math.cos(tq * Math.PI)); if (tq < 0.5) P.flip = !f; }
  const st = t - stop; if (mv === 0 && st >= 0 && st < 0.24) P.squash = (P.squash || 0) + Math.sin(st / 0.24 * Math.PI) * 0.1; P.moving = mv; P.dist = D; return P;
}
/* следы лап за Томом по тому же пути */
function pawTrail(t, K, o = {}) {
  const gap = o.gap || 54, col = o.col || '#3a2416'; let n = 0; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]); if (L < 2 || t < a[0]) continue; const ang = Math.atan2(b[2] - a[2], b[1] - a[1]), N = Math.floor(L / gap);
    for (let j = 0; j < N; j++, n++) { const q = (j + 0.3) / N, tt = lerp(a[0], b[0], 0.06 + q * 0.88) + 0.12; if (t < tt) break; const s = n % 2 ? 1 : -1, x = lerp(a[1], b[1], q) - Math.sin(ang) * s * 13, y = lerp(a[2], b[2], q) + Math.cos(ang) * s * 9; ctx.save(); ctx.translate(x, y); ctx.rotate(ang + 1.57); ctx.scale(1, 0.8); ctx.globalAlpha = (o.a || 0.5) * clamp((t - tt) / 0.1) * (o.fade ? clamp(1 - (t - tt) / o.fade) : 1); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 4, 8, 6.5, 0, 0, 6.3); ctx.fill(); for (const [dx, dy] of [[-8, -4], [-3, -9], [3, -9], [8, -4]]) { ctx.beginPath(); ctx.arc(dx, dy, 3, 0, 6.3); ctx.fill(); } ctx.restore(); } }
}
