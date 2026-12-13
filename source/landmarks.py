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
from sky_ring import star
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
