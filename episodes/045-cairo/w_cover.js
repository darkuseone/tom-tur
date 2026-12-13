/* Обложка: Том в ключевой локации + крупный текст-хук. */
const COVER = { scene: 'hook', t: 2.0, cam: { x: 540, y: 900, z: 0.1 }, pose: { expr: 'shock', expr2: 'shock', ek: 1 },
  title: [['TODO', '#f6ecd6'], ['TODO?!', '#e8a33c']], size: 190, ty: 360, badge: 'КАИР', sub: 'история за 60 секунд' };

// бейдж-нить «СФИНКСУ ≈ N ЛЕТ» в HUD каждой эпохи
Object.keys(CA_AGE).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); caBadge(t, n); }; });
