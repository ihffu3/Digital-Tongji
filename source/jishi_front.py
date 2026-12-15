"""Jishi west elevation. Metric axes from the outer wing in phase_one.

F9 and F6 anchor the entrance, its sign stone and the glazed grid. F1,
F7, F8, S1 and Y2 constrain the two returns and the open roof canopy.
Five and four visible levels are retained. Heights are estimates. No
interior plan, measured survey or dates for the pictured signs are implied.
"""
from facade import *
from roofs import rooftop_grid

pose=json.loads(Path(__file__).with_name('jishi_pose.json').read_bytes())
plan=pose['plan']
a=Axis((-13.54,-253.813),atan2(-50.6,.92))
length=hypot(.92,50.6)
sl,sr,gl,gr=[plan[k] for k in ('shaftL','shaftR','glassL','glassR')]
pitch=plan['pitch']
lintel=plan['header']
rise=plan['rise']
levels=[plan['baseRail']+i*rise for i in range(4)]
turn=sr+.93
low=plan['roofEnd']
fifth=levels[-1]
back=1.46
start=.089
wallface=-.15
palette("""
jshale=626862 jsjoint=414847 jsbond=777b73 jsdrip=484f4e jspinth=494f4d
jsglass1=355570 jsglass2=3b617d jsglass3=496b82 jsglass4=325267 jsglass5=617e90
jssmoke=213844 jsmullion=303c45 jsill=8a9396 jssteel=959c9a jsroof=e2e5de
jsletter=e6e6de jsink=272a2f jsseal=294a78 jsbronze=746e65
jsgrout=8b8e8b jspath=bdbdb6 jsbase=777d7a jssign=ebe6d9 jsnode=475051
jsdrape=b9bfbd jsdusk=879ba6 jslinen=ddd8cd
""")
if HI:
    from weather import maps
    maps['jshale']=('red_brick_03',1.42,.174,.011)

def block(b,x,y,w,d,z,h,m):
    b.block(a(x,y),w,d,z,h,m,a.t)

def slab(b,l,r,front,rear,z0,z1,m):
    block(b,(l+r)*.5,(front+rear)*.5,r-l,rear-front,z0,z1-z0,m)

def wall(b,l,r,z0,z1,m='jshale',front=wallface,rear=back):
    slab(b,l,r,front,rear,z0,z1,m)

def envelope(b,p,h):
    """Leave the first 1.46 m of the shell for recessed facade geometry."""
    cut=a.r((length-.15)*.5,-.25,length+.19,2*(back+.25))
    recess=a.r((turn-.2)*.5,1.75,turn+.2,8.9)
    floor=safe(p-cut)
    deck=safe(p-recess)
    upper=safe(deck-cut)
    b.solid(floor,start,fifth-start,'tjwall','tjroof')
    b.solid(upper,fifth,h-fifth-.067,'tjwall','tjroof',False)
    cap(b,deck,h,.203,.136,'tjgrey','tjroof',False)
    parapet(b,deck,h,.276,.225,'tjlight2')
    rooftop_grid(b,deck,h)
    # The top of the left-hand bay is an open trellis. There is a
    # closed parapet at the front and a low roof inside the recess.
    b.plane(floor.intersection(recess),fifth+.008,'tjroof')
    # North return, little square windows to the left of F9's full height
    # wall, beyond which the existing Qihou bridges meet the facade.
    v=Axis(a(.56,24.15),angle(a(.56,24.15),a(0,0)))
    from phase_one import baywall
    baywall(b,v(0,0),v(17.87,0),h,5,8807,'training')
    b.block(v(20.84,-.045),6.46,.181,-.01,low+.01,'jshale',v.t)
    for j in range(4):
        for k in (19.82,22.04):
            for m in (-.16,.16):
                for n in (-.16,.16):
                    b.block(v(k+m,-.158),.231,.04,2.44+rise*j+n,.207,'jsmullion',v.t)
                    if HI:b.block(v(k+m,-.189),.253,.064,2.4+rise*j+n,.023,'jsill',v.t)
    b.block(v(20.95,-.019),6.71,.262,low,.132,'jsroof',v.t)
    # End jamb shared with the continuing curved elevation.
    wall(b,length-.088,length,start,20.97,'jshale',-.147,back+.12)
    slab(b,0,length,wallface,back,-.014,.182,'jspinth')

def brick_face(b,l,r,top,accents=()):
    """Fine horizontal joints and raised patterned bricks on the entrance piers."""
    wall(b,l,r,.182,top)
    wall(b,l,r,.186,.327,'jspinth',-.177,-.133)
    if not HI:return
    for j in range(1,int((top-.23)/.092)):
        z=.23+j*.092
        if any(abs(h-z)<.155 for h in levels):continue
        b.face([a(l,-.153,z),a(r,-.153,z),a(r,-.153,z+.009),a(l,-.153,z+.009)],'jsjoint')
    for zz in levels:
        if zz>top-.12:continue
        wall(b,l,r,zz-.092,zz+.095,'jsbond',-.166,-.137)
        for x in np.arange(l+.063,r-.025,.071):
            b.face([a(x,-.168,zz-.091),a(x+.008,-.168,zz-.091),
                    a(x+.008,-.168,zz+.095),a(x,-.168,zz+.095)],'jsjoint')
    for x in accents:
        for j in range(1,49):
            z=.218+.368*j
            if z>top-.172 or any(abs(h-z)<.148 for h in levels):continue
            block(b,x,-.179,.216,.067,z,.061,'jsbond')
            block(b,x,-.214,.191,.018,z+.041,.017,'jsill')

def edge(b,l,r,y,z,h=.056,d=.076,m='jsmullion'):
    block(b,(l+r)*.5,y,r-l,d,z-h*.5,h,m)

def pleats(b,l,r,y,bottom,top,seed):
    """A pair of drawn curtains in F9. Colours and the folds are inferred."""
    material=('jsdrape','jsdusk','jslinen')[seed%3]
    for side in (-1,1):
        fraction=.301+.142*cos(seed*2.292+side*.817)
        start=l if side<0 else r-(r-l)*fraction
        width=(r-l)*fraction
        n=max(4,round(width/.063))
        def pt(i,z):
            return a(start+width*i/n,y+(-1)**i*.021,z)
        for i in range(n):
            b.face((pt(i,bottom),pt(i+1,bottom),pt(i+1,top),pt(i,top)),material)
    edge(b,l,r,y,top,.044,.064,'jssteel')

def office_window(b,l,r,base,top,seed,deep=False):
    w=r-l
    y=.025 if deep else -.036
    wall(b,l,r,base,top,'jssmoke',y+.173,back)
    # Deep masonry reveals and pale sloping sills.
    edge(b,l-.025,r+.025,-.03,base+.015,.073,.367,'jsill')
    edge(b,l,r,-.019,top-.046,.081,.279,'jsdrip')
    xs=[l,l+w*.5,r] if deep else [l,l+.242*w,l+.649*w,r]
    zs=[base+.06,base+.351*(top-base),top-.557,top-.094] if deep else [base+.06,top-.609,top-.085]
    dressed=HI and (deep or seed%7 in (0,2,3,5,6))
    if dressed and deep:
        # Uneven roller shades below the transom in F6.
        for j in range(2):
            x0,x1=xs[j],xs[j+1]
            z=top-(top-base)*(.45+.214*cos(seed*2.81+j*.617))
            slab(b,x0+.013,x1-.013,y+.101,y+.119,z,top-.07,'jsdrape')
            edge(b,x0+.013,x1-.013,y+.105,z,.027,.038,'jssteel')
    elif dressed:
        pleats(b,l+.037,r-.037,y+.116,base+.135,top-.108,seed)
    for j,(left,right) in enumerate(zip(xs,xs[1:])):
        for k,(z1,z2) in enumerate(zip(zs,zs[1:])):
            m=('jsglass1','jsglass2','jsglass3','jsglass4','jsglass5')[(seed+3*j+k//2)%5]
            if dressed:m='tjroundglass'
            slab(b,left+.008,right-.008,y,y+.046,z1+.014,z2-.014,m)
    for x in xs:block(b,x,y-.025,.055,.113,base+.042,top-base-.112,'jsmullion')
    for z in zs:edge(b,l,r,y-.038,z)
    if HI:
        # A few tilted ventilation lights. Closed panes keep their deep reveals.
        if seed%7 in (1,4):
            x0,x1=xs[:2]
            flap(b,x0+.027,x1-.027,y-.069,zs[-2]+.024,zs[-1]-.037,.187)
        for x in xs[1:-1]:
            block(b,x+.042,y-.082,.024,.03,base+.433,.173,'jssteel')

def flap(b,l,r,y,bottom,top,depth):
    pts=[a(l,y-depth,bottom),a(r,y-depth,bottom),a(r,y,top),a(l,y,top)]
    b.face(pts,'jsglass5')
    for k in range(4):b.rod(pts[k-1],pts[k],.019,'jsmullion',6)
    for x in [l+.05,r-.05]:
        b.rod(a(x,y,bottom+.056),a(x,y-depth*.78,bottom+.103),.012,'jssteel',5)

def front_walls(b):
    brick_face(b,0,sl,low,[1.249,3.356,5.461,7.573])
    brick_face(b,sr,gl,fifth,[sr+1.014,gl-1.274])
    wall(b,sr,turn,fifth,low)
    wall(b,sl,sr,lintel,low)
    edge(b,0,turn,-.15,low,.071,.228,'jssteel')
    edge(b,sr,turn,-.157,lintel,.092,.193,'jssteel')
    block(b,turn,-.176,.091,.177,lintel,low-lintel,'jssteel')
    prev=.18
    for j in range(4):
        z=lintel-(3-j)*rise
        bottom=(.415 if not j else levels[j-1]+.197)
        wall(b,sl,sr,prev,bottom)
        office_window(b,sl,sr,bottom,z,j+5,True)
        prev=z
    prev=gr
    for k in range(6):
        left=gr+plan['bayGap']+pitch*k
        right=left+plan['winW']
        wall(b,prev,left,.18,fifth)
        prev=right
        lower=.18
        for j in range(4):
            high=lintel-(3-j)*rise
            lo=high-(2.151 if not j else 2.016)
            wall(b,left,right,lower,lo)
            office_window(b,left,right,lo,high,k*11+j)
            lower=high
        wall(b,left,right,lower,fifth)
    wall(b,prev,length-.088,.18,fifth)
    # Continuous fifth-floor loggia. Rail panels sit forward of the window
    # wall. The first short bay is blank as in F9.
    wall(b,gl,gr,lintel,fifth)
    slab(b,turn,length-.087,-.195,back,fifth-.178,fifth+.016,'jsbond')
    top=lintel+rise
    setback=plan['setback']
    wall(b,turn,gl,fifth+.016,20.986,'jshale',setback,back)
    wall(b,gl,length-.088,top,20.986,'jshale',setback,back)
    for i,(l,r) in enumerate([(gl,gr),(gr,length-.088)]):
        count=1 if not i else 3
        for k in range(count):
            x0=l+(r-l)*k/count
            x1=l+(r-l)*(k+1)/count
            wall(b,x0,x0+.31,fifth+.012,top,'jshale',-.129,back)
            wall(b,x1-.29,x1,fifth+.012,top,'jshale',-.129,back)
            wall(b,x0+.31,x1-.29,fifth+.012,top,'jssmoke',setback+.19,back)
            step=(x1-x0-.6)/(10 if not i else 7)
            count=10 if not i else 7
            for j in range(count):
                x=x0+.31+step*j
                m=('jsglass3','jsglass4','jsglass5','jsglass2')[(j//2+k)%4]
                if HI and j>0:
                    m='tjroundglass'
                    if j%2:
                        pleats(b,x+.021,x+(1 if j==count-1 else 2)*step-.021,
                               setback+.126,fifth+.117,top-.102,3*k+j)
                slab(b,x+.004,x+step-.004,setback,setback+.048,fifth+.031,top-.064,m)
                block(b,x,setback-.039,.047,.129,fifth+.031,top-.094-fifth,'jsmullion')
            edge(b,x0+.311,x1-.29,setback-.032,top-.578)
    for j in range(6):
        l=turn+.19+(length-turn-.51)*j/6
        r=turn-.018+(length-turn-.51)*(j+1)/6
        for z,rad in [(fifth+.949,.035),(fifth+.649,.021),(fifth+.32,.019)]:
            b.rod(a(l,-.19,z),a(r,-.19,z),rad,'silver',7)
        for x in np.linspace(l,r,6):
            block(b,x,-.18,.043,.067,fifth+.01,.939,'jssteel')
    slab(b,turn,length,-.429,back,20.86,21.053,'jshale')


def trellis(b):
    # F9 shows five white edge rails. The solid cap stops short of the
    # northern return. The cross-members continue over its lower roof (S1, Y2).
    for i,y in enumerate(np.linspace(-2.72,2.995,5)):
        block(b,length*.5,y,length+.34,.201 if i in (0,4) else .129,
              21.798,.326 if i in (0,4) else .16,'jsroof')
    for j in range(13):
        u=turn+(length-turn)*j/12
        block(b,u,.098,.185,5.894,21.577,.231,'jsroof')
        for y in [.485,2.592]:
            block(b,u,y,.167,.183,21.018,.623,'jssteel')
            if HI:
                block(b,u,y,.317,.359,21.056,.085,'jssteel')
                for t in (-1,1):
                    b.cyl(a(u+.11*t,y-.111),.022,21.139,.025,'steel',6)
        b.rod(a(u,.46,21.19),a(u,-2.311,21.61),.036,'jssteel',8)
    for j in range(7):
        u=turn*j/6
        if j<6:
            block(b,u,11.03,.188,27.88,21.536,.246,'jsroof')
        else:
            # Continue the already supported front joist to the rear edge.
            block(b,u,13.99,.188,21.96,21.536,.246,'jsroof')
        for y in [.514,5.89,12.56,18.96,23.26]:
            z=low if y<1 else fifth if y<6.2 and j<6 else 21.018
            if j==6 and y<1:continue
            block(b,u,y,.183,.183,z,21.554-z,'jsroof')
            if HI:
                block(b,u,y,.302,.293,z-.015,.062,'jssteel')
                block(b,u,y,.234,.22,21.326,.177,'jssteel')
                for t in (-1,1):
                    b.rod(a(u,y,21.076),a(u,y+t*.614,21.535),.021,'silver',6)
    for y in np.arange(4.35,25,.153e1):
        block(b,turn*.5,y,turn+.27,.151,21.779,.227,'jsroof')
    # Fine return against the unaltered curving grille section.
    for y in (-2.635,-1.25,.166,1.6,2.957):
        b.band(a(length-.133,y),a(length+.336,y+.095),.192,21.826,.193,'jsroof')

def lobby_glass(b):
    # Ten bays and the asymmetric operable lights are visible across F6/F9.
    # Shallow shaded reveals only. No internal rooms are inferred.
    dx=(gr-gl)/10
    wall(b,gl,gr,.12,lintel,'jssmoke',1.352,back)
    if HI:
        # Shallow reveals and the lights seen through the inner face in F6.
        # The recess ends at the opaque shell, 1.35 m behind the door.
        slab(b,gl,gr,.037,1.357,.54,.56,'jspath')
        slab(b,gl,gr,.038,1.357,4.67,4.721,'jssteel')
        for j in range(10):
            x=gl+(j+.5)*dx
            block(b,x,1.322,dx-.072,.085,.586,3.684,
                  ('jsglass4','jssmoke','jssmoke','jsglass1','jssmoke')[j%5])
            block(b,x-dx*.5,1.209,.087,.18,.576,4.114,'jssteel')
            if j%2:
                b.cyl(a(x,.732),.095,4.642,.032,'jsmullion',12)
                b.cyl(a(x,.732),.072,4.628,.018,'lamp',12)
            if j in (2,7):
                block(b,x,.967,.202,.261,.55,4.159,'jspath')
                block(b,x,.967,.222,.278,.561,.263,'jsbase')
        for z in (.668,1.64,3.001,3.992):
            edge(b,gl,gr,1.186,z,.062,.073,'jssteel')
    panel=[.555,2.99,3.91,4.737,*reversed(plan['transoms']),lintel-.059]
    for j in range(10):
        l=gl+dx*j
        r=l+dx
        for k,(z0,z1) in enumerate(zip(panel,panel[1:])):
            material=('jsglass1','jsglass2','jsglass4','jsglass1','jsglass3')[(j//3+k//4)%5]
            if k==0:
                # Two side lights and a pair of split glazed double doors.
                material='jssmoke' if j<3 or j>7 else 'jsglass4'
            if HI and k<3:material='tjroundglass'
            slab(b,l+.009,r-.009,-.009,.034,z0+.016,z1-.016,material)
            if k==0 and 4<=j<=7:
                for x in [l+.053,r-.053]:
                    block(b,x,-.092,.065,.109,.57,2.378,'jssteel')
                edge(b,l+.036,r-.036,-.088,1.647,.077,.129,'jssteel')
                edge(b,l+.036,r-.036,-.088,.616,.101,.129,'jssteel')
                x=r-.165 if j%2==0 else l+.165
                for z in [1.327,1.968]:b.rod(a(x,-.11,z),a(x,-.238,z),.017,'silver',7)
                b.rod(a(x,-.242,1.299),a(x,-.242,1.991),.024,'silver',8)
            if HI and (j,k) in ((1,9),(4,9),(1,6),(7,6),(8,6)):
                # Three ventilation flaps on the middle band and two above.
                flap(b,l+.047,r-.047,-.067,z0+.073,z1-.04,.216)
    for j in range(11):
        x=gl+j*dx
        block(b,x,-.027,.052,.128,.539,lintel-.579,'jsmullion')
        if HI:block(b,x,-.091,.019,.011,.548,lintel-.607,'jssteel')
    for z in panel:
        edge(b,gl,gr,-.034,z,.053,.091)
    wall(b,gl,gr,.12,.557,'jsbase')
    # Four shallow stone treads descend into the retained approach.
    for i in range(4):
        y=-.01-.376*i
        h=.55-.101*i
        slab(b,gl-.218,gr+.253,y-.39,y+.015,.119,h,'jsbase')
        edge(b,gl-.224,gr+.268,y-.38,h-.024,.046,.065,'jspath')
        for j in range(8):
            l=gl-.218+j*(gr-gl+.471)/8
            slab(b,l+.004,l+(gr-gl+.471)/8-.004,y-.375,y,h,h+.008,'jspath')
    # Portal canopy: free edge plates, triangulated arms and a glass top.
    y=plan['canopyY']
    z=plan['canopyZ']
    lo,hi=gl-.56,gr+.06
    d=(hi-lo)/10
    edge(b,lo,hi,-.184,z-.365,.106,.207,'jssteel')
    edge(b,lo,hi,y,z-.034,.078,.059,'jssteel')
    for j in range(11):
        x=lo+j*d
        block(b,x,(y-.157)*.5,.073,-y-.145,z-.152,.099,'jsmullion')
        b.rod(a(x,-.193,z-.411),a(x,y+.087,z-.146),.039,'jssteel',7)
        if j<10:
            slab(b,x+.012,x+d-.012,y-.047,-.139,z-.026,z+.008,'atriumtopglass')
        if not HI:continue
        block(b,x,-.204,.083,.126,z-.414,.323,'jssteel')
        for u in [y+.119,-.317]:
            b.cyl(a(x,u),.037,z-.082,.126,'jssteel',10)
            b.cyl(a(x,u),.051,z+.039,.018,'silver',10)
        if 0<j<10:
            b.cyl(a(x,-.399),.087,z-.183,.031,'jssteel',12)
            b.cyl(a(x,-.399),.062,z-.197,.016,'lamp',12)
    if HI:
        for x in (gl+dx*.92,gr-.807):
            b.cyl(a(x,-.626),.209,.57,.473,'jspinth',12,.272)
            b.cyl(a(x,-.626),.283,1.006,.054,'jsbase',14)
            b.cyl(a(x,-.626),.246,1.061,.012,'soil',12)
            for j in range(28):
                t=j*2.399
                h=.651+.283*cos(j*3.14/14)
                w=.416+.116*cos(1.81*j)
                stem=a(x,-.626,1.071)
                tip=a(x+w*cos(t),-.626+w*sin(t),1.084+h*.565)
                mid=a(x+.31*w*cos(t),-.626+.31*w*sin(t),1.078+h*.782)
                rib=a(x+.56*w*cos(t),-.626+.56*w*sin(t),1.068+h*.812)
                for sign in (-1,1):
                    off=(rib[0]+sign*.063*cos(t+a.t+pi/2),rib[1]+sign*.063*sin(t+a.t+pi/2),rib[2]-.061)
                    for tri in ((stem,mid,off),(mid,rib,off),(rib,tip,off)):
                        b.face(tri,('darkleaf','leaf2','leaf5')[j%3])

def stall_axis(index):
    # Follow the western kerb in S1. Sixteen stalls share a gently turning
    # divider at each end. Their existing centre-line is used only locally.
    arc=LineString([(-40.801,-241.74),(-43.67,-256.16),(-44.45,-260.09),
                    (-45.16,-262.18),(-49.76,-274.2),(-51.13,-277.78),
                    (-53.36,-281.61)])
    u=arc.length*index/16
    def pt(d):return arc.interpolate(max(0,min(arc.length,d))).coords[0]
    return Axis(pt(u),angle(pt(u-1.421),pt(u+1.421)))

def parking_shape():
    row=[stall_axis(i) for i in range(17)]
    return Polygon([v(0,-2.73) for v in row]+[v(0,2.73) for v in row[::-1]])

def parked_cars():
    # Approximate occupancy from S1 only. Colours and models are illustrative.
    for i,n in [(0,0),(3,0),(5,2),(14,1)]:
        v=stall_axis(i+.5)
        yield n,(v(0,-.022,.126),v.t+pi/2+.008*(i%5-2),(.961,)*3)

def parked_bikes():
    # Historical group in F9 along the north edge, outside the main walk.
    for j,paint in enumerate(('mattebike','navybike','mattebike','bluebike','greenbike','mattebike')):
        p=a(16.714+.143*j,-11.675-.723*j,.128)
        yield paint,(p,a.t+.195+.039*cos(3.86*j),(.973,)*3)

def seat_furniture(group):
    # Retain the post, seat and bin counts and random draws. The old road
    # standard stands in a stall, and three items overlap the new forecourt.
    path=Axis((-25,-277),angle((-25,-277),(-48,-282)))
    for kind,old,new,t in [
        ('迎宾灯',(-44.62,-266.93),stall_axis(9)(0,-3.18,.004),None),
        ('庭灯',(-22.212,-269.501),path(2.61,1.9,.004),path.t),
        ('座椅',(-25.887,-274.014),path(4.94,2.065,.004),path.t),
        ('果皮箱',(-26.848,-275.749),path(7.08,2.06,.004),path.t)]:
        items=group.get(kind,())
        for i,(pt,yaw,sc) in enumerate(items):
            if dist(pt[:2],old)<.096:
                items[i]=(new,yaw if t is None else t,sc)
                break

def parking(b):
    b.solid(parking_shape(),-.014,.139,'stone','greywalk')
    row=[stall_axis(i) for i in range(17)]
    for j,v in enumerate(row):
        b.block(v(),.081,5.344,.125,.006,'line',v.t)
        if j==16:break
        b.band(v(0,-2.657),row[j+1](0,-2.657),.112,.125,.139,'cement',.009)
        b.band(v(0,2.636),row[j+1](0,2.636),.071,.125,.006,'line',.006)
        if not HI:continue
        q=stall_axis(j+.5)
        for side in (-.742,.742):
            b.block(q(side,-1.897),.579,.136,.125,.107,'jsjoint',q.t)
            b.block(q(side,-1.897),.264,.141,.232,.011,'gold',q.t)

def ground(b):
    # A short paved fan picks up the path in plan.py. All old paths and the
    # roadway through the gate stay in place.
    apron=a.poly((gl-1.23,-.17),(gr+1.49,-.17),(gr+1.49,-10.89),
                 (25.16,-14.55),(22.318,-13.886),(gl-1.23,-10.86))
    b.solid(apron,-.012,.167,'jsbase','jspath')
    extension=a.poly((15.476,-10.426),(20.152,-11.328),(21.615,-13.756),
                     (18.701,-15.989),(16.504,-16.206))
    b.solid(extension,-.013,.139,'jsbase','jspath')
    # Seat the four existing bridge posts where the hardscape meets grass.
    v=Axis((2.797,-255.675),angle((2.797,-255.675),(2.969,-242.873)))
    for x in (3.992,9.852):
        for y in (-2.675,2.675):
            b.block(v(x,y),.532,.532,-.012,.201,'tjgrey',v.t)
    if HI:
        for i in range(1,17):
            b.band(a(gl-1.213,-.603*i),a(gr+1.485,-.603*i),.009,.155,.002,'jsgrout')
        for x in np.arange(gl-.493,gr+1.421,1.212):
            b.band(a(x,-.205),a(x,-10.843),.009,.155,.002,'jsgrout')
        for x in [gl-.549,gr+.715]:
            for j in range(11):
                y=-1.861-j*.714
                block(b,x,y,.173,.704,.155,.009,'jsbase')
                for k in range(7):
                    block(b,x,y+(k-3)*.102,.132,.018,.164,.003,'jsjoint')
    # Light posts at the plaza. The right one is a control point in both views.
    for x,y in [(plan['postX'],plan['postY']),(1.509,-10.816),(gr+.895,-8.331)]:
        h=plan['postH']
        block(b,x,y,.211,.203,-.003,h-.025,'jssteel')
        block(b,x,y,.184,.22,-.004,.653,'jspinth')
        block(b,x,y-.111,.119,.041,.831,h-.976,'lamp')
        block(b,x-.109,y,.037,.119,.831,h-.976,'lamp')
        block(b,x,y,.225,.231,h-.153,.152,'jssteel')
        block(b,x,y,.321,.33,.121,.057,'jsbase')


def crest(b,s,z):
    # Small monochrome relief from the stone in F6. Simplified boat and oars.
    def pt(x,h):return s(x,-.013,z+h)
    def line(x,h,u,v,r=.0021):
        b.rod(pt(x,h),pt(u,v),r,'jsseal',5)
    for r,width in [(.157,.003),(.119,.0026),(.109,.0018)]:
        circle=[pt(r*cos(k*pi/22),r*sin(k*pi/22)) for k in range(44)]
        for k in range(44):b.rod(circle[k-1],circle[k],width,'jsseal',5)
    for k in range(28):
        t=k*pi/14
        line(.133*cos(t),.133*sin(t),.145*cos(t),.145*sin(t),.0028)
    b.face([pt(-.098,-.026),pt(.1,-.026),pt(.061,-.069),pt(-.068,-.069)],'jsseal')
    for i in range(-2,3):
        x=i*.031
        line(x-.018,-.067,x+.025,.061,.004)
        line(x-.029,-.035,x+.018,.002,.003)
        line(x+.023,.048,x+.029,.073,.007)
    line(-.064,-.084,.062,-.084,.003)

def signs(b):
    sx,sy,w,h,z=[plan[k] for k in ('signX','signY','signW','signH','baseH')]
    s=Axis(a(sx,sy),a.t+plan['signAngle'])
    b.block(s(0,.167),.662*w,.283,-.007,z+.037,'jsbase',s.t)
    b.block(s(0,.168),.672*w,.315,z-.047,.042,'jsbronze',s.t)
    b.block(s(0,.13),w,.26,z,h,'trim',s.t)
    b.block(s(0,.144),w+.002,.261,z+h,.012,'jssteel',s.t)
    if HI:crest(b,s,z+.778*h)
    if not bpy:return
    # Use local fonts for the two historical inscriptions only. As with the
    # rest of the scene, their glyphs are converted to mesh before export.
    def font(key,file):
        old=bpy.data.fonts.get(key)
        if old:return old
        path=Path('C:/Windows/Fonts')/file
        if path.exists():
            f=bpy.data.fonts.load(str(path))
            f.name=key
            return f
    kai=font('TJ-CJK-Jishi','simkai.ttf')
    roman=font('TJ-CJK-Jishi-Roman','times.ttf')
    texts=[]
    def letters(body,loc,t,width,height,m,f,depth,label):
        ob=text3('济事楼 · '+label,body,loc,t,1.,m,CENT,depth)
        if not ob:return
        if f:ob.data.font=f
        texts.append((ob,loc,t,width,height))
    x=(sr+gl)*.5
    for ch,cz in zip('济事楼',plan['title']):
        letters(ch,a(x,-.215,cz),a.t,.865,.905,'jsletter',kai,.049,'立面 '+ch)
    letters('同济大学软件学院',s(0,-.009,z+.452*h),s.t,.758*w,.227,'jsink',kai,.006,'院名牌')
    letters('SCHOOL OF SOFTWARE ENGINEERING  TONGJI UNIVERSITY',
            s(0,-.008,z+.207*h),s.t,.765*w,.071,'jsink',roman,.004,'英文')
    bpy.context.view_layer.update()
    for ob,loc,t,ww,hh in texts:
        xs,ys,_=zip(*ob.bound_box)
        if min(max(xs)-min(xs),max(ys)-min(ys))<1.e-5:continue
        kx=ww/(max(xs)-min(xs))
        ky=hh/(max(ys)-min(ys))
        ob.scale=(kx,ky,1.)
        dx=(max(xs)+min(xs))*.5*kx
        ob.location=(loc[0]-dx*cos(t),loc[1]-dx*sin(t),loc[2]-.5*ky*(max(ys)+min(ys)))

def forecourt():
    note={'对照':'F6、F9 照片中的济事楼及原软件学院院名。采用 F1 西南五层、东北四层。高度估算。'}
    b=Body('济事楼 · 西立面与格栅',CENT,note)
    front_walls(b)
    trellis(b)
    b.save()
    b=Body('济事楼 · 幕墙与入口雨棚',CENT,
           {'对照':'F6、F9 的十列玻璃与局部上悬窗。玻璃进深、支架及花盆按照片推绘。'})
    lobby_glass(b)
    b.save()
    b=Body('济事楼 · 院名石与门前铺装',CENT,
           {'对照':'按 F6、F9 的历史学院铭牌推绘。校徽、字形、铺装及灯柱为近似。'})
    ground(b)
    signs(b)
    b.save()
    b=Body('嘉园路 · 济事楼对面停车带',ROAD,
           {'对照':'S1 弧形车位，分格、止轮器及车辆按目视近似。'})
    parking(b)
    b.save()

def photo_camera(cam,i,name,dist):
    from mathutils import Matrix,Vector
    data=pose['views'][str(i)]
    eye=Vector(data['eye'])
    rot=Matrix(data['rotation'])
    ob=cam(str(i)+' 济事楼 · '+name,eye,eye+rot@Vector((0.,0.,-dist)),0,data['lens'])
    if ob:
        ob.rotation_euler=rot.to_euler()
        ob.data.clip_start=.06
        ob.data.shift_x,ob.data.shift_y=data['shift']

def views(cam):
    photo_camera(cam,537,'西立面全景',43.22)
    photo_camera(cam,538,'院名石与题字',17.93)
    cam('539 济事楼 · 玻璃雨棚',a(19.12,-7.885,1.62),a(23.9,-.06,3.716),0,23.3)
    cam('540 济事楼 · 仰看砖墙',a(9.04,-9.176,1.73),a(14.47,-.18,12.516),0,25.5)
    cam('541 济事楼 · 第五层外廊',a(32.9,-8.481,19.14),a(18.41,.028,18.98),0,31.6)
    cam('542 济事楼 · 白色格栅',a(4.87,-12.537,27.18),a(10.42,3.233,20.601),0,25.7)
    cam('543 济事楼 · 门廊连桥',a(-4.8,-5.85,2.055),a(.449,11.192,8.03),0,21.8)
    cam('544 启后门 · 济事楼一侧',(-65.1,-236.4,23.8),(-5.1,-247.4,12.1),0,25.65)
