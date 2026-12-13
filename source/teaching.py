"""Jiading classroom exteriors. The evidence key is in references.tsv.
Independent roof masses and frame rhythms read from the two oblique images
JT1, Y2/11 and S1. Facade reveal and planter details are illustrative.
"""
from facade import *
from roofs import rooftop_grid,vent
from atria import Room,HALLS
A,B,C,D,E,F,G,H=TEACH_IDS
palette("""
tuash=cac8bf tufascia=d6d2c7 tuftile=cbc9c0 tuseam=96928d tulime=e0ddd1
tupewter=9e9d94 tualu=a8aaa4 tuwhite=ddded6 tucement=9c9e99 tutrim=777c7a
tubase=625f58 tutint=43515a tuglass=465b66 tuglass2=355160 tuglass3=5e747b
tusilver=8a948f tufin=adb5b6 tuvent=354045 tublind=929585 tublind2=b4b09b
tunit=292f33 tuchalk=dde4dd turoof=414247 turoof2=4b4f50 tugrt=252d31
tuorange=ce6636 tubrick=bc542c tusienna=c2754f tupanel=bd6941 tudark=503931
turod=7f8c8b tuteal=638891 tuamber=c79a63 tuceiling=655448 tuwindow=293e48
tuwood=ba8456 tutop=ccd0cd tuhue=59727d tunight=353e42 tujoin=b68e72
""")
def tilebox(b,p,q,z,h,offset=.01,deep=.06,m='tufascia',mod=1.22):
    length=dist(p,q)
    if length<.14:return
    a=Axis(p,angle(p,q))
    b.block(a(length/2,-offset-deep/2),length,deep,z,h,m,a.t)
    if not HI:return
    front=-offset-deep
    def plane(x,x1,bottom,top):
        b.face([a(x,front-.002,bottom),a(x1,front-.002,bottom),a(x1,front-.002,top),a(x,front-.002,top)],'tuseam')
    for x in np.linspace(0,length,max(2,round(length/mod)+1))[1:-1]:
        plane(x-.007,x+.007,z,z+h)
    for zz in np.linspace(0,h,max(2,round(h/.725)+1))[1:-1]:
        plane(0,length,z+zz-.007,z+zz+.007)
def plateglass(b,a,x,l,z,h,idx,tall=False):
    # Glass at a setback. Each bay has a narrow side light and ventilation sash.
    mat=['tuglass','tuglass2','tuwindow','tuglass3','tuglass2','tuglass'][idx%6]
    b.block(a(x,-.034),l,.079,z,h,mat,a.t)
    if not HI:return
    d=min(.85,.245*l)
    lower=.263*h
    upper=.785*h
    x0=x-l/2;x1=x+l/2
    for v in [x0+.036,x1-.036]:
        b.block(a(v,-.10),.074,.136,z,h,'tualu',a.t)
    for v in [z+.041,z+h-.041]:
        b.block(a(x,-.116),l,.119,v-.041,.081,'tualu',a.t)
    if l>2.0:
        for s in [-1,1]:
            e=x+s*(l/2-d)
            b.block(a(e,-.118),.068,.134,z,h,'tuwhite',a.t)
            b.block(a(e+s*d/2,-.132),d,.098,z+upper,.052,'tutrim',a.t)
            if idx%9==3:
                # Slightly tipped open sash at a small proportion of the top lights.
                d0=e if s==1 else e-d
                b.face([a(d0,-.22,z+upper),a(d0+d,-.22,z+upper),a(d0+d,-.119,z+h),a(d0,-.119,z+h)],'tuglass')
                b.block(a(e+s*d*.5,-.226),d,.048,z+upper,.062,'tuwhite',a.t)
    else:b.block(a(x,-.108),.059,.072,z,h,'tualu',a.t)
    b.block(a(x,-.126),l,.092,z+lower,.061,'tuwhite',a.t)
    if l>2.12 and idx%7 in [2,5]:
        # Warm blinds are inside the frames and hang independently.
        hh=h*(.24 if idx%7==2 else .514)
        b.block(a(x,-.079),l-2*d-.052,.013,z+h-.055-hh,hh,'tublind' if idx%3 else 'tublind2',a.t)
        b.block(a(x,-.092),l-2*d-.027,.025,z+h-.075-hh,.027,'tutrim',a.t)
        if tall:
            for j in range(1,7):b.block(a(x,-.09),l-2*d-.041,.008,z+h-.051-j*hh/7,.008,'tupewter',a.t)
    if tall and idx%3!=1:
        b.block(a(x0+.115,-.167),.056,.038,z+lower+.11,.24,'tutrim',a.t)
def entry(b,a,x0,l,z,h):
    x=x0+l/2
    b.block(a(x,-.103),l,.15,z,h,'tuglass2',a.t)
    b.block(a(x,-.6),l+.54,1.39,.114,.128,'tuash',a.t)
    for j in range(5):
        b.block(a(x0+l*j/4,-.213),.065,.12,.237,h-.09,'tuwhite',a.t)
    b.block(a(x,-.21),l+.102,.15,2.647,.116,'tuwhite',a.t)
    b.block(a(x,-.866),l+.621,1.926,3.177,.081,'tupewter',a.t)
    for v in [-1,1]:
        b.rod(a(x+v*l*.347,-.321,3.967),a(x+v*l*.347,-1.617,3.256),.023,'steel')
        b.rod(a(x+.12*v,-.317,.855),a(x+.12*v,-.317,1.717),.021,'steel')
        for zz in [1.004,1.556]:b.rod(a(x+.12*v,-.21,zz),a(x+.12*v,-.32,zz),.017,'steel')
def classrooms(b,p,q,h,rows=4,bays=None,seed=0,gate=-1,pairs=True,void=None):
    # JT3 shows almost floor-height panes divided in triplets and paired
    # concrete piers. Compare with JT1 where the top row has narrower lights.
    a=Axis(p,angle(p,q));length=dist(p,q)
    if length<2.18:return
    low=.14
    width0=min(1.711,max(.619,.032*length))
    avail=length-2*width0
    n=bays if bays else max(1,round(avail/4.013))
    step=avail/n;fh=(h-.763)/rows
    if void:
        x0=width0+void[0]*step;x1=width0+void[1]*step
        for x,l in [(0,x0),(x1,length-x1)]:
            b.block(a(x+l*.5,-.148),l,.282,low,.475,'tubase',a.t)
    else:b.block(a(length*.5,-.148),length,.282,low,.475,'tubase',a.t)
    b.block(a(length*.5,-.202),length,.404,h-.617,.621,'tufascia',a.t)
    tilebox(b,a(0,0),a(width0,0),low,h-low,.013,.369,'tuftile',1.051)
    tilebox(b,a(length-width0,0),a(length,0),low,h-low,.013,.369,'tuftile',1.051)
    for j in range(n+1):
        x=width0+step*j
        w=.346 if not pairs else .561 if j%2==0 else .252
        foot=low+fh-.289 if void and void[0]<j<void[1] else low
        b.block(a(x,-.231),w,.484,foot,h-foot,'tuftile'if j%4!=1 else 'tulime',a.t)
        if HI and j%2==0:
            b.block(a(x-w*.5+.027,-.427),.052,.183,foot,h-foot,'tuash',a.t)
            for k in range(1,rows):
                b.block(a(x,-.484),w-.041,.009,k*fh,.013,'tuseam',a.t)
    for k in range(rows):
        floor=low+fh*k
        z=floor+.714 if k else .627
        windowh=fh-1.142 if k else fh-.938
        if k==rows-1:windowh-=.216
        if not k and void:
            tilebox(b,a(0,0),a(width0+void[0]*step,0),low,z-low,.146,.298,'tuash')
            tilebox(b,a(width0+void[1]*step,0),a(length,0),low,z-low,.146,.298,'tuash')
        elif not k and gate>=0:
            before=width0+step*gate
            if before>.6:tilebox(b,a(0,0),a(before,0),low,z-low,.146,.298,'tuash')
            tilebox(b,a(before+step,0),a(length,0),low,z-low,.146,.298,'tuash')
        else:tilebox(b,a(0,0),a(length,0),z-.736,.702,.155,.287,'tufascia',2.011)
        b.block(a(length*.5,-.226),length,.454,z+windowh,.534 if k<rows-1 else h-z-windowh,'tufascia',a.t)
        b.block(a(length*.5,-.371),length,.275,z+windowh-.052,.082,'tutrim',a.t)
        for j in range(n):
            if void and not k and void[0]<=j<void[1]:continue
            x0=width0+step*j
            x=x0+step*.5
            p0=.356 if pairs and j%2==0 else .226
            p1=.356 if pairs and j%2==1 else .214
            l=step-p0-p1
            if not k and gate==j and l>2.2:
                entry(b,a,x0+p0,l,.224,fh-.526)
                continue
            plateglass(b,a,x0+p0+l/2,l,z,windowh,seed+71*j+k*47,True)
            if HI:
                b.block(a(x,-.289),step-.21,.61,z-.07,.081,'tuwhite',a.t)
                if k==rows-1 and j%4 in (0,3) and l>2.5:
                    b.block(a(x+.183,-.219),.183,.441,z,windowh,'tuash',a.t)
def curtain(b,p,q,h,z=.18,shade=False):
    a=Axis(p,angle(p,q));l=dist(p,q)
    screen(b,p,q,z,h-z,'tuglass',1.16,4,.062,.167,'tualu',.076)
    for v in [0,.5,1]:b.block(a(l*v,-.298),.098,.312,z,h-z,'tupewter',a.t)
    if shade:
        for zz in np.arange(z+.17,h,.258):b.block(a(l/2,-.347),l,.309,zz,.056,'tutrim',a.t)
def finish(b,g,h,a,room,roof='turoof',depth=.438):
    c=safe(g-room.sky) if room else g
    cap(b,c,h,depth,.191,'tulime',roof)
    rooftop_grid(b,c,h,a.t,4.427)
    for p,q in edges(c,2.17):
        b.band(p,q,.289,h+.398,.034,'tutop',.062,-.061)
def base(b,g,h,room=None):
    b.solid(safe(g-room.cut) if room else g,.12,h-.427,'tuash','turoof')
def abc(i,b,a,g,h,room):
    from abc_roofs import frontage
    frontage(i,b,a,g,h,room,base,classrooms,curtain,tilebox)

def rooflight_band(b,a,x,y,l,w,z):
    b.block(a(x,y),l,w,.17,z-.17,'tuvent',a.t)
    b.block(a(x,y),l+.04,w+.06,z,.103,'tuteal',a.t)
    cols=round(l/1.576);rows=round(w/1.555)
    for j in range(cols+1):
        dx=x+l*(j/cols-.5)
        b.block(a(dx,y),.093,w+.17,z+.071,.124,'tualu',a.t)
        if j%3==0:
            b.block(a(dx,y),.183,w+.269,z+.095,.131,'tutrim',a.t)
            for d in [-1,1]:b.block(a(dx,y+d*w*.5),.205,.333,.104,z+.196,'tupewter',a.t)
    for j in range(rows+1):
        b.block(a(x,y+(j/rows-.5)*w),l+.27,.089,z+.101,.078,'tufin',a.t)
    for side in [-1,1]:
        b.block(a(x,y+side*w/2),l+.44,.467,z-.159,.366,'tuwhite',a.t)
        for row in (0,1):
            b.block(a(x,y+side*(w/2+.075)),l,.091,2.795+4.245*row,1.517,'tualu',a.t)
def orange(b,a,x,y,h,k):
    # Each dark lower classroom supports a projecting terracotta upper hall.
    # The roof is a bank of four sawtooth volumes with a separate plant strip.
    ax=Axis(a(x,y),a.t);w=16.52;d=18.62
    b.block(ax.c,w-1.717,d-.672,.196,6.556,'tuvent',ax.t)
    plinth=6.975
    for j in [-1,1]:
        p=ax(-j*(w*.5-.861),-j*(d*.5-.321));q=ax(j*(w*.5-.861),-j*(d*.5-.321))
        screen(b,p,q,.453,5.758,'tuglass2',1.248,2,.073,.15,'tutrim',.075)
        screen(b,q,ax(j*(w*.5-.861),j*(d*.5-.321)),.455,5.789,'tuglass',1.739,2,.081,.156,'turod',.082)
        b.block(ax(0,j*(d*.5-.193)),w-1.1,.197,.159,.589,'tubase',ax.t)
        for v in [-1.,1.]:
            for r in [-1,0,1]:
                b.block(ax(v*(w*.5-.677),r*8.931),.414,.431,.081,6.911,'tupewter',ax.t)
    for zz,th,m in [(6.31,.424,'tugrt'),(6.72,.257,'tudark')]:
        b.block(ax.c,w-.15,d-.14,zz,th,m,ax.t)
    b.block(ax.c,w,d,plinth,h-plinth,'tubrick',ax.t)
    b.block(ax.c,w+.053,d+.04,h,.073,'turoof',ax.t)
    # Long, fine warm panels. Their shadow gaps remain geometrical on approach.
    for i in range(4):
        f=Axis(ax(0,-d/2)if i==0 else ax(w/2,0)if i==1 else ax(0,d/2)if i==2 else ax(-w/2,0),a.t+i*pi/2)
        span=w if i%2==0 else d
        b.block(f.c,span+.194,.296,h,.374,'tuorange',f.t)
        b.block(f.c,span+.344,.359,h+.372,.039,'tuash',f.t)
        b.block(f(0,-.08),span+.125,.22,plinth-.064,.089,'tusienna',f.t)
        if i%2==1:
            # Vertical glazed bands along the side walls rather than on the
            # orange south face. This profile is legible between the halls.
            b.block(f(0,-.052),span-1.222,.18,plinth+.811,2.374,'tutint',f.t)
            for j in range(10):
                b.block(f((j-4.5)*1.745,-.168),.068,.135,plinth+.824,2.301,'tutop',f.t)
            b.block(f(0,-.167),span-1.162,.139,plinth+.811,.186,'tupewter',f.t)
            b.block(f(0,-.24),span-.962,.442,plinth+3.19,.136,'tuorange',f.t)
            for v in [-1,1]:b.block(f(v*span*.459,-.113),span*.078,.21,plinth,h-plinth,'tuorange',f.t)
        else:
            count=round(span/.753)
            for j in range(count):
                x1=(j+.5)*span/count-span/2
                b.block(f(x1,-.037),span/count-.018,.089,plinth,h-plinth,'tuorange' if j%7 else 'tupanel',f.t)
            for zz in np.arange(plinth+.364,h,.374):
                b.face([f(-span*.5,-.083,zz),f(span*.5,-.083,zz),f(span*.5,-.083,zz+.009),f(-span*.5,-.083,zz+.009)],'tubrick')
    for j in range(4):
        cx=(j-1.5)*3.676
        left=cx-1.656;right=cx+1.656
        z=h+.105
        for ys in [-1.,1.]:
            b.face([ax(left,-1.269+ys*6.67,z),ax(right,-1.269+ys*6.67,z),ax(right,-1.269+ys*6.67,z+.703)],'tuvent')
        b.face([ax(left,-7.94,z),ax(right,-7.94,z+.703),ax(right,5.4,z+.703),ax(left,5.4,z)],'turoof2')
        b.face([ax(right,-7.94,z+.703),ax(right,-7.94,z),ax(right,5.4,z),ax(right,5.4,z+.703)],'tuglass3')
        b.block(ax(right,-1.26),.087,13.39,z+.684,.053,'tugrt',ax.t)
        for v in np.arange(-7.74,5.412,1.809):
            b.block(ax(right+.024,v),.09,.062,z,.692,'tutrim',ax.t)
        if j in [1,2]or j==k%4:
            vent(b,ax(cx,7.068),a.t,h+.091,2.166,1.522,1.271,True)
def lowhalls(b,a,which):
    if which==D:
        places=[(1.52,-6.971),(24.56,-6.919),(47.21,-6.803)]
        rooflight_band(b,a,20.555,8.453,66.099,10.802,12.996)
        x,y=28.41,12.81
        b.block(a(x,y),7.671,7.164,.152,13.852,'tuorange',a.t)
        b.block(a(x,y),7.121,6.589,14.003,.084,'turoof',a.t)
        b.block(a(x,y),7.387,6.884,14.076,.171,'tutint',a.t)
        for side in (-1,1):
            b.block(a(x+side*3.738,y),.187,7.086,14.003,.386,'tuorange',a.t)
            b.block(a(x,y+side*3.496),7.738,.181,14.003,.389,'tuorange',a.t)
    else:
        places=[(25.08,-33.261),(48.47,-33.054)]
        rooflight_band(b,a,38.206,-20.393,50.137,9.571,12.285)
    for count,(x,y)in enumerate(places):
        orange(b,a,x,y,13.263 if which==F else 13.204,count)
        # Short set-back glazed joints visibly separate each lecture room roof.
        if count:
            x1=places[count-1][0]+8.26
        else:x1=-12.212 if which==D else 13.981
        x2=x-8.26
        if x2>x1:
            cy=y+1.281
            m=(x1+x2)/2
            b.block(a(m,cy),x2-x1+.139,15.904,.158,11.725,'tuvent',a.t)
            b.block(a(m,cy),x2-x1,15.891,11.882,.173,'tuteal',a.t)
            for v in np.arange(-7.67,7.94,1.131):
                b.block(a(m,cy+v),x2-x1,.056,12.02,.083,'tualu',a.t)
            for v in np.arange(x1+.717,x2,.816):
                b.block(a(v,cy),.058,15.954,12.029,.09,'tupewter',a.t)
            screen(b,a(x1,cy-7.956),a(x2,cy-7.956),.317,11.211,'tuglass',1.543,3,.08,.144,'tutrim',.082)

def machinery(b,a,ix,xs,ys,h):
    for j,x in enumerate(xs):
        for k,y in enumerate(ys):
            location=a(x,y)
            if (j+k+ix)%4 and len(ys)>1 and k==1:continue
            vent(b,location,a.t-pi/2,h+.014,2.976 if len(ys)==1 else 1.776,1.017,1.355,HI)
def paired_wall(b,p,q,h):
    a=Axis(p,angle(p,q));l=dist(p,q)
    if l<9:
        return tilebox(b,p,q,.129,h-.131,.067,.217)
    tilebox(b,p,q,.121,h-.109,.116,.297)
    for side in [-1,1]:
        x=l*(.5+.183*side)
        group=min(3.427,l*.153)
        screen(b,a(x-group/2,-.415),a(x+group/2,-.415),.48,h-1.176,'tuglass2',1.411,4,.079,.152,'tualu',.108)
        for j in range(4):
            b.block(a(x,-.527),group+.189,.427,.121+j*(h-.781)/4,.49,'tuftile',a.t)
        for z in np.arange(1.411,h-1.04,.172):
            if z%4.304>2.747:b.block(a(x,-.681),group+.098,.218,z,.041,'tufin',a.t)
def roof_edge(b,a,x,y,l,w,h,slats=False):
    g=a.r(x,y,l,w)
    parapet(b,g,h,.639,.333,'tufascia')
    for p,q in edges(g):b.band(p,q,.419,h+.63,.061,'tualu',.12,-.165)
    if not slats:return
    b.block(a(x,y),l-.281,w-.281,h,.134,'turoof2',a.t)
    for v in np.arange(x-l/2+.415,x+l/2-.412,.562):
        b.block(a(v,y),.124,w-.688,h+.148,.261,'tutrim',a.t)
def open_terrace(b,a,x0,x1,y0,y1,h,level,withroom=True):
    # Deep recess beneath a parapet returns around the sides of the terrace.
    x=(x0+x1)/2;y=(y0+y1)/2;w=y1-y0;l=x1-x0
    b.block(a(x,y),l,w,level-.364,.365,'tuftile',a.t)
    b.block(a(x,y),l-.15,w-.15,level,.058,'turoof2',a.t)
    for p,q in [(a(x0,y0),a(x1,y0)),(a(x0,y1),a(x0,y0)),(a(x1,y1),a(x0,y1)),(a(x1,y0),a(x1,y1))]:
        b.band(p,q,.548,h-1.182,1.585,'tufascia')
        b.band(p,q,.608,h+.403,.072,'tutop')
    if withroom:
        for t in [x0+.275,x1-.275]:
            b.block(a(t,y),.54,w,level,h-level,'tuash',a.t)
            for yy in np.arange(y0+.6,y1-.1,2.53):
                b.block(a(t,yy),.578,.162,level,h-level,'tuwhite',a.t)
    for dx in [x0+.26,x1-.26]:
        for yy in [y0+.342,y1-.36]:
            b.block(a(dx,yy),.38,.553,level,h-level,'tucement',a.t)
def screenbox(b,a,x,y,z,length,depth,h):
    b.block(a(x,y),length,depth,z,h,'tuvent',a.t)
    for j in [-1,1]:
        p=a(x-length/2*j,y-depth/2*j);q=a(x+length/2*j,y-depth/2*j)
        curtain(b,p,q,z+h,z,shade=True)
        b.block(a(x,y+depth*.5*j),length+.625,.478,z,.394,'tubrick',a.t)
        b.block(a(x,y+depth*.5*j),length+.625,.478,z+h-.428,.428,'tuorange',a.t)
        for dx in [-1,1]:
            b.block(a(x+dx*length*.5,y+depth*.5*j),.426,.613,z,h,'tuorange',a.t)
def de_wing(b,a,g,h,r):
    # Resolve the slight offset on the east wall inherited from the footprint.
    g=a.r(-34.213,.038,44.249,34.682)
    base(b,g,h,r);finish(b,g,h,a,r,'roofgrit')
    for side in [-1,1]:
        y=.038-17.341*side
        p=a(-34.213-22.1245*side,y);q=a(-34.213+22.1245*side,y)
        classrooms(b,p,q,h,bays=11,seed=82+side,gate=9 if side>0 else 4,pairs=False)
        if side>0:b.block(a(-12.421,y-.22),.72,.493,.134,h-.107,'tuwhite',a.t)
    paired_wall(b,a(-12.088,-17.298),a(-12.088,17.382),h)
    paired_wall(b,a(-56.338,17.382),a(-56.338,-17.298),h)
    machinery(b,a,0,[-26.4,-24.416,-22.432,-20.448,-18.464],[8.281],h)
    b.block(a(-22.488,6.117),10.524,.541,h,.251,'tualu',a.t)
    # Translucent monitor in the warm grey roof.
    for y0 in [-4.71,4.71]:
        b.block(a(-32.70,y0),25.188,.221,h,1.184,'tuash',a.t)
    for x0 in [-45.144,-20.25]:
        b.block(a(x0,0),.279,9.512,h,1.213,'tualu',a.t)
    b.block(a(-32.698,0),25.193,9.569,h+1.178,.057,'atriumtopglass',a.t)
    for x0 in np.arange(-45.1,-20.121,1.381):
        b.block(a(x0,0),.071,9.69,h+1.226,.089,'tufin',a.t)
    for y0 in [-3.152,-1.576,0,1.576,3.152]:
        b.block(a(-32.698,y0),25.12,.057,h+1.238,.064,'tuwhite',a.t)
    roof_edge(b,a,-49.037,-11.741,5.617,8.707,h,True)
    lowhalls(b,a,D)
def fu_wing(b,a,g,h,r):
    # Main F masses. Close only the top of the separately lit entry and atrium.
    lower=a.r(-8.591,-24.786,45.514,31.83)
    upper=a.r(-8.867,29.514,43.862,22.163)
    neck=a.r(18.821,10.191,24.832,52.014)
    mass=safe(lower|upper|neck)
    base(b,mass,h,r)
    finish(b,mass,h,a,r,'turoof2')
    for u,v,ww,dd,t in [(-8.591,-24.786,45.514,31.83,17),(-8.867,29.514,43.862,22.163,26)]:
        for s in [-1,1]:
            y=v-dd*s/2
            classrooms(b,a(u-s*ww/2,y),a(u+s*ww/2,y),h,bays=11,seed=t+s,gate=0 if s<0 else 8)
        if v>0:
            paired_wall(b,a(u-ww/2,v+dd/2),a(u-ww/2,v-dd/2),h)
        else:
            # Preserve the west glazing of the open spiral stair. A continuous
            # exterior return across its width would block the daylight.
            gap0=v-7.763;gap1=v+8.02
            paired_wall(b,a(u-ww/2,v+dd/2),a(u-ww/2,gap1),h)
            paired_wall(b,a(u-ww/2,gap0),a(u-ww/2,v-dd/2),h)
            b.block(a(u-ww/2,v),.689,16.231,h-.84,.936,'tufascia',a.t)
            for gap in [gap0,gap1]:
                b.block(a(u-ww/2,gap),.724,.415,.178,h-.199,'tulime',a.t)
        if v<0:
            tilebox(b,a(u+ww/2,v-dd/2),a(u+ww/2,-15.703),.125,h-.125,.101,.233)
            for y in [-35.401,-24.387,-15.902]:
                curtain(b,a(u+ww/2+.337,y-1.4),a(u+ww/2+.337,y+1.4),h-.45,.447,True)
        machinery(b,a,1,[-4.82,-3.04,-1.26,.52,2.3,4.08],[-16.41 if v<0 else v+5.261],h)
    x0,x1=6.39,31.23
    paired_wall(b,a(x1,-15.791),a(x1,35.981),h)
    tilebox(b,a(x0,18.44),a(x0,-8.91),.121,h-.107,.012,.226)
    screenbox(b,Axis(a(30.484,1.381),a.t+pi/2),0,0,6.221,17.113,5.127,6.722)
    screenbox(b,Axis(a(30.546,26.712),a.t+pi/2),0,0,5.979,14.722,4.533,7.423)
    machinery(b,a,2,[17.14,19.156,21.172],[11.683],h)
    roof_edge(b,a,21.849,27.312,16.518,15.238,h)
    lowhalls(b,a,F)
def er_wing(b,a,g,h,r):
    # E faces the glazed teaching street with a low east end and a recessed
    # upper landing above the connector to the south group.
    main=a.r(-11.916,-.041,71.436,31.896)
    terrace=a.r(-41.774,10.656,11.147,9.354)
    base(b,main-terrace,h,r);finish(b,main-terrace,h,a,r)
    b.solid(terrace,.12,9.132,'tuash','turoof')
    for s in [1,-1]:
        y=-.041-15.948*s
        p=a(-11.916-35.718*s,y);q=a(-11.916+35.718*s,y)
        classrooms(b,p,q,h,seed=334+s,bays=17,gate=4 if s<0 else 10)
    paired_wall(b,a(23.802,-15.989),a(23.802,15.907),h)
    paired_wall(b,a(-47.634,15.907),a(-47.634,-15.989),h)
    # A sunken roof court visible in Y2.
    open_terrace(b,a,-47.348,-36.200,5.979,15.333,h+.09,9.262,False)
    short=a.r(35.534,-3.917,23.933,24.068)
    base(b,short,9.479);finish(b,short,9.479,a,None)
    curtain(b,a(47.505,-15.951),a(47.505,8.12),9.26,.418,True)
    classrooms(b,a(23.582,-15.951),a(47.504,-15.951),9.479,2,6,18,4)
    classrooms(b,a(47.505,8.121),a(23.582,8.121),9.479,2,6,82)
    # Rows on the lower roof, outside the main roof lantern.
    for y in [-11.413,-7.382,-3.351,.68]:
        for x in [29.771,37.672]:
            vent(b,a(x,y),a.t,9.508,6.661,2.813,1.476,True)
    machinery(b,a,1,[-9.223,-7.117,-5.011,-2.905,-.799],[8.817],h)
    for sign in [-1,1]:
        x=-13.249+17.331*sign
        # High opaque end panels with a vertical glazed strip.
        b.block(a(x,.119),.617,10.371,h-.09,3.45,'turoof2',a.t)
        b.block(a(x,.119),.721,2.609,h,.974,'tuglass',a.t)
    for side in [-1,1]:
        b.block(a(-13.249,side*5.083+.12),34.66,.217,h,2.681,'tuash',a.t)
    for y in np.arange(-4.61,4.912,1.183):
        b.block(a(-13.249,y),34.641,.053,h+3.022,.061,'tufin',a.t)
    b.block(a(-13.249,.119),34.532,10.044,h+2.918,.086,'atriumtopglass',a.t)

def guang_wing(b,a,g,h,r):
    main=a.r(-14.854,.218,78.946,30.079)
    x0,x1=-54.327,24.619
    inset=a.r(-46.096,6.138,14.168,16.549)
    level=9.243
    base(b,main-inset,h,r)
    b.solid(inset,.125,level-.131,'tuash','turoof')
    finish(b,main-inset,h,a,r,'roofgrit')
    open_terrace(b,a,-53.22,-38.991,-2.148,14.428,h,level,False)
    paired_wall(b,a(x1,-14.819),a(x1,15.258),h)
    curtain(b,a(x0,15.254),a(x0,-14.819),h,.378,False)
    tilebox(b,a(x0,-14.82),a(-38.558,-14.82),.133,h-.126,.076,.434)
    for v in np.arange(x0+.761,-39.243,3.314):
        b.block(a(v,-15.347),.369,.491,.28,h-.297,'tulime',a.t)
    classrooms(b,a(-38.558,-14.82),a(x1,-14.82),h,bays=15,seed=49,gate=10)
    classrooms(b,a(x1,15.259),a(x0,15.259),h,bays=18,seed=36,gate=1)
    for x in [-32.141,-22.14,14.229]:
        for k in [-1.,1.]:
            vent(b,a(x,2.502*k),a.t,h+.074,7.918,3.127,1.819,True)
    machinery(b,a,3,[-4.613,-2.128,.357,2.842,5.327,7.812],[8.145],h)
    for sign in (-1,1):
        b.block(a(-9.88,4.878*sign),53.16,.351,h+.129,.243,'tualu',a.t)
        b.block(a(-9.88,5.393*sign),53.16,.216,h+.131,.245,'tutrim',a.t)
    # Large auditorium block and its low translucent awning at the east end.
    a0=a.r(40.226,4.349,24.426,20.193)
    h0=11.764
    base(b,a0,h0);finish(b,a0,h0,a,None)
    b.block(a(26.192,3.226),4.71,11.618,.139,10.124,'tupewter',a.t)
    for i in [-1,1]:
        y=4.349-i*10.0965
        p=a(40.226-12.213*i,y);q=a(40.226+12.213*i,y)
        tilebox(b,p,q,.239,h0-.297,.037,.268,'tupewter',1.362)
        b.band(p,q,.071,2.917,1.261,'tuglass3',-.622,.367)
        if i>0:
            for j in range(24):b.block(a(28.77+j*.997,y-.416),.149,.374,.391,h0-.523,'tutop',a.t)
    b.block(a(40.226,-9.676),24.646,8.123,.157,4.791,'tuwindow',a.t)
    rooflight_band(b,a,40.226,-9.676,24.777,8.124,5.479)
    for j in range(22):
        b.block(a(28.673+1.112*j,-13.745),.173,.436,.213,5.641,'tufin',a.t)
    tilebox(b,a(52.439,-5.747),a(52.439,14.446),.342,h0-.142,.11,.27)
    machinery(b,a,3,[44.19,46.154,48.118],[9.27],h0)
    b.block(a(39.668,6.734),19.626,.413,h0,.313,'tupewter',a.t)
def hua_wing(b,a,g,h,r):
    x0,x1=-63.79,63.786
    main=a.r(0,0,x1-x0,21.699)
    base(b,main,h,r);finish(b,main,h,a,r)
    # Alternate double and triple bays. Two screened light towers interrupt the facade.
    for s in [1,-1]:
        y=-s*10.85
        spans=([-63.788,-43.46,-14.35,9.46,18.771,43.66,51.086,63.788] if s==1
               else [-63.788,-39.317,-30.029,9.46,18.771,43.66,51.086,63.788])
        for k,(v,w)in enumerate(zip(spans,spans[1:])):
            if s==1 and k==1:
                # Atrium glazing at x=-28.89, its void reaches the southern facade.
                z0=12.374
                b.block(a((v+w)*.5,-10.86),w-v,.361,z0,h-z0,'tulime',a.t)
                pane=Axis(a(v,-11.069),a.t)
                for j in range(7):
                    plateglass(b,pane,(j+.5)*(w-v)/7,(w-v)/7-.398,z0+1.124,3.146,j+47,True)
                for jamb in [v,w]:
                    b.block(a(jamb,-10.831),.488,.984,.116,h-.119,'tuash',a.t)
                continue
            p,q=(a(v,y),a(w,y)) if s==1 else(a(w,y),a(v,y))
            if k%2:
                curtain(b,p,q,h,z=.222,shade=True)
                c=(v+w)*.5
                b.block(a(c,y-.877*s),w-v+.127,1.946,h-.127,.471,'tuwhite',a.t)
                b.block(a(c,y-.906*s),w-v+.089,1.954,3.807,.25,'tuash',a.t)
                for dx in [v+.126,w-.126]:
                    b.block(a(dx,y-.934*s),.361,2.178,3.531,h-3.274,'tuftile',a.t)
            else:
                classrooms(b,p,q,h,bays=max(3,round((w-v)/3.79)),seed=(k+3)*115+s,gate=2 if k==2 else -1)
    paired_wall(b,a(x1,-10.85),a(x1,10.85),h)
    paired_wall(b,a(x0,10.85),a(x0,-10.85),h)
    for y in [1.053,1.748]:
        b.block(a(.461,y),111.372,.263,h+.047,.236,'tupewter',a.t)
    for i,x in enumerate([-37.,-24.,-10.,7.,26.,38.,52.]):
        y=4.227 if i%3==1 else -3.406
        machinery(b,a,i,[x+2.064*j for j in range(4)],[y],h)
    for x in [-49.025,13.983]:roof_edge(b,a,x,1.971,5.847,7.946,h,x<0)
def closed_bridge(b,p,q,width,z=5.476,h=4.281,angle0=0.):
    axis=Axis(p,angle(p,q));l=dist(p,q)
    b.band(p,q,width+.218,z,.451,'tupewter')
    b.band(p,q,width+.032,z+.451,h-.652,'tuglass2')
    b.band(p,q,width+.373,z+h-.202,.264,'tuwhite')
    b.band(p,q,width-.41,z+h+.061,.028,'tutop')
    for side in [-1,1]:
        y=width*.5*side
        for zz,d in [(z+.572,.188),(z+1.262,.067),(z+h-1.188,.059),(z+h-.342,.249)]:
            b.block(axis(l/2,y),l,.258,zz,d,'tuwhite',axis.t)
        n=max(1,round(l/1.371))
        for j in range(n+1):
            b.block(axis(j*l/n,y),.073,.253,z+.286,h-.325,'tualu' if j%3 else 'tuwhite',axis.t)
        if HI:
            for k in np.arange(.49,l,.791):
                b.block(axis(k,0),.043,width-.213,z+h+.083,.043,'tualu',axis.t)
    for t in [.191,.809]:
        if l>=24.:
            for d in [-.371,.371]:
                b.block(axis(l*t,width*d),.383,.513,.105,z,'tuash',axis.t)
            b.block(axis(l*t,0),.557,width-.051,z-.436,.461,'tufascia',axis.t)
def teaching_links():
    b=Body('教学组团 · 跨路玻璃连廊',TEACH,{'参考':'S1 AN5 JT1 Y2/11','说明':'连廊跨距和支座由屋顶和照片推算。'})
    ta,tb,tc=map(teaching_frame,(A,B,C))
    closed_bridge(b,tc(23.6,2.17),tb(9.893,14.38),4.155,6.358,4.321)
    closed_bridge(b,tb(4.333,-3.17),ta(-17.77,17.21),4.155,6.358,4.321)
    # Measured on the teaching area roof image. Preserve the two skew links
    # and the transverse connection above F's lantern and G's recessed deck.
    f,g,h,e,d=map(teaching_frame,(F,G,H,E,D))
    closed_bridge(b,d(51.619,7.289),g(-50.489,-11.683),4.685,6.342,4.248)
    closed_bridge(b,g(-48.54,10.943),h(-53.31,-5.133),4.147,6.342,4.248)
    closed_bridge(b,f(27.478,28.876),h(-60.426,-.083),4.453,6.234,4.277)
    closed_bridge(b,f(57.462,-21.524),g(-52.611,.514),5.449,5.013,5.118)
    closed_bridge(b,e(24.43,3.124),(274,-58),4.712,5.691,4.422)
    b.save()

def views(cam):
    from mathutils import Matrix,Vector
    import json
    d=json.loads((ROOT/'source/teach_match.json').read_text(encoding='utf8'))
    rot=Matrix(d['rotation']);eye=Vector(d['eye'])
    ob=cam('367 教学组团 · 航拍对照',tuple(eye),tuple(eye+rot@Vector((0,0,-753.))),0,d['lens'])
    if ob:ob.rotation_euler=rot.to_euler()
    a,b,c,d,e,f,g,h=map(teaching_frame,TEACH_IDS)
    cam('368 德楼 · 橙色阶梯教室',d(92.762,-77.833,41.336),d(4.882,-6.339,8.707),0,39.17)
    cam('369 复楼 · 两座阶梯教室',f(61.556,-87.385,35.894),f(20.153,-21.012,9.368),0,29.379)
    cam('370 迩楼 · 采光顶与连廊',e(77.236,49.314,63.191),e(-29.615,3.598,11.501),0,39.127)
    cam('371 广楼 · 东端厅与华楼',g(137.76,-71.936,71.91),g(1.524,26.174,7.875),0,39.394)
    d=json.loads((ROOT/'source/abc_match.json').read_text(encoding='utf8'))
    rot=Matrix(d['rotation']);eye=Vector(d['eye'])
    ob=cam('372 安博诚 · 西侧教学楼',tuple(eye),tuple(eye+rot@Vector((0,0,-162.))),0,d['lens'])
    if ob:ob.rotation_euler=rot.to_euler()
    cam('373 华楼 · 玻璃幕墙',h(-36.179,-18.863,3.129),h(-23.686,-10.491,4.663),0,21.615)
    cam('374 仰望星空 · 环岛上方',STAR(1.05,-118.54,22.919),STAR(.027,-24.447,9.771),0,28.363)

def teach(i):
    if not HI:
        r=REG[i];b=body(i);g=r['g'].simplify(.42)
        shell(b,g,.117,r['h']-.477,r['levels'],'offwhite','school',3.86,i)
        cap(b,g,r['h'],.452,.24);b.save();return
    g=BASE_SHAPES[i].simplify(.42)
    b=body(i);a=teaching_frame(i);h=REG[i]['h']
    if i in HALLS:
        room=Room(i)
    elif i==A:
        from classroom import Classrooms
        room=Classrooms()
    else:room=None
    if i in (A,B,C):abc(i,b,a,g,h,room)
    else:{D:de_wing,E:er_wing,F:fu_wing,G:guang_wing,H:hua_wing}[i](b,a,g,h,room)
    if room:room.build()
    b.save()
