/* L04 «История США» — длинный 16:9. Главы, годы, штампы, субтитры. HUD — engine/long.js (hudL). */
const SUBTITLE = 'История США';
const SAT = 1.1, BLOOM = 0.12, JUICE = 0.2;
const TL_RANGE = [1900, 2000], TL_TICKS = [1900, 1950, 2000];              // TODO лента времени
const CHAPTERS = { /* сцена: ['ГЛАВА 1', 'НАЗВАНИЕ'] */ };
const YR = { hook: ['', ''], sting: ['', ''], unwind: ['', ''], /* сцена: ['ГОД', 'МЕСТО'] */ mgm: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = {}, SHAKES = [], DIR = {}, WORLD = {}, TRANS_IN = {};
const YEARS = { /* сцена: год для ленты */ };
const nrm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^а-яa-z0-9-]/g, '');
const KEYR = /^(todo)/;                                                     // слова, которые подсвечиваются в субтитрах
const KEYW = [...new Set(CAPS.flatMap(c => c.words).filter(w => KEYR.test(nrm(w))))];
const WT = (k, w) => { const c = CAPS.find(c => c.key === k && c.words.some(x => nrm(x) === nrm(w))) || CAPS.find(c => c.key === k && c.words.some(x => nrm(x).startsWith(nrm(w)))); if (!c) { console.warn('WT?', k, w); return LS(k); }
  const j = Math.max(0, c.words.findIndex(x => nrm(x).startsWith(nrm(w)))); if (c.wt) { const sp = c.words.slice(0, j + 1).filter(x => /[\p{L}\p{N}]/u.test(x)).length - 1; if (c.wt[sp] !== undefined) return c.wt[sp]; } let n = 0, tot = 0; c.words.forEach((q, i) => { tot += q.length + 1; if (i < j) n += q.length + 1; }); return c.t0 + (c.t1 - c.t0) * n / tot; };
const STAMPS = [];                                                            // [время, 'ФАКТ' | 'СЛУХ' | 'ЛЕГЕНДА' | 'ОЦЕНКИ', x, y]
const PINS = [], PINXY = {};                                                  // булавки — только для стиля «расследование»; иначе оставить пустыми
