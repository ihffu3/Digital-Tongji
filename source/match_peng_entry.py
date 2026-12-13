"""Pengyuan as built, P2 images 33 and 05. Run this script with SciPy.

The existing two aerial fits fix the scale. The opening, frame, floor levels
and camera orientations use selected point and line observations. Widths
and heights are visual estimates. Measurements tagged test are omitted
from pose and shape fitting. Each edge error is perpendicular to a line,
each point error is Euclidean. Nothing here needs the original images.
"""

from pathlib import Path
import json
from math import cos, sin, radians, hypot
import numpy as np
from scipy.optimize import least_squares
from match_decai import project
from match_ring import axes

folder = Path(__file__).resolve().parent
pg = json.loads((folder / 'peng32.json').read_bytes())['layout']
h, _, pod, _, l, w = pg[:6]


def recorders(p):
    out = []

    def line(u, v, pts, s=2.0, test=False, name=""):
        a, b = project(p, [u, v])
        dx, dy = b - a
        t = np.array(pts) - a
        d = (dy * t[:, 0] - dx * t[:, 1]) / hypot(dx, dy)
        out.append((name, d, s, test, 'line'))

    def mark(x, y, z, X, Y, s=3.0, test=False, name=""):
        out.append((name, project(p, [x, y, z]) - [X, Y], s, test, 'point'))

    return out, line, mark


# Six double bays alternate broad terracotta piers with narrow ribs.
B5 = np.array([-20.0, -31.0, 1.55, 778.0, 0.488, 0.421, 0.0, 540.0, 810.0])


def fp(x):
    p = x[:9]
    bay, low, bot, cap, side, dip = x[9:15]
    lev = lambda z: bot + (h - cap - bot) * z / 15
    out, line, mark = recorders(p)
    t = 6 * bay + side
    mark(-t, 0, h, 384, 210, name="west roof")
    mark(t, 0, h, 837, 442, name="east roof")
    mark(-t, 0, 0.125, 189, 1154, 4.0, True, "west foot")
    mark(t, 0, 0.125, 947, 1149, 6.0, True, "east foot")
    for j, (a, b) in enumerate(
        [
            ((384, 210), (191, 1152)),
            ((433, 236), (303, 1149)),
            ((476, 260), (383, 1146)),
            ((521, 281), (460, 1147)),
            ((562, 301), (526, 1145)),
            ((600, 321), (594, 1143)),
            ((638, 340), (650, 1143)),
            ((674, 359), (708, 1146)),
            ((708, 376), (758, 1145)),
            ((742, 392), (809, 1148)),
            ((776, 411), (852, 1149)),
            ((806, 427), (898, 1149)),
            ((837, 442), (929, 1024)),
        ]
    ):
        x1 = (j - 6) * bay + (-side if j == 0 else side if j == 12 else 0)
        line([x1, -dip * (j % 2), 0], [x1, -dip * (j % 2), h], [a, b], 3.3, j in (2, 7, 8, 9, 10), f'v{j}')
    for j, pts in [
        (-1, [(229, 1040), (385, 1054), (590, 1071), (877, 1096)]),
        (0, [(242, 937), (390, 957), (593, 983), (891, 1023)]),
        (3, [(280, 745), (542, 808), (733, 854), (901, 891)]),
        (6, [(307, 589), (543, 669), (735, 727), (882, 770)]),
        (9, [(339, 465), (557, 547), (720, 604), (866, 661)]),
        (12, [(360, 349), (544, 428), (741, 522), (851, 567)]),
        (15, [(374, 256), (518, 323), (741, 426), (838, 471)]),
        (16, [(384, 210), (566, 304), (837, 442)]),
    ]:
        z = low if j < 0 else h if j == 16 else lev(j)
        line([-t, 0, z], [t, 0, z], pts, 3.0, j in (6, 12), f'h{j}')
    line([-t, 0, 0.125], [t, 0, 0.125], [(303, 1150), (470, 1147), (720, 1146), (881, 1149)], 4.0, False, 'foot')
    return out


def fpSolve():
    v = np.r_[B5, 3.37, 4.55, 8.83, 4.07, 0.21, 0.13]
    weights = [30, 26, 0.85, 124, 0.45, 0.28, 0.019, 22, 44, 0.18, 0.48, 0.776, 0.751, 0.36, 0.195]

    def resid(x):
        return np.r_[np.concatenate([d / s for n, d, s, test, kind in fp(x) if not test]), (x - v) / weights]

    x = least_squares(resid, v, loss='soft_l1', f_scale=1.63, x_scale="jac").x
    return x


# Frame, stair enclosure, structural plane behind the entrance lettering.
B3 = np.array([-38.8, -16.92, 0.491, 491, 0.63, 0.62, -0.017, 539.0, 360.0])


def gp(p):
    left, right, xh, top, span = p[9:14]
    y = -5.46
    out, line, mark = recorders(p)
    X = pg[8] - 18.599
    Y = pg[9] - w / 2
    R = X + 41.694
    A = pg[10] + 20.151
    B = pg[11] - w / 2
    mark(X, Y, h, 645, 13, 3.6, False, 'frame')
    mark(X - 0.08, Y - 0.055, pod - 0.3, 848, 447, 6.0, False, 'eave')
    mark(R, Y, h, 841, 201, 5.0, False, 'end')
    mark(A, B, h, 353, 147, 6.5, False, 'six')
    line([X, Y, h], [X + 39, Y, h], [(676, 44), (720, 85), (813, 173)], 2.5, True, 'beam')
    line([X, Y, pod - 0.642], [X + 41, Y, pod - 0.642], [(848, 453), (965, 514), (1078, 573)], 2.5, False, 'slab')
    line([A, B, h], [A - 32, B, h], [(86, 0), (292, 115)], 5.0, True, 'sixBeam')
    line([A, B, h], [A, B, 0], [(328, 201), (275, 309), (256, 354)], 5.0, True, 'sixVertical')
    line([R, Y, 0], [R, Y, h], [(841, 203), (1074, 561)], 3.0, True, 'endV')
    # Wall top, underside of the lintel and outer reveal define the portal.
    mark(left, y, xh, 504, 527, 2.0, False, 'left lintel')
    mark(right, y, xh, 795, 595, 3.0, False, 'right lintel')
    line([left, y, top], [left - 10, y, top], [(103, 321), (307, 383), (484, 441)], 2.9, False, 'top')
    line([left, y, 0.27], [left, y, xh], [(496, 714), (499, 637)], 1.7, True, 'left return')
    line([left, y, xh], [right, y, xh], [(588, 548), (748, 584)], 2.3, True, 'underbeam')
    for j, pts in enumerate(
        [
            [(502, 527), (1, 409)],
            [(1, 445), (498, 547)],
            [(0, 482), (499, 567)],
            [(1, 523), (498, 595)],
            [(1, 565), (497, 625)],
            [(1, 613), (496, 656)],
        ]
    ):
        z = xh - j * span
        line([left, y, z], [left - 10, y, z], pts, 3.0, j in (2, 3, 5), 'seam' + str(j))
    mark(left, y, 0.227, 497, 716, 5.0, False, 'tongue')
    D = axes(p)
    v = p[3] * D[:2, :].T / D[2, :, None] + p[7:9]

    def vp(i, a, b, s=3.0):
        u = np.subtract(b, a)
        r = v[i] - a
        out.append(('axis', np.array([(r[0] * u[1] - r[1] * u[0]) / np.linalg.norm(r)]), s, False, 'line'))

    for a, b in [((456, 475), (758, 556)), ((493, 445), (774, 531)), ((848, 453), (1078, 573))]:
        vp(0, a, b, 2.5)
    for a, b in [
        ((545, 72), (557, 461)),
        ((597, 42), (670, 384)),
        ((481, 438), (505, 125)),
        ((581, 121), (607, 323)),
        ((644, 13), (847, 447)),
    ]:
        vp(2, a, b, 3.4)
    return out


def gpSolve():
    initial = np.r_[B3, -32.8, -19.6, 4.15, 5.95, 0.536]
    weights = [2.45, 2.58, 0.59, 90, 0.18, 0.15, 0.032, 21, 24, 0.969, 1.26, 0.65, 0.66, 0.12]

    def err(p):
        return np.r_[
            np.concatenate([d / s for n, d, s, test, kind in gp(p) if not test]), (p - initial) / weights
        ]

    return least_squares(
        err,
        initial,
        loss='soft_l1',
        f_scale=1.7,
        x_scale="jac",
        bounds=(
            [-51, -25, 0.282, 365, -1.0, 0.0, -0.18, 461.0, 263.0, -35.0, -21.8, 3.55, 5.0, 0.31],
            [-34.0, -10.0, 2.81, 720, 1.5, 1.3, 0.18, 602.0, 476.0, -30.5, -17.4, 4.85, 7.32, 0.73],
        ),
    ).x


def make(n, source, x, entries, width, height, origin):
    a = radians(-33.52)
    basis = np.array([[cos(a), -sin(a), 0.0], [sin(a), cos(a), 0.0], [0.0, 0.0, 1.0]])
    rot = basis @ axes(x).T @ np.diag([1.0, -1.0, -1.0])
    local = x[:3] + origin
    output = dict(
        source=source,
        frame=[width, height],
        local_eye=local.round(5).tolist(),
        eye=(np.array([632.37, -183.76, 0.0]) + basis @ local).tolist(),
        rotation=rot.tolist(),
        lens=36 * x[3] / width,
        shift=[0.5 - x[7] / width, (x[8] - 0.5 * height) / width],
    )
    for flag, label in ((False, 'fit'), (True, 'check')):
        values = []
        groups = {}
        for name, d, s, test, kind in entries:
            if test != flag:
                continue
            errors = [np.linalg.norm(d)] if kind == 'point' else np.abs(d)
            values.extend(errors)
            groups.setdefault(name, []).extend(np.round(errors, 2).tolist())
        output[label] = dict(
            count=len(values),
            median_px=round(float(np.median(values)), 3),
            max_px=round(float(max(values)), 3),
            detail=groups,
        )
        print(n, label, len(values), np.round([np.median(values), max(values)], 3))
    return output


def solve():
    a = gpSolve()
    b = fpSolve()
    plan = {
        k: round(float(v), 4)
        for k, v in zip(
            ('left', 'right', 'lintel', 'top', 'tile', 'pitch', 'low', 'base', 'open', 'margin', 'dip'),
            np.r_[a[9:], b[9:]],
        )
    }
    print(plan)
    return {
        'basis': 'P2 / 03 and 32. Visible top of the facade, not a surveyed elevation.',
        'plan': plan,
        'views': {
            '437': make(437, 'P2 / 33', a, gp(a), 1080, 720, [0.0, 0.0, 0.0]),
            '438': make(438, 'P2 / 05', b, fp(b), 1080, 1620, [pg[10] - 0.926, pg[11] - w / 2, 0.0]),
        },
    }


if __name__ == '__main__':
    (folder / 'peng_entry.json').write_text(
        json.dumps(solve(), ensure_ascii=False, indent=2) + '\n', encoding='utf8'
    )
