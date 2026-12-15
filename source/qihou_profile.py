"""Qihou Gate. Recessed jambs and landings based on F1, F7 and G1.
The sloped reveals reproduce the apparent jambs. No surveyed dimensions.
"""
from facade import *
from phase_one import body,rail

def ledges(b,a,side,inner):
    # F1 and G1/20 show four vertically aligned landings. G1/24 supplies
    # the short open ends and the horizontal blades on the projecting face.
    c=.603
    d=1.529
    projection=1.492
    def p(x,y,z=None):return a(side*(inner-x),c+y,z) if z is not None else a(side*(inner-x),c+y)
    for j in range(4):
        h=7.448+3.736*j
        b.block(p(.727,0),1.537,2*d,h,.247,'tjlight3',a.t)
        b.block(p(.789,0),1.435,2*d-.034,h+.247,.032,'tjroof',a.t)
        b.block(p(.02,0),.075,2.236,h+.259,2.477,'tjcell2',a.t)
        for y in (-1.087,0.,1.087):
            b.block(p(.071,y),.072,.064,h+.252,2.547,'tjcasing',a.t)
        for z in (h+.277,h+2.481,h+2.762):
            b.block(p(.076,0),.065,2.216,z,.064,'tjcasing',a.t)
        for y in [-d+.065,d-.065]:
            b.block(p(.753,y),1.508,.103,h+.061,.322,'tjlight',a.t)
            rail(b,p(.029,y),p(projection,y),h+.359,.886,'trim',5)
        b.block(p(projection-.026,0),.086,2*d-.027,h+.214,.972,'tjcasing',a.t)
        for k in range(12 if HI else 4):
            z=h+.242+k*(.084 if HI else .263)
            b.block(p(projection+.029,0),.082,2*d-.021,z,.043,'tjlight',a.t)
        b.rod(p(projection,-d+.048,h+1.245),p(projection,d-.048,h+1.245),.036,'trim',8)
        if HI:
            for y in [-d+.092,d-.092]:
                b.block(p(.747,y),1.462,.103,h+.039,.043,'tjjoin',a.t)
                for k in range(9):
                    b.block(p(.156+k*.148,y),.021,.111,h+.098,.261,'tjgrey',a.t)
            b.block(p(1.267,d-.16),.216,.115,h-.131,.172,'tjcasing',a.t)
            b.block(p(1.267,d-.16),.169,.082,h-.144,.019,'lamp',a.t)

def qihou(i,c,t,L,w):
    b=body(i)
    b.props['门廊说明']='按 F1、F7、G1/20、G1/24 反推门洞开口、斜收边和四层挑台。外轮廓及柱内结构均无实测。'
    a=Axis(c,t)
    W,D=L*.5,w*.5
    pier=4.49
    inset=1.98
    inner=W-pier
    depth=D-inset
    H=REG[i]['h']
    h=H-3.77
    def face(vertices,material,reverse=False):
        b.face([a(*pt) for pt in (vertices[::-1] if reverse else vertices)],material)
    # The outer corners and bridge connections remain in the v13 positions.
    for side in (-1,1):
        footprint=a.poly((side*W,-D),(side*inner,-depth),(side*inner,depth),(side*W,D))
        b.solid(footprint,-.012,h+.012,'tjlight2')
        b.solid(footprint.buffer(.022,join_style=2),-.009,.231,'tjgrey')
        face([(side*W,-D,h),(side*W,D,h),(side*W,D,H),(side*W,-D,H)],'tjlight2',side<0)
        for r in (-1,1):
            # An inclined end panel finishes in the upper corner mitre.
            face([(side*inner,r*depth,h),(side*W,r*D,h),(side*W,r*D,H)],'tjlight2',r*side>0)
            p,q=a(side*inner,r*depth),a(side*W,r*D)
            v=Axis(lerp(p,q,.5),angle(p,q)+(pi if side*r>0 else 0))
            width=dist(p,q)
            if HI:
                for k in range(1,34):
                    z=k*.826
                    fraction=max(0.,(z-h)/(H-h))
                    x=-side*r*width*fraction*.5
                    b.block(v(x,-.012),width*(1-fraction),.013,z,.014,'tjjoin',v.t)
                for k in range(1,4):
                    x=side*r*(.5-k/4)*width
                    b.block(v(x,-.012),.014,.021,.241,h+(H-h)*k/4-.261,'tjjoin',v.t)
                for z in (1.795,5.461):
                    b.block(v(0,-.021),width,.036,z,.241,'tjlight',v.t)
                    for k in range(1,45):
                        b.block(v(width*(k/45-.5),-.042),.021,.016,z+.012,.217,'tjjoin',v.t)
                for k in range(1,4):
                    for z in (2.117,2.891,3.712,4.541,5.334):
                        b.cyl(v((k/4-.5)*width,-.028),.023,z,.047,'tjjoin',6)
            b.block(v(0,-.053),1.607,.079,2.993,.893,'tjedge',v.t)
            b.block(v(0,-.091),1.568,.024,3.016,.851,'porcelain',v.t)
            text3(REG[i]['name']+' · 石铭','启后',v(0,-.111,3.432),v.t,.602,'tjletter',CENT,.014)
            b.rod(a(side*inner,r*depth,h),a(side*W,r*D,H),.021,'tjjoin',6)
        for u,d,sign in [(W,D,1),(inner,depth,-1)]:
            x=side*(u+.009*sign)
            if HI:
                for k in range(1,30):
                    b.block(a(x,0),.019,d*2,.826*k,.013,'tjjoin',a.t)
                n=round(d*2/1.234)
                for k in range(n+1):
                    b.block(a(x,d*(2*k/n-1)),.021,.016,.224,h-.224,'tjjoin',a.t)
        ledges(b,a,side,inner)
        # Preserve the original glazing facing the Jiren and Jishi bridges.
        for j in range(1,5):
            z=j*4.116
            b.block(a(side*(W+.068),0),.141,2.673,z+.14,3.26,'tjcell',t)
            b.block(a(side*(W+.147),0),.077,.089,z+.077,3.39,'zinc',t)
            b.block(a(side*(W+.151),0),.092,2.711,z+2.65,.092,'zinc',t)
    # Sloped lintel faces meet the same diagonal joints as the towers.
    for r in (-1,1):
        face([(-inner,r*depth,h),(inner,r*depth,h),(W,r*D,H),(-W,r*D,H)],'tjlight2',r>0)
        if HI:
            for k in range(1,6):
                x=inner+pier*k/6
                y=r*(depth+inset*k/6+.006)
                z=h+(H-h)*k/6
                b.rod(a(-x,y,z),a(x,y,z),.009,'tjjoin',4)
            for k in range(-12,13):
                b.rod(a(k*inner/13,r*(depth+.006),h),a(k*W/13,r*(D+.006),H),.008,'tjjoin',4)
    face([(-W,-D,H),(W,-D,H),(W,D,H),(-W,D,H)],'roofgrit')
    face([(-inner,-depth,h),(inner,-depth,h),(inner,depth,h),(-inner,depth,h)],'tjlight',True)
    for side in (-1,1):
        b.block(a(0,side*(D-.106)),L,.212,H-.139,.146,'tjlight',a.t)
        b.block(a(side*(W-.107),0),.214,w-.424,H-.139,.146,'tjlight',a.t)
    for k in range(5):
        y=(k/4-.5)*(depth*2-.49)
        b.block(a(0,y),inner*2+.061,.375,h-.476,.491,'tjlight3',a.t)
        b.block(a(0,y),inner*2+.061,.421,h-.491,.041,'tjlight',a.t)
    for k in range(-3,4):
        b.block(a(inner*k/3.5,0),.227,depth*2-.48,h-.234,.246,'tjlight3',a.t)
    if HI:
        for x in (-.728,-.431,0.,.431,.728):
            for y in (-.272,.272):
                b.cyl(a(inner*x,y*depth),.112,h-.071,.087,'lamp',8)
    b.save()
