"""Roof forms read from SG1–SG4. Wall bays, heights and open sides are inferred."""
from catalog import Axis, REG, HI, palette, radians, extent

palette("""
ydred=873e33 ydred2=9c5241 ydhip=dbb398 ydrim=bb795a ydflashing=987164
ydplaster=dacfc0 ydskirt=958c80 ydtrim=c8b99e ydporch=bbafa0 ydpanel=939090
ydgable=494d50 ydback=3b4145 ydseam=6e7374 ydgray=9a9b96 ydsteel=768084
ydlight=dddace ydshutter=69767e ydglass=3c5260
""")

def _window(b,a,x,w,z,h,industrial):
    # Each opening sits on an opaque backing. The walkthrough remains exterior.
    def part(cx,depth,width,thick,bottom,height,col):
        b.block(a(cx,-depth),width,thick,bottom,height,col,a.t)
    part(x,.037,w+.166,.084,z-.078,h+.16,'ydskirt')
    part(x,.084,w,.043,z,h,'ydglass')
    part(x,.116,w+.25,.236,z-.099,.116,'ydtrim' if not industrial else 'silver')
    if not HI:return
    for off in (-w*.5,0.,w*.5):
        part(x+off,.117,.061,.084,z,h,'ydlight')
    for yy in (z,z+h*.723,z+h):
        part(x,.118,w+.036,.085,yy-.036,.072,'ydlight')
    part(x,.145,w+.264,.316,z+h+.04,.107,'ydtrim' if not industrial else 'ydgray')

def _entry(b,a,x,w,floor,industrial):
    h=2.965 if industrial else 2.338
    col='ydgray' if industrial else 'ydskirt'
    b.block(a(x,-.071),w+.27,.152,floor,h+.144,col,a.t)
    b.block(a(x,-.152),w,.075,floor,h,'ydshutter' if industrial else 'graphite',a.t)
    b.block(a(x,-.231),w+.41,.49,floor-.029,.089,'concrete',a.t)
    if not HI:return
    if industrial:
        for i in range(1,18):
            b.block(a(x,-.197),w-.028,.034,floor+i*h/18,.031,'ydsteel',a.t)
        b.block(a(x,-.212),w-.02,.055,floor+.055,.11,'graphite',a.t)
    else:
        for s in (-1,1):
            b.block(a(x+s*w*.25,-.193),w*.462,.034,floor+.706,h-.782,'ydglass',a.t)
            b.cyl(a(x+s*.078,-.266),.015,floor+.882,.43,'silver',6)
            for z in (.904,1.29):
                b.rod(a(x+s*.078,-.199,floor+z),a(x+s*.078,-.265,floor+z),.012,'silver',6)
        b.block(a(x,-.204),.058,.073,floor,h,'ydsteel',a.t)
        b.block(a(x,-.386),w+.52,.836,floor+h+.154,.11,'ydtrim',a.t)
        for s in (-1,1):
            u=x+s*(w*.5+.127)
            b.rod(a(u,-.112,floor+h-.234),a(u,-.69,floor+h+.145),.025,'ydsteel',6)

def _drain(b,a,x,h):
    if not HI:return
    b.cyl(a(x,-.115),.055,.273,h-.528,'ydsteel',8)
    b.rod(a(x,-.115,h-.256),a(x,-.297,h-.08),.055,'ydsteel',8)
    b.rod(a(x,-.115,.284),a(x,-.256,.18),.055,'ydsteel',8)
    for z in (.47,2.46):
        b.block(a(x,-.067),.154,.146,z,.053,'ydgray',a.t)

def _hip(b,a,l,w,eave,high,strip=False):
    # Four slopes with short diagonal hips and a narrow pale ridge.
    X=l/2;Y=w/2;u=X-Y
    pts=[a(-X,-Y,eave),a(X,-Y,eave),a(X,Y,eave),a(-X,Y,eave)]
    left=a(-u,0,high);right=a(u,0,high)
    for face,col in [(pts[:2]+[right,left],'ydred2'),([pts[1],pts[2],right],'ydred'),
                     (pts[2:]+[left,right],'ydred'),([pts[3],pts[0],left],'ydred2')]:
        b.face(face,col)
    b.block(a(),l,w,eave-.134,.134,'ydflashing',a.t)
    b.rod(left,right,.088,'ydhip',8)
    for j,p in enumerate(pts):
        b.rod(p,left if j in (0,3) else right,.078,'ydhip',8)
        b.band(p[:2],pts[(j+1)%4][:2],.099,eave-.126,.137,'ydhip')
    if not HI:return
    # Thin seams are actual sloping rods. Keep them out of the hip caps.
    for side in (-1,1):
        for k in range(1,10):
            f=k/10
            dx=X-Y*f;dy=Y*(1.-f);z=eave+(high-eave)*f+.004
            b.rod(a(-dx,side*dy,z),a(dx,side*dy,z),.014,'ydrim',4)
            b.rod(a(side*dx,-dy,z),a(side*dx,dy,z),.014,'ydrim',4)
        for j in range(-13,14):
            x=j*.986
            f=min(1.,(X-abs(x))/Y)
            b.rod(a(x,side*Y,eave+.008),a(x,side*Y*(1-f),eave+(high-eave)*f+.009),.013,'ydflashing',4)
    if strip:
        # One light transverse interruption on the northern roof, SG1 only.
        for side in (-1,1):
            def v(x,f):return a(x,side*(1.-f)*Y,eave+(high-eave)*f+.031)
            vs=[v(1.53,.025),v(5.41,.025),v(5.41,.969),v(1.53,.969)]
            b.face(vs if side<0 else vs[::-1],'ydpanel' if side<0 else 'ydflashing')
            for j in range(8):
                x=1.57+j*.539
                b.rod(v(x,.027),v(x,.964),.018,'ydgray',5)

def hut(b,a,l,w,h,north=False):
    floor=.152
    eave=h-1.181
    wall_l=l-.717;wall_w=w-.728
    b.block(a(),wall_l+.462,wall_w+.466,-.018,floor+.018,'concrete',a.t)
    b.block(a(),wall_l+.076,wall_w+.078,floor,.388,'ydskirt',a.t)
    b.block(a(),wall_l,wall_w,.525,eave-.648,'ydplaster',a.t)
    b.block(a(),wall_l+.29,wall_w+.28,eave-.289,.162,'ydtrim',a.t)
    for s in (-1,1):
        v=Axis(a(0.,s*wall_w/2),a.t+radians(0 if s<0 else 180))
        bays=9 if wall_l>31 else 8
        pitch=(wall_l-.86)/bays
        for j in range(bays):
            x=(j-(bays-1)*.5)*pitch
            if j==(2 if s<0 else bays-3):
                _entry(b,v,x,1.671,floor,False)
            else:
                _window(b,v,x,min(2.029,pitch-.65),1.011,1.548,False)
            if HI:
                b.block(v(x-pitch*.5,-.018),.074,.069,.542,eave-.826,'ydtrim',v.t)
        for off in (-wall_l*.5+.373,wall_l*.5-.373):
            _drain(b,v,off,eave)
        v=Axis(a(s*wall_l/2,0.),a.t+radians(90 if s>0 else -90))
        for d in (-1,1):
            _window(b,v,d*wall_w*.244,1.413,1.14,1.326,False)
    _hip(b,a,l,w,eave,h-.088,north)

def southeast(b,a):
    # SG3. Only the 24 m outline and three repeating rows are read from
    # imagery. Enclosed depth and the open northwest bay are schematic.
    l=24.1;w=24.;X=l/2
    slab=.157;low=4.01;high=4.738
    b.block(a(),l+.54,w+.52,-.015,slab+.015,'ydporch',a.t)
    b.block(a(0,-3.979),23.314,15.176,slab,.362,'ydskirt',a.t)
    b.block(a(0,-3.979),23.223,15.095,.506,low-.561,'ydgray',a.t)
    for s in (-1,1):
        wall=Axis(a(0.,-3.979+s*15.095/2),a.t+radians(0 if s<0 else 180))
        for j in range(6):
            x=(j-2.5)*3.805
            if s>0 and j in (1,4):_entry(b,wall,x,3.146,slab,True)
            elif s<0 and j==2:_entry(b,wall,x,2.538,slab,True)
            else:_window(b,wall,x,2.757,2.064,1.116,True)
        for j in range(7):
            b.block(wall((j-3)*3.805,-.058),.145,.158,slab,low-slab-.177,'ydsteel',wall.t)
        for dx in (-10.94,10.94):_drain(b,wall,dx,low)
        end=Axis(a(s*11.612,-3.979),a.t+radians(90 if s>0 else -90))
        for j in range(4):
            x=(j-1.5)*3.61
            if j==1 and s==1:_entry(b,end,x,2.747,slab,True)
            else:_window(b,end,x,2.063,2.038,1.09,True)
    for j in range(6):
        x=(j-2.5)*4.585
        b.block(a(x,11.431),.51,.505,slab,.36,'concrete',a.t)
        b.block(a(x,11.431),.211,.211,slab+.318,low-slab-.587,'ydsteel',a.t)
        b.block(a(x,7.532),.177,8.083,low-.399,.249,'ydsteel',a.t)
        for y,d in [(11.431,-1),(3.631,1)]:
            b.rod(a(x,y,low-1.175),a(x,y+1.25*d,low-.349),.069,'ydsteel',6)
    b.block(a(0.,11.431),23.322,.176,low-.559,.24,'graphite',a.t)
    if HI:
        for i in range(-2,3):
            x=i*4.585
            b.block(a(x,7.457),2.11,.211,low-.291,.091,'ydsteel',a.t)
            b.block(a(x,7.457),2.03,.17,low-.303,.036,'lamp',a.t)
        for x in (-7.7,-3.87,.0,3.87,7.7):
            b.block(a(x,7.517),.018,7.893,slab,.005,'ydgray',a.t)
    for row in range(3):
        y=-12.+row*8.
        corner=y+1.793
        # Cross-section runs along local Y. Rising edge and dark low pitch
        # repeat at 8 m intervals. Light flecks stay on the short roof face.
        for y1,z1,y2,z2,col in [(y,low,corner,high,'ydgable'),(corner,high,y+8.,low,'ydback')]:
            b.face([a(-X,y1,z1),a(X,y1,z1),a(X,y2,z2),a(-X,y2,z2)],col)
            if HI:
                for j in range(-11,12):
                    x=j*.999
                    b.rod(a(x,y1,z1+.011),a(x,y2,z2+.011),.017,'ydseam',4)
        for s in (-1,1):
            x=s*(X-.033)
            panel=[a(x,y,low),a(x,corner,high),a(x,y+8.,low)]
            b.face(panel if s<0 else panel[::-1],'ydgray')
            b.block(a(x,y+4),.118,7.983,low-.177,.19,'ydsteel',a.t)
            for f in (y,y+8.):
                b.rod(a(x,f,low),a(x,corner,high),.048,'ydseam',6)
        b.block(a(0,y+4),l-.177,7.971,low-.171,.162,'ydgray',a.t)
        b.block(a(0,corner),l,.115,high-.055,.117,'ydseam',a.t)
        if HI:
            for j in range(-11,12):
                x=j*.999
                def v(dx,dy):
                    return a(x+dx,y+dy,low+dy*(high-low)/1.793+.039)
                b.face([v(-.239,1.213),v(.239,1.213),v(.239,1.653),v(-.239,1.653)],
                       'ydlight' if (j+row)%5 else 'silver')
        b.block(a(0,y),l,.128,low-.178,.203,'ydsteel',a.t)
    b.block(a(0,12.),l,.128,low-.178,.203,'ydsteel',a.t)

def build(b,key):
    r=REG[key]
    c,l,w,t=extent(r.get('main_roof',r['g']))
    a=Axis(c,t)
    if key=='X15':southeast(b,a)
    else:hut(b,a,l,w,r['h'],key=='X10')
    if key=='X11':
        from yard_return import attach
        attach(b)
    b.save()

def views(cam):
    cam('549 测评场 · 红顶院落',(-444.427,638.762,65.764),(-485.663,683.597,2.19),0,32.18)
    cam('550 测评场 · 四坡屋脊',(-461.546,686.936,7.694),(-488.868,692.662,3.336),0,30.253)
    c,_,_,t=extent(REG['X15']['g'])
    a=Axis(c,t)
    cam('551 东南附房 · 三列暗顶',a(24.4,28.64,30.356),a(0.,.9,2.21),0,35.446)
    cam('552 东南附房 · 檐下柱列',a(-14.742,14.81,1.64),a(3.703,7.94,2.135),0,25.942)
