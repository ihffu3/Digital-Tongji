"""Ningyuan. Three academic units, entrance arcade and atrium.

C1 and C5 jointly constrain the entrance and the lettering. W1 shows
the south elevation before the trees grew. The rest is inferred, in
particular the arrangement of the two public exhibition spaces.
"""

from pathlib import Path
from types import SimpleNamespace
import json
from facade import *
from planted import ny
from classroom import Local
from scatter import oval
from media_house import rail
from roofs import vent

survey = json.loads(Path(__file__).with_name('ningyuan_pose.json').read_bytes())
D = SimpleNamespace(**survey['portal'])
Modern = SimpleNamespace(**survey['modern'])
S = SimpleNamespace(**survey['south'])
H = SimpleNamespace(**survey['room'])
# Keep the front door at the same threshold as the exhibition room.
A = Axis(ny(12.478 + H.mid, 34.358 - H.west), ny.t + pi / 2)
palette(
    """
nytile=cebb96 nysand=c9b18c nycream=d3c3a5 nysoot=514637 nybrown=827460 nyfoot=6f6963
nyface=989697 nycorner=b6b5b1 nygrid=55524c nyblack=262326 nyband=4d4945 nylid=836349 nyshadow=342c26
nybronze=7b6050 nybrick=9c5438 nyacrylic=f3f5f1 nyred=d22019 nygold=d5a63f nynickel=939ca0
nyglass1=56626a nyglass2=545e64 nyglass3=72746e nyglass4=3e5057 nyglass5=48575c nyglass6=838682
nyblind=b5aea1 nysill=9d9486 nyroll=7a7873 nynavy=1b3171 nyclaret=721e23 nyflag=b5231d
nygray=9a9692 nychalk=e3e4e1 nyoff=f0ede1 nyplate=baa480 nydusk=454247 nystone=adaca9
nyfloor=b1aca2 nyline=645e55 nyglow=f5e4bd nyseat=2b353b nywhite=eff1e9 nyrust=b6452d
"""
)


class N(Local):
    def text(self, s, x, y, z, h, m='nywhite', t=0.0, depth=0.002):
        if bpy and HI:
            return text3(
                self.b.name + ' · ' + s.replace(' ', '')[:14],
                s,
                self.point(x, y, z),
                self.a.t + t,
                h,
                m,
                self.b.group,
                depth,
            )

    def ellipse(self, x, y, z, w, d, h, m, n=15, k=7, r=0):
        oval(self.b, self.point(x, y, z), (w, d, h), m, n, k, self.a.t + r)

    def panel(self, x0, x1, y0, y1, z0, z1, m):
        self.B(0.5 * (x0 + x1), 0.5 * (y0 + y1), x1 - x0, y1 - y0, z0, z1 - z0, m)


def part(hall, name, ref, ax=ny):
    return N(
        Body('宁远馆 · ' + name, hall.group, {'来源': ref, '注': '空间、陈设和构造根据公开图片与比例推绘。'}),
        ax,
    )


def unit(hall, index):
    x = -0.512 + index * S.pitch
    w = S.width / 2
    o = N(hall.b, ny).at(x, S.edge)
    a = o.a
    b = o.b
    depth = 18.093 - S.edge
    cut = S.notch * 0.5
    apron = a.r(0, depth / 2, S.width, depth)
    b.solid(apron - a.r(0, 0, S.notch, 5.335), -0.074, S.sill + 0.074, 'nyfoot', 'nystone')
    # W1: five closely spaced slots on each side of the inset door.
    for sx in (-1, 1):
        for j in range(3):
            z0 = S.sill + j * (S.deck - S.sill - 0.27) / 3
            z1 = S.sill + (j + 1) * (S.deck - S.sill - 0.27) / 3
            bottom = z0 + (0.731 if j else 0.858)
            top = z1 - 0.853 if j else z1 - 0.472
            left, right = (-w, -cut) if sx < 0 else (cut, w)
            o.panel(left, right, -0.033, 0.202, z0, bottom, 'nysand')
            o.panel(left, right, -0.033, 0.202, top, z1, 'nytile')
            start = left
            for k in range(5):
                u = (-7.86 if sx < 0 else 3.422) + k * 1.228
                o.panel(start, u - 0.287, -0.033, 0.202, bottom, top, 'nytile' if k % 3 else 'nysand')
                slit(o, u, bottom, top, 0.574, 13 * index + j * 5 + k + (2 if sx > 0 else 0))
                start = u + 0.287
            o.panel(start, right, -0.033, 0.202, bottom, top, 'nytile')
            if HI:
                for row in range(1, 9):
                    o.B(
                        (left + right) / 2,
                        -0.034,
                        right - left,
                        0.005,
                        z0 + (z1 - z0) * row / 9,
                        0.009,
                        'nybrown',
                    )
        o.B(sx * (cut - 0.071), 1.224, 0.145, 2.497, S.sill, 9.109, 'nytile')
        o.B(sx * (w + 0.072), 1.537, 0.134, 1.108, S.sill, S.deck - S.sill - 0.27, 'nyglass2')
        if HI:
            for j in range(14):
                o.B(sx * (w + 0.081), 1.537, 0.163, 1.124, 0.405 + j * 0.988, 0.077, 'nygrid')
    for j in range(2):
        z = S.sill + j * 4.536
        o.B(0, 2.43, S.notch, 0.244, z, 4.548, 'nysoot')
        hall.stripe(a(-cut + 0.162, 2.241), a(cut - 0.162, 2.241), z + 0.01, 3.931, 3, 'nyglass1', 'nygrid')
        for dz in (0.817, 2.31, 3.678):
            o.B(0, 2.159, S.notch - 0.29, 0.124, z + dz, 0.054, 'nynickel')
        if not j:
            for u in (-0.088, 0.088):
                o.C(u, 2.067, 0.018, z + 0.76, 0.773, 'nynickel', 10)
    o.B(0, 0.616, S.notch + 0.312, 3.926, S.cap - 0.323, 0.324, 'nyband')
    o.B(0, -1.383, S.notch + 0.354, 0.13, S.cap - 0.529, 0.59, 'nycorner')
    hall.rails(a(-cut, -1.245), a(cut, -1.245), S.cap - 0.053, 0.726)
    for j in range(3):
        o.B(0, 1.214 - 0.281 * j, S.notch, 4.4 - 0.558 * j, 0.041 + 0.116 * j, 0.118, 'nystone')
    o.B(0, -5.252, 2.989, 10.51, 0.026, 0.061, 'facfloor')
    ztop = S.deck - 0.27
    o.B(0, 0.341, S.notch + 0.014, 0.709, 9.381, ztop - 9.381, 'nytile')
    for j in (-1, 0, 1):
        c = o.at(0, -0.145)
        slit(c, j * 1.132, 10.136, 12.892, 0.575, 23 + j)
    # The side and rear wings have much less photographic coverage.
    hall.slits(
        a(w, 0),
        a(w, depth),
        S.sill,
        ztop,
        3,
        [(v, 0.614) for v in [1.076, 3.789, 5.156, 6.523, 9.41, 10.777, 13.66, 15.02, 16.38]],
    )
    hall.slits(
        a(-w, depth),
        a(-w, 0),
        S.sill,
        ztop,
        3,
        [(v, 0.612) for v in [1.926, 3.346, 6.233, 7.633, 10.401, 11.8, 13.2, 16.442]],
    )
    hall.slits(a(w, depth), a(-w, depth), S.sill, ztop, 3)
    b.solid(apron.buffer(0.105, join_style=2), ztop, 0.27, 'nycream', 'nycorner')
    for p, q in edges(apron):
        hall.rails(p, q, S.deck, 0.41)
    g = a.r(0, 9.32 - S.edge, 16.525, 14.699)
    for p, q in edges(g):
        l = dist(p, q)
        n = round(l / 0.928)
        ax = Axis(p, angle(p, q))
        hall.stripe(p, q, S.deck, S.skirt - S.deck, n, 'nyglass4', 'nygrid')
        b.band(p, q, 0.12, 16.554, 0.064, 'nygrid', 0.052, 0.054)
        for j in [0, 1, 5, n - 6, n - 4, n - 1]:
            b.block(
                ax(l * (j + 0.5) / n, -0.134),
                l / n - 0.027,
                0.129,
                S.deck,
                S.skirt - S.deck - 0.03,
                'nybrick',
                ax.t,
            )
    Y = S.trim + S.depth / 2 - S.edge
    o.B(0, Y, S.over, S.depth, S.skirt, S.roof - S.skirt, 'nyface')
    o.B(0, Y, S.over - 0.153, S.depth - 0.106, S.skirt - 0.085, 0.09, 'nylid')
    roof = a.r(0, Y, S.over, S.depth)
    o.B(0, Y, S.over - 0.239, S.depth - 0.235, S.roof - 0.149, 0.158, 'tar')
    parapet(b, roof, S.roof - 0.182, 0.184, 0.148, 'nycorner')
    if HI:
        for j in range(46):
            o.B(0, Y - S.depth * 0.489 + 0.428 * j, S.over - 0.16, 0.018, S.skirt - 0.092, 0.02, 'nyshadow')
        for p, q in edges(roof):
            n = round(dist(p, q) / 1.241)
            for j in range(n):
                b.block(
                    lerp(p, q, (j + 0.5) / n), 0.013, 0.042, S.skirt, S.roof - S.skirt, 'nygrid', angle(p, q)
                )


def slit(o, u, z, top, w, seed):
    o.B(u, 0.141, w, 0.118, z, top - z, 'nyblack')
    o.B(u, 0.076, w - 0.066, 0.053, z + 0.066, top - z - 0.134, 'nyglass' + str(1 + seed % 6))
    o.B(u, 0.005, w + 0.048, 0.201, z - 0.017, 0.051, 'nysill')
    if not HI:
        return
    for s in [-1, 1]:
        o.B(u + s * (w / 2 - 0.019), 0.044, 0.044, 0.093, z, top - z, 'nyband')
    m = z + (top - z) * 0.596
    o.B(u, 0.036, w, 0.092, m, 0.039, 'nygrid')
    if seed % 9 in (0, 3):
        d = -1 if seed % 2 else 1
        c = o.at(u + d * (w / 2 - 0.017), -0.012, 0, 0.74 * d)
        c.B(-d * w * 0.467, 0, w - 0.042, 0.036, z + 0.081, m - z - 0.11, 'nyglass4')
        for p in (0, -d * (w - 0.065)):
            c.B(p, 0, 0.034, 0.057, z + 0.052, m - z - 0.022, 'nygrid')
        for h in (z + 0.059, m - 0.043):
            c.B(-d * w * 0.467, 0, w - 0.022, 0.056, h, 0.046, 'nygrid')
    elif seed % 5 == 2:
        for j in range(11):
            o.B(u, 0.044, w - 0.083, 0.041, top - 0.116 - 0.069 * j, 0.046, 'nyblind')


def office(hall):
    b = hall.b
    o = N(b, ny)
    w, joint = D.wall, D.joint
    foot = ny.poly(
        (-8.504, 64.01),
        (-8.504, 57.945),
        (1.79, 57.945),
        (23.114, 69.007),
        (23.114, 38.274),
        (32.55, 38.274),
        (32.55, D.south),
        (D.front, D.south),
        (D.front, joint),
        (w, joint),
        (w, D.end),
    )
    b.solid(foot - ny.r(34.623, 48.872, 24.167, 23.166), -0.109, 0.401, 'facgranite')
    for p, q in [
        ((w, D.end), (-8.504, 64.01)),
        ((-8.504, 64.01), (-8.504, 57.945)),
        ((1.79, 57.945), (23.114, 69.007)),
        ((23.114, 69.007), (23.114, 54.08)),
    ]:
        hall.slits(ny(*p), ny(*q), 0.294, D.hem - 0.483, 4)
    hall.slits(ny(23.114, 54.08), ny(23.114, 38.274), 10.244, D.hem - 0.483, 2)
    cap(b, foot, D.hem - 0.363, 0.346, 0.056, 'nycream', 'tar', False)
    parapet(b, foot, D.hem - 0.363, 0.355, 0.194, 'nycream')
    rooftop(b, foot - ny.r(33.813, 49.451, 29.23, 23.346), D.hem - 0.335, 618)
    # Sidewall to the right of the glazed entrance and the tall window
    # slots in the east wing. Their reveals extend through the stone courses.
    o.panel(22.981, w, joint, joint + 0.343, 0.074, D.hem, 'nytile')
    o.panel(22.99, 43.282, 53.773, 54.142, 0.073, D.hem - 0.419, 'nytile')
    c = o.at(w, joint, 0, pi / 2)
    width = D.end - joint
    for h, ht in [(0.198, 0.294), (0.489, 0.234)]:
        c.B(width / 2, -0.029, width, 0.44, h, ht, 'nyfoot' if h < 0.4 else 'nybrown')
    start = 0.0
    for g in range(6):
        for i in range(3 if g != 4 else 2):
            x = 1.743 + g * 5.177 + i * 1.272
            if x + 0.433 >= width:
                break
            c.panel(start, x - 0.338, -0.051, 0.264, 0.72, D.hem, 'nytile' if (g + i) % 3 else 'nycream')
            c.B(x, 0.182, 0.678, 0.167, 0.722, D.ceiling - 0.703, 'nyglass' + str(1 + (g * 2 + i) % 6))
            c.B(x, 0.113, 0.678, 0.245, D.ceiling, D.hem - D.ceiling, 'nytile')
            for k in range(1, 5):
                top = D.ceiling - (4 - k) * 3.861
                c.B(x, 0.049, 0.666, 0.161, top - 1.44, 0.048, 'nygrid')
                c.B(x, 0.102, 0.75, 0.211, top - 3.858, 0.799, 'nyface')
                if HI and k == 1:
                    for r in range(31):
                        c.B(x, 0.014, 0.689, 0.078, 1.054 + r * 0.078, 0.046, 'nyroll')
                if HI and (k + g * 2 + i) % 5 == 0:
                    q = c.at(x - 0.32, 0.037, 0, -0.611)
                    q.B(0.332, 0, 0.641, 0.041, top - 2.983, 1.555, 'nyglass2')
                    for u in [0.014, 0.643]:
                        q.B(u, 0, 0.043, 0.072, top - 3.0, 1.633, 'nygrid')
                    for z in [top - 3.0, top - 1.414]:
                        q.B(0.33, 0, 0.676, 0.069, z, 0.04, 'nyband')
            for s in [-1, 1]:
                c.B(x + s * 0.31, 0.067, 0.043, 0.122, 0.72, D.ceiling - 0.676, 'nyband')
            start = x + 0.338
    c.panel(start, width, -0.051, 0.264, 0.72, D.hem, 'nytile')
    if HI:
        for j in range(1, 44):
            c.B(width / 2, -0.053, width, 0.006, 0.629 + j * 0.414, 0.009, 'nybrown')
    c.B(width / 2, -0.018, width + 0.14, 0.439, D.hem - 0.071, 0.078, 'nycorner')
    hall.plate('宁 远 馆', w + 0.06, joint + 1.07, 6.15, 0.473, 'nybronze', pi / 2, 0.044)
    # A partly recessed lift lobby and door in the end wall.
    o.B(44.817, joint - 0.032, 1.846, 0.121, 0.463, 2.975, 'nyshadow')
    for s in (-1, 1):
        o.B(44.784 + s * 0.382, joint - 0.108, 0.757, 0.073, 0.573, 2.756, 'nyface')
    o.B(44.82, joint - 0.205, 0.792, 0.042, 3.738, 0.352, 'nybronze')
    # Roof edge, shadow line, underside battens and side return.
    x0 = D.eave - D.cut
    o.panel(x0, D.eave, D.south, joint, D.underside, D.cape, 'nycorner')
    o.panel(x0, D.eave - 0.095, D.south + 0.104, joint, D.underside - 0.049, D.underside + 0.009, 'nylid')
    o.panel(x0 + 0.167, D.eave - 0.171, D.south + 0.193, joint - 0.221, D.cape - 0.03, D.cape + 0.008, 'tar')
    if HI:
        for k in range(60):
            o.B(
                (x0 + D.eave) / 2,
                D.south + 0.211 + 0.39 * k,
                D.cut - 0.119,
                0.014,
                D.underside - 0.055,
                0.012,
                'nyshadow',
            )
        for k in range(22):
            o.B(
                D.eave, D.south + 0.222 + k * 1.078, 0.014, 0.021, D.underside, D.cape - D.underside, 'nygrid'
            )
        for k in range(12):
            o.B(x0 + 0.42 + k * 1.11, D.south, 0.018, 0.016, D.underside, D.cape - D.underside, 'nygrid')
    # Glazing is backed at the spandrels. The lower hall stays transparent.
    o.panel(23.176, D.front - 0.641, 38.285, 54.121, 10.01, 10.457, 'nycream')
    o.panel(D.front - 0.646, D.front - 0.41, D.first, D.last, 10.044, D.underside, 'nyband')
    front = o.at(D.front, D.first, 0, pi / 2)
    curtain(front, D.last - D.first, 18)
    curtain(o.at(32.41, D.first), D.front - 32.41, 10)
    o.B(
        D.front - 0.073,
        (D.last + joint) / 2,
        0.323,
        joint - D.last + 0.015,
        D.sill,
        D.underside - D.sill,
        'nytile',
    )
    for j in range(48):
        o.B(32.524, 30.701, 0.31, 14.36, 5.055 + 0.262 * j, 0.083, 'nygrid')
    for j in range(11):
        o.B(32.689, 23.61 + 1.397 * j, 0.051, 0.061, 4.94, 12.701, 'nyface')
    o.panel(23.114, 32.412, 38.119, 38.396, 4.845, D.underside, 'nyglass2')
    for j in range(48):
        o.B(27.751, 37.943, 9.41, 0.352, 5.055 + 0.262 * j, 0.088, 'nygrid')
    for j in range(7):
        o.B(23.37 + 1.479 * j, 37.848, 0.058, 0.051, 4.943, 12.67, 'nyface')
    # Door and the shallow, wood-lined canopy under the large projecting roof.
    o.panel(22.93, D.lip + 0.453, 38.202, joint, 0.191, D.step, 'nyfloor')
    o.panel(D.front - 0.288, D.lip, D.start, joint, D.porch, D.sill, 'nycorner')
    o.panel(D.front - 0.296, D.lip - 0.044, D.start, joint, D.porch - 0.034, D.porch + 0.037, 'nylid')
    for k in range(24):
        y = D.start + 0.147 + 0.925 * k
        o.B(D.lip + 0.003, y, 0.018, 0.019, D.porch, D.sill - D.porch, 'nygrid')
        o.B((D.front + D.lip) / 2, y, 2.347, 0.012, D.porch - 0.039, 0.015, 'nyshadow')
        if k % 3 == 1:
            o.C(44.745, y, 0.119, D.porch - 0.047, 0.049, 'nygrid', 16)
            o.C(44.745, y, 0.09, D.porch - 0.052, 0.012, 'nyglow', 16)
    o.panel(D.front - 0.212, D.front + 0.124, D.stop, joint, D.step, D.porch, 'nytile')
    facade(o.at(D.front, D.first, 0, pi / 2), D.stop - D.first, 18, True)
    facade(o.at(32.491, D.first), D.front - 32.491, 10)
    facade(o.at(23.174, D.first), 32.491 - 23.174, 9)
    for k in range(3):
        o.B(26.157 + 2.564 * k, 38.04, 0.307, 0.147, 0.562, 4.124, 'nycream')
    for k in range(3):
        o.B(
            45.542 + 0.907 * k,
            48.667,
            4.856 - 0.91 * k,
            20.889,
            0.117 + 0.156 * (2 - k),
            0.158,
            'nygray' if k == 2 else 'nystone',
        )
        o.B(47.959 + 0.452 * k, 48.667, 0.042, 20.874, 0.262 + 0.156 * (2 - k), 0.017, 'nygrid')
    # Paver courses stop before the yellow kerb at the avenue.
    o.B(56.528, 48.281, 17.413, 21.374, 0.024, 0.09, 'nyfloor')
    for k in range(22):
        for j in range(25):
            o.B(
                48.279 + k * 0.763,
                38.215 + j * 0.851,
                0.758,
                0.846,
                0.111,
                0.007,
                ('nygray', 'nystone', 'nyfloor', 'nyfloor')[(j * 17 + k * 11 + k // 3) % 4],
            )
    ramp(o)
    if HI:
        forecourt(hall)


def curtain(o, w, n):
    module = w / n
    dz = D.head - D.sill
    o.B(w / 2, 0.119, w, 0.294, D.head, D.underside - D.head, 'nyshadow')
    for j in range(19):
        o.B(w / 2, -0.047, w, 0.087, D.head + 0.061 + 0.119 * j, 0.027, 'nygrid')
    for j in range(n + 1):
        x = j * module
        o.B(x, 0.023, 0.087, 0.186, D.sill, dz, 'nygrid')
        o.B(x, -0.082, 0.052, 0.047, D.sill, dz, 'nyface')
        if j == n:
            break
        pm = (j + 0.5) * module
        levels = [0.0, 0.145, 0.448, 0.526, 0.643, 0.759, 0.899, 1.0]
        for i, (a, b) in enumerate(zip(levels, levels[1:])):
            z = D.sill + a * dz
            h = dz * (b - a)
            o.B(pm, 0.012, module, 0.109, z, 0.067 if i != 1 else 0.051, 'nyband')
            opened = i == 4 and j in (1, 4, 7, 10, 13, 15, 17)
            if opened:
                o.B(pm, 0.083, module - 0.064, 0.041, z, h, 'nyblack')
                x0 = x + 0.061
                x1 = x + module - 0.061
                corners = [
                    (x0, -0.237, z + 0.06),
                    (x1, -0.237, z + 0.06),
                    (x1, -0.025, z + h - 0.022),
                    (x0, -0.025, z + h - 0.022),
                ]
                o.face(corners, 'nyglass6')
                for p, q in zip(corners, corners[1:] + corners[:1]):
                    o.R(p, q, 0.029, 'nygrid', 6)
            else:
                k = 1 + (j % 5 + int(i >= 4) + int(j == 3)) % 6
                o.B(pm, 0.057, module - 0.04, 0.047, z + 0.035, h - 0.032, 'nyglass' + str(k))
            if HI and j % 5 == 2 and i in (1, 3, 5):
                for t in range(2):
                    o.B(pm, -0.018, module - 0.076, 0.033, z + h * 0.721 + 0.057 * t, 0.026, 'nysill')


def facade(o, w, n, entrance=False):
    step = w / n
    door = 9
    half = 2
    for j in range(n + 1):
        x = j * step
        central = entrance and abs(j - door) < half
        lo = 3.799 if central else D.step
        o.B(x, 0.0, 0.067, 0.154, lo, D.porch - lo, 'nyband')
        if j == n:
            break
        central = entrance and door - half <= j < door + half
        lo = 3.799 if central else D.step
        for z in [lo, 3.791, 4.768]:
            o.B(x + step / 2, 0.028, step, 0.12, z, 0.069, 'nygrid')
        for z, top in [(lo, 3.796), (3.857, 4.767), (4.816, D.porch)]:
            if top > z + 0.01:
                o.B(x + step / 2, 0.01, step - 0.062, 0.023, z, top - z, 'libfacadeglass')
        if not central and j % 4 == 1:
            o.B(x + step / 2, -0.045, step, 0.028, 1.63, 0.099, 'nyband')
    if not entrance:
        return
    width = step * 4
    c = door * step
    o.B(c, 0.001, width, 0.214, 3.538, 0.34, 'nyface')
    o.B(c, -0.057, width, 0.133, 3.831, 0.205, 'nyblack')

    for s in (-1, 1):
        for y, off in [(0.07, 0.354), (-0.072, 0.161)]:
            x = c + s * (width / 2 - off)
            o.B(x, y, step - 0.044, 0.026, D.step, 2.948, 'libfacadeglass')
            for side in [-1, 1]:
                o.B(x + side * step * 0.477, y, 0.039, 0.047, D.step, 2.958, 'nygrid')
            for z in [D.step, 1.56, 3.491]:
                o.B(x, y, step - 0.04, 0.042, z, 0.049, 'nyband')
    o.B(c, -0.205, 0.328, 0.044, 3.741, 0.087, 'nyshadow')
    o.B(c, 0, width, 0.187, D.step - 0.019, 0.026, 'nynickel')


def ramp(o):
    start, end, y = 46.127, 55.674, 59.879
    for s in [0, 1]:
        h = D.step if s == 0 else 0.128
        x = start if s == 0 else end
        o.B(x, y, 1.224, 1.958, 0.075, h - 0.075, 'nygray')
    for t in [-0.913, 0.913]:
        a = [(start, y + t, 0.084), (end, y + t, 0.084), (end, y + t, 0.126), (start, y + t, D.step)]
        o.face(a if t < 0 else a[::-1], 'nyface')
        for j in range(7):
            u = j / 6
            x = start + u * (end - start)
            z = D.step + (0.126 - D.step) * u
            o.C(x, y + t, 0.034, z, 0.925, 'nynickel', 9)
            o.C(x, y + t, 0.061, z, 0.073, 'nygrid', 10)
        for h in [0.133, 0.267, 0.402, 0.543, 0.911]:
            o.R((start, y + t, D.step + h), (end, y + t, 0.126 + h), 0.036 if h > 0.81 else 0.017, 'nynickel')
    o.face(
        [
            (start, y - 0.913, D.step),
            (end, y - 0.913, 0.126),
            (end, y + 0.913, 0.126),
            (start, y + 0.913, D.step),
        ],
        'nygray',
    )
    for j in range(49):
        t = j / 49
        o.B(start + t * (end - start), y, 0.031, 1.808, D.step + (0.126 - D.step) * t, 0.005, 'nybrown')


OLD = '宁远馆 · AUTO 旧牌'
NEW = '宁远馆 · CAEE 新牌'


def change(view):
    if not bpy:
        return
    old = int(view) in (185, 479, 480, 500)
    for group, visible in ((OLD, old), (NEW, not old)):
        c = bpy.data.collections.get(group)
        if c:
            c.hide_viewport = c.hide_render = not visible


def emblem(o, x, z, size, m):
    # A small lattice picked out in relief, simplified from C10.
    for j in range(8):
        a = j * pi / 4
        w, h = size * 0.129, size * 0.146
        u = x + cos(a) * size * 0.35
        v = z + sin(a) * size * 0.35
        p = [(u + w, v), (u, v + h), (u - w, v), (u, v - h)]
        for side in (-0.052, 0.0):
            o.face([(x0, side, z0) for x0, z0 in (p if side < 0 else p[::-1])], m)
        for (x0, z0), (x1, z1) in zip(p, p[1:] + p[:1]):
            o.face([(x0, 0, z0), (x1, 0, z1), (x1, -0.052, z1), (x0, -0.052, z0)], m)


def nameplate(o):
    # The small line beneath the Chinese name is an approximation.
    a = o.at(D.lip + 0.053, 50.834, 0, pi / 2)
    for u in (-1.72, -0.75, 0.05, 0.764, 1.657, -2.647):
        a.B(u, 0.078, 0.038, 0.091, D.sill - 0.015, 0.975, 'nygrid')
    for h in (0.038, 0.442, 0.77):
        a.B(-0.444, 0.062, 4.858, 0.052, D.sill + h, 0.041, 'nygrid')
    a.text('汽车与能源学院', 0, -0.022, D.sill + 0.644, 0.518, 'nyacrylic', 0, 0.019)
    a.text('COLLEGE OF AUTO & ENERGY', 0, -0.018, D.sill + 0.179, 0.287, 'nyacrylic', 0, 0.016)
    emblem(a, -2.632, D.sill + 0.528, 1.025, 'nyacrylic')
    # Stone sign on the right. The back, base and lettering are inferred.
    b = o.at(60.553, 64.211, 0, pi / 2 - 0.296)
    b.B(0, 0, 3.24, 0.345, 0.338, 1.406, 'nyfloor')
    b.B(0, -0.006, 3.218, 0.322, 1.743, 0.024, 'nystone')
    for s in [-1, 1]:
        b.B(s * 1.193, 0, 0.248, 0.254, 0.081, 0.263, 'nyfoot')
        b.B(s * 1.193, 0, 0.387, 0.392, 0.034, 0.142, 'nygray')
    emblem(b.at(0, -0.172), -1.057, 1.023, 0.793, 'nyband')
    b.text('同 济 大 学', 0.433, -0.182, 1.433, 0.172, 'nyband', 0, 0.004)
    b.text('汽车与能源学院', 0.432, -0.184, 1.041, 0.281, 'nyband', 0, 0.005)
    b.text('COLLEGE OF AUTOMOTIVE AND ENERGY ENGINEERING', 0.432, -0.183, 0.728, 0.084, 'nyband', 0, 0.004)


def versions(hall):
    for historic, group in [(True, OLD), (False, NEW)]:
        c = N(
            Body(
                group,
                hall.group + '/' + group,
                {
                    '来源': ('C1、C5、C6' if historic else 'C9、C10、C11'),
                    '说明': '依据公开照片描绘，顶部小字和支撑结构依据比例绘制。',
                },
            ),
            ny,
        )
        sculpt(c, historic, D if historic else Modern)
        if not historic:
            nameplate(c)
        c.finish()
    change(0)


def sculpt(o, historic, D):
    # The four letters are built as extruded sections. Their counters are
    # open and the supporting legs rise above the turf as seen in C1.
    h = D.size
    x = D.letterX
    z = max(D.base, 0.196)

    def block(u, v, w, t, m='nyacrylic'):
        o.B(x - 0.083, D.letterY + h * u, 0.166, h * w, z + v * h, h * t, m)

    def rib(a, b, m):
        y0, z0 = a
        y1, z1 = b
        o.face([(x, y0, z0), (x - 0.166, y0, z0), (x - 0.166, y1, z1), (x, y1, z1)], m, True)

    def shell(t):
        return [(D.letterY + u * h, z + v * h) for u, v in t]

    def solid(loop, mat):
        p = shell(loop)
        o.face([(x, *v) for v in p], mat)
        o.face([(x - 0.166, *v) for v in p[::-1]], mat)
        for a, b in zip(p, p[1:] + p[:1]):
            rib(a, b, mat)

    def stroke(u, arc, close):
        a = shell([(u + y, z) for y, z, r, s in arc])
        b = shell([(u + r, s) for y, z, r, s in arc])
        for i in range(len(a) if close else len(a) - 1):
            j = (i + 1) % len(a)
            q = [a[i], a[j], b[j], b[i]]
            o.face([(x, *v) for v in q], 'nyacrylic')
            o.face([(x - 0.166, *v) for v in q[::-1]], 'nyacrylic')
            rib(a[j], a[i], 'nyacrylic')
            rib(b[i], b[j], 'nyacrylic')

    block(0, 0, 0.241, 1)
    curves = []
    for i in range(104):
        t = -2 * pi * i / 104
        v = (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t) + 17) / 29
        curves.append((D.heart + 0.491 * sin(t) ** 3, v))
    solid(curves, 'nyred')
    for s in (-1, 1):
        y = D.letterY + h * (D.heart + s * 0.158)
        o.B(x - 0.094, y, 0.066, 0.045, z, 0.276, 'nygrid')
        o.B(x - 0.094, y, 0.194, 0.105, z - 0.021, 0.023, 'nynickel')
    # Tapered A, crossbar, U, tapered terminals and an annular O.
    for s in (-1, 1):
        pts = [(D.a + s * 0.398, 0), (D.a + s * 0.19, 0), (D.a, 1), (D.a + s * 0.121, 1)]
        solid(pts if s < 0 else pts[::-1], 'nyacrylic')
    block(D.a, 0.203, 0.518, 0.16)
    block(D.a, 0.839, 0.198, 0.161)
    if historic:
        for s in (-1, 1):
            block(D.u + 0.079 + s * 0.29, 0.35, 0.201, 0.65)
        stroke(
            D.u + 0.079,
            [
                (0.382 * cos(t), 0.359 + 0.357 * sin(t), 0.198 * cos(t), 0.359 + 0.177 * sin(t))
                for t in np.linspace(pi, 2 * pi, 39)
            ],
            False,
        )
        block(D.t, 0, 0.213, 0.827)
        block(D.t, 0.817, 0.774, 0.183)
        stroke(
            D.o,
            [
                (0.442 * cos(t), 0.505 + 0.504 * sin(t), 0.223 * cos(t), 0.505 + 0.315 * sin(t))
                for t in np.linspace(0, 2 * pi, 64, endpoint=False)
            ],
            True,
        )
        supports = (0, D.u, D.o)
    else:
        stroke(
            D.c,
            [
                (0.417 * cos(t), 0.506 + 0.504 * sin(t), 0.234 * cos(t), 0.506 + 0.327 * sin(t))
                for t in np.linspace(0.202 * pi, 1.798 * pi, 62)
            ],
            False,
        )
        for t in (0.202 * pi, 1.798 * pi):
            rib(
                (D.letterY + (D.c + 0.417 * cos(t)) * h, z + (0.506 + 0.504 * sin(t)) * h),
                (D.letterY + (D.c + 0.234 * cos(t)) * h, z + (0.506 + 0.327 * sin(t)) * h),
                'nyacrylic',
            )
        for u in (D.e, D.last):
            block(u - 0.22, 0, 0.179, 1)
            for level, w in ((0.0, 0.434), (0.423, 0.402), (0.833, 0.434)):
                block(u - 0.131 + w * 0.5, level, w, 0.167)
        supports = (0, D.c, D.a, D.e, D.last)
    for y in supports:
        o.B(x - 0.083, D.letterY + y * h, 0.14, 0.152, 0.159, z - 0.146, 'nyband')
    for i in range(13):
        u = D.letterY - 0.101 + i * 0.499
        o.B(x - 0.097, u, 0.103, 0.486, 0.147, 0.026, 'nygrid')


def kerb(o):
    # Curved kerb where the lawn meets the approach and the road.
    for i in range(19):
        o.B(D.kerb - 0.014, D.letterY - 4.377 + 0.638 * i, 0.161, 0.633, 0.039, 0.162, 'nygold')
    for i in range(8):
        t = (i + 0.5) * pi / 16
        o.B(
            D.kerb - 0.789 + 0.78 * cos(t),
            D.letterY + 7.416 + 0.783 * sin(t),
            0.163,
            0.151,
            0.033,
            0.169,
            'nygold',
            t,
        )


def shrub(o, x, y, r, i):
    from arbor import leaf

    rng = random.Random(8064 + i)
    o.C(x, y, 0.084, 0.026, 0.516, 'facbark', 9, 0.042)
    for j in range(29):
        a = j * 2.399
        v = 0.81 * r * sqrt((j + 1) / 30)
        u = x + v * cos(a)
        w = y + v * sin(a)
        z = 0.607 + 0.253 * cos(v * 1.98) + rng.uniform(-0.216, 0.079)
        o.R((x, y, 0.191), (u, w, z), 0.022, 'facbark', 6, 0.008)
        o.ellipse(u, w, z, 0.278, 0.28, 0.216, 'crown_holly' + str(rng.choice([0, 0, 1])), 8, 5, a)
        for k in range(114):
            b = k * 2.399
            h = rng.uniform(-0.963, 0.972)
            d = rng.uniform(0.25, 0.349) * sqrt(1 - h * h)
            p = o.point(u + d * cos(b), w + d * sin(b), z + h * 0.253)
            m = 'crown_holly' + str(rng.choice([0, 1, 1, 2]) if h < 0 else rng.choice([1, 1, 2, 2, 3]))
            leaf(
                o.b,
                p,
                b,
                rng.uniform(0.063, 0.126),
                rng.uniform(0.014, 0.038),
                rng.uniform(-0.716, 0.586),
                rng.uniform(-1.0, 1.0),
                m,
            )


def forecourt(hall):
    from gardens import hedge

    o = part(hall, '院前草地与立体字', 'C1、C5。字形根据两幅照片绘制，按相同基线作近似。')
    o.B(61.63, 30.614, 6.694, 11.642, 0.036, 0.137, 'grass')
    kerb(o)
    versions(hall)
    o.B(53.189, 26.845, 9.825, 10.473, 0.033, 0.067, 'facfloor')
    for dy in (0.0, 2.8, 5.6):
        o.B(53.122, 24.046 + dy, 6.01, 0.102, 0.099, 0.028, 'facsign')
    # Retain the count and order of the old hedge runs so adjacent gardens
    # draw the same random variations when the campus is regenerated.
    for j in range(2):
        o.B(49.354 + j * 3.697, 62.381, 3.568, 2.224, 0.08, 0.316, 'nyfoot')
        hedge([ny(48.01 + j * 3.697, 62.381), ny(50.697 + j * 3.697, 62.381)], 1.769, 0.864, 'purple', 0.393)
    for v in (31.83, 34.45):
        hedge([ny(55.376, v), ny(51.692, v)], 0.826, 0.637, 'box', 0.059)
    # Parking markers and segmented planting to either side of the ramp.
    for x, y in [(51.389, 31.643), (53.944, 60.548)]:
        o.C(x, y, 0.037, 0.039, 2.461, 'nynickel', 12)
        o.B(x, y, 0.062, 0.563, 1.751, 0.76, 'nywhite')
        o.B(x + 0.033, y, 0.018, 0.518, 1.78, 0.71, 'nynavy')
        o.text('P', x + 0.047, y, 2.206, 0.473, 'nywhite', pi / 2, 0.004)
        for i in range(4):
            o.B(x + 0.044, y + (i - 1.5) * 0.099, 0.008, 0.07, 1.866, 0.046, 'nywhite')
    for j in range(9):
        shrub(
            o, 54.379 + 3.3 * sin(j * 1.747), 65.819 + 1.426 * j, 0.791 + 0.49 * sin(j * 2.741) ** 2, 19 + j
        )
    for i, (x, y, r) in enumerate(
        [
            (56.79, 35.526, 0.784),
            (53.157, 36.014, 0.653),
            (50.633, 34.687, 0.643),
            (50.977, 64.074, 0.79),
            (48.666, 64.345, 0.827),
        ]
    ):
        shrub(o, x, y, r, i)
    # Street lamp and the two hanging pennants in C1.
    x, y = D.pole, D.poleY
    c = o.at(x, y, 0, pi / 2)
    c.C(0, 0, 0.116, 0.071, 0.442, 'nyface', 18, 0.093)
    c.C(0, 0, 0.082, 0.425, 7.523, 'nywhite', 16, 0.049)
    p = (0.0, 0.0, 7.94)
    for t in np.linspace(0.08, 1.164, 18):
        q = (0.0, -1.614 * (1 - cos(t)), 7.94 + 1.478 * sin(t))
        c.R(p, q, 0.048, 'nywhite', 10)
        p = q
    c.R(p, (0, -1.675, 9.55), 0.047, 'nywhite', 9)
    c.ellipse(0, -1.895, 9.605, 0.194, 0.525, 0.112, 'nygrid', 21, 9)
    c.ellipse(0, -1.898, 9.535, 0.176, 0.454, 0.079, 'nyface', 18, 7)
    for h in [2.573, 4.263]:
        c.B(0, 0, 0.068, 1.395, h, 0.037, 'nynickel')
    for i in (-1, 1):
        z = c.at(0, 0.37 * i, 0, -pi / 2)
        z.B(0, 0, 0.593, 0.018, 2.575, 1.696, 'nyflag')
        for h in [2.673, 4.131]:
            z.B(0, -0.011, 0.495, 0.008, h, 0.016, 'nygold')
        for k, ch in enumerate('同济大学' if i < 0 else '同舟共济'):
            z.text(ch, 0, -0.014, 3.917 - 0.321 * k, 0.212, 'nyoff')
    for i in range(3):
        hall.grow(43.861, 55.817 + i * 1.464, D.step, 1.784, 10341 + 31 * i)
    o.finish()


def build(hall):
    for i in [-1, 0, 1]:
        unit(hall, i)
    hall.link()
    office(hall)
    from ningyuan_gallery import exhibition

    exhibition(hall)
    if HI:
        from ningyuan_lobby import gallery

        gallery(hall)
    hall.b.save()


def views(cam):
    from mathutils import Matrix, Vector

    for n, name, focus in [
        (185, '院前草坪 · 旧字牌', 18.09),
        (479, '从旧字牌看大厅', 21.21),
        (480, '从南侧看两翼', 39.973),
        (481, '三座教学单元 · 道路视点', 49.266),
        (482, '二十周年车展', 4.865),
        (499, '2026 年院门', 31.74),
        (500, '同位旧字牌', 31.74),
    ]:
        ref = survey['views'][str(499 if n == 500 else n)]
        eye = Vector(ref['eye'])
        rot = Matrix(ref['rotation'])
        # W1 was photographed before today's south neighbour was in
        # the way. Keep the viewing direction and the scale at the wall.
        if n == 481:
            eye += Vector(ny(0, 25.82, 0)) - Vector(ny(0, 0, 0))
            focus -= 25.82
        ob = cam(str(n) + ' 宁远馆 · ' + name, eye, eye + rot @ Vector((0, 0, -focus)), 0, ref['lens'])
        if ob:
            ob.rotation_euler = rot.to_euler()
            ob.data.shift_x, ob.data.shift_y = ref['shift']
            # Retain the recorded pose. Extend C10 equally at all edges so the
            # initial I, further left on the earlier sign, stays in view too.
            if n == 481:
                ob.data.lens *= (48.373369 - 25.82) / 48.373369
                ob.data.shift_y -= .003
            if n in (499, 500):
                ob.data.lens *= 32 / 37
                ob.data.shift_x *= 32 / 37
                ob.data.shift_y *= 32 / 37
            ob.data.sensor_fit = 'HORIZONTAL'
            ob.data.clip_start = 0.044
            ob['对照'] = ref['source'] if n != 500 else 'C10 机位叠加 C1、C5 旧字牌。'

    def shot(n, name, p, q, f=29.21, frame=ny):
        ob = cam(str(n) + ' 宁远馆 · ' + name, frame(*p), frame(*q), 0, f)
        if ob:
            ob.data.clip_start = 0.037

    cam('186 宁远馆 · 三组实验教学单元', ny(-0.512, -17.133, 12.437), ny(-0.512, 6.41, 9.328), 92.82)
    shot(187, '挑檐', (49.898, -18.771, 1.91), (30, 9, 9.636), 26.187)
    shot(188, '汽车展厅', (20.681, 43.201, 2.259), (10.681, 44.57, 4.112), 19.11, A)
    shot(189, '展车', (16.341, 39.973, 1.595), (12.95, 43.575, 1.094), 25.82, A)
    shot(190, '连廊与庭院', (104.37, -62.243, 111.871), (0.3, 38.23, 8.372), 38.61)
    shot(334, '车展采光顶', (19.226, 47.817, 1.544), (10.671, 44.328, 5.463), 17.317, A)
    shot(335, '车展前排', (16.676, 42.924, 1.629), (14.153, 44.071, 1.311), 29.437, A)
    shot(483, '雨棚与入口', (58.872, 49.677, 1.723), (43.213, 48.624, 3.338), 24.741)
    shot(484, 'I ♥ CAEE', (67.998, 27.727, 1.227), (64.127, 31.844, 0.844), 32.55)
    shot(485, '玻璃外开扇', (48.729, 38.78, 12.541), (43.169, 43.712, 12.14), 32.749)
    shot(486, '门牌与坡道', (53.719, 53.345, 1.875), (45.213, 59.114, 3.148), 28.421)
    shot(487, '南翼窄窗', (8.681, -9.633, 6.744), (2.595, 1.166, 7.564), 34.842)
    shot(488, '展墙与缩比样车', (6.691, 39.721, 1.833), (4.173, 42.957, 1.633), 30.686, A)
    shot(489, '从二层看展厅', (8.153, 54.966, 6.136), (12.183, 44.164, 2.586), 21.393, A)
    shot(490, '学生方程式赛车', (14.604, 40.887, 1.469), (12.629, 42.171, 1.073), 35.226, A)
    shot(491, '设计展板', (15.844, 50.466, 1.691), (12.617, 53.637, 1.827), 27.12, A)
    shot(492, '风采展示厅', (24.888, 43.112, 2.163), (29.322, 47.167, 2.251), 18.716)
    shot(493, '窗前的三角钢琴', (32.099, 38.664, 2.097), (29.233, 40.221, 1.206), 26.81)
    shot(494, '八十八键', (30.824, 39.813, 1.768), (29.461, 39.474, 1.359), 43.419)
    shot(495, '双页乐谱', (27.294, 41.836, 2.122), (27.475, 40.704, 1.739), 34.582)
    shot(496, '节能车', (33.091, 46.316, 1.499), (30.818, 48.641, 1.008), 31.412)
    shot(497, '中庭采光带', (75.416, 81.014, 95.216), (6.155, 39.631, 9.051), 36.478)
    shot(498, '斜阳下的院门', (71.146, 25.692, 5.163), (45.025, 50.341, 6.981), 28.121)
