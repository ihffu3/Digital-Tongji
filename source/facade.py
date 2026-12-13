"""Exterior envelope details assembled in each building's own object."""
from catalog import *
def parapet(b,g,z,h=.48,w=.22,m='silver'):
    if h<.01:return
    for a,d in edges(g,.18):
        b.band(a,d,w,z,h,m,.04,-w/2)
def cap(b,g,z,depth=.24,extend=.25,col='silver',surf='roof',border=True):
    q=safe(g.buffer(extend,join_style=2))
    b.solid(q,z-depth,depth,col,surf)
    if border:parapet(b,q,z,.4,.24,col)
def rooftop(b,g,z,seed=1,kind='school'):
    if g.area<210:return
    rng=random.Random(seed)
    cc,l,w,t=extent(g);axis=Axis(cc,t)
    inner=g.buffer(-1.35)
    if inner.is_empty:return
    n=int(min(7,max(1,g.area/730)))
    occupied=[]
    for j in range(n):
        a=7.1 if j==0 else 4.6 if j%3==0 else 2.8
        d=4.3 if j==0 else 2.45
        h=2.15 if j==0 else 1.05
        for _ in range(30):
            c=axis(rng.uniform(-.44,.44)*l,rng.uniform(-.34,.34)*w)
            p=rect(c,a,d,t)
            if not inner.contains(p) or any(p.distance(k)<1.25 for k in occupied):continue
            occupied.append(p)
            b.block(c,a,d,z,h,'stone' if j==0 else 'metal',t)
            b.block(c,a+.3,d+.3,z+h,.17,'cement' if j==0 else 'silver',t)
            if HI:
                if j:
                    for v in [-.23,.23]:
                        q=shift(c,v*a,t)
                        b.cyl(q,.58,z+h+.17,.13,'graphite',12)
                        b.cyl(q,.24,z+h+.30,.03,'zinc',8)
                else:
                    for v in (-1,1):
                        b.block(shift(c,v*(d*.5+.02),t+pi/2),a*.5,.08,z+.5,.85,'basalt',t)
                    for v in (-1,0,1):b.block(shift(c,v*1.4,t),1.,1.,z+h+.17,.46,'foil',t)
            break
def rooflight(b,c,l,w,t,z,m='greenpane'):
    if l<=0 or w<=0:return
    a=Axis(c,t)
    b.block(c,l+.5,w+.5,z,.34,'zinc',t)
    b.block(c,l,w,z+.34,.21,m,t)
    if HI:
        n=max(2,int(l/1.65))
        for j in range(n+1):
            b.block(a(-l*.5+l*j/n),.1,w+.18,z+.54,.16,'trim',t)
        for j in [-.5,0,.5]:b.block(a(0,w*j),l+.08,.13,z+.54,.15,'silver',t)
def gable(b,c,l,w,t,z,rise=2.55,col='tile',end='ivory'):
    p=Axis(c,t);l=l*.5+.55;w=w*.5+.54
    a,d,e,f=p.pts((-l,-w,z),(l,-w,z),(l,w,z),(-l,w,z));u=p(-l,0,z+rise);v=p(l,0,z+rise)
    b.face([a,d,v,u],col);b.face([u,v,e,f],col)
    b.face([d,e,v],end);b.face([f,a,u],end)
    b.face([a,f,e,d],'shadow')
    b.band(a[:2],d[:2],.25,z-.24,.25,'limestone');b.band(e[:2],f[:2],.25,z-.24,.25,'limestone')
    b.rod(u,v,.16,col,8)
    if HI:
        for r,s in [(a,u),(u,f),(e,v),(v,d)]:b.rod(r,s,.15,'stone',6)
        count=max(2,int(l/1.3))
        for j in range(1,count):
            x=l*(2*j/count-1)
            for si in [-1,1]:b.rod(p(x,si*w,z),p(x,0,z+rise),.035,'umber',4)
def skylight_row(b,c,l,w,t,z,col='pv',n=5):
    a=Axis(c,t)
    for j in range(n):b.block(a(0,(j-(n-1)/2)*w),l,w*.8,z,.18,col,t)
    if HI:
        for x in (-.48,0,.48):b.block(a(l*x,0),.16,w*n,z+.18,.06,'silver',t)
def stairs(b,front,theta,l,depth,height,z=.1,num=None,m='paving'):
    # front is centre of lowest step. theta is the ascent direction.
    n=num or max(2,round(height/.16))
    a=Axis(front,theta)
    for j in range(n):
        b.block(a(depth*(j+.5)/n),depth/n+.005,l,z,(j+1)*height/n,m,theta)
    if HI and n>=5:
        for sign in (-1,1):
            b.rod(a(0,sign*(l/2-.15),z+.87),a(depth,sign*(l/2-.15),z+height+.87),.053,'steel',6)
            for j in range(0,n+1,3):
                b.cyl(a(depth*j/n,sign*(l/2-.15)),.047,z+height*j/n,.89,'metal',6)
def screen(b,a,d,z,h,m='glass',step=1.85,rows=1,fin=.115,depth=.16,frame='trim',offset=.025):
    l=dist(a,d);t=angle(a,d);ax=Axis(a,t)
    if l<.1 or h<.05:return
    n=max(1,round(l/step))
    b.band(a,d,.12,z,h,m,0,offset)
    if HI or step>=1.8:
        for j in range(n+1):
            b.block(ax(l*j/n,-(offset+.05+depth/2)),fin,depth,z,h,frame,t)
    for j in range(rows+1):
        b.band(a,d,.15,z+j*h/rows-.053,.106,frame,.04,offset+.06)
def shell(b,g,z,h,n,wall='stone',style='band',pitch=3.6,seed=1,roof='roof',skip=None):
    g=safe(g);b.solid(g,z,h,wall,roof)
    if n<=0:return
    fh=float(h)/n
    rr=random.Random(seed)
    from housing import dressing
    stable=sum((j+37)*ord(k) for j,k in enumerate(str(seed)))
    panes=['glass','glass2','glass3','glass','glass','glass3','glass4']
    glasslong={'ribbon','research','school','frame','tall','office'}
    for a,d in edges(g,2.3):
        if skip and skip(a,d):continue
        l=dist(a,d);t=angle(a,d);ax=Axis(a,t)
        if style=='curtain':
            screen(b,a,d,z+.25,h-.45,'glass' if l>20 else 'glass2',1.85,n,.103,.24)
            continue
        long=l>max(9,pitch*2.35)
        if style in ('blank','shed'):
            if long:
                b.band(a,d,.17,z+h*.75,1.3,'glass',-1.25,.065)
                for j in range(1,int(l/5)+1):
                    b.block(ax(j*l/max(2,int(l/5)+1),-.13),.23,.30,z,h,'silver',t)
            continue
        if style=='clinic' or style=='hotel':long=l>11
        dorm=style in ('dorm','peng','hotel')
        if style=='slit' and l>10:long=True
        if not long and (l<5 or style in ('research','school','frame','office','tall','dorm','peng') and l<17):
            if l>7.5:
                for dx in (-.85,.85):
                    b.block(ax(l/2+dx,-.07),.63,.17,z+.82,h-1.64,'glass3',t)
            continue
        inset= min(1.1,l*.11)
        count=max(1,round((l-2*inset)/pitch))
        step=(l-2*inset)/count
        wh=fh*(.58 if dorm else .70 if style in ('slit','tall','office') else .61)
        ww=step*(.7 if dorm else .4 if style=='slit' else .59 if style=='clinic' else .76)
        if style in glasslong and long:
            if style in ['school','frame','tall']:
                for j in range(0,count+1,3):
                    x=inset+j*step
                    b.block(ax(x,-.185),.43,.53,z,h,'cement' if style!='tall' else 'sand',t)
            for j in range(n):
                low=z+j*fh+fh*.19
                b.band(a,d,.135,low-.08,wh+.16,'darkglass',-2*inset,.082)
                for k in range(count):
                    x=inset+(k+.5)*step
                    b.block(ax(x,-.164),step-.19,.045,low,wh,rr.choice(panes),t)
                    if HI:
                        b.block(ax(x,-.202),.073,.08,low,wh,'zinc',t)
                        b.block(ax(x-step/2,-.193),.12,.125,low-.10,wh+.2,'metal',t)
                if HI:b.band(a,d,.18,low+wh*.73,.073,'metal',-2*inset,.16)
                b.band(a,d,.43,low-.21,.165,'silver' if style!='research' else 'warm',-inset,.14)
                if style in ('frame','school') and HI:
                    b.band(a,d,.57,low+wh+.32,.14,'zinc',-inset,.19)
            continue
        balcony=dorm and long and (cos(t)>.17 or style=='hotel')
        for k in range(count):
            x=inset+(k+.5)*step
            if balcony:
                b.block(ax(x-step/2,-.485),.22,1.04,z,h,'cement' if style=='dorm' else wall,t)
                if style=='peng' and k%4==3:
                    b.block(ax(x+step/2,-.52),.35,1.1,z,h,wall,t)
            for j in range(n):
                low=z+j*fh
                isdoor=j==0 and k==count//2 and long and l>=18
                height=fh*.77 if isdoor or balcony else wh
                bot=low+(.13 if isdoor or balcony else fh*.19)
                w=(step*.84 if isdoor or balcony else ww)
                b.block(ax(x,-.055),w+.19,.125,bot-.07,height+.14,'graphite',t)
                b.block(ax(x,-.136),w,.05,bot,height,rr.choice(panes),t)
                if dorm and not isdoor:dressing(b,ax,x,bot,w,height,low,True,balcony,503*j+29*k+round(t*10),stable)
                if HI and w>1.45:
                    b.block(ax(x,-.174),.085,.08,bot,height,'trim',t)
                    b.block(ax(x,-.18),w,.075,bot+height*.75,.065,'metal',t)
                if balcony:
                    b.block(ax(x,-.57),step,1.3,low+.08,.18,'limestone',t)
                    b.block(ax(x,-1.13),step-.13,.19,low+.26,.62,'ivory' if style=='peng' else 'cement',t)
                    b.block(ax(x,-1.14),step,.087,low+1.15,.09,'metal',t)
                    if HI:
                        for v in [-.32,0,.32]:b.block(ax(x+v*step,-1.14),.055,.06,low+.87,.33,'metal',t)
                elif HI:b.block(ax(x,-.15),w+.31,.36,bot-.15,.12,'stone' if style!='slit' else 'honey',t)
                if isdoor and not balcony:
                    b.block(ax(x,-1.1),w+1.6,2.4,bot+height+.08,.21,'silver',t)
                    b.block(ax(x,-1.3),w+1.1,2.9,z,.16,'paving',t)
def walkway(b,a,d,w,base,height,kind='glass2'):
    l=dist(a,d);t=angle(a,d);ax=Axis(a,t)
    b.band(a,d,w+.46,base,.56,'basalt')
    b.band(a,d,w,base+.56,height-.62,kind)
    b.band(a,d,w+.63,base+height-.13,.28,'silver')
    for si in [-1,1]:
        for j in range(max(2,round(height/4))):
            b.band(ax(0,si*w/2),ax(l,si*w/2),.38,base+.52+j*(height-.5)/max(2,round(height/4)),.19,'zinc')
        for j in range(int(l/2.2)+1):
            b.block(ax(j*2.2,si*w/2),.135,.33,base+.45,height-.45,'trim',t)
def balustrade(b,a,d,z,h=1.14,m='metal',pitch=2.4):
    if dist(a,d)<.1:return
    b.band(a,d,.11,z+h-.1,.1,m)
    if HI:b.band(a,d,.07,z+h*.48,.068,m)
    k=ceil(dist(a,d)/pitch)
    for j in range(k+1):b.block(lerp(a,d,j/k),.092,.092,z,h-.085,m)
def text3(name,s,loc,theta,size,material,grp,depth=.04,floor=False):
    if not bpy:return
    from mathutils import Matrix
    font=bpy.data.fonts.get('TJ-CJK')
    if not font:
        for f in ['C:/Windows/Fonts/simhei.ttf','C:/Windows/Fonts/msyh.ttc','C:/Windows/Fonts/simsun.ttc']:
            if Path(f).exists():
                font=bpy.data.fonts.load(f);font.name='TJ-CJK';break
    if not font:return
    cv=bpy.data.curves.new(name,'FONT');cv.body=s;cv.font=font;cv.size=size;cv.extrude=depth;cv.align_x='CENTER';cv.align_y='CENTER';cv.resolution_u=3
    ob=bpy.data.objects.new(name,cv)
    ob.rotation_euler=(Matrix.Rotation(theta,4,'Z')@Matrix.Rotation(0 if floor else pi/2,4,'X')).to_euler()
    ob.location=loc;collection(grp).objects.link(ob);cv.materials.append(mat(material))
    return ob
