"""Calibrate the raised glazing and entrance using a common set of pillars.

Use the Z1 roof landmarks in a joint fit with Z2, G1/52 and Z3. All dimensions are modelling
estimates in metres, including the entrance slab and widths. Image landmarks
marked check do not contribute to the least-squares sum. They still informed
modelling decisions and are not survey measurements. Requires NumPy and SciPy.
"""

from math import radians, sin, cos, pi
from pathlib import Path
import json
import numpy as np
from scipy.optimize import least_squares

from match_ring import axes
from match_decai import project
from match_kaiwu import Observations

names = """corner portal spacing centre column width depth stair stairY
glass pitch foot bar band hop sill slabX slabY slabW slabHeight slabRim slabThickness towerX towerWest towerY towerSouth towerH towerBase""".split()
start = np.array(
    [
        8.176,
        83.5,
        7.5,
        -2.73,
        83.3,
        0.915,
        1.06,
        -13.455,
        85.381,
        72.898,
        1.244,
        0.247,
        3.729,
        1.29,
        3.793,
        2.852,
        -2.73,
        88.314,
        4.652,
        1.784,
        0.282,
        0.725,
        32.51,
        -23.47,
        90.95,
        20.78,
        27.265,
        19.037,
    ]
)
prior = np.array(
    [
        0.285,
        0.145,
        0.74,
        1.44,
        0.51,
        0.13,
        0.175,
        1.14,
        0.92,
        0.943,
        0.08,
        0.036,
        0.212,
        0.156,
        0.105,
        0.274,
        1.9,
        1.43,
        0.68,
        0.225,
        0.082,
        0.22,
        1.861,
        1.23,
        1.63,
        1.9,
        0.98,
        0.88,
    ]
)
frames = [(905, 540), (1080, 810), (1719, 1080), (1080, 608)]
first = [
    [-33.43, 131.54, 2.109, 832, 2.52, 0.022, -0.006, 491, 574],
    [-10.11, 104.62, 1.77, 816, 2.759, 0.199, -0.018, 540, 405],
    [-3.68, 99.7, 1.85, 1371, 3.175, 0.194, 0.002, 859.5, 540],
    [95.448, 112.93, 16.02, 861.8855, -2.24374, 0.022902, -0.00518, 540, 224.149],
]


def outside(plan):
    (c, y, dx, xc, py, w, d, st, sy, gy, g, f, b, k, h, m, sx, sy0, L, H, r, T, tx, tw, ty, ts, th, tb) = plan
    top = Observations()
    turn = Observations()
    front = Observations()
    for x, a, b1 in [(tx, (112, 298), (111, 405)), (tw, (803, 42), (809, 220))]:
        top.point('cap', (x, ty, th), a)
        top.point('soffit', (x, ty, tb), b1)
    for name, z, pix in [
        ('side cap', th, [(837, 104), (900, 226)]),
        ('side soffit', tb, [(840, 259), (900, 344)]),
    ]:
        top.line(name, (tw, ty, z), (tw, ts, z), pix, 2.7)
    for name, z, pts in [
        ('parapet', 16.77, [(42, 469), (329, 421)]),
        ('rail', 17.56, [(83, 454), (351, 410)]),
    ]:
        top.line(name, (c, y, z), (61.33, y, z), pts, 2.2, name == 'rail')
    top.point('wall cap', (c, y, 16.77), (359, 417))
    top.line('brick corner', (c, y, 0.24), (c, y, 16.77), [(359, 458), (359, 531)], 1.4, True)
    for x, span in [(xc + dx / 2, (438, 449)), (xc - dx / 2, (529, 540))]:
        for i, xoff in enumerate((w * 0.5, -w * 0.5)):
            top.line(
                'column',
                (x + xoff, py + d / 2, 0),
                (x + xoff, py + d / 2, tb),
                [(span[i], 465), (span[i], 533)],
            )
    top.line('shade screen', (st, sy, 0), (st, sy, tb), [(630, 360), (632, 476)])
    top.line('shade end', (-22.87, sy, 0), (-22.87, sy, tb), [(788, 330), (789, 481)])
    for a, q in [(15.32, [(638, 382), (784, 354)]), (11.93, [(633, 440), (784, 417)])]:
        top.line('screen floor', (st, sy, a), (-22.87, sy, a), q, 5.0, True)
    top.line('return soffit', (tx, ty, tb), (tx, ts, tb), [(112, 406), (219, 428)], 2.1, True)
    top.line(
        'upper trim', (tx, ty, th - 0.768), (tw, ty, th - 0.768), [(116, 309), (434, 192), (778, 66)], 2.7
    )
    top.line('outer head', (c, y, 15.301), (61.33, y, 15.301), [(70, 489), (222, 459), (346, 437)], 2.4, True)
    top.line(
        'curtain wall', (tw, ty, tb + 0.74), (tx, 92.442, tb + 0.74), [(118, 393), (797, 199)], 2.5, True
    )
    # G1/52. The shuttered and glazed sections share brick courses.
    turn.point('wall cap', (c, y, 16.77), (441, 112))
    turn.point('wall base', (c, y, 0.225), (425, 675), 4.0)
    turn.line('brick corner', (c, y, 0.25), (c, y, 16.77), [(434, 305), (431, 450)], 1.1, True)
    turn.line('parapet', (c, y, 16.77), (61.33, y, 16.77), [(33, 217), (314, 145)], 1.9)
    turn.line('rail', (c, y, 17.56), (61.33, y, 17.56), [(3, 211), (439, 89)], 3.0, True)
    for level, marks in [
        (15.301, [(23, 257), (185, 218), (406, 165)]),
        (12.525, [(19, 336), (265, 281), (407, 249)]),
        (11.587, [(7, 355), (178, 319), (418, 282)]),
        (8.811, [(0, 433), (205, 403), (415, 376)]),
        (7.828, [(62, 453), (176, 441), (397, 416)]),
        (5.17, [(29, 524), (164, 512), (395, 499)]),
        (4.13, [(57, 548), (228, 542), (399, 535)]),
    ]:
        turn.line(
            'ribbon ' + str(level),
            (c, y, level),
            (61.33, y, level),
            marks,
            2.8,
            level in (8.811, 7.828, 12.525),
        )
    for j, x in enumerate([xc + dx * 0.5, xc - dx * 0.5]):
        for i, offset in enumerate([w / 2, -w / 2]):
            a1 = [
                [(657, 35), (656, 519)],
                [(685, 69), (685, 584)],
                [(934, 7), (958, 582)],
                [(972, 5), (996, 509)],
            ][2 * j + i]
            turn.line('column', (x + offset, py + d * 0.5, f), (x + offset, py + d * 0.5, tb), a1, 1.9)
            a2 = [
                [(515, 84), (494, 365)],
                [(589, 95), (567, 490)],
                [(1194, 95), (1201, 496)],
                [(1272, 91), (1285, 515)],
            ][2 * j + i]
            front.line('column', (x + offset, py + d * 0.5, f), (x + offset, py + d * 0.5, tb), a2, 2.1)
        turn.line(
            'column return',
            (x - w / 2, py - d * 0.5, f),
            (x - w / 2, py - d * 0.5, tb),
            [[(706, 183), (707, 572)], [(992, 117), (1017, 673)]][j],
            3.5,
            True,
        )
        edge = 1 if j else -1
        front.line(
            'column return',
            (x + edge * w / 2, py - d * 0.5, f),
            (x + edge * w / 2, py - d * 0.5, tb),
            [[(612, 91), (594, 511)], [(1169, 16), (1176, 519)]][j],
            2.0,
        )
    turn.point('column base', (xc - dx / 2 + w / 2, py + d / 2, f), (959, 697), 2.9)
    front.point('column base', (xc - dx / 2 - w / 2, py + d / 2, f), (1294, 751), 3.2)
    front.point('left corner', (c, gy, f), (230, 678), 4.8)
    front.point('right corner', (c - 17.62 * g, gy, f), (1561, 702), 4.8)
    turn.point('left corner', (c, gy, f), (599, 667), 5.0, True)
    for j, (u, v) in enumerate([(444, 534), (1262, 549), (444, 586), (1262, 599)]):
        side = -1 if j % 2 else 1
        q = sx + side * L / 2, sy0, f + H - r * (j // 2)
        front.point('stone', q, (u, v), 2.23)
        turn.point('stone', q, [(581, 620), (775, 624), (582, 635), (775, 638)][j], 1.76)
    turn.point('slab end', (sx - L / 2, sy0 - T, f + H), (799, 627), 2.39)
    # The bright strip behind the stone continues into the door transom.
    front.line('transom', (c, gy, m), (c - 17.62 * g, gy, m), [(521, 528), (1125, 540)], 3.5, True)
    for level, marks in [
        (m, [(256, 529), (1342, 549), (1509, 552)]),
        (b, [(254, 484), (960, 498), (1519, 504)]),
        (b + k, [(267, 415), (794, 422), (1496, 434)]),
        (b + h, [(281, 277), (689, 281), (1486, 290)]),
        (b + k + h, [(282, 208), (786, 216), (1499, 221)]),
        (b + h * 2, [(297, 75), (894, 83), (1503, 88)]),
        (b + k + h * 2, [(302, 6), (693, 12), (1466, 15)]),
    ]:
        front.line(
            'blades' if level != m else 'transom',
            (c, gy, level),
            (c - 17.62 * g, gy, level),
            marks,
            1.92,
            level in (b + k + h, b + h * 2),
        )
    for level, marks in [
        (m, [(607, 589), (816, 588), (1044, 588)]),
        (b, [(619, 566), (868, 560), (1066, 555)]),
        (b + k, [(604, 529), (838, 521), (1059, 513)]),
        (b + h, [(602, 455), (889, 439), (1059, 432)]),
        (b + k + h, [(615, 419), (809, 407), (1036, 396)]),
        (b + 2 * h, [(620, 349), (841, 322), (1069, 304)]),
        (b + 2 * h + k, [(618, 314), (806, 293), (1059, 263)]),
    ]:
        turn.line(
            'blades' if level != m else 'transom',
            (c, gy, level),
            (c - 17.62 * g, gy, level),
            marks,
            2.45,
            level in (m, b + h, b + 2 * h),
        )
    for j, row in enumerate(
        [
            (284, 244),
            (330, 297),
            (399, 373),
            (469, 450),
            None,
            None,
            (679, 664),
            (750, 739),
            (821, 813),
            (892, 886),
            (963, 961),
            (1034, 1035),
            (1106, 1110),
            None,
            None,
            (1322, 1338),
            (1396, 1414),
            (1466, 1490),
            (1526, 1547),
        ]
    ):
        if row:
            x = c if not j else c - 17.62 * g if j == 18 else c - (j - 0.263) * g
            front.line(
                'mullion',
                (x, gy, 0),
                (x, gy, 16.8),
                [(row[0], 170), (row[1], 515)],
                2.0,
                j in (1, 3, 6, 10, 12, 15, 17),
            )
    turn.line('inside corner', (c, gy, f), (c, gy, 16.81), [(599, 562), (602, 243)], 2.9)
    north = Observations()
    for x1, y1, z1, u, v in [
        (61.31, 83.49, 0.14, 507, 551),
        (61.49, 33.49, 0.14, 76, 424),
        (c, y, 0.14, 854, 407),
        (61.31, 83.49, 16.77, 507, 229),
        (61.49, 33.49, 16.77, 79, 238),
        (c, y, 16.77, 856, 236),
    ]:
        north.point('podium', (x1, y1, z1), (u, v), 3.6 if x1 == c else 1.63)
    for X, Y, low, hi in [
        (tx, ts, (268, 221), (268, 153)),
        (tx, ty, (849, 198), (849, 79)),
        (tw, ty, (1014, 218), (1014, 154)),
    ]:
        north.point('cap', (X, Y, th), hi)
        north.point('soffit', (X, Y, tb), low)
    north.point('library E', (-83.2, 26.4, 65.12), (718, 25), 10.57)
    north.point('library W', (-137.82, 77.24, 65.12), (1030, 27), 11.65)
    for zz, obs in [
        (15.301, (435, 257)),
        (12.525, (480, 310)),
        (11.587, (406, 327)),
        (9.0, (484, 380)),
        (7.828, (461, 397)),
        (5.17, (490, 450)),
    ]:
        north.line('brick band', (61.31, 83.49, zz), (61.49, 33.49, zz), [obs], 1.84, True)
    for z0, values in [
        (th, [(378, 139), (615, 107)]),
        (tb, [(361, 217), (603, 209)]),
        (tb + 0.74, [(367, 212), (655, 195)]),
        (th - 0.77, [(344, 151), (791, 99)]),
    ]:
        north.line('glass course', (tx, ts, z0), (tx, ty, z0), values, 1.85, True)
    for x0, u in [(xc + dx / 2, 874.0), (xc - dx / 2, 895.0)]:
        north.line('column', (x0, py + d / 2, 0.24), (x0, py + d / 2, tb), [(u, 358)], 3.4, True)
    return top, turn, front, north


def residual(x):
    plan = x[36:]
    data = outside(plan)
    norm = (plan - start) / prior
    e = [
        norm * np.sqrt(1.0 + 0.326 * norm**2),
        [
            (plan[22] - plan[23] - 55.94) / 0.94,
            (plan[24] - plan[25] - 74.0) / 2.213,
            (plan[26] - plan[27] - 8.239) / 0.412,
        ],
    ]
    for j, case in enumerate(data):
        p = x[9 * j : 9 * j + 9]
        w, h = frames[j]
        e.extend(
            [
                case.diff(p)[0],
                [
                    (p[7] - w * 0.5) / ([0.073, 0.022, 0.022, 0.02][j] * w),
                    (p[8] - (540 if j == 0 else h * 0.5)) / ([0.12, 0.055, 0.09, 0.082][j] * w),
                    (p[3] / w - 0.86) / 0.32,
                    p[6] / 0.044,
                    (p[2] - [3.5, 1.789, 1.732, 16.02][j]) / [3.3, 0.394, 0.324, 2.1][j],
                ],
            ]
        )
    return np.concatenate(e)


def calibrate():
    x = np.r_[np.ravel(first), start]
    fit = least_squares(residual, x, loss="soft_l1", f_scale=1.928, max_nfev=450, x_scale='jac')
    return fit.x


def lobby(plan):
    # Z4. Screen dimensions are from the 2023 call for bids, Z5. Position,
    # side walls and ceiling heights use ratios in the welcome photograph.
    h0, step, face, offset, course, rail, foot, leftX, leftY = plan
    data = Observations()
    xc = -2.784
    cy = 53.24
    sx = xc + offset
    sy = cy + 0.144
    for x, col in [(sx + 4, 167), (sx - 4, 423)]:
        data.point('screen', (x, sy, foot + 4.48), (col, 144))
    data.point('bottom', (sx - 4, sy, foot), (423, 286), 1.7, True)
    data.point('bottom', (sx + 4, sy, foot), (166, 286), 2.4, True)
    for zz, u, v, w, y, test in [
        (h0, 94, 142, 573, 143, False),
        (h0 - step, 105, 181, 570, 184, True),
        (h0 - 2 * step, 98, 221, 558, 224, True),
        (h0 - 3 * step, 93, 262, 571, 263, False),
    ]:
        data.line('black wall', (xc + face, cy, zz), (xc - face, cy, zz), [(u, v), (w, y)], 1.36, test)
    for i in [-1, 1]:
        x = xc + i * face
        data.point('wing', (x, cy, h0), (94 if i > 0 else 573, 142.5))
        data.point('balcony edge', (x, cy, course), (93 if i > 0 else 570, 100 if i > 0 else 102), 1.34)
        data.point('balcony rim', (x, cy, rail), (91 if i > 0 else 567, 70 if i > 0 else 73), 1.84, i < 0)
    for j, u in enumerate(
        [94, 122, 148, 175, 202, 229, 256, 282, 309, 336, 362, 389, 416, 442, 468, 495, 520, 546, 570]
    ):
        x = xc + face * (1 - j / 9)
        data.line('transom', (x, cy - 0.074, h0), (x, cy - 0.074, course), [(u, 122)], 1.54, j % 3 > 0)
    data.line(
        'front rail',
        (xc + face, cy, rail + 1.034),
        (xc - face, cy, rail + 1.034),
        [(123, 40), (320, 42), (545, 44)],
        1.66,
    )
    data.line(
        'front rail base', (xc + face, cy, rail), (xc - face, cy, rail), [(261, 70), (441, 72)], 1.42, True
    )
    for x, marks in [(leftX + 0.48, [(34, 20), (26, 240)]), (leftX - 0.48, [(65, 12), (62, 243)])]:
        data.line('left column', (x, leftY, 0.264), (x, leftY, 16.24), marks, 2.02)
    data.line(
        'column side',
        (leftX - 0.48, leftY - 0.921, 0.264),
        (leftX - 0.48, leftY - 0.921, 16.24),
        [(84, 27), (80, 209)],
        1.74,
        True,
    )
    for z, p in [
        (6.945, [(606, 91), (668, 49)]),
        (5.314, [(596, 154), (662, 123)]),
        (4.53, [(601, 178), (659, 153)]),
    ]:
        data.line('side windows', (xc - face, cy, z), (xc - face, cy + 12, z), p, 3.61, True)
    data.line('sill', (xc - face, cy, 2.314), (xc - face, cy + 12, 2.314), [(586, 254), (640, 247)], 2.67)
    data.line('bottom edge', (xc - face, cy, 0.266), (xc - face, cy + 8, 0.266), [(651, 350)], 3.71)
    data.line('left foot', (xc + face, cy, 0.26), (xc + face, cy + 8, 0.26), [(83, 333)], 4.33, True)
    data.line(
        'right wall', (xc - face, cy, 0.26), (xc - face, cy + 8, 0.26), [(645, 347), (668, 352)], 2.94, True
    )
    return data


def fit_lobby():
    # Fractions of the 8 m display and estimates in the entry frame
    baseline = np.array([5.924, 1.235, 7.435, 1.176, 7.219, 8.14, 1.39, 4.52, 56.31])
    scale = [0.241, 0.087, 0.212, 0.144, 0.28, 0.245, 0.18, 0.531, 1.82]

    def calc(x):
        return np.r_[
            lobby(x[9:]).diff(x)[0],
            (x[9:] - baseline) / scale,
            (x[7] - 337.0) / 14,
            (x[8] - 252.5) / 27,
            (x[2] - 1.915) / 0.284,
            x[6] / 0.025,
            (x[3] - 501.0) / 78,
            (x[1] - 69.117) / 2.1,
        ]

    x = least_squares(
        calc,
        np.r_[[-2.737, 68.9, 1.831, 496, pi, 0.06, 0.001, 337.0, 252.5], baseline],
        loss="soft_l1",
        f_scale=1.885,
        max_nfev=189,
        x_scale="jac",
    ).x
    return x[:9], x[9:]


def picture(source, frame, p, data):
    t = radians(55.041)
    basis = np.array([[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0.0, 0.0, 1.0]])
    w, h = frame
    report = dict(
        source=source,
        frame=frame,
        local_eye=p[:3].round(6).tolist(),
        eye=(basis @ p[:3] + [-81.286, 291.797, 0.0]).tolist(),
        rotation=(basis @ axes(p).T @ np.diag([1.0, -1.0, -1.0])).tolist(),
        lens=36 * p[3] / w,
        shift=[0.5 - p[7] / w, (p[8] - h * 0.5) / w],
    )
    for check, label in [(False, 'fit'), (True, 'check')]:
        parts = {}
        values = []
        for name, delta, flag in data.diff(p)[1]:
            if check != flag:
                continue
            parts.setdefault(name, []).append(round(float(delta), 2))
            values.append(float(delta))
        report[label] = dict(
            count=len(values),
            median_px=round(float(np.median(values)), 3),
            p90_px=round(float(np.percentile(values, 90)), 3),
            max_px=round(max(values), 3),
            detail=parts,
        )
        print(source, label, len(values), report[label]['median_px'], report[label]['max_px'])
    return report


def solve():
    x = calibrate()
    v = x[36:]
    plan = {k: round(float(n), 6) for k, n in zip(names, v)}
    ids = [(463, 'Z2'), (464, 'G1 / 52'), (465, 'Z3'), (165, 'Z1')]
    views = {}
    for j, obs in enumerate(outside(v)):
        n, src = ids[j]
        views[n] = picture(src, frames[j], x[j * 9 : j * 9 + 9], obs)
    p, q = fit_lobby()
    ls = 'top step face offset course rail bottom pierX pierY'.split()
    inside = {k: round(float(n), 6) for k, n in zip(ls, q)}
    views[466] = picture('Z4', (674, 505), p, lobby(q))
    return dict(plan=plan, lobby=inside, views=views)


if __name__ == "__main__":
    dest = Path(__file__).with_name("zhixin.json")
    dest.write_text(
        json.dumps(solve(), indent=2, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8"
    )
