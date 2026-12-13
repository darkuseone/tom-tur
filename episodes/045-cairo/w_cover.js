/* Обложка 045: Сфинкс без носа, Том в худи CAIRO в шоке, текст-хук «НОС ОТСТРЕЛИЛ НАПОЛЕОН?!». */
const COVER = { scene: 'hook', t: 3.0, cam: { x: 560, y: 1020, z: 0.04 }, pose: { expr: 'shock', expr2: 'shock', ek: 1, point: true, look: [0.6, -0.5] },
  title: [['НОС ОТСТРЕЛИЛ', '#f6ecd6'], ['НАПОЛЕОН?!', '#ff9a3a']], size: 150, ty: 400, badge: 'КАИР', sub: '4500 лет · история за 60 секунд' };

// бейдж-нить «СФИНКСУ ≈ N ЛЕТ» в HUD каждой эпохи
Object.keys(CA_AGE).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); caBadge(t, n); }; });
