"""Site topology, road centre lines, campus landscape and paved areas."""
from catalog import *
from planted import *
def rounded(g,r=1.0):
    return g.buffer(r,quad_segs=3).buffer(-r,quad_segs=3).simplify(.035)
def fillet(g,r=1.0):
    return g.buffer(-r,quad_segs=4).buffer(r,quad_segs=4).simplify(.05)
def ribbon(xy,w):
    return LineString(xy).buffer(w/2,quad_segs=5)
def stadium(c,t,r=45.8,d=84.39):
    return LineString([shift(c,-d/2,t),shift(c,d/2,t)]).buffer(r,quad_segs=28)
FIELDS=[((288.2,624.7),radians(87.8)),((201.2,412.1),radians(56.4))]
TENNIS=Axis((138.,453.3),radians(56.))
BASKET=Axis((84.3,329.1),radians(-34.))
courts=[TENNIS.r(0,0,96.5,36),BASKET.r(0,0,96.5,64.8)]
tracks=[stadium(c,t,46.36) for c,t in FIELDS]
nf=Axis(*FIELDS[0])
# Two pairs of alternating run-ups and pits east of the main field and
# the straight sprint extension before the covered stand to the west.
track_ext=union([nf.r(-3.446,49.149,163.467,11.686),nf.r(35.676,-49.635,87.217,9.941)])
sportgrounds=union(tracks+courts+[poly(263914853),track_ext])
specials=[7099861,384792927,384792928,384792929,384792930,263926504,263926505]
footprints=union(r['g'] for i,r in REG.items() if i not in specials)
isle=poly(135382300)
lake1=poly(135382301)-isle-poly(135485398)
# Rounded banks keep the two islands distinct from the river.
lake1=fillet(rounded(lake1,2.8),2.2)
lake2=fillet(rounded(union([poly(135485623),poly(384791122)]),3.4),2.2)
lake2=lake2-ci_land
upperpool=circ((-91.13,-147.57),5.96,88)
lowerpool=circ((-113.65,-181.76),5.84,80)
pond=union([lowerpool,ribbon(ways[266188473][0],1.36),upperpool])
water=union(polygons(union([lake1,lake2,pond]).intersection(site)))
dry=site-water
mainlake=water.intersection(box(-405,-443,394,716))
# Parking bays aligned with the photographed road grid.
parking=[
    ((-130,267),43,12,-35),((-179,289),54,12,-10),((-221,337),43,31,-1),
    ((-116,490),34,17,0),((-78,437),34,15,-31),((-60,550),47,14,-1.5),
    ((-340,444),46,10,-30),
    ((-477,669),44,10,40),((-354.315,98.798),22.64,6.297,90),
    ((-216,-107),55,11,0),((-117,-111),34,11,-11),((62,-332),29,9,50),
    ((60,-195),48,11,-21),((151,704),41,15,-2),((163,509),47,15,-2),
    ((206,49),48,11,-35),((301,14),46,13,-35),((403,-257),67,32,20),
    ((476,-172),35,18,-2),(PG(40.385,16.924),14.716,5.962,56.48),((577.122,-346.621),38.244,6.44,55.83),
    ((533,-380),28,13,-34),((670.194,610.043),31.64,6.734,93.284),((421,338),28,11,75)]
parking.extend([(zx(35.376,87.695),51.435,6.341,degrees(zx.t)+180),(kw(58.735,28.554),13.311,6.436,.598),
                (ny(43.228,27.269),16.5,10.697,58.879),(td(42.718,40.938),53.512,6.6,86.583)])
park=union(rect(c,l,w,radians(t)) for c,l,w,t in parking)
# Intelligent-vehicle courses. Edges hand registered to S1, graph and regional
# distinction from I1/I2. South dirt loops are kept as openings in the turf.
test1=Polygon([(-368,697),(-362,712),(-323,725),(-296,733),(-270,738),(-244,740),
               (-172,739),(30,734),(94,728),(97,687),(68,643),(61,597),(-40,605),
               (-66,663),(-134,674),(-156,681),(-228,693),(-279,703),(-324,668),(-345,666)])
test1=fillet(test1-REG[266345019]['g'].buffer(7)-REG[303455672]['g'].buffer(3.9),6.5)
west_axis=Axis((-687.34,577.54),radians(42.8))
refwx=west_axis
test2=union([refwx.r(31.045,1.016,234.813,16.868),refwx.r(31.819,18.418,24.11,14.213),
             refwx.r(-.04,14.638,20.811,153.206),refwx.r(73.756,11.321,19.882,149.267),
             refwx.r(39.434,44.914,47.695,58.31),refwx.r(-46.97,-31.778,74.216,55.718),
             refwx.r(31.071,-58.916,231.836,10.989),refwx.r(58.451,9.717,10.901,37.226),
             circ(refwx(),21.729)])
westgrass=[fillet(refwx.r(x,y,l,w),r) for x,y,l,w,r in [(-43.603,-31.788,52.964,39.01,6.983),(35.819,-36.478,39.366,38.924,5.397),(113.627,-37.421,51.206,40.771,5.942),(113.436,45.011,52.346,49.458,9.817)]]
test2=fillet(rounded(test2,4.169),3.488)-union(westgrass)
south_axis=Axis((-475.332,310.),radians(-41.855))
test3=fillet(south_axis.r(6.587,5.602,111.32,121.423),12)
se_ring=(535.,-318.5)
se_axis=Axis(se_ring,radians(-34.17))
se_pad=fillet(se_axis.r(16.532,.107,75.951,97.069),8.625)
tests=union([test1,test2,test3,se_pad,union(westgrass)])
circle=(82.88,116.58)
entrance=(-147.05,-229.5)
entry=Axis(entrance,radians(-40.6))
libsq=(-161.4,165.27)
bkways={}
roads=[];walks=[];blocks=[];medians=[];soc=[]
bridges={}
def plus_road(i,p,w,n='',bridge=False,walk=False):
    l=LineString(p).intersection(site)
    for gl in lines(l):
        r=(i,gl,w,n)
        if gl.length>1.:
            (walks if walk else roads).append(r)
            if bridge:bridges[i]=r
for i,(p,tg) in ways.items():
    k=tg.get('highway');name=tg.get('name','')
    if not k or len(p)<2 or not LineString(p).intersects(site):continue
    if tg.get('tunnel') or tg.get('area') or i in [266171110,266171112,266171111,266345021,263913984,135387800,857060543,384531667,264726763,1456432431]:continue
    if tg.get('junction'):continue
    if k in ('trunk','motorway','primary','secondary','tertiary','cycleway') or '曹安公路' in name:continue
    walk=k in ('footway','path','pedestrian','steps')
    w=2.42 if walk else 5.6
    if name=='桃李大道':w=18.4
    elif name=='嘉实•同济新天地':w=10.5
    elif name=='中央大道':w=7.4 if min(y for x,y in p)<200 else 6.95
    elif name=='嘉二路':w=5.72 if tg.get('oneway')=='yes' else 8.
    elif name in ['同嘉大道','嘉园路','嘉四路','嘉三路','嘉一路','同甲路','同乙路','同丁路','春归路','春归桥']:w=8.1 if name!='嘉园路' else 9.1
    elif name in ['李庄环路','绿环路','同丙路']:w=6.7
    elif name=='八步路':w=4.2
    elif k=='pedestrian':w=5.6
    elif i in [839222849,839224423,168460053,1334955916,1334955917,1363523834,1540669971]:w=7.13
    elif i in [135427149,135427150,266221576,266188453,266161865,585572293,585572294,585572295,585572296]:w=3.3
    if i==1456423194:w=3.2
    if i in [135427149,135427150]:w=2.7
    if i==164316004:w=6.4
    if i in [135420819,585573725,585573302]:w=5.8
    plus_road(i,p,w,name,bool(tg.get('bridge')),walk)
plus_road('A01',arc(circle,25.86,n=96),10.8,'仰望星空环岛')
plus_road('A02',arc(entrance,16.45,n=72),13.4,'大学桥环岛')
plus_road('A03',[(-161.7,133.8),(-160.7,31.35)],15.8,'栋梁路',True,True)
plus_road('A04',[(234,-381),(243,-375)],3.1,'屏岛栈桥',True,True)
plus_road('A05',[(-554,442),(-533,459),md(9.341,-59.968)],5.5)
plus_road('A07',PG.pts((74.748,37.318),(68.433,23.339),(62.614,19.912),(55.512,17.128),(46.184,16.537),(42.91,11.443),(43.248,5.082)),5.119)
plus_road('A08',PG.pts((-92.557,16.313),(-66.947,16.314),(-48.072,15.396),(-38.339,12.875),(-31.984,9.518)),3.223,'',False,True)
plus_road('A09',PG.pts((-37.465,-20.978),(-36.675,2.233),(-36.386,20.781),(-30.971,28.332),(-30.75,55.823)),2.817,'',False,True)
plus_road('A10',PG.pts((-21.294,45.068),(5.236,45.97),(24.316,45.863),(33.314,42.622),(42.713,31.694),(48.856,15.317)),3.71,'',False,True)
plus_road('A11',PG.pts((16.439,-21.828),(14.71,-35.565),(17.916,-55.443),(18.673,-64.417),(27.443,-69.113),(73.445,-69.101),(86.078,-60.153),(96.301,-40.812)),2.856,'',False,True)
plus_road('A12',PG.pts((40.116,-21.885),(40.173,-31.743)),4.771,'',False,True)
riverside=[(-351.3,-47.5),(-329.1,-25.85),(-279.6,30.2)]
plus_road('A06',riverside,3.64,'临水木栈道',False,True)
for k,p in enumerate([
    [(-639,500),(-587,570),md(-88.11,-44.03)],
    [(-570,572),(-598,601),(-613,619)], [(-331,592),(-341,557),(-345,547)],
    [(-138,554),(-133,546),(-76,544),(-54,534)], [(-202,306),(-208,323),(-196,352),(-180,380)],
    [(-125,463),(-105,460),(-98,468),(-96,484),(-108,490),(-126,490)],
    [(49,579),(47,602),(66,607)],
    [(249,292),(252,266),(286,245),(329,221),(377,191),(410,187)],
    [(341,287),(363,294),(413,306)],
    [(383,154),(349,169),(323,160),(294,117)],
    [(228,278),(210,252),(242,201),(274,185),(265,146)],
    [(646.3,557.94),(664.92,562.71),(675.12,574.51),(677.411,612.435),(676.681,638.425),(667.11,653.364)],[(615,561),(600,607),(607,658),(692,658)],
    [(451,-154),(488,-186),(528,-202),(561,-196),(580,-171)],[(448,-214),(462.95,-230.64),(490.025,-238.77)]+se_axis.pts((-21.145,53.853),(-16.44,43.241),(-16.48,-36.984),(-12.033,-43.165),(44.821,-43.557),(53.917,-32.209),(76.811,-29.807),(83.428,-26.624))+[(615,-373)],
    [(444,-458),(462,-436),(493,-402),(518,-391),se_axis(44.821,-43.557)],[(446,-378),(475,-366),(516,-379),se_axis(44.821,-43.557)],
    ECO.pts((-57.903,-21.668),(-47.318,-17.431),(-33.384,-16.132),(-33.21,11.219),(-31.455,24.962),(-6.543,27.291),(13.228,27.717),(24.673,27.684)),
    [(445,-510),(433,-557),(407,-597),(392,-604),(351,-612)]
]):
    plus_road('S'+str(k),p,4.75)
for k,p in enumerate([
    [(284,366),(325,359),(366,371),(398,359)],[(317,292),(344,304),(386,293),(409,288)],
    [(327,228),(349,265),(394,278)],[(352,174),(393,160),(426,183),(451,203)],
    [(377,445),(381,467),(415,471),(448,451)],[(380,642),(457,626),(449,684)],
    [(443,565),(475,552),(473,521),(462,490)],[(499,663),(537,649),(595,637),(614,592),(598,560)],
    PA.pts((-79.24,-18.741),(-69.45,-19.215),(-17.3,-19.91),(1.2,-18.533),(11.5,-15.134),(16.97,-11.472),(38.45,-16.059),(43.868,-26.541)),
    PA.pts((-17.73,56.21),(-16.628,31.37),(-12.767,25.64),(2.996,18.321),(15.944,14.513),(42.613,13.248),(84.578,12.2),(104.63,12.472)),
    [(353,-103),(407,-147),(439,-160)],[(350,-87),(311,-159),(311,-192),(321,-228)],
    [(183,-116),(207,-120),(228,-138),(230,-149),(212,-164)],
    [(123,-337),(138,-304),(185,-296),(211,-312)],[(174,-416),(200,-441),(258,-478),(328,-496),(397,-500)],
    [(310,-230),(345,-259),(356,-290),(343,-317),(356,-357),(388,-398),(411,-412),(443,-410)],
    [(368,-379),(344,-394),(375,-433),(388,-469),(445,-499)],[(333,-522),(340,-550),(343,-585),(371,-589)],
    [(260,-509),(265,-541),(282,-560),(316,-562),(341,-560),(371,-545),(388,-544)],
    [(291,-581),(299,-592),(332,-594),(345,-578)],[(399,-173),(393,-201),(376,-220),(383,-280),(393,-315)],
    [(95,241),(147,223),(192,199),(246,165),(273,144)],[(33,262),(34,293),(76,309)],
    [(88,395),(56,378),(51,369)],[(143,498),(133,510),(123,531)],
    [(30,291),(-30,235),(-50,213),(-48,190),(-16,161)],
    [(-156,180),(-134,203),(-140,227),(-159,245),(-181,259),(-203,302)],
    [(-279,34),(-300,31),(-319,72),(-329,112),(-344,125)],
    [(-306,41),(-340,21),(-416,5),(-442,46),(-444,71)],
    [(-367,161),(-343,183),(-318,190),(-294,182)], [(-276,207),(-253,222),(-219,247),(-203,301)],
    [(-300,84),(-303,109),(-303.7,120.3),(-309.868,145.464),(-307.227,155.14),(-311,173),(-293,179)],
    [(-228,13),(-236,31),(-249,26),(-259,17)], [(-264,-39),(-272,-14),(-245,8),(-204,10)],
    [(-268,-87),(-242,-104),(-188,-104),(-177,-106),(-163,-115)],
    [(-231,-154),(-212,-135),(-181,-161),(-159,-186)], [(-42,-116),(-37,-128),(-51,-166),(-55,-196)],
    [(-5,-227),(-3,-242),(-25,-277),(-48,-282)],[(34,-371),(20,-387),(28,-398)],
    [(-130,-211),(-127,-223),(-103,-237),(-80,-280)],
    [(-276,-47),(-306,-50),(-330,-65)], [(-624,419),(-558,445),(-527,433),(-485,444)],
    [(-518,327),(-511,292),(-469,260),(-413,293)], [(-390,398),(-372,434),(-324,445)],
    [(-264,303),(-268,317),(-295,367),(-283,413)],
    [(375,312),(395,390),(411,389),(439,392)],[(97,431),(113,403),(124,385),(139,347)],
    [(-301,745),(-329,735),(-349,720)]]):
    # F42 was a schematic cut-through. S1 shows the south courses instead.
    if k==42:continue
    plus_road('F'+str(k),p,2.3,'',False,True)
# Fine connections inside the garden, aligned with S1 rather than joining every shed to the road.
for i,ps in enumerate([
   [(-146.,-21.147),(-136.,-15.357),(-121.731,-14.461),(-119.731,4.59),(-118.87,18.713),(-121.29,29.37),(-121.371,49.138)],
   [(-104.,-20.303),(-104.,-15.583),(-76.171,-14.617),(-71.732,-14.),(-69.611,-9.396),(-45.031,-11.57),(-33.687,-13.81)],
   [(-76.976,-15.387),(-75.377,6.76),(-85.683,10.73),(-93.824,10.39),(-94.72,26.559),(-73.665,27.006),(-59.,24.647),(-33.113,24.172)],
   [(-150.979,40.483),(-150.514,21.5),(-145.43,18.258),(-122.354,18.351),(-119.129,25.631),(-90.27,27.081)],
   [(-118.944,32.431),(-86.54,32.412),(-80.447,29.57),(-72.442,28.196)],
   [(-42.726,25.368),(-42.755,33.299)],
   [(-34.341,-21.022),(-19.519,-23.7),(-8.842,-22.587),(-8.127,-15.43),(18.361,-15.873),(26.827,-15.566)],
   [(-100.781,-21.193),(-101.072,-26.136),(-89.024,-27.19),(-82.86,-32.212),(-59.853,-28.928)],
   [(18.856,2.48),(21.978,3.681),(22.334,27.769),(17.522,34.274),(6.18,35.52)],
   [(-11.221,-16.118),(-10.921,25.341)]
]):plus_road('FE'+str(i),ECO.pts(*ps),2.314,'',False,True)
# Court walks in P7/08 and S1. Recent paths at the east edge meet the newer community.
for j,ps in enumerate([
    [(-78.2,24.314),(-15.724,23.947),(5.861,21.33),(27.833,24.631),(72.054,22.73),(103.541,20.162)],
    [(-25.871,10.432),(-27.106,23.8),(-21.241,32.65),(-19.417,51.563)],
    [(-76.565,18.338),(-41.6,16.991),(-19.867,17.377),(-7.639,18.235),(9.4,8.45),(10.7,-14.23),(12.417,-30.761)],
    [(-34.528,-32.211),(-28.772,-17.79),(-26.31,-6.811)],
    [(54.545,29.68),(49.743,21.139),(50.573,13.685),(58.328,9.911)],
    [(1.891,-21.334),(12.873,-24.842),(18.686,-20.177),(43.731,-31.286),(57.733,-31.846),(77.365,-24.936),(102.861,-19.513)],
    [(59.21,-48.279),(42.419,-29.432),(19.743,-15.014),(14.829,-2.493),(15.798,14.234)],
    [(84.324,-28.356),(84.898,-9.001),(102.426,-10.003)]
]):plus_road('FP'+str(j),PA.pts(*ps),2.211,'',False,True)
def clipped(network):
    result=[]
    for i,g,w,n in network:
        if isinstance(i,str) and i.startswith(('S','F')):
            g=g.difference(water.buffer(w/2+.2,quad_segs=2))
            g=g.difference(footprints.buffer(w/2+.2,quad_segs=2)).difference(valley_floor.buffer(w/2+.37))
            for part in lines(g):
                if part.length>=6:result.append((i,part,w,n))
        else:result.append((i,g,w,n))
    return result
roads=clipped(roads);walks=clipped(walks)
# G1/32 and S1 show the traffic lanes under the sky ring sharing an asphalt
# surface. Maintain the original OSM lengths separately from modelling paths.
roadlength_ref=sum(g.length for _,g,w,n in roads)
spine_e=[164316014,585572277,585572285,585572286,585572269,585571080]
spine_w=[585572278,585573707,585572275,585572271,164316020]
centre_e=LineString([p for i in spine_e for p in ways[i][0]])
centre_w=LineString([p for i in spine_w for p in ways[i][0][::-1]])
midpoints=[lerp(centre_e.interpolate(f,normalized=True).coords[0],centre_w.interpolate(f,normalized=True).coords[0],.5) for f in np.linspace(0.,1.,299)]
spine=LineString(midpoints).simplify(.14)
def direction(g,pos):
    return angle(g.interpolate(max(0,pos-.58)).coords[0],g.interpolate(min(g.length,pos+.58)).coords[0])
def station(g,pos):return Axis(g.interpolate(pos).coords[0],direction(g,pos))
DIAL_STATION=spine.project(Point(STAR(0,RING_DIAL)))
median_parts=[(139.,154.),(203.,284.),(337.,380.),(454.,512.),(568.,614.)]
def median(l,r):
    pts=[station(spine,s).c for s in np.linspace(l,r,int((r-l)/3)+2)]
    return LineString(pts).buffer(.936,quad_segs=7)
medians=union(median(*p) for p in median_parts)
roads=[v for v in roads if v[0] not in spine_w+spine_e]
roads.append(('avenue',spine,15.72,'中央大道'))
# Podia, squares, building aprons, stadium plazas and ceremonial axes.
for i,r in REG.items():
    if i in specials:continue
    g=r['g']
    apron=3.5 if r['group']==LIFE else 5.4 if r['group']==TEACH else 4.7 if r['group']==LAB else 2.7
    if i==628240638:apron=11.2
    if i==1456310339:apron=8.3
    if i==1459780532:apron=1.38
    if i in (263913988,135405205):apron=6.
    blocks.append(g.buffer(apron,quad_segs=2,join_style=3))
    if g.area>500:
        # Local pedestrian paths into each courtyard.
        c,l,w,t=extent(g)
        if i not in [263927461,628240638,1456432428,1456310339,135405205,263913988,1459780532,1459780531]:
            for s in (1,-1):
                p=shift(c,s*min(w/2,15.),t+pi/2)
                q=shift(c,s*(w*.5+18.),t+pi/2)
                blocks.append(strip(p,q,3.75))
blocks.extend([circ(libsq,26.7),poly(264726760),poly(264726761),rect((-161.,145),15.,45.),
               Polygon([(-180,157),(-209,181),(-174,238),(-123,251),(-116,235),(-143,172)]),
               circ(entrance,26.7),circ((-188,-280),18.4),strip((-198,-284),(-144,-227),40),
               entry.r(0,23,11.8,12),strip((-85,-142),(-72,-129),11.8),
               rect((-150,-102),100,25),strip((-33,-227),(100,-227),18.7),circ((317,-228),19.5),
               rect((322,304),158,31,radians(5.6)),circ((415,310),18.4),
               Polygon([(104,560),(113,536),(205,531),(237,546),(248,582),(198,612),(144,610)]),
               Polygon([(215,684),(206,715),(181,710),(145,681),(107,642),(141,626)]),
               Polygon([(101,98),(93,130),(63,145),(53,117),(82,87)]),
               strip((300,-56),(260,-115),85.),rect((-475.,102.),38,51),
               strip((198,-223),(298,-227),16.),PG.r(-36.73,4.66,27.883,20.729),
               PG.r(-58.29,22.954,50.22,10.223),PG.r(-16.415,42.698,56.,7.986),
               PG.r(8.374,43.458,41.68,8.648),PG.r(34.967,16.472,4.818,27.713),
               PG.r(47.43,-29.61,61.358,8.231),PG.r(44.029,-41.577,54.37,5.768),
               PG.r(-.076,-11.741,53.367,9.728),PG.r(17.478,-1.9,41.261,12.216),
               strip((138,509),(178,518),11),circ((-304.,160.),4.88),circ((-289,182),3.7),
               rect((-104,-97),57,31,radians(-14)),strip((-50,-135),(-25,-201),13),
               rect((564,-146),27,24,radians(-34)),
               strip((242,278),(261,241),6.7),strip((256,241),(362,191),6.7)])
# Roundabouts are deliberately kept open and planted.
arterial=union(gl.buffer(w/2+2.5,quad_segs=3) for i,gl,w,name in roads if name in ['嘉二路','嘉三路','中央大道','同嘉大道','嘉园路','嘉四路','嘉一路'])
drive=rounded(union(gl.buffer(w*.5,quad_segs=4) for i,gl,w,name in roads),1.65).intersection(site)-footprints.buffer(.55,quad_segs=2)
walk=rounded(union(gl.buffer(w*.5,quad_segs=4) for i,gl,w,name in walks),.64).intersection(site)-footprints
roadsides=rounded(drive.buffer(1.44,quad_segs=3).union(arterial),.81).intersection(site)

blocks.append(ypaving)
# SG1, SG2. The red-roofed service court has a common paved forecourt.
blocks.append(Polygon([(-504.2,690.7),(-466.9,691.7),(-464.3,675.6),(-486.8,658.3),
                       (-502.5,651.9),(-512.8,660.6),(-509.7,674.8)]))
# Supplement entrances on isolated buildings with a short path to the nearest transport link.
connected=union([walk,drive,park])
for k,r in REG.items():
    if k in specials or k in ['X20'] or r['g'].area<80:continue
    p,q=nearest_points(r['g'],connected)
    if p.distance(q)<64 and p.distance(q)>2:
        l=LineString([p,q])
        if l.intersection(water).length<.2:blocks.append(l.buffer(2.1,quad_segs=3))
aprons=rounded(union(blocks),1.7).intersection(dry)-all_voids
roadground=union([roadsides,drive,walk,aprons,park,reserved]).intersection(site)
rails=union([LineString(p) for i,(p,tg) in ways.items() if tg.get('railway') and len(p)>1 and LineString(p).intersects(site)]).intersection(site)
facilities=union([sportgrounds,tests,rails.buffer(3.3),poly(263927462),poly(1456436384)])
if __name__=='__main__':
    print('site',site.area,'building union',footprints.area,'water',water.area,'transport',drive.area,walk.area,'grounds',roadground.area)
    print('centreline m',sum(g.length for _,g,_,_ in roads),sum(g.length for _,g,_,_ in walks),'bridges',len(bridges))
    for k,r in REG.items():
        ar=r['g'].intersection(drive).area
        if ar>5:print('paving overlap',k,r['name'],round(ar))
    for i,gl,w,n in roads+walks:
        if gl.intersection(water).length>6 and i not in bridges:print('water crossing',i,n,round(gl.intersection(water).length))
