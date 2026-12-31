"""Паузы внутри реплик длинного ролика: чтобы зритель успевал додумать (владелец, 31.12.2026). Темп слов не меняется — добавляется тишина между предложениями.
  python3 tools/pauses.py <эп> [ключи…]      после align.py, до build_data.py; повторный запуск ничего не портит (добирает до нормы)
Нормы — episode.json: "pace": {"sentence": 0.42, "beats": {"a5": {"корабля": 0.9}}}
  sentence — минимум между предложениями (после длинного — до +0,16 с); beats — пауза ПОСЛЕ слова (цифра, панчлайн, вопрос зрителю), 0.7–1.2 с.
Паузы между репликами и сценами — там же в "timeline": line_gap, scene_gap, lead {сцена: с} (тишина перед главой), after {реплика: с}.
Меняет build/<эп>/vf/<k>.wav, align/<k>.json, lips/<k>.json, durs.json — согласованно."""
import json, re, sys, wave, array
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent


def main(ep, keys):
    d = ROOT / 'episodes' / ep; P = json.load(open(d / 'episode.json')).get('pace')
    if not P: sys.exit('нет "pace" в episode.json — паузы только в длинных роликах')
    L = json.load(open(d / 'lines.json')); D = json.load(open(d / 'durs.json')); add = 0.0
    for bad in set(P.get('beats', {})) - set(L): sys.exit(f'beats: нет реплики {bad}')
    for k in L:
        if keys and k not in keys: continue
        ap = d / 'align' / f'{k}.json'; wp = ROOT / 'build' / ep / 'vf' / f'{k}.wav'
        if not ap.exists() or not wp.exists(): sys.exit(f'{k}: нет align или wav — сначала prep_voice.py и align.py')
        A = json.load(open(ap)); ch = A['ch']; txt = ''.join(c[0] for c in ch); W = [(m.start(), m.end()) for m in re.finditer(r'\w+', txt)]; beats = dict(P.get('beats', {}).get(k, {})); ins = []; n = 0
        for (a, b), (a2, _) in zip(W, W[1:]):
            n += 1; sep, w = txt[b:a2], txt[a:b]; need = 0
            if re.search(r'[.!?…]', sep): need = P.get('sentence', 0.42) + min(0.16, max(0, n - 6) * 0.02); n = 0
            if w in beats: need = max(need, beats.pop(w))
            gap = ch[a2][1] - ch[b - 1][2]
            if need - gap > 0.03: ins.append((b, a2, (ch[a2][1] + ch[b - 1][2]) / 2, round(need - gap, 3)))
        if beats: sys.exit(f'{k}: beats — нет слова {list(beats)} (или оно последнее: тогда timeline.after)')
        if not ins: continue
        f = wave.open(str(wp)); pr = f.getparams(); s = array.array('h', f.readframes(f.getnframes())); f.close(); sr = pr.framerate; out = array.array('h'); pos = 0; cuts = []
        for b, a2, mid, dt in ins:                                  # резать в самом тихом месте паузы, края — плавно 8 мс
            lo, hi = int(ch[b - 1][2] * sr), max(int(ch[a2][1] * sr), int(ch[b - 1][2] * sr) + 1); st = sr // 100; c = min(range(max(pos, lo), max(hi, max(pos, lo) + 1), max(1, st // 2)), key=lambda i: sum(abs(x) for x in s[max(0, i - st):i + st]))
            seg = s[pos:c]; nf = min(sr * 8 // 1000, len(seg))
            for i in range(nf): seg[-1 - i] = int(seg[-1 - i] * i / nf)
            out.extend(seg); out.extend(array.array('h', bytes(2 * int(dt * sr)))); pos = c; cuts.append((c / sr, dt))
            for i in range(min(nf, len(s) - c)): s[c + i] = int(s[c + i] * i / max(1, nf))
        out.extend(s[pos:]); g = wave.open(str(wp), 'wb'); g.setparams(pr); g.writeframes(out.tobytes()); g.close()
        sh = lambda x: round(x + sum(dt for c, dt in cuts if x > c + 1e-6), 3)
        for i, c in enumerate(ch): ch[i] = [c[0], sh(c[1]), sh(c[2])]
        for b, a2, _, _ in ins:                                     # тишину берёт знак препинания: рот закрыт
            for i in range(b, a2): ch[i][1] = max(ch[i][1], ch[b - 1][2]); ch[i][2] = max(ch[i][2], ch[i][1])
            ch[a2 - 1][2] = ch[a2][1]
        json.dump(A, open(ap, 'w'), ensure_ascii=False)
        lp = d / 'lips' / f'{k}.json'
        if lp.exists():
            R = json.load(open(lp))
            for m in R['mouthCues']: m['start'], m['end'] = sh(m['start']), sh(m['end'])
            R['mouthCues'] += [{'start': round(c + sum(dt for c2, dt in cuts if c2 < c) + 0.02, 3), 'end': round(c + sum(dt for c2, dt in cuts if c2 <= c), 3), 'value': 'X'} for c, _ in cuts]; R['mouthCues'].sort(key=lambda m: m['start']); json.dump(R, open(lp, 'w'), indent=1)
        D[k] = round(len(out) / sr, 6); add += sum(dt for _, dt in cuts); print(f'{k:5s} +{sum(dt for _, dt in cuts):.2f} с  ({len(cuts)} пауз)')
    json.dump(D, open(d / 'durs.json', 'w')); print(f'всего добавлено {add:.1f} с тишины')


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
