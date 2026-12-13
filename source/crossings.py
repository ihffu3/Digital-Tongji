"""Individual bridges across Xiao Wutang and Tongzhou He, with exposed arch ribs."""
from terrain import *
import weather
from scatter import oval
palette('whitebridge=c9cac4 brightarch=e6e7e2 ironplate=555550 wire=7e8484 bridgechalk=ccccc7')
def box_girder(b,ax,x0,x1,y0,y1,z0,z1,d,m):
    p=[ax(x0,y0,z0),ax(x1,y0,z1),ax(x1,y1,z1),ax(x0,y1,z0)]
    q=[(x,y,z-d) for x,y,z in p]
    b.batch(q+p,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
def butterfly(b,a,l):
    # The shallow deck and inclined white tubes are separately modelled.
    n=60 if HI else 30
    for j in range(n):
        x0=l*(j/n-.5);x1=l*((j+1)/n-.5)
        z0=.114+3.61*j/n*(1-j/n)
        z1=.114+3.61*(j+1)/n*(1-(j+1)/n)
        box_girder(b,a,x0,x1,-3.43,3.43,z0,z1,.293,'concrete')
        box_girder(b,a,x0,x1,-3.23,3.23,z0+.039,z1+.039,.043,'apron')
        for s in [-1,1]:
            y=s*3.44
            box_girder(b,a,x0,x1,y-.133,y+.133,z0+.95,z1+.95,1.24,'whitebridge')
            box_girder(b,a,x0,x1,y-.209,y+.209,z0-.19,z1-.19,.13,'silver')
            box_girder(b,a,x0,x1,y-.15,y+.15,z0+1.05,z1+1.05,.112,'metal')
            b.rod(a(x0,y,z0+1.095),a(x1,y,z1+1.095),.058,'ironplate',8)
            if j%3==0:b.block(a(x0,y+.135*s),.017,.013,z0-.185,1.153,'wire',a.t)
    span=l+3.7
    for s in [-1,1]:
        def rib(u):return a(span*(u-.5),s*(3.75+4*u*(1-u)*1.78),.065+4*u*(1-u)*7.21)
        for j in range(n):b.rod(rib(j/n),rib((j+1)/n),.162,'brightarch',14)
        for j in range(1,17):
            u=j/17;x=(u-.5)*span
            t0=(x+.49)/l+.5
            z=.114+3.61*t0*(1-t0)
            p=rib(u)
            b.rod(rib(u-.00275),rib(u+.00275),.193,'metal',12)
            b.rod(rib(u-.0007),rib(u+.0007),.198,'graphite',12)
            b.rod(a(x+.49,3.68*s,z-.165),p,.022,'ironplate',8)
            b.block(a(x+.49,s*3.65),.132,.14,z-.168,.297,'iron',a.t)
            b.block(a(x+.49,s*3.604),.137,.147,z+.931,.167,'zinc',a.t)
            if HI:
                b.rod(a(x+.49,3.74*s,z-.02),a(x+.49,3.805*s,z-.02),.05,'metal',9)
                b.rod(p,(p[0],p[1],p[2]+.271),.043,'ironplate',7)
        for f in [-1,1]:
            b.block(a(f*(l*.5-.31),s*3.48),2.65,1.21,-.884,1.02,'stone',a.t)
            b.block(a(f*(span*.5-.36),s*3.83),1.31,1.24,-.05,.235,'stone',a.t)
        text3('桥铭 · 蝴蝶桥','蝴   蝶   桥',a(0,s*3.598,1.495),a.t+pi*(s>0),.697,'basalt',ROAD+'/跨水桥梁',.012)
def pierce(b,a,l,w,holes=True):
    h=2.29 if holes else 1.39
    z=lambda x:.168+h*(1-(x/(l*.5))**2)
    xs=np.linspace(-l*.5,l*.5,69)
    for x,y in zip(xs,xs[1:]):
        box_girder(b,a,x,y,-w*.5,w*.5,z(x),z(y),.235,'whitebridge')
        box_girder(b,a,x,y,-w*.5+.075,w*.5-.075,z(x)+.035,z(y)+.035,.037,'paving2')
        for s in [-1,1]:
            for z0 in (.24,.487,.741,1.003,1.16):
                b.rod(a(x,(w*.5-.073)*s,z(x)+z0),a(y,(w*.5-.073)*s,z(y)+z0),.038 if z0>1.1 else .024,'metal',7)
    for s in (-1,1):
        for x in np.linspace(-l*.5,l*.5,20):
            b.block(a(x,s*(w*.5-.073)),.068,.078,z(x),1.16,'metal',a.t)
        for j in range(6):
            x=s*(l*.5+3.8-j*.624)
            b.block(a(x,0),.647,w,.049,.035+j*.032,'stone',a.t)
    # Close spandrel at the abutments, circular openings tapering to the crown.
    ez=lambda x:z(x)-.47-(1.83 if holes else .49)*(abs(x)/(l*.5))**2
    g=Polygon([(x,z(x)-.086) for x in xs]+[(x,ez(x)) for x in reversed(xs)])
    if holes:
        for s in (-1,1):
            for j,rx in enumerate([.743,.491,.387,.278,.218,.159,.12]):
                x=(l/2-1.35-[0,1.63,2.89,3.87,4.73,5.45,6.056][j])*s
                y=.5*(z(x)+ez(x))-.044
                g=g-circ((x,y),rx,32)
    for s in (-1,1):
        q=Body('桥腹',ROAD)
        q.solid(g,-.178,.356,'whitebridge')
        b.batch([a(x,s*(w*.5-.16)-d,y) for x,y,d in q.v],q.f,'whitebridge')
        b.block(a(s*l*.5,0),1.61,w+.18,-1.,1.14,'concrete',a.t)
def detailed_bridge(b,i,p,q,w):
    a=Axis(lerp(p,q,.5),angle(p,q))
    l=dist(p,q)
    if i==164316004:butterfly(b,a,l)
    else:pierce(b,a,l,w+.37,i==1456423194)
def promenade():
    b=Body('小吴塘 · 亲水木栈道',STREET)
    for p,q in zip(riverside,riverside[1:]):
        d=dist(p,q);t=angle(p,q)
        a=Axis(p,t)
        b.band(p,q,3.75,.066,.116,'shadowwood')
        if HI:
            count=int(d/.183)
            for k in range(count):
                b.block(a((k+.5)*d/count,0),d/count-.0083,3.71,.18,.026,'deck' if k%4 else 'wood',t)
                if k%2==0:
                    for s in (-1,1):b.cyl(a((k+.5)*d/count,s*1.62),.012,.206,.0035,'iron',5)
        else:b.band(p,q,3.73,.181,.026,'deck')
        b.band(p,q,.125,.198,.09,'wood',.07,1.815)
        for j in np.arange(1,d,3.3):b.cyl(a(j,-1.56),.104,.201,.038,'lamp',8)
    b.save()
