"""Photographic controls for Zhizhen Hall.

Y6 is the campus completion record. The point sets in Y7 come from the
exterior entrance visible behind a visiting group. Scale comes from the
roof traces in S1, the project register and assumed floor heights.
Observations tagged for checking are omitted from the numerical residual.
All the images also informed modelling, so this is an internal check.
"""

from types import SimpleNamespace
from math import cos, sin, radians
from pathlib import Path
import json
import numpy as np
from scipy.optimize import least_squares
from match_kaiwu import Observations
from match_decai import project
from match_ring import axes

NAMES = 'x0 x1 face seat height returnX box lip soffit top cheeks hollow first step edge sill light pitch inset far gap'.split()
START = np.array(
    [
        -45.421,
        45.389,
        41.994,
        27.34,
        20.1,
        -43.583,
        10.861,
        -47.656,
        13.682,
        23.956,
        0.691,
        0.649,
        3.075,
        2.973,
        -0.516,
        0.38,
        3.533,
        4.588,
        1.01,
        3.476,
        1.073,
    ]
)
SD = np.array(
    [
        0.49,
        0.483,
        0.672,
        1.12,
        1.68,
        0.523,
        1.681,
        0.751,
        0.584,
        0.19,
        0.259,
        0.27,
        0.644,
        0.119,
        0.212,
        0.162,
        0.236,
        0.274,
        0.418,
        1.28,
        0.591,
    ]
)
pose = np.array([-55.51, 63.23, 1.236, 326.9, 2.45, 0.013, 0.002, 325.0, 352.0])
spread = np.array([7.94, 7.51, 0.811, 78.0, 0.207, 0.041, 0.016, 16.0, 21.0])


def survey(x):
    d = SimpleNamespace(**dict(zip(NAMES, x)))
    r = Observations()
    P, L = r.point, r.line
    F = lambda X=0, Z=0, Y=0: (d.x0 + X, d.face - Y, Z)
    G = lambda Z=0: (d.x1, d.face, Z)
    a, b = F(Z=d.height), F(Z=0.118)
    c, e = G(d.height), G(0.118)
    h, k = F(0, d.height, d.face - d.seat), F(0, 0.118, d.face - d.seat)
    P('front', a, (409.25, 74.39), 1.127)
    P('foot', b, (412.07, 359.93), 1.382)
    P('end', c, (71.9, 276.55), 1.672)
    P('foot', e, (73.5, 354.61), 1.794)
    P('return', h, (470.4, 165.03), 1.81)
    P('foot', k, (471.0, 354.4), 2.07)
    L('cap', a, c, [(120, 247.6), (219, 187.96), (327, 123.8)], 1.51, True)
    L('end', a, h, [(441, 121.6)], 1.4, True)
    L('pier', a, b, [(410.48, 167), (411.15, 247.9)], 1.05)
    L('return', h, k, [(470.7, 200.7), (471.6, 269.0)], 1.03, True)
    D = (d.lip, d.box, d.top)
    E = (d.lip, d.box, d.soffit)
    P('box', D, (528.25, 187.6), 1.437)
    P('box', E, (528.49, 262.6), 1.91)
    P('far', (d.lip, -30.52, d.soffit), (556.92, 297.9), 1.42)
    P('far', (d.lip, -30.52, d.top), (557.14, 255.1), 1.55)
    P('reveal', (d.returnX, d.box, d.top), (496.28, 197.95), 2.12)
    P('reveal', (d.returnX, d.box, d.soffit), (497.41, 267.3), 1.81, True)
    L('reveal', D, (d.lip, -30.52, d.top), [(546.91, 232.9)], 1.39, True)

    # Paired full-height slits. A single slot terminates the first run.
    def bay(j, z):
        return F(d.first + j * d.step, z, d.inset)

    P('outer', F(d.cheeks, d.height - d.hollow), (400.1, 87.21), 1.58)
    P('outer', F(d.cheeks, d.height - d.hollow, d.inset), (395.43, 115.53), 3.7, True)
    marks = [
        (380, 136.81),
        (355.32, 148.4),
        (327.71, 163.47),
        (303.45, 175.54),
        (283.94, 184.89),
        (267.97, 192.65),
        (250.23, 202.06),
        (234.6, 210.35),
        (220.56, 216.79),
        (207.32, 223.23),
        (196.01, 229.06),
        (185.08, 234.41),
    ]
    for j, mark in enumerate(marks):
        x = d.first + j * d.step + (d.edge if j else 0)
        if j in (5, 11):
            x += 0.194
        P('upper', F(x, d.sill + 3 * d.pitch + d.light, d.inset), mark, 1.947, j in (1, 4, 6, 8, 10))
    for j, pts in enumerate(
        [
            [(381, 314), (356, 317), (329, 320)],
            [(381, 253), (356, 259), (329, 266)],
            [(380, 195), (355, 204), (329, 212)],
            [(379, 136), (355, 147), (326, 161)],
        ]
    ):
        z = d.sill + j * d.pitch
        L('heads', bay(0, z + d.light), bay(9, z + d.light), pts, 1.979, j in (0, 2))
        L(
            'sills',
            bay(0, z),
            bay(9, z),
            [
                [(381, 355), (329, 353)],
                [(381, 298), (329, 305)],
                [(381, 239), (355, 245)],
                [(380, 181), (327, 202)],
            ][j],
            1.851,
            j == 3,
        )
    L('base', b, e, [(336, 358), (205, 356.5), (107, 355.2)], 1.62, True)
    # Far row, the central stair and recesses beneath the eave.
    for j, (u, y) in enumerate(
        [
            (158, 247),
            (150, 251),
            (143, 254),
            (136.3, 257),
            (130.7, 259),
            (124, 262),
            (118, 265),
            (113, 268),
            (108.3, 270),
            (104, 272.5),
            (100.2, 274.5),
            (96.2, 276),
            (92.25, 278.2),
            (89.1, 280.2),
            (85.8, 281.3),
        ]
    ):
        p = F(d.x1 - d.x0 - d.far - (14 - j) * d.step, d.sill + 3 * d.pitch + d.light, d.inset)
        P('long row', p, (u, y), 1.91, j % 3 != 1)
    for i, (u, y) in enumerate(
        [(171.36, 340.7), (171.16, 318.14), (170.6, 291.6), (170.0, 271.75), (169.1, 251.28), (168.9, 231.64)]
    ):
        x = d.first + 12 * d.step + d.gap
        L('stair', F(x, 0.1, d.inset), F(x, 16.55, d.inset), [(u, y)], 1.54, i % 2 == 0)
    return r


def fit():
    x = np.r_[pose, START]
    sd = np.r_[spread, SD]

    def residual(p):
        return np.r_[(p - x) / sd, survey(p[9:]).diff(p[:9])[0]]

    return least_squares(residual, x, x_scale='jac', loss='soft_l1').x


GATE = 'right front rear depth top band inset first end plateZ plateY plateW plateH head rise'.split()
B = np.array(
    [
        13.218,
        -38.58,
        -29.171,
        1.181,
        8.423,
        1.676,
        1.138,
        4.429,
        5.661,
        3.091,
        -35.18,
        1.231,
        0.471,
        7.57,
        0.314,
    ]
)
SP = np.array(
    [1.637, 1.017, 0.943, 0.264, 0.601, 0.37, 0.574, 0.271, 0.414, 0.449, 1.39, 0.276, 0.133, 0.622, 0.245]
)
P0 = np.array([-1.43, -48.88, 1.717, 891.0, 0.316, 0.121, 0.001, 480, 360.0])
PS = np.array([4.64, 3.753, 0.294, 175.0, 0.26, 0.104, 0.047, 19.0, 18.0])


def entrance(v):
    d = SimpleNamespace(**dict(zip(GATE, v)))
    r = Observations()
    P, L = r.point, r.line
    a = (d.right, d.front, d.top)
    b = (d.right, d.rear - d.depth, d.top + d.rise)
    c = (d.right - d.inset, d.rear, d.top)
    P('cheek', a, (900.8, 189.7), 2.31)
    P('cheek', b, (736.9, 197.33), 2.98)
    L(
        'fascia',
        (d.right, d.front, d.top + d.band),
        (-14.51, d.front, d.top + d.band),
        [(281, 42.1), (809, 98.6)],
        2.443,
        True,
    )
    L('landing', (-13.814, d.rear, 0.26), (d.right, d.rear, 0.26), [(71, 531)], 2.438, True)
    P('portal', c, (694.9, 223.33), 2.684)
    P('foot', (d.right, d.rear - d.depth, 0.275), (748, 519), 3.982)
    L('return', a, b, [(804, 194.75), (855, 191.7)], 2.326, True)
    L('jamb', (d.right, d.rear - d.depth, 0.211), b, [(741, 316), (746, 429.5)], 2.149)
    L('lintel', a, (-14.51, d.front, d.top), [(6, 113.8), (311, 136.84), (558, 160.7), (757, 176.61)], 2.416)
    L(
        'band',
        (d.right, d.front, d.top + d.band),
        (-14.51, d.front, d.top + d.band),
        [(111, 21.7), (469, 61.1), (932, 112.8)],
        2.683,
    )

    def pos(i, z):
        return (d.right - d.inset - d.end * i, d.rear, z)

    for i, (u, y) in enumerate([(695, 223), (411, 203.7), (50, 179.76)]):
        P('back', pos(i, d.top), (u, y), 3.4203, i == 2)
        L('post', pos(i, d.first), pos(i, d.top), [(u + 1.91 if i == 0 else u - 1, 292.58)], 3.22, i != 1)
    for name, z, pixels in [
        ('spandrel', d.first, [(193, 363), (416, 370), (696, 377)]),
        ('transom', d.first + 0.981, [(322, 318), (511, 327.2), (691, 335.29)]),
        ('upper', d.head, [(108, 231), (300, 245), (454, 253), (635, 262.7)]),
    ]:
        L(name, pos(0, z), pos(2, z), pixels, 2.4735, name == 'transom')
    for j, u in enumerate([138.5, 206.6, 272.0, 336.0, 486.0, 542, 595, 647.17]):
        i = 1 - j // 4
        t = (j % 4 + 1) / 5
        t = 0.061 + 0.892 * t + (-0.016 if i else 0.025)
        x = d.right - d.inset - (i + 1 - t) * d.end
        L('bars', (x, d.rear, d.first + 1), (x, d.rear, d.top), [(u, 266)], 3.32, j % 3 != 1)
    for i, (u, y) in enumerate([(805, 375), (856, 374), (858, 395), (807, 396.69)]):
        P(
            'nameplate',
            (
                d.right - 0.045,
                d.plateY + (1 if i in (0, 3) else -1) * d.plateW * 0.5,
                d.plateZ + (0.5 if i < 2 else -0.5) * d.plateH,
            ),
            (u, y),
            2.92,
            i in (0, 2),
        )
    L('base', pos(0, 0.26), pos(2, 0.26), [(22, 531.97), (140, 530.71)], 2.238)
    return r


def fit_gate():
    def fun(p):
        return np.r_[(p[:9] - P0) / PS, (p[9:] - B) / SP, entrance(p[9:]).diff(p[:9])[0]]

    return least_squares(fun, np.r_[P0, B], x_scale='jac', loss='soft_l1', f_scale=2.3).x


def picture(source, w, h, p, r):
    t = radians(58.465407)
    basis = np.array([[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0, 0, 1]])
    base = np.array([-371.68145, 403.82668, 0])
    view = dict(
        source=source,
        frame=[w, h],
        eye=(basis @ p[:3] + base).tolist(),
        rotation=(basis @ axes(p).T @ np.diag([1.0, -1.0, -1.0])).tolist(),
        local_eye=p[:3].round(6).tolist(),
        lens=p[3] * 36 / w,
        shift=[0.5 - p[7] / w, (p[8] - 0.5 * h) / w],
    )
    for flag, k in [(False, 'fit'), (True, 'check')]:
        vals = []
        items = {}
        for label, value, test in r.diff(p)[1]:
            if test != flag:
                continue
            items.setdefault(label, []).append(round(float(value), 2))
            vals.append(float(value))
        view[k] = dict(
            count=len(vals),
            median_px=round(float(np.median(vals)), 3),
            max_px=round(max(vals), 3),
            p90_px=round(float(np.percentile(vals, 90)), 3),
            detail=items,
        )
        print(source, k, len(vals), view[k]['median_px'], view[k]['max_px'])
    return view


def solve():
    a = fit()
    g = fit_gate()
    return dict(
        frame=dict(zip(NAMES, a[9:].round(6).tolist())),
        door=dict(zip(GATE, g[9:].round(6).tolist())),
        views={
            501: picture('Y6', 650, 433, a[:9], survey(a[9:])),
            502: picture('Y7', 960, 720, g[:9], entrance(g[9:])),
        },
    )


if __name__ == '__main__':
    Path(__file__).with_name('zhizhen_pose.json').write_text(
        json.dumps(solve(), sort_keys=True, ensure_ascii=False, indent=2) + "\n", encoding='utf8'
    )
