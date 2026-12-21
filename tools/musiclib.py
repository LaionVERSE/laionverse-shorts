# Music library: several distinct background styles so each video gets its own sound.
# Usage (inside a project's music.py, after mus/N/SR/add exist):
#   exec(open(os.path.join(TOOLS,'musiclib.py')).read())   (music.py já faz isso)
#   style('festa', a, b, key=60, bpm=124, seed=1)
import numpy as np
_f = lambda m: 440 * 2 ** ((m - 69) / 12)
def _t(d): return np.arange(int(SR * d)) / SR
def _env(t, d, a=.005, r=.08):
    return np.minimum(1, t / max(a, 1e-4)) * np.clip((d - t) / r, 0, 1)

# ---------------- instruments ----------------
def i_pluck(m, d=1.2, v=1, damp=2.0):
    t = _t(d); fr = _f(m)
    x = sum(a * np.sin(2 * np.pi * fr * h * t) * np.exp(-t * (damp + h * 1.6)) for h, a in ((1, 1), (2, .6), (3, .35), (4, .2), (5, .12), (6, .07)))
    x[:200] += np.random.default_rng(int(m)).standard_normal(200) * .15 * np.linspace(1, 0, 200)
    return x * _env(t, d, .002, .05) * v * .22
def i_pizz(m, d=.5, v=1): return i_pluck(m, d, v, damp=7)
def i_banjo(m, d=.35, v=1): return i_pluck(m, d, v, damp=5)
def i_marimba(m, d=.9, v=1):
    t = _t(d); fr = _f(m)
    x = np.sin(2 * np.pi * fr * t) * np.exp(-t * 5) + .35 * np.sin(2 * np.pi * fr * 4 * t) * np.exp(-t * 14) + .08 * np.sin(2 * np.pi * fr * 10 * t) * np.exp(-t * 40)
    return x * _env(t, d, .002, .05) * v * .25
def i_glock(m, d=1.2, v=1):
    t = _t(d); fr = _f(m)
    x = np.sin(2 * np.pi * fr * t) * np.exp(-t * 3) + .45 * np.sin(2 * np.pi * fr * 2.76 * t) * np.exp(-t * 7) + .2 * np.sin(2 * np.pi * fr * 5.4 * t) * np.exp(-t * 11)
    return x * _env(t, d, .001, .05) * v * .14
def i_accord(m, d=.4, v=1):
    t = _t(d); x = 0
    for det in (-.06, .06):
        fr = _f(m + det)
        x = x + sum(np.sin(2 * np.pi * fr * h * t) / h ** 1.1 for h in (1, 2, 3, 4, 5, 6, 7))
    x *= 1 + .12 * np.sin(2 * np.pi * 5.5 * t)
    return x * _env(t, d, .03, .06) * v * .045
def i_brass(m, d=.3, v=1):
    t = _t(d); fr = _f(m); e = np.minimum(1, t / .03) * np.exp(-t * 3)
    x = sum(np.sin(2 * np.pi * fr * h * t) / h * np.minimum(1, e * (1.6 - h * .12)) for h in range(1, 11))
    return x * e * _env(t, d, .02, .05) * v * .09
def i_rhodes(m, d=1.5, v=1):
    t = _t(d); fr = _f(m)
    x = np.sin(2 * np.pi * fr * t + .6 * np.sin(2 * np.pi * fr * t) * np.exp(-t * 3)) * np.exp(-t * 1.6) + .07 * np.sin(2 * np.pi * fr * 14 * t) * np.exp(-t * 25)
    x *= 1 + .08 * np.sin(2 * np.pi * 4.5 * t)
    return x * _env(t, d, .004, .2) * v * .16
def i_bass(m, d=.4, v=1):
    t = _t(d); fr = _f(m)
    x = np.sin(2 * np.pi * fr * t) + .3 * np.sin(2 * np.pi * fr * 2 * t) + .1 * np.sin(2 * np.pi * fr * 3 * t)
    return x * np.exp(-t * 2.5) * _env(t, d, .005, .05) * v * .32
def i_square(m, d=.15, v=1, duty=.5):
    t = _t(d); ph = (t * _f(m)) % 1
    x = np.convolve(np.where(ph < duty, 1., -1.), np.ones(10) / 10, 'same')
    return x * np.exp(-t * 6) * _env(t, d, .002, .02) * v * .05
def i_tri(m, d=.3, v=1):
    t = _t(d); ph = (t * _f(m)) % 1
    return (4 * np.abs(ph - .5) - 1) * _env(t, d, .003, .03) * v * .25
def i_strings(m, d=2, v=1):
    t = _t(d); x = 0
    for det in (-.1, 0, .1):
        fr = _f(m + det); x = x + sum(np.sin(2 * np.pi * fr * h * t + h * det) / h for h in range(1, 7))
    return x * np.minimum(1, t / .5) * np.clip((d - t) / .6, 0, 1) * v * .02
def i_bassoon(m, d=.3, v=1):
    t = _t(d); fr = _f(m)
    x = sum(np.sin(2 * np.pi * fr * h * t) * a for h, a in ((1, .6), (2, 1), (3, .5), (4, .3), (5, .15)))
    return x * _env(t, d, .02, .04) * v * .07
# drums
_R = np.random.default_rng(11)
def d_kick(v=1):
    t = _t(.35); fr = 45 + 110 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 9) * v * .5
def d_snare(v=1):
    t = _t(.25); return (_R.standard_normal(len(t)) * np.exp(-t * 18) * .6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * .4) * v * .22
def d_hat(v=1, open_=False):
    t = _t(.2 if open_ else .06); n = _R.standard_normal(len(t)); n = np.diff(np.concatenate([[0], n]))
    return n * np.exp(-t * (14 if open_ else 70)) * v * .045
def d_clap(v=1):
    t = _t(.25); n = _R.standard_normal(len(t)); env = np.zeros(len(t))
    for o in (0, .012, .024): env += np.exp(-np.clip(t - o, 0, None) * 30) * (t >= o)
    return n * env * v * .12
def d_brush(v=1):
    t = _t(.18); n = np.convolve(_R.standard_normal(len(t)), np.ones(6) / 6, 'same'); return n * np.exp(-t * 12) * v * .05
def d_tick(v=1):
    t = _t(.03); return np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 200) * v * .12

# ---------------- harmony ----------------
MAJ = [0, 2, 4, 5, 7, 9, 11]; MIN = [0, 2, 3, 5, 7, 8, 10]
def _triad(key, deg, scale, sev=False):
    nt = [key + scale[(deg + k) % 7] + 12 * ((deg + k) // 7) for k in (0, 2, 4) + ((6,) if sev else ())]
    return nt
def _put(i_fn, t, *a, g=1):
    add(mus, t, i_fn(*a), g)

# ---------------- styles ----------------
def style(name, a, b, key=60, bpm=110, seed=1, g=1.0, level=.08):
    i0, i1 = int(a * SR), min(len(mus), int(b * SR) + int(SR * 2.5)); keep = mus[i0:i1].copy(); mus[i0:i1] = 0
    _style(name, a, b, key, bpm, seed, g)
    import os, datetime
    with open(os.path.join('..', 'music_log.txt'), 'a') as fh: fh.write(f"{datetime.date.today()} {os.path.basename(os.getcwd())} {name} key={key} bpm={bpm} {a:.1f}-{b:.1f}\n")
    seg = mus[i0:i1].copy(); rr_ = np.sqrt((seg[:int((b - a) * SR)] ** 2).mean()) + 1e-9
    fade = np.ones(len(seg)); nf = int(SR * .4); fade[:nf] = np.linspace(0, 1, nf); tail = len(seg) - int((b - a) * SR)
    if tail > 0: fade[-tail:] = np.linspace(1, 0, tail)
    mus[i0:i1] = keep + seg * fade * (level / rr_)
def _style(name, a, b, key=60, bpm=110, seed=1, g=1.0):
    r = np.random.default_rng(seed); beat = 60 / bpm
    if name == 'festa':        # celebration: four-on-the-floor, claps, brass stabs, glock melody
        prog = [0, 4, 5, 3]; bar = 4 * beat; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ)
            for j in range(4):
                tt = t + j * beat
                if tt >= b: break
                _put(d_kick, tt, g=g); _put(d_hat, tt + beat / 2, g=g)
                if j in (1, 3): _put(d_clap, tt, g=g)
                for q in (0, .5): _put(i_bass, tt + q * beat, ch[0] - 24 + (12 if q else 0), beat * .45, g=g)
                if j in (1, 3):
                    for m in ch: _put(i_brass, tt + beat / 2, m, beat * .4, .8, g=g)
            for s in range(8):
                if r.random() < .7: _put(i_glock, t + s * beat / 2, ch[r.integers(0, 3)] + 24, .8, .8, g=g)
            t += bar; k += 1
    elif name == 'chip':       # 8-bit: square arps, triangle bass, noise hats
        prog = [0, 5, 3, 4]; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ)
            for s in range(16):
                tt = t + s * beat / 4
                if tt >= b: break
                _put(i_square, tt, ch[s % 3] + 12 + (12 if s % 8 >= 4 else 0), beat / 4, .9, .25, g=g)
                if s % 4 == 0: _put(i_tri, tt, ch[0] - 12, beat * .9, g=g)
                if s % 2 == 1: _put(d_hat, tt, .6, g=g)
                if s % 8 == 4: _put(d_snare, tt, .6, g=g)
            t += 4 * beat; k += 1
    elif name == 'lofi':       # soft rhodes chords, brushes, vinyl crackle (sad / waiting)
        prog = [5, 3, 0, 4]; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ, sev=True)
            for m in ch: _put(i_rhodes, t, m, 4 * beat, .7, g=g)
            _put(i_bass, t, ch[0] - 24, 2 * beat, .8, g=g); _put(i_bass, t + 2.5 * beat, ch[0] - 24, beat, .6, g=g)
            for j in range(4):
                tt = t + j * beat
                if j in (0, 2): _put(d_kick, tt, .5, g=g)
                if j in (1, 3): _put(d_brush, tt, 1.4, g=g)
                _put(d_brush, tt + beat * .66, .6, g=g)
            if r.random() < .8:
                for s in range(3): _put(i_rhodes, t + (1.5 + s * .5) * beat, ch[r.integers(0, 4)] + 12, beat, .45, g=g)
            t += 4 * beat; k += 1
        n = int((b - a) * SR); i0 = int(a * SR); cr = (_R.random(n) < .0006) * _R.standard_normal(n) * .012
        mus[i0:i0 + n] += cr[:max(0, min(n, len(mus) - i0))] * g
    elif name == 'musette':    # Paris waltz: accordion oom-pah-pah + melody
        prog = [0, 4, 4, 0, 3, 0, 4, 0]; bar = 3 * beat; t = a; k = 0
        while t < b - .1:
            deg = prog[k % 8]; ch = _triad(key, deg, MAJ, sev=deg == 4)
            _put(i_bass, t, ch[0] - 24 + (7 if k % 2 else 0), beat * .8, .9, g=g)
            for j in (1, 2):
                for m in ch[:3]: _put(i_accord, t + j * beat, m, beat * .55, .6, g=g)
            for s in range(6):
                if r.random() < .75: _put(i_accord, t + s * beat / 2, key + 12 + MAJ[(deg + r.integers(0, 5)) % 7], beat * .45, .9, g=g)
            t += bar; k += 1
    elif name == 'pizz':       # sneaky comedy: pizzicato strings + bassoon line (minor)
        prog = [0, 3, 4, 0]; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MIN)
            for j in range(4):
                tt = t + j * beat
                if tt >= b: break
                _put(i_pizz, tt, ch[0] - 12 if j % 2 == 0 else ch[2] - 12, .5, 1, g=g)
                for m in ch: _put(i_pizz, tt + beat / 2, m, .35, .55, g=g)
            for s in range(8):
                if s % 2 == 0 or r.random() < .4: _put(i_bassoon, t + s * beat / 2, key - 12 + MIN[(prog[k % 4] + s) % 7], beat * .4, .8, g=g)
            t += 4 * beat; k += 1
    elif name == 'jazz':       # swing: walking bass, brushes, rhodes comping (money / cleverness)
        prog = [1, 4, 0, 5]; t = a; k = 0; sw = beat * 2 / 3
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ, sev=True); nx = _triad(key, prog[(k + 1) % 4], MAJ)
            walk = [ch[0], ch[1], ch[2], nx[0] + (1 if r.random() < .5 else -1)]
            for j in range(4):
                tt = t + j * beat
                if tt >= b: break
                _put(i_bass, tt, walk[j] - 24, beat * .9, .9, g=g)
                _put(d_brush, tt, .9, g=g); _put(d_hat, tt + sw, .5, g=g)
                if j in (1, 3):
                    for m in ch: _put(i_rhodes, tt + (sw if r.random() < .5 else 0), m, beat * .8, .5, g=g)
            t += 4 * beat; k += 1
    elif name == 'suspense':   # low strings drone, pulsing bass, clock ticks
        t = a; k = 0
        while t < b - .1:
            d = min(8 * beat, b - t); root = key - 12 + [0, -1, 0, 1][k % 4]
            for m in (root, root + 7, root + 12 + (3 if k % 2 else 1)): _put(i_strings, t, m, d + .6, 1.0, g=g)
            for s in range(int(d / (beat / 2))):
                _put(i_bass, t + s * beat / 2, root - 12, beat * .3, .55 + .2 * (s % 2), g=g)
                if s % 2 == 0: _put(d_tick, t + s * beat / 2, .8, g=g)
            t += 8 * beat; k += 1
    elif name == 'country':    # boom-chick with banjo-ish rolls
        prog = [0, 3, 4, 0]; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ)
            for j in range(4):
                tt = t + j * beat
                if tt >= b: break
                if j % 2 == 0: _put(i_bass, tt, ch[0] - 24 + (7 if j == 2 else 0), beat * .7, g=g)
                else:
                    for m in ch: _put(i_pluck, tt, m, .4, .5, g=g)
                    _put(d_snare, tt, .35, g=g)
            for s in range(16): _put(i_banjo, t + s * beat / 4, ch[[0, 1, 2, 1][s % 4]] + 12, .35, .45, g=g)
            t += 4 * beat; k += 1
    elif name == 'marimba':    # bright and curious (science / explainer)
        prog = [0, 3, 5, 4]; t = a; k = 0
        while t < b - .1:
            ch = _triad(key, prog[k % 4], MAJ)
            for s in range(8):
                _put(i_marimba, t + s * beat / 2, ch[[0, 2, 1, 2][s % 4]] + 12, .7, .8, g=g)
            _put(i_marimba, t, ch[0] - 12, 1.2, 1, g=g); _put(i_marimba, t + 2 * beat, ch[0] - 5, 1.2, .8, g=g)
            for j in (1, 3): _put(d_brush, t + j * beat, .6, g=g)
            t += 4 * beat; k += 1
