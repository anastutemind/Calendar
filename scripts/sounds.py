"""Makes public/sounds/*.ogg: every sound of the app, worked out here from noise and ringing tones. Nothing is recorded or borrowed.
Needs numpy and ffmpeg. Run: python3 scripts/sounds.py"""
import subprocess, sys
from pathlib import Path
import numpy as np
R = 48000; out = Path(__file__).resolve().parent.parent / 'public/sounds'; out.mkdir(exist_ok=True)
rng = np.random.default_rng(11)
T = lambda s: np.arange(int(s * R)) / R

def band(x, lo, hi, soft=0.35):
    """Keeps what lies between two pitches, with gentle slopes, so that nothing whistles."""
    f = np.fft.rfftfreq(len(x), 1 / R); f[0] = 1; g = 1 / (1 + (lo / f) ** (2 / soft)) / (1 + (f / hi) ** (2 / soft)); return np.fft.irfft(np.fft.rfft(x) * g, len(x))
def slow(n, hz, loop=False):
    """A curve that wanders between 0 and 1 about `hz` times a second."""
    k = max(4, int(n / R * hz) + (0 if loop else 3)); p = rng.random(k); p = np.r_[p, p[:1]] if loop else p; x = np.linspace(0, len(p) - 1.001, n); i = x.astype(int); u = x - i; u = u * u * (3 - 2 * u); return p[i] * (1 - u) + p[np.minimum(i + 1, len(p) - 1)] * u
def crackle(n, rate, lo, hi, longest=0.006, tail=1.6, loop=False):
    """What crumpling is made of: many tiny snaps, few of them loud."""
    y = np.zeros(n); t = 0
    while True:
        t += rng.exponential(R / rate); i = int(t)
        if i >= n: break
        long = rng.uniform(0.0006, longest); m = int(long * 5 * R); s = rng.standard_normal(m) * np.exp(-np.arange(m) / R / long); c = np.exp(rng.uniform(np.log(lo), np.log(hi)))
        w = np.cos(2 * np.pi * c * np.arange(m) / R + rng.random() * 6.3); s = (0.45 * s + w * np.exp(-np.arange(m) / R / long)) * min(6, rng.pareto(tail) + 0.12); j = np.arange(i, i + m)
        if loop: np.add.at(y, j % n, s)
        else: j = j[j < n]; y[j] += s[:len(j)]
    return y
def ring(t, tones, start=0.0):
    """A struck body: each tone is pitch, loudness and how long it rings."""
    y = np.zeros(len(t)); u = t - start; on = u >= 0
    for f, a, d in tones: y[on] += a * np.sin(2 * np.pi * f * u[on]) * np.exp(-u[on] / d)
    return y
def ends(y, a=0.002, b=0.02):
    n, m = int(a * R), int(b * R); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m) ** 1.5; return y
def save(name, y, peak=0.7):
    y = y - y.mean(); y = np.tanh(y / np.abs(y).max() * 1.15) / np.tanh(1.15) * peak
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libvorbis', '-q:a', '3', out / f'{name}.ogg'], input=y.astype('f4').tobytes(), check=True); np.save(f'/tmp/{name}.npy', y); print(name, round(len(y) / R, 2), 's', (out / f'{name}.ogg').stat().st_size // 1024, 'KB')

# ---- paper: a heavy matt sheet ----
def paper(n, loop=False, busy=420):
    snaps = band(crackle(n, busy, 900, 6500, loop=loop), 500, 7500); air = band(rng.standard_normal(n), 900, 4200); body = band(rng.standard_normal(n), 180, 700)
    return snaps / snaps.std() * (0.35 + 0.9 * slow(n, 9, loop)) + 0.55 * air / air.std() * (0.4 + 0.6 * slow(n, 5, loop)) + 0.35 * body / body.std() * slow(n, 6, loop)
save('paper-move', paper(int(2.4 * R), True), 0.6)
t = T(0.26); save('paper-lift', ends(paper(len(t), busy=900) * (np.exp(-((t - 0.05) / 0.035) ** 2) + 0.45 * np.exp(-((t - 0.13) / 0.06) ** 2)), 0.004, 0.06), 0.5)
t = T(0.42); flop = band(rng.standard_normal(len(t)), 70, 420) * np.exp(-t / 0.05); puff = band(rng.standard_normal(len(t)), 500, 3200) * np.exp(-((t - 0.03) / 0.045) ** 2)
save('paper-land', ends(1.6 * flop / flop.std() * 0.3 + puff / puff.std() * 0.22 + 0.2 * paper(len(t), busy=500) * np.exp(-t / 0.08), 0.006, 0.1), 0.55)
t = T(0.55); rip = crackle(len(t), 2600, 700, 5200, 0.003, 2.2); save('paper-tear', ends(band(rip, 450, 6500) * np.minimum(1, t / 0.05) * (0.6 + 0.8 * slow(len(t), 26)) * np.where(t < 0.42, 1, np.exp(-(t - 0.42) / 0.03)), 0.003, 0.06), 0.55)
# ---- stone on stone, and stone on steel ----
for i, (f, d) in enumerate([(2450, 0.016), (2780, 0.014), (2140, 0.019)]):
    t = T(0.16); tap = band(rng.standard_normal(len(t)), 900, 7000) * np.exp(-t / 0.0012)
    save(f'stone-{i + 1}', ends(ring(t, [(f, 1, d), (f * 1.52, 0.55, d * 0.7), (f * 2.31, 0.3, d * 0.5), (f * 0.41, 0.5, d * 1.3)]) + 1.4 * tap / np.abs(tap).max(), 0.0002, 0.05), 0.6)
n = int(2.0 * R); rumble = band(rng.standard_normal(n), 110, 620) * (0.55 + 0.45 * slow(n, 14, True)); grit = band(crackle(n, 240, 700, 3000, 0.004, 2.4, True), 500, 3600)
save('stone-roll', rumble / rumble.std() + 0.4 * grit / grit.std() * (0.4 + 0.6 * slow(n, 8, True)), 0.55)
# ---- water: bubbles that rise in pitch, over a soft wash ----
def bubbles(n, rate, lo, hi, loop=False):
    y = np.zeros(n); t = 0
    while True:
        t += rng.exponential(R / rate); i = int(t)
        if i >= n: break
        f = np.exp(rng.uniform(np.log(lo), np.log(hi))); d = 0.035 * (700 / f) ** 0.8; m = int(6 * d * R); u = np.arange(m) / R; s = np.sin(2 * np.pi * (f * u + 0.5 * f * 1.6 * u * u / 0.09 * 0.12)) * np.exp(-u / d) * np.minimum(1, u / 0.002) * rng.random() ** 2; j = np.arange(i, i + m)
        if loop: np.add.at(y, j % n, s)
        else: j = j[j < n]; y[j] += s[:len(j)]
    return y
n = int(2.6 * R); wash = band(rng.standard_normal(n), 220, 1100) * (0.4 + 0.6 * slow(n, 3, True)); b = bubbles(n, 38, 330, 1500, True); save('water-move', 0.55 * wash / wash.std() + b / b.std(), 0.55)
t = T(1.1); swell = np.sin(np.pi * np.minimum(1, t / 1.05)) ** 1.5; wash = band(rng.standard_normal(len(t)), 180, 900); b = bubbles(len(t), 46, 380, 1700); save('water-in', ends((0.8 * wash / wash.std() + 0.9 * b / b.std()) * swell, 0.02, 0.2), 0.55)
t = T(0.3); f = 620 + 900 * np.clip(t / 0.09, 0, 1) ** 1.4; save('water-drop', ends(np.sin(2 * np.pi * np.cumsum(f) / R) * np.exp(-t / 0.045) * np.minimum(1, t / 0.004), 0.002, 0.1), 0.5)
# ---- dark matter: something large and very soft going by ----
t = T(1.3); sway = np.exp(-((t - 0.5) / 0.28) ** 2); low = ring(t, [(55, 0.0, 1)]) + np.sin(2 * np.pi * np.cumsum(52 + 20 * sway) / R) * sway; air = band(rng.standard_normal(len(t)), 120, 520) * sway; save('light-bend', ends(low + 0.7 * air / air.std() * 0.4 + 0.12 * np.sin(2 * np.pi * np.cumsum(208 + 80 * sway) / R) * sway, 0.03, 0.3), 0.6)
t = T(0.5); save('light-touch', ends(ring(t, [(392, 1, 0.12), (587, 0.5, 0.09), (784, 0.22, 0.06)]) * np.minimum(1, t / 0.012), 0.004, 0.2), 0.4)
# ---- wall calendar: a printing roller ----
t = T(0.62); clack = sum(ring(t, [(310, 1, 0.012), (760, 0.5, 0.008)], s) for s in (0.02, 0.55)); roll = band(rng.standard_normal(len(t)), 160, 1500) * (0.55 + 0.45 * np.tanh(3 * np.sin(2 * np.pi * 15 * t)) * 0.6) * np.exp(-((t - 0.3) / 0.2) ** 2); save('press', ends(clack + 0.5 * roll / roll.std() * 0.5, 0.002, 0.05), 0.5)
# ---- colour tiles: light wooden tiles ----
for i, f in enumerate((820, 960, 1110)):
    t = T(0.14); tap = band(rng.standard_normal(len(t)), 600, 4000) * np.exp(-t / 0.0016); save(f'tile-{i + 1}', ends(ring(t, [(f, 1, 0.017), (f * 2.76, 0.35, 0.007), (f * 0.5, 0.4, 0.02)]) + 0.8 * tap / np.abs(tap).max(), 0.0003, 0.05), 0.5)
print(sum(p.stat().st_size for p in out.glob('*.ogg')) // 1024, 'KB')
