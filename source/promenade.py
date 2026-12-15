"""嘉园广场与中央大道地面细部。G1/03–05、G1/32，S1 与 S11。
保留底图水域、道路和既有种植的位置。池内曲线、截面和铺装分格按照片估计。
"""
from terrain import *


# The three enclosed grass shapes are registered to the existing south pool.
# X, Y in local metres, Z is the height of the stone lip, not a survey level.
SOUTH = Axis((-113.65, -181.76), radians(-33.6))
NORTH = Axis((-91.13, -147.57), radians(-34))
LAWN_EDGE = (
    # Broad eastern lobe. The raised edge dies into the narrow outer channel.
    ((1.22, -5.07, .318), (1.59, -4.97, .245), (2.63, -4.33, .115), (4.12, -2.86, .082),
     (4.94, -1.30, .081), (5.06, .38, .081), (4.70, 2., .081),
     (3.79, 3.52, .083), (2.64, 4.43, .084), (1.88, 4.48, .087),
     (1.38, 3.72, .093), (1.41, 2.55, .105), (1.90, 1.17, .133),
     (2.68, -.41, .178), (2.98, -1.88, .206), (2.65, -3.15, .235),
     (1.90, -4.27, .255), (1.22, -4.68, .287), (1.11, -4.88, .306)),
    # Smaller crescent just inside the inlet.
    ((1.29, 5.15, .144), (1.03, 5.24, .126), (.72, 5.25, .092), (-.18, 5.03, .087),
     (-.85, 4.28, .089), (-1.02, 3.13, .093), (-.72, 2.03, .109),
     (.05, 1.10, .157), (.39, .96, .158), (.51, 1.13, .161), (.26, 1.62, .169),
     (-.21, 2.62, .17), (-.19, 3.59, .173), (.39, 4.46, .165), (1.17, 4.81, .156), (1.34, 4.98, .151)),
    # Curled west bank. Its high crest is on the side facing the inlet.
    ((-5.06, .98, .263), (-5.23, .73, .185), (-5.11, -.68, .135), (-4.70, -2.25, .089),
     (-3.75, -3.60, .083), (-2.61, -4.38, .085), (-1.78, -4.34, .089),
     (-1.18, -3.72, .095), (-1.10, -2.87, .106), (-1.45, -2.13, .132),
     (-2.45, -1.59, .169), (-3.68, -1.02, .222), (-4.53, -.23, .248),
     (-4.79, .69, .263), (-4.89, .91, .274)),
)


def _spline(knots, steps):
    """Periodic Catmull–Rom through hand-matched edge and crest points."""
    result = []
    n = len(knots)
    for i in range(n):
        for k in range(steps):
            t = k / steps
            h = ((-t + 2*t*t - t**3) / 2, 1 - 2.5*t*t + 1.5*t**3,
                 (t + 4*t*t - 3*t**3) / 2, (-t*t + t**3) / 2)
            result.append(tuple(sum(w * knots[(i+j-1) % n][d] for j, w in enumerate(h))
                                for d in range(3)))
    return result


def _course(b, stations, profile, joint_every=0):
    """Counterclockwise swept profile. Tuple = outward offset, elevation, next face."""
    rows = []
    for i, p in enumerate(stations):
        t = angle(stations[i-1], stations[(i+1) % len(stations)]) - pi/2
        rows.append([(*shift(p, offset, t), z) for offset, z, _ in profile(p[2])])
    materials = [name for _, _, name in profile(stations[0][2])][:-1]
    # Share vertices across adjacent segments for compact web geometry.
    n = len(materials)+1
    start = len(b.v)
    b.v.extend(v for row in rows for v in row)
    for i, row in enumerate(rows):
        x, y = start+i*n, start+((i+1) % len(rows))*n
        for j, name in enumerate(materials):
            b.f.append((x+j, y+j, y+j+1, x+j+1))
            b.m.append(name)
        if joint_every and i % joint_every == 0:
            # Thin flush mortar across the chamfered top face.
            p, q = row[3], row[4]
            t = angle(p, q)
            b.face([(*shift(u, d, t+pi/2), u[2]+.0018)
                    for u, d in ((p,-.005), (q,-.005), (q,.005), (p,.005))], 'basalt')


def _turf(b, i, rng):
    stations = [SOUTH(*p) for p in _spline(LAWN_EDGE[i], 5 if HI else 3)]
    inside = Polygon([p[:2] for p in stations])
    assert inside.is_valid and inside.exterior.is_ccw and lowerpool.contains(inside)
    _course(b, stations, lambda z: (
        (.088, -.235, 'waterline'), (.088, -.118, 'shorecap'),
        (.088, z-.014, 'stone'), (.075, z, 'stone'),
        (-.075, z, 'stone'), (-.088, z-.014, 'bank'), (-.088, -.235, None)
    ), 3 if HI else 0)
    grass = inside.buffer(-.076, join_style=2)
    b.solid(grass, -.23, .306, 'bank', 'lawn', False)
    if HI:
        for j, p in enumerate(stations):
            t = angle(stations[j-1], stations[(j+1) % len(stations)])+pi/2
            for k in range(3):
                c = shift(p, rng.uniform(.116, .31), t+rng.uniform(-.37, .37))
                if not grass.contains(Point(c)):
                    continue
                for blade in range(3):
                    u = rng.uniform(0., pi)
                    q = shift(c, rng.uniform(.012, .058), u+pi/2)
                    b.face([(*shift(c, -.016, u), .075), (*shift(c, .016, u), .075),
                            (*q, rng.uniform(.098, .171))],
                           rng.choice(('leaf2', 'leaf3', 'leaf5', 'meadow')))
    return inside


def _banks(b):
    # In G1/04 lawn runs up to the coping along the south pool and stream.
    # Retain a stone apron on the north viewing side of the gates (S1).
    apron = NORTH.r(0, 5.51, 15., 10.52)
    outer = pond.buffer(.29, quad_segs=5)
    shoulder = pond.buffer(1.081, quad_segs=5)
    slope = Body('slope', '')
    slope.plane((shoulder-outer)-apron, 0., 'lawn')
    slope.plane((pond.buffer(1.69, quad_segs=5)-shoulder)-apron, 0., 'lawn')
    # Stitch the two slopes so the turf has no raised ledge at the outer edge.
    index = {}
    for face in slope.f:
        ids = []
        for k in face:
            x, y, _ = slope.v[k]
            if (x, y) not in index:
                d = pond.distance(Point(x, y))
                z = .083 - (.088 if d < 1.081 else .151)*(d-1.081)
                index[(x, y)] = len(b.v)
                b.v.append((x, y, z))
            ids.append(index[(x, y)])
        b.smooth.append(len(b.f))
        b.f.append(tuple(ids))
        b.m.append('lawn')
    if not HI:
        return
    b.plane((outer-pond)-upperpool.buffer(.21), .165, 'stone')
    edge = orient(pond).exterior
    count = round(edge.length / .72)
    for i in range(count):
        s = i*edge.length/count
        p = edge.interpolate(s).coords[0]
        if dist(p, NORTH.c) < 6.22:
            continue
        t = angle(edge.interpolate((s-.05) % edge.length).coords[0],
                  edge.interpolate((s+.05) % edge.length).coords[0])
        q = shift(p, .285, t-pi/2)
        b.face([(*shift(c, d, t), .1666) for c, d in
                ((p,-.005), (q,-.005), (q,.005), (p,.005))], 'basalt')
        b.face([(*shift(shift(p, .0035, t+pi/2), d, t), z) for z, d in
                ((-.154, .005), (-.154, -.005), (.166, -.005), (.166, .005))], 'shoregrey')


def _gates(b, a):
    c = a.c
    # Keep the original anchors and clear width. A continuous reveal and a
    # capped return on both faces make the three openings readable up close.
    for j in range(3):
        y = 1.31*(j-1)
        w, h = 10.6-.53*j, 5.26-.27*j
        for s in (-1, 1):
            p = a(s*w*.5, y)
            b.block(p, .465, .51, -.38, h+.262, 'chalk', a.t)
            b.block(p, .724, .72, -.27, .613, 'stone', a.t)
            b.block(p, .676, .684, .343, .023, 'cement', a.t)
            if HI:
                b.block(p, .527, .563, .366, .031, 'zinc', a.t)
                b.block(a(s*(w*.5-.246), y), .027, .35, .382, h-.566, 'cement', a.t)
        b.block(a(0, y), w+.471, .51, h-.118, .441, 'chalk', a.t)
        b.block(a(0, y), w-.473, .35, h-.186, .068, 'zinc', a.t)
        if HI:
            b.block(a(0, y), w+.488, .526, h+.323, .022, 'silver', a.t)
            for s in (-1, 1):
                # Horizontal head meets each jamb at a 3 mm shadow joint.
                b.block(a(s*w*.5, y), .468, .513, h-.124, .006, 'plinth', a.t)
    for s in (-1, 1):
        b.block(a(6.46*s, -1.62), 1.38, 3.32, .032, .82, 'concrete', a.t)
        b.block(a(6.46*s, -1.62), 1.4, 3.37, .852, .15, 'limestone', a.t)
        if HI:
            b.block(a(6.46*s, -1.62), 1.395, 3.358, .825, .027, 'ash', a.t)
            for j in range(-1, 2):
                b.plane(a.r(6.46*s, -1.62+j*.8425, 1.39, .01), 1.004, 'plinth')

    # G1/03: an inlaid circle, slabbed rim and an uninterrupted exit to the rill.
    centerline = [(*shift(c, 2.895, t), -.058) for t in
                  [i*2*pi/96 for i in range(96)]]
    _course(b, centerline, lambda z: (
        (.172, -.25, 'shoregrey'), (.172, z-.023, 'stone'),
        (.17, z-.009, 'limestone'), (.161, z, 'moonstone'),
        (-.161, z, 'limestone'), (-.172, z-.012, 'shoregrey'), (-.172, -.25, None)
    ), 4 if HI else 0)
    channel = ribbon(ways[266188473][0][-3:], 1.4).buffer(.041)
    wall = ring(c, 6.039, .532, 128)-channel
    b.solid(wall, -.36, .628, 'concrete', 'stone')
    b.solid(ring(c, 6.045, .568, 128)-channel, .268, .037, 'plinth', 'stone', False)
    if HI:
        b.solid(ring(c, 5.537, .058, 128)-channel, -.14, .126, 'shoregrey', 'bank', False)
    # Split paving stones by their actual angular intervals. The old boxes
    # intersected the posts. Leave the outlet clear rather than bridging it.
    feet = union([a.r(s*(10.6-.53*j)*.5, 1.31*(j-1), .74, .74)
                  for j in range(3) for s in (-1, 1)])
    for i in range(58):
        t = a.t+(i+.5)*pi/29
        s = pi/58-.006
        slab = Polygon(arc(c, 6.116, t-s, t+s, 2)+arc(c, 5.311, t+s, t-s, 2))
        slab = slab-channel-feet
        if slab.area < .05:
            continue
        b.solid(slab, .291, .111, 'plinth', ('stone', 'stone', 'cement', 'paving2')[i % 4],
                False)


def _pools(b, a):
    rng = random.Random(605041)
    islands = union([_turf(b, i, rng) for i in range(len(LAWN_EDGE))])
    # Separate surfaces, so there is no submerged second flat sheet exported
    # for the inlet or below the three grass mounds.
    elevated = circ(a.c, 5.75, 112)
    b.plane(pond - islands - elevated, -.176, 'pool')
    b.plane(elevated, -.09, 'pool')
    for p, q in edges(elevated):
        if dist(p, ways[266188473][0][-1]) < 1.12:
            b.face([(*p, -.176), (*q, -.176), (*q, -.09), (*p, -.09)], 'pool')
    _banks(b)
    _gates(b, a)


def _plaza_parts(a, floorplan):
    """Non-overlapping visible zones. All strip intersections have one owner."""
    circle = circ(a.c, 12.47, 120)
    strips = [a.r(s*(13.4+4.1*j), -20, .317, 90) for s in (-1, 1) for j in range(3)]
    strips.extend(a.r(0, -43+j*4.14, 50, .282) for j in range(13))
    strips.extend(a.r(j*4.15, -14.01, .254, 76.) for j in range(-3, 4))
    lines = union(a.r(s*5.7+k, -31.45, .22, 26.5) for s in (-1, 1) for k in (-4.15, 4.15))
    outside = floorplan-circle
    white = outside & lines
    grid = (outside - white) & union(strips)
    return outside - white - grid, grid, white, circle


def _brick_circle(b, a, circle):
    # G1/02 shows stretcher-bond grey paving, not black rings or radial spokes.
    # A recessed bed also gives distant LODs a continuous surface.
    if not HI:
        b.plane(circle, .149, 'gateband')
        return
    b.plane(circle, .141, 'brickgrey')
    outside = circle-circ(a.c, 5.918, 96)
    pitch, depth = .412, .212
    dx, dy = pitch-.0075, depth-.0065
    for j in range(-59, 60):
        for i in range(-31, 32):
            x, y = (i+.5*(j % 2))*pitch, j*depth
            r = hypot(x, y)
            if r > 12.71 or r < 5.684:
                continue
            if 6.16 < r < 12.22:
                b.face([a(x+u*dx, y+v*dy, .149) for u, v in
                        ((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5))], 'gateband')
            else:
                b.plane(a.r(x, y, dx, dy) & outside, .149, 'gateband')


def _tree_caps(b, a):
    # Both mature trees already occupy these wells in trees.json.
    rng = random.Random(2129)
    for c in ((-159.62, -206.7), (-120.06, -229.77)):
        stations = [(*shift(c, 2.25, pi*j/48.), .376) for j in range(96)]
        _course(b, stations, lambda z: (
            (.119, .263, 'plinth'), (.119, .315, 'ash'),
            (.119, z-.014, 'limestone'), (.105, z, 'stone'),
            (-.104, z, 'limestone'), (-.12, z-.014, 'ash'), (-.12, .297, None)
        ), 4)
        for j in range(61):
            t = rng.uniform(0., 2*pi)
            p = shift(c, rng.uniform(.55, 2.011), t)
            u = t+rng.uniform(-1.1, 1.1)
            tip = shift(p, rng.uniform(.088, .164), u)
            q = lerp(p, tip, .56)
            leaf = [(*p, .324), (*shift(q, .024, u-pi/2), .326),
                    (*tip, .337), (*shift(q, .024, u+pi/2), .326)]
            b.face(leaf, rng.choice(('brown', 'mud', 'wood', 'dirt', 'green')))


def entry_paving(b, a, floorplan):
    """Replace just the decorative floor bands in memorial.university_bridge."""
    field, grid, white, circle = _plaza_parts(a, floorplan)
    # Only distinct materials share a plane edge. No coincident crossings and
    # no 0.1 mm stratification below the web exporter's 1/4096 m resolution.
    # The viewer keeps roads visible in isolation. Retain the bridge body
    # for its structural parts, so the paving does not vanish at the gate.
    surface = Body('大学桥 · 校名石前铺地', ROAD)
    surface.plane(field, .149, 'gateplaza')
    surface.plane(grid.simplify(.00001), .149, 'gatelight')
    surface.plane(white, .149, 'chalk')
    _brick_circle(surface, a, circle)
    surface.save()
    if HI:
        _tree_caps(b, a)
        # Follow the existing flower-bed risers. These joints land on the
        # horizontal treads where they meet the 66 existing vertical seams.
        for j in range(2):
            z = .338 + j*.191
            for k in range(66):
                t = a.t+k*2*pi/66
                r1 = 5.98-.54*j
                r0 = 5.458 if j == 0 else 5.015
                b.plane(strip(shift(a.c, r0, t), shift(a.c, r1, t), .011), z, 'brickgrey')


def _south_path():
    """Short bollards and the solitary foreground stone visible in G1/04."""
    from gardens import boulder
    b = Body('嘉园广场 · 曲水南径', STREET)
    # The stone is offset from view 20 and the existing S-shaped footpath.
    boulder(b, Axis(SOUTH(-3.02, -15.07), SOUTH.t-.18), 1.933, .954, .763,
            -.062, 'rockgrey', 20,
            [(0., .928), (.22, 1.01), (.505, .884), (.696, .69), (.763, .253)],
            seed=61, rough=.124)
    for x, y in ((-10.87, -14.11), (.13, -17.21), (7.93, -14.85)):
        p = SOUTH(x, y)
        b.block(p, .192, .192, -.026, .068, 'stone', SOUTH.t)
        b.block(p, .117, .122, .042, .464, 'iron', SOUTH.t)
        b.block(p, .108, .113, .506, .061, 'frosted', SOUTH.t)
        b.block(p, .129, .133, .567, .032, 'graphite', SOUTH.t)
    # Fit the border and the joints to the actual clipped surfaces, not a
    # straight chord between the ends of the footways.
    swath = SOUTH.r(0, -22.1, 31.39, 22.78)
    path = (pathway - drive) & swath
    b.plane((pathway-pathway.buffer(-.117, quad_segs=2)) & path, .103, 'stone')
    for i, g, w, name in walks:
        if i not in (266188468, 266188469):
            continue
        for j in range(1, round(g.length/.797)):
            a = station(g, .797*j)
            b.plane(a.r(0, 0, .013, w-.27) & path, .105, 'gravel')
    b.save()


WEST = Axis((-178.7, -157.7), radians(-39))


def _trumpet(b, p, t, scale):
    """A small flared corolla, hanging outward and down from its stem."""
    rows = []
    for j, (length, radius) in enumerate(((0., .009), (.058, .017), (.084, .041))):
        for k in range(10):
            u = pi*k/5
            rr = scale*radius*(.76 if j == 2 and k % 2 else 1.)
            d = scale*(length + (.008 if j == 2 and k % 2 == 0 else 0.))
            pt = shift(shift(p, .8*d+.6*rr*sin(u), t), rr*cos(u), t+pi/2)
            rows.append((*pt, p[2]-.6*d+.8*rr*sin(u)))
    b.batch(rows, [(k+d, (k+1) % 10+d, (k+1) % 10+d+10, k+d+10)
                   for d in (0,10) for k in range(10)], 'bloom_orange')
    b.face(rows[10:20], 'orangeflower')


def _vine(b, a, rng):
    from arbor import leaf, pipe
    for x, drop, count in ((2.42, .633, 3), (3.13, .79, 3), (4.61, 1.31, 5), (5.38, .86, 3),
                           (6.68, .83, 3), (7.52, .72, 2), (8.34, .99, 4), (9.55, .65, 2)):
        for k in range(count):
            u = x+rng.uniform(-.41, .41)
            d = drop*rng.uniform(.63, 1.116)
            phase = rng.uniform(0., 2*pi)
            pts = [a(u+.168*sin(phase+4*t), -1.66-.718*min(1., t*3)+.137*cos(phase+t*6.),
                     4.204+.106*sin(5*t)-d*t) for t in (0.,.18,.37,.57,.78,1.)]
            pipe(b, pts, [.026, .023, .019, .015, .011, .008], 'shadowwood', 5)
            for j, (p, q) in enumerate(zip(pts, pts[1:])):
                for m in range(5):
                    pos = lerp(p, q, (m+rng.random())/5)
                    t = a.t+rng.uniform(-pi, pi)
                    leaf(b, pos, t, rng.uniform(.128,.269), rng.uniform(.039,.087),
                         rng.uniform(-.651, .66), rng.uniform(-.46,.63),
                         rng.choice(('crown_holly1', 'crown_holly2', 'crown_holly3')))
                if j >= 2 and rng.random() < .54:
                    for m in (-1, 1):
                        _trumpet(b, q, a.t-pi/2+m*rng.uniform(.21,.837), rng.uniform(.92,1.41))


def _flower_walk():
    """Details only on the west pergola, with no changes to the original seed."""
    a = WEST
    b = Body('嘉园广场 · 砖柱花架与垂花', STREET)
    for u, count in ((a, 6), (Axis(a(9.32, 6.1), a.t+pi/2), 4)):
        for s in (-1, 1):
            for i in range(0 if u == a else 1, count+1):
                p = u((i-count/2)*3.11, s*1.67)
                # Course heights and arrises match gardens.pergola.
                b.block(p, .548, .548, .551, .044, 'ash', u.t)
                b.block(p, .543, .543, 3.605, .045, 'limestone', u.t)
                for side in range(4):
                    face = Axis(p, u.t+side*pi/2)
                    for j in range(14):
                        z = .666 + j*.207
                        for x in ((-.124, .124) if (i+j+side) % 2 else (0.,)):
                            b.face([face(x+du, -.247, z+dz) for du, dz in
                                    ((-.006,0.),(.006,0.),(.006,.19),(-.006,.19))], 'gravel')
        # A few joints on the stone seat tops and the adjacent apron.
        for i in range(count):
            x = (i-(count-1)*.5)*3.11
            for s in (-1, 1):
                b.plane(u.r(x+.43*s, 1.66, .009, .48), .807, 'gravel')
    base = a.r(0, 0, 23.25, 4.7) | a.r(9.35, 5.32, 4.64, 14.97)
    b.plane(base-base.buffer(-.135, join_style=2), .345, 'stone')
    for j in range(-14, 15):
        b.plane(a.r(j*.78, 5.43, .014, 16.4)&base, .347, 'gravel')
    for j in range(-3, 17):
        b.plane(a.r(0., j*.78, 23.34, .013)&base, .348, 'gravel')
    _vine(b, a, random.Random(10732))
    b.save()


def _pine_wells():
    """Exactly the 18 redwood positions after arbor.forest fits the upper crowns."""
    for x, y, z, kind, h, w, yaw, layer in json.loads(
            (ROOT/'source/trees.json').read_text(encoding='utf8')):
        if kind != 'dawn' or dist((x, y), STAR.c) >= 31:
            continue
        dx, dy = x-STAR.c[0], y-STAR.c[1]
        u = dx*STAR.u + dy*STAR.v
        v = dy*STAR.u - dx*STAR.v
        if 4 < abs(v) < 10:
            heights = (22.7, 19.1, 21.61) if u < 0 else (11.36, 13.45, 20.67)
            if heights[round(v/6.86)+1] > 14:
                v *= .881
        yield STAR(u, v)


def _avenue_axis():
    start = station(spine, 8.)
    return Axis(start.c, start.t-pi/2)


def _avenue():
    """G1/32. Paving at the red and green canopies and the painted kerb."""
    from sky_ring import tree_lamps
    a = _avenue_axis()
    b = Body('中央大道 · 仰望星空树池与路缘', ROAD)
    lamps = [p[:2] for p, _ in tree_lamps()]
    shade = union(circ(c, .196, 16) for c in lamps)
    wells = list(_pine_wells())
    frames = union(rect(p, 1.546, 1.514, a.t) for p in wells)
    # Exclude the kerb, light rims and tree beds from the joint pattern.
    pockets = shade | frames
    for s in (-1, 1):
        # The road and arch differ in bearing. Follow the kerb longitudinally
        # and end the two projecting platforms just inside the arcade posts.
        sidewalk = a.r(s*10.003, 28.64, 3.712, 57.28)
        for sign in (-1, 1):
            sidewalk = sidewalk | STAR.r(s*12.829, sign*22.376, 3.106, 11.128)
        apron = sidewalk-pockets
        b.solid(apron, .012, .101, 'plinth', 'ash', False)
        b.solid((sidewalk & shade)-frames, .009, .101, 'plinth', 'bank', False)
        # Regular longitudinal and cross joints, neutral against the pavement.
        for i in range(1, 6):
            stripe = a.r(s*(8.147+i*.619), 28.64, .011, 57.28)
            b.plane(stripe & apron, .116, 'gravel')
        for i in range(1, 64):
            stripe = a.r(s*11.49, i*.895, 6.74, .011)
            b.plane(stripe & apron, .117, 'gravel')
        for j in range(72):
            # Leave both approaches flush with the existing footway.
            along = (j+.5)*.7956
            if along < 1.51 or along > 55.7:
                continue
            # G1 shows the intense paint on the eastern, bus-side section.
            painted = s > 0 and 23. < along < 55.7
            mat = ('gold' if j % 11 else 'yellow') if painted else 'sand' if s < 0 else 'stone'
            b.block(a(s*8., along), .286, .784, .074, .086, mat, a.t)
            b.plane(a.r(s*7.883, along, .013, .759), .162,
                    'honey' if painted else 'stone')
    rng = random.Random(2032)
    for p in wells:
        ax = Axis(p, a.t)
        pl = ax.r(0, 0, 1.546, 1.514)
        opening = ax.r(0, 0, 1.354, 1.322)
        b.solid((pl-opening)-shade, .022, .121, 'plinth', 'stone', False)
        b.plane(opening, .101, 'mulch')
        for j in range(54):
            x, y = rng.uniform(-.614, .614), rng.uniform(-.60, .60)
            if hypot(x, y) < .26:
                continue
            c = ax(x, y)
            t = rng.uniform(0., 2*pi)
            sz = rng.uniform(.014, .052)
            stone = [(*shift(c, sz*radius, t+k*pi/2), .103+dz)
                     for k, (radius, dz) in enumerate(((1., 0.), (.63, .006), (.88, 0.), (.547, .004)))]
            b.face(stone, rng.choice(('sand','gravel','ash','mud','brown','rockgrey')))
        for i in (-1, 1):
            for j in (-1, 1):
                b.plane(ax.r(.723*i, .661*j, .094, .012)-shade, .145, 'gravel')
    b.save()


def promenade(b, a):
    """Called from gardens.jiayuan in place of the former pond and gates."""
    _pools(b, a)
    if HI:
        _south_path()
        _flower_walk()
        _avenue()


def views(camera):
    """Supplement existing views. Camera coordinates are in the project frame."""
    camera('517 正门 · 大学桥步行入口', entry(-2.721, -17.884, 1.766),
           entry(0., 0., 2.12), 0, 27.)
    camera('518 嘉园广场 · 南池曲岸', SOUTH(3.4952, 12.2068, 1.8638),
           SOUTH(-.8777, -3.184, 2.5117), 0, 28.757)
    camera('519 嘉园广场 · 水中三重门', NORTH(-.41, 6.72, 1.73),
           NORTH(.098, 0., 2.51), 0, 15.53)
    camera('520 嘉园广场 · 砖柱花架', WEST(1.477, -6.781, 1.724),
           WEST(5.624, -.683, 2.635), 0, 25.421)
    camera('521 中央大道 · 林荫步道', STAR(-8.9, 7.127, 1.727),
           STAR(-11.12, 23.62, 2.44), 0, 28.)
    camera('522 仰望星空 · 檐下回望', STAR(9.142, -5.41, 1.727),
           STAR(-6.4, 10.1, 9.44), 0, 20.58)
