"""Four buildings, two gateways. Reference family F1 with particular use of
site roof plans S1/Y2/11 and the university's photographs. Dimensions estimated."""
from roofs import *
from scatter import oval
palette("""
tjslab=a69e8e tjwall=928c84 tjlight=c3b9a9 tjlight2=bab3a6 tjlight3=b6ab99 tjjoin=968c81
tjcharcoal=55504a tjmetal=655f58 tjedge=cec6b8 tjgrey=8f8980 tjdark=403c3b tjpanel=786f64
tjcasing=383636 tjcell=303d43 tjlintel=827970 tjcell2=455058 tjroof=625851 tjdeck=887569
tjarcade=424242 tjceiling=e0d9c6 tjgild=bba582 tjletter=665641 tjroundglass=597684
tjcloak=767d81 tjrung=a39688 tjbase=69625b steellift=acada8 tjoriel=5e574e
""")
def rail(b,p,q,h,top=1.105,rd='steel',n=6):
    d=dist(p,q);t=angle(p,q);a=Axis(p,t)
    if d<.12:return
    if HI:
        count=math.ceil(d/1.48)
        for j in range(count+1):b.rod(a(d*j/count,0,h),a(d*j/count,0,h+top),.026,rd,6)
        for j in range(n):b.rod(a(0,0,h+(j+.74)*top/(n+.47)),a(d,0,h+(j+.74)*top/(n+.47)),.0115,rd,5)
    b.rod(a(0,0,h+top),a(d,0,h+top),.039,rd,8)
def portal(i,c,t,L,w):
    if i==263926504:
        from qihou_profile import qihou
        return qihou(i,c,t,L,w)
    # The diagonally jointed stones visually merge the two towers into the lintel.
    b=body(i);a=Axis(c,t)
    z=REG[i]['h'];W=L*.5;D=w*.5
    inner=W-5.516
    for side in [-1,1]:
        x=side*(W+inner)/2
        b.block(a(x,0),W-inner,w,.042,z-3.77,'tjlight2',t)
        b.block(a(x,0),W-inner+.037,w+.045,.079,.417,'tjgrey',t)
        for s in [-1,1]:
            if HI:
                for j in range(9):
                    xx=side*(inner+(W-inner)*j/8.)
                    b.block(a(xx,s*(D+.012)),.018,.033,.16,z-(1.-j/8.)*3.794-.179,'tjjoin',t)
            # Projecting stair balconies, floor-by-floor on the enclosed towers.
            if s>0:
                for j in range(1,5):
                    zz=4.117*j
                    b.block(a(x,0),W-inner+.13,2.773,zz+.105,3.196,'tjcell2',t)
                    for j0 in range(4):
                        b.block(a(side*(inner-.072),-.944+.637*j0),.146,.078,zz+.06,3.328,'tjcasing',t)
                    b.block(a(side*(inner-.913),0),1.945,5.914,zz-.219,.295,'tjgrey',t)
                    for y in [-2.915,2.915]:
                        b.block(a(side*(inner-.913),y),1.91,.161,zz+.053,.742,'tjlight2',t)
                        rail(b,a(side*inner,y),a(side*(inner-1.866),y),zz+.81,.398,'steel',3)
                    b.block(a(side*(inner-1.847),0),.155,5.86,zz+.06,.732,'tjlight2',t)
                    rail(b,a(side*(inner-1.852),-2.993),a(side*(inner-1.852),2.993),zz+.81,.397,'steel',3)
                    if HI:
                        for y in [-2.283,2.29]:
                            b.rod(a(side*(inner-.059),y,zz-1.206),a(side*(inner-1.732),y,zz-.214),.089,'tjgrey',8)
                        b.block(a(side*(inner-1.929),0),.014,5.898,zz+.207,.02,'tjjoin',t)
                for j in range(1,5):
                    zz=j*4.116
                    b.block(a(side*(W+.068),0),.141,2.673,zz+.14,3.26,'tjcell',t)
                    b.block(a(side*(W+.147),0),.077,.089,zz+.077,3.39,'zinc',t)
                    b.block(a(side*(W+.151),0),.092,2.711,zz+2.65,.092,'zinc',t)
        for k in range(1,33):
            if not HI:continue
            p=k*.778
            b.block(a(x,0),W-inner+.059,w+.058,p,.017,'tjjoin',t)
        for j in range(17):
            if HI:
                for r in [-1,1]:b.block(a(side*(W if r>0 else inner),(-.5+j/16)*w),.056,.018,.501,z-4.3,'tjjoin',t)
        for r in [-1,1]:
            b.block(a(x,r*(D+.083)),1.851,.106,2.298,.795,'tjedge',t)
            b.block(a(x,r*(D+.135)),1.777,.038,2.34,.71,'porcelain',t)
            text3(REG[i]['name']+' · 石铭',REG[i]['name'][:2],a(x,r*(D+.17),2.694),t if r<0 else t+pi,.613,'tjletter',CENT,.012)
    b.block(c,L,w,z-3.77,3.16,'tjlight2',t)
    b.block(c,L-.7,w-.63,z-.614,.038,'roofgrit',t)
    for s in [-1,1]:
        b.block(a(0,s*(D-.154)),L,.308,z-.623,.623,'tjlight',t)
        b.block(a(s*(W-.154),0),.305,w-.6,z-.623,.623,'tjlight',t)
    for s in [-1,1]:
        # Triangular corner mitres, visible from the pond.
        y=(D+.043)*s
        for v in [-1,1]:
            b.face([a(v*inner,y,z-3.782),a(v*W,y,z-3.782),a(v*W,y,z)],'tjlight' if v*s<0 else 'tjlight3')
            b.rod(a(inner*v,y,z-3.782),a(W*v,y,z),.023,'tjjoin',6)
        for h in range(5):
            b.block(a(0,y),L,.021,z-3.755+.751*h,.016,'tjjoin',t)
        for k in range(-17,18):
            if not HI:continue
            b.block(a(k*L/35,y),.019,.031,z-3.755,3.754,'tjjoin',t)
    for j in range(5):
        y=(-.5+j/4)*(w-1.49)
        b.block(a(0,y),inner*2+.23,.61,z-4.922,1.174,'tjlight3',t)
        b.block(a(0,y),inner*2+.23,.645,z-4.943,.079,'tjlight',t)
    for j in range(7):
        b.block(a(inner*2*(j-3)/7.,0),.345,w-1.88,z-4.231,.484,'tjlight3',t)
    b.block(c,inner*2,w-1.55,z-3.84,.073,'tjlight',t)
    if HI:
        for x in [-.728,-.431,0.,.431,.728]:
            for y in [-.284,.284]:
                b.cyl(a(inner*x,y*w),.112,z-3.917,.097,'lamp',8)
    b.save()


def overframe(b,path,z,depth=5.63,span=3.973,border=2.73,inside=.46):
    # S1 and Y2 both show a see-through white perimeter grille, with solid walkable setback.
    # 'path' follows the facade anticlockwise. The projected side is the right side.
    import shapely.geometry as geom
    lengths=[dist(p,q) for p,q in zip(path,path[1:])]
    points=LineString(path)
    joints=[0.,*np.cumsum(lengths)]
    def at(d,width):
        d=max(.0,min(d,points.length))
        p=points.interpolate(max(0.,d-.527)).coords[0]
        q=points.interpolate(min(points.length,d+.527)).coords[0]
        return shift(points.interpolate(d).coords[0],width,angle(p,q)-pi/2)
    for index in range(5):
        w=border-index*depth/4
        for j,d in enumerate(lengths):
            p=at(joints[j],w)
            q=at(joints[j+1],w)
            b.band(p,q,.196 if index in (0,4) else .132,z+.951,.337 if index in (0,4) else .175,'tjedge',.143)
    count=max(2,round(points.length/span))
    for i in range(count+1):
        d=i*points.length/count
        b.band(at(d,border+.092),at(d,border-depth-.125),.168,z+.723,.235,'tjgrey',.048)
        for u in [-inside,border-depth+.217]:
            b.block(at(d,u),.152,.166,z-.092,.91,'tjedge',angle(at(d,1),at(d,0)))
        if i%2==0 and HI:
            b.rod((*at(d,border-.526),z+.745),(*at(d,-inside),z-.086),.039,'steel',7)
def roofwalk(b,v,p,q,z,width=12.057):
    # Open shade lattice above the connecting wing.
    d=dist(p,q);ax=Axis(p,angle(p,q))
    k=round(d/2.685)
    for i in range(k+1):
        x=d*i/k
        b.block(ax(x,0),.184,width,z+.728,.235,'tjgrey',ax.t)
    for i in range(6):
        y=(-.5+i/5)*width
        b.block(ax(d/2,y),d+.23,.21,z+.953,.266,'tjedge',ax.t)
        if i not in (0,5):continue
        for j in range(1,k,2):
            b.block(ax(d*j/k,y*.77),.147,.147,z,.893,'tjedge',ax.t)
def baywall(b,p,q,h,n,seed=1,mode='admin',z=.137,margin=.68):
    d=dist(p,q);t=angle(p,q);a=Axis(p,t)
    rng=random.Random(seed)
    if d<4.45:return
    w=d-2*margin
    count=max(1,round(w/(3.968 if mode=='admin' else 4.193)))
    step=w/count
    floor=(h-z-.483)/n
    material=['tjcell2','tjcell','glass3','tjcell2','gdeep','glass2','tjcell']
    if mode in ('end','slender'):
        for sign in [-1,1]:
            u=d*.5+sign*min(w*.26,1.134)
            b.block(a(u,-.081),.774,.224,z+.617,n*floor-1.152,'tjcell',t)
            for level in range(n):
                b.block(a(u,-.136),1.262,.369,z+(level+1)*floor-.639,.478,'tjwall',t)
                if HI:b.block(a(u,-.193),.082,.067,z+level*floor+.54,floor-.615,'steel',t)
        return
    if mode=='stair':
        # White parapeted instructional wing. Recessed stair, projecting landings F1/01.
        b.block(a(d*.648,-.043),d*.514,.122,z,h-z-.034,'tjlight',t)
        b.block(a(.3*d,-.111),.124*d,.224,z+.182,h-z-1.885,'tjcell2',t)
        for i in range(1,n):
            b.block(a(.304*d,-.981),.165*d,2.043,z+i*floor,.259,'tjedge',t)
            b.block(a(.304*d,-1.883),.165*d,.236,z+i*floor+.255,.853,'tjslab',t)
            for sign in [-1,1]:
                b.block(a((.304+sign*.081)*d,-.96),.215,1.904,z+i*floor+.243,.853,'tjwall',t)
        for j in range(n):
            zz=z+j*floor+.193
            for frac in [.078,.677,.837]:
                b.block(a(frac*d,-.134),d*(.076 if frac!=.677 else .166),.214,zz,floor-.561,'tjcell2',t)
            if HI:
                for k in range(9):
                    b.block(a(.677*d,-.367),.179*d,.38,zz+k*.359,.069,'tjgrey',t)
        return
    for level in range(n):
        zz=z+level*floor
        top=level==n-1
        # The upper floor of the office wing is set behind a pierced screen.
        if top and mode in ['admin','training'] and d>16.5:
            for k in range(math.ceil(count/3)):
                nc=min(3,count-k*3)
                u=margin+(k*3+.5*nc)*step
                width=nc*step-.923
                b.block(a(u,-.041),width,.102,zz+.046,floor-.74,'tjcasing',t)
                b.block(a(u,-.098),width-.125,.038,zz+.217,floor-1.,'tjcell2',t)
                b.block(a(u,-.133),width-1.191,.117,zz+1.725,.089,'iron',t)
                for j in range(1,nc*3):
                    x=u-width*.5+j*width/(nc*3)
                    b.block(a(x,-.141),.096,.119,zz+.219,floor-1.,'tjcasing',t)
                b.block(a(u,-.269),width+.166,.557,zz-.061,.18,'tjgrey',t)
                if HI:rail(b,a(u-width*.5,-.493),a(u+width*.5,-.493),zz+.12,.968,'tjmetal',4)
            continue
        for j in range(count):
            u=margin+(j+.5)*step
            long=mode in ['admin','teaching'] and level in [0,1] and d>21
            width=step*(.635 if mode=='admin' else .693 if mode=='training' else .764)
            if mode=='training' and j%3!=1:width=step*.547
            base=.822 if not long else .215 if not level else .121
            h1=(floor-base-.668 if not long else floor-base-.126)
            b.block(a(u,-.081),width+.134,.188,zz+base-.113,h1+.215,'tjjoin',t)
            b.block(a(u,-.151),width,.131,zz+base,h1,rng.choice(material),t)
            if HI:
                for k in [-.5,.5]:
                    b.block(a(u+k*width,-.189),.129,.244,zz+base-.026,h1+.066,'tjpanel',t)
                for j2 in [1.,-1.]:
                    b.block(a(u+j2*.148*width,-.231),.069,.076,zz+base,h1,'tjcasing',t)
                for v in [.76,*([.24] if long else [])]:
                    b.block(a(u,-.243),width,.066,zz+base+h1*v,.065,'tjcasing',t)
                b.block(a(u,-.183),width+.239,.383,zz+base-.127,.124,'tjedge',t)
        if mode=='admin' and d>27:
            for i in range(0,count,4):
                b.block(a(margin+i*step,-.188),.344,.431,zz,floor,'tjwall',t)
    b.block(a(d*.5,-.12),d-.084,.273,z,.28,'tjbase',t)
def house(b,p,h,n,mode,seed,exits=(),*,envelope=None):
    if envelope is None:
        b.solid(p,.089,h-.156,'tjwall','tjroof')
        cap(b,p,h,.203,.136,'tjgrey','tjroof',False)
        parapet(b,p,h,.276,.225,'tjlight2')
        rooftop_grid(b,p,h)
    else:
        envelope(b,p,h)
    for j,(s,d) in enumerate(edges(p,3.05)):
        v=dist(s,d)
        style='slender' if v<10.5 else mode
        for point,variant in exits:
            if dist(lerp(s,d,.5),point)<4.36:style=variant
        if style!='skip':baywall(b,s,d,h,n,seed+j,style)
def linked(b,p,q,floor=4.118,levels=3,width=6.676):
    a=Axis(p,angle(p,q));w=width*.5;d=dist(p,q)
    for j in range(1,levels+1):
        h=j*floor
        b.block(a(d/2),d,width,h-.313,.328,'tjgrey',a.t)
        for s in [-1,1]:
            v=(w-.116)*s
            b.block(a(d*.5,v),d,.237,h,.647,'tjslab',a.t)
            if HI:rail(b,a(0,v),a(d,v),h+.642,.513,'steel',3)
        if j==levels:
            b.block(a(d*.5),d+.28,width+.386,h+floor-.307,.351,'tjlight',a.t)
            b.block(a(d*.5),d+.068,width+.115,h+floor+.045,.025,'tjroof',a.t)
    for j in np.arange(3.992,d-.412,5.86):
        for s in [-1,1]:
            b.block(a(j,(w-.773)*s),.489,.489,.1,floor*(levels+1)-.2,'tjlight3',a.t)


roundC=(-280.61,-59.84)
def radius_at(z):return 17.424+.2332*(z-3.939)
def round_hall(b):
    c=roundC;count=84
    def v(t,r,h):return (*shift(c,r,t),h)
    def cup(z,h,m,taper=True,margin=0,rc=0):
        r=radius_at(z) if not rc else rc
        f=radius_at(z+h) if taper else r
        b.cyl(c,r+margin,z,h,m,count,f+margin)
    def stripe(z,h,m,offset=0,rc=0):
        r=radius_at(z) if rc==0 else rc
        r2=r+.2332*h if rc==0 else rc
        for j in range(count):
            p=j*2*pi/count;q=p+2*pi/count
            b.face([v(p,r+offset,z),v(q,r+offset,z),v(q,r2+offset,z+h),v(p,r2+offset,z+h)],m)
    # Floor slabs and granite fascia. The floors behind the stepped skins are real surfaces.
    b.cyl(c,18.241,.077,.31,'tjbase',count)
    b.cyl(c,17.946,.387,.127,'tjlight2',count)
    cup(.514,.069,'tjfloor',False,0,17.321)
    cup(3.972,1.258,'tjgrey',True,.478)
    cup(10.006,.853,'tjgrey',True,.389)
    cup(15.544,1.937,'tjgrey',True,.658)
    for z,h in [(3.972,1.258),(10.006,.853),(15.544,1.937)]:
        off=.687 if z>15 else .506 if z<5 else .429
        for j in range(1,4):stripe(z+j*h/4,.027,'tjjoin',off)
        for j in range(count):
            if not HI:break
            a=j*2*pi/count
            b.rod(v(a,radius_at(z)+off,z),v(a,radius_at(z+h)+off,z+h),.016,'tjjoin',5)
    # Stepped screens: an outer set of sloping panes plus a continuous curved handrail.
    for j,(low,high,rem) in enumerate([(.583,3.972,16.713),(5.23,10.006,0.),(10.859,15.544,0.)]):
        r1=rem if rem else radius_at(low)
        r2=rem if rem else radius_at(high)
        stripe(low,high-low,'tjroundglass',0,rem)
        n=4 if j else 3
        for k in range(n+1):
            f=k/n;h=low+f*(high-low)
            stripe(h-.042,.088,'mullion',.029,rem)
            if HI:stripe(h-.046,.071,'tjmetal',-.025,rem)
        # Mullions, floor curbs and fixing shoes.
        cup(low,.066,'tjfloor',False,.006,r1)
        cup(high-.113,.112,'tjceiling',False,0,r2)
        for k in range(count):
            a=2*pi*k/count;t=a+pi/2
            o=v(a,r1,low);q=v(a,r2,high)
            b.rod(o,q,.086 if k%3 else .114,'mullion',8)
            if not HI:continue
            b.rod(v(a,r1-.076,low),v(a,r2-.076,high),.044,'steelblue',6)
            b.block(shift(c,r1-.081,a),.128,.198,low+.066,.123,'tjbase',t)
            a0=shift(c,r1-.671,a)
            d0=shift(c,r1-.671,a+2*pi/count)
            b.band(a0,d0,1.338,low+.062,.155,'tjslab',.034)
            b.band(a0,d0,1.346,low+.217,.039,'tjlight2',.034)
            if j:
                rail(b,a0,d0,low+.254,.915,'steellift',2)
                for f in [.07,.931]:
                    p=lerp(a0,d0,f)
                    b.block(p,.059,.091,low+.249,.163,'tjmetal',t)
        if HI:
            for k in range(28):
                a=k*pi/14
                p=shift(c,r1-3.346,a);t=a+pi/2
                b.cyl(p,.414,low+.071,high-low-.153,'steellift',32)
                for f in [.09,.29,.5,.71,.91]:
                    b.cyl(p,.419,low+f*(high-low),.021,'tjcharcoal',24)
                b.cyl(p,.487,high-.294,.289,'tjgrey',18)
                b.cyl(p,.46,low+.071,.21,'tjbase',24)
                u=a+pi/28
                for x in [.664,3.088,5.973]:
                    p=shift(c,r1-x,u)
                    b.cyl(p,.131,high-.168,.072,'graphite',12)
                    b.cyl(p,.104,high-.177,.061,'tjdown',12)
                for y in [.47,1.27,3.29,5.35,7.41]:
                    p=shift(c,r1-y,a)
                    d=shift(c,r1-y,a+pi/14)
                    b.band(p,d,.023,low+.066,.004,'tjmetal',.021)
                for add in (0.,pi/28):
                    u=a+add
                    p=shift(c,9.,u);q=shift(c,r1-.676,u)
                    b.band(p,q,.022,low+.066,.004,'tjgrey',.142)
                    b.band(p,q,.21 if k%2 else .453,high-.181,.115,'graphite',.472)
                    b.band(p,q,.052,high-.205,.026,'tjgild' if add else 'tjcasing',.323)
                if j:
                    b.block(shift(c,9.484,a),1.428,.19,low+.062,3.042,'tjwall',t)
                    b.block(shift(c,9.59,a),1.037,.049,low+.217,2.72,'tjdark' if k%4==0 else 'tjpanel',t)
        # Unsurveyed central rooms are deliberately kept closed.
        b.cyl(c,9.148,low+.063,high-low-.114,'tjslab',56)
    # Slender drum and the suspended outer aluminium cap are concentric but separated.
    b.cyl(c,17.197,17.481,2.482,'tjcell',count)
    for k in range(28):
        t=k*pi/14
        b.cyl(shift(c,18.49,t),.201,17.481,2.564,'tjedge',12)
        b.band(shift(c,17.24,t),shift(c,22.897,t),.213,19.586,.344,'tjlight2')
    b.cyl(c,23.062,19.919,.497,'tjgrey',count,23.449)
    b.cyl(c,23.604,20.416,.219,'tjedge',count)
    b.cyl(c,21.683,20.635,.063,'tjdeck',count)
    b.solid(ring(c,21.498,.54,84),20.697,.398,'tjlight','tjedge',False)
    b.solid(ring(c,13.522,.678,84),20.697,.561,'tjlight','tjedge',False)
    b.cyl(c,12.927,20.697,.037,'tjroof',count)
    for k in range(14):
        t=k*pi/7+.078
        b.band(shift(c,13.121,t),shift(c,21.37,t),.339,20.724,.338,'tjedge')
        if HI:
            b.band(shift(c,12.887,t),shift(c,21.386,t),.175,20.838,.239,'tjedge')
            b.band(shift(c,3.116,t),shift(c,12.98,t),.06,20.735,.013,'tjdeck')
    for i in range(3):
        for v0 in [2,4]:
            vent(b,shift(c,9.516,(v0+i*.166)),(v0+i*.166)+pi/2,20.74,1.156,.89,.981,False)
palette('tjfloor=d4c8b6 tjdown=f8edcd')
def frontstairs(b,ground,d,top=3.84,width=6.04):
    t=angle(ground,d)
    L=dist(ground,d);a=Axis(ground,t)
    n=math.ceil((top-.12)/.157)
    for j in range(n):
        zz=.121+(top-.121)*(j+1)/n
        b.block(a(L*(j+.5)/n,0),L/n+.004,width,.107,zz-.107,'tjlight2',t)
    for s in [-1,1]:
        y=s*width*.5
        b.face([a(0,y,.106),a(L,y,.106),a(L,y,top+.134),a(0,y,.259)],'tjslab')
        b.rod(a(0,y,.265),a(L,y,top+.203),.093,'tjedge',8)
        b.rod(a(-.196,y,1.22),a(L,y,top+1.198),.044,'steel',8)
        for j in range(7):
            x=(.04+.151*j)*L
            b.cyl(a(x,y),.023,.201+(top-.121)*x/L,1.036,'steel',6)
            if HI and j:
                b.rod(a(0,y,.193+j*.151),a(L,y,top+.127+j*.151),.016,'steellift',6)
    if HI:
        for j in range(n):
            b.block(a(L*j/n,0),.055,width-.127,.122+(top-.121)*(j+1)/n,.011,'tjpanel',t)


def tongxin():
    b=body(263913988)
    south=[(-268.,-78.4),(-256.,-87.21),(-249.12,-92.48),(-242.48,-94.61),(-236.412,-95.319),(-175.,-95.431)]
    inner=[(-174.95,-71.77),(-234.8,-71.6),(-241.07,-70.01),(-256.,-58.134),(-261.,-54.22)]
    southg=Polygon(south+inner)
    north=[(-264.38,-26.26),(-238.6,-45.61),(-228.8,-47.7),(-180.6,-47.7),(-180.7,-37.77),(-178.62,-37.77)]
    northern=[(-178.66,-27.67),(-226.62,-27.55),(-231.835,-26.79),(-235.843,-23.923),(-253.57,-8.413)]
    northg=Polygon(north+northern)
    house(b,northg,16.941,4,'training',11,[((-258.9,-17.29),'stair')])
    house(b,southg,21.,5,'admin',13,[((-175,-83.5),'slender')])
    overframe(b,south,21.0,6.689,3.583,2.554)
    overframe(b,inner,21.0,5.28,3.585,1.181)
    overframe(b,northern,16.941,7.615,3.729,3.237)
    roofwalk(b,None,(-188.192,-83.459),(-174.91,-83.459),21.,27.73)
    roofwalk(b,None,(-263.66,-65.37),(-251.28,-74.94),21.,24.5)
    # Curved west end, connected upper circulation and exterior stairs on the south lawn.
    linked(b,(-261.89,-40.14),(-253.344,-31.665),3.996,3,6.46)
    linked(b,(-195.62,-45.54),(-195.62,-73.86),4.112,3,9.747)
    b.cyl((-198.09,-59.913),7.935,3.834,12.578,'tjcell',48)
    for j in range(4):
        b.cyl((-198.09,-59.913),8.017,4.101+j*4.092,.375,'tjlight',48)
    for j in range(34):
        b.cyl(shift((-198.09,-59.913),7.963,j*pi/17),.083,4.1,12.375,'metal',7)
    for j in [0,1]:
        c=((-200.91,-34.139),(-206.882,-78.63))[j];h=[16.941,21.][j]
        b.block(c,11.33,8.683,h,1.854,'tjwall',0.)
        b.block(c,11.89,9.204,h+1.854,.267,'tjedge')
        b.block(c,11.31,8.671,h+2.121,.054,'tjroof')
        if j==0:
            for k in range(4):
                p=(c[0]-3.537+k*2.346,c[1])
                b.cyl(p,.839,h+2.14,2.531,'steellift',14)
                b.cyl(p,.905,h+4.599,.143,'tjedge',14)
                b.cyl(p,.692,h+4.742,.01,'tjbase',14)
    for j in range(4):
        vent(b,(-240+j*6.37,-79.431),0,21.021,5.881,2.842,1.68)
        b.block((-238+j*6.37,-82.31),6.5,1.3,21.04,.518,'tjgrey')
    for j in range(3):b.block((-218.,-84.09+j*.526),62.,.313,21.14,.24,'tjpanel')
    # Low pair of bridges to the inner face of the ceremonial portal.
    linked(b,(-177.944,-83.276),(-171.812,-83.207),4.112,3,6.74)
    p=(-245.415,-93.946);q=(-251.812,-90.714)
    ax=Axis(lerp(p,q,.5),radians(-26.846))
    b.block(ax(0,-1.93),10.119,6.91,.109,3.982,'tjslab',ax.t)
    b.block(ax(0,-1.93),10.687,7.23,4.091,.184,'tjlight',ax.t)
    frontstairs(b,ax(-15.2,-2.26),ax(-4.713,-2.26),4.273,5.794)
    screen(b,ax(-4.28,-.61),ax(4.28,-.61),4.277,4.21,'tjcell',1.43,1,.156,.224,'tjmetal',.11)
    b.block(ax(0,-.678),8.163,.324,8.49,3.784,'tjlight',ax.t)
    b.block(ax(0,-.948),4.736,1.25,7.38,.124,'tjmetal',ax.t)
    for s in (-1,1):
        b.block(ax(1.21*s,-.881),2.347,.132,4.276,2.985,'tjroundglass',ax.t)
        for j in [0.,1.15,2.33]:
            b.block(ax(s*j,-1.),.046,.118,4.276,3.102,'tjmetal',ax.t)
        for j in [.209,.945,1.337,2.209]:
            b.block(ax(s*j,-1.117),.033,.039,5.116,1.103,'silver',ax.t)
            for h in [5.219,6.098]:b.block(ax(s*j,-1.019),.043,.201,h,.031,'silver',ax.t)
    for x in range(-3,4):
        b.block(ax(x,-.87),.075,.094,7.4,.987,'tjmetal',ax.t)
    for j in [-1,1]:b.block(ax(4.394*j,-1.02),.674,3.63,4.275,8.128,'tjcharcoal',ax.t)
    b.block(ax(0,-.993),9.409,3.721,12.228,.893,'tjpanel',ax.t)
    rail(b,ax(-5.147,-5.139),ax(5.197,-5.139),4.275)
    round_hall(b)
    b.save()
def jishi():
    b=body(135405205)
    outer=[(-13.54,-253.813),(-12.62,-304.413),(-10.14,-313.672),(-4.8,-324.126),(9.183,-338.412),(53.41,-372.33)]
    inner=[(67.626,-355.114),(13.14,-310.371),(9.231,-301.304),(9.965,-269.683),(10.612,-253.931)]
    north=[(9.38,-269.761),(30.413,-270.611),(30.223,-287.081),(34.17,-296.631),(41.03,-305.67),(61.11,-321.2),
           (75.37,-305.04),(58.612,-290.44),(55.66,-285.214),(55.68,-255.4),(9.374,-253.857)]
    # The upper hall is carried clear of the plaza at the southeast tip. Stop the lower wing behind it.
    ax=Axis((60.474,-363.724),radians(-38.04))
    cut=ax.r(4.956,0,24.,36.)
    south=Polygon(outer+inner)-cut
    innerg=Polygon(north)
    from jishi_front import envelope, forecourt
    # Both front returns are cut into the shell, without the generic baywall.
    omit=[(lerp(outer[0],p,.5),'skip') for p in (outer[1],inner[-1])]
    house(b,south,21.,5,'training',5,omit,envelope=envelope)
    house(b,innerg,16.921,4,'teaching',40,[((68.228,-313.),'stair')])
    overframe(b,outer[1:],21.,5.713,4.15,2.72)
    overframe(b,inner[:4],21.,5.164,3.643,1.826)
    overframe(b,north[7:11],16.921,4.326,5.553,.761)
    overframe(b,north[6:9],16.921,4.326,5.553,.761)
    overframe(b,north[4:6],16.921,4.015,3.891,.87)
    forecourt()
    roofwalk(b,None,ax(-16.51,0),ax(2.,0),21.,26.7)
    linked(b,(2.797,-255.675),(2.969,-242.873),4.11,3,6.896)
    linked(b,(39.959,-334.175),(61.681,-307.71),4.221,3,7.89)
    t=ax.t
    b.block(ax(-1.116,0),13.754,22.62,5.084,15.994,'tjwall',t)
    for k in [-1,1]:
        # Cross-splayed piloti below the overhanging lecture room.
        for s in [-1,1]:
            b.rod(ax(1.773+s*.689,k*7.19,.114),ax(1.337+s*2.635,k*8.91,5.33),.492,'silver',20,.59)
            b.cyl(ax(1.773+s*.689,k*7.19),.585,.1,.319,'tjbase',14)
        b.block(ax(-.91,k*11.87),16.67,1.329,4.872,16.654,'tjlight2',t)
        b.block(ax(-.61,k*12.569),15.911,.113,7.228,11.457,'tjcell',t)
        for j in range(13):
            b.block(ax(-8.34+j*1.284,k*12.776),.197,.579,7.1,11.837,'tjedge',t)
    b.block(ax(-.571,0),15.897,24.882,5.024,.551,'tjgrey',t)
    b.block(ax(6.49,0),1.79,22.691,5.579,12.741,'tjpanel',t)
    screen(b,ax(7.389,10.959),ax(7.389,-10.959),5.861,12.234,'tjcell2',1.7,5,.162,.176,'tjmetal',-.135)
    b.block(ax(5.389,0),4.448,22.63,17.984,3.517,'tjgrey',t)
    b.block(ax(2.046,0),13.766,26.677,21.47,.489,'tjlight',t)
    b.block(ax(2.096,0),13.108,25.721,21.96,.058,'tjdeck',t)
    for j in range(15):
        b.block(ax(7.644,j*1.44-10.08),.177,.112,5.313,12.819,'tjedge',t)
    for j in range(5):b.block(ax(7.613,0),.175,21.436,6.199+j*2.718,.116,'tjmetal',t)
    a=Axis((-10.112,-304.07),radians(3.121))
    b.block(a(),8.664,9.443,21.05,2.328,'tjwall',a.t)
    b.block(a(),8.753,9.524,23.378,.195,'tjdeck',a.t)
    for j in range(3):
        vent(b,(2.793,-277.648-j*6.546),pi/2,21.049,5.244,2.367,1.324)
        fan(b,(-4.7,-277.141-5.34*j),21.047)
    for j in range(3):vent(b,(43.098,-272.528-4.775*j),pi/2,16.935,3.941,2.,1.392)
    b.solid(circ((19.53,-279.1),6.892),.04,.178,'tjlight2','paving')
    b.solid(ring((19.53,-279.1),4.511,.928),.218,.418,'tjwall','tjlight')
    b.cyl((19.53,-279.1),3.636,.214,.142,'darklawn',36)
    b.cyl((19.53,-279.1),1.044,.324,.517,'tjgrey',32)
    b.save()


def hall_front(b,p,q,h,kind):
    # Face a complete glass entrance with the pierced stone screen and external sunshade.
    L=dist(p,q);a=Axis(p,angle(p,q));t=a.t
    l=1.568;r=L-1.569;w=r-l
    n=max(6,round(w/1.743))
    fh=(h-5.811)/9
    b.block(a(L*.5,-.287),w+.818,.71,1.943,h-4.01,'tjcell',t)
    for j in range(n):
        x=l+w*(j+.5)/n
        for k in range(9):
            b.block(a(x,-.658),w/n-.026,.071,1.943+k*fh,fh-.028,['tjcell2','tjcell','glass3','tjcell2','tjcell','gdeep'][((j//2)+k//3)%6],t)
        b.block(a(x-.5*w/n,-.806),.106,.322,1.898,h-5.106,'tjmetal',t)
        if HI:b.block(a(x-.5*w/n,-.986),.066,.076,1.898,h-5.106,'tjedge',t)
    for j in range(10):
        b.block(a(L*.5,-.818),w+.167,.274,1.948+fh*j,.146,'tjgrey',t)
        if HI and j>=3:
            b.block(a(L*.5,-1.096),w+.23,.798,1.88+fh*j,.102,'tjedge',t)
    for j in range(0,n+1,2):
        b.block(a(l+w*j/n,-1.061),.109,.263,1.966+3*fh,6.11*fh,'tjmetal',t)
    for s in [-1,1]:
        x=1.041 if s<0 else L-1.041
        b.block(a(x,-.411),1.749,1.886,1.886,h-2.208,'tjlight2',t)
        for j in range(14):b.block(a(x,-1.358),1.763,.015,2.37+j*1.15,.016,'tjjoin',t)
        for j in range(1,3):
            b.block(a(x-.879+j*.588,-1.353),.012,.025,1.925,h-5.531,'tjjoin',t)
    b.block(a(L*.5,-.553),L,1.96,h-3.804,3.804,'tjslab',t)
    b.block(a(L*.5,-.548),L,2.051,h-.026,.142,'tjlight2',t)
    # Thin vertical slots along the top parapet visible in both F1/04 and G4/02.
    for j in range(n):
        x=l+w*(j+.5)/n
        b.block(a(x,-1.539),.092,.042,h-2.748,1.438,'tjedge',t)
        b.block(a(x,-1.558),.054,.035,h-2.748,1.426,'tjjoin',t)
    overframe(b,[a(.21,-.881),a(L-.21,-.881)],h,5.878,2.867,.839,.51)
    # Width of the stair is governed by the bay rather than the full width.
    width=min(14.6,w-.821)
    stairs(b,a(L*.5,-7.371),t+pi/2,width,4.728,1.795,.1,12,'tjlight')
    for s in [-1,1]:
        x=L/2+s*width*.5
        b.block(a(x,-2.652),.702,2.641,.119,2.308,'tjlight3',t)
        b.rod(a(x,-7.49,.852),a(x,-2.511,2.436),.17,'tjedge',6)
        for j in range(6):b.block(a(x,-7.04+j*.782),.254,.816,.116,.597+j*.286,'tjwall',t)
    for j in [-1,1]:
        x=L*.5+j*1.161
        b.block(a(x,-.998),2.13,.151,1.895,2.908,'glass2',t)
        for k in [-1,0,1]:b.block(a(x+1.056*k,-1.084),.067,.062,1.895,2.918,'steellift',t)
        for k in [-1,1]:b.cyl(a(x+k*.148,-1.178),.026,2.527,1.146,'metal',8)
    b.block(a(L*.5,-1.272),7.417,2.471,4.851,.191,'tjgrey',t)
    b.block(a(L*.5,-1.364),7.522,2.539,5.042,.073,'tjedge',t)
    if kind: text3('校前区 · '+kind,kind,a(1.021,-1.411,4.116),t,.402,'tjletter',CENT,.017)
def symposium(i):
    first=i==263925946
    b=body(i)
    g=poly(i).simplify(.486);h=REG[i]['h']
    # Raised 1.9 m entrance terrace. The side terraces are recessed and accessible by stairs.
    podium=g.buffer(3.321,join_style=2)
    b.solid(podium,.101,1.705,'tjbase','tjfloor')
    b.solid(podium.buffer(.081,join_style=2),1.806,.089,'tjlight2','paving')
    b.solid(g,1.895,h-2.044,'tjwall','tjroof')
    cap(b,g,h,.25,.153,'tjgrey','tjroof',False);parapet(b,g,h,.373,.243,'tjlight2')
    rooftop_grid(b,g,h,None,4.11)
    for j,(p,q) in enumerate(edges(g,5.16)):
        x,y=lerp(p,q,.5);t=angle(p,q);l=dist(p,q);a=Axis(p,t)
        # Exact edges picked on the two original polygons, not on fitted rectangles.
        if first:
            if x>-113 and y<-87:continue
            if -117.6<x<-112 and y<-80:
                hall_front(b,p,q,h,'同德楼'); continue
            if x<-127 and l>35:
                for k in range(10):
                    u=.246*l+(k+.5)*2.293
                    for r in range(4):b.block(a(u,-.072),.656,.197,2.438+4.046*r,2.272,'tjcell2',t)
                continue
            if x>-91 and y<-64:
                for level in range(4):
                    for k in range(13):
                        u=2.49+k*2.376
                        zz=2.384+level*3.998
                        for v in [-.412,.412]:
                            b.block(a(u+v,-.14),.681,.311,zz,2.64,'tjcell',t)
                            if HI:b.block(a(u+v,-.275),.831,.188,zz+1.964,.072,'tjmetal',t)
                continue
        else:
            if x<-16 and -165<y<-135 or x<-22 and y<-149:continue
            if x<-13 and y<-166:
                for level in range(4):
                    for k in range(max(3,int(l/3))):
                        u=1.773+k*2.71
                        for v in [-.55,.35]:b.block(a(u+v,-.085),.617,.235,3.283+level*4.361,2.46,'tjcell',t)
                continue
        if l>=9.31:baywall(b,p,q,h,4,1347+j,'training',1.895)
        elif l>=5.761:baywall(b,p,q,h,4,1515+j,'slender',1.895)
    if first:
        hall_front(b,(-110.092,-93.675),(-86.1,-100.86),h,'')
        linked(b,(-145.311,-83.241),(-130.741,-83.108),4.117,3,6.215)
        linked(b,(-125.08,-51.798),(-100.067,-57.831),4.148,3,4.69)
        b.block((-128.041,-72.001),7.987,4.12,h-.034,2.015,'tjwall')
        b.block((-128.041,-72.001),8.108,4.345,h+1.981,.253,'tjedge')
        a=Axis((-92.2,-83.971),radians(-17.43))
        for k in range(2):
            vent(b,a(-4.2+7.05*k,2.001),a.t,h+.015,6.624,2.297,1.88)
            b.block(a(-4.9+7.03*k,4.558),7.53,1.328,h+.026,.962,'tjgrey',a.t)
        for k in range(3):b.block(a(-2.437+k*.652,-1.313),.456,8.9,h+.039,.526,'flashed',a.t)
        b.block(a(1.047,12.235),36.,.608,h+.047,.719,'tjlight',a.t)
        overframe(b,[(-107.671,-74.901),(-111.392,-93.953)],h,4.578,2.849,.381)
        overframe(b,[(-85.631,-99.702),(-77.361,-79.986)],h,4.578,2.835,.539)
        b.cyl((-84.113,-61.11),.665,h+.018,.461,'tjedge',16)
        stairs(b,(-75.23,-83.58),radians(158),8.338,4.231,1.795,.1)
    else:
        # The west wall consists of two separate halls. The central roof is a long glass strip.
        hall_front(b,(-44.55,-133.641),(-29.911,-154.576),h,'济人楼')
        hall_front(b,(-29.983,-154.517),(-19.662,-176.276),h,'')
        a=Axis((-1.228,-156.689),radians(27.61))
        b.block(a(-6.26,0),29.28,24.115,h+.018,.104,'tjdeck',a.t)
        rooflight(b,a(-4.,0),17.256,21.187,a.t,h+.212,'tjcell2')
        for s in [-1,1]:
            b.block(a(s*10.614-2.,.137),.521,22.703,h+.122,.401,'tjlight2',a.t)
            b.block(a(-2.75,s*10.421),22.496,.514,h+.122,.419,'tjlight2',a.t)
            b.block(a(-15.11,s*4.69),3.092,4.267,h+.124,.534,'tjlight2',a.t)
        b.block((-14.86,-127.135),26.746,.481,h+.101,.547,'tjlight2',radians(-50.148))
        vent(b,(-23.26,-131.062),radians(34),h+.018,11.848,2.721,1.94)
        vent(b,(-20.635,-126.328),radians(124),h+.018,7.86,2.41,1.843)
        for p in [(-8.949,-123.53),(-5.13,-115.694),(3.185,-130.521)]:fan(b,p,h+.018,.578)
        # Lower roof over the conference foyer. Plant wells at the east end and along its rear.
        ax=Axis((22.147,-186.719),radians(-1.4))
        b.block(ax(),46.632,23.644,h,.148,'tjdeck',ax.t)
        for y in [-11.337,11.337]:b.block(ax(0,y),46.12,.629,h+.148,.673,'tjlight2',ax.t)
        b.block(ax(17.283,0),9.496,12.62,h+.148,1.696,'tjwall',ax.t)
        b.block(ax(17.283,0),9.66,12.837,h+1.844,.118,'tjgrey',ax.t)
        for k in range(2):
            vent(b,ax(9.568,-2.6+k*4.828),ax.t,h+.148,4.623,2.127,1.431)
            vent(b,ax(17.128,1.818*k-1.157),ax.t,h+1.968,6.329,1.423,1.131,False)
        for j in range(4):b.block(ax(1.521,-2.728+j*.5),13.875,.344,h+.157,.406,'silver',ax.t)
        linked(b,(2.96,-199.78),(3.07,-214.942),4.109,3,6.582)
        stairs(b,(15.14,-208.12),pi/2,9.71,4.265,1.795,.1)
    b.save()
if __name__=='__main__':
    tongxin();jishi()
    for i in [135405204,263925946]:symposium(i)
    print(stats)
