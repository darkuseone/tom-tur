/* Выпуск 044 — Баку. Сцены (эпохи), годы и подписи, реестры для миров. Загружается после engine/core.js, до tom.js и миров.
   Все времена — от реплик (VO/VD из data.js). Каждый мир-файл w_*.js регистрирует свою сцену:
     DIR[name] = { outfit, light, grade, act(), pose(t,u,base), cam(), hud?(t) }   — режиссура сцены (см. direct.js)
     WORLD[name] = (t, u, cat) => {...}                                               — рисование мира, cat() рисует Тома
     TRANS_IN[name] = { a, b, fx(k, t, A, B), holdA?, runA? }                        — переход В эту сцену (A — прошлая, B — эта)
     EV.*, SHAKES.push(...), KEYW.push(...)                                          — события, тряски, ключевые слова субтитров */
const SUBTITLE = 'Баку сквозь время';
const SAT = 1.1;
const BLOOM = 0.12;                                        // свечение только самых ярких мест (12.11.2026: 0.3 давало ореол и мыло); 0 — выключить
const JUICE = 0.2;                                         // «сочность» итогового кадра: +контраст и насыщенность (владелец 12.11.2026)
const PROGRESS = true;                                    // точки «эпоха n/N» вместо шкалы 450 млн лет (для короткой истории; для геологии — убрать)
const QUESTION = { q: 'ОТКУДА ДЕНЬГИ НОБЕЛЕВКИ?', a: '12 % — НЕФТЬ БАКУ', at: () => EV.answer };
const CHAPTERS = { fire: ['ГЛАВА 1', 'ОГОНЬ'], nobel: ['ГЛАВА 2', 'НОБЕЛИ'], answer: ['ОТВЕТ', 'ПРИ ЧЁМ ПРЕМИЯ?'] };   // плашка открытой петли до ответа (core.js qchip)                                          // насыщенность итогового кадра (владелец 18.10.2026: на ~10 % цветастее)
const HOOK_LINES = ['НОБЕЛЕВКА', 'НА НЕФТИ?!'];   // текст-хук первых ~2.4 с
const YR = { hook: ['2026', 'НОБЕЛЕВКА'], tunnel: ['', ''], fire: ['1700-е', 'ХРАМ ОГНЯ'], well: ['1846', 'ПЕРВАЯ СКВАЖИНА'], nobel: ['1870-е', 'БРАТЬЯ НОБЕЛЬ'], boom: ['1901', 'НЕФТЯНОЙ БУМ'], war: ['1941', 'НЕФТЬ ФРОНТУ'], rocks: ['1949', 'НЕФТЯНЫЕ КАМНИ'], answer: ['1895', 'ЗАВЕЩАНИЕ НОБЕЛЯ'], today: ['2026', 'БАКУ'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(4.5, LE('h1') - 0.1), portal: LS('x1') + 0.4 };
const SHAKES = [];
const YEARS = { hook: 2026, fire: 1700, well: 1846, nobel: 1873, boom: 1901, war: 1941, rocks: 1949, answer: 1895, today: 2026 };
const KEYW = ['время!', 'город', 'отмотаем!'];
const DIR = {}, WORLD = {}, TRANS_IN = {};
/* WT('c2', 'московский') — время начала субтитра-фрагмента со словом (без ударений, без учёта регистра и знаков); для синхронизации действий со словами */
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
