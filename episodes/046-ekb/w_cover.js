/* Обложка: зимняя Плотинка хука, Том в шоке показывает вверх; текст — «ЕКАТЕРИНА II? / МИМО!». */
const COVER = { scene: 'hook', t: 2.4, cam: { x: 560, y: 1000, z: 0.04 }, pose: { expr: 'shock', expr2: 'shock', ek: 1, point: true, look: [0.6, -0.5] },
  title: [['ЕКАТЕРИНА II?', '#f6ecd6'], ['МИМО!', '#ff5a3a']], size: 165, ty: 400, badge: 'ЕКАТЕРИНБУРГ', sub: '300 лет · история за 60 секунд' };
// Сквозная нить: бейдж «ИМЯ ГОРОДА» в каждой эпохе (СВЕРДЛОВСК с 1924 по 1991)
Object.keys(EK_NAME).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); ekBadge(t, n); }; });
