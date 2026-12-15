"""Ningyuan entrance, south elevation and 2023 exhibit.

Build the point sets from measurements transcribed off C1, C2, C5, C6, C10 and W1.
The oblique cameras share one portal and one sculpture. W1 uses separate
data for the classroom bays. The 18.8 m overall height is from W1. The
17.4 m value in W4 is not assumed to refer to the same roof datum.
All marks informed visual modelling. A check mark is withheld only from
the numerical residual. Only NumPy/SciPy are needed to repeat the fit.
"""

from math import sin, cos, radians
from pathlib import Path
from types import SimpleNamespace
import json
import numpy as np
from scipy.optimize import least_squares
from match_kaiwu import Observations
from match_ring import axes
from match_decai import project

labels = (
    "eave south cut cape underside front first last head sill "
    "wall joint end hem ceiling step lip porch start stop "
    "letterX letterY size base heart a u t o kerb pole poleY"
).split()
# Local x points toward the avenue. y runs along the front to the north.
# Starting spans in metres from rectified roof and OSM readings.
initial = np.array(
    [
        46.49,
        36.94,
        13.47,
        18.764,
        18.143,
        43.6,
        38.378,
        59.474,
        16.2,
        6.35,
        45.782,
        59.769,
        92.646,
        18.782,
        16.68,
        0.497,
        46.053,
        5.888,
        38.304,
        59.769,
        63.772,
        28.668,
        1.234,
        0.146,
        0.968,
        2.166,
        3.084,
        3.944,
        4.938,
        64.509,
        61.88,
        37.522,
    ]
)
weight = np.array(
    [
        0.994,
        0.87,
        3.31,
        0.126,
        0.28,
        1.173,
        0.81,
        0.832,
        0.63,
        0.389,
        0.627,
        0.87,
        1.046,
        0.256,
        1.09,
        0.159,
        1.21,
        0.356,
        1.375,
        2.024,
        1.28,
        1.901,
        0.348,
        0.112,
        0.14,
        0.219,
        0.268,
        0.32,
        0.373,
        1.16,
        1.467,
        2.66,
    ]
)
# x, y, z, focal length (image pixels), yaw, pitch, roll, principal point
poses = np.array(
    [
        [69.97, 19.086, 1.59, 579.0, -0.769, 0.038, 0.004, 540.0, 360.0],
        [70.664, 25.197, 1.455, 699.0, -0.976, 0.082, -0.021, 540.0, 360.0],
        [65.541, -11.152, 1.652, 435.0, -0.64, 0.065, 0.002, 400.0, 134.0],
    ]
)
dev = np.array(
    [
        [8, 10, 0.316, 197, 0.39, 0.207, 0.057, 34, 55],
        [8, 10, 0.325, 193, 0.381, 0.185, 0.075, 36, 64],
        [12, 20, 0.45, 275, 0.438, 0.235, 0.064, 69, 89],
    ]
)
frames = [(1080, 720), (1080, 720), (800, 268), (1267, 556)]


def front(v):
    d = SimpleNamespace(**dict(zip(labels, v)))
    obs = [Observations() for i in range(3)]
    for i, r in enumerate(obs):
        P, L = r.point, r.line
        A = (d.eave, d.south, d.cape)
        B = (d.eave, d.south, d.underside)
        C = (d.eave, d.joint, d.cape)
        D = (d.eave - d.cut, d.south, d.cape)
        F = (d.front, d.first, d.head)
        G = (d.front, d.last, d.head)
        H = (d.front, d.first, d.sill)
        J = (d.front, d.last, d.sill)
        W = (d.wall, d.joint, d.hem)
        U = (d.wall, d.end, d.hem)
        if i != 2:
            P("roof", A, [(363, 85), (366, 9)][i], 1.59 if not i else 3.6)
            P("roof", B, [(363, 96), (365, 23)][i], 1.98)
            P("roof", D, [(284, 175), (278, 135)][i], 3.09, i == 1)
            L(
                "fascia",
                A,
                C,
                [[(462, 129), (561, 175), (619, 203)], [(474, 51), (657, 111), (760, 146)]][i],
                2.53,
            )
            L(
                "soffit",
                B,
                (d.eave, d.joint, d.underside),
                [[(419, 122), (603, 209)], [(482, 62), (749, 150)]][i],
                2.66,
                True,
            )
            L(
                "return",
                B,
                (d.eave - d.cut, d.south, d.underside),
                [[(334, 128), (285, 181)], [(331, 71), (278, 147)]][i],
            )
            P("glazing", F, [(369, 167), (377, 116)][i], 1.8)
            P("glazing", G, [(602, 250), (721, 204)][i], 2.4)
            P("glazing", J, [(606, 356), (728, 365)][i], 3.6, i == 0)
            L("west jamb", H, F, [[(368, 245), (365, 310)], [(375, 193), (371, 307)]][i])
            L("east jamb", J, G, [[(604, 297), (606, 351)], [(725, 270), (728, 357)]][i])
            L("top rail", F, G, [[(441, 192), (556, 233)], [(478, 142), (636, 181)]][i], 2.41, True)
            # 18 panes, read at the top of each vertical rather than
            # matching diagonals in the reflections.
            marks = [
                [
                    (388, 182),
                    (407, 191),
                    (425, 197),
                    (441, 209),
                    (457, 209),
                    (472, 215),
                    (486, 219),
                    (500, 224),
                    (512, 227),
                    (524, 240),
                    (536, 240),
                    (547, 239),
                    (558, 256),
                    (568, 263),
                    (578, 262),
                    (587, 262),
                    (596, 271),
                ],
                [
                    (403, 151),
                    (429, 167),
                    (453, 184),
                    (477, 188),
                    (501, 193),
                    (522, 197),
                    (543, 207),
                    (563, 204),
                    (582, 216),
                    (600, 226),
                    (618, 218),
                    (634, 232),
                    (650, 242),
                    (665, 256),
                    (680, 239),
                    (694, 247),
                    (708, 251),
                ],
            ][i]
            for j, p in enumerate(marks, 1):
                y = d.first + (d.last - d.first) * j / 18
                L("mullion", (d.front, y, d.head), (d.front, y, d.sill), [p], 1.71, j not in (2, 5, 11, 16))
            P("joint", W, [(631, 208), (765, 149)][i], 4.63 if i == 0 else 1.74)
            L("wall", W, U, [[(690, 238), (798, 291)], [(872, 188), (1032, 246)]][i], 2.52)
            L(
                "joint",
                W,
                (d.wall, d.joint, 0),
                [[(633, 289), (637, 413)], [(772, 267), (778, 416)]][i],
                5.83 if i == 0 else 2.19,
            )
            L(
                "slits",
                (d.wall, d.joint, d.ceiling),
                (d.wall, d.end, d.ceiling),
                [[(663, 253), (713, 270), (762, 290)], [(815, 208), (915, 235), (1002, 265)]][i],
                3.15,
            )
            L("sill", H, J, [[(548, 350), (599, 354)], [(414, 337), (541, 349), (689, 362)]][i], 3.64, i == 1)
            if i == 1:
                P("canopy", (d.lip, d.joint, d.porch), (775, 380.6), 2.16)
                P("canopy", (d.lip, d.joint, d.sill), (775, 370.5), 2.52)
                L(
                    "canopy",
                    (d.lip, d.first, d.porch),
                    (d.lip, d.joint, d.porch),
                    [(612, 367), (712, 376)],
                    2.57,
                    True,
                )
            else:
                L(
                    "canopy",
                    (d.lip, d.first, d.porch),
                    (d.lip, d.joint, d.porch),
                    [(577, 359), (628, 366)],
                    2.56,
                )
            L(
                "doors",
                (d.front, d.first, d.step),
                (d.front, d.last, d.step),
                [[(405, 432), (599, 425)], [(467, 478), (708, 472)]][i],
                2.22,
            )
            L(
                "ramp",
                (d.wall, d.joint, 0.102),
                (56.41, d.joint, 0.098),
                [[(653, 437), (712, 439)], [(776, 488), (883, 494)]][i],
                4.13,
                True,
            )
        else:
            P("roof", A, (491, 119.8), 1.23)
            P("roof", B, (491, 123.5), 1.25, True)
            P("glazing", F, (484.2, 143.5), 1.2)
            P("glazing", G, (552.7, 154.6), 1.85)
            P("glazing", J, (555, 211), 2, True)
            L("return", A, D, [(435, 139), (454, 133)], 1.49)
            L("fascia", A, C, [(517, 126.8), (553, 137)], 1.58, True)
            L("edge", F, H, [(482.3, 172), (484.8, 194)], 1.632)
            P("joint", W, (566.1, 142.2), 1.68)
            P("lab soffit", (40.514, -0.595, 18.80), (163.2, 6.4), 2.87)
            P("lab soffit", (40.514, 19.271, 18.80), (370.2, 71.6), 3.5)
            L("lab deck", (40.14, 0.455, 14.144), (40.14, 18.093, 14.144), [(193, 74.3), (306, 97.8)], 2.89)
            L(
                "lab return",
                (40.514, -0.595, 18.8),
                (40.514, 19.271, 18.8),
                [(218, 24.0), (310, 53.0)],
                2.61,
                True,
            )
            L(
                "lab plinth",
                (40.14, 0.455, 0.373),
                (40.14, 18.093, 0.373),
                [(308, 256.0), (354, 254.0)],
                3.43,
                True,
            )
            P("end", U, (649.3, 165.1), 3.96)
            L("sill line", (40.14, 0.455, 0.373), (40.14, 18.093, 0.373), [(328, 255.6)], 1.95)
            L("wall", W, U, [(594, 150), (622.7, 157.6)], 1.8)
            L("joint", W, (d.wall, d.joint, 0), [(572, 188), (574, 220)], 2.813)
            continue

        # The I and O anchor the two ends of the common sign. The red
        # heart is hung on two posts, visibly above the turf.
        def S(u, h=0):
            return (d.letterX, d.letterY + u * d.size, d.base + h * d.size)

        for j, (u, h, p) in enumerate(
            [
                (0, 0, [(236, 663), (82, 664)]),
                (0, 1, [(241, 524), (90, 508)]),
                (d.heart, 0, [(361, 615), (243, 646)]),
                (d.heart, 0.864, [(357, 517), (245, 521)]),
                (d.a, 1, [(486, 483), (399, 494)]),
                (d.u, 0.017, [(545, 561), (489, 605)]),
                (d.t, 1, [(590, 470), (576, 490)]),
                (d.o, 1, [(634, 462), (655, 486)]),
                (d.o, 0, [(631, 532), (655, 586)]),
            ]
        ):
            P("lettering", S(u, h), p[i], 3.84, j in ((3, 5, 6) if not i else (3, 4)))
        L(
            "kerb",
            (d.kerb, 21.0, 0.102),
            (d.kerb, 42.0, 0.102),
            [[(327, 687), (494, 620), (672, 544)], [(122, 698), (369, 655), (655, 604)]][i],
            3.816,
        )
        if not i:
            L("lamp", (d.pole, d.poleY, 0), (d.pole, d.poleY, 8.11), [(628, 191), (637, 438)], 1.767)
    return obs


def loss(x):
    v = x[27:]
    return np.concatenate(
        [
            ((x[:27].reshape(3, 9) - poses) / dev).ravel(),
            (v - initial) / weight,
            *[r.diff(x[9 * i : 9 * i + 9])[0] for i, r in enumerate(front(v)[:2])],
        ]
    )


def fit():
    x = least_squares(loss, np.r_[poses.ravel(), initial], x_scale="jac", loss="soft_l1", max_nfev=210).x
    # C6 is a narrow crop spanning the entrance and a much closer wing.
    # Its uncertainties should not displace the shared entrance and roof.
    r = front(x[27:])[2]

    def wide(p):
        # Vertical correction in the wide crop leaves most lines upright.
        return np.r_[
            r.diff(p)[0],
            (p - poses[2]) / dev[2],
            (p[5] - 0.036) / 0.027,
            (p[6] - 0.002) / 0.008,
            (p[1] + 2) / 6,
            (p[7] - 400) / 31,
        ]

    x[18:27] = least_squares(wide, poses[2], x_scale="jac").x
    return x


# The three low wings are dimensioned together in the south photograph.
# The outside two show residual lens distortion. The actual lengths of
# the eaves remain estimates. A simple pinhole model is used throughout.
southNames = 'width pitch deck roof skirt sill edge over trim depth notch cap'.split()
south0 = np.array([20.552, 30.255, 14.144, 18.8, 18.134, 0.373, 0.455, 21.35, -0.595, 19.86, 3.11, 4.77])
southDev = np.array([0.554, 0.545, 0.415, 0.109, 0.274, 0.179, 0.251, 1.19, 0.658, 0.835, 0.201, 0.317])
cam0 = np.array([-0.62, -48.0, 3.486, 648.0, 0.0, 0.026, 0.0, 633.5, 451.0])
camDev = np.array([2.12, 12.0, 0.941, 157.0, 0.048, 0.073, 0.019, 26.0, 60.0])


def south(v):
    d = SimpleNamespace(**dict(zip(southNames, v)))
    r = Observations()
    for i in range(3):
        X = -0.512 + (i - 1) * d.pitch
        side = -1 if i == 2 else 1
        w = d.width * 0.5
        p, q = [(86.3, 353.3), (496.8, 773.3), (916.4, 1184.3)][i]
        a, b = [(72.9, 352.8), (491.9, 778.2), (917.6, 1196.5)][i]
        base = 515.4 if i == 1 else 516.5
        for j in (0, 1):
            x = X + (j * 2 - 1) * w
            y = X + (j * 2 - 1) * d.over * 0.5
            edge = (p, q)[j]
            r.point(
                'deck', (x, d.edge, d.deck), (edge, 324.8 if i == 1 else 325.6), 2.48, (i == 0 and j == 0)
            )
            r.line(
                'foot', (x, d.edge, d.sill), (x, d.edge, d.deck), [(edge, 413.0), (edge, 487.0)], 2.81, j == i
            )
            r.point(
                'cornice',
                (y, d.trim, d.roof),
                ((a, b)[j], 262.9 if i == 1 else 263.8),
                2.41,
                i == 2 and j == 1,
            )
            r.point('soffit', (y, d.trim, d.skirt), ((a, b)[j], 273.0), 2.52, j == 0)
        r.line(
            'step',
            (X - w, d.edge, d.sill),
            (X + w, d.edge, d.sill),
            [(v, base) for v in (p + 7, q - 8)],
            1.64,
            i == 2,
        )
        openings = [(196.0, 238.0), (613.6, 656.3), (1031.7, 1073.0)][i]
        for s, xx in zip((-1, 1), openings):
            n = X + s * d.notch / 2
            r.line(
                'door jamb',
                (n, d.edge, d.sill),
                (n, d.edge, d.cap * 2),
                [(xx, 405.0), (xx, 438.0)],
                2.47,
                s < 0,
            )
        r.line(
            'landing',
            (X - 1.57, d.edge, d.cap),
            (X + 1.57, d.edge, d.cap),
            [(openings[0], 456.7), (openings[1], 456.7)],
            2.27,
            i == 0,
        )
        if i != 1:
            end = (X + side * d.over / 2, d.trim + d.depth, d.roof)
            r.line(
                "rear junction",
                (X + side * d.over / 2, d.trim, d.roof),
                end,
                [(448 if i == 0 else 845, 330.0)],
                4.54,
                True,
            )
            r.line(
                "return",
                (X + side * d.over / 2, d.trim, d.roof),
                end,
                [(394 if i == 0 else 884, 292.5)],
                4.63,
                i == 0,
            )
    # The five slots each side of the middle recess in the upper storey.
    for leg, marks in enumerate([(530.3, 545.9, 562.7, 579.5, 595.4), (682.1, 698.5, 715.3, 731.8, 748.1)]):
        for j, px in enumerate(marks):
            x = -0.512 + (-7.86, 3.422)[leg] + 1.228 * j
            r.line('window axis', (x, d.edge, 10), (x, d.edge, 14), [(px, 376.0)], 2.6, True)
    return r


def fit_south():
    def residual(p):
        return np.r_[(p[:9] - cam0) / camDev, (p[9:] - south0) / southDev, south(p[9:]).diff(p[:9])[0]]

    return least_squares(residual, np.r_[cam0, south0], x_scale='jac', loss="soft_l1").x


# The 2023 showcase is a single picture. It constrains relative depth and
# exhibit placement, but cannot recover a surveyed plan from one image.
roomKeys = (
    'west mid half deck storey column1 column2 colR stone jade ledge '
    'floor fascia green cut board right left '
    'autoX autoY autoR racerX racerY racerR speedX speedY speedR upper upband'
).split()
room0 = np.array(
    [
        1.871,
        44.177,
        10.17,
        0.587,
        3.846,
        3.963,
        10.294,
        0.317,
        8.242,
        3.741,
        10.689,
        1.031,
        0.479,
        0.982,
        6.808,
        4.358,
        7.584,
        -6.5,
        14.673,
        44.147,
        -0.389,
        14.50,
        41.72,
        -0.435,
        14.412,
        46.58,
        -0.181,
        7.12,
        0.917,
    ]
)
roomSd = np.array(
    [
        0.465,
        0.331,
        0.136,
        0.0001,
        0.163,
        0.864,
        0.93,
        0.084,
        0.235,
        0.357,
        0.379,
        0.229,
        0.118,
        0.178,
        0.695,
        0.557,
        0.61,
        1.114,
        1.713,
        0.768,
        0.312,
        1.74,
        0.858,
        0.42,
        1.74,
        0.859,
        0.42,
        0.353,
        0.117,
    ]
)
roomPose = np.array([21.0, 41.447, 2.167, 485.0, -1.167, 0.036, 0.003, 474.0, 316.0])
roomSigma = np.array([2.57, 1.41, 0.212, 136.0, 0.239, 0.185, 0.032, 26.0, 23.0])


def display(v):
    d = SimpleNamespace(**dict(zip(roomKeys, v)))
    o = Observations()

    def P(n, p, q, w=2.44, t=False):
        o.point(n, p, (q[0] * 3, q[1] * 3), w * 3, t)

    def line(n, p, q, marks, w=2.33, t=False):
        o.line(n, p, q, [(u * 3, v * 3) for u, v in marks], w * 3, t)

    wall = lambda y, z: (d.west, d.mid + y, d.deck + z)
    top = d.ledge
    w = d.stone
    h = d.jade
    P('panel', wall(-h, top), (133, 0), 5.87, True)
    P('panel', wall(h, top), (402, 77), 2.771)
    P('panel', wall(w, top), (517, 108), 3.58)
    for sign, u0, v0, u1, v1 in [(1, 402, 82, 401, 238), (-1, 133, 22, 131, 211)]:
        line('jade', wall(sign * h, top), wall(sign * h, 0), [(u0, v0), (u1, v1)], 1.752)
    line('cove', wall(-w, top), wall(w, top), [(183, 14), (296, 47), (472, 96)], 2.58, True)
    line("stone", wall(w, top), wall(w, 0), [(518, 143), (517, 247)])
    for j in range(1, 5):
        y = (j * 0.4 - 1) * h
        line(
            'panes',
            wall(y, top),
            wall(y, 0),
            [
                [(201, 68), (201, 190)],
                [(260, 60), (259, 191)],
                [(311, 72), (311, 223)],
                [(358, 93), (358, 222)],
            ][j - 1],
            2.733,
            True,
        )
    line('inset', wall(-h, d.cut), wall(h, d.cut), [(134, 135), (259, 155), (399, 176)], 1.611)
    line('inset', wall(-h, d.cut + d.green), wall(h, d.cut + d.green), [(200, 109)], 2.24)
    line('inset', wall(-h, d.cut + d.green), wall(h, d.cut + d.green), [(139, 98), (398, 145)], 2.41, True)

    def board(y, z):
        return (d.west + 0.42, d.mid + y, d.deck + z)

    P('backdrop', board(d.right, d.board), (505, 249), 2.64)
    line(
        'backdrop', board(d.left, d.board), board(d.right, d.board), [(16, 205), (193, 222), (379, 237)], 2.26
    )
    line('backdrop', board(d.right, 0), board(d.right, d.board), [(504, 268), (504, 315)], 2.36, True)
    side = lambda x, z: (x, d.mid + d.half, d.deck + z)
    for x, marks in [(d.column1, [(581, 171), (582, 240)]), (d.column2, [(752, 69), (757, 202), (760, 273)])]:
        line('column', side(x, 0), side(x, top), marks, 2.715)
    for j, z0 in enumerate((d.storey - d.floor, d.storey, 2 * d.storey - d.floor, 2 * d.storey, top)):
        pts = [
            [(581, 294), (707, 284), (947, 269)],
            [(580, 264), (690, 249), (940, 218)],
            [(581, 210.5), (708, 170.4), (945, 95.3)],
            [(583, 187), (687, 146), (936, 49)],
            [(578, 115), (668, 62), (740, 19)],
        ][j]
        line('balcony', side(d.west, z0), side(21, z0), pts, 3.12, j == 2)

    # Camera-facing bumper and visible booth surrounds. Team graphics are
    # not reconstructed. Only use the envelope of the independently built cars.
    def spot(x, y, t):
        return lambda l, w, z: (x + l * cos(t) - w * sin(t), y + l * sin(t) + w * cos(t), d.deck + 0.008 + z)

    a = spot(d.autoX, d.autoY, d.autoR)
    for s, u in [(-1, 390), (1, 590)]:
        P('bumper', a(2.119, s * 0.833, 0.413), (u, 459 if s < 0 else 456), 4.36)
        P('headlamp', a(2.211, s * 0.333, 0.491), (445 if s < 0 else 541, 455 if s < 0 else 452), 4.22, True)
        P('windscreen', a(0.46, s * 0.592, 1.38), (423 if s < 0 else 525, 340 if s < 0 else 339), 7.37, True)
    P('plate', a(2.229, 0, 0.272), (496, 494), 4.26)
    for j, (x, y, t) in enumerate([(d.racerX, d.racerY, d.racerR), (d.speedX, d.speedY, d.speedR)]):
        f = spot(x, y, t)
        for s in (-1, 1):
            P(
                'wing',
                f(1.446, s * 0.716, 0.082),
                ([(148, 513), (305, 514)] if j == 0 else [(601, 472), (740, 472)])[int(s > 0)],
                4.198,
            )
        P('roll', f(-0.568, 0, 1.025), [(319, 361), (608, 359)][j], 4.774)
        P('wheel', f(0.845, 0.687, 0.49), [(343, 452), (704, 417)][j], 6.56, True)
    return o


def fit_room():
    def residual(p):
        return np.r_[
            (p[:9] - roomPose) / roomSigma,
            (p[19] - p[36] - 3.09) / 0.241,
            (p[9:] - room0) / roomSd,
            display(p[9:]).diff(p[:9] * [1, 1, 1, 3, 1, 1, 1, 3, 3])[0],
        ]

    x = least_squares(residual, np.r_[roomPose, room0], x_scale='jac', loss='soft_l1').x
    x[[3, 7, 8]] *= 3
    return x


# The display photo is read across the long dimension, using a 21.29 by
# 19.73 m rectangle at the position of the top light. This orientation is
# an interpretation of C2 and S1, not an independently surveyed floor plan.
def picture(source, frame, p, data, hall=None):
    t = radians(-31.121)
    basis = np.array([[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0, 0, 1]])
    base = np.array([-340.84, 467.32, 0.0])
    if hall is not None:
        base = base + basis @ np.array([12.478 + hall['mid'], 34.358 - hall['west'], 0.0])
        basis = basis @ np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1]])
    w, h = frame
    pose = dict(
        source=source,
        frame=frame,
        eye=(basis @ p[:3] + base).tolist(),
        rotation=(basis @ axes(p).T @ np.diag([1.0, -1.0, -1.0])).tolist(),
        local_eye=p[:3].round(6).tolist(),
        lens=p[3] * 36 / w,
        shift=[0.5 - p[7] / w, (p[8] - 0.5 * h) / w],
    )
    for flag, k in [(False, 'fit'), (True, 'check')]:
        samples = []
        parts = {}
        for n, v, check in data.diff(p)[1]:
            if flag != check:
                continue
            parts.setdefault(n, []).append(round(float(v), 2))
            samples.append(float(v))
        pose[k] = dict(
            count=len(samples),
            median_px=round(float(np.median(samples)), 3),
            p90_px=round(float(np.percentile(samples, 90)), 3),
            max_px=round(max(samples), 3),
            detail=parts,
        )
        print(source, k, len(samples), pose[k]['median_px'], pose[k]['max_px'])
    return pose


def named(keys, values):
    return {k: round(float(v), 6) for k, v in zip(keys, values)}


modernNames = 'letterX letterY size base heart c a e last'.split()


def may(d, v):
    # C10, after the change of name. Keep the architecture fixed. In
    # particular, the roof and the steps are those fitted to C1, C5 and C6.
    m = SimpleNamespace(**dict(zip(modernNames, v)))
    r = Observations()
    P, L = r.point, r.line
    roof = (d.eave, d.south, d.cape)
    soffit = (d.eave, d.south, d.underside)
    back = (d.eave - d.cut, d.south, d.cape)
    end = (d.eave, d.joint, d.cape)
    P("roof", roof, (211.4, 46.4), 1.55)
    P("roof", soffit, (211.4, 63), 1.83)
    P("roof", back, (119, 154), 3.84, True)
    L('edge', roof, end, [(327, 78.4), (464, 116), (586, 149.5)], 1.61, True)
    L('return', roof, back, [(181, 82), (143, 126)], 2.16)
    L('soffit', soffit, (d.eave, d.joint, d.underside), [(315, 92), (540, 151)], 2.41, True)
    P('joint', (d.wall, d.joint, d.hem), (648.5, 166.8), 1.83)
    P('step', (d.wall, d.joint, d.step), (656, 511.6), 2.9)
    L('corner', (d.wall, d.joint, d.hem), (d.wall, d.joint, d.step), [(650, 263), (654, 370)], 1.94, True)
    L('elevation', (d.wall, d.joint, d.hem), (d.wall, d.end, d.hem), [(835, 216), (980, 254)], 2.41)
    f = (d.front, d.first, d.head)
    g = (d.front, d.last, d.head)
    P("glazing", f, (228.7, 152.9), 1.79)
    P("glazing", g, (607.4, 230.1), 2.264)
    P("sill", (d.front, d.last, d.sill), (611.6, 403), 2.28, True)
    L("jamb", f, (d.front, d.first, d.sill), [(228, 229), (227, 352)], 1.83)
    L("jamb", g, (d.front, d.last, d.sill), [(609, 292), (611, 392)], 1.914)
    L('top rail', f, g, [(342, 176), (567, 221)], 1.85, True)
    for i, u in enumerate(
        [
            258.4,
            287.4,
            314.0,
            339.5,
            364.5,
            388.3,
            410.5,
            431.4,
            451.8,
            471.2,
            490.5,
            509.1,
            526.5,
            543.6,
            560,
            576,
            592,
        ],
        1,
    ):
        y = d.first + (d.last - d.first) * i / 18
        L(
            'mullion',
            (d.front, y, d.head),
            (d.front, y, d.sill),
            [(u, 156 + 0.204 * (u - 228))],
            1.67,
            i not in (1, 5, 10, 16),
        )
    P('canopy', (d.lip, d.joint, d.porch), (656, 417), 2.98)
    P('canopy', (d.lip, d.joint, d.sill), (656, 405), 2.98, True)
    L("lamp", (d.pole, d.poleY, 0), (d.pole, d.poleY, 7.31), [(424, 241), (425, 356), (430, 559)], 2.41)
    L("kerb", (d.kerb, 24.0, 0.108), (d.kerb, 37.0, 0.108), [(14, 662), (282, 628), (480, 603)], 2.28)

    def mark(u, h):
        return (m.letterX, m.letterY + u * m.size, m.base + h * m.size)

    for u, base, top in [
        (0, (43.5, 642), (45.5, 558)),
        (m.heart, (124, 633), (124, 552)),
        (m.c, (211, 624), (211, 550)),
        (m.a, (276, 616), (275, 545)),
        (m.e, (342, 608), (343, 540)),
        (m.last, (390, 602), (390, 537)),
    ]:
        P("initials", mark(u, 1), top, 2.67)
        P("baseline", mark(u, 0), base, 2.498, u not in (0, m.last))
    return r


def fit_may(d):
    seed = np.array(
        [
            76.7,
            24.81,
            1.896,
            886.0,
            -1.031,
            0.071,
            -0.01,
            512.0,
            384.0,
            d.letterX,
            d.letterY,
            1.084,
            0.117,
            0.972,
            2.091,
            2.909,
            3.862,
            4.556,
        ]
    )
    std = np.array(
        [
            5.3,
            6.4,
            0.81,
            250.0,
            0.225,
            0.101,
            0.024,
            13.0,
            15.0,
            0.391,
            0.603,
            0.127,
            0.063,
            0.12,
            0.237,
            0.242,
            0.244,
            0.288,
        ]
    )

    def loss(p):
        return np.r_[(p - seed) / std, may(d, p[9:]).diff(p[:9])[0]]

    return least_squares(loss, seed, x_scale='jac', loss='soft_l1').x


def solve():
    x = fit()
    frontPlan = named(labels, x[27:])
    s = fit_south()
    southPlan = named(southNames, s[9:])
    a = fit_room()
    hall = named(roomKeys, a[9:])
    views = {}
    for j, (num, src) in enumerate([(185, 'C1'), (479, 'C5'), (480, 'C6')]):
        views[num] = picture(src, frames[j], x[9 * j : 9 * j + 9], front(x[27:])[j])
    views[481] = picture('W1', frames[3], s[:9], south(s[9:]))
    views[482] = picture('C2', (2844, 1896), a[:9], display(a[9:]), hall)
    d = SimpleNamespace(**frontPlan)
    modern = fit_may(d)
    views[499] = picture('C10', (1024, 768), modern[:9], may(d, modern[9:]))
    return dict(
        portal=frontPlan, south=southPlan, room=hall, modern=named(modernNames, modern[9:]), views=views
    )


if __name__ == "__main__":
    Path(__file__).with_name('ningyuan_pose.json').write_text(
        json.dumps(solve(), sort_keys=True, ensure_ascii=False, indent=2) + "\n", encoding='utf8'
    )
