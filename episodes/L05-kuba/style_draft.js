const GP = (lo, la) => [960 + (lo + 81.6) * 118, 560 - (la - 24.3) * 128];
const CUB = [[-84.95,21.87],[-84.4,22.35],[-83.9,22.72],[-83.2,22.98],[-82.4,23.17],[-81.5,23.17],[-80.6,23.05],[-79.7,22.77],[-78.7,22.4],[-77.6,21.9],[-76.6,21.22],[-75.7,21.1],[-74.9,20.65],[-74.15,20.25],[-74.9,20.0],[-75.15,19.95],[-76.2,19.98],[-77.7,19.86],[-77.1,20.4],[-77.95,20.75],[-78.6,21.35],[-79.6,21.65],[-80.5,22.0],[-81.3,22.12],[-81.9,22.3],[-82.8,22.62],[-83.5,22.2],[-84.2,22.02],[-84.6,21.82]].map(p => GP(...p));
const FLO = [[-92,30.1],[-89.4,30.2],[-87,30.4],[-85.3,29.7],[-84,30.1],[-82.8,29.1],[-82.75,27.8],[-81.9,26.4],[-81.1,25.15],[-80.4,25.2],[-80.05,26.8],[-80.6,28.4],[-81.4,30.4],[-81,33],[-92,33]].map(p => GP(...p));
const YUC = [[-93,18.4],[-91.5,18.5],[-90.7,19.4],[-90.4,20.9],[-88.5,21.5],[-87.05,21.5],[-87.5,20.2],[-87.8,18.3],[-88.3,16],[-93,15]].map(p => GP(...p));
const NK = '#2a1410';
function gkey(x, y, s, r, tag) { push(x, y, s, r); const G = '#f2b422';
  for (const [a, w] of [[0, 1]]) { rect(-22, 60, 44, 380, { wash: G, washA: 1, w: 9, col: NK }); poly([[22, 330], [120, 330], [120, 372], [84, 372], [84, 392], [120, 392], [120, 436], [22, 436]], { wash: G, washA: 1, w: 9, col: NK });
    ell(0, -40, 128, 122, { wash: G, washA: 1, w: 10, col: NK }); ell(0, -40, 66, 62, { wash: '#0f8f98', washA: 1, w: 9, col: NK }); for (const q of [84, 124]) rect(-36, q, 72, 24, { wash: '#ffd75a', washA: 1, w: 7, col: NK }); }
  pencil([[-12, 170], [-12, 400]], { w: 7, col: '#fff2b0', pass2: false }); pencil(spline([[-96, -70], [-60, -128], [0, -146]], false, 6), { w: 12, col: '#fff2b0', pass2: false }); pencil([[13, 170], [13, 424]], { w: 6, col: '#b8730e', pass2: false }); pop(); }
function rays2(cx, cy, a, b, n = 18) { const g = ctx.createRadialGradient(cx, cy, 60, cx, cy, 1400); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-600, -600, 3200, 2400); ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const q = i / n * 6.283 + 0.1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(q) * 2600, cy + Math.sin(q) * 2600); ctx.lineTo(cx + Math.cos(q + 0.16) * 2600, cy + Math.sin(q + 0.16) * 2600); ctx.fill(); } ctx.restore(); }
function palm(x, y, s, f = 1) { push(x, y, s, 0, f); blob([[-26, 0], [-10, -200], [26, -420], [58, -416], [30, -200], [28, 0]], { wash: '#b0683a', washA: 1, w: 8, col: NK }); for (let i = 1; i < 9; i++) pencil([[-18 + i * 5, -i * 45], [28 + i * 3, -i * 45 - 8]], { w: 5, col: NK }); for (const q of [-2.9, -2.4, -1.9, -1.3, -0.75, -0.3]) { const c = Math.cos(q), d = Math.sin(q); blob([[42, -418], [42 + c * 130 - d * 34, -418 + d * 130 + c * 34 - 20], [42 + c * 300, -418 + d * 260 + 70], [42 + c * 130 + d * 30, -418 + d * 130 - c * 30 + 34]], { wash: q < -1.5 ? '#1e9a5a' : '#34b86a', washA: 1, w: 7, col: NK }); } pop(); }
function lobbyF(t) {
  rays2(1240, 420, '#ffcf6a', '#e8623e');
  palm(60, 1010, 1.25); palm(1850, 1000, 1.35, -1);
  rect(620, 90, 1130, 590, { wash: '#7a3a1e', washA: 1, w: 12, col: NK }); rect(652, 122, 1066, 526, { wash: '#a85a2c', washA: 1, w: 8, col: NK }); for (let i = 0; i < 6; i++) pencil([[660, 200 + i * 80], [1710, 194 + i * 80]], { w: 4, col: '#7a3a1e', a: 0.7 });
  const T = [['ИСПАНИЯ', '#f0b030', '1511–1899'], ['США', '#3a78c8', '1899–1959'], ['МОСКВА', '#d8402e', '1960–1991'], ['КУБИНЦЫ', '#1f9a8a', '…']];
  T.forEach(([n, c, y], i) => { const x = 790 + i * 262; rect(x - 112, 160, 224, 96, { wash: c, washA: 1, w: 9, col: NK }); txt(n, x, 197, 40, { font: 'Osw', col: '#fff6e0', a: 1 }); txt(y, x, 234, 25, { font: 'Osw', col: '#fff6e0', a: 1 }); pencil(spline([[x, 262], [x + 3, 292], [x + 22, 300], [x + 28, 284]], false, 6), { w: 12, col: NK, pass2: false }); if (i !== 3 && i !== 1) return; });
  gkey(1068, 384, 0.72, 0.05);
  txt('ОТЕЛЬ «КУБА»', 1185, 46, 66, { font: 'Osw', col: '#fff6e0', a: 1 });
  rect(-60, 800, 2060, 340, { wash: '#137f88', washA: 1, w: 13, col: NK }); rect(-60, 756, 2060, 66, { wash: '#f2d9a0', washA: 1, w: 12, col: NK }); for (let i = 0; i < 9; i++) rect(20 + i * 220, 860, 170, 260, { wash: '#1a9aa2', washA: 1, w: 8, col: NK });
  push(1560, 752, 1.5); ell(0, 0, 86, 16, { wash: '#8a4a1e', washA: 1, w: 7, col: NK }); blob([[-66, -6], [-58, -52], [0, -80], [58, -52], [66, -6]], { wash: '#ffd24a', washA: 1, w: 8, col: NK }); ell(0, -88, 14, 11, { wash: '#ffd24a', washA: 1, w: 6, col: NK }); pencil(spline([[-42, -26], [-34, -48], [-12, -62]], false, 5), { w: 8, col: '#fff6d0', pass2: false }); pop();
  push(1130, 756, 1.25, -0.02); poly([[-170, 0], [0, 10], [170, 0], [186, -34], [0, -22], [-186, -34]], { wash: '#fff3d6', washA: 1, w: 7, col: NK }); pop();
}
function mapF(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#2ec4c6'); g.addColorStop(1, '#0c7f9a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 2600, 1800);
  for (let i = 0; i < 26; i++) { const r = rng(i + 5), x = r() * 1920, y = r() * 1080; pencil(spline([[x, y], [x + 30, y - 12], [x + 60, y], [x + 90, y - 12]], false, 5), { w: 5, col: '#c8f6f0', a: 0.55, pass2: false }); }
  const C_ = { 'United States of America': ['#3a78c8', '#23508c'], Mexico: ['#5ab04a', '#2f7a2c'], Guatemala: ['#8cc04a', '#4f7a2c'], Belize: ['#d8b040', '#8a6a1c'], Honduras: ['#c88a4a', '#8a5a2c'], 'The Bahamas': ['#ffd25a', '#a87a1c'], Jamaica: ['#8cc04a', '#4f7a2c'], Haiti: ['#c86aa0', '#7a3a62'], 'Dominican Republic': ['#e0904a', '#8a5a2c'], Cuba: ['#f0503a', '#9a2a1c'] };
  for (const n in C_) for (const q of CARIB[n] || []) { const P = q.map(p => GP(...p)).filter(([x, y]) => x > -900 && x < 2800 && y > -1500 && y < 2300); if (P.length < 4) continue; const big = Math.max(...P.map(p => p[0])) - Math.min(...P.map(p => p[0])) > 60; if (big) shape(P.map(([x, y]) => [x + 7, y + 20]), { wash: C_[n][1], washA: 1, w: 5, col: NK }); shape(P, { wash: C_[n][0], washA: 1, w: big ? 8 : 4, col: NK }); }
  const a = GP(-81.8, 24.55), b = GP(-82.0, 23.2); for (const q of [a, b]) ell(q[0], q[1], 13, 13, { wash: '#ffd24a', washA: 1, w: 6, col: NK });
  pencil([a, b], { w: 9, col: '#fff6e0', taper: false }); push((a[0] + b[0]) / 2 + 175, (a[1] + b[1]) / 2, 1, 0.02); rect(-150, -50, 300, 100, { wash: '#fff3d6', washA: 1, w: 9, col: NK }); txt('150 КМ', 0, 4, 76, { font: 'Osw', col: '#e0301e', a: 1 }); pop();
  txt('ФЛОРИДА', 965, 60, 58, { font: 'Osw', col: '#fff6e0', a: 1, rot: 0.02 }); txt('КУБА', 1235, 822, 60, { font: 'Osw', col: '#fff6e0', a: 1, rot: 0.36 }); txt('ЮКАТАН', 215, 990, 50, { font: 'Osw', col: '#fff6e0', a: 1 });
  gkey(420, 560, 0.86, -1.13);
}
let MODE = 0; const L_ = { side: 1, rim: '#ffd98a' };
hudL = () => {}; if (typeof hud === 'function') hud = () => {}; frame = function (t) { CAM = { x: 960, y: 540, z: 0 }; MODE = t < 10 ? 0 : 1;
  if (!MODE) { lobbyF(t); tom({ t: 2.4, x: 330, y: 1010, s: 1.36, expr: 'smug', expr2: 'smug', ek: 1, look: [0.7, -0.2], light: L_, outfit: 'krupye', hand: [122, -292], point: true }); ctx.save(); ctx.beginPath(); ctx.rect(-10, 772, 1940, 400); ctx.clip(); rect(-60, 800, 2060, 340, { wash: '#137f88', washA: 1, w: 13, col: NK }); rect(-60, 756, 2060, 66, { wash: '#f2d9a0', washA: 1, w: 12, col: NK }); for (let i = 0; i < 9; i++) rect(20 + i * 220, 860, 170, 260, { wash: '#1a9aa2', washA: 1, w: 8, col: NK }); ctx.restore(); }
  else { mapF(t); tom({ t: 5.1, x: 1660, y: 1150, s: 1.12, expr: 'talk', expr2: 'talk', ek: 1, look: [-0.8, -0.2], light: { side: -1, rim: '#fff0c0' }, outfit: 'krupye', flip: true, hand: [110, -290], point: true }); }
};
