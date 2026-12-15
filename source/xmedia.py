"""Proposed X Media Theatre at Weixin Hall (A5, A6, A7).

The school's material shows a photography room in use and a theatre proposal.
The drawn dimensions govern the room. Its placement under the tall eastern
roof, orientation, openings, structure and furnishings are interpretations.
Local u runs from the backdrop to the seats. v is positive to the left of an
observer on stage. Heights are measured above the finished floor.
"""
from math import atan2, cos, hypot, pi, sin

from atria import Room
from kit import Axis, Body, PALETTE, bpy, linear, mat, palette
from planted import wx


LENGTH, WIDTH, HEADROOM = 23.5, 16.5, 7.5
WALL, FLOOR = .156, .198
# Only the east volume in the current model fits the 23.5 x 16.5 m plan and
# the additional ca. 4 m above the main duct. No north arrow appears on A5.
# Shift 0.60 m west of the modelled roof centre so even the enclosing wall
# clears the eastern forecourt's floor opening. Plan extents remain unchanged.
CENTRE = (24.0055, -11.772)
STAGE_AT_SOUTH = True
TURN = 1 if STAGE_AT_SOUTH else -1
HALL = Axis(wx(CENTRE[0], CENTRE[1] - TURN * LENGTH / 2), wx.t + TURN * pi / 2)
NAME = '惟新馆 · 新媒体实验剧场'
SOURCE = '据 A5、A7 的 X 媒体实验室筹建期平面、立面与效果图推绘。东翼位置与朝向均为推断，室内为设计示意，现状未核实。'

palette("""
xmfloor=867f77 xmwall=969696 xmplinth=5b5a5d xmhigh=707274
xmpier=828385 xmblack=171921 xmchair=135c9b xmseat=1971bd xmback=195699
xmside=16447a xmsteel=343841 xmpad=2a303c xmtrim=888f97 xmriser=535962
xmtread=616871 xmpiano=191b20 xmbrass=ae8954 xmebony=121319 xmbone=eadfca
xmscore=f9f2dd xmwood=c69155 xmwoodedge=9f673c xmconsole=414b57 xmwallfelt=303440
xmscrim=151d31 xmnavy=193462 xmsea=246e95 xmpurple=575497 xmaqua=5daabc
xmrust=b05065 xmpink=cd7c80 xmcoral=f5a184 xmpeach=ffcd96 xmgreen=49a394
xmstripe=cc995d xmwool=454854 xmhandle=d5d4ca xmduct=696e70 xmfoam=22252e
""")
# These names are shared with the library and rehearsal room. The materials
# also select clear panes and independent planar mirrors in the viewer.
PALETTE.setdefault('libinnerglass', 'b1c4c5')
PALETTE.setdefault('drmirror', 'c7cbd0')


def surface_finishes():
    """Local finishes on the stage and instruments. No image textures."""
    if not bpy:
        return
    for name, roughness, metal in (
        ('xmpiano', .226, .31), ('xmebony', .195, .224),
        ('xmbrass', .254, .73), ('xmbone', .311, .08),
        ('xmsteel', .437, .516), ('xmtrim', .351, .53),
        ('xmwood', .417, .025), ('xmfloor', .453, .071),
        ('xmchair', .851, .0), ('xmseat', .783, .0),
    ):
        material = mat(name)
        if material.get('XMedia'):
            continue
        material['XMedia'] = True
        tree = material.node_tree
        bs = tree.nodes.get('Principled BSDF')
        bs.inputs['Roughness'].default_value = roughness
        bs.inputs['Metallic'].default_value = metal
        if name not in ('xmwood', 'xmfloor', 'xmchair', 'xmseat'):
            continue
        # Keep the finish subtle. The floor in the practice photo is a
        # continuous surface, without a grid of joints or plank lines.
        point = tree.nodes.new('ShaderNodeNewGeometry')
        point.location = (-810, 80)
        noise = tree.nodes.new('ShaderNodeTexNoise')
        noise.location = (-585, 80)
        noise.inputs['Scale'].default_value = (
            1.86 if name == 'xmfloor' else 18. if name == 'xmwood' else 156.
        )
        noise.inputs['Detail'].default_value = 3.7
        tree.links.new(point.outputs['Position'], noise.inputs['Vector'])
        ramp = tree.nodes.new('ShaderNodeValToRGB')
        ramp.location = (-310, 138)
        colour = linear(PALETTE[name])
        for index, stop in enumerate(ramp.color_ramp.elements):
            stop.position = .212 + .576*index
            stop.color = tuple(v*(.846+.308*index) for v in colour[:3]) + (1.,)
        tree.links.new(noise.outputs['Fac'], ramp.inputs[0])
        tree.links.new(ramp.outputs[0], bs.inputs['Base Color'])
        bump = tree.nodes.new('ShaderNodeBump')
        bump.location = (-212, -146)
        bump.inputs['Strength'].default_value = .171
        bump.inputs['Distance'].default_value = .006 if name == 'xmfloor' else .0014
        tree.links.new(noise.outputs['Fac'], bump.inputs['Height'])
        tree.links.new(bump.outputs[0], bs.inputs['Normal'])


def auditorium_opening():
    return HALL.r(LENGTH / 2, 0., LENGTH + WALL * 2, WIDTH + WALL * 2)


def pos(u, v, h):
    return HALL(u, v, FLOOR + h)


class Theatre(Room):
    def __init__(self, group):
        self.tag = NAME
        self.group = group
        self.a = HALL

    def begin(self, title):
        self.b = Body(f'{self.tag} · {title}', self.group, {'依据': SOURCE})

    def box(self, u, v, du, dv, h, dh, colour, angle=0.):
        self.b.block(self.a(u, v), du, dv, FLOOR + h, dh, colour, self.a.t + angle)

    def railbar(self, p, q, radius, colour='xmsteel', sides=7, tip=None):
        self.b.rod(pos(*p), pos(*q), radius, colour, sides, tip)

    def panel(self, corners, colour):
        self.b.face([pos(*p) for p in corners], colour)

    def envelope(self):
        self.begin('摄影棚与通高空间')
        B = self.box
        # The existing concrete slab finishes at .195 m. The slab overhead
        # and solid placeholder above grade are cut in media_house.shellwx.
        B(LENGTH / 2, 0., LENGTH, WIDTH, -.003, .003, 'xmfloor')
        for u in (-WALL/2, LENGTH + WALL/2):
            B(u, 0., WALL, WIDTH + 2*WALL, -.001, 11.49, 'xmwall')
        for sign in (-1, 1):
            B(LENGTH/2, sign*(WIDTH+WALL)/2, LENGTH, WALL, -.001, 11.49, 'xmwall')
            B(LENGTH/2, sign*8.213, LENGTH, .07, .002, .134, 'xmplinth')
            # Recessed bays between the structural piers. Side-wall mirrors
            # sit on this plane and have a continuous timber ballet barre.
            for u in (1.16, 8.78, 16.36, 22.97):
                B(u, sign*8.048, .702, .398, .001, 10.57, 'xmpier')
                B(u, sign*7.846, .714, .026, .003, .182, 'xmplinth')
            for h in (3.48, 6.733):
                B(LENGTH/2, sign*8.132, LENGTH, .183, h, .089, 'xmhigh')
                B(LENGTH/2, sign*8.023, LENGTH, .045, h, .037, 'xmplinth')
            for u in (3.12, 15.08):
                self.door(u, sign)
            for u in (2.14, 9.55, 15.65, 17.29, 22.41):
                self.railbar((u, sign*8.154, 2.43), (u, sign*8.154, 7.43),
                             .029, 'xmduct')
        B(LENGTH/2, 0., LENGTH, WIDTH, 11.433, .064, 'xmhigh')
        # The upper volume of the hall is enclosed and actually modelled.
        # Its catwalk level is set by the section, not treated as a new storey.
        service = self.a.r(LENGTH/2, 0., LENGTH, WIDTH)
        for sign in (-1,1):
            service = service - self.a.r(20.891, sign*6.216, 1.368, 3.78)
        self.b.solid(service, FLOOR+HEADROOM, .144, 'xmhigh')
        for u in (1.13, 4.92, 8.78, 12.54, 16.36, 19.67, 22.97):
            B(u, 0., .185, 16.47, 7.651, .428, 'xmsteel')
            B(u, 0., .351, 16.48, 8.079, .07, 'xmtrim')
        for v in (-4.1, 4.1):
            B(11.74, v, 22.62, 1.34, 8.158, .087, 'xmduct')
            for side in (-1, 1):
                y = v + side*.64
                for h in (8.59, 9.21):
                    self.railbar((.44,y,h), (23.04,y,h), .024, 'xmtrim')
                for i in range(15):
                    u = .44 + i*1.614
                    self.railbar((u,y,8.23), (u,y,9.21), .022, 'xmtrim')
        self.b.save()

    def door(self, u, sign):
        # Narrow pale leaves appear between the mirrored bays in the renders.
        # The number, side and position of actual openings are unknown.
        B = self.box
        B(u, sign*8.154, 1.164, .151, .003, 2.425, 'xmtrim')
        B(u, sign*8.074, 1.052, .023, .022, 2.323, 'xmblack')
        B(u, sign*8.049, 1.032, .035, .032, 2.302, 'wxplaster')
        B(u, sign*8.018, .995, .033, .062, .199, 'xmtrim')
        B(u-.36, sign*8.019, .067, .043, .906, .199, 'xmhandle')
        B(u-.295, sign*7.985, .169, .048, 1.015, .027, 'xmsteel')
        B(u, sign*8.004, .268, .062, 2.509, .091, 'xmgreen')
        B(u, sign*7.967, .186, .015, 2.542, .021, 'wxglow')

    def mirrors(self):
        # Store each side as its own object. The interactive exporter fits one
        # plane per mesh, so combining two opposing walls breaks reflections.
        for sign in (-1, 1):
            bays = [(3.78, 8.39), (9.183, 14.41)]
            self.begin('西侧练功镜' if sign == 1 else '东侧练功镜')
            for left, right in bays:
                n = 4
                step = (right-left)/n
                for index in range(n):
                    self.box(left+(index+.5)*step, sign*8.096,
                             step-.009, .019, .267, 2.171, 'drmirror')
            self.b.save()
            self.begin('西侧扶把' if sign == 1 else '东侧扶把')
            for left, right in bays:
                for u in (left, right):
                    self.box(u, sign*8.073, .033, .09, .247, 2.207, 'xmtrim')
                for h in (.251, 2.437):
                    self.box((left+right)/2, sign*8.079, right-left+.032,
                             .09, h, .022, 'xmtrim')
                self.railbar((left+.07,sign*7.809,1.005),
                             (right-.07,sign*7.809,1.005), .032, 'xmwood', 12)
                for i in range(4):
                    u = left+.29 + (right-left-.58)*i/3
                    self.railbar((u,sign*7.823,.026), (u,sign*7.823,.986), .021, 'xmtrim')
                    self.box(u, sign*7.823, .108, .11, .008, .022, 'xmsteel')
                    self.railbar((u,sign*7.823,.941), (u,sign*8.092,.941), .013, 'xmtrim')
            self.b.save()


    def projection(self):
        """Freestanding angled wings and a central 5 m scenic wall.

        The colours are an original graphic study in light, not an image
        extracted from university material. Every stripe follows the folds.
        """
        self.begin('折屏与投影示意')
        B = self.box
        # Half widths and distances from the rear wall, working outwards.
        joints = [(0., .334), (5.4, .334), (5.512, .624), (6.422, .769),
                  (6.54, 1.23), (7.463, 1.472)]
        panels = [
            (-7.463, -6.54, 9), (-6.422, -5.512, 9),
            (-5.4, 5.4, 88), (5.512, 6.422, 9), (6.54, 7.463, 9)
        ]

        def facepoint(v, z, off=0.):
            d = abs(v)
            for (a, x), (b, y) in zip(joints, joints[1:]):
                if d <= b + 1e-6:
                    return (x+(y-x)*(d-a)/(b-a)+off, v, z)
            raise ValueError(v)

        def wave(v):
            mid = 2.38 + .369*sin(.803*v-.912) + .72*sin(.362*v+.185)
            spread = .56 + .28*cos(.82*v+1.272)
            return [
                .125, .477+.23*cos(.5*v-1.2),
                mid-1.19*spread, mid-.57*spread, mid-.28*spread,
                mid-.203*spread, mid+.005*spread, mid+.144*spread,
                mid+.21*spread, mid+.65*spread, mid+1.073*spread,
                4.394+.255*sin(.51*v+1.71), 4.928
            ]

        colours = ('xmscrim','xmnavy','xmsea','wxvideo','wxmoon',
                   'xmaqua','wxglow','xmpeach','xmcoral','xmrust','xmpurple','xmnavy')
        for va, vb, count in panels:
            ua = facepoint(va, 0.)[0]
            ub = facepoint(vb, 0.)[0]
            tilt = -atan2(ub-ua, vb-va)
            B((ua+ub)/2-.083, (va+vb)/2, .145, hypot(vb-va,ub-ua)+.026,
              .017, 4.983, 'xmblack', tilt)
            for i in range(count):
                a = va+(vb-va)*i/count
                b = va+(vb-va)*(i+1)/count
                one, two = wave(a), wave(b)
                for k, colour in enumerate(colours):
                    self.panel((facepoint(a, one[k]), facepoint(b, two[k]),
                                facepoint(b, two[k+1]), facepoint(a, one[k+1])), colour)
                for j in (-1, 1):
                    z0 = one[6] + j*(.724+.213*cos(1.38*a+j))
                    z1 = two[6] + j*(.724+.213*cos(1.38*b+j))
                    self.panel((facepoint(a,z0,.007), facepoint(b,z1,.007),
                                facepoint(b,z1+.019,.007), facepoint(a,z0+.019,.007)),
                               'wxmoon' if j == -1 else 'xmpeach')
            for v in (va, vb):
                self.railbar(facepoint(v,.035), facepoint(v,5.008), .023, 'xmblack', 6)
            for h in (.086, 4.97):
                self.railbar(facepoint(va,h), facepoint(vb,h), .03, 'xmsteel', 6)
        for s in (-1, 1):
            B(1.46,s*7.601,.42,.229,.024,5.72,'xmfoam')
            for i in range(13):
                self.railbar((.148, s*(5.599+i*.189), .079),
                             (.148, s*(5.599+i*.189), 5.822), .14, 'xmwool', 8)
        self.b.save()

    def lighting_bar(self, u):
        B = self.box
        for x in (u-.132, u+.132):
            for h in (6.79, 7.058):
                self.railbar((x,-7.38,h), (x,7.38,h), .025, 'xmtrim')
        for side in (-1, 1):
            for i in range(28):
                y = -7.35 + i*.525
                h = (6.79,7.058) if i % 2 else (7.058,6.79)
                self.railbar((u+side*.132,y,h[0]),
                             (u+side*.132,y+.525,h[1]), .014, 'xmtrim', 5)
        for y in (-7.331, -4.82, 0., 4.82, 7.331):
            self.railbar((u,y,7.038), (u,y,7.5), .016, 'xmsteel')
            B(u,y,.347,.099,7.037,.052,'xmsteel')
        # Power feeder, with a slight droop between clamps.
        for j in range(6):
            y = -7.26+j*2.42
            for i in range(5):
                def cord(t):
                    return (u+.176, y+2.42*t, 6.907-.087*sin(pi*t))
                self.railbar(cord(i/5),cord((i+1)/5),.014,'xmblack',5)

    def fixture(self, u, v, target, tint):
        """Pivoted yoke, zoom barrel, lens and short power lead."""
        B = self.box
        B(u,v,.24,.254,6.636,.143,'xmsteel')
        self.railbar((u,v,6.702),(u,v,6.504),.106,'xmblack',10)
        pivot = 6.31
        for side in (-1,1):
            B(u,v+side*.183,.075,.038,pivot-.059,.289,'xmblack')
            self.railbar((u,v+side*.16,pivot),
                         (u,v+side*.221,pivot),.046,'xmtrim',8)
        a = atan2(target-u, pivot)
        def end(d):
            return (u+d*sin(a), v, pivot-d*cos(a))
        for p, q, r, r2, c in [
            (-.159,.082,.123,.161,'xmblack'),(.082,.233,.161,.139,'xmsteel'),
            (.233,.275,.166,.164,'xmblack'),(.275,.283,.124,.125,tint)
        ]:
            self.railbar(end(p),end(q),r,c,12,r2)
        self.railbar((u-.05,v+.196,6.51),(u-.235,v+.192,6.563),.013,'xmfoam',5)
        self.railbar((u-.235,v+.192,6.563),(u-.139,v+.192,6.813),.013,'xmfoam',5)

    def overhead(self):
        self.begin('吊杆与舞台灯架')
        B = self.box
        for u in (2.338, 6.568, 10.798, 15.028, 18.74):
            self.lighting_bar(u)
        for j, u in enumerate((2.338,6.568,10.798,15.028)):
            for i, v in enumerate((-5.94,-3.642,-1.161,1.161,3.642,5.94)):
                self.fixture(u, v, (4.7,3.86,5.72,9.74)[j],
                             'wxmoon' if (i+j)%4 == 0 else 'wxglow')
        for s in (-1,1):
            for y in (2.277, 6.527):
                B(10.3, s*y, 19.36, .132, 7.107, .209, 'xmduct')
                B(10.3, s*y, 19.42, .081, 7.091, .045, 'xmtrim')
            for u in (1.53, 5.168, 8.73, 12.43, 16.114, 19.753, 22.63):
                B(u, s*5.88, .071, 4.343,7.376,.114,'xmsteel')
            # Return air grille and round houselights over the side aisles.
            for u in (3.805, 8.343, 12.711, 17.087):
                B(u,s*4.23,1.14,.563,7.37,.13,'xmfoam')
                for i in range(8):
                    B(u,s*4.23-.222+.063*i,1.16,.026,7.357,.035,'xmtrim')
                for v in (1.434, 5.522):
                    self.railbar((u,s*v,7.39),(u,s*v,7.226),.172,'xmsteel',12)
                    self.railbar((u,s*v,7.226),(u,s*v,7.197),.152,'wxglow',16)
            for u in (1.491, 9.042, 17.606):
                # Directional wall arrays with individual grille panels.
                for i in range(3):
                    v = s*(7.69-.049*i)
                    h = 6.376-i*.332
                    B(u,v,.753,.437,h,.311,'xmfoam')
                    B(u,v-s*.227,.689,.027,h+.023,.264,'xmblack')
                    for j in (-1,1):
                        self.railbar((u+j*.191,v-s*.222,h+.151),
                                     (u+j*.191,v-s*.251,h+.151),.102,'xmsteel',10)
                B(u,s*7.976,.209,.493,6.16,.136,'xmsteel')
        self.b.save()

    def wash(self, origin, target, length, width, power, colour):
        u, v, h = origin
        x, y, z = target
        turn = atan2(u-x, y-v)
        tilt = atan2(hypot(x-u, y-v), h-z)
        self.lamp(u, v, FLOOR+h, length, width, power, colour, turn, tilt)

    def illuminate(self):
        # Use the established room-light helper for Cycles and the viewer.
        for u in (4.167, 8.887, 13.549, 17.616):
            self.lamp(u, 0., FLOOR+6.284, 3.547, 11.08, 374, (1.,.955,.899))
        for v in (-4.2,4.2):
            self.wash((6.32,v,5.907),(.75,v*.734,2.556),3.12,2.1,544,
                      (.68,.817,1.) if v < 0 else (1.,.753,.571))
            self.wash((13.54,v,6.341),(20.846,v*.81,2.731),3.8,3.21,316,(.866,.926,1.))
            self.lamp(19.526,v,FLOOR+6.483,1.114,3.317,129)
        self.lamp(21.647,0.,FLOOR+6.515, 2.32, 4.212, 217, (1.,.813,.647))
        self.lamp(21.747,0.,FLOOR+3.541, 2.0, 5.147, 56, (.727,.853,1.))


    def cushion(self, u, v, h, profile, material, half_width):
        # Thin edge rolls and a shallow bow across the backrest catch the
        # light even in a distant full-room view. The seams are geometric.
        count = len(profile)
        rings = []
        mu = sum(x for x, z in profile)/count
        mh = sum(z for x, z in profile)/count
        for side, scale in ((-1.,.856), (-.901,1.), (.901,1.), (1.,.856)):
            inset = .016 if abs(side) == 1. else 0.
            rings.append([
                (u+mu+(x-mu)*scale-inset, v+side*half_width, h+mh+(z-mh)*scale)
                for x, z in profile
            ])
        self.panel(rings[0], material)
        self.panel(rings[-1][::-1], material)
        for row, next_row in zip(rings, rings[1:]):
            for i in range(count):
                j = (i+1) % count
                self.panel((row[i],next_row[i],next_row[j],row[j]), material)

    def seats(self):
        self.begin('阶梯看台与座椅')
        B = self.box
        # The plan shows five ranks. Width and pitch of individual seats are
        # inferred. The two banks leave a clear aisle along the centre line.
        for i in range(5):
            start = 18.+.842*i
            h = .38*(i+1)
            for k in range(2):
                dx = start + k*.421
                level = h - (1-k)*.19
                B(dx+.2105,0.,.421,.94,.002,level-.036,'xmriser')
                B(dx+.1995,0.,.443,.94,level-.034,.034,'xmtread')
                B(dx-.022,0.,.025,.921,level-.011,.013,'xmtrim')
            for s in (-1,1):
                B(start+.421,s*3.3205,.842,5.701,0.,h-.038,'xmriser')
                B(start+.406,s*3.3205,.872,5.701,h-.038,.038,'xmtread')
                B(start-.026,s*3.3205,.015,5.701,h-.047,.046,'xmtrim')
                for j in range(10):
                    u = start+.473
                    v = s*(.814+.552*j)
                    B(u+.073,v,.28,.265,h,.046,'xmsteel')
                    B(u+.071,v,.132,.166,h+.044,.303,'xmblack')
                    B(u+.016,v,.416,.496,h+.325,.066,'xmback')
                    self.cushion(u,v,h,(
                        (-.249,.416), (-.221,.389), (.163,.389), (.17,.453),
                        (-.175,.476), (-.232,.461)
                    ), 'xmseat', .244)
                    self.cushion(u,v,h,(
                        (.119,.405), (.222,.419), (.275,.837), (.259,.887),
                        (.184,.893), (.158,.866), (.122,.637)
                    ), 'xmchair', .247)
                    B(u+.241,v,.016,.385,h+.496,.101,'xmside')
                    if j in (0,9):
                        B(u+.133,v,.019,.06,h+.735,.028,'xmbone')
                for k in range(11):
                    v = s*(.538+.552*k)
                    B(start+.542,v,.074,.041,h+.313,.277,'xmsteel')
                    B(start+.471,v,.279,.056,h+.579,.053,'xmpad')
        self.b.save()

    def stairs(self):
        self.begin('两侧楼梯与平台')
        B = self.box
        # 1.90 m to the top row, then a returning flight of 2.10 m up to
        # the control-room floor. Both dimensions are legible in section.
        B(22.849,0.,1.278,16.181,.002,1.851,'xmriser')
        B(22.849,0.,1.278,16.181,1.853,.047,'xmtread')
        for sign in (-1,1):
            y = sign*6.937
            for i in range(10):
                u = 18.+i*.421+.2105
                h = (i+1)*.19
                B(u,y,.421,1.531,.002,h-.036,'xmriser')
                B(u-.011,y,.443,1.531,h-.034,.034,'xmtread')
                B(u-.222,y,.025,1.516,h-.011,.013,'xmtrim')
                B(u-.213,y+sign*.507,.028,.179,h-.097,.035,'wxglow')
            for side in (6.192, 7.702):
                v = sign*side
                self.railbar((17.739,v,1.013), (22.327,v,3.083), .036, 'xmtrim', 9)
                for z in (.451,.708):
                    self.railbar((17.876,v,z),(22.21,v,z+1.956),.017,'xmsteel',6)
                for i in range(6):
                    u = 18.018 + i*.839
                    top = 1.013+(u-17.739)*.4513
                    self.railbar((u,v, min(1.9,.19+i*.38)), (u,v,top), .023)
            for i in range(12):
                v = sign*(6.432-(i+.5)*.286)
                h = 1.9+.175*(i+1)
                B(22.862,v,1.188,.286,h-.201,.166,'xmsteel')
                B(22.862,v+sign*.011,1.207,.308,h-.035,.035,'xmtread')
                B(22.862,v+sign*.147,1.2,.022,h-.029,.032,'xmtrim')
            for u in (22.262,23.44):
                self.railbar((u,sign*6.467,1.867),(u,sign*3.01,3.947),.086,'xmsteel')
                self.railbar((u,sign*6.467,3.004),(u,sign*3.01,5.084),.034,'xmtrim',9)
                for h in (2.386,2.671):
                    self.railbar((u,sign*6.467,h),(u,sign*3.01,h+2.08),.019)
                for i in range(7):
                    v = sign*(6.432-i*.572)
                    self.railbar((u,v,1.91+i*.35),(u,v,3.024+i*.35),.019)
            # End landing guard where the two flights meet.
            for u in (22.242,22.828,23.43):
                self.railbar((u,sign*7.698,1.9),(u,sign*7.698,3.085),.025)
            for h in (2.452,2.741,3.085):
                self.railbar((22.242,sign*7.698,h),(23.43,sign*7.698,h),.025)
            # A further flight appears behind the booth in the project
            # elevation. Its side and construction are reconstructed here.
            for i in range(18):
                step = (7.644 - 4.) / 18
                v = sign*(3.+(i+.5)*.249)
                h = 4.+(i+1)*step
                B(20.891,v,1.174,.262,h-.063,.063,'xmsteel')
                B(20.891,v-sign*.122,1.18,.029,h-.025,.03,'xmtrim')
            for u in (20.297,21.485):
                self.railbar((u,sign*2.97,4.039),(u,sign*7.566,7.744),.077)
                for h in (.559,1.029):
                    self.railbar((u,sign*2.97,4.111+h),
                                 (u,sign*7.53,7.822+h),.024,'xmtrim')
                for k in range(7):
                    v = sign*(3.+.747*k)
                    h = 4.103 + k*(7.644-4.)/6
                    self.railbar((u,v,h-.098),(u,v,h+1.073),.021)
            B(20.891,sign*7.795,1.37,.629,7.554,.09,'xmduct')
        self.b.save()

    def benches(self):
        self.begin('活动长凳与过道')
        B = self.box
        for u in (13.906, 15.194, 16.475):
            for v in (-4.143,-1.72,1.72,4.143):
                B(u,v,.398,1.982,.394,.047,'xmwood')
                B(u,v,.383,1.949,.341,.053,'xmwoodedge')
                B(u,v,.039,1.733,.246,.036,'xmsteel')
                for side in (-1,1):
                    y = v+side*.844
                    B(u,y,.359,.052,.32,.036,'xmsteel')
                    for dx in (-.153,.153):
                        B(u+dx,y,.046,.052,.016,.324,'xmsteel')
                        B(u+dx,y,.049,.055,.003,.013,'xmblack')
        self.b.save()

    def control_room(self):
        self.begin('悬挑控制室与长窗')
        B = self.box
        # The short end is dimensioned 6 m on plan. The long dimension is
        # estimated from the scaled drawing at about 4.2 m.
        B(21.36,0.,4.24,6.,3.848,.152,'xmhigh')
        B(21.36,0.,4.24,6.,6.763,.087,'xmhigh')
        B(21.36,0.,4.24,6.,4.,.013,'xmriser')
        for s in (-1,1):
            B(19.774,s*2.92,1.068,.16,4.005,2.762,'xmwall')
            B(21.89,s*2.92,.804,.16,4.005,2.762,'xmwall')
            B(20.897,s*2.92,1.186,.16,6.201,.566,'xmwall')
            B(22.881,s*2.926,1.17,.144,6.19,.586,'xmwall')
            B(22.309,s*2.898,.068,.192,4.01,2.208,'xmsteel')
            B(22.88,s*2.904,1.169,.192,6.15,.072,'xmsteel')
            B(21.344,s*2.961,4.306,.194,3.674,.198,'xmsteel')
            B(21.84,s*2.965,.118,.19,6.845,.656,'xmsteel')
        B(23.417,0.,.118,5.99,4.012,2.757,'xmpier')
        for i in range(8):
            B(21.356,-2.677+i*.766,4.214,.068,3.71,.151,'xmsteel')
        for h in (3.85,6.812):
            B(19.228,0.,.132,6.094,h,.091,'xmtrim')
        B(19.297,0.,.151,6.,3.934,.931,'xmplinth')
        B(19.297,0.,.151,6.,6.156,.659,'xmplinth')
        for side in (-1,1):
            B(19.297,side*2.839,.151,.323,4.857,1.306,'xmplinth')
        for h in (4.839,6.13):
            B(19.276,0.,.209,5.421,h,.055,'xmhandle')
        B(19.338,0.,.013,5.369,4.893,1.24,'libinnerglass')
        for i in range(7):
            B(19.273,-2.683+i*.8944,.149,.028,4.873,1.28,'xmsteel')
        for v in (-2.685, 0., 2.685):
            B(19.416,v,.091,.082,6.833,.672,'xmsteel')
        for v in (-1.25, 1.25):
            B(21.244,v,1.219,.268,6.696,.064,'wxglow')
        self.b.save()

    def monitor(self, v, index):
        """Four small schematic readouts, facing the control-room operator."""
        B = self.box
        B(19.929,v,.284,.357,4.812,.025,'xmsteel')
        B(19.913,v,.05,.047,4.831,.304,'xmsteel')
        B(19.942,v,.042,.733,4.953,.443,'xmblack')
        B(19.967,v,.009,.704,4.977,.395,'xmscrim')
        B(19.969,v+.305,.007,.013,4.962,.006,'xmgreen')

        def patch(y, z, width, height, colour, layer=0):
            # One outward quad per display element. Separate foreground
            # and background slightly for quantised geometry in the viewer.
            x = 19.976 + .004*layer
            y += v
            self.panel(((x,y,z), (x,y+width,z), (x,y+width,z+height),
                        (x,y,z+height)), colour)

        patch(-.348,5.334,.696,.031,'xmnavy')
        for i in range(4):
            patch(-.328+i*.081,5.347,.057,.006,'wxmoon',1)
        if index == 0:
            # Stereo waveforms.
            for track in range(2):
                z = 5.073 + .168*track
                patch(-.337,z-.003,.674,.006,'xmsteel')
                for j in range(39):
                    dy = abs(sin(j*2.279+track)*cos(.28*j+track*.13))
                    h = .009 + .126*dy
                    patch(-.321+.0164*j,z-h/2,.012,h,
                          'wxmoon' if track else 'xmgreen',1)
            patch(.112,4.997,.005,.328,'xmpeach',2)
        elif index == 1:
            # Track meters and the peak hold.
            for j in range(10):
                y = -.321+.065*j
                h = .069+.212*abs(cos(1.31*j+.49))
                patch(y,5.026,.042,.28,'xmnavy')
                patch(y,5.026,.042,h,'xmgreen',1)
                patch(y,5.036+h,.042,.008,'xmcoral' if h>.237 else 'xmpeach',1)
                patch(y,4.997,.042,.015,'xmtrim')
        elif index == 2:
            # Multi-track edit with a vertical cursor.
            for row, colour in enumerate(('xmgreen','wxmoon','xmpurple','xmpink','xmsea')):
                z = 5.013+.062*row
                patch(-.326,z,.067,.048,'xmtrim')
                patch(-.248,z,.561,.048,'xmsteel')
                offset = .04*(1+sin(row*1.57))
                for i in range(3):
                    y = -.233 + .149*i + offset
                    patch(y,z+.003,.126,.041,colour,1)
                    patch(y+.009,z+.029,.083,.006,'xmbone',2)
            patch(.083,5.001,.005,.312,'wxglow',3)
        else:
            # Simple two-channel spectrum with frequency divisions.
            for j in range(5):
                patch(-.325,5.028+j*.068,.645,.003,'xmnavy')
            for j in range(30):
                h = .046 + .182*(1.-j/38) + .043*sin(j*.88) + .021*cos(j*2.03)
                y = -.318+j*.0215
                patch(y,5.028,.016,h,'wxmoon' if j < 15 else 'xmsea',1)
                patch(y,5.051+h,.016,.01,'xmpeach',1)
        self.railbar((19.911,v,5.021), (19.814,v,4.861), .007, 'xmblack', 5)
        self.railbar((19.814,v,4.861), (19.802,v+.156,4.731), .007, 'xmblack', 5)

    def console(self):
        self.begin('调音台与工作席')
        B = self.box
        B(20.273,0.,1.14,5.094,4.751,.056,'xmwood')
        B(20.813,0.,.057,5.104,4.712,.091,'xmwoodedge')
        for v in (-2.43,0.,2.43):
            B(20.24,v,1.036,.084,4.013,.742,'xmconsole')
        for j in (-1,1):
            v = j*1.247
            # Console panels and channel faders facing the operator.
            B(20.413,v,.664,1.941,4.808,.055,'xmconsole')
            for i in range(18):
                y = v-.827+i*.096
                B(20.556,y,.265,.012,4.863,.008,'xmblack')
                B(20.556+.081*sin(1.84*i+j),y,.035,.058,4.871,.017,'xmbone')
                for k in range(2):
                    B(20.165+k*.064,y,.044,.044,4.864,.034,
                      ['xmgreen','xmpeach','xmcoral','xmtrim'][(i+j+k)%4])
                B(20.327,y,.057,.049,4.866,.009,'wxmoon' if i%4 else 'wxglow')
            for bank, dv in enumerate((-.423,.423)):
                self.monitor(v+dv, (2 if j > 0 else 0)+bank)
            for i in range(6):
                y = v-.813+i*.309
                for k in range(5):
                    B(20.467+.043*k,y,.027,.006,4.867,.006,'xmtrim')
            u = 21.512
            self.railbar((u,v,4.071),(u,v,4.432),.046,'xmtrim',10)
            for k in range(5):
                x, y = u+.288*cos(k*2*pi/5), v+.288*sin(k*2*pi/5)
                self.railbar((u,v,4.118),(x,y,4.08),.031,'xmsteel')
                self.railbar((x-.022,y,4.058),(x+.022,y,4.058),.043,'xmfoam')
            B(u,v,.533,.557,4.418,.094,'xmpad')
            B(u+.243,v,.084,.51,4.506,.454,'xmfoam')
            for s in (-1,1):
                B(u+.071,v+s*.276,.066,.048,4.464,.244,'xmsteel')
                B(u+.027,v+s*.276,.25,.049,4.698,.043,'xmpad')
        # Small perforated absorbers on the rear wall.
        for k in range(6):
            B(23.31,-2.27+k*.909,.075,.801,4.717,1.497,'xmwool')
        self.b.save()


    def piano(self):
        self.begin('立式钢琴与琴凳')
        angle = -.388
        c, s = cos(angle), sin(angle)
        def xy(x,y):
            return (8.393 + c*x - s*y, -4.196 + s*x + c*y)
        def B(x,y,l,w,h,d,m):
            self.box(*xy(x,y),l,w,h,d,m,angle)
        # A closed upright case, full 88-key compass and brass pedals.
        B(0.,.139,1.484,.371,.062,1.114,'xmpiano')
        B(0.,.133,1.526,.403,1.176,.044,'xmebony')
        B(0.,.133,1.513,.395,1.219,.015,'xmsteel')
        B(0.,-.125,1.492,.448,.621,.062,'xmebony')
        B(0.,-.065,1.404,.037,.145,.396,'xmfoam')
        B(0.,-.278,1.426,.108,.681,.034,'xmstripe')
        B(0.,-.106,1.342,.038,.732,.047,'xmblack')
        B(0.,-.13,1.276,.009,.755,.009,'xmrust')
        B(0.,-.058,1.358,.047,.777,.197,'xmfoam')
        B(0.,-.089,.196,.012,.878,.016,'xmbrass')
        for side in (-1,1):
            B(side*.684,-.196,.104,.279,.672,.097,'xmpiano')
            B(side*.705,-.169,.078,.291,.091,.557,'xmpiano')
            B(side*.704,-.01,.093,.612,.04,.071,'xmblack')
            for y in (-.267,.248):
                B(side*.703,y,.083,.073,.016,.042,'xmbrass')
            for k in range(3):
                B(side*.444,-.086,.087,.019,1.173+.005*k,.009,'xmbrass')
        for x in (-.078,0.,.078):
            B(x,-.121,.036,.156,.066,.021,'xmbrass')
            B(x,-.195,.047,.075,.081,.009,'xmbrass')
        step = 1.224/52
        for j in range(52):
            x = (j-25.5)*step
            B(x,-.223,step-.0016,.177,.715,.032,'xmbone')
            if j < 51 and j%7 in (0,2,3,5,6):
                B(x+.5*step,-.19,.0134,.108,.746,.023,'xmebony')
        B(0.,-.128,.591,.064,.819,.023,'xmblack')
        for side in (-1,1):
            B(side*.127,-.122,.247,.008,.841,.309,'xmscore')
            for j in range(4):
                z = .873+j*.072
                for k in range(5):
                    B(side*.127,-.127,.208,.0016,z+k*.006,.0011,'xmsteel')
                for k in (-1,0,1):
                    B(side*.127+k*.103,-.129,.001,.0019,z,.025,'xmfoam')
                for k in range(8):
                    x = side*.127-.092+k*.025
                    h = z+.003*((j*3+k*4+side*(j+k)+k*k)%9)
                    B(x,-.129,.0093,.0017,h,.005,'xmfoam')
                    B(x+.004,-.129,.0016,.0017,h,.018,'xmfoam')
                    if k % 2 == 0 and (k+j+side)%3:
                        B(x+.016,-.129,.026,.0017,h+.016,.003,'xmfoam')
        B(0.,-.899,.62,.341,.405,.085,'xmpad')
        B(0.,-.899,.61,.329,.367,.053,'xmpiano')
        for u in (-.254,.254):
            for v in (-1.021,-.777):
                B(u,v,.043,.049,.006,.37,'xmebony')
        self.b.save()


def build_auditorium(group):
    surface_finishes()
    theatre = Theatre(group)
    theatre.envelope()
    theatre.mirrors()
    theatre.projection()
    theatre.overhead()
    theatre.seats()
    theatre.stairs()
    theatre.benches()
    theatre.control_room()
    theatre.console()
    theatre.piano()
    theatre.illuminate()


# Rehearsal views in the proposed layout. The first two follow the paired
# directions of the school's design images. The others explore model details.
POSES = (
    ('舞台回望', (2.043, -2.491, 1.573), (19.721, -.575, 2.432), 29.47),
    ('折屏排演', (18.421, .11, 1.986), (3.184, 0., 2.588), 23.26),
    ('阶梯看台', (21.014, 4.195, 2.967), (10.153, -1.227, 2.228), 22.81),
    ('镜墙与扶把', (12.861, 5.824, 1.529), (10.135, 8.081, 1.553), 24.8),
    ('琴谱与键盘', (7.088, -5.604, 1.24), (8.41, -4.295, .78), 32.7),
    ('控制室长窗', (22.52, 1.48, 5.865), (18.15, -.368, 5.02), 22.1),
    ('沿阶登厅', (14.115, -6.053, 1.63), (21.625, -1.164, 3.454), 21.52),
    ('灯桥与吊杆', (6.823, 4.719, 2.46), (10.852, -.794, 6.351), 22.7),
)


def auditorium_views(camera, first=529):
    for index, (name, eye, aim, focal) in enumerate(POSES, first):
        obj = camera(f'{index:03d} 惟新馆 · {name}', pos(*eye), pos(*aim), 0, focal)
        if obj is not None:
            obj.data.clip_start = .064
