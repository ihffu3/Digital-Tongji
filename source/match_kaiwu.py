"""Two views of the same east portal and the north pavilions of Kaiwu Hall.

The floor plan in the school map, OSM footprints, satellite roof lights and
the two perspective photographs support an east-facing entrance. Positive
X in a picture model points north along the lintel, positive Y points west
into the lobby. The outer stair is below the origin in plan, at negative Y.
Camera poses, plan coordinates and dimensions are visual estimates. All the
photographs informed the modelling decisions. Marked check observations
are omitted from numerical optimisation, not independent survey data.
Run with NumPy and SciPy. No photograph is required for a rebuild.
"""

from pathlib import Path
from math import cos, sin, radians
import json

import numpy as np
from scipy.optimize import least_squares

from match_decai import project
from match_ring import axes

NAMES = (
    "u v pier setback spire roof northHeight width ribWidth pitch ribEnd "
    "apron depth first slit pitchBottom pitchTop spanBottom spanTop window "
    "opening glass edge jamb sill landing rise spacing lean twist cap"
).split()
# South corners of the east entry and outside of the northern lab bar in the
# site frame, plus approximate dimensions. 0.8 m is an assumed grid module.
START = np.array(
    [
        16.47,
        51.76,
        10.67,
        0.48,
        20.37,
        14.59,
        18.59,
        24.42,
        15.29,
        19.71,
        71.41,
        57.51,
        2.18,
        0.813,
        9.93,
        1.897,
        1.406,
        0.476,
        0.49,
        13.611,
        4.65,
        4.923,
        12.64,
        4.67,
        4.556,
        0.819,
        3.341,
        1.228,
        1.14,
        -0.084,
        0.73,
        -5.875,
        -19.61,
        1.55,
        1150.0,
        0.656,
        0.287,
        -0.015,
        753.0,
        453.0,
        -16.783,
        -60.842,
        1.607,
        863.89,
        0.485,
        0.026,
        -0.012,
        458.0,
        352.0,
    ]
)
WEIGHT = np.array(
    [
        1.86,
        1.95,
        1.04,
        0.569,
        1.337,
        0.968,
        1.271,
        0.48,
        0.428,
        0.452,
        0.87,
        0.682,
        0.23,
        0.33,
        0.782,
        0.23,
        0.17,
        0.14,
        0.11,
        0.652,
        0.631,
        0.66,
        0.951,
        0.63,
        0.392,
        0.063,
        0.236,
        0.073,
        0.961,
        0.155,
        0.47,
        4.43,
        3.694,
        0.188,
        117.0,
        0.12,
        0.074,
        0.021,
        61.0,
        69.0,
        8.95,
        9.8,
        0.211,
        114.0,
        0.117,
        0.052,
        0.016,
        57.0,
        77.0,
    ]
)


class Observations:
    def __init__(self):
        self.pts, self.seg = [], []

    def point(self, name, a, b, sigma=2.0, check=False):
        self.pts.append((a, b, sigma, check, name))

    def line(self, name, a, b, marks, sigma=2.0, check=False):
        for obs in marks:
            self.seg.append((a, b, obs, sigma, check, name))

    def diff(self, p):
        xyz, pix, sig, flag, label = zip(*self.pts)
        d = project(p, xyz) - pix
        a, b, ref, scale, test, title = zip(*self.seg)
        corners = project(p, [a, b])
        xy = ref - corners[0]
        start = corners[1] - corners[0]
        norm = np.linalg.norm(start, axis=1)
        delta = (xy[:, 0] * start[:, 1] - xy[:, 1] * start[:, 0]) / norm
        kept, kept2 = ~np.asarray(flag), ~np.asarray(test)
        err = np.r_[(d / np.asarray(sig)[:, None])[kept].ravel(), (delta / scale)[kept2]]
        details = list(zip(label, np.linalg.norm(d, axis=1), flag)) + list(zip(title, abs(delta), test))
        return err, details


def compare(x):
    (
        u,
        v,
        pier,
        setback,
        spire,
        roof,
        lab,
        width,
        span,
        pitch,
        end,
        front,
        depth,
        seam,
        foot,
        bottom,
        top,
        wb,
        wt,
        ridge,
        opening,
        glass,
        edge,
        jamb,
        sill,
        floor,
        rise,
        spacing,
        lean,
        twist,
        cap,
    ) = x[: len(NAMES)]
    a, b = Observations(), Observations()
    h = roof - depth
    a.point("lintelNE", (width, 0, roof), (1136, 345), 2.5)
    a.point("lintelNU", (width, 0, h), (1144, 414), 2.8, True)
    a.line("slope", (0, 0, roof), (width, 0, roof), [(376, 83), (673, 185), (871, 253), (1067, 321)])
    a.line(
        "joint",
        (0, 0, roof - depth / 2),
        (width, 0, roof - depth / 2),
        [(371, 130), (681, 230), (1138, 378)],
        1.9,
        True,
    )
    a.line("soffit", (0, 0, h), (width, 0, h), [(365, 184), (680, 275), (888, 336), (1130, 410)], 2.1)
    a.line("pier", (0, -setback, 0.113), (0, -setback, spire), [(376, 68), (360, 257), (337, 566)], 2.4)
    a.point("foot", (0, -setback, 0.125), (286, 891), 6.5, True)
    # Joints in the two courses of the entrance lintel.
    high = [
        408,
        447,
        484,
        519,
        553,
        586,
        619,
        650,
        680,
        709,
        737,
        763,
        789,
        814,
        839,
        863,
        886,
        908,
        930,
        951,
        971,
        990,
        1008,
        1027,
        1045,
        1062,
        1078,
        1094,
        1111,
        1128,
    ]
    low = [
        402,
        442,
        480,
        516,
        551,
        585,
        618,
        650,
        680,
        709,
        738,
        765,
        791,
        817,
        842,
        866,
        889,
        912,
        934,
        955,
        976,
        996,
        1015,
        1033,
        1050,
        1067,
        1084,
        1101,
        1117,
        1131,
    ]
    for j, (x0, x1) in enumerate(zip(high, low)):
        t = j * 0.8 + seam
        a.line(
            "tile",
            (t, 0, h),
            (t, 0, roof),
            [(x0, 127 + 0.322 * (x0 - 370)), (x1, 181 + 0.292 * (x1 - 365))],
            1.85,
            j % 3 == 1,
        )
    # Each stone strip leans slightly less than its neighbour.
    # The visible dark joints widen towards the entrance. The edges on the
    # far side of the slot include shadow, so treat them as lower confidence.
    edges = [
        [415, 884, 925, 964, 999, 1032, 1063, 1091, 1119],
        [495, 865, 908, 950, 988, 1024, 1059, 1091, 1122],
        [582, 844, 890, 934, 976, 1016, 1054, 1090, 1125],
        [705, 814, 864, 912, 958, 1003, 1046, 1088, 1128],
        [805, 789, 842, 893],
    ]
    back = [
        [415, 899, 939, 976, 1010, 1042, 1072, 1102, 1129],
        [495, 880, 923, 962, 999, 1033, 1065, 1098, 1126],
        [582, 861, 905, 947, 988, 1024, 1061, 1097, 1130],
        [705, 832, 879, 927, 970, 1014, 1057, 1097, 1133],
        [805, 811, 859, 910],
    ]
    for tail, rows in enumerate((edges, back)):
        for row in rows:
            for i, px in enumerate(row[1:]):
                x0 = foot + i * bottom + tail * wb
                x1 = ridge + i * top + tail * wt
                a.line(
                    "gap" if tail else "fan",
                    (x0, lean + i * twist, floor),
                    (x1, 0, h),
                    [(px, row[0])],
                    3.7 if tail else 2.2,
                    row[0] in (495, 705),
                )
    a.point("glass", (edge, glass, floor), (752, 823))
    a.point("canopy", (edge, opening, sill), (754, 674))
    a.line("glass edge", (edge, glass, floor), (edge, glass, sill), [(748, 677), (752, 822)], 2.2, True)
    a.line("canopy", (0, opening, sill), (edge, opening, sill), [(493, 650), (612, 661), (721, 671)])
    a.line("glass rail", (0, glass, rise), (edge, glass, rise), [(491, 706), (745, 718)], 1.9, True)
    a.line(
        "threshold",
        (0, glass, floor),
        (edge, glass, floor),
        [(336, 838), (492, 834), (588, 829), (744, 823)],
        2.0,
    )
    # Upper stone ribs sit forward of the glass; top edge is behind the main lintel.
    a.line("tablet", (jamb, opening, floor), (jamb, opening, h), [(447, 780), (469, 309)], 3.0)
    for i, obs in enumerate(
        [
            [(362, 459), (376, 269)],
            [(410, 597), (429, 287)],
            [(467, 659), (483, 304)],
            [(517, 639), (525, 384)],
            [(564, 611), (570, 333)],
            [(609, 648), (611, 347)],
            [(650, 359), (650, 567)],
            [(688, 380), (688, 614)],
            [(723, 384), (724, 529)],
        ]
    ):
        X = jamb + (i - 2) * spacing + 0.318
        a.line("screen", (X, opening, h), (X, opening, sill), obs, 3.4, i in (3, 7))
    north = front - u

    def labpt(east, z=lab):
        return (north, v - east, z)

    a.point("middle corner", labpt(end - pitch), (1325, 338), 3.0)
    a.point("outer corner", labpt(end - span), (1453, 299), 3.0)
    a.line(
        "north roof",
        labpt(end - 2 * pitch),
        labpt(end),
        [(1150, 395), (1197, 379), (1229, 368), (1516, 280)],
        3.0,
        True,
    )
    a.line("north corner", labpt(end - pitch), labpt(end - pitch, 0), [(1326, 338), (1380, 655)], 2.0)
    # Both pictures share the east frame, all seven openings and all three north roofs.
    b.point("lintelS", (0, 0, roof), (271, 204), 2.8)
    b.point("lintelN", (width, 0, roof), (553, 222))
    b.point("step", (width, 0, floor), (554, 382), 3.4, True)
    b.point("towerS", (-pier, -setback, spire), (118, 96))
    b.point("towerN", (0, -setback, spire), (273, 119))
    b.point("towerFoot", (-pier, -setback, 0.231), (114, 392), 4.2, True)
    b.line("vertical", (0, -setback, spire), (0, -setback, 0), [(270, 230), (270, 335)], 1.7)
    b.line("lintel", (0, 0, h), (width, 0, h), [(271, 234), (351, 238), (451, 244), (550, 249)], 1.8, True)
    b.line("canopy", (0, opening, sill), (edge, opening, sill), [(321, 338), (404, 339)], 2.7)
    for i, (z0, z1) in enumerate(
        zip([420, 436, 453, 469, 486, 502, 519, 535], [0, 453, 468, 483, 497, 512, 526, 540])
    ):
        points = [(z0, 366)] + ([(z1, 260)] if z1 else [])
        b.line(
            "strip",
            (foot + i * bottom, lean + i * twist, floor),
            (ridge + i * top, 0, h),
            points,
            2.6,
            i in (2, 4, 6),
        )
    for i, (x0, x1, y0, y1) in enumerate([(731, 883, 181, 139), (598, 695, 218, 192), (0, 575, 0, 227)]):
        side = end - i * pitch
        if i < 2:
            b.point("labSW", labpt(side - span), (x0, y0))
            b.point("labW", labpt(side - span, 0.651), (x0 + 3, 383), 3.7, True)
        b.point("labSE", labpt(side), (x1, y1), 2.2, i == 2)
        b.point("labE", labpt(side, 0.611), (x1 + 3, 381), 3.5, i == 1)
    # Ten narrow openings between eleven blades on each face.
    for j, X in enumerate(
        [[740, 752, 764, 778, 791, 805, 819, 834, 850, 866], [611, 619, 628, 637, 645, 655, 665, 674, 685]]
    ):
        for k, px in enumerate(X):
            w = (k + (1 if j else 0) + 0.62) / 10.21
            t = end - j * pitch - (1 - w) * span
            b.line("lab blade", labpt(t), labpt(t, 0.4), [(px, 220)], 2.55, k % 2 == 0)
    b.point("endS", (59.1 - u, v - 74.3, lab - cap), (942, 138), 5.2, True)
    b.point("endN", (71.94 - u, v - 74.3, lab - cap), (1041, 165), 6.2)
    b.point("endFoot", (71.94 - u, v - 74.3, 0.55), (1043, 374), 4.1)
    return a.diff(x[-18:-9]), b.diff(x[-9:])


def residual(x):
    a, b = compare(x)
    return np.r_[a[0], b[0], (x - START) / WEIGHT]


def fit():
    return least_squares(residual, START, x_scale="jac", loss="soft_l1", f_scale=1.551).x


# G1/53 faces into the atrium. K4 faces the entrance through the bridge.
# The threshold and jamb are shared with the K1 fit. Floor plate depth and
# the bridge position are not published dimensions. K4 shows the later
# furniture arrangement, so its displays and posters are not used as targets.
INTERIOR = (
    "left right rear bridge deep bottom deck slab display screen screenMid top "
    "rail tip lanternA lanternB frontGap sillRail gallery pier2 ceiling"
).split()
I0 = np.array(
    [
        4.16,
        13.23,
        37.0,
        22.5,
        4.06,
        4.69,
        5.72,
        4.018,
        5.594,
        2.975,
        8.17,
        7.646,
        1.31,
        11.68,
        7.22,
        10.82,
        0.52,
        3.42,
        5.21,
        16.4,
        12.7,
        8.54,
        7.91,
        2.628,
        726.0,
        0.022,
        0.032,
        0.006,
        540.0,
        405.0,
        10.71,
        35.03,
        2.456,
        831.0,
        2.954,
        0.065,
        0.024,
        540.0,
        405.0,
    ]
)
IW = np.array(
    [
        0.401,
        0.441,
        4.21,
        2.48,
        1.07,
        0.332,
        0.36,
        0.53,
        0.57,
        0.39,
        0.85,
        0.713,
        0.135,
        0.51,
        1.16,
        1.13,
        0.21,
        0.14,
        0.647,
        1.8,
        1.01,
        1.31,
        2.18,
        0.225,
        92.0,
        0.128,
        0.089,
        0.017,
        29.0,
        41.0,
        1.64,
        3.15,
        0.22,
        117.0,
        0.262,
        0.083,
        0.036,
        35.0,
        46.0,
    ]
)


def atrium(p, plan):
    (
        a,
        b,
        end,
        y,
        deep,
        low,
        deck,
        ceiling,
        sw,
        sh,
        cx,
        top,
        railing,
        lip,
        lantern1,
        lantern2,
        delta,
        transom,
        frame,
        pi,
        height,
    ) = p[:-18]
    f = plan['landing']
    front = plan['glass']
    g = plan['edge']
    A, B = Observations(), Observations()

    def wall(rec, name, x0, x1, yp, z0, z1, pixels, test=(2,), sd=2.6):
        for k, pt in enumerate(pixels):
            if pt is None:
                continue
            x = x0 if k in (0, 3) else x1
            z = z1 if k < 2 else z0
            rec.point(name, (x, yp, z), pt, sd, k in test)

    # The ledger across the bridge and the removable display are separate.
    wall(A, "bridge", a, b, y, f, low, [(332, 346), (778, 347), None, (340, 551)], (3,), 4.0)
    wall(A, "beam rear", a, b, y + deep, f, low, [(369, 371), (728, 371), (728, 533), None], (0,), 3.4)
    wall(
        A,
        "display",
        cx - sw / 2,
        cx + sw / 2,
        y - 0.165,
        top - sh,
        top,
        [(375, 195), (654, 197), (656, 346), (374, 345)],
        (2,),
    )
    wall(A, "rail", a, lip, y, deck, deck + railing, [(334, 223), (697, 226), (697, 298), (334, 294)], (3,))
    wall(A, "rear", a, b, end, f, ceiling, [(416, 425), (660, 426), (659, 514), (416, 513)], (1,), 2.7)
    wall(A, "right pier", b, b, pi, f, low, [(911, 286), None, None, (920, 589)], (3,), 3.3)
    A.line(
        "glass top",
        (b, y + deep, low),
        (b, y - 12, low),
        [(1079, 203), (942, 270), (777, 346), (662, 403)],
        3.3,
        True,
    )
    A.line("floor", (a, y, f), (a, end, f), [(0, 705), (195, 616), (340, 551)], 3.6)
    A.line("floor", (b, y, f), (b, end, f), [(732, 537), (910, 589), (1079, 641)], 3.6, True)
    A.line("rail return", (lip, y, deck + railing), (lip, pi, deck + railing), [(699, 226), (767, 134)], 2.7)
    A.line("right gallery", (lip, y, deck), (lip, pi, deck), [(699, 298), (769, 234)], 2.6, True)
    A.line("front slab", (a, y, deck), (b, y, deck), [(334, 294), (697, 298)], 2.9)
    for k, (xp, m0, m1) in enumerate([(lantern1, (477, 364), (856, 321)), (lantern2, (654, 364), (631, 333))]):
        A.point("lantern", (xp, y + delta, low - 0.328), m0, 2.96, k == 1)
        B.point("lantern", (xp, y + delta, low - 0.328), m1, 3.8)
    # Heights of the double leaf door, glazed screen and the piers above.
    wall(B, "portal", g, frame, front, f, plan['sill'], [(651, 392), (852, 387), None, None], (1,))
    B.line("glass rail", (frame, front, transom), (g, front, transom), [(651, 419), (840, 415)], 2.2, True)
    for j, px in enumerate((651, 676, 702, 725, 749, 773, 796, 823, 851)):
        t = g + (frame - g) * j / 8
        B.line("door bar", (t, front, f), (t, front, plan['sill']), [(px, 411)], 2.23, j in (2, 5, 7))
    B.line(
        "door head",
        (frame, front, plan['sill'] + 0.962),
        (g, front, plan['sill'] + 0.962),
        [(653, 365), (865, 359)],
        3.0,
    )
    B.line("portal edge", (g + 0.766, front, f), (g + 0.766, front, 8), [(631, 313), (632, 438)], 3.6, True)
    wall(B, "bridge", b, a, y + deep, low, deck + railing, [(409, 96), None, None, (407, 279)], (), 3.1)
    B.line("rail", (b, y + deep, deck), (a, y + deep, deck), [(409, 203), (983, 146)], 3.7)
    B.line("beam", (b, y + deep, low), (a, y + deep, low), [(407, 278), (1079, 230)], 3.1, True)
    B.line("return", (b, y + deep, low), (b, end, low), [(408, 278), (0, 78)], 3.3)
    B.line("floor", (b, y + deep, f), (b, end, f), [(0, 766), (249, 656), (332, 618)], 4.1, True)
    B.line("back beam", (b, y, low), (a, y, low), [(505, 325), (1048, 292)], 3.1)
    A.line("timeline", (b, pi, f + 1.645), (b, y + deep, f + 1.645), [(726, 468), (1078, 442)], 5.1, True)
    B.line("timeline", (b, y + deep, f + 1.645), (b, end, f + 1.645), [(0, 467), (398, 445)], 5.1, True)
    A.line("skylight", (5.612, y + deep, height), (12.35, y + deep, height), [(421, 84), (630, 89)], 5.3)
    return A.diff(p[-18:-9]), B.diff(p[-9:])


def room(plan):
    def loss(p):
        a, b = atrium(p, plan)
        return np.r_[
            a[0],
            b[0],
            (p - I0) / IW,
            (p[6] - p[5] - 1.0) / 0.21,
            (p[0] - plan["jamb"] + 0.31) / 0.27,
            (p[1] - plan["edge"] - 0.31) / 0.32,
            max(0.0, p[-8] + 1.91 - p[2]) / 0.17,
            max(0.0, 6.99 - p[-17]) / 0.15,
        ]

    return least_squares(loss, I0, x_scale="jac", loss="soft_l1", f_scale=1.65).x


def tablet(p):
    # Fit the freestanding steel sign to the K1 corner observations.
    # Its actual dimensions are not published; place it above the lawn.
    start = np.array([4.6, -10.58, 0.316, 4.26, 1.931, -0.665])
    scatter = np.array([3.73, 3.65, 0.085, 0.55, 0.32, 0.17])

    def err(s):
        x, y, z, w, h, t = s
        plane = [
            [x + r * cos(t) * w / 2, y + r * sin(t) * w / 2, z + k * h]
            for r, k in ((-1, 1), (1, 1), (1, 0), (-1, 0))
        ]
        return np.r_[
            (project(p, plane) - [(936, 725), (1493, 688), (1547, 998), (950, 985)]).ravel() / 3.5,
            (s - start) / scatter,
        ]

    return least_squares(err, start, x_scale="jac", loss="soft_l1").x


def picture(source, frame, model, p, errors):
    t = radians(0.598)
    basis = np.array([[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0.0, 0.0, 1.0]])
    turn = np.array([[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [0.0, 0.0, 1.0]])
    origin = np.array([-184.594, 438.041, 0.0])
    local = np.array([model['v'], model['u'], 0.0]) + turn @ p[:3]
    rotation = basis @ turn @ axes(p).T @ np.diag([1.0, -1.0, -1.0])
    w, h = frame
    out = dict(
        source=source,
        frame=frame,
        local_eye=local.round(5).tolist(),
        eye=(basis @ local + origin).tolist(),
        rotation=rotation.tolist(),
        lens=36 * p[3] / w,
        shift=[0.5 - p[7] / w, (p[8] - 0.5 * h) / w],
    )
    for flag, label in ((False, "fit"), (True, "check")):
        values = []
        details = {}
        for key, d, test in errors[1]:
            if test != flag:
                continue
            values.append(d)
            details.setdefault(key, []).append(round(float(d), 2))
        out[label] = dict(
            count=len(values),
            median_px=round(float(np.median(values)), 3),
            p90_px=round(float(np.percentile(values, 90)), 3),
            max_px=round(float(max(values)), 3),
            detail=details,
        )
        print(source, label, len(values), np.round([np.median(values), max(values)], 3))
    return out


def solve():
    outside = fit()
    values = dict(zip(NAMES, outside.tolist()))
    inside = room(values)
    hall = dict(zip(INTERIOR, inside.tolist()))
    a, b = compare(outside)
    c, d = atrium(inside, values)
    views = {
        449: picture("K1", (1600, 1067), values, outside[-18:-9], a),
        450: picture("K2", (1079, 459), values, outside[-9:], b),
        451: picture("G1 / 53", (1080, 810), values, inside[-18:-9], c),
        452: picture("K4 / 03", (1080, 810), values, inside[-9:], d),
    }
    plan = {k: round(float(v), 5) for k, v in values.items()}
    plan["sign"] = tablet(outside[-18:-9]).round(5).tolist()
    return dict(
        basis="K1, K2, G1/53 and K4. Estimated local dimensions and camera poses.",
        plan=plan,
        hall={k: round(v, 5) for k, v in hall.items()},
        views=views,
    )


if __name__ == "__main__":
    path = Path(__file__).resolve().with_name("kaiwu_pose.json")
    path.write_bytes((json.dumps(solve(), indent=1, ensure_ascii=False) + "\n").encode("utf8"))
