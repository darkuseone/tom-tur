/* L05 «Куба» — длинный 16:9. Главы, годы, штампы, субтитры. HUD — engine/long.js (hudL). */
const SUBTITLE = 'Куба';
const SAT = 1.1, BLOOM = 0.12, JUICE = 0.2;
const TL_RANGE = [1840, 2030], TL_TICKS = [1850, 1900, 1950, 2000];
const CHAPTERS = { polk: ['ГЛАВА 1', 'СОСЕД У ДВЕРИ'], platt: ['ГЛАВА 2', 'МЕЛКИЙ ШРИФТ'], nacional: ['ГЛАВА 3', 'ЛЮКС ДЛЯ МАФИИ'], granma: ['ГЛАВА 4', 'НОВЫЙ ХОЗЯИН'], planes: ['ГЛАВА 5', 'ЗАЛИВ СВИНЕЙ'], anadyr: ['ГЛАВА 6', 'ТРИНАДЦАТЬ ДНЕЙ'], sugar: ['ГЛАВА 7', 'КТО ПЛАТИТ'], thaw: ['ГЛАВА 8', 'СВЕТ ГАСНЕТ'], answer: ['ГЛАВА 9', 'У КОГО КЛЮЧ'] };
const YR = { hook: ['', ''], sting: ['', ''], lobby: ['', ''], unwind: ['', ''], polk: ['1848', 'КУБА — ИСПАНСКАЯ'], maine: ['1898', 'ГАВАНА, ГАВАНЬ'], coal: ['1976', 'РАСЧЁТ РИКОВЕРА'], paris98: ['1898', 'ПАРИЖ'], platt: ['1902', 'ПОПРАВКА ПЛАТТА'], gitmo: ['1903', 'ГУАНТАНАМО'], nacional: ['1946', 'ОТЕЛЬ «НАСЬОНАЛЬ»'], batista: ['1952', 'ПЕРЕВОРОТ'], granma: ['1956', 'ЯХТА «ГРАНМА»'], hilton: ['1959', 'ГАВАНА, «ХИЛТОН»'], quarrel: ['1960', 'ССОРА'], planes: ['1961', 'АПРЕЛЬ'], pigs: ['1961', 'ЗАЛИВ СВИНЕЙ'], cigars: ['1962', 'ВАШИНГТОН'], anadyr: ['1962', 'ОПЕРАЦИЯ «АНАДЫРЬ»'], sub: ['1962', '27 ОКТЯБРЯ'], deal62: ['1962', 'СДЕЛКА'], sugar: ['1985', 'САХАР И НЕФТЬ'], school: ['1961', 'ШКОЛА И ЗАМОК'], raft: ['1994', 'ПРОЛИВ'], thaw: ['2016', 'ОТТЕПЕЛЬ'], july11: ['2021', '11 ИЮЛЯ'], dark: ['2026', 'БЕЗ СВЕТА'], strike: ['2026', '28 ДЕКАБРЯ'], answer: ['', ''], mgm: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = {}, SHAKES = [], DIR = {}, WORLD = {}, TRANS_IN = {};
const YEARS = {}; Object.keys(YR).forEach(k => { if (YR[k][0]) YEARS[k] = +YR[k][0]; });
const nrm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^а-яa-z0-9-]/g, '');
const KEYR = /^(ключ|ключа|ключ|дрон|ложь|флорид|сто$|пятьдесят$|километр|миллион|испани|взрыва|мина|уголь|позвали|американск|вмешаться|гуантанамо|чек|мафии|лучано|синатр|батист|кастро|нефть|собственн|брелок|восемьдесят$|выбор|расстрел|москва|цру|плену|сигар|эмбарго|ракет|торпед|архипов|нет$|опять|одиннадцать|одна$|плотах|миллиона|света|санкции|повод|дверь|кубинцы|подпишись)/;       // слова, которые подсвечиваются в субтитрах
const KEYW = [...new Set(CAPS.flatMap(c => c.words).filter(w => KEYR.test(nrm(w))))];
const WT = (k, w) => { const c = CAPS.find(c => c.key === k && c.words.some(x => nrm(x) === nrm(w))) || CAPS.find(c => c.key === k && c.words.some(x => nrm(x).startsWith(nrm(w)))); if (!c) { console.warn('WT?', k, w); return LS(k); }
  const j = Math.max(0, c.words.findIndex(x => nrm(x).startsWith(nrm(w)))); if (c.wt) { const sp = c.words.slice(0, j + 1).filter(x => /[\p{L}\p{N}]/u.test(x)).length - 1; if (c.wt[sp] !== undefined) return c.wt[sp]; } let n = 0, tot = 0; c.words.forEach((q, i) => { tot += q.length + 1; if (i < j) n += q.length + 1; }); return c.t0 + (c.t1 - c.t0) * n / tot; };
const STAMPS = [];                                                            // [время, 'ФАКТ' | 'СЛУХ' | 'ЛЕГЕНДА' | 'ОЦЕНКИ', x, y]
const PINS = [], PINXY = {};                                                  // булавки — только для стиля «расследование»; иначе оставить пустыми
