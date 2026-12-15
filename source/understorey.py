"""G1/05, 31–32, 79–80. Local profiles, planting and the willow walk.

Existing inventory and station order are retained. The close-range bark,
branching and ground-cover details are interpretations, not tree surveys.
"""
import random
from math import atan, cos, pi, sin, tan
from terrain import Axis, Body, GREEN, LineString, Point, angle, lerp, palette, riverside, water
from scatter import cloud
from arbor import leaf, pipe, vec


palette('ashbark=bcb8a9')
_WALK = LineString(riverside)


def _cross_section(s):
    p = _WALK.interpolate(s).coords[0]
    heading = angle(p, _WALK.interpolate(s+.05).coords[0])
    return Axis(p, heading)


def edge_pose(pose):
    """Fit the two existing willow crowns to the left verge, G1/79 and 80.

    Local X is along the deck. The old willow centres were far back on
    the lawn while their low hanging shoots reached across the walking line.
    The asymmetric plan keeps the trees behind the kerb and the draped
    foliage above the outside strip only. Leave both seat bays open.
    """
    (x, y, z), turn, (sx, sy, sz) = pose
    if not (-355 < x < -281 and -46 < y < 32):
        return
    p = Point(x, y)
    if not 3.8 < _WALK.distance(p) < 6.5:
        return
    s = _WALK.project(p)
    a = _cross_section(s)
    if (y-a.c[1])*a.u-(x-a.c[0])*a.v < 3.8:
        return
    # Both ends meet other roads. The northernmost point was previously
    # on the paved approach. Let these shorter crowns clear the junctions.
    end = s < 5. or s > 101.
    if end:
        s = 6.68 if s < 5. else 98.02
        a = _cross_section(s)
    seat_bay = min(abs(s-18.05), abs(s-61.51)) < 3.
    width = .36 if seat_bay else .324 + .055*(1.+sin(s*.513+turn))
    length = .638 if end else .68 + .168*sx + .049*cos(s*.43)
    # Aim the short sector of each crown towards the boardwalk.
    yaw = a.t + pi - atan(tan(.216)*width/length)
    setback = 1.156+4.43*width
    position = (x, y, z) if seat_bay else a(0, setback, z)
    return position, yaw, (length, width, sz)


def ribbed_stem(b, pts, radii, phase, lengths, full):
    """One unbroken tapered collar. Only used by the 18 trees at the arch.

    Pale, patchy bases are visible in G1/32. Height and colour are estimates,
    not evidence of a particular species, treatment or measured bole.
    """
    count = 35 if full else 14
    # z in local metres, shaft radius, additional flare on the seven ridges.
    foot = [(pts[0][2], .247, .067), (.012, .215, .092), (.062, .202, .084),
            (.142, .196, .057), (.262, .190, .032), (.39, .186, .019),
            (.50, .184, .012), (.56, .183, .009), (.61, .182, .006), (.78, .179, .004)]
    rings = foot + [(p[2], r, 0.) for p, r in zip(pts[2:], radii[2:])]
    vertices, faces, colors = [], [], []
    for i, (z, r, extension) in enumerate(rings):
        if i < len(foot):
            j = int(z >= pts[1][2])
            x, y, _ = lerp(pts[j], pts[j+1], (z-pts[j][2])/(pts[j+1][2]-pts[j][2]))
        else:
            x, y, _ = pts[i-len(foot)+2]
        for column in range(count):
            t = 2*pi*column/count
            channel = (round(7*column/count) % 7)
            crest = max(0., cos(7*t+.23*sin(t*3)))**2
            offset = .021*sin(3*t) + .019*cos(7*t) + .01*sin(11*t+.4)
            u = t+phase+.052*sin(z*3.+t*2.)
            flare = extension*crest*(.70+.38*lengths[channel])
            radius = r*(1.+.036*sin(13*t+z*.7)+.021*cos(9*t-.2*z))+flare
            h = z + (offset if 6 <= i <= 8 else .008*sin(4*t) if i in (2, 3) else 0.)
            vertices.append((x+radius*cos(u), y+radius*sin(u), h))
            if not i:
                continue
            k = (i-1)*count + column
            l = (i-1)*count + (column+1)%count
            faces.append((k, l, l+count, k+count))
            stripe = sin(7*t-1.3)+.69*cos(12*t+z)
            tone = 'trunk'
            if i in (4, 5, 6) or i == 7 and stripe > -.86 or i == 8 and stripe > .78:
                tone = 'ashbark' if stripe > -.97 else 'paleebark'
            elif i == 3 and stripe > .16:
                tone = 'paleebark'
            elif i > 1 and stripe < -1.03:
                tone = 'darkbark'
            colors.append(tone)
    faces.append(tuple(range(len(vertices)-count, len(vertices))))
    colors.append('trunk')
    start = len(b.f)
    b.batch(vertices, faces, 'trunk')
    b.m[start:] = colors
    b.smooth.extend(range(start+8*count, len(b.f)-1))


def _willow(full):
    """Two low boughs issuing from the existing trunk, below the large crown."""
    b = Body('蝴蝶桥 · 柳丝' + ('与窄叶' if full else '轮廓'), GREEN)
    rng = random.Random(11071)
    # edge_pose aligns the local +Y edge with the deck. Both willow masters
    # enclose this fork at 2.04 m in their own (unscaled) coordinates.
    for sign in (-1., 1.):
        origin = (.191, -.041, 2.04)
        fork = (sign*.39, 1.055, 2.69)
        tip = (sign*1.63, 2.87, 3.31+sign*.23)
        pipe(b, [origin, fork, tip], [.049, .033, .012], 'darkbark', 6 if full else 4)
        for i in range(7):
            foot = lerp(fork, tip, (i+.26)/7)
            end = vec(foot, rng.uniform(.82, 2.22), rng.uniform(.27, .81), rng.uniform(-.06, .19))
            reach = min(end[2]-.823, rng.uniform(.71, 2.313))
            sway = rng.uniform(.027, .153)
            count = 7 if full else 3
            strand = [foot]
            for j in range(count+1):
                q = j/count
                strand.append((end[0]+sign*(.148*q+sway*sin(5*q)), end[1]+.245*sin(4.3*q),
                               end[2]-reach*q+.12*sin(q*pi)))
            if full:
                pipe(b, strand, [.014, .011]+[.009-.005*j/count for j in range(1, count+1)],
                     'crown_willow0', 3, False)
            else:
                for u, v in zip(strand, strand[1:]):
                    b.face((vec(u, pi, .062), vec(u, 0., .062), vec(v, 0., .031), vec(v, pi, .031)),
                           'crown_willow1')
            # Keep the upper silhouette independent of the number of small leaves.
            if full:
                buds = random.Random(557*int(sign)+i*377)
                for j in range(1, count+1):
                    for k in range(4):
                        p = lerp(strand[j], strand[j+1], (k+buds.random())*.25)
                        t = 2.399*(4*j+k)+sign*.17
                        leaf(b, p, t, buds.uniform(.108, .221), buds.uniform(.014, .026),
                             buds.uniform(-1.51, -.64), buds.uniform(-1.1, .97),
                             'crown_willow'+str(buds.choice((1, 2, 2, 3, 3, 4))))
    return b.save((0., 0., 0.), True)


def _spill(full):
    """Short cascades across the stone lip, with open gaps at the waterline."""
    b = Body('蝴蝶桥 · 岸沿低草' + ('近景' if full else '轮廓'), GREEN)
    rng = random.Random(11112)
    for i in range(11 if full else 5):
        x = rng.uniform(-.46, .46)
        p = (x, rng.uniform(.014, .101), -.022)
        q = (x+.024, .008, rng.uniform(.045, .124))
        # A brief rise over the lip and then a drape on the outer face.
        end = (x+rng.uniform(-.13, .09), -.062, -rng.uniform(.063, .312))
        if full:
            pipe(b, [p, q, end], [.011, .009, .004], 'crown_shrub1', 3, False)
        else:
            b.face(((x-.05, p[1], p[2]), (x+.044, p[1], p[2]), q), 'crown_shrub2')
            b.face((vec(q, 0., .06), vec(q, pi, .054), end), 'crown_shrub2')
        for j in range(8 if full else 2):
            base = lerp(q, end, rng.random()) if j%3 else q
            leaf(b, base, rng.uniform(-pi, 0.), rng.uniform(.068, .148), rng.uniform(.015, .033),
                 rng.uniform(-1.19, -.01) if j%3 else rng.uniform(.411, .986),
                 rng.uniform(-.56, .63), 'crown_shrub'+str(rng.choice((1, 2, 2, 3, 4))))
    return b.save((0., 0., 0.), True)


def _edge_tufts():
    # The existing reeds and trailing plants already fill the two broad
    # stretches at stations 29–45 and 73–81. Leave those assets unchanged.
    for s in (21.1, 22.3, 48.3, 51.84, 52.87, 56.38, 57.47, 59.6,
              62.42, 63.92, 64.73, 68.2, 85.3, 86.42, 87.4, 93.96):
        a = _cross_section(s)
        lo, hi = 1.90, 3.4
        for i in range(14):
            distance = .5*(lo+hi)
            if water.contains(Point(a(0., -distance))):
                hi = distance
            else:
                lo = distance
        yield a(0., -lo, .156), a.t, (1.15+.229*sin(s*.79), .87, .89+.214*cos(s*.617))


def _shade(full):
    """Tight foliage, a few thin blades and dry leaf litter by the brick piers."""
    b = Body('嘉园广场 · 砖柱下地被' + ('细叶' if full else '轮廓'), GREEN)
    rng = random.Random(11052)
    # The paving top is .342, with fine joints to .348. Sink the planting
    # surface through these joints instead of floating a second paving slab.
    b.block((0., 0.), 1.974, .586, -.003, .023, 'mulch')
    for i in range(44 if full else 16):
        x, y = rng.uniform(-.923, .923), rng.uniform(-.244, .244)
        base = (x, y, .013)
        top = (x+rng.uniform(-.035, .056), y+rng.uniform(-.044, .044),
               rng.uniform(.092, .212)+.024*cos(5.4*x))
        pipe(b, [base, top], [.009, .004], 'crown_shrub1', 3, False)
        for j in range(6 if full else 3):
            p = lerp(base, top, (j+.65)/(6 if full else 3))
            leaf(b, p, i*1.72+j*2.4, rng.uniform(.113, .188), rng.uniform(.038, .061),
                 rng.uniform(.06, .67), rng.uniform(-.41, .6),
                 'crown_shrub'+str(rng.choice((0, 1, 1, 2, 2, 3, 4))))
    if full:
        for i in range(15):
            x = rng.uniform(-.932, .932)
            y = (-1 if i%2 else 1)*rng.uniform(.17, .26)
            for k in range(6):
                t = 2.39*k+.37*i
                p = (x, y, .018)
                mid = vec(p, t, .044, rng.uniform(.084, .192))
                tip = vec(mid, t, rng.uniform(.069, .143), rng.uniform(-.047, .079))
                b.batch((vec(p, t+pi/2, .014), vec(p, t-pi/2, .014),
                         vec(mid, t-pi/2, .009), vec(mid, t+pi/2, .009), tip),
                        [(0, 1, 2, 3), (3, 2, 4)], 'crown_camphor'+str(rng.choice((1, 2, 3))))
        for i in range(14):
            p = (rng.uniform(-.881, .881), rng.uniform(-.229, .229), .022)
            leaf(b, p, rng.random()*2*pi, .092, .032, .009, .034,
                 rng.choice(('paleebark', 'trunk', 'crown_willow1')))
    return b.save((0., 0., 0.), True)


def _beds():
    from promenade import WEST
    # Two openings on the street side and one on the outer return,
    # deliberately leaving the opposite (bench) row and corner free.
    for x, y, rotation, scale in ((4.665, -1.67, 0., 1.), (7.775, -1.67, pi, .914),
                                 (10.99, 4.545, pi/2, 1.028)):
        yield WEST(x, y, .342), WEST.t+rotation, (scale, 1., 1.+.07*cos(y+x))


def verge_details(edge):
    """Reuse the real-time vegetation switch and existing near/far tiers."""
    for name, group, points, make in (
            ('蝴蝶桥 · 木栈道低枝', '岸边植物', edge, _willow),
            ('蝴蝶桥 · 石缘垂草', '岸边植物', list(_edge_tufts()), _spill),
            ('嘉园广场 · 砖柱花架下地被', '廊下地被', list(_beds()), _shade)):
        cloud(name, GREEN+'/'+group, points, make(False), make(True), '林下与岸侧')
