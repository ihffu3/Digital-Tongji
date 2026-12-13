"""Kaiwu east front. Work in the local frame of match_kaiwu.py, +Y into the foyer."""

from types import SimpleNamespace
from pathlib import Path
import json

from facade import *
from planted import kw
from classroom import Local, badge
from scatter import oval

survey = json.loads(Path(__file__).with_name('kaiwu_pose.json').read_bytes())
D = SimpleNamespace(**survey['plan'])
H = SimpleNamespace(**survey['hall'])
A = Axis(kw(D.v, D.u), kw.t + pi / 2)
Z = D.landing
SOFFIT = D.roof - D.depth
CAFE = Axis(kw(-34.9, 2.15), kw.t)
palette(
    """
kwivory=bfbab2 kwslate=999793 kwash=a39d94 kwcap=b2ada7 kwrock=b3afa5 kwshadow=4d4d4d
kwjoint=545353 kwlight=bab7b2 kwwhite=dcdad7 kwgasket=20272e kwsteel=818487 kwstain=939699
kwglass=273a47 kwglass2=465762 kwglass3=29373d kwblue=186fa5 kwtype=262526 kwmetal=adaba8 kwmetal2=babbba
kwmetal3=9b9f9f kwdark=262b2e kwway=b48d1c kwblack=333437 kwjade=496227 kwpot=4d4941
kwside=8c8279 kwoff=aba59d kwtwig=5c4d3c kwletter=d2d6dd kwinset=484b4a kwdrain=666462
"""
)


class Part(Local):
    def glyph(self, s, x, y, z, size, m='kwtype', depth=0.003, t=0):
        if bpy and HI:
            label = self.b.name + ' · ' + s.replace(' ', '')[:14]
            return text3(label, s, self.point(x, y, z), self.a.t + t, size, m, self.b.group, depth)

    def box(self, x0, x1, y0, y1, z0, z1, m):
        self.B((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, z0, z1 - z0, m)


def detailing(group, name, ref):
    return Part(
        Body('开物馆 · ' + name, group, {'对照': ref, '口径': '外观与透视关系推绘。标高、进深与材料含估算。'}),
        A,
    )


def panel(c, x0, x1, y, z0, z1, n, r, shades=('kwlight', 'kwivory', 'kwcap'), th=0.054):
    c.box(x0, x1, y + th * 0.72, y + th + 0.055, z0, z1, 'kwjoint')
    dx = (x1 - x0) / n
    dz = (z1 - z0) / r
    for j in range(n):
        for k in range(r):
            c.B(
                x0 + (j + 0.5) * dx,
                y + th * 0.5,
                dx - 0.012,
                th,
                z0 + k * dz + 0.006,
                dz - 0.012,
                shades[(3 * j + 7 * k + j * k) % len(shades)],
            )


def relief(c):
    # The campus abbreviation and the school name are raised metal letters.
    x, y, z, w, h, t = D.sign
    s = c.at(x, y, z, t)
    s.B(0, 0.143, 0.51 * w, 0.197, 0.022 - z, z + 0.074, 'kwash')
    s.B(0, 0.12, 0.56 * w, 0.214, -0.021, 0.058, 'kwjoint')
    s.B(0, 0.119, w - 0.027, 0.193, 0.016, h - 0.027, 'kwmetal3')
    for d in [0.0, 0.218]:
        s.B(0, d + 0.012, w, 0.024, 0, h, 'kwmetal')
    for d in [-1, 1]:
        s.B(d * (w * 0.5 - 0.012), 0.12, 0.024, 0.233, 0, h, 'kwmetal2')
    s.B(0, 0.12, w, 0.218, h - 0.012, 0.012, 'kwmetal')
    if HI:
        s.R((-w * 0.388, 0.0, h * 0.78), (-w * 0.388, -0.027, h * 0.78), 0.193, 'kwmetal2', 48)
        badge(s, -w * 0.388, -0.029, h * 0.78, 0.164)
        s.glyph('同 济 大 学', -w * 0.183, -0.016, h * 0.815, 0.198, 'kwtype', 0.014)
        s.glyph('TONGJI UNIVERSITY', -w * 0.183, -0.014, h * 0.732, 0.065, 'kwtype', 0.007)
        s.glyph('机械工程与机器人学院', 0, -0.015, h * 0.474, 0.365, 'kwtype', 0.014)
        s.glyph('School of Mechanical Engineering', 0, -0.013, h * 0.291, 0.221, 'kwjade', 0.009)


def pylon(c, o):
    d = D.setback
    # Tower on the south jamb. Its horizontal ribbons occur only near the top.
    w = D.pier
    north = D.spire
    c.box(-w, 0, -d + 0.314, 10.752, -0.128, north, 'kwrock')
    c.box(-w, 0, -d + 0.012, 1.716, -0.256, 0.186, 'kwside')
    c.box(-w - 4.126, -w, 0.612, 10.75, 0.106, north - 0.426, 'kwcap')
    c.box(-w - 4.032, -w + 0.006, 0.453, 0.894, 0.211, north - 0.572, 'kwglass2')
    panel(c, -w - 4.053, -w - 2.352, 0.297, 0.137, north - 0.435, 2, 16)
    panel(c, -w - 1.889, -w, 0.297, 0.137, north - 0.435, 2, 16)
    panel(c.at(-w - 4.049, 0.314, 0, -pi / 2), -3.373, 0, -0.026, 0.116, north - 0.482, 4, 16)
    c.box(-w - 4.124, -w - 0.16, 3.664, 4.107, 0.141, north - 0.579, 'kwglass2')
    c.box(-w - 4.255, -w + 10.161, 10.634, 10.95, north - 0.582, north - 0.312, 'kwrock')
    q = 10
    offset = -w + 0.938
    pitch = (w - 0.938 - 2.402) / q
    x1 = offset + q * pitch
    sill = D.roof - 0.892
    c.box(-w + 0.194, x1 + 0.214, -d + 0.16, -d + 0.33, 2.973, north - 0.68, 'kwglass')
    panel(c, -w, offset - 0.137, -d, 0.115, north, 1, 17)
    panel(c, x1 + 0.152, 0, -d, 0.112, north, 3, 17)
    for j in range(q + 1):
        x = offset + j * pitch
        bottom = 2.973 if j in (0, 2, 5, 6, 7, 8, 9, 10) else sill
        if bottom > 3.1:
            panel(c, x - 0.143, x + 0.143, -d, 2.956, bottom, 1, 9)
        for zz in (sill + 3.434, north - 1.145):
            c.B(x, -d + 0.037, 0.294, 0.138, zz, 0.44 if zz < north - 1.2 else 1.14, 'kwlight')
        for zz in [2.963, 6.459, 10.103, sill, sill + 3.442, north - 1.152]:
            if zz >= bottom - 0.05:
                c.B(x, -d + 0.081, 0.293, 0.08, zz, 0.068, 'kwsteel')
        for v in [-1, 1]:
            c.B(x + v * 0.134, -d + 0.063, 0.046, 0.192, bottom, north - bottom - 1.086, 'kwsteel')
        if j < q:
            X = x + pitch / 2
            panel(c, X - pitch / 2 + 0.127, X + pitch / 2 - 0.127, -d, 0.161, north, 1, 17)
            c.B(X, -d + 0.172, pitch - 0.262, 0.34, 0.16, north - 0.214, 'kwash')
    panel(c, offset - 0.165, x1 + 0.171, -d, 0.13, 2.978, 11, 3, ('kwoff', 'kwash', 'kwrock'))
    panel(c.at(0, 0, 0, pi / 2), -d, 9.87, 0.004, 0.119, north, 11, 17)
    # Granite skirt and the narrow shadow joints at the base of the shaft.
    for j in range(4):
        x = -2.134 + j * 0.608
        o.B(x, -d - 0.015, 0.588, 0.089, 0.144, 2.8, 'kwash')
        if j == 2:
            for zz in [0.763, 2.052]:
                o.B(x, -d - 0.067, 0.569, 0.037, zz, 0.276, 'kwside')
    for j, text in enumerate('机械工程与机器人学院'):
        o.glyph(text, -1.476, -d - 0.096, 13.163 - j * 0.995, 0.919, 'kwletter', 0.051)
    c.B(-w * 0.49, 5.43, w + 0.08, 10.64, north - 0.393, 0.424, 'tar')
    for u in [-1, 1]:
        c.B(-w * 0.5 + u * (w * 0.5 - 0.109), 5.323, 0.188, 10.584, north - 0.18, 0.295, 'kwash')
        c.B(-w * 0.5, 5.32 + u * 5.237, w, 0.168, north - 0.184, 0.299, 'kwrock')


def lintel(c, o):
    # The joints continue around the upper return and across the soffit.
    w = D.width
    c.box(-0.031, w, 0.079, 6.614, SOFFIT + 0.022, D.roof, 'kwrock')
    o.box(-0.015, w, 0.038, 0.098, SOFFIT, D.roof, 'kwjoint')
    seams = [0] + [D.first + j * 0.8 for j in range(30)] + [w]
    for j, (x0, x1) in enumerate(zip(seams, seams[1:])):
        for k in range(2):
            col = ('kwlight', 'kwivory', 'kwcap', 'kwlight')[(j * 3 + k * 5 + j * k) % 4]
            o.box(
                x0 + 0.006,
                x1 - 0.006,
                0,
                0.078,
                SOFFIT + D.depth * k / 2 + 0.009,
                SOFFIT + D.depth * (k + 1) / 2 - 0.009,
                col,
            )
        for k in range(5):
            o.box(
                x0 + 0.006,
                x1 - 0.006,
                k * 0.967 + 0.02,
                (k + 1) * 0.967 + 0.008,
                SOFFIT,
                SOFFIT + 0.071,
                'kwash',
            )
    o.B(w * 0.5, 0.014, w + 0.014, 0.111, D.roof - 0.017, 0.044, 'kwmetal3')
    o.R((0.11, 0.104, D.roof + 0.12), (w - 0.06, 0.104, D.roof + 0.12), 0.013, 'kwsteel')
    for j in range(16):
        o.C(0.21 + j * (w - 0.42) / 15, 0.104, 0.014, D.roof, 0.126, 'kwsteel', 6)
    for j in range(10):
        x = 0.791 + 1.368 * j
        for y in (1.458, 3.532):
            o.C(x, y, 0.123, SOFFIT - 0.022, 0.037, 'kwjoint', 12)
            o.C(x, y, 0.075, SOFFIT - 0.027, 0.017, 'kwmetal2', 12)
    # Sloping, softly faceted reveal on the left of the rib bank.
    for k in range(9):
        a, b = k / 9, (k + 1) / 9

        def wall(t, s):
            y = t * D.lean + (D.opening + 0.617 - t * D.lean) * s
            x = D.window * (1 - t) + D.slit * t - 0.525
            return (x + (D.edge - x) * s, y, SOFFIT * (1 - t) + Z * t)

        for j in range(6):
            l, r = j / 6, (j + 1) / 6
            o.face([wall(a, l), wall(a, r), wall(b, r), wall(b, l)], 'kwrock' if (j + k) % 3 else 'kwcap')
            o.R(wall(a, l), wall(b, l), 0.008, 'kwjoint', 4)
            o.R(wall(a, l), wall(a, r), 0.008, 'kwjoint', 4)
    c.box(w - 0.26, w, 1.174, 7.85, 0.096, D.roof - 0.048, 'kwrock')
    panel(c.at(w, 0, 0, pi / 2), 1.027, 7.96, -0.018, 0.113, D.roof, 8, 12)


def fan(c, o):
    # The stone faces form a fan in plan and elevation. Both pitches matter.
    def surf(j, t):
        top = D.window + j * D.pitchTop
        base = D.slit + j * D.pitchBottom
        return top * (1 - t) + base * t, (D.lean + j * D.twist) * t, SOFFIT * (1 - t) + Z * t

    def point(j, t, u=0, v=0):
        x, y, z = surf(j, t)
        return x + u, y + v, z

    def span(t):
        return D.spanTop * (1 - t) + D.spanBottom * t

    def limits(j, t):
        x, y, z = surf(j, t)
        if j == 0:
            return -0.53 + 0.12 * t, 0.0
        L = surf(j - 1, t)[0] + span(t) - x
        return L, (0.0 if j < 8 else D.width - x)

    # Joint shadows and continuous glass behind each of the eight gaps.
    for j in range(8):
        c.face(
            [
                point(j, 1, 0, 0.306),
                point(j, 1, span(1), 0.306),
                point(j, 0, span(0), 0.306),
                point(j, 0, 0, 0.306),
            ],
            'kwglass',
        )
        for q in [0.0, 1.0]:
            o.R(point(j, 0.999, span(1) * q, 0.293), point(j, 0.001, span(0) * q, 0.293), 0.026, 'kwsteel')
        for q in [0.002, 0.333, 0.666, 0.998]:
            o.R(point(j, q, 0, 0.294), point(j, q, span(q), 0.294), 0.037, 'kwsteel', 6)
    for j in range(9):

        def row(t, v=0.0):
            x0, x1 = limits(j, t)
            y0 = (surf(j - 1, t)[1] - surf(j, t)[1]) if j > 0 else 0.0
            return [
                point(j, t, x0, y0 + v),
                point(j, t, x1, v),
                point(j, t, x1, v + 0.316),
                point(j, t, x0, y0 + v + 0.316),
            ]

        c0, c1 = row(0, 0.042), row(1, 0.042)
        for side in [0]:
            n = (side + 1) % 4
            c.face([c1[side], c1[n], c0[n], c0[side]], 'kwshadow')
        for k in range(9):
            hi, lo = row(k / 9 + 0.00061), row((k + 1) / 9 - 0.00061)
            shade = ('kwivory', 'kwcap', 'kwlight', 'kwivory')[(11 * j + 7 * k * j + 5 * k) % 4]
            for i in (0, 1, 3):
                n = (i + 1) % 4
                c.face([lo[i], lo[n], hi[n], hi[i]], 'kwcap' if i else shade)
            for i in [0, 1]:
                o.R(lo[i], hi[i], 0.009, 'kwmetal2', 5)
            c.face(hi, 'kwjoint')
            c.face(lo[::-1], 'kwjoint')
    c.box(D.edge + 0.021, D.width - 0.028, 4.316, 6.944, 0.141, SOFFIT + 0.082, 'kwglass2')

    def side_start(q):
        return D.slit + q * D.pitchBottom, (D.lean + q * D.twist)

    foot = (
        [(D.slit - 0.58, D.lean - 0.058)]
        + [side_start(q) for q in range(8)]
        + [(D.width, 1.18), (D.width, 5.963), (D.slit - 0.58, 5.963)]
    )
    c.b.solid(c.a.poly(*foot), -0.086, Z + 0.077, 'kwash', 'kwlight')


def screen(c, o):
    # Nine raised mullions and their receding side returns. Two centre doors
    # and six adjacent panes share a continuous rail with blue safety tape.
    u, d, edge = D.jamb, D.opening, D.edge
    c.box(-0.022, edge, d + 0.395, d + 0.67, D.sill, SOFFIT + 0.152, 'kwglass2')
    for j in range(9):
        x = u + (j - 2) * D.spacing + 0.318
        o.box(x - 0.028, x + 0.533, d + 0.063, d + 0.41, D.sill - 0.012, SOFFIT + 0.075, 'kwjoint')
        for k in range(6):
            r = (SOFFIT - D.sill) / 6
            o.B(
                x + 0.249,
                d + 0.178,
                0.544,
                0.363,
                D.sill + r * k + 0.007,
                r - 0.015,
                ('kwlight', 'kwcap', 'kwivory')[(j + k) % 3],
            )
        for k in [0, 1, 2]:
            o.B(x + 0.852, d + 0.365, 0.691, 0.128, D.sill + 2.513 * k, 0.052, 'kwsteel')
    panel(o, 0, 1.843, d, 0.158, SOFFIT, 2, 10)
    c.B((edge + u) / 2, d + 0.183, edge - u + 0.09, 0.558, D.sill, 0.231, 'kwlight')
    for j in range(13):
        o.B(u + (edge - u) / 13 * (j + 0.5), d - 0.101, (edge - u) / 13 - 0.01, 0.025, D.sill, 0.233, 'kwrock')
    for j, k in enumerate('开物馆'):
        o.glyph(k, u + 3.035 + 1.112 * j, d - 0.091, D.sill + 0.58, 0.661, 'kwsteel', 0.042)
    for j, m in enumerate(['kwsteel', 'kwlight', 'kwcap', 'kwglass', 'kwlight', 'kwglass', 'kwlight']):
        left = -0.03 + j * 0.676
        c.B(left + 0.329, d + 0.223, 0.668, 0.557, Z, D.sill - Z + 0.02, m)
    c.B(u + 0.244, d + 0.115, 0.493, 0.521, Z, D.sill - Z + 0.039, 'kwcap')
    o.B(u + 0.247, d - 0.211, 0.301, 0.057, Z + 0.638, 2.732, 'facboard')
    for j, ch in enumerate('同济大学机械工程与机器人学院'):
        o.glyph(ch, u + 0.247, d - 0.253, Z + 3.217 - j * 0.178, 0.168, 'kwtype', 0.006)
    x0 = u + 0.475
    w = (edge - x0) / 8
    y = D.glass
    for i in range(9):
        x = x0 + i * w
        o.B(x, y, 0.067, 0.142, Z, D.sill - Z, 'kwgasket')
        o.B(x, y - 0.069, 0.022, 0.019, Z, D.sill - Z, 'kwsteel')
        if i == 8:
            break
        xx = x + 0.5 * w
        o.B(xx, y, w - 0.05, 0.032, D.rise, D.sill - D.rise, 'libinnerglass')
        leaf = o.at(x, y, Z)
        # Narrowly open one pair. The framed door remains a transparent plane.
        if i == 3:
            leaf = o.at(x, y, Z, -0.263)
        elif i == 4:
            leaf = o.at(x + w, y, Z, 0.221).at(-w)
        for dz in (0, D.rise - Z - 0.069):
            leaf.B(0.5 * w, 0, w, 0.108, dz, 0.068, 'kwsteel' if i in (3, 4) else 'kwgasket')
        for side in [0.036, w - 0.036]:
            leaf.B(side, 0, 0.039, 0.105, 0.073, D.rise - Z - 0.144, 'kwsteel' if i in (3, 4) else 'kwgasket')
        leaf.B(w * 0.5, 0.002, w - 0.108, 0.029, 0.066, D.rise - Z - 0.131, 'libinnerglass')
        for t in [-0.023, 0.023]:
            leaf.B(w * 0.5, t, w - 0.112, 0.01, 0.914, 0.114, 'kwblue')
            leaf.B(w * 0.5, t - 0.003 * (1 if t < 0 else -1), w - 0.117, 0.011, 1.042, 0.017, 'kwmetal')
        if i in (3, 4):
            xh = w - 0.114 if i == 3 else 0.114
            for s in [-1.0, 1.0]:
                leaf.C(xh, s * 0.147, 0.015, 0.691, 1.116, 'silver', 9)
                for z in [0.761, 1.712]:
                    leaf.R((xh, s * 0.037, z), (xh, s * 0.147, z), 0.015, 'silver', 7)
        if i in (0, 1, 2, 5, 6, 7):
            leaf.glyph('同济大学', w * 0.5, -0.031, 0.97, 0.081, 'kwletter', 0.001)


def steps(c, o):
    # Two flights of three steps, a central landing and yellow nosing insets.
    hr = (Z - 0.059) / 6
    c.box(0.045, 13.338, 0.788, 5.185, -0.125, Z - 0.017, 'kwjoint')
    c.box(0.061, 13.879, -1.794, 0.873, -0.141, 0.102, 'kwoff')
    for x in [0.19, 14.266]:
        for y, bottom in [(-1.815, 0.076), (-0.147, 0.453)]:
            front = [
                (x - 0.192, y, 0.026),
                (x + 0.192, y, 0.026),
                (x + 0.192, y, bottom + 0.039),
                (x - 0.192, y, bottom + 0.039),
            ]
            back = [(xx, y + 1.086, zz + (0.374 if k >= 2 else 0.0)) for k, (xx, _, zz) in enumerate(front)]
            for k in [0, 1, 3]:
                n = (k + 1) % 4
                o.face([front[k], back[k], back[n], front[n]], 'kwash')
            o.face(front, 'kwrock')
            o.face(back[::-1], 'kwrock')
        o.B(x, -0.437, 0.382, 0.595, 0.025, 0.456, 'kwash')
    for j in range(6):
        y = -1.807 + j * 0.361 + (0.584 if j >= 3 else 0.0)
        z = 0.059 + hr * (j + 1)
        w = 0.948 if j == 2 else 0.363
        c.B(7.235, y + w / 2, 13.763, w, 0.05, z - 0.05, 'kwoff')
        for i in range(12):
            x = 0.352 + (i + 0.5) * 13.763 / 12
            o.B(
                x,
                y + w * 0.5,
                13.763 / 12 - 0.007,
                w - 0.008,
                z - 0.035,
                0.041,
                'kwash' if (i + j) % 3 else 'kwslate',
            )
            for k in range(2):
                o.B(x, y + 0.033 + 0.017 * k, 13.763 / 12 - 0.012, 0.007, z + 0.006, 0.0025, 'kwjoint')
        for i in range(14):
            q = 4.656 + i * 0.464
            o.B(q, y - 0.006, 0.457, 0.019, z - 0.092, 0.094, 'kwway')
            o.B(q, y + 0.047, 0.452, 0.11, z + 0.007, 0.004, 'facgold')
    for y in (-1.814, -0.147):
        for x in (0.192, 14.265):
            o.face(
                (
                    [
                        (x - 0.192, y, 0.102),
                        (x + 0.192, y, 0.102),
                        (x + 0.192, y + 1.086, 0.47),
                        (x - 0.192, y + 1.086, 0.47),
                    ]
                    if y < -0.3
                    else [
                        (x - 0.192, y, 0.47),
                        (x + 0.192, y, 0.47),
                        (x + 0.192, y + 1.086, 0.86),
                        (x - 0.192, y + 1.086, 0.86),
                    ]
                ),
                'kwrock',
            )
    for i in range(14):
        for j in range(5):
            y = 0.945 + 0.8 * (j + 0.5)
            c.B(
                0.149 + (i + 0.5) * 1.013,
                y,
                1.006,
                0.795,
                Z - 0.034,
                0.034,
                'kwash' if (j + i) % 4 else 'kwoff',
            )
    # The raised sign stands entirely on turf. Terminate the wide apron at
    # the western parking line. A narrow return path continues to the south.
    c.box(1.301, 14.65, -9.529, -1.742, -0.014, 0.093, 'kwash')
    for j in range(6):
        for i in range(5):
            o.B(
                1.301 + 2.669 * (i + 0.5),
                -8.877 + 1.296 * j,
                2.659,
                1.284,
                0.081,
                0.019,
                'kwoff' if (i + j) % 3 else 'kwslate',
            )
    c.box(2.237, 3.721, -16.226, -9.524, -0.019, 0.097, 'kwash')
    for i in range(6):
        o.B(2.979, -10.085 - 1.116 * i, 1.481, 1.106, 0.076, 0.024, 'kwoff')
    for x in (1.193, 14.741):
        o.B(x, -5.638, 0.166, 7.772, 0.077, 0.028, 'kwdrain')
        for j in range(71):
            o.B(x, -9.448 + 0.109 * j, 0.118, 0.039, 0.103, 0.004, 'kwjoint')


def palm(o):
    x, y = 2.338, -0.566
    z = 0.059 + 3 * (Z - 0.059) / 6 + 0.008
    o.C(x, y, 0.266, z, 0.559, 'kwpot', 20, 0.428)
    o.C(x, y, 0.433, z + 0.524, 0.087, 'kwblack', 24)
    o.C(x, y, 0.382, z + 0.605, 0.029, 'kwtwig', 20)
    o.C(x, y, 0.119, z + 0.61, 0.404, 'kwtwig', 9, 0.08)
    for j in range(20):
        t = j * 2.399
        a = o.at(x, y, z + 0.882, t)
        r = 0.701 + 0.456 * (j % 5) / 4
        h = 0.921 - 0.549 * (j % 5) / 4

        def axis(s):
            return (r * s, 0.112 * sin(pi * s) * sin(j), h * (0.74 * s + 0.586 * sin(2.41 * s)) - 0.254 * s * s)

        for i in range(10):
            a.R(axis(i / 10), axis((i + 1) / 10), 0.015, 'kwjade', 5, 0.009)
        for i in range(13):
            s = 0.117 + 0.811 * i / 13
            x1, y1, z1 = axis(s)
            k = 0.182 * sin(pi * s) ** 0.44
            for m in [-1, 1]:
                rr = axis(s + 0.075)
                a.face(
                    [(x1, y1, z1), (x1 + 0.176, y1 + m * k, z1 - 0.064), rr],
                    ('kwjade', 'facplant', 'facfir')[(i + 3 * j + j * i) % 3],
                )


def entrance(hall, c):
    o = detailing(hall.group, '石肋、台阶与校牌', 'K1、K2')
    pylon(c, o)
    lintel(c, o)
    fan(c, o)
    screen(c, o)
    steps(c, o)
    relief(o)
    if HI:
        palm(o)
    o.finish()


def views(cam):
    from mathutils import Matrix, Vector

    a = A
    cam('175 开物馆 · 东入口', a(7.281, -25.784, 3.677), a(8.442, 2.061, 7.397), 0, 23.867)
    cam('176 开物馆 · 倾斜石肋', a(6.521, -5.726, 1.862), a(16.312, 1.494, 6.043), 0, 21.13)
    cam('177 开物馆 · 学院中庭', a(7.682, 12.251, 2.563), a(8.012, 23.23, 5.156), 0, 20.814)
    cam('178 开物馆 · 休息厅', CAFE(5.857, 1.46, 2.45), CAFE(0.441, 12.31, 3.249), 0, 23.413)
    cam('179 开物馆 · 南北两翼', kw(108.737, -76.52, 79.14), kw(4.718, 31.316, 4.82), 0, 35.014)
    for n, title, reach in (
        (449, '东门院名与石肋', 28.0),
        (450, '东入口与北翼', 67.0),
        (451, '连桥与中庭', 16.7),
        (452, '中庭回望东门', 22.93),
    ):
        d = survey['views'][str(n)]
        eye = Vector(d['eye'])
        rot = Matrix(d['rotation'])
        ob = cam(f'{n} 开物馆 · {title}', eye, eye + rot @ Vector((0.0, 0.0, -reach)), 0, d['lens'])
        if ob:
            ob.rotation_euler = rot.to_euler()
            ob.data.shift_x, ob.data.shift_y = d['shift']
            ob.data.sensor_fit = 'HORIZONTAL'
            ob.data.clip_start = 0.058
            ob['对照'] = d['source']
    cam('453 开物馆 · 金属院牌', a(-1.891, -19.425, 1.77), a(0.561, -14.63, 1.21), 0, 39.213)
    cam('454 开物馆 · 门楣与吊顶', a(6.311, -0.331, 1.997), a(8.49, 5.001, 4.041), 0, 20.251)
    cam('455 开物馆 · 北翼百叶', kw(78.261, 37.991, 5.425), kw(53.319, 57.537, 10.113), 0, 28.864)
    cam('456 开物馆 · 院史长廊', a(10.888, 14.671, 2.47), a(13.281, 18.164, 2.296), 0, 24.175)
    cam('457 开物馆 · 连桥上的灯笼', a(9.012, 17.335, 3.37), a(10.87, 23.311, 4.735), 0, 54.468)
    cam('458 开物馆 · 采光顶下', a(9.261, 11.402, 6.218), a(8.66, 23.861, 9.279), 0, 24.617)
    # Approximate viewing angle for G1/54. Keep distinct from the four formal comparisons.
    eye = CAFE(-2.7375, 3.6035, 1.9392)
    target = CAFE(-3.2422, 14.003, 3.031)
    ob = cam('459 开物馆 · 木色书吧', eye, target, 0, 36 * 820.153 / 1080)
    if ob:
        ob.rotation_euler = (ob.rotation_euler.to_matrix() @ Matrix.Rotation(-0.0117, 3, 'Z')).to_euler()
        ob.data.shift_x = 0.5 - 534.748 / 1080
        ob.data.shift_y = 3.676 / 1080
        ob.data.sensor_fit = 'HORIZONTAL'
        ob['对照'] = 'G1 / 54'
    cam('460 开物馆 · 借阅角', CAFE(-5.891, 9.035, 1.891), CAFE(-8.021, 12.012, 1.736), 0, 32.612)
    cam('461 开物馆 · 午后光影', CAFE(-2.464, 7.873, 1.463), CAFE(-4.044, 9.477, 1.178), 0, 41.163)
    cam('462 开物馆 · 连廊和天井', kw(74.751, 138.926, 79.636), kw(2.22, 32.497, 8.644), 0, 35.183)
