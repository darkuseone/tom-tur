/* Режиссура (каркас 002; L01 — кадр 16:9: центр W/2,H/2, Том по умолчанию справа, HUD длинного — engine/long.js). Конкретику каждой сцены задают миры через DIR[name] (см. scenes.js):
   outfit — костюм Тома (OUTFIT в tom.js), light {side, rim}, grade [цвет, сила], act() → [[t, эмоция], ...],
   pose(t, u, base) → объект для tom(), cam() → ключи камеры [[t, x, y, z, ease]] ('x' — экспо-провал), hud(t) — доп. надписи. */
const D_ = name => DIR[name] || {};
const ACTK = {}, CAMK = {};
function initDir() { SC.forEach(s => { const d = D_(s[0]); ACTK[s[0]] = d.act ? d.act() : [[s[1], 'talk']]; CAMK[s[0]] = d.cam ? d.cam() : [[s[1], W / 2, H / 2, 0]]; }); }
function actAt(name, t) {
  const K_ = ACTK[name] || [[0, 'neutral']]; let i = 0; while (i < K_.length - 1 && t >= K_[i + 1][0]) i++;
  const cur = K_[i], prev = i > 0 ? K_[i - 1] : cur, k = clamp((t - cur[0]) / 0.16), pop = i > 0 && t - cur[0] < 0.22 ? 0.09 * (1 - (t - cur[0]) / 0.22) : 0;
  return { expr: prev[1], expr2: cur[1], ek: i > 0 ? sm(k) : 1, pop };
}
function catPose(name, t, u) {
  const d = D_(name), A = actAt(name, t);
  const base = { t, x: 1340, y: 930, s: 0.95, expr: A.expr, expr2: A.expr2, ek: A.ek, squash: A.pop, look: [0.2, 0], light: d.light || { side: 1, rim: '#ffe3a8' }, outfit: d.outfit || 'detective', A };
  return d.pose ? d.pose(t, u, base) || base : base;
}
function catFor(name, t, u) { return () => { const P = catPose(name, t, u); tom(P); if (D_(name).afterCat) D_(name).afterCat(t, u, P); }; }
function camKeys(keys, t) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3] };
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) { const u = clamp((t - a[0]) / Math.max(1e-3, b[0] - a[0])), k = b[4] === 'x' ? 1 - Math.pow(2, -10 * u) : sm(u); return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z: lerp(a[3], b[3], k) }; } }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3] };
}
function camFor(name, t) {
  const c = camKeys(CAMK[name] || [[0, W / 2, H / 2, 0]], t);
  return c;                                                        // автотолчка зума на словах нет (CLAUDE.md §4)
}
function placeholderWorld(name) { return (t, u, cat) => { lay(40, () => vgrad(-800, 2600, ['#2a2a3a', '#5a4a3a'])); lay(1, () => { txt(name, W / 2, H / 2, 120, { col: '#f6e7c8', font: 'Osw' }); cat(); }); }; }
let CAMV = 0;
function drawScene(i, t) {
  const name = SC[i][0], u = t - SC[i][1];
  CAM = camFor(name, t); const prev = camFor(name, t - 1 / 24); CAMV = Math.max(CAMV, Math.abs(CAM.z - prev.z) * 24 + Math.hypot(CAM.x - prev.x, CAM.y - prev.y) * 24 / 2500);
  const sh = shakeAmt(t), r = rng(hsh(FRAME, 99));
  screenFill('#1c130e', 1); push((r() - 0.5) * sh, (r() - 0.5) * sh, 1);
  (WORLD[name] || placeholderWorld(name))(t, u, catFor(name, t, u));
  pop();
}
initDir();
const TRANS = SC.filter(s => TRANS_IN[s[0]]).map(s => Object.assign({ t: s[1] }, TRANS_IN[s[0]]));
function frame(t) {
  CAMV = 0;
  if (typeof COVER_ON !== 'undefined' && COVER_ON) return drawCover();
  const tr = TRANS.find(q => t >= q.t - q.a && t < q.t + q.b);
  if (tr) {
    const iB = sceneAt(tr.t + 0.001), iA = iB - 1;
    renderTo(BUF[0], () => drawScene(iA, tr.holdA ? Math.min(t, tr.t - 0.001) : t < tr.t ? t : tr.t - 0.001 + (t - tr.t) * (tr.runA ?? 0)));
    renderTo(BUF[1], () => drawScene(iB, Math.max(t, tr.t)));
    const k = clamp((t - (tr.t - tr.a)) / (tr.a + tr.b));
    tr.fx(k, t, BUF[0], BUF[1]);
  } else drawScene(sceneAt(t), t);
  if (CAMV > 0.9) {                                                   // линии скорости при «провале» камеры
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); S = 1; const a = clamp((CAMV - 0.9) / 3), r = rng(hsh(FRAME, 61));
    for (let i = 0; i < 46; i++) { const ang = r() * 6.283, d0 = 300 + r() * 300, d1 = d0 + 300 + r() * 700; pencil([[W / 2 + Math.cos(ang) * d0 * 1.5, H / 2 + Math.sin(ang) * d0], [W / 2 + Math.cos(ang) * d1 * 1.5, H / 2 + Math.sin(ang) * d1]], { w: 2 + r() * 3, col: i % 3 ? '#fff6e0' : '#1a120c', a: 0.55 * a, pass2: false, gap: false }); }
    ctx.restore(); }
}
function hudFrame(t) {
  const name = SC[sceneAt(t)][0];
  if (D_(name).hud) D_(name).hud(t);
  hudL(t); if (typeof pinsL === "function") pinsL(t);
}
function grade(name, o2) {                                         // цветокор на итоговом кадре: насыщенность (SAT из scenes.js, с 004 — 1.1) + тон + виньетка
  if (typeof SAT !== 'undefined' && SAT !== 1) { o2.save(); o2.globalCompositeOperation = 'copy'; o2.filter = `saturate(${SAT})`; o2.drawImage(o2.canvas, 0, 0); o2.restore(); }
  const [c, a] = D_(name).grade || ['#000000', 0];
  o2.save(); o2.globalCompositeOperation = 'soft-light'; o2.globalAlpha = a; o2.fillStyle = c; o2.fillRect(0, 0, W, H);
  o2.globalCompositeOperation = 'multiply'; o2.globalAlpha = 1; const v = o2.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(120,100,90,1)'); o2.fillStyle = v; o2.fillRect(0, 0, W, H);
  o2.restore();
}

let COVER_ON = false;   // L01: обложки делаются отдельно (1280×720), первым кадром в ролик не ставятся (владелец 19.12.2026)
