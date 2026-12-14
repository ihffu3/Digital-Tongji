"""The four-storey masonry podium and two-storey glass crown of Zhixin Hall."""

from types import SimpleNamespace
from pathlib import Path
import json
from facade import *
from planted import zx
from classroom import Local
from roofs import vent
from scatter import oval
from media_house import rail

survey = json.loads(Path(__file__).with_name("zhixin.json").read_bytes())
D = SimpleNamespace(**survey['plan'])
H = SimpleNamespace(**survey['lobby'])
palette(
    """
zxbrick=5e5a55 zxbrick2=665f58 zxbrick3=726e68 zxmortar=4a4745 zxshadow=27282b
zxsole=858280 zxband=a7a2a0 zxcurb=999695 zxdado=545250 zxmill=858c93 zxkey=534d45
zxglass=4e646d zxglass2=334147 zxglass3=556269 zxglass4=818586 zxshade=949894 zxblind=b6b7b1
zxg1=71828e zxg2=8e9daa zxg3=859ba5 zxg4=98a5ac zxg5=acb7bd zxg6=647682 zxg7=43596b zxg8=98a6af
zxalum=b2b4b4 zxhinge=596168 zxwall=c8c3b9 crown_zx0=303120 crown_zx1=3f4824 crown_zx2=53582a crown_zx3=655a31 crown_zx4=7c3731 crown_zx5=8e4133
zxstone=c7b49a zxedge=836c52 zxown=96443d zxrose=b36152
zxbronze=66584c zxwire=43362a zxmesh=806a59 zxbrass=a88654 zxchrome=adaca7 zxchar=927450
zxpetal=b52735 zxcopper=8c482f zxceramic=ac5339 zxsoil=5c4436 zxgreen=416039 zxlime=667b33 zxred=772738
zxgold=d68040 zxgold2=ea9f45 zxledge=544c40 zxconcrete=aaa59c zxslate=8e8a83 zxtread=696662
zxvelum=e4ebed zxled=fbebcc zxchalk=f1f2f0 zxmint=dcdedc zxsilver=9ea4a4 zxgraph=434650 zxdot=cddeed
zxoak=bc935f zxoak2=a87f53 zxoak3=d3ad79 zxash=c4a275 zxmaple=d9c19b zxmaple2=c9ac88
zxplush=315564 zxteal=2d4d59 zxseam=7998a0 zxframe=292b2e zxblack=1a1918 zxback=ded1b9
zxsilk=8fadae zxnavy=122752 zxblue=305ebf zxindigo=1a3781 zxcyan=4b94c7 zxsky=adcbea zxsnow=fbfcff
"""
)


class Detail(Local):
    def box(self, l, r, p, q, z, h, m):
        self.B((l + r) * 0.5, (p + q) * 0.5, r - l, q - p, z, h - z, m)

    def text(self, msg, x, y, z, h, m='zxchalk', turn=0.0, depth=0.003):
        if bpy and HI:
            return text3(
                self.b.name + ' · ' + msg.replace(' ', '')[:13],
                msg,
                self.point(x, y, z),
                self.a.t + turn,
                h,
                m,
                self.b.group,
                depth,
            )

    def ellipsoid(self, x, y, z, dx, dy, dz, material, n=12, bands=6):
        oval(self.b, self.point(x, y, z), (dx, dy, dz), material, n, bands, self.a.t)


def element(hall, name, ref, a=zx):
    return Detail(
        Body(
            '智信馆 · ' + name,
            hall.group,
            {'对照': ref, '口径': '根据可见外观及尺度比例建模，进深、楼层关系和内部位置为估计。'},
        ),
        a,
    )


# Ranges are measured along the two street fronts of the north wing using
# the two ground-level photos and the north oblique view. Alternate floors
# have different proportions. A separate setback is modelled for each sash.
NORTH = [
    [(9.43, 16.68), (17.72, 25.14), (26.24, 33.74), (34.74, 42.24), (43.55, 51.47), (52.81, 60.46)],
    [
        (9.53, 12.01),
        (13.18, 14.93),
        (15.63, 20.37),
        (21.55, 23.04),
        (24.08, 28.85),
        (29.65, 31.33),
        (32.11, 36.94),
        (38.18, 39.74),
        (40.54, 45.26),
        (46.24, 48.31),
        (49.21, 53.92),
        (55.33, 57.54),
        (58.44, 60.38),
    ],
    [
        (9.05, 14.28),
        (15.12, 19.79),
        (20.84, 22.71),
        (23.45, 24.62),
        (25.63, 30.28),
        (31.32, 33.43),
        (34.38, 38.93),
        (40.08, 41.85),
        (42.74, 47.36),
        (48.36, 50.07),
        (51.18, 56.1),
        (57.27, 60.08),
    ],
    [
        (9.48, 11.83),
        (13.12, 14.89),
        (15.53, 20.22),
        (21.28, 23.31),
        (24.07, 28.73),
        (29.83, 31.11),
        (32.44, 37.14),
        (38.23, 39.72),
        (40.42, 45.21),
        (46.17, 48.09),
        (49.04, 53.74),
        (55.2, 57.6),
        (58.46, 60.22),
    ],
]
EAST = [
    [
        (37.39, 38.57),
        (41.28, 42.29),
        (43.21, 44.06),
        (47.05, 53.96),
        (54.71, 59.71),
        (60.57, 66.01),
        (66.94, 74.28),
        (75.05, 76.6),
    ],
    [
        (37.37, 38.37),
        (40.92, 42.07),
        (43.72, 45.36),
        (47.09, 49.26),
        (50.05, 54.54),
        (55.72, 61.07),
        (62.34, 67.52),
        (68.45, 70.03),
        (71.06, 75.91),
        (76.51, 78.09),
        (79.19, 81.97),
    ],
    [
        (37.36, 38.38),
        (40.81, 42.01),
        (43.52, 45.49),
        (47.21, 53.27),
        (54.04, 55.73),
        (56.65, 61.17),
        (62.21, 66.82),
        (67.93, 69.77),
        (70.69, 75.07),
        (75.98, 78.19),
        (78.84, 82.14),
    ],
    [
        (37.36, 38.38),
        (40.72, 42.11),
        (43.67, 45.74),
        (47.18, 49.16),
        (49.88, 54.55),
        (55.74, 61.09),
        (62.26, 67.89),
        (68.59, 70.17),
        (71.21, 75.85),
        (76.51, 78.05),
        (79.31, 81.79),
    ],
]


def facade_rows(o, east):
    # Local x runs along the wall. +y is outdoors on the entrance side.
    if east:
        a = o.at(61.343, 0, 0, pi / 2)
        start, end, groups, s = 33.47, D.portal, EAST, -1
    else:
        a = o.at(0, D.portal, 0, 0)
        start, end, groups, s = D.corner, 61.343, NORTH, 1

    def B(l, r, y, th, z, h, m):
        a.B(0.5 * (l + r), s * y, r - l, th, z, h, m)

    def rib(l, r, z, h):
        B(l, r, -0.13, 0.26, z, h, 'zxbrick')

    for z0, z1 in [(0.145, 0.418), (4.131, 5.17), (7.828, 8.811), (11.587, 12.525), (15.301, 16.544)]:
        rib(start, end, z0, z1 - z0)
    B(start, end, -0.119, 0.276, 0.147, 0.131, 'zxcurb')
    B(start, end, -0.09, 0.234, 16.456, 0.21, 'zxbrick')
    for m, (z0, z1) in enumerate([(0.418, 4.131), (5.17, 7.828), (8.811, 11.587), (12.525, 15.301)]):
        height = z1 - z0
        prev = start
        for j, (l, r) in enumerate(groups[m]):
            rib(prev, l, z0, height)
            prev = r
            seed = j * 5 + m * 7 + int(east)
            wd = r - l
            B(l, r, -0.226, 0.078, z0, height, 'zxshadow')
            B(l, r, -0.143, 0.237, z0, 0.071, 'zxsole')
            B(l, r, -0.148, 0.189, z1 - 0.091, 0.091, 'zxhinge')
            size = max(1, round(wd / (1.489 if m == 0 else 1.181)))
            p = wd / size
            for k in range(size):
                u = l + p * k
                # Some brick piers are recessed behind the outer fibre of the facade.
                if m and size >= 4 and k == ((seed % 2) + 1) and seed % 4 != 2:
                    B(u, u + p, -0.138, 0.127, z0, height, 'zxbrick3')
                    continue
                shade = ('zxglass', 'zxglass3', 'zxshade', 'zxglass2', 'zxblind', 'zxglass4')[
                    (seed + 5 * k) % 6
                ]
                if not m:
                    shade = 'zxglass2' if (east or seed % 3) else 'zxglass'
                B(u + 0.018, u + p - 0.018, -0.158, 0.041, z0 + 0.071, height - 0.11, shade)
                B(u - 0.016, u + 0.038, -0.111, 0.074, z0 + 0.051, height - 0.091, 'zxalum')
                bar = z1 - (0.671 if m else 1.114)
                B(u, u + p, -0.108, 0.068, bar, 0.049, 'zxalum')
                if m and (seed + k) % 3:
                    small = z0 + 0.789
                    B(u, u + p, -0.105, 0.071, small, 0.052, 'zxalum')
                    if (seed + 3 * k) % 5 == 1:
                        B(
                            u + 0.054,
                            u + p - 0.024,
                            -0.129,
                            0.022,
                            small + 0.064,
                            bar - small - 0.069,
                            'zxglass2',
                        )
                    elif seed % 3 == 2:
                        B(
                            u + 0.07,
                            u + p - 0.024,
                            -0.127,
                            0.023,
                            small + 0.042,
                            bar - small - 0.05,
                            'zxblind',
                        )
                        if HI:
                            for row in range(12):
                                B(
                                    u + 0.036,
                                    u + p - 0.022,
                                    -0.101,
                                    0.033,
                                    small + 0.137 + row * 0.088,
                                    0.015,
                                    'zxshade',
                                )
                elif not m and (k + seed) % 8 == 3:
                    B(u + 0.051, u + p - 0.044, -0.128, 0.023, z0 + 0.128, 2.076, 'zxblind')
            B(r - 0.054, r, -0.115, 0.077, z0 + 0.027, height - 0.064, 'zxalum')
        rib(prev, end, z0, height)
    if east:
        for center in (79.93, 81.422):
            a.B(center, -0.22, 1.001, 0.445, 5.172, 0.697, 'zxband')
            a.B(center, -0.451, 0.651, 0.031, 5.205, 0.616, 'zxmill')
            a.R((center, -0.451, 5.521), (center, -0.477, 5.521), 0.29, 'zxhinge', 32)
            for j in range(-5, 6):
                a.B(center + 0.046 * j, -0.484, 0.008, 0.025, 5.24, 0.537, 'zxalum')
            for k in [-0.344, 0.344]:
                a.B(center + k, -0.24, 0.076, 0.51, 5.123, 0.055, 'zxkey')
                a.R((center + k, -0.41, 5.122), (center + k, 0, 4.801), 0.021, 'zxmill')


def lattice(o, length, bottom, top, tall):
    # Glazing is set back behind the two projecting stone bands. Individual
    # opening lights have a real upper hinge and a gap along the lower edge.
    stripes = round(length / (1.29 if tall else 1.215))
    step = length / stripes
    rng = random.Random(3348 + stripes)
    height = top - bottom
    styles = (
        (0, 0.16, 0.489, 0.615, 0.86, 1),
        (0, 0.235, 0.397, 0.493, 0.771, 1),
        (0, 0.309, 0.493, 0.606, 0.845, 1),
        (0, 0.099, 0.265, 0.486, 0.701, 0.882, 1),
        (0, 0.252, 0.383, 0.51, 0.783, 0.902, 1),
        (0, 0.184, 0.451, 0.546, 0.619, 0.911, 1),
    )
    for j in range(stripes):
        bars = styles[(j // 2 + j // 5) % 6]
        low = j in (3, 7, 12, 14, 16, 23, 26, 32, 36, 41, 46, 49, 53)
        high = j in (2, 5, 8, 9, 11, 14, 19, 23, 27, 29, 34, 37, 41, 45, 48, 52)
        for k, (s, e) in enumerate(zip(bars, bars[1:])):
            z = bottom + height * s
            h = (e - s) * height
            mid = (j + 0.5) * step
            col = 'zxg' + str(rng.choice((2, 3, 4, 4, 5, 8, 5, 8, 1, 2)) if (j + k * 3) % 9 else 7)
            o.B(mid, 0.082, step - 0.029, 0.088, z + 0.017, h - 0.034, col)
            if HI and (j + 2 * k) % 5 == 3 and h > 1.23:
                o.B(mid, 0.03, step - 0.052, 0.029, z + 0.109, h * 0.409, 'zxg3')
            if not HI or not ((high and k == len(bars) - 2) or (low and k == 1)):
                continue
            rise = min(h - 0.046, 1.012)
            zt = z + h - 0.025
            dz = zt - rise
            w = step * 0.858
            delta = min(0.394, rise * 0.422) * rng.uniform(0.59, 1.06)
            A = (mid - w / 2, 0.012, zt)
            B = (mid + w / 2, 0.012, zt)
            C = (mid + w / 2, -delta, dz)
            E = (mid - w / 2, -delta, dz)
            o.B(mid, 0.011, w, 0.026, dz, rise, 'zxg7')
            o.face([A, E, C, B], 'zxg4')
            for u, v in [(A, B), (B, C), (C, E), (E, A)]:
                o.R(u, v, 0.025, 'zxhinge', 5)
            for x in [-1, 1]:
                o.R(
                    (mid + x * w * 0.414, 0.015, dz + 0.025),
                    (mid + x * w * 0.433, -delta * 0.746, dz + rise * 0.25),
                    0.013,
                    'zxalum',
                    5,
                )
    for j in range(stripes + 1):
        o.B(j * step, 0.031, 0.032, 0.114, bottom, height, 'zxhinge')


def crown(o):
    b = o.b
    l, r, y0, y1 = D.towerWest, D.towerX, D.towerSouth, D.towerY
    zb, zt = D.towerBase, D.towerH
    plan = zx.r((l + r) / 2, (y0 + y1) / 2, r - l, y1 - y0)
    # S1 and dated S11: coordinates are ratios within the same roof plane.
    # This avoids registering a displaced roof edge as a ground-level wall.
    wells = [
        (1.823, 64.052, 28.014, 20.039),
        (-6.171, 37.644, 12.525, 18.364),
        (16.443, 34.523, 12.813, 12.336),
    ]
    well = union(zx.r(*i) for i in wells)
    b.solid(plan.buffer(-0.122, join_style=2) - well, zb + 0.668, zt - zb - 1.032, 'zxhinge', 'roofsand')
    b.solid(plan - well, zb, 0.691, 'zxband', 'zxband')
    b.solid(plan - well, zt - 0.781, 0.768, 'zxband', 'roofsand')
    # Boxed stone edge, joints, narrow metal drip and roof guard rail.
    for x, y, t, length in [
        (l, y0, 0, r - l),
        (r, y0, pi / 2, y1 - y0),
        (r, y1, pi, r - l),
        (l, y1, -pi / 2, y1 - y0),
    ]:
        c = o.at(x, y, 0, t)
        n = round(length / 1.384)
        for j in range(n):
            px = length * (j + 0.5) / n
            for z, h in [(zb, 0.693), (zt - 0.785, 0.785)]:
                c.B(px, 0.007, length / n - 0.013, 0.155, z, h - 0.011, 'zxband' if j % 4 else 'zxsole')
        for z in [zb + 0.688, zt - 0.815, zt - 0.014]:
            c.B(length / 2, 0.004, length + 0.082, 0.172, z, 0.035, 'zxhinge')
        lattice(c, length, zb + 0.719, zt - 0.801, t != 0 and t != pi)
        c.B(length / 2, 0.625, length - 0.323, 0.037, zt + 0.632, 0.037, 'zxhinge')
        for j in range(n):
            c.B((j + 0.5) * length / n, 0.625, 0.034, 0.046, zt, 0.667, 'zxhinge')
    for x, y, L, W in wells:
        o.B(x, y, L, W, zt - 0.41, 0.12, 'zxglass2')
        for i in [-1, 1]:
            o.B(x + i * L * 0.5, y, 0.325, W + 0.41, zt - 0.384, 0.627, 'zxsole')
            o.B(x, y + i * W * 0.5, L + 0.28, 0.265, zt - 0.372, 0.619, 'zxsole')
        nx, ny = round(L / 2.35), round(W / 1.538)
        for j in range(nx + 1):
            o.B(x + L * (j / nx - 0.5), y, 0.084, W, zt - 0.248, 0.321, 'zxalum')
        for j in range(ny + 1):
            o.B(x, y + W * (j / ny - 0.5), L, 0.063, zt - 0.24, 0.317, 'zxalum')
        for j in range(nx):
            for k in range(ny):
                o.B(
                    x + L * ((j + 0.5) / nx - 0.5),
                    y + W * ((k + 0.5) / ny - 0.5),
                    L / nx - 0.098,
                    W / ny - 0.077,
                    zt - 0.187,
                    0.072,
                    ('zxglass', 'zxglass3', 'zxg6', 'zxglass')[(j + k * 2) % 4],
                )
    # The middle overrun and radio equipment are visible behind the upper edge in Z1.
    o.B(13.902, 78.774, 8.612, 8.769, zt - 0.013, 3.448, 'zxbrick2')
    o.B(13.902, 78.774, 8.927, 9.009, zt + 3.435, 0.167, 'zxcurb')
    o.B(24.22, 72.882, 4.396, 6.032, zt - 0.012, 1.844, 'zxg6')
    for x in [10.264, 12.638, 15.134, 17.749]:
        for y in [76.636, 81.444]:
            ht = 1.409 + 0.629 * cos(x + y)
            o.C(x, y, 0.037, zt + 3.581, ht, 'zxmill', 8)
            o.B(x, y, 0.17, 0.188, zt + 3.552 + ht, 0.498, 'zxalum')
    for j in range(12):
        o.R((18.301, 80.632, zt + j * 0.312), (18.301, 81.091, zt + j * 0.312), 0.022, 'zxkey')
    for dy in [80.632, 81.091]:
        o.C(18.301, dy, 0.026, zt, 4.383, 'zxkey', 8)
    for j in range(5):
        vent(b, zx(-17.597, 29.447 + 4.46 * j), zx.t + pi / 2, zt, 3.745, 2.274, 1.186)
    for j in range(5):
        vent(b, zx(25.034, 80.736 + 1.459 * j), zx.t, zt, 3.56, 1.236, 1.094)
    for j in range(14):
        o.B(22.369, 47.619 + j * 2.218, 2.957, 2.19, zt - 0.035, 0.133, 'zxg6')
    for j in range(9):
        o.B(19.505 + j * 0.569, 61.54, 0.094, 28.281, zt + 0.108, 0.164, 'zxhinge')

    if HI:
        # Expansion joints in the waterproofing stop at the skylight kerbs.
        for axis in (0, 1):
            cross0, cross1, start, end = (l, r, y0, y1) if axis == 0 else (y0, y1, l, r)
            count = round((cross1 - cross0) / 3.16)
            for j in range(1, count):
                v = cross0 + (cross1 - cross0) * j / count
                cuts = [(start + 0.12, end - 0.12)]
                for x, y, w, d in wells:
                    if axis == 1:
                        x, y, w, d = y, x, d, w
                    if abs(x - v) > w * 0.5 + 0.16:
                        continue
                    lo, hi = y - d * 0.5 - 0.14, y + d * 0.5 + 0.14
                    cuts = [
                        p
                        for a, b0 in cuts
                        for p in [(a, min(b0, lo)), (max(a, hi), b0)]
                        if p[1] - p[0] > 0.05
                    ]
                for a, b0 in cuts:
                    mid = (a + b0) * 0.5
                    if axis == 0:
                        o.B(v, mid, 0.023, b0 - a, zt - 0.014, 0.011, 'zxslate')
                    else:
                        o.B(mid, v, b0 - a, 0.023, zt - 0.014, 0.011, 'zxslate')
        for x in (10.907, 16.584):
            o.B(x, 83.167, 1.653, 0.061, zt + 0.808, 1.721, 'zxshadow')
            for j in range(22):
                o.B(x, 83.215, 1.692, 0.074, zt + 0.826 + 0.078 * j, 0.035, 'zxhinge')
        for z in (zt + 0.109, zt + 0.249):
            o.R((11.442, 83.22, z), (11.442, 84.117, z), 0.049, 'zxalum')
            o.R((11.442, 84.117, z), (22.995, 84.117, z), 0.049, 'zxalum')
        for j in range(8):
            o.B(11.516 + j * 1.604, 84.117, 0.139, 0.224, zt - 0.013, 0.102, 'zxsole')


def podium(hall, o):
    b = o.b
    ax = zx
    c, st, gy = D.corner, D.stair, D.glass
    g = ax.poly(
        (-28.68, 0.0),
        (-10.986, 0.0),
        (-10.986, 10.638),
        (10.8, 10.638),
        (10.8, 0.0),
        (28.628, 0.0),
        (28.628, 11.36),
        (33.063, 11.36),
        (33.063, 65.919),
        (45.651, 65.919),
        (45.651, 33.472),
        (61.092, 33.472),
        (61.092, D.portal - 0.252),
        (c, D.portal - 0.252),
        (c, 49.564),
        (st, 49.564),
        (st, gy - 0.318),
        (-22.871, gy - 0.318),
        (-22.871, 66.942),
        (-28.68, 66.942),
    )
    b.solid(g, 0.109, 16.194, 'zxbrick', 'roofsand')
    for p, q in edges(g, 5.0):
        mx, my = lerp(p, q, 0.5)
        x = (mx - zx.c[0]) * zx.u + (my - zx.c[1]) * zx.v
        y = -(mx - zx.c[0]) * zx.v + (my - zx.c[1]) * zx.u
        if x > 60.81 or y > 72.728 or st - 0.075 <= x <= c + 0.098 and y > 48.801:
            continue
        hall.windows(p, q)
    cap(b, g, 16.477, 0.336, 0.032, 'zxsole', 'roofsand', False)
    parapet(b, g, 16.47, 0.303, 0.206, 'zxbrick')
    for p, q in edges(g, 14.38):
        rail(b, p, q, 16.769, 0.797, 'facsteel', 0.573)
    facade_rows(o, False)
    facade_rows(o, True)
    # Shadow line between the floating glass box and the podium.
    for x in [-19.268, -7.77, 4.443, 16.876, 26.252]:
        for y in [26.631, 53.34, 76.331]:
            if st < x < c and y > 48:
                continue
            o.B(x, y, 0.846, 0.851, 16.427, D.towerBase - 16.425, 'zxsole')
    o.B(1.771, 34.669, 51.401, 27.617, 16.456, D.towerBase - 16.447, 'zxglass2')
    o.B(19.471, 64.798, 17.794, 32.174, 16.46, D.towerBase - 16.45, 'zxglass2')
    o.B(-18.349, 61.006, 7.928, 25.134, 16.458, D.towerBase - 16.444, 'zxglass2')
    crown(o)


def portal(hall, o):
    c, st, y = D.corner, D.stair, D.glass
    f = D.foot
    b = o.b
    left, right = D.centre + D.spacing / 2, D.centre - D.spacing / 2
    # Beam glazing, continuous louvres, bronze framing and doors.
    gx = c - 17.62 * D.pitch
    center = (gx + c) / 2
    width = c - gx
    for j in range(4):
        z = f + j * D.hop
        o.B(center, y - 0.087, width, 0.061, z + 0.026, D.hop - 0.052, 'libfacadeglass')
        if j < 3:
            low = D.bar + j * D.hop
            for i in range(9):
                o.B(
                    center, y + 0.141, width, 0.213, low + 0.042 + i * (D.band - 0.081) / 8, 0.062, 'zxbronze'
                )
            for z0 in [low, low + D.band]:
                o.B(center, y + 0.039, width, 0.151, z0 - 0.026, 0.051, 'zxmill')
    o.B(center, y - 0.09, width, 0.187, f + 4 * D.hop, 1.136, 'zxglass2')
    for j in range(19):
        x = c if j == 0 else gx if j == 18 else c - (j - 0.263) * D.pitch
        o.B(x, y + 0.035, 0.076, 0.232, f, 16.441, 'zxkey')
        o.B(x, y + 0.169, 0.046, 0.043, f, 16.443, 'zxmill')
    o.B(center, y + 0.145, width + 0.113, 0.156, D.sill - 0.112, 0.198, 'zxalum')
    hall.lampdoor(Axis(zx(D.centre, y + 0.196), zx.t + pi), 6)
    for j in range(5):
        x = c - 0.776 - 1.181 * j
        o.B(x, y + 0.237, 1.11, 0.064, 0.502, 2.154, 'facyellow' if j < 3 else 'zxalum')
    o.B(center, y + 0.245, 8.681, 0.117, D.bar - 0.456, 0.435, 'zxshadow')
    o.text('电 子 与 信 息 工 程 学 院', center, y + 0.326, D.bar - 0.247, 0.285, 'facred', pi, 0.006)
    for x in [left, right]:
        o.B(x, D.column, D.width - 0.031, D.depth - 0.014, f, D.towerBase - f, 'zxsole')
        # Four sides meet with a narrow joint along the stone corner.
        for j in range(12):
            z = f + 1.785 * j
            h = min(D.towerBase - z, 1.776)
            for s in [-1, 1]:
                o.B(x, D.column + s * (D.depth / 2 - 0.011), D.width - 0.006, 0.027, z, h, 'zxwall')
                o.B(x + s * (D.width / 2 - 0.009), D.column, 0.024, D.depth - 0.035, z, h, 'zxwall')
        o.B(x, D.column, D.width + 0.047, D.depth + 0.048, 0.154, 0.168, 'zxcurb')
    for l, r in [
        (st, right - D.width / 2),
        (right + D.width / 2, left - D.width / 2),
        (left + D.width / 2, c),
    ]:
        span = r - l
        o.B((l + r) / 2, D.column - 1.277, span, 3.59, 16.23, D.towerBase - 16.21, 'zxsole')
        o.B((l + r) / 2, D.column + 0.559, span, 0.105, 16.234, D.towerBase - 16.22, 'zxkey')
        n = round(span / 0.127)
        for j in range(n):
            o.B(
                l + (j + 0.5) * span / n,
                D.column + 0.644,
                0.051,
                0.151,
                16.311,
                D.towerBase - 16.34,
                'zxmill',
            )
    # Open bridge returns between glazed atrium and screened stair.
    for z in [4.157, 8.101, 12.103, 16.418]:
        o.B(st + 0.034, 78.324, 1.673, 10.252, z - 0.486, 0.49, 'zxwall')
        o.B(st + 0.873, 78.291, 0.058, 10.233, z, 1.023, 'arailglass')
        o.B(st + 0.9, 78.293, 0.071, 10.368, z + 1.032, 0.074, 'zxmill')
        for j in range(8):
            o.B(st + 0.903, 74.353 + j * 1.283, 0.052, 0.061, z, 1.065, 'zxmill')
    # Lobby side wall below the overhang.
    o.B(c + 0.137, 78.568, 0.273, 9.982, 0.201, 16.353, 'zxbrick')
    for i, s in enumerate(['严谨求实', '团结创新']):
        hall.plate(
            s, c - 0.065, 77.196 + i * 1.862, 10.562 - i * 1.808, 1.036, 'zxbrass', -pi / 2, 0.057, True
        )
    hall.plate('智信馆', c + 0.572, D.portal + 0.048, 6.636, 0.572, 'zxchrome', pi, 0.026, True)
    for j in range(3):
        o.B(c - 0.039, 80.761 + j * 0.608, 0.052, 0.554, 3.267, 0.477, 'zxbrass')
    o.B(c - 0.052, y + 1.026, 0.066, 1.12, f, 2.565, 'zxkey')
    o.B(c - 0.099, y + 1.024, 0.045, 1.013, f + 0.051, 2.36, 'zxshadow')
    o.B(c - 0.148, y + 0.718, 0.137, 0.046, 1.302, 0.279, 'zxmill')
    o.B(c - 0.037, y + 2.911, 0.045, 1.307, 1.812, 0.957, 'zxchalk')
    o.B(c - 0.067, y + 3.319, 0.022, 0.397, 1.829, 0.928, 'zxblue')
    # Plate and folded bronze screen. The internal flights show through the weave.
    ys = D.stairY
    sw = st + 22.87
    for z in [f, 4.11, 7.948, 11.86, 15.294]:
        o.B(st - sw / 2, 79.451, sw - 1.142, 2.28, z - 0.192, 0.212, 'zxsole')
    for k in range(5):
        for span in [0, 1]:
            x = st - (2.483 + 3.116 * span)
            sy0 = 80.433 if span == 0 else 84.706
            stepdir = 1 if span == 0 else -1
            for j in range(12):
                h0 = f + (2 * k + span) * 1.905 + j * 0.1587
                v = sy0 + stepdir * 0.29 * j
                o.B(x, v, 2.911, 0.324, h0, 0.171, 'zxconcrete')
                if j % 3 == 0:
                    o.C(x - 1.239, v, 0.017, h0 + 0.091, 0.91, 'zxhinge', 7)
            o.R(
                (x - 1.239, sy0, f + (2 * k + span) * 1.905 + 1.0),
                (x - 1.239, sy0 + stepdir * 3.19, f + (2 * k + span + 1) * 1.905 + 0.828),
                0.027,
                'zxmill',
            )
        o.B(st - 4.107, 84.213, 6.139, 1.479, f + (2 * k + 1) * 1.905 - 0.142, 0.158, 'zxsole')
    for face, length in [
        (o.at(st, ys, 0, pi), sw),
        (o.at(st, 73.325, 0, pi / 2), ys - 73.325),
        (o.at(-22.87, ys, 0, -pi / 2), ys - 73.325),
    ]:
        n = round(length / 0.108)
        for j in range(n):
            face.B(
                length * (j + 0.5) / n, 0, 0.031, 0.044, f, D.towerBase - f, 'zxbronze' if j % 3 else 'zxmesh'
            )
        for j in range(5):
            face.B(length * j / 4, -0.025, 0.053, 0.076, f, D.towerBase - f, 'zxmesh')
        for z in [f, 4.097, 8.476, 11.93, 15.32, 19.532]:
            face.B(length / 2, -0.033, length + 0.097, 0.098, z, 0.076, 'zxband')
        for j in range(148):
            face.B(length / 2, 0.019, length, 0.016, f + 0.13 * j, 0.013, 'zxwire')
    o.B(st - sw / 2, ys - 0.112, sw - 0.253, 0.042, f, 18.623, 'libinnerglass')
    o.B((c + st) / 2, 78.74, c - st + 0.068, 10.642, 0.058, f - 0.056, 'zxslate')
    for j in range(14):
        for k in range(7):
            o.B(
                c - (j + 0.5) * (c - st) / 14,
                74.501 + 1.469 * k,
                (c - st) / 14 - 0.009,
                1.459,
                f - 0.004,
                0.008,
                'zxconcrete' if (2 * j + 3 * k) % 7 else 'zxslate',
            )


def photinia(fine):
    # Roughly one metre of the clipped beds on either side of the plaque.
    from scatter import ASSET
    from arbor import leaf

    b = Body('智信馆 · 石牌绿篱' + (' · 叶片' if fine else ' · 简模'), ASSET)
    seed = random.Random(51449)
    colors = ['crown_zx' + str(j) for j in range(6)]
    b.block((0, 0), 1.074, 0.915, 0.001, 0.446 if fine else 0.557, colors[0] if fine else colors[2])
    if fine:
        for j in range(145):
            x, y = seed.uniform(-0.494, 0.494), seed.uniform(-0.416, 0.416)
            oval(
                b,
                (x, y, seed.uniform(0.403, 0.49)),
                (0.121, 0.099, 0.116),
                colors[:3],
                5,
                3,
                seed.random() * pi,
                0.23,
                seed,
            )
        for k in range(7250):
            x = seed.uniform(-0.564, 0.564)
            y = seed.uniform(-0.489, 0.489)
            z = seed.uniform(0.038, 0.544)
            a = seed.random() * 2 * pi
            if k < 2700:
                z = seed.uniform(0.492, 0.587) + 0.026 * sin(x * 14 + y * 5) + 0.019 * cos(y * 29)
            elif k < 5200:
                x = (1 if k % 2 else -1) * seed.uniform(0.509, 0.566)
            else:
                y = (1 if k % 2 else -1) * seed.uniform(0.444, 0.483)
            idx = seed.choice([0, 1, 1, 2, 2, 2, 3])
            if z > 0.46 and seed.random() < 0.374 + 0.27 * cos(x * 9 + 2 * y):
                idx = seed.choice([2, 3, 4, 4, 5])
            leaf(
                b,
                (x, y, z),
                a,
                seed.uniform(0.042, 0.085),
                seed.uniform(0.011, 0.026),
                seed.uniform(-0.46, 1.01),
                seed.uniform(-1.31, 1.23),
                colors[idx],
            )
    return b.save((0, 0, 0), True)


def plaque(hall):
    from scatter import cloud, GREEN

    o = element(hall, '石牌与花坛', 'Z3、G1/52。署名及字体仅作外观近似。')
    x, y, z = D.slabX, D.slabY, D.foot
    w, h, d = D.slabW, D.slabHeight, D.slabThickness
    o.B(x, y - d / 2, w - 0.073, d - 0.049, z, h - 0.11, 'zxstone')
    o.B(x, y - d / 2, w, d, z + h - D.slabRim, D.slabRim, 'zxedge')
    # Read from the square. Deliberately spaced separate, shallow relief characters.
    for i, ch in enumerate('电子与信息工程学院'):
        o.text(ch, x + (0.395 - i * 0.099) * w, y - 0.009, z + h * 0.578, 0.292, 'zxown', pi, 0.008)
    for i, ch in enumerate('同济大学'):
        o.text(ch, x - 1.178 - i * 0.132, y - 0.011, z + 0.594, 0.113, 'zxrose', pi, 0.004)
    # Low plinth, two flanking auburn hedges, rows of terracotta flowerpots.
    o.B(x, y - 0.111, w + 0.37, d + 1.74, 0.113, 0.168, 'zxtread')
    spots = []
    for s in (-1, 1):
        q = x + s * (w / 2 + 0.981)
        o.B(q, y - 0.519, 1.294, 4.987, 0.195, 0.181, 'zxtread')
        for j in range(5):
            spots.append(
                (
                    zx(q, y - 2.46 + 0.969 * j, 0.369),
                    zx.t + (pi if (s + j) % 3 else 0),
                    (1.0, 1.0, 1.0 + 0.031 * cos(3 * j + s)),
                )
            )
        o.B(q, y - 2.976, 1.401, 0.131, 0.123, 0.28, 'zxcurb')
        o.B(q, y + 2.006, 1.401, 0.137, 0.133, 0.265, 'zxcurb')
    cloud('石牌矮篱 · 智信馆', GREEN + '/绿篱', spots, photinia(False), photinia(True), '花坛与铺地')
    rng = random.Random(2318)
    for j in range(4):
        n = 22 if j < 3 else 24
        for k in range(n):
            u = x + (0.179 if j < 3 else 0.182) * (k - (n - 1) / 2)
            v = y + 0.171 + 0.213 * j
            base = 0.287 if j <= 2 else 0.202
            o.C(u, v, 0.063, base, 0.126, 'zxceramic', 12, 0.087)
            o.C(u, v, 0.096, base + 0.112, 0.027, 'zxceramic', 12)
            o.C(u, v, 0.085, base + 0.139, 0.007, 'zxsoil', 10)
            for r in range(7):
                t = 2.4 * r + 1.752 * k
                reach = 0.079 + 0.036 * rng.random()
                mid = base + 0.179 + rng.random() * 0.057 + 0.039 * (3 - j)
                end = (u + reach * cos(t), v + reach * sin(t), mid)
                o.R((u, v, base + 0.14), end, 0.0057, 'zxgreen', 5)
                leaf = 'zxgreen' if j == 1 or rng.random() > 0.668 else ('zxlime' if j == 2 else 'zxred')
                oval(o.b, o.point(*end), (0.068, 0.04, 0.023), leaf, 7, 4, t + o.a.t)
                for k2 in (0, 1):
                    phi = t + 2.07 * k2 + 0.23
                    dx, dy = 0.067 * cos(phi), 0.067 * sin(phi)
                    bx, by = u + reach * 0.47 * cos(t), v + reach * 0.47 * sin(t)
                    h = base + 0.16 + (0.017 if k2 else 0.058)
                    root = (bx, by, h)
                    lft = (bx + dx * 0.6 - dy * 0.482, by + dy * 0.6 + dx * 0.482, h + 0.018)
                    rt = (bx + dx * 0.6 + dy * 0.482, by + dy * 0.6 - dx * 0.482, h + 0.026)
                    tip = (bx + dx, by + dy, h + 0.031)
                    crest = (bx + dx * 0.56, by + dy * 0.56, h + 0.034)
                    o.face([root, crest, tip, lft], leaf)
                    o.face([root, rt, tip, crest], leaf)
                if j % 3 == 0:
                    for n in range(5):
                        phi = t + n * 2 * pi / 5
                        oval(
                            o.b,
                            o.point(
                                end[0] + cos(phi) * 0.017,
                                end[1] + sin(phi) * 0.017,
                                mid + 0.029 + sin(2 * phi) * 0.006,
                            ),
                            (0.026, 0.019, 0.011),
                            'zxpetal' if n % 3 else 'zxred',
                            5,
                            3,
                            o.a.t + phi,
                        )
                    o.ellipsoid(end[0], end[1], mid + 0.035, 0.009, 0.009, 0.007, 'zxgold', 6, 3)
    o.finish()


def apron(hall, o):
    b = o.b
    pad = zx.poly(
        (-32.242, 83.284),
        (-22.96, 74.156),
        (-22.873, 71.591),
        (8.358, 72.32),
        (8.435, 83.275),
        (61.51, 83.27),
        (61.312, 94.61),
        (9.39, 94.61),
        (4.549, 101.743),
        (-25.18, 101.793),
    )
    b.solid(pad, 0.019, 0.117, 'zxcurb', 'zxslate')
    o.B(63.162, 58.497, 3.7, 50.91, 0.022, 0.115, 'zxtread')
    # Clear path between the portals and the plaque, set down to the asphalt at the side.
    o.B(-3.98, 92.647, 27.416, 18.437, 0.136, 0.043, 'zxdado')
    for k in range(19):
        for j in range(14):
            x = -16.97 + 1.443 * k
            y = 84.084 + 1.317 * j
            o.B(x, y, 1.436, 1.311, 0.169, 0.031, 'zxconcrete' if (k + j * 3) % 5 else 'zxslate')
    o.B(-2.776, 83.602, 22.291, 0.279, 0.16, 0.098, 'zxsole')
    for j in range(2):
        o.B(35.782, 84.012 + 0.427 * j, 51.733, 0.421, 0.129, 0.086 - j * 0.036, 'zxcurb')
    o.B(35.381, 87.996, 51.537, 6.93, 0.124, 0.027, 'zxdado')
    for j in range(40):
        o.B(62.442, 34.091 + 1.235 * j, 2.176, 1.226, 0.134, 0.027, 'zxcurb')
    o.B(62.974, 62.734, 2.706, 23.237, 0.151, 0.107, 'zxsole')
    for j in range(3):
        o.B(64.604 + j * 0.295, 62.758, 0.294, 22.781, 0.115, 0.115 - 0.036 * j, 'zxconcrete')
    for i in range(4):
        o.B(-0.34, 4.183 + i * 1.69, 2.312, 1.725, 0.028, 0.123, 'paving')
    o.B(0, 5.188, 20.313, 9.79, 0.011, 0.061, 'lawn')
    b.line(
        zx.pts((-26.0, -3.339), (-1.87, -3.339), (0.0, -1.723), (0.0, 3.716)), 2.54, 0.056, 0.058, 'paving'
    )
    if not HI:
        return
    hall.posies(Axis(zx(17.418, 84.379), zx.t + pi), 5.662, 0.221, ['facpink', 'facred', 'facgold'])
    for x in (10.341, 15.861, 20.371, 25.396):
        hall.grow(x, 84.065, 0.211, 1.439, 2114 + int(x))
    for x in (12.731, 21.561):
        o.B(x, 84.482, 3.712, 0.067, 1.093, 0.047, 'zxchrome')
        for j in range(12):
            o.C(x - 1.842 + 0.341 * j, 84.482, 0.014, 0.198, 0.904, 'zxchrome', 8)
    plaque(hall)


def build(hall):
    o = Detail(hall.b, zx)
    podium(hall, o)
    portal(hall, o)
    apron(hall, o)
    hall.b.save()
    if HI:
        from zhixin_lobby import foyer
        from zhixin_auditorium import auditorium

        foyer(hall)
        auditorium(hall)


def views(cam):
    from mathutils import Matrix, Vector
    from zhixin_auditorium import AUD as a

    for n, label, dist in [
        (165, '北侧两翼与玻璃体', 66.0),
        (463, '悬挑与铜网楼梯', 53.0),
        (464, '门廊与校训', 31.0),
        (465, '门前石牌', 6.62),
        (466, '共享大厅', 15.679),
    ]:
        info = survey['views'][str(n)]
        eye = Vector(info['eye'])
        rot = Matrix(info['rotation'])
        ob = cam(f'{n} 智信馆 · {label}', eye, eye + rot @ Vector((0, 0, -dist)), 0, info['lens'])
        if ob:
            ob.rotation_euler = rot.to_euler()
            ob.data.shift_x, ob.data.shift_y = info['shift']
            ob.data.sensor_fit = 'HORIZONTAL'
            ob.data.clip_start = 0.057
            ob['对照'] = info['source']

    def lens(n, title, p, q, length, frame=zx):
        ob = cam(str(n) + ' 智信馆 · ' + title, frame(*p), frame(*q), 0, length)
        if ob:
            ob.data.clip_start = 0.041

    lens(166, '校训', (-6.65, 92.672, 1.906), (7.689, 77.681, 7.472), 35.32)
    lens(167, '玻璃拼格', (-30.565, 109.937, 16.55), (-2.516, 90.536, 24.092), 42.685)
    lens(168, '迎新桌', (-5.32, 65.783, 1.713), (-1.553, 53.242, 3.885), 26.646)
    lens(169, '东南天井', (84.948, -58.947, 87.854), (13.75, 46.353, 6.341), 36.11)
    lens(467, '窗洞与遮阳帘', (2.395, 96.373, 5.357), (17.386, 83.54, 8.246), 38.941)
    lens(468, '院牌与盆花', (-5.643, 93.467, 1.356), (-3.137, 90.66, 1.001), 35.183)
    lens(469, '铜网与斜梯', (-10.746, 93.377, 3.241), (-15.317, 84.814, 5.241), 25.614)
    lens(470, '资料领取处', (-2.555, 61.176, 1.551), (-4.051, 59.044, 1.158), 43.146)
    lens(471, '连廊与开放楼梯', (-7.634, 55.578, 2.341), (4.754, 63.835, 4.475), 24.676)
    lens(472, '117 报告厅 · 从讲台看座席', (0.341, 2.177, 1.953), (0.044, 12.632, 2.627), 16.27, a)
    lens(473, '117 报告厅 · 智信讲堂', (-1.833, 11.028, 3.639), (0.041, 0.071, 2.265), 27.891, a)
    lens(474, '117 报告厅 · 翻板椅', (4.818, 3.973, 1.455), (3.596, 5.297, 0.904), 34.423, a)
    lens(475, '117 报告厅 · 错层木吊顶', (-4.941, 5.532, 1.944), (0.597, 9.311, 4.811), 19.156, a)
    lens(476, '117 报告厅 · 讲台', (3.396, 3.796, 1.563), (2.201, 1.761, 1.451), 41.644, a)
    lens(477, '三处天窗', (50.822, 69.114, 94.212), (2.367, 55.817, 22.527), 32.223)
    lens(478, '晚照中的悬挑', (-76.572, 134.31, 19.745), (-2.568, 71.263, 13.731), 41.145)
