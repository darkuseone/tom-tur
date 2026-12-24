"""Микс выпуска: голос (build/<эп>/vf) + SFX/атмосферы/музыка из episodes/<эп>/sound.py -> build/<эп>/audio.m4a.
  python3 tools/mix.py <эпизод> [папка_голоса=vf] [выход=audio.m4a]     # для дубляжа: tools/dub.py вызывает с vf_en audio_en.m4a
Громкость каждого клипа выравнивается по активному RMS (голос −17, SFX −25+поправка, атмосферы −33, музыка −29 дБ),
SFX: highpass 35 / lowpass 8.5k / −4 дБ на 4.5k / лимитер — ничего не бьёт по ушам; атмосферы и музыка проседают под голосом (sidechain).
Цель: мастер `master_lufs` из tools/config.json (тест с 011: −14 LUFS, пик ≤ −1 дБ); без ключа — как раньше (≈ −20 LUFS)."""
import importlib.util, json, subprocess, sys
from pathlib import Path
from types import SimpleNamespace
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
M = json.load(open(ROOT / 'tools/config.json'))['mix']
SF = ROOT / 'assets/sfx'


def act_rms(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32); fr = 1024; n = len(x) // fr
    e = np.sqrt((x[:n * fr].reshape(n, fr) ** 2).mean(1) + 1e-12); db = 20 * np.log10(e); act = db[db > db.max() - 30]
    return float(20 * np.log10(np.sqrt(np.mean((10 ** (act / 20)) ** 2))))


gain = lambda p, tg: max(-24, min(24, tg - act_rms(p)))


def main(ep, vfdir='vf', outname='audio.m4a'):
    d = ROOT / 'episodes' / ep; b = ROOT / 'build' / ep; b.mkdir(parents=True, exist_ok=True)
    T = json.load(open(d / 'times.json')); VO, VD, DUR = T['start'], T['dur'], T['DUR']
    tl = SimpleNamespace(LS=lambda k: VO[k], LE=lambda k: VO[k] + VD[k], LF=lambda k, f: VO[k] + VD[k] * f, DUR=DUR,
                         S0={n: a for n, a, _ in T['SCN']}, S1={n: min(e, DUR) for n, _, e in T['SCN']})
    import re
    caps = json.loads(re.search(r'const CAPS=(.*);', (d / 'data.js').read_text()).group(1))
    norm = lambda x: re.sub(r'[^а-яёa-z0-9-]', '', x.lower())
    def WT(k, w):                                                  # начало субтитра-фрагмента со словом (как WT в scenes.js)
        for c in caps:
            if c['key'] == k and any(norm(x) == norm(w) for x in c['words']): return c['t0']
        for c in caps:
            if c['key'] == k and any(norm(x).startswith(norm(w)) for x in c['words']): return c['t0']
        return VO[k]
    tl.WT = WT
    evp = d / 'ev.json'; tl.EV = json.load(open(evp))['EV'] if evp.exists() else {}   # события картинки (tools/evdump.cjs)
    spec = importlib.util.spec_from_file_location('sound', d / 'sound.py'); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    S = mod.sound(tl)
    inp, fl, vl, bl, sl = [], [], [], [], []
    def add(f): inp.extend(['-i', str(f)]); return len(inp) // 2 - 1
    for k, t in VO.items():
        f = b / vfdir / f'{k}.wav'; g = gain(f, M['voice_db']); i = add(f); ms = int(t * 1000)
        fl.append(f'[{i}]volume={g:.2f}dB,acompressor=threshold=-22dB:ratio=2.5:attack=6:release=90:makeup=1,adelay={ms}|{ms}[v{i}]'); vl.append(f'[v{i}]')
    for n, t, rel in S['sfx']:
        f = SF / f'{n}.mp3'; g = gain(f, M['sfx_db'] + rel); i = add(f); ms = max(0, int(t * 1000))
        fl.append(f'[{i}]highpass=f=35,lowpass=f=8500,equalizer=f=4500:t=q:w=1.2:g=-4,volume={g:.2f}dB,alimiter=limit=0.45:level=0,afade=t=in:d=0.01,adelay={ms}|{ms}[s{i}]'); sl.append(f'[s{i}]')
    for n, a, e in S['beds']:
        f = SF / f'{n}.mp3'; g = gain(f, M['bed_db']); i = add(f); du = e - a; ms = int(a * 1000)
        fl.append(f'[{i}]aloop=loop=-1:size=2e9,atrim=0:{du:.3f},lowpass=f=9000,volume={g:.2f}dB,alimiter=limit=0.45:level=0,afade=t=in:d=0.35,afade=t=out:st={du - 0.45:.3f}:d=0.45,adelay={ms}|{ms}[b{i}]'); bl.append(f'[b{i}]')
    duck = ''.join(f",volume={10 ** (db / 20):.3f}:enable='between(t,{a0:.2f},{a1:.2f})'" for a0, a1, db in S.get('music_duck', []))   # приглушить музыку на отрезках (траурные сцены)
    mus = S['music'] if isinstance(S['music'], list) else [(S['music'], 0, DUR)]   # длинные ролики: несколько треков по главам [(имя, начало, конец)], стык — кроссфейд 1 с
    for mi, (mn, a, e) in enumerate(mus):
        f = SF / f'{mn}.mp3'; g = gain(f, M['music_db']); i = add(f); last_ = mi == len(mus) - 1
        a = max(0.0, a - (0.5 if mi else 0)); e = min(DUR, e + (0.5 if not last_ else 0)); du = e - a; ms = int(a * 1000); fi = 0.6 if mi == 0 else 1.0; fo = 1.4 if last_ else 1.0
        fl.append(f'[{i}]aloop=loop=-1:size=2e9,atrim=0:{du:.3f},volume={g:.2f}dB,afade=t=in:d={fi},afade=t=out:st={du - fo:.3f}:d={fo},adelay={ms}|{ms}{duck}[mus{mi}]'); bl.append(f'[mus{mi}]')
    fl.append(''.join(vl) + f'amix=inputs={len(vl)}:normalize=0,asplit=2[vo][vsc]')
    fl.append(''.join(bl) + f'amix=inputs={len(bl)}:normalize=0[bed]')
    fl.append('[bed][vsc]sidechaincompress=threshold=0.04:ratio=5:attack=25:release=350[bedd]')
    out, tgt, extra = b / outname, M.get('master_lufs'), 0.0
    for it in range(3 if tgt else 1):                              # мастер: громкость под ленту (с 011 — −14 LUFS), подгонка общим усилением перед лимитером
        last = fl + ['[vo][bedd]' + ''.join(sl) + f'amix=inputs={2 + len(sl)}:normalize=0,apad=whole_dur={DUR},atrim=0:{DUR},'
                     f'acompressor=threshold=-14dB:ratio=2:attack=10:release=150,volume={2 + extra:.2f}dB,alimiter=limit={0.70 if tgt else 0.84}:attack=2:release=40:level=0[out]']
        (b / f'mix_{vfdir}.txt').write_text(';\n'.join(last))
        subprocess.run(['ffmpeg', '-y', '-v', 'error'] + inp + ['-filter_complex_script', str(b / f'mix_{vfdir}.txt'), '-map', '[out]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', str(out)], check=True)
        I, TP = loudness(out)
        if not tgt or abs(I - tgt) < 0.5: break
        extra += tgt - I
    if tgt and TP > -1:                                             # страховка: пик выше −1 dBTP (щелчок, выброс AAC) — лимитер с 4-кратной передискретизацией
        raw = out.with_name('pre_' + out.name); out.replace(raw)
        for lim in (0.72, 0.64, 0.56):
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(raw), '-af', f'aresample=192000,alimiter=limit={lim}:attack=3:release=60:level=0,aresample=48000', '-c:a', 'aac', '-b:a', '256k', str(out)], check=True)
            I, TP = loudness(out)
            if TP <= -1: break
        raw.unlink()
    r = subprocess.run(['ffmpeg', '-i', str(out), '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    print(out.relative_to(ROOT), *[l.split('] ')[-1] for l in r.splitlines() if 'mean_volume' in l or 'max_volume' in l], f'| {I:.1f} LUFS, true peak {TP:.1f} dBTP')


def loudness(path):                                                # интегральная громкость (LUFS) и true peak (dBTP) по EBU R128
    r = subprocess.run(['ffmpeg', '-nostats', '-i', str(path), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    import re
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); TP = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1])
    return I, TP


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(*sys.argv[1:4])
