"""Individually modelled central buildings using photographs F1, L1–3, G1 and Y2."""
from facade import *
palette("""
readingglass0=253741 readingglass1=243843 readingglass2=364c56 readingglass3=30505c readingglass4=506574
steelblue=526573 mullion=2b373e brisesoleil=8a9494 silverash=8c9295 purlin=66727b
""")
def library():
    i=628240638;b=body(i)
    c=tuple(poly(i).centroid.coords[0]);t=radians(-34.2);a=Axis(c,t)
    h=65.1
    if HI:
        from reading import front,inside,make_roof
        front(b);make_roof(b);inside()
    else:
        b.block(c,53.8,53.8,.08,.84,'plinth',t)
        b.block(c,51.6,51.6,.92,h-1.64,'limestone',t)
        b.block(c,51.2,51.2,h-.72,.65,'metal',t)
        # The two primary curtain walls are glazed from plinth to parapet.
        rng=random.Random(748)
        for side in [0,1]:
            u=Axis(c,t+side*pi/2)
            b.block(u(0,-25.945),51.9,.45,.89,64.15,'gdeep',u.t)
            schism=[0,10,18,34,51] if side==0 else [0,13,26,42,51]
            for j in range(14):
                low=.95+j*4.54
                for k in range(26):
                    width=1.992
                    key=rng.choices(range(5),weights=[22,31,25,17,5] if j>2 else [62,23,12,3,1])[0]
                    x=(k-12.5)*width
                    b.block(u(x,-26.205),width-.064,.18,low,4.16,'readingglass'+str(key),u.t)
                    if HI and j<13:
                        b.block(u(x,-26.307),width-.088,.056,low+3.37,.64,'readingglass'+str(rng.choice([1,2,2,4])),u.t)
                        b.block(u(x,-26.302),width-.084,.047,low,.46,'readingglass1',u.t)
                        if rng.random()<.157:
                            b.block(u(x,-26.303),width-.079,.048,low+2.46,.895,'readingglass4',u.t)
                b.block(u(0,-26.27),51.92,.17,low+4.05,.54,'readingglass3',u.t)
                if HI:
                    for h0 in (3.39,4.027,4.48):
                        b.block(u(0,-26.38),51.9,.08,low+h0,.071,'steelblue',u.t)
            for j in range(53):
                x=(j-26)*.996
                heavy=j in schism
                b.block(u(x,-26.51 if heavy else -26.4),.654 if heavy else .087,.903 if heavy else .273,.84,64.26,'mullion' if heavy else 'brisesoleil',u.t)
            for j in schism:
                x=(j-26)*.996
                for side0 in (-1,1):b.block(u(x+side0*.296,-26.975),.08,.11,.9,64.1,'steelblue',u.t)
                if HI:
                    for level in range(14):
                        b.block(u(x,-26.983),.582,.049,level*4.54+4.184,.293,'purlin',u.t)
            b.block(u(0,-26.25),52.3,.66,64.7,.4,'zinc',u.t)
            end=-1 if side==0 else 1
            b.block(u(end*25.89,-26.31),1.08,.96,.91,64.15,'limestone',u.t)
            if HI:
                for j in range(1,44):b.block(u(end*25.89,-26.795),1.08,.023,j*1.46,.027,'bank',u.t)
        for side in [2,3]:
            u=Axis(c,t+side*pi/2)
            b.block(u(0,-25.92),52,.6,.91,64.19,'limestone',u.t)
            for x in (-18.6,-6.7,6.7,18.6):
                b.block(u(x,-26.25),2.06,.26,1.6,63.5,'glass3',u.t)
                for y in (x-.96,x+.96):b.block(u(y,-26.41),.16,.22,1.55,63.4,'zinc',u.t)
                for j in range(14):b.block(u(x,-26.43),2.1,.09,1.6+j*4.49,.19,'stone',u.t)
            if HI:
                for j in range(1,44):b.block(u(0,-26.225),51.99,.051,j*1.46,.043,'ash',u.t)
        b.block(c,49.9,49.9,64.99,.08,'slate',t)
        rooflight(b,a(-2,1),27,25,t,65.07,'skyglass')
        for x in (-19,18):
            for y in (-19,19):
                b.block(a(x,y),8,8,65.08,.9,'stone',t)
                b.block(a(x,y),8.3,8.3,65.98,.12,'roof',t)
                for k in [-1.8,1.8]:
                    b.cyl(a(x+k,y),1.24,66.08,.32,'metal',16)
                    b.cyl(a(x+k,y),.99,66.4,.04,'graphite',16)
    # Entrance platform to the east, set back under a wide screen.
    b.block(a(34,0),16,25,.105,.98,'paving',t)
    stairs(b,a(46,0),t+pi,25,4,1.02)
    if HI:
        b.block(a(26.94,0),1.378,25.5,4.311,1.209,'darkglass',t)
        b.block(a(27.561,0),.056,25.481,1.13,3.21,'libinnerglass',t)
    else:b.block(a(26.9,0),1.49,25.5,1.13,4.4,'darkglass',t)
    for j in range(-5,6):b.block(a(27.7,j*2.2),.18,.13,1.1,4.5,'silver',t)
    if HI:
        for y in [-6.6,-2.2,2.2,6.6]:
            for sg in [-1,1]:
                b.block(a(27.817,y+sg*1.74),.152,.109,1.12,3.3,'iron',t)
                b.block(a(27.817,y),.156,3.6,1.119+(sg+1)*1.581,.115,'iron',t)
            for s in [-1,1]:
                b.block(a(27.923,y+.819*s),.085,1.521,1.21,3.061,'libinnerglass',t)
                b.block(a(28.003,y+.151*s),.08,.036,1.99,.821,'silver',t)
        for y in [-10.34,-8.92,8.92,10.34]:
            b.block(a(27.847,y),.077,.752,2.23,1.27,'steelblue',t)
        for y in [-11.84,11.84,-4.63,4.63]:
            for v in [42.2,43.4,44.7,45.9]:
                b.cyl(a(v,y),.031,1.064-(v-42.)*.255,.918,'steel',10)
            b.rod(a(41.9,y,2.03),a(46.21,y,.934),.049,'steel',9)
        for y in [-12.44,12.44]:
            b.block(a(34,y),16,.48,1.12,.33,'plinth',t)
            b.block(a(34,y),16,.59,1.45,.092,'stone',t)
    b.block(a(29.32,0),6.5,27,5.5,.43,'zinc',t)
    for j in range(7):b.block(a(32.4,0),.82,26.8,5.93+.29*j,.129,'silver',t)
    for y in [-12,12]:b.cyl(a(31.4,y),.22,1.03,4.46,'steel')
    text3('馆名 · 图书馆','同 济 大 学 图 书 馆',a(32.9,0,6.85),t+pi/2,1.42,'oxblood',CENT)
    b.save()
def star():
    i=7099861;b=body(i)
    ax=STAR;c=ax.c;t=ax.t;z=9.35;h=6.95;r=15.8
    palette('starteal=0e727b starcarmine=b62c36 starfloor=adaaaa starsilver=d4d6d7')
    outer=ax.r(0,0,45,56.5)
    hole=circ(c,r,96)
    q=outer-hole
    b.solid(q,z,.7,'basalt','slate')
    b.solid(q,z+.7,5.77,'glass3','darkglass')
    b.solid(outer.buffer(.22,join_style=2)-hole,z+h-.46,.48,'zinc','graphite')
    for a,d in edges(outer):
        screen(b,a,d,z+.72,h-1.17,'glass',1.3,1,.125,.30,'metal',.12)
        b.band(a,d,.8,z+.34,.41,'trim',.48)
        b.band(a,d,.87,z+h-.4,.43,'trim',.8)
        if HI:
            # JT1, JT3. A light horizontal mullion separates the two ranks.
            # Above it a staggered set of deep vertical blades reflects the sky.
            length=dist(a,d);face=Axis(a,angle(a,d))
            b.band(a,d,.49,z+3.185,.197,'silver',.39,.357)
            b.band(a,d,.239,z+3.326,.082,'silverash',.13,.497)
            b.band(a,d,.272,z+.961,.049,'silver',.03,.386)
            n=round(length/1.314)
            for ib in range(n):
                x=(ib+.5)*length/n
                m='starsilver' if (ib+2)%5 in [0,1] else 'mullion' if ib%4 else 'silverash'
                b.block(face(x,-.391),.236 if ib%3 else .309,.31,z+3.407,3.093,m,face.t)
                if ib%4==2:
                    b.block(face(x,-.283),.088,.131,z+1.011,2.177,'silverash',face.t)
            # Open roof trusses around the circular clerestory.
            pitch=length/max(1,round(length/4.11))
            for sub in [1.613,4.739]:
                b.band(a,d,.122,z+h+.333,.115,'starsilver',.01,-sub)
            for j in range(round(length/pitch)):
                x=j*pitch
                b.block(face(x,3.177),.121,3.156,z+h+.364,.119,'silverash',face.t)
                b.rod(face(x,1.657,z+h+.417),face(x+pitch/2,4.686,z+h+.417),.068,'starsilver',6)
                b.rod(face(x+pitch/2,4.686,z+h+.417),face(x+pitch,1.657,z+h+.417),.068,'starsilver',6)
    for j in range(112):
        v=t+j*pi/56
        p=shift(c,r-.15,v)
        b.block(p,.225,.095,z+.14,h,'trim',v)
        b.block(p,.473,.119,z+4.441,2.481,'starsilver',v)
        if j%8 in (0,1,2):
            for k in range(7):
                b.block(shift(p,-.035,v),.123,.894,z+3.872+.073*k,.034,'graphite',v)
        b.block(shift(c,r-.089,v+pi/112),.179,.857,z+4.475,1.963,'starsilver',v+pi/112)
        if HI:
            if j%4==0:
                ref=shift(c,r-.127,v+3*pi/56)
                b.rod((*p,z+.816),(*ref,z+4.4),.027,'silver')
                b.rod((*ref,z+.816),(*p,z+4.4),.027,'silver')
            q=shift(c,r+.4,v)
            b.rod((*q,z+h+.06),(*shift(c,r+2.6,v),z+h+.06),.086,'metal',5)
    for zz in (z+.17,z+.67,z+4.428,z+h-.21):
        b.solid(ring(c,r+.05,.51,96),zz,.29,'silver')
    if HI:
        for u in [.976,1.087,4.009,4.136,4.247,4.358]:
            b.solid(ring(c,r+.038,.207,112),z+u,.048,'metal')
    for side in (-1,1):
        for j in (18.9,21.1,23.3,25.5,27.7):
            b.block(ax(0,j*side),45,.14,z+h,.16,'metal',t)
        for x in [-21.2,-18.7]:
            b.block(ax(x*side,0),.15,56.5,z+h,.15,'metal',t)
        for sign in [-1,1]:
            dx=sign*18.71;dy=side*22.378
            here=ax(dx,dy)
            b.block(here,7.34,11.42,.043,z-.043,'glass3',t)
            b.block(here,7.67,11.57,.067,.31,'basalt',t)
            for y in [-5.48,5.48]:
                b.block(ax(dx,dy+y),7.61,.414,.089,z-.089,'metal',t)
            for j in (1,2):b.block(here,7.531,11.63,j*z/3,.157,'trim',t)
            for step in (-1,1):
                for i in range(-4,5):
                    b.block(ax(dx+i*.776,dy+step*5.73),.082,.15,.253,z-.277,'zinc',t)
                for i in range(-6,7):
                    b.block(ax(dx+step*3.698,dy+i*.84),.145,.096,.299,z-.301,'iron',t)
            if HI:
                m='starteal' if sign<0 else 'starcarmine'
                b.block(ax(dx-sign*.55,dy),8.601,11.871,2.46,.29,m,t)
                b.block(ax(dx-sign*4.,dy),.317,11.01,.314,1.559,'slate',t)
                for k in range(-2,3):
                    b.block(ax(dx-sign*4.17,dy+k*2.),.07,1.944,.719,.988,'frosted',t)
                    b.block(ax(dx-sign*4.22,dy+k*2.),.039,1.781,1.546,.087,m,t)
                for k in (-5.,-1.,5.):
                    b.block(ax(dx-sign*4.678,dy+k),.111,.133,.101,2.36,m,t)
        for d in [18,21,24,27]:
            b.block(ax(0,side*d),45,.24,z-.37,.4,'basalt',t)
    if HI:
        palette('soffit2=bdc4cb tilelight=fff6ed nightlight=ffe3ae')
        soffit=Body('仰望星空 · 铝板吊顶与分缝',TEACH)
        soffit.solid(outer-hole,z-.084,.083,'tilelight','silver',True)
        for j in range(-7,8):
            x=j*2.95
            d=sqrt(max(0,r*r-x*x))
            for si in (-1,1):
                soffit.block(ax(x,si*(28.24+d)/2),.118,28.24-d,z-.249,.189,'soffit2',t)
        for k in range(-18,19):
            y=k*1.482
            d=sqrt(max(0,r*r-y*y))
            for si in (-1,1):
                soffit.block(ax(si*(22.46+d)/2,y),22.46-d,.045,z-.158,.081,'zinc',t)
        for si in (-1,1):
            for i in range(-7,8):
                soffit.cyl(ax(i*2.95+1.,si*22.51),.177,z-.171,.081,'nightlight',10)
        soffit.solid(ring(c,r+.31,.43,96),z-.235,.247,'soffit2','trim')
        soffit.save()
    for j in range(-7,8):
        x=j*2.95
        d=sqrt(max(0,r*r-x*x))
        for si in (-1,1):
            b.block(ax(x,si*(28.24+d)/2),.21,28.24-d,z+h,.28,'silver',t)
    b.save()
    for i in [384792927,384792928,384792929,384792930]:
        b=body(i);g=REG[i]['g']
        b.solid(g,8.97,5.91,'glass3','graphite')
        for a,d in edges(g,2.):
            screen(b,a,d,9.3,5.35,'glass3',2.,1,.1,.1,'metal')
            if HI and dist(a,d)>12 and abs(sin(angle(a,d)-t))<.42:
                for h0 in np.arange(9.52,14.808,.347):
                    b.band(a,d,.331,h0,.094,'starsilver',.04,.239)
                axis=Axis(a,angle(a,d))
                for x in np.arange(.21,dist(a,d),2.988):
                    b.block(axis(x,-.299),.091,.183,9.183,5.603,'silver',axis.t)
        cap(b,g,15.,.21,.13,'zinc','tar',False);b.save()
from arts_centre import yijia
from phase_one import portal,tongxin,jishi
def central():
    library();star();yijia();tongxin();jishi()
    portal(263926505,(-157.773,-83.347),.007,29.33,13.89)
    portal(263926504,(3.065,-228.181),pi/2,30.915,14.291)
    from phase_one import symposium
    for i in (263925946,135405204):symposium(i)
if __name__=='__main__':
    central();print(stats)
