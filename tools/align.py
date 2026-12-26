"""Точный липсинк и тайминг слов: ElevenLabs forced alignment (звук готовой реплики + её текст → время каждой буквы).
  python3 tools/align.py <эпизод> [ключи…]   → episodes/<эп>/align/<k>.json (после prep_voice.py; кредиты за это не списывались — проверено 26.12.2026)
build_data.py сам берёт align/: LIP (формы рта по русским звукам, сила — по громкости и ударению), ACC (ударные слова для брови и кивка),
точное время субтитров. Нет align/ — работает прежний Rhubarb."""
import json, os, re, subprocess, sys, wave, array
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
VOW = 'аеёиоуыэюя'
CODE = {**dict.fromkeys('ая', 'a'), **dict.fromkeys('оё', 'o'), **dict.fromkeys('ую', 'u'), **dict.fromkeys('эе', 'e'), 'и': 'i', 'ы': 'y', **dict.fromkeys('мпб', 'm'), **dict.fromkeys('фв', 'f'),
        **dict.fromkeys('тднсзц', 't'), 'л': 'l', 'р': 'r', **dict.fromkeys('шжчщ', 's'), **dict.fromkeys('кгхй', 'k')}


def said(txt):
    """Текст, который реально произнесён: без тегов, с заменами SAY."""
    from tts import SAY
    t = re.sub(r'\[.*?\]\s*', '', txt)
    for a, b in SAY.items(): t = t.replace(a, b)
    return t


def split(txt):
    """→ (буквы без знаков ударения, множество индексов ударных)"""
    out, st = [], set()
    for ch in txt:
        if ch == '\u0301': st.add(len(out) - 1)
        else: out.append(ch)
    return ''.join(out), st


def fetch(ep, k):
    d = ROOT / 'episodes' / ep; w = ROOT / 'build' / ep / 'vf' / f'{k}.wav'; txt, _ = split(said(json.load(open(d / 'lines.json'))[k]))
    for _ in range(3):
        r = subprocess.run(['curl', '-s', '--max-time', '90', '-H', 'xi-api-key: ' + os.environ['ELEVENLABS_API_KEY'], '-F', f'file=@{w}', '--form-string', 'text=' + txt, 'https://api.elevenlabs.io/v1/forced-alignment'], capture_output=True, text=True)
        try: a = json.loads(r.stdout); a['characters']
        except Exception: continue
        (d / 'align').mkdir(exist_ok=True); json.dump({'text': txt, 'loss': round(a.get('loss') or 0, 3), 'ch': [[c['text'], round(c['start'], 3), round(c['end'], 3)] for c in a['characters']]}, open(d / 'align' / f'{k}.json', 'w'), ensure_ascii=False)
        return k, a.get('loss')
    return k, 'ОШИБКА ' + r.stdout[:160]


def rms(w):
    f = wave.open(str(w)); sr = f.getframerate(); a = array.array('h', f.readframes(f.getnframes())); n = sr // 50
    return [(sum(x * x for x in a[i:i + n:4]) / max(1, len(a[i:i + n:4]))) ** 0.5 for i in range(0, len(a), n)]


def cues(ep, k, t0):
    """→ (LIP [[t, код, сила]], ACC [t], WORDS [[слово, t0, t1]])"""
    d = ROOT / 'episodes' / ep; A = json.load(open(d / 'align' / f'{k}.json'))['ch']; txt, st = split(said(json.load(open(d / 'lines.json'))[k]))
    w = ROOT / 'build' / ep / 'vf' / f'{k}.wav'; E = rms(w) if w.exists() else []; pk = sorted(E)[int(len(E) * 0.92)] if E else 1
    amp = lambda a, b: min(1.2, max(0.55, max(E[int(a * 50):int(b * 50) + 1] or [pk]) / (pk or 1))) if E else 1
    if ''.join(c[0] for c in A) != txt: st = {i for i in st if i < len(A) and A[i][0].lower() in VOW}
    low = ''.join(c[0] for c in A).lower(); lip, acc, words, cur = [], [], [], None
    for i, (ch, a, b) in enumerate(A):
        c = low[i]
        if c.isalnum() or c in '-«»':
            if cur is None: cur = [ch, a, b, i]
            else: cur[0] += ch; cur[2] = b
        elif cur is not None and c.isspace(): words.append(cur); cur = None
        elif cur is not None: cur[0] += ch
        if c not in CODE:
            j = i
            if c.isspace() and b - a > 0.11 or c in '.,!?—:;' and b - a > 0.11: lip += [[a + 0.05, 'x', 1], [max(a + 0.06, b - 0.05), 'x', 1]]
            continue
        code, q = CODE[c], 1.0
        if c in VOW:
            L = i
            while L > 0 and low[L - 1].isalpha(): L -= 1
            R = i
            while R + 1 < len(low) and low[R + 1].isalpha(): R += 1
            nv = sum(x in VOW for x in low[L:R + 1]); stressed = i in st or c == 'ё' or (nv == 1 and R - L >= 2)
            if not stressed: code = {'a': 'A', 'o': 'A', 'e': 'E'}.get(code, code)
            q = amp(a, b) * (1.12 if stressed else 0.9)
            if stressed and R - L >= 4 and amp(a, b) > 0.75: acc.append((round(t0 + a, 3), amp(a, b) * (R - L)))
        lip.append([(a + b) / 2, code, round(q, 2)])
    if cur is not None: words.append(cur)
    out = []                                                       # мелкие согласные между быстрыми гласными рот не успевает показать — выкинуть, губные и гласные оставить
    for n, c in enumerate(lip):
        nx = lip[n + 1][0] if n + 1 < len(lip) else 1e9
        if c[1] in 'tlrsk' and ((out and c[0] - out[-1][0] < 0.055) or nx - c[0] < 0.045): continue
        if out and c[0] - out[-1][0] < 0.045 and c[1] not in 'mf':
            if out[-1][1] in 'mf' or c[1] == 'x': continue
            out[-1] = c; continue
        out.append(c)
    end = A[-1][2] if A else 0; out = [[0.0, 'x', 1]] + [c for c in out if c[0] > 0.01] + [[end + 0.07, 'x', 1]]
    A2 = []                                                        # толчок — не чаще раза в 0,9 с, на самом весомом слове
    for t, v in acc:
        if A2 and t - A2[-1][0] < 0.9:
            if v > A2[-1][1]: A2[-1] = (t, v)
        else: A2.append((t, v))
    return [[round(t0 + t, 3), c, q] for t, c, q in out], [t for t, _ in A2], [[w_[0], round(t0 + w_[1], 3), round(t0 + w_[2], 3)] for w_ in words]


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    ep = sys.argv[1]; L = json.load(open(ROOT / 'episodes' / ep / 'lines.json')); ks = [k for k in L if not sys.argv[2:] or k in sys.argv[2:]]
    with ThreadPoolExecutor(5) as ex: R = list(ex.map(lambda k: fetch(ep, k), ks))
    bad = [(k, v) for k, v in R if isinstance(v, str) or (v or 0) > 1.2]; print(f'выровнено {len(R) - len(bad)} из {len(R)}', '— ok' if not bad else f'проверить: {bad}')
