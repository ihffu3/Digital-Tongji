"""Pengyuan. Recessed south bays, brick reveals and return glazing.

The residence shell is not the same on all four sides. P2 / 05 and 33 give
the rhythm of the front; P2 / 03 and 32 show the ends and reverse. Small
objects on the balconies are inventions, with a fixed seed per block.
"""

from pengyuan import *

palette(
    """
pgterracotta=b36951 pgsunface=c77f5c pgrail=969c9c pgrailcap=d0cebb pgunder=9e9084
pgfabric=ddd1b5 pgslip=677a83 pgwhite=ebebe4 pgfold=969995 pgcoral=bf8063
pgblanket=44525d pgblouse=ece5da pgvest=495264 pgbath=7195a1 pgjean=536a85
pgshirts=8e6261 pgrecess=524c42 pgbrushed=909897 pgbalcony=cdc9bf pgbluegray=728191
pgfin=697785 pgglaze=5f737f pgbrickdot=8d4938 pggap=773f33 pgmarble=c5c5bd
pgborder=efeee8 pgtimber=ad855e pgshadow=424a51 pgcement=c2bcb2 pgalloy=758390
"""
)


def envelope(j):
    left = -0.926 - 6 * bay - section['margin'] if j == 6 else -18.599 if j == 7 else -18.993
    size = 12 * bay + 2 * section['margin'] if j == 6 else 41.694 if j == 7 else 41.818
    pitch = bay if j == 6 else (size - 0.84) / 12
    return left, left + size, pitch


def outline(a, j):
    left, right, _ = envelope(j)
    return a.poly(
        (-L, 2.4 if j == 6 else -2.57),
        (-L, -W + 2.313 if j == 6 else -3.335),
        (left, -W + 2.313 if j == 6 else -3.335),
        (left, -W),
        (right, -W),
        (right, -W + 2.893),
        (L, -W + 2.893),
        (L, W),
        (-L, W),
    )


def fabric(b, a, x, y, z, m, r):
    # Draped over the clothes pole. Edges use a shallow alternating pleat.
    w = r.uniform(0.368, 0.715)
    drop = r.uniform(0.533, 0.941)
    for k in range(2):
        top = None
        for i in range(9):
            u = i / 8.0 - 0.5
            fold = 0.019 * cos(i * 2.546) + 0.008 * sin(i * 3.69)
            x1 = x + w * u
            pts = (
                a(x1, y + 0.017 * k, z - 0.001),
                a(x1, y + (-0.017 if not k else 0.031) + fold, z - 0.147),
                a(
                    x1 + 0.041 * u,
                    y + 0.024 + 0.04 * k + fold * 1.72,
                    z - drop + 0.038 * u + 0.013 * cos(i * 0.93),
                ),
            )
            if top:
                for t in (0, 1):
                    b.face((top[t], pts[t], pts[t + 1], top[t + 1]), m)
            top = pts
    for s in (-1, 1):
        pg(b, a, x + s * w * 0.336, y - 0.011, 0.022, 0.034, z - 0.038, 0.082, 'pgwhite')


def hanger(b, a, x, y, z, shirt, r):
    # A gently folded double-sided fabric tube, tapered sleeves and a neck.
    # Use a local seed so changing the stitching cannot move other clothes.
    import math

    rng = random.Random(int(9971 * x + 9843 * z))
    phase = rng.uniform(0.0, 2 * pi)
    lift = rng.uniform(0.026, 0.067)
    length = rng.uniform(0.689, 0.89)
    slant = rng.uniform(-0.076, 0.076)
    detail = abs(x + 12.88) < 1.021 and 19.0 < z < 21.2

    def wire(p, q, r=0.0075, m='pgalloy'):
        b.rod(a(*p), a(*q), r, m, 7 if detail else 4)

    top = (x, y, z - 0.101)
    for sign in (-1, 1):
        wire(top, (x + sign * 0.219, y, z - 0.224))
    wire((x - 0.216, y, z - 0.224), (x + 0.216, y, z - 0.224))
    wire(top, (x, y, z - 0.028))
    last = None
    for i in range(11):
        t = -pi / 2 + i * 0.468
        q = (x + 0.032 * cos(t), y + 0.041 * cos(t), z + 0.013 + 0.043 * sin(t))
        if last:
            wire(last, q, 0.006, 'pgwhite')
        last = q

    def point(t, v, s):
        u = cos(t)
        w = 0.235 + 0.016 * cos(v * 2 * pi) + v * 0.014
        fold = 0.014 * cos(11 * u + phase - v * 1.64) + 0.006 * cos(24 * u + v) + 0.014 * sin(7 * u - v * 0.919)
        dx = w * u + v * slant
        dy = sin(t) * (0.032 + lift * v * 0.853 + fold) + 0.067 * v * v + 0.03 * u * v
        shoulder = 0.219 - 0.071 * (1.0 - abs(u)) + 0.025 * math.exp(-((u / 0.253) ** 2))
        drop = shoulder + (length + 0.012 * sin(u * 4) - shoulder) * v
        return a(x + dx, y + dy, z - drop + s)

    def shell(p, steps, seg, trim=False):
        older = None
        for v in steps:
            new = [p(i * 2 * pi / seg, v) for i in range(seg)]
            if older:
                for i in range(seg):
                    b.face([older[i - 1], new[i - 1], new[i], older[i]], shirt, True)
            older = new
        if detail and trim:
            for i in range(seg):
                b.rod(new[i], new[i - 1], 0.0033, shirt, 5)

    seg = 36 if detail else 13
    shell(
        lambda t, v: point(t, v, 0),
        [0.0, 0.19, 0.33, 0.48, 0.613, 0.749, 0.83, 0.923, 1.0] if detail else [0.0, 0.46, 1.0],
        seg,
        True,
    )
    for s in (-1, 1):

        def arm(t, v):
            u = 0.167 + 0.146 * v + 0.087 * sin(t) * (0.851 + v * 0.159)
            return a(
                x + s * u + 0.007 * v,
                y + 0.053 * cos(t) + 0.018 * v + 0.009 * sin(t * 3 + v),
                z - 0.217 - 0.231 * v + 0.041 * sin(t),
            )

        shell(arm, [0, 0.272, 0.641, 1.0] if detail else [0, 1], 12 if detail else 7, True)
    if detail:
        for sign in (-1, 1):
            last = None
            for i in range(19):
                t = pi * i / 18
                q = (x + 0.082 * cos(t), y + sign * 0.045 * sin(t), z - 0.154 - 0.059 * sin(t))
                if last:
                    wire(last, q, 0.011, shirt)
                last = q
        if shirt == 'pgjean':
            for j in range(2):
                for i in range(36):
                    t = i * pi / 18
                    u = t + pi / 18
                    b.rod(point(t, 0.76 + j * 0.052, 0), point(u, 0.76 + j * 0.052, 0), 0.005, 'pgfabric', 5)


def balcony(b, a, j, k, i, x, z, d, pitch, r, room):
    y = -W
    pg(b, a, x, y + 0.571, pitch + 0.024, 1.487, z - 0.034, 0.222, 'pgbalcony')
    pg(b, a, x, y + 0.532, pitch - 0.052, 1.178, z + 0.185, 0.019, 'pgunder')
    # There is a real bed / desk scene behind two of these windows.
    if not room:
        yy = y + 1.296
        pg(b, a, x, yy + 0.061, pitch - 0.026, 0.114, z + 0.152, d - 0.181, 'pggrey')
        pg(
            b,
            a,
            x,
            yy - 0.043,
            pitch - 0.637,
            0.067,
            z + 0.198,
            d - 0.412,
            r.choice(['glass', 'glass4', 'glass4', 'glass3']),
        )
        pg(b, a, x, yy - 0.096, pitch - 0.604, 0.058, z + d * 0.739, 0.061, 'pgonyx')
        for off in (-0.382, -0.127, 0.126, 0.382):
            pg(b, a, x + pitch * off, yy - 0.096, 0.053, 0.064, z + 0.189, d - 0.391, 'pgscreen')
        if r.random() < 0.57:
            offset = r.choice([-0.893, 0.86])
            pg(
                b,
                a,
                x + offset,
                yy - 0.156,
                0.688,
                0.024,
                z + 0.239,
                d - 0.621,
                r.choice(['pgcurt', 'pgfold', 'pgfabric', 'pgslip']),
            )
        if (3 * k + 7 * i + j) % 6 == 0:
            AC_POINTS.append((a(x + 0.917, y + 0.677, z + 0.212), a.t, (0.72, 0.637, 0.78)))
    # The thin vertical bars reveal the door, rather than an opaque balcony.
    width = pitch - 0.238
    pg(b, a, x, y + 0.091, width, 0.078, z + 0.282, 0.046, 'pgrail')
    pg(b, a, x, y + 0.091, width, 0.075, z + 1.139, 0.046, 'pgrail')
    pg(b, a, x, y + 0.083, width, 0.089, z + 1.243, 0.051, 'pgrailcap')
    for s in (-1, 0, 1):
        pg(b, a, x + s * (width * 0.5 - 0.096), y + 0.091, 0.051, 0.071, z + 0.192, 1.051, 'pgrail')
    if not HI:
        return
    for t in range(18):
        pg(b, a, x + (t / 17 - 0.5) * width, y + 0.094, 0.018, 0.023, z + 0.298, 0.911, 'pgrail')
    pg(b, a, x, y + 0.635, 2.679, 0.036, z + d - 0.435, 0.033, 'silver')
    for sign in (-1, 1):
        pg(b, a, x + sign * 1.203, y + 0.635, 0.018, 0.03, z + d - 0.439, 0.44, 'pgchrome')
    if room:
        return
    choice = r.random()
    if choice < 0.178:
        fabric(
            b,
            a,
            x + r.uniform(-0.76, 0.76),
            y + 0.632,
            z + d - 0.436,
            r.choice(['pgblouse', 'pgbath', 'pgcoral', 'pgblanket', 'pgwhite']),
            r,
        )
    elif choice < 0.396:
        for t in range(r.choice((1, 2, 3))):
            hanger(
                b,
                a,
                x - 0.646 + t * 0.624,
                y + 0.635,
                z + d - 0.426,
                r.choice(['pgvest', 'pgjean', 'pgblouse', 'pgwhite', 'pgshirts']),
                r,
            )


def front(b, a, j):
    r = random.Random(992 + j)
    left, right, pitch = envelope(j)
    mid = (left + right) * 0.5
    width = right - left
    bot = base(j)
    y = -W
    edge = mid - 6 * pitch
    # The seventh residence stands on a recessed, two-level colonnade.
    start = bot if j == 7 else 0.125
    for i in range(12):
        p = edge + (i + 0.5) * pitch
        if j != 7:
            low = section['low'] if j == 6 else 3.996
            pg(b, a, p, y + 0.797, pitch + 0.032, 0.28, 0.139, low - 0.151, 'pggrey')
            pg(b, a, p, y + 0.637, pitch - 0.146, 0.086, 0.213, low - 0.4, 'glass4' if i % 4 else 'glass')
            for dx in [-0.413, 0.012, 0.41]:
                pg(b, a, p + dx * pitch, y + 0.548, 0.069, 0.146, 0.2, low - 0.263, 'pgchrome')
            for dz in [0.216, 1.032, 1.871, 2.742, low - 0.142]:
                pg(b, a, p, y + 0.554, pitch - 0.142, 0.133, dz, 0.058, 'pgchrome')
            balcony(b, a, j, -1, i, p, low, bot - low, pitch, r, False)
        for k in range(15):
            z = storey(j, k)
            balcony(b, a, j, k, i, p, z, storey(j, k + 1) - z, pitch, r, j == 6 and k == 5 and i in (5, 6))
    for k in range(0, 16, 3):
        z = storey(j, k)
        pg(b, a, mid, y + 0.266, width, 0.584, z - 0.091, 0.503 if k < 15 else 0.361, 'pgside')
        pg(b, a, mid, y - 0.065, width, 0.112, z - 0.083, 0.465 if k < 15 else 0.328, 'pgface')
        pg(b, a, mid, y - 0.132, width, 0.044, z + 0.364 if k < 15 else z + 0.216, 0.046, 'pgsunface')
    for i in range(13):
        side = i == 0 or i == 12
        x = edge + i * pitch
        wide = i % 2
        run = 1.171 if wide else 0.352
        if side:
            run = 1.024
            x = left + run / 2 if i == 0 else right - run / 2
        hgt = H - start
        pg(b, a, x, y + 0.537, run, 1.394, start, hgt, 'pgpiers' if wide else 'pgface')
        if not wide:
            continue
        pg(b, a, x, y - 0.183, run * 0.762, 0.09, start + 0.044, hgt - 0.082, 'pgterracotta')
        pg(b, a, x, y - 0.235, 0.047, 0.053, start + 0.123, hgt - 0.226, 'pgbrickdot')
        for u in [-0.469, -0.337, 0.337, 0.469]:
            pg(b, a, x + u, y - 0.208, 0.061, 0.046, start + 0.036, hgt - 0.111, 'pgsunface')
        if HI:
            for q in range(1, 30):
                z = bot + (H - bot) * q / 30
                pg(b, a, x, y - 0.238, 0.87, 0.028, z, 0.019, 'pggap')
    pg(b, a, mid, y + 0.395, width, 1.066, H - 0.447, 0.449, 'pgside')
    pg(b, a, mid, y - 0.103, width, 0.218, H - 0.082, 0.087, 'pgsunface')
    pg(b, a, mid, y - 0.124, width, 0.057, H - 0.626, 0.083, 'pggap')
    # The shoulder steps back at the service end of the bar.
    pg(b, a, right - 0.19, y + 1.71, 0.398, 3.469, bot, H - bot, 'pgside')
    pg(b, a, (L + right) / 2, y + 2.967, L - right, 0.247, start, H - start - 3.276, 'glass4')
    for k in range(15):
        pg(b, a, (L + right) / 2, y + 2.841, L - right, 0.198, storey(j, k), 0.262, 'pgchrome')
    if j == 6:
        pg(b, a, left + 0.177, y + 1.223, 0.354, 2.516, 0.117, H - 0.117, 'pgside')
        pg(b, a, (left - L) / 2, y + 2.378, left + L, 0.18, 0.118, H - 5.713, 'glass3')
        pg(b, a, (left - L) / 2, y + 2.459, left + L, 0.415, H - 5.676, 0.489, 'pgside')
        for k in range(15):
            pg(b, a, (left - L) / 2, y + 2.284, left + L, 0.143, storey(j, k), 0.218, 'pgdeck')
        for i in range(4):
            pg(b, a, -L + (left + L) * (i + 0.04) / 3.12, y + 2.252, 0.065, 0.118, 0.123, H - 4.771, 'pgchrome')
    else:
        stair_end(b, a, j, left, bot)


def stair_end(b, a, j, left, bot):
    # Blade screens turn the corner. The narrow stair projects beyond
    # the wider brick housing on this side of the block.
    dx = -22.754
    y = -3.407
    low = base(j)
    pg(b, a, left + 0.16, -W + (W + y) / 2, 0.346, W + y + 0.226, low, H - low, 'pgside')
    pg(b, a, (-L + left) * 0.5, 5.259, L + left, 5.998, low, H - low - 0.215, 'pgside')
    pg(b, a, -L + 0.517, 5.37, 1.04, 5.741, low, H - low, 'pgside')
    pg(b, a, -L + 0.216, 2.417, 0.465, 0.454, low, H - low - 0.117, 'pgside')
    for u in [4.929, 5.738, 6.547]:
        pg(b, a, -L - 0.033, u, 0.11, 0.251, low, H - low - 0.273, 'pgbrickdot')
        for k in range(15):
            pg(b, a, -L - 0.024, u, 0.137, 0.115, storey(j, k) + 0.473, 2.062, 'pggap')
    # The top corner rises through a full band of red masonry.
    x1 = left + 0.025
    pg(b, a, dx + 0.295, 1.38, 0.587, 7.389, low, H - low - 1.431, 'glass3')
    pg(b, a, (dx + x1) / 2, y + 0.207, x1 - dx, 0.395, low, H - low - 1.431, 'glass3')
    for k in range(16):
        z = storey(j, k)
        pg(b, a, dx - 0.011, -0.821, 0.123, 5.423, z + 0.285, 0.372, 'pgfin')
        pg(b, a, (dx + x1) / 2, y - 0.029, x1 - dx, 0.172, z + 0.285, 0.372, 'pgfin')
    for i in range(18):
        pg(b, a, dx - 0.11, y + 0.136 + i * 0.315, 0.339, 0.068, low, H - low - 1.311, 'pgfin')
        pg(b, a, dx - 0.296, y + 0.106 + i * 0.315, 0.045, 0.115, low, H - low - 1.314, 'pgrailcap')
    for i in range(13):
        pg(b, a, dx + 0.083 + i * 0.314, y - 0.067, 0.064, 0.34, low, H - low - 1.32, 'pgfin')
        pg(b, a, dx + 0.083 + i * 0.314, y - 0.246, 0.096, 0.039, low, H - low - 1.319, 'pgrailcap')
    pg(b, a, dx - 0.18, y - 0.149, 0.254, 0.22, low, H - low - 1.31, 'pgrailcap')
    pg(b, a, (dx + x1) * 0.5, -0.777, x1 - dx + 0.611, 5.882, H - 1.72, 0.395, 'pgfin')
    if j == 7:
        pg(b, a, (dx + x1) * 0.5, -0.69, x1 - dx + 0.771, 6.4, low - 0.526, 0.532, 'pgsoffit')
        pg(b, a, (dx + x1) * 0.5, -0.69, x1 - dx + 0.872, 6.478, low - 0.35, 0.285, 'pgcap')
    else:
        for i in range(5):
            pg(b, a, -L + 0.531, -2.618 + i * 2.316, 1.124, 0.787, 0.147, low - 0.171, 'pgmarble')
