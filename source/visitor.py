"""A tiny visitor in the spring cherry. Original sculpt in mm for JS1/02."""
from spray import *

def insect(b,rng):
    # Body triad. The head is by the stamens; the thorax and the abdomen
    # follow the slope away from the cupped flower.
    origin=(25.251,-9.621,3.327)
    axis=normalized((.857,-.417,-.19))
    width=normalized(cross((0.,0.,1.),axis))
    up=cross(axis,width)
    def to(x,y,z):
        return tuple(origin[k]+x*axis[k]+y*width[k]+z*up[k] for k in range(3))
    def band(seq,n,m):
        pts=[]
        for x,y,z,r,h in seq:
            for j in range(n):
                a=j*2*pi/n
                pts.append(P(to(x,y+r*cos(a),z+h*sin(a))))
        for k in range(len(seq)-1):
            f=[(i+k*n,(i+1)%n+k*n,(i+1)%n+(k+1)*n,i+(k+1)*n)for i in range(n)]
            b.smooth.extend(range(len(b.f),len(b.f)+len(f)))
            i=len(b.v)
            if k==0:b.v.extend(pts)
            else:i-=len(pts)
            b.f.extend(tuple(val+i for val in q)for q in f)
            b.m.extend([m[min(k,len(m)-1)]]*n)
    # Warm amber joinings separate six curved dark plates.
    profile=[(1.57,.0,-.11,.33,.37),(2.19,.0,-.22,1.162,1.254),(2.888,.03,-.231,1.501,1.599),
             (3.062,.04,-.253,1.58,1.676),(3.831,.068,-.297,1.729,1.85),
             (4.069,.073,-.32,1.714,1.858),(4.852,.11,-.369,1.741,1.84),
             (5.031,.117,-.422,1.679,1.779),(5.874,.134,-.498,1.502,1.658),
             (6.067,.142,-.528,1.446,1.561),(6.878,.17,-.664,1.177,1.36),
             (7.038,.18,-.706,1.064,1.25),(7.72,.21,-.82,.693,.851),
             (7.831,.233,-.854,.619,.755),(8.312,.279,-.904,.111,.168),(8.398,.28,-.949,.021,.042)]
    band(profile,32,('insectskin','insectvelvet','insectgold','insectdark','insectgold','insectdark','insecthair','insectdark','insecthair','insectdark','insecthair','insectskin','insecthair','insectdark','insectdark'))
    bead(b,origin,(2.373,1.836,2.173),'insectvelvet',26,14,-.44)
    bead(b,to(-2.942,0.,.02),(1.437,1.555,1.76),'insectskin',24,14,-.44)
    for side in (-1,1):
        bead(b,to(-3.01,1.094*side,.09),(1.049,.678,1.329),'insecteye',20,12,-.55)
        bead(b,to(-3.674,1.039*side,.913),(.102,.126,.116),'insecteyelet',9,6)
        def leg(points,r,col,n=8):
            line(b,[to(x,y*side,z)for x,y,z in points],r,col,n)
        leg([(-3.65,.5,.777),(-4.39,.563,.835),(-4.936,.886,1.801),(-6.271,1.374,2.052),(-6.942,1.796,1.987)],
            [.147,.114,.088,.097,.066],'insectskin')
        leg([(-3.663,.351,-.486),(-4.121,.39,-.571),(-4.72,.16,-.812),(-5.084,0.,-.89)],
            [.241,.198,.101,.041],'insectdark')
        # Coxa, femur, tibia and short tarsal segments.

        paths=[
          [(-1.44,.82,-.88),(-2.67,1.971,-1.33),(-3.771,1.621,-1.182),(-4.19,1.139,-1.891),(-4.643,1.39,-1.929),(-5.417,1.575,-2.069)],
          [(-.16,1.02,-1.19),(-.432,2.113,-2.106),(-1.931,2.971,-2.728),(-2.766,2.839,-2.794),(-3.229,2.913,-3.141),(-4.712,3.18,-3.28)],
          [(1.17,.915,-1.31),(1.669,1.811,-1.97),(1.16,2.311,-3.64),(.822,2.196,-4.189),(.386,2.141,-4.601),(-.427,1.989,-4.727)]]
        for j,path in enumerate(paths):
            leg(path,[.297,.271,.225 if j<2 else .341,.162,.099,.061],'insectdark')
            for x,y,z in path[1:3]:bead(b,to(x,y*side,z),.229,'insectskin',8,5)
            if j==2:
                bead(b,to(1.371,side*2.171,-2.963),(.581,.491,.811),'insectwax',13,7)
                for i in range(36):
                    a=i*2.4;h=rng.uniform(-1.,1.);t=sqrt(1.-h*h)*.489
                    bead(b,to(1.371+t*cos(a),2.171*side+t*sin(a),-2.96+.741*h),.103,'sakura_pollen',5,3)
        # Two superposed veined membranes; outlining veins and cross veins
        # follow the arc rather than lying in a single flat plane.
        for j,L in enumerate((8.292,6.091)):
            def point(t,h):
                x=-.372+t*L
                a=t*pi
                yz=h*((1.476 if j==0 else 1.036)*max(.01,sin(t*2.971))**.504)
                y=side*(1.111+t*(3.289+j*1.1)+yz)
                z=1.34+t*(5.942-j*2.014+.908*side)+.454*sin(a)+yz*.477
                return to(x,y,z)
            K=15
            v=[P(point(k/K,a))for k in range(K+1)for a in [-1.,-.5,0.,.5,1.]]
            f=[(5*i+d,5*i+d+5,5*i+d+6,5*i+d+1)for i in range(K)for d in range(4)]
            b.smooth.extend(range(len(b.f),len(b.f)+len(f)))
            b.batch(v,f,'insectwing')
            for v in (-1.,-.314,.429,1.):
                line(b,[point(t/K,v) for t in range(K+1)],[.045-t*.0017 for t in range(K+1)],'insectvein',5)
            line(b,[point(1.,v)for v in (-1.,-.314,.429,1.)],.021,'insectvein',4)
            for k in (.314,.578,.704):
                line(b,[point(k+.051,v) if i%2 else point(k,v)for i,v in enumerate((-1.,-.314,.429,1.))],.022,'insectedge',4)
    # Fuzz on the thorax and fine bands of setae on the abdomen.
    for j in range(1732):
        a=j*2.4;u=rng.uniform(-1.,1.);s=sqrt(1-u*u);x=s*cos(a);y=s*sin(a);z=u
        if abs(x)>.851:continue
        f=rng.uniform(.151,.569)
        root=to(2.259*x,1.794*y,2.012*z)
        tip=to(2.374*x+.258+f*x,1.874*y+f*y,2.129*z+f*z)
        line(b,[root,tip],[.027,.006],rng.choice(['insecthair','insectvelvet','insectcream','insectdark']),3)
    for x,y,z,W,H in profile[2:-2:2]:
        for k in range(96):
            t=k*.065+1.31
            line(b,[to(x,y+W*cos(t),z+H*sin(t)),to(x+.293,y+(W+.139)*cos(t),z+(H+.151)*sin(t))],[.023,.004],'insecthair',3)
