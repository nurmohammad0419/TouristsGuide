"""Pictures for the spot videos: a mild colour grade, and depth: the sky is taken apart from the place in front of it, so the
camera can move through the photo and the title can stand behind the houses. Depth is used only when the cut is clean."""
import cv2, numpy as np
cv2.setNumThreads(1)

# ---------- colour ----------
def levels(im):
    """What the whole picture needs: black point, white point, a tint against green skies, and whether it is black and white."""
    s = cv2.resize(im, (320, max(8, 320 * im.shape[0] // im.shape[1])), interpolation=cv2.INTER_AREA)
    lab = cv2.cvtColor(s.astype(np.float32) / 255, cv2.COLOR_RGB2LAB)
    lo, hi = np.percentile(lab[..., 0], .5), max(np.percentile(lab[..., 0], 99.7), 72)
    f = s.astype(np.float32) / 255; sky = (f[..., 2] - f[..., 0] > .08) & (f.mean(2) > .38); sky[len(sky) // 2:] = False
    a = np.median(lab[..., 1][sky]) if sky.mean() > .04 else 0
    return dict(lo=min(lo, 22) * .8, hi=hi, tint=float(np.clip(-6 - a, 0, 4)), grey=float(np.abs(lab[..., 1:]).mean()) < 2.5,
                sat=float(np.clip((30 - np.hypot(lab[..., 1], lab[..., 2]).mean()) / 12, 0, 1)))        # pictures that are strong in colour already stay as they are

def tone(lab, g):
    """The colour change itself, point by point (also written as a LUT for video clips). lab: float, OpenCV scale."""
    L = np.clip((lab[..., 0] - g['lo']) / (g['hi'] - g['lo']), 0, 1); w = np.clip((L - .35) / .5, 0, 1)
    out = lab.copy(); out[..., 0] = np.clip(L + .10 * np.sin((L - .5) * np.pi) * (1 - np.abs(2 * L - 1)), 0, 1) * 98
    if not g['grey']: out[..., 1] = lab[..., 1] * (1 + .08 * g['sat']) + 1.0 * w + g['tint']; out[..., 2] = lab[..., 2] * (1 + .12 * g['sat']) + 1.2 * w - 1.5 * (1 - w)
    return out

def grade(im):
    lab = tone(cv2.cvtColor(im.astype(np.float32) / 255, cv2.COLOR_RGB2LAB), levels(im)); L = lab[..., 0] / 98
    small = cv2.resize(L, None, fx=.125, fy=.125, interpolation=cv2.INTER_AREA)
    lab[..., 0] = np.clip(L + .10 * (L - cv2.resize(cv2.GaussianBlur(small, (0, 0), 5), L.shape[::-1])), 0, 1) * 98      # local contrast
    f = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2RGB), 0, 1); f = np.clip(f + .2 * (f - cv2.GaussianBlur(f, (0, 0), 1.2)), 0, 1)
    return (f * 255).astype(np.uint8)

def cube(im, path, n=25):
    """The same grade as a LUT file for ffmpeg (lut3d), worked out from one frame of the clip."""
    r = np.linspace(0, 1, n, dtype=np.float32); b, g, a = np.meshgrid(r, r, r, indexing='ij')
    x = cv2.cvtColor(np.stack([a, g, b], -1).reshape(1, -1, 3), cv2.COLOR_RGB2LAB)
    y = np.clip(cv2.cvtColor(tone(x, levels(im)), cv2.COLOR_LAB2RGB), 0, 1)[0]
    open(path, 'w').write(f'LUT_3D_SIZE {n}\n' + '\n'.join('%.5f %.5f %.5f' % tuple(v) for v in y) + '\n')

# ---------- depth ----------
SMUDGE = .05
def _fitsky(im, sure):
    """A smooth sky from the pixels that are surely sky; the holes behind palms and houses are filled from around them."""
    h, w = im.shape[:2]; s = 8; m = cv2.erode(sure.astype(np.float32), np.ones((9, 9)))
    small = cv2.resize(im.astype(np.float32) * m[..., None], (w // s, h // s), interpolation=cv2.INTER_AREA); sm = cv2.resize(m, (w // s, h // s), interpolation=cv2.INTER_AREA)
    res = np.zeros_like(small); got = np.zeros_like(sm)
    for sg in (1.5, 4, 10, 25, 60, 140):
        a = cv2.GaussianBlur(small, (0, 0), sg); b = cv2.GaussianBlur(sm, (0, 0), sg); k = np.clip((b - .02) / .3, 0, 1) * (1 - got)
        res += a / np.maximum(b, 1e-4)[..., None] * k[..., None]; got += k
    return cv2.resize(res / np.maximum(got, 1e-3)[..., None], (w, h), interpolation=cv2.INTER_CUBIC)

def _odd(g, keep):
    """Pixels counted as sky that do not fit one smooth sky (blue glass, shaded rock, sea), found with a robust fitted surface."""
    h, w = keep.shape; k = 8; f = cv2.resize(g, (w // k, h // k), interpolation=cv2.INTER_AREA); m = cv2.resize(cv2.erode(keep.astype(np.float32), np.ones((5, 5))), (w // k, h // k), interpolation=cv2.INTER_AREA) > .95
    if m.sum() < 60: return np.zeros_like(keep)
    y, x = np.mgrid[0:h // k, 0:w // k].astype(np.float32); x = x / (w // k) * 2 - 1; y = y / (h // k) * 2 - 1
    A = np.stack([x ** i * y ** j for i in range(4) for j in range(4 - i)], -1); good = m.copy()
    for lim in (.20, .13, .10, .10):
        c = np.linalg.lstsq(A[good], f[good], rcond=None)[0]; r = np.abs(f - A @ c).max(2); good = m & (r < lim)
        if good.sum() < 60: return np.zeros_like(keep)
    model = cv2.resize((A @ c).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC); odd = keep & ((model - g).max(2) > .13)      # darker than the sky there in some colour; bright clouds may stay
    return cv2.dilate(cv2.morphologyEx(odd.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))), np.ones((5, 5))) > 0

def split(im, why=None):
    """(foreground RGBA with colours times alpha, sky RGB) or None when the sky cannot be cut out cleanly."""
    say = why.append if why is not None else lambda x: None
    h, w = im.shape[:2]; g = im.astype(np.float32) / 255; R, G, B = g[..., 0], g[..., 1], g[..., 2]
    cand = ((B - R > .03) & (g.mean(2) > .38) & (G > R - .01)).astype(np.uint8); cand[int(h * .86):] = 0
    k, lab, st, _ = cv2.connectedComponentsWithStats(cand, connectivity=4)
    top = np.zeros(k, bool); top[np.unique(lab[:5])] = True; top[0] = False; keep = top[lab]
    share = keep.mean(); edge = keep[:5].mean()
    if not .07 < share < .72 or edge < .45: say(f'sky {share:.2f} top {edge:.2f}'); return None
    depth = np.where(keep.any(0), h - 1 - np.argmax(keep[::-1], 0), 0); lim = np.percentile(depth, 75)
    if np.percentile(depth, 60) > h * .80: say('sky runs into the ground'); return None
    small = (st[:, 4] <= 400) & (st[:, 1] < lim); big = (st[:, 1] + st[:, 3] / 2 < lim) & (st[:, 4] > 400); small[0] = big[0] = False
    keep |= (small | big)[lab]; keep &= ~_odd(g, keep); sky = _fitsky(im, keep) / 255
    d = np.sqrt((((g - sky) * np.float32([1.2, 1, 1.4])) ** 2).sum(2))
    core = cv2.erode(keep.astype(np.uint8), np.ones((9, 9))) > 0; rough = float(np.percentile(d[core], 95)) if core.any() else 1
    if rough > .055: say(f'clouds {rough:.3f}'); return None
    far = cv2.dilate((~keep).astype(np.uint8), np.ones((5, 5))) > 0; solid = cv2.morphologyEx((~keep).astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9)))
    # along the skyline the place must stand out from the sky: white haze and pale walls do not
    rim = (cv2.dilate(keep.astype(np.uint8), np.ones((25, 25))) > 0) & (cv2.erode(solid, np.ones((7, 7))) > 0)
    faint = float((d[rim] < .13).mean()) if rim.any() else 1
    if faint > .065: say(f'faint skyline {faint:.2f}'); return None
    al = np.where(far, np.clip((d - .05) / .16, 0, 1), 0); al = np.maximum(al, cv2.erode(solid, np.ones((5, 5)))).astype(np.float32)
    al = cv2.ximgproc.guidedFilter(g, al, 3, 1e-4); al = np.clip((al - .04) / .92, 0, 1)
    fg = np.clip((g - sky * (1 - al[..., None])) / np.maximum(al, .15)[..., None], 0, 1); fg = np.where(al[..., None] > .15, fg, g)
    m = cv2.GaussianBlur((al > .01).astype(np.float32), (0, 0), 6)[..., None]
    clean = np.where(cv2.dilate((al > .01).astype(np.uint8), np.ones((9, 9)))[..., None] > 0, sky, g)
    clean = clean * m + np.where(al[..., None] > .01, sky, g) * (1 - m)
    # the finished sky must be smooth: blue glass towers or water taken for sky leave smudges in it
    q = cv2.resize(clean.astype(np.float32), (240, max(8, 240 * h // w)), interpolation=cv2.INTER_AREA); hole = cv2.resize((al > .5).astype(np.float32), (q.shape[1], q.shape[0]), interpolation=cv2.INTER_AREA)
    near = cv2.dilate((hole < .2).astype(np.uint8), np.ones((25, 25))) > 0; dark = (cv2.GaussianBlur(q, (0, 0), 7) - cv2.GaussianBlur(q, (0, 0), 1)).max(2); smudge = float(np.percentile(dark[near], 99.7))
    if smudge > SMUDGE: say(f'smudged sky {smudge:.3f}'); return None
    say(f'ok sky {share:.2f} rough {rough:.3f} faint {faint:.2f} smudge {smudge:.3f}')
    return np.dstack([fg * al[..., None] * 255, al * 255]).astype(np.uint8), np.clip(clean * 255, 0, 255).astype(np.uint8)
