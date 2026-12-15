"""Entrance court of the 7–8 connector. U3/01, U3/03, S1.

The archival launch scenery is temporary. The paving module, planting beds
and bench depth below are inferred from the unobstructed edges of the two
photos. The two broadleaf silhouettes are fitted to U3/01 and checked
against the green flanks in S1. Species and individual positions are inferred.
"""
import random

from kit import Axis, Body, HI, Point
from youyuan_lobby import record

FRONT = record['front']
REVEAL = FRONT + record['facade']['pier']
INNER = record['facade']['half']
SOIL = .127
LEVEL = .147


def tree_poses():
    """Only this forecourt. The point scale and yaw refer to existing meshes."""
    from planted import YU_AX
    a = YU_AX[263922893]
    # The canopy on the left is taller and further forward than the rounded
    # one on the right. The two low crowns stay behind the angled cheeks.
    for k, variant, x, y, yaw, sx, sy, sz in (
            ('camphor', 0, -8.216, -13.752, 3.332, .887, .504, .870),
            ('camphor', 0, 9.477, -10.641, 3.621, .376, .458, .625),
            ('shrub', 1, -8.382, -8.872, .470, .240, .230, .441),
            ('shrub', 1, 9.062, -8.084, 1.310, .230, .203, .361)):
        yield k, variant, (a(x, y, SOIL), a.t+yaw, (sx, sy, sz))


def _beds(a):
    # Keep both beds off the public walk, the drive and the right-hand seat.
    return (a.poly((-10.39,-14.94), (-7.16,-14.94), (-6.83,-14.36), (-6.61,-10.48),
                   (-6.61,-5.26), (-10.39,-5.26)),
            a.poly((6.72,-11.45), (8.28,-12.76), (11.19,-12.76), (11.19,-4.56),
                   (7.04,-4.56), (6.72,-9.16)))


def _plant(b, a):
    from gardens import HEDGES
    for bed in _beds(a):
        inner = bed.buffer(-.095, join_style=2)
        b.solid(inner, .015, SOIL-.015, 'yucsoil', 'darklawn', False)
        b.solid(bed-inner, .014, .139, 'yucbase', 'yucash', False)
    # Insert the short burgundy shrub behind the right seat directly. The
    # campus hedge sampler keeps its random sequence and all its old lengths.
    for x, y, t, w, d, h in ((7.384,-11.117,-.363,1.036,.798,.957),
                             (8.28,-11.517,-.435,1.074,.81,.814)):
        HEDGES['wine'].append((a(x, y, SOIL), a.t+t, (w, d, h)))


def _section(b, a, profile, ends, material):
    """Closed extrusion with optional tapered end faces. Profile runs in YZ."""
    pts = [a(ends(y)[i], y, z) for i in (0, 1) for y, z in profile]
    n = len(profile)
    faces = [tuple(reversed(range(n))), tuple(range(n, 2*n))]
    for i in range(n):
        j = (i+1) % n
        faces.append((i, j, j+n, i+n))
    b.batch(pts, faces, material)


def _splay(y, outer):
    return INNER + (REVEAL-y)*(outer-INNER)/(REVEAL-FRONT)


def _paving(a, outer):
    # Stop before the roadside pavement. Follow the angled feet of the
    # two walls directly into the tapered sill, leaving no slot between.
    y, end = FRONT-.017, REVEAL-.176
    p, q = _splay(y, outer), _splay(end, outer)
    return a.poly((-5.89,-20.17), (5.89,-20.17), (5.89,-14.59), (6.87,-13.14),
                  (6.87,-11.808), (p,y), (q,end), (-q,end), (-p,y), (-6.57,-12.07),
                  (-6.57,-13.26), (-5.89,-14.59))


def _stones(b, a, outer):
    court = _paving(a, outer)
    b.solid(court, -.012, LEVEL+.012, 'yucbase', 'base', False)
    # 33 mm rise in 78 mm. The back is level with the .180 interior finish.
    start = REVEAL-.176
    _section(b, a, ((start,-.019), (REVEAL,-.019), (REVEAL,.180),
                    (REVEAL-.098,.180), (start,LEVEL)),
             lambda y: (-_splay(y, outer), _splay(y, outer)), 'yucwall')
    if not HI:
        return
    # Left and right of the runner in U3/01 the measured cross pitch is
    # about 0.10 m. U3/03 shows the short straight, aligned return courses.
    safe = court.buffer(-.081, join_style=2)
    rng = random.Random(71208)
    for i in range(-68, 69):
        x = i*.10
        b.plane(a.r(x, -15.20, .0043, 10.4) & court, LEVEL+.005, 'yucdeck')
        for j in range(99):
            if rng.random() > .111:
                continue
            y = -20.12+j*.10
            if safe.contains(Point(a(x+.05, y))):
                b.plane(a.r(x+.05, y, .094, .094), LEVEL+.0017,
                        rng.choice(('ash','yucash','yuflat','yucash')))
    for j in range(1, 100):
        y = -20.17+j*.10
        b.plane(a.r(0., y, 14., .0046) & court, LEVEL+.0034, 'yucdeck')


def _seat(a):
    return Axis(a(5.376,-11.072), a.t-1.031)


def _bench(b, a):
    # The left foot of the visible seat is just in front of the reveal.
    # Align the long member to the splayed wall, clear of its leading edge.
    seat = _seat(a)
    for i in range(5):
        y = .0375 + .076*i
        _section(b, seat, ((y-.034,.454), (y+.034,.454), (y+.034,.537),
                           (y+.030,.541), (y-.030,.541), (y-.034,.537)),
                 lambda _: (0., 2.02), 'yucdeck')
    for x in (.068, 1.952):
        b.block(seat(x,.189), .119, .361, LEVEL, .255, 'yuccoal', seat.t)
        b.block(seat(x,.189), .123, .364, .402, .052, 'yucsteel', seat.t)
    b.block(seat(1.01,.18), 1.761, .048, .402, .052, 'yuccoal', seat.t)


def forecourt(a, outer, group):
    b = Body('友园青年社区中心 · 入口与前场', group)
    # The original front extends .303 m beyond the first tile row. Support
    # that cantilever and both returns without moving a calibrated vertex.
    for side in (-1, 1):
        x, q = side*outer, side*INNER
        toe = a.poly((x,FRONT), (q,REVEAL), (q,REVEAL+.049), (x,REVEAL+.049))
        b.solid(toe, .006, .17, 'yucbase', 'yucbase', False)
    _stones(b, a, outer)
    _plant(b, a)
    if HI:
        _bench(b, a)
    b.save()
