"""Таймлайн выпуска из реплик: episodes/<эп>/episode.json + durs.json + lips/ -> data.js (DUR, VO, VD, SCN, CAPS, VIS) и times.json.
  python3 tools/build_data.py <эпизод>
Сцена без реплик (портал/туннель) длится timeline.tunnel секунд (или timeline.pause[имя] — заставка длинного ролика). Субтитры: по 1–3 слова, ударения U+0301 вырезаются."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T0 = json.load(open(ROOT / 'tools/config.json'))['timeline']   # выпуск может переопределить в episode.json → "timeline"


def main(ep):
    global T
    d = ROOT / 'episodes' / ep
    E = json.load(open(d / 'episode.json')); T = {**T0, **E.get('timeline', {})}; L = json.load(open(d / 'lines.json')); D = json.load(open(d / 'durs.json'))
    VO, SCN, t, prev_end = {}, [], 0.05, None
    for name, keys in E['scenes']:
        t0 = 0 if prev_end is None else prev_end + T['scene_gap']
        SCN.append([name, round(t0, 3)])
        if not keys:
            prev_end = t0 + T.get('pause', {}).get(name, T['tunnel']); continue
        if prev_end is not None: t = t0 + T['scene_gap']
        t += T.get('lead', {}).get(name, 0)                          # длинный: тишина перед первой репликой сцены (карточка главы, музыка)
        for i, k in enumerate(keys):
            if i: t += T['line_gap']
            VO[k] = round(t, 3); t += D[k] + T.get('after', {}).get(k, 0)    # after — «додумать мысль» после сильной реплики
        prev_end = t
    DUR = round(prev_end + T['tail'], 2)
    for i, s in enumerate(SCN): s.append(SCN[i + 1][1] if i + 1 < len(SCN) else 99)
    CAPS, LIP, ACC = [], [], []                                      # LIP/ACC/время слов — из align/ (tools/align.py), если есть
    for k, t0 in VO.items():
        txt = re.sub(r'\[.*?\]\s*', '', L[k]).replace('́', ''); chunks, cur = [], []
        for wd in txt.split():
            cur.append(wd)
            if len(cur) == 3 or wd[-1] in '.,!?—»' or (len(cur) == 2 and len(''.join(cur)) > 13): chunks.append(cur); cur = []
        if cur: chunks.append(cur)
        chunks = [c for c in chunks if not (len(c) == 1 and c[0] == '—')]
        tot = sum(len(''.join(c)) + 2 for c in chunks); tt = t0
        for c in chunks:
            dd = D[k] * (len(''.join(c)) + 2) / tot
            CAPS.append({'t0': round(tt, 3), 't1': round(tt + dd, 3), 'words': [x for x in c if x != '—'], 'key': k}); tt += dd
        if (d / 'align' / f'{k}.json').exists():
            import align
            lp_, ac_, wd_ = align.cues(ep, k, t0); mine = [c for c in CAPS if c['key'] == k]; n = sum(len(c['words']) for c in mine)
            if not k.startswith('guest'): LIP += lp_; ACC += ac_
            wd_ = [w for w in wd_ if re.search(r'\w', w[0])]; nn = sum(1 for c in mine for x in c['words'] if re.search(r'\w', x))
            if nn == len(wd_):                                       # слова совпали — субтитры по точному времени
                i = 0
                for c in mine:
                    m = sum(1 for x in c['words'] if re.search(r'\w', x)); W_ = wd_[i:i + m]; i += m
                    if W_: c['t0'] = W_[0][1]; c['wt'] = [w[1] for w in W_]; c['t1'] = W_[-1][2]
                for p_, q_ in zip(mine, mine[1:]): p_['t1'] = max(p_['t1'], q_['t0'] if q_['t0'] - p_['t1'] < 0.35 else p_['t1'] + 0.12)
    VIS = []
    for k, t0 in VO.items():
        lp = d / 'lips' / f'{k}.json'
        if lp.exists() and not k.startswith('guest'):                # реплика собеседника (guest*) не двигает рот Тома
            for m in json.load(open(lp))['mouthCues']: VIS.append([round(t0 + m['start'], 3), m['value']])
    VIS.sort()
    wm = json.load(open(ROOT / 'tools/config.json')).get('watermark') or {}      # ватермарка курса: только выпуски с номером ≥ from (выпущенные не трогаем)
    wm_js = f'const WMARK={json.dumps(wm, ensure_ascii=False)};\n' if wm and d.name[:3].isdigit() and int(d.name[:3]) >= wm.get('from', 999) else ''
    (d / 'data.js').write_text(f'const DUR={DUR};\nconst VO={json.dumps(VO)};\nconst VD={json.dumps({k: round(v, 3) for k, v in D.items()})};\n'
                               f'const SCN={json.dumps(SCN)};\nconst CAPS={json.dumps(CAPS, ensure_ascii=False)};\nconst VIS={json.dumps(VIS)};\n' + (f'const LIP={json.dumps(LIP)};\nconst ACC={json.dumps(ACC)};\n' if LIP else '') + wm_js)
    json.dump({'start': VO, 'dur': D, 'DUR': DUR, 'SCN': SCN}, open(d / 'times.json', 'w'))
    print(ep, 'DUR', DUR); [print(f'  {n:8s} {a:6.2f}–{min(b, DUR):6.2f}') for n, a, b in SCN]


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1])
