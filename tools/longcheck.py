"""Ворота речи длинного ролика (владелец, 31.12.2026: «тараторит, голова закипела»; «США» говорить по-разному).
  python3 tools/longcheck.py <эп>
Сценарий (по lines.json, до озвучки): имена стран не повторяются одним словом. Паузы (после build_data.py): есть где выдохнуть, но без провалов."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) < 2: sys.exit(__doc__)
ep = sys.argv[1]; d = ROOT / 'episodes' / ep; L = json.load(open(d / 'lines.json')); E = json.load(open(d / 'episode.json')); bad = []
S = [(k, re.sub(r'\[.*?\]', '', v).replace('\u0301', '')) for k, v in L.items()]
NAMES = {'США': [r'\bСША\b', r'\bШтат(?:ы|ов|ам|ами|ах)\b|дяд\w* Сэм\w*|Вашингтон\w*|Бел\w+ дом\w*|Пентагон\w*|Кока-Кол\w*|янки|заокеан\w+|Америк\w+'],
         'СССР': [r'\bСССР\b|Советск\w+ Союз\w*', r'\bСоюз(?:а|у|ом|е)?\b(?<!Советский Союз)|Москв\w+|Кремл\w+|Страна Советов|советск\w+']}
for n, (a, b) in NAMES.items():
    A = [k for k, t in S for _ in re.findall(a, t)]; B = sum(len(re.findall(b, t)) for _, t in S)
    if len(A) + B < 3: continue
    print(f'{n}: прямо {len(A)}, другими словами {B}')
    if len(A) > 3 and len(A) > B: bad.append(f'«{n}» прямо {len(A)} раз ({", ".join(A)}) — заменить часть')
    ks = [k for k, _ in S]; idx = [ks.index(k) for k in A]
    for i, j in zip(idx, idx[1:]):
        if j - i <= 1: bad.append(f'«{n}» подряд: {ks[i]}, {ks[j]}')
if any(re.search(r'\bСША\b', t) for _, t in S) and not any(re.search(r'дяд\w* Сэм|Кока-Кол|\bШтаты|янки|заокеан', t) for _, t in S): bad.append('США есть, а ироничного имени нет (Штаты, дядя Сэм, родина Кока-Колы…) — 2–4 на ролик, не рядом с жертвами')
tp = d / 'times.json'
if tp.exists() and (d / 'align').exists():
    T = json.load(open(tp)); I = []
    for k in L:
        p = d / 'align' / f'{k}.json'
        if not p.exists() or k not in T['start']: continue
        ch = json.load(open(p))['ch']; t0 = T['start'][k]; txt = ''.join(c[0] for c in ch)
        for m in re.finditer(r'\w+', txt): I.append((t0 + ch[m.start()][1], t0 + ch[m.end() - 1][2], k))
    I.sort(); G = [(b[0] - a[1], a[1], a[2]) for a, b in zip(I, I[1:])]; end = I[-1][1]; share = sum(g for g, *_ in G if g > 0.15) / end; big = [g for g in G if g[0] >= 0.6]
    run, runs = I[0][0], []
    for g, t, k in G + [(9, end, I[-1][2])]:
        if g >= 0.6: runs.append((t - run, run)); run = t + g
    print(f'паузы: {share * 100:.0f} % времени (норма 23–32), выдохов ≥ 0,6 с: {len(big)}, самый длинный кусок без выдоха {max(runs)[0]:.0f} с (норма ≤ 25)')
    if share < 0.23: bad.append('тишины мало: поднять pace.sentence, line_gap или after')
    if share > 0.32: bad.append('тишины много: ролик провиснет')
    bad += [f'{b:.1f}–{b + a:.1f} с: {a:.0f} с без выдоха — beats/after на сильной мысли' for a, b in runs if a > 25]
    void = {n for n, ks in E['scenes'] if not ks}; V = [(a, b) for n, a, b in T['SCN'] if n in void]
    bad += [f'{t:.1f} с ({k}): тишина {g:.1f} с — дольше 2 с только с событием в кадре' for g, t, k in G if g > 2.0 and not any(a - 0.8 < t + g / 2 < b + 0.8 for a, b in V)]
print('\n'.join('  ' + b for b in bad)); print(f'РЕЧЬ: {len(bad)} — поправить' if bad else 'ok: имена разные, паузы на месте'); sys.exit(bool(bad))
