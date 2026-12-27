"""Works out how much of each printing ink every screen colour needs, and how that ink looks on paper.

No press profile may be copied into the app, so this models the press itself: the sixteen ways four inks can
overlap (Neugebauer), softened by the light that spreads in the paper (Yule and Nielsen), with the dot gain and the
published ink colours of offset printing on coated paper (ISO 12647-2, the condition known as FOGRA39).
Run: python3 scripts/make-inks.py   -> src/print/inks.ts
"""
import base64, itertools, os
import numpy as np

N, YN = 17, 1.8
W = np.array([.9642, 1, .8249])  # D50
def lab2xyz(l):
    l = np.asarray(l, float); fy = (l[..., 0] + 16) / 116; f = np.stack([fy + l[..., 1] / 500, fy, fy - l[..., 2] / 200], -1)
    return np.where(f > 6 / 29, f ** 3, 3 * (6 / 29) ** 2 * (f - 4 / 29)) * W
def xyz2lab(x):
    t = x / W; f = np.where(t > (6 / 29) ** 3, np.cbrt(np.maximum(t, 1e-9)), t / (3 * (6 / 29) ** 2) + 4 / 29)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
M = np.array([[.4360747, .3850649, .1430804], [.2225045, .7168786, .0606169], [.0139322, .0971045, .7141733]])  # sRGB to XYZ, D50
lin = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4)
gam = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055)

# Lab of the solids and their overprints; anything under full black is black.
P = {(0,0,0): (95,0,-2), (1,0,0): (55,-37,-50), (0,1,0): (48,74,-3), (0,0,1): (89,-5,93), (0,1,1): (47,68,48), (1,0,1): (50,-65,27), (1,1,0): (24,22,-46), (1,1,1): (23,0,0)}
prim = []
for k in (0, 1):
    for c in itertools.product((0, 1), repeat=3):
        l = P[c]; prim.append((c + (k,), l if not k else (16 - 8 * sum(c) / 3, 0, 0)))
A = np.array([p[0] for p in prim]); X = lab2xyz([p[1] for p in prim]) ** (1 / YN)
paper = lab2xyz(P[0,0,0])
def gain(a): return a + .15 * 4 * a * (1 - a) * .93
def press(ink):
    """Lab on paper of ink amounts 0 to 1, last axis C M Y K, relative to the paper."""
    a = gain(np.clip(ink, 0, 1))[..., None, :]
    w = np.prod(np.where(A == 1, a, 1 - a), -1)
    return xyz2lab((w @ X) ** YN / paper * W)

g = np.linspace(0, 1, N); rgb = np.stack(np.meshgrid(g, g, g, indexing='ij'), -1).reshape(-1, 3)
RICH = np.array([.74, .64, .62, .93])  # the deepest black of a photograph
y = lin(rgb) @ M.T; dark = lab2xyz(press(RICH))
want = xyz2lab(y * (1 - dark / W) + dark)  # black on screen becomes the deepest black of the inks

# Straight lines in Lab carry strong blues towards violet, so they are turned back a little first.
hue, sat = np.arctan2(want[:, 2], want[:, 1]), np.hypot(want[:, 1], want[:, 2])
turn = np.radians(16) * np.clip(1 - np.abs(np.degrees(hue) + 56) / 35, 0, 1) * np.clip(sat / 90, 0, 1)
want[:, 1], want[:, 2] = sat * np.cos(hue - turn), sat * np.sin(hue - turn)

def solve(k, start=None, want=want):
    c = np.full((len(want), 3), .3) if start is None else start.copy(); step = 1e-3
    f = lambda c: press(np.concatenate([c, k[:, None]], -1))
    weight = np.array([1., 1., 1.])
    for _ in range(40):
        e = (want - f(c)) * weight; J = np.stack([(f(c + step * np.eye(3)[i]) - f(c)) * weight / step for i in range(3)], -1)
        JT = np.swapaxes(J, 1, 2); d = np.linalg.solve(JT @ J + 6 * np.eye(3), (JT @ e[..., None]))[..., 0]
        c = np.clip(c + np.clip(d, -.25, .25), 0, 1)
    return c, np.linalg.norm(want - f(c), axis=-1)
base = solve(np.zeros(len(want)))[0]; best = solve(np.zeros(len(want)))[1]
lo, hi = np.zeros(len(want)), np.ones(len(want))
for _ in range(9):  # the most black that still reaches the colour
    mid = (lo + hi) / 2; _, e = solve(mid, base); ok = e < best + .7; lo = np.where(ok, mid, lo); hi = np.where(ok, hi, mid)
# Black comes in slowly with depth and a little less in strong colours. It never jumps between neighbours,
# or shadows would break into patches wherever a page is shown or printed a little differently.
def black(lab):
    d = np.clip((66 - lab[:, 0]) / (66 - want[0, 0]), 0, 1); return RICH[3] * d ** 1.55 * (1 - .3 * np.clip(np.hypot(lab[:, 1], lab[:, 2]) / 80, 0, 1) * (1 - d))
def even(v, n):
    v = v.reshape(n, n, n)
    for ax in range(3):
        p = np.concatenate([v.take([0], ax), v, v.take([n - 1], ax)], ax); v = (p.take(range(n), ax) + 2 * p.take(range(1, n + 1), ax) + p.take(range(2, n + 2), ax)) / 4
    return v.ravel()
k = np.minimum(black(want), even(np.minimum(lo, black(want)), N) + .02); k[0] = RICH[3]
ink = np.concatenate([solve(k, base)[0], k[:, None]], -1); ink[0] = RICH
grey = np.ptp(rgb, axis=1) < 1e-6
# Small type is black ink alone, so the four plates never have to meet on it.
Ks = np.linspace(0, 1, 2001); Kl = press(np.stack([Ks * 0, Ks * 0, Ks * 0, Ks], -1))[:, 0]
g8 = np.linspace(0, 1, 256); type_ = np.interp(-xyz2lab((lin(g8)[:, None] * W) * (1 - lab2xyz([Kl[-1], 0, 0]) / W) + lab2xyz([Kl[-1], 0, 0]))[:, 0], -Kl, Ks)
over = ink[:, :3].sum(1); ink[:, :3] *= np.minimum(1, (2.95 - ink[:, 3]) / np.maximum(over, 1e-6))[:, None]  # what coated paper can take
seen = press(ink); err = np.linalg.norm(seen - want, axis=-1)
back = lab2xyz(seen); back = (back - dark) / (1 - dark / W)
proof = np.clip(gam(np.clip(back @ np.linalg.inv(M).T, 0, 1)), 0, 1)
b = lambda v: base64.b64encode(np.round(v * 255).astype(np.uint8).tobytes()).decode()

# A colour profile of the same press, so whatever opens the file shows the colours that were meant.
import struct
def tag(sig, body): return sig + b'\0' * 4 + body
s15 = lambda v: struct.pack('>i', int(round(v * 65536)))
def lut16(i, o, n, table, curve=(0, 65535)):
    return tag(b'mft2', struct.pack('>4B', i, o, n, 0) + b''.join(s15(v) for v in np.eye(3).ravel()) + struct.pack('>2H', len(curve), 2) + b''.join(struct.pack('>%dH' % len(curve), *curve) for _ in range(i)) + np.clip(np.round(table), 0, 65535).astype('>u2').tobytes() + struct.pack('>2H', 0, 65535) * o)
G = 9; q = np.linspace(0, 1, G)
lab = press(np.stack(np.meshgrid(q, q, q, q, indexing='ij'), -1).reshape(-1, 4))
a2b = lut16(4, 3, G, np.stack([lab[:, 0] / 100 * 65280, (lab[:, 1] + 128) * 256, (lab[:, 2] + 128) * 256], -1))
B = 13; u = np.linspace(0, 65535, B); T = np.stack(np.meshgrid(u / 65280 * 100, u / 256 - 128, u / 256 - 128, indexing='ij'), -1).reshape(-1, 3); T[:, 0] = np.minimum(T[:, 0], 100)
kb = black(T); ib = np.concatenate([solve(kb, None, T)[0], kb[:, None]], -1); ib[:, :3] *= np.minimum(1, (2.95 - ib[:, 3]) / np.maximum(ib[:, :3].sum(1), 1e-6))[:, None]
b2a = lut16(3, 4, B, ib * 65535)
gamt = lut16(3, 1, 2, np.zeros(8))
text = lambda t: tag(b'desc', struct.pack('>I', len(t) + 1) + t.encode() + b'\0' + b'\0' * 78)
parts = [(b'desc', text('Coated offset paper, modelled')), (b'cprt', tag(b'text', b'Public domain\0')), (b'wtpt', tag(b'XYZ ', b''.join(map(s15, paper)))), (b'A2B0', a2b), (b'A2B1', None), (b'A2B2', None), (b'B2A0', b2a), (b'B2A1', None), (b'B2A2', None), (b'gamt', gamt)]
at, table, body, was = 128 + 4 + 12 * len(parts), b'', b'', None
for sig, data in parts:
    if data is not None: data += b'\0' * (-len(data) % 4); was = (at + len(body), len(data)); body += data
    table += sig + struct.pack('>2I', *was)
total = at + len(body)
icc = struct.pack('>I', total) + b'\0' * 4 + bytes([2, 0x40, 0, 0]) + b'prtrCMYKLab ' + struct.pack('>6H', 2026, 12, 28, 0, 0, 0) + b'acsp' + b'\0' * 28 + b''.join(map(s15, W)); icc += b'\0' * (128 - len(icc)) + struct.pack('>I', len(parts)) + table + body
out = os.path.join(os.path.dirname(__file__), '../src/print/inks.ts')
open(out, 'w').write(f"/* GENERATED by scripts/make-inks.py - do not edit. */\nexport const STEPS = {N};\n/** Cyan, magenta, yellow and black for a cube of screen colours. */\nexport const INKS = '{b(ink)}';\n/** Black ink alone for each of 256 greys. */\nexport const TYPE = '{b(type_)}';\n/** How those inks look on coated paper. */\nexport const PROOF = '{b(proof)}';\n/** A colour profile of the same press. */\nexport const PROFILE = '{base64.b64encode(icc).decode()}';\n")
open(os.environ.get('ICC_OUT', os.devnull), 'wb').write(icc)
print('most ink %.0f%%, difference mean %.1f, grey axis %.2f' % (ink.sum(1).max() * 100, err.mean(), err[grey].max()))
for n, q in {'white': (1,1,1), 'black': (0,0,0), 'grey': (.5,.5,.5), 'red': (1,0,0), 'green': (0,1,0), 'blue': (0,0,1), 'yellow': (1,1,0), 'skin': (.875,.6875,.5625), 'navy': (.0625,.125,.25)}.items():
    i = np.argmin(np.abs(rgb - q).sum(1)); print(n, np.round(ink[i] * 100).astype(int), '->', np.round(proof[i] * 255).astype(int), 'from', np.round(rgb[i] * 255).astype(int))
