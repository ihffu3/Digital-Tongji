"""Sculpted, non-specific adult faces for the architectural scale figures.
All features are original geometry. There are no captured portraits or identity data.
Dimensions of the anatomical sections below are in millimetres, facing local +X.
"""
from kit import *
from scatter import oval
from arbor import normalized,pipe
from math import exp,tau
from functools import lru_cache
palette("""
hmSclera=e2d5c5 hmLid=905949 hmShadow=683e30 hmWarm=805141 hmLip=b46055 hmLower=cf7868
hmMouth=743b33 hmDeep=744239 hmNose=704333 hmEar=a46e50 hmAmber=482b20 hmRim=271917
hmPupil=171416 hmCatch=f7f7f6 hmBrow=302224 hmDark=17171a hmRaven=201c1c hmWarmLock=2c2320
hmBrown=3f2d26 hmCocoa=4c3226 hmAuburn=644533 hmGold=836147 hmMid=343033 hmRed=512720
hmGrain=2d2321 hmMetal=514942 hmPowder=866e55 hmBone=8d7368 hmLipDeep=9a534c hmLowerDeep=ae675d
hmBlink=3a2122 hmLipLine=5d2f2a hmBand=464456 hmNavy=26273c hmRosy=99594d hmCopper=a3734e
""")
def sq(x):return x*x
def soft(x):return max(.0,min(1.,x))
def blend(t):
    t=soft(t);return t*t*(3.-2.*t)
def gauss(x):return exp(-x*x)
def ellipse(b,p,r,m,n=10,l=6,az=0.):
    return oval(b,p,r,m,n,l,az)
def grid(b,rows,mat,wrap=False,invert=False):
    """Indexed strips. One shared edge at every join keeps the normal continuous."""
    v=[];fs=[];n=len(rows[0]);L=len(rows)
    for i,row in enumerate(rows):
        v.extend(row)
        if not i:continue
        for j in range(n if wrap else n-1):
            k=n*(i-1)+j;l=n*(i-1)+(j+1)%n
            fs.append((k,k+n,l+n,l)if invert else(k,l,l+n,k+n))
    b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
    b.batch(v,fs,mat)
def thread(b,path,widths,m,n=5):
    if isinstance(widths,(float,int)):widths=[widths]*len(path)
    pipe(b,path,widths,m,n,False)
def active(x):return (x+1.)*.5
def quadratic(p,q,r,t):
    u=1-t
    return tuple(a*u*u+2*c*u*t+d*t*t for a,c,d in zip(p,q,r))
def cubic(p,q,r,s,t):
    u=1-t
    return tuple(a*u**3+3*c*u*u*t+3*d*u*t*t+e*t**3 for a,c,d,e in zip(p,q,r,s))
def rounded(b,path,m,w,h,normal=(0,0,1),sides=6,taper=None):
    """Parallel transport for flattened strands and fabric bindings."""
    rows=[];ref=normal
    for i,p in enumerate(path):
        head=path[max(0,i-1)];tail=path[min(i+1,len(path)-1)]
        v=normalized(tuple(x-y for x,y in zip(tail,head)))
        a=normalized(cross(v,ref));ref=cross(a,v)
        t=i/(len(path)-1)
        size=taper(t)if taper else .24+.845*max(0.,sin(t*pi*.928))**.731
        rows.append([tuple(q+size*(n*w*cos(j*tau/sides)+c*h*sin(j*tau/sides)) for q,n,c in zip(p,a,ref)) for j in range(sides)])
    # cross(a,ref) is negative along v.
    grid(b,rows,m,True,True)
def strand(b,pts,w,h,m,normal=(0.,0.,1.),n=7,sides=5,tip=.09):
    path=[cubic(*pts,j/n)for j in range(n+1)]
    rounded(b,path,m,w,h,normal,sides,lambda t:.86*sin(pi*(.083+.917*t))**.643+tip)
    return path
class Sculpt:
    def __init__(self,i,skin,f,cut):
        self.i=i;self.f=f;self.cut=cut;self.tone=skin
        self.seed=random.Random(i*3967+814+f*2293+cut)
        r=self.seed.uniform
        self.dark=skin in ('humskin3','humskin5')
        self.jaw=r(.938,1.012)-f*.069
        self.height=r(.979,1.017)-f*.023
        self.width=r(.981,1.052)-f*.021
        self.depth=r(.981,1.036)-f*.024
        self.eyeY=r(30.3,33.8);self.eyeZ=r(104.,109.)
        self.lid=r(4.16,5.37)+.67*f
        self.cheek=r(1.55,3.45)
        self.slant=r(-.51,1.738)
        self.brow=r(2.,4.517)+f
        self.nose=r(15.,19.)-f*2.
        self.mouth=r(18.95,22.28);self.corner=r(.41,3.75)
        self.fronts={}
        # z, posterior extent, anterior extent, half-width. The jaw recedes
        # into the neck while the forehead curves back underneath the hair.
        self.levels=[
           (0.,61.,65.,8.),(2.,46.,75.,18.),(5.,33.,81.,24.),(11.,17.,84.,33.),
           (18.,-7.,85.1,44.),(25.,-23.,83.2,52.),(33.,-36.,86.,58.),(39.,-44.,88.,60.5),
           (43.,-49.,89.,61.9),(48.,-55.,88.7,63.),(53.,-61.,88.,64.3),(61.,-70.,87.5,66.),
           (66.,-76.,87.3,67.5),(69.,-81.,88.,68.),(72.,-85.,88.,68.7),(75.,-88.,88.6,69.3),
           (78.,-90.,89.,69.92),(82.,-92.,89.,70.8),(87.,-95.,88.1,71.6),(93.,-97.,86.6,72.),
           (99.,-99.,85.7,72.),(104.,-100.,85.,71.5),(108.,-100.8,84.9,71.4),
           (112.,-101.,85.2,71.5),(116.,-101.,86.4,71.5),(121.,-100.8,88.8,71.8),
           (127.,-100.,90.,72.6),(133.,-99.,89.6,73.3),(141.,-97.,89.1,74.15),
           (151.,-94.,88.1,74.),(163.,-89.,85.,72.),(174.,-83.,81.,69.),(186.,-75.,74.5,64.5),
           (198.,-65.,63.,55.),(207.,-51.,49.,43.),(214.,-35.,32.,30.),
           (218.,-17.,15.,13.5),(219.,-6.,4.,4.)]
        self.lines={p[0]:p[1:]for p in self.levels}
    def section(self,z):
        a=self.lines.get(z)
        if a:return a
        j=next((i for i,v in enumerate(self.levels) if v[0]>=z),len(self.levels)-1)
        l,r=self.levels[max(0,j-1)],self.levels[j]
        a=lerp(l[1:],r[1:],soft((z-l[0])/max(.0001,r[0]-l[0])))
        self.lines[z]=a
        return a
    def front(self,y,z):
        # Separate medial bridge, pad and alae. The eyelids follow the
        # same orbital field as the brow, so no eye floats off the head.
        back,front,w=self.section(z)
        w*=1.+(self.jaw-1.)*(1.-blend((z-8.)/82.))
        Y=abs(y);r=min(1.,Y/w)
        c=sqrt(max(0.,1.-r*r))
        x=(back+front)*.5+(front-back)*.5*c*(1.+(.25+.061*self.f)*r*r*blend(z/59.))
        b=gauss((Y-self.eyeY)/17.)
        d=z-self.eyeZ
        socket=(-5.82*gauss(d/7.4)+2.61*gauss((d-15.)/7.55)+.86*gauss((d+9.)/4.85))*b
        cheek=self.cheek*gauss((Y-42.)/18.51)*gauss((z-87.4)/13.36)
        cheek-=1.98*gauss((Y-49)/13.4)*gauss((z-57.)/17.77)
        ridge=self.nose*(.556*gauss((z-95.)/20.4)+.792*gauss((z-78.2)/7.49))*gauss(y/(6.78+1.78*gauss((z-81.)/8.)))
        wing=8.334*gauss((Y-10.91)/5.86)*gauss((z-74.0)/5.346)
        bridge=4.48*gauss((z-70.)/6.)*gauss(y/3.185)
        upper=1.323*gauss((z-56.)/9.33)*gauss((Y-4.327)/2.389)
        lip=2.41*gauss((z-45.)/8.237)*gauss(Y/15.7)-1.665*gauss((z-45.)/6.16)*gauss((Y-self.mouth)/3.111)
        fold=-1.734*gauss((Y-17.-(66.-z)*.335)/2.792)*gauss((z-58.)/11.133)
        return x+(socket+cheek+ridge+wing+bridge+upper+lip+fold)*blend(c*2.3)
    def surface(self,y,z,up=0.):
        return (self.front(y,z)+up,y,z)
    def head(self,b):
        rows=[]
        # Narrow irregular steps along the nose and lips, coarser along the nape.
        angles=[(i-30)*pi/60 for i in range(60)]+[pi/2+j*pi/17 for j in range(17)]
        for z,back,front,w in self.levels:
            ring=[]
            w*=1.+(self.jaw-1.)*(1.-blend((z-8.)/82.))
            for t in angles:
                y=w*sin(t)
                x=self.front(y,z) if abs(t)<1.570795 else (back+front)*.5+(front-back)*.5*cos(t)
                ring.append((x,y,z))
            rows.append(ring)
        grid(b,rows,self.tone,True)
        b.face(rows[0][::-1],self.tone,True);b.face(rows[-1],self.tone,True)
        for s in (-1,1):
            for d in (0,):
                # Darker nostril inset stays flush with the deformed surface.
                rows=[]
                for j in range(4):
                    row=[]
                    for k in range(10):
                        t=(k/9-.5)*2;y=s*(9.12+3.326*t)
                        z=71.533+.836*t+(j/3-.5)*2.018*sqrt(max(.007,1-t*t))
                        row.append(self.surface(y,z,.679))
                    rows.append(row)
                grid(b,rows,'hmNose',False,s<0)
            ellipse(b,(-7.,s*70.,95.),(13.2,8.66,26.7),self.tone,13,8,-.128*s)
            ellipse(b,(-5.,s*77.13,96.),(7.1,3.377,14.5),'hmEar'if not self.dark else'hmDeep',10,6)
            ring=[(-6.+10.4*cos(t)+.45*sin(t),s*(76.881+1.47*sin(t)),96.+21.46*sin(t))for t in np.linspace(-1.213,4.644,20)]
            thread(b,ring,[2.013+1.018*sin(t)**2 for t in np.linspace(-1.213,4.644,20)],self.tone,7)
            thread(b,[(-9.,s*80.44,81.),(-12.,s*80.36,99.),(-8.,s*80.2,109.),(-1.,s*79.42,112.)],[.98,2.006,1.923,.746],self.tone)
            ellipse(b,(3.,s*78.74,91.),(5.,3.03,6.29),self.tone,8,5)
            self.eye(b,s)
        self.lips(b)
    def eye(self,b,s):
        y0=self.eyeY;z0=self.eyeZ-.32*s
        hw=13.398+self.f*.851
        def bounds(t):
            z=z0+t*self.slant-.671*t*t
            w=max(.021,1.-t*t)**.736
            return z-w*(self.lid*.692+.203*t),z+w*(self.lid+.407*t)
        def globe(t,z,offset=0.):
            y=(y0+hw*t)*s
            lo,hi=bounds(t)
            # Slightly convex globe behind the two eyelid folds.
            x=(self.front(y,z0)+1.036+3.526*(1.-t*t)-.046*(z-z0)**2)
            return max(x,self.front(y,z)+.436)+offset,y,z
        def rim(t,v,h=0.):
            lo,hi=bounds(t);return globe(t,lo+v*(hi-lo),h)
        line=[(j/12.-1.)for j in range(25)]
        grid(b,[[rim(t,j*.25)for t in line]for j in range(5)],'hmSclera',False,s<0)
        for v in (1,0):
            dr=1 if v else -1
            rows=[]
            for j in range(5):
                r=j/4;ps=[]
                for t in line:
                    x,y,z=rim(t,v)
                    w=(1.17+3.241*max(.0,1-t*t)**.486)*dr
                    dz=z+r*w
                    ps.append(((1-r)*(x+.328)+r*(self.front(y,dz)-.213)+1.143*sin(r*pi),y,dz))
                rows.append(ps)
            grid(b,rows,self.tone,False,s*dr<0)
            thread(b,[rim(t,v,.433)for t in line],
                   [(.961 if v else .409)*(.301+.749*sqrt(max(.0,1-t*t)))for t in line],
                   'hmBlink'if v else('hmLid'if not self.dark else'hmDeep'),5)
            if v:
                pts=[self.surface(y,z+(.324 if j in (0,24)else .106),.237)for j,(x,y,z) in enumerate(rows[-1])]
                thread(b,pts,[.079+.22*(1.-t*t) for t in line],'hmLid'if not self.dark else'hmDeep',4)
        center=self.i%5*.227-.531
        eyeH=z0+.347
        for radius,m,zoff in ((5.88,'hmRim',.184),(5.291,'hmAmber',.316),(3.538,'hmPupil',.44)):
            def iris(x,k):
                a=.995*x
                t=(radius*a+center)/hw
                reach=radius*sqrt(1.-a*a)
                l,h=bounds(t)
                start=max(eyeH-reach,l+.074);end=min(eyeH+reach,h-.109)
                return globe(t,start+(end-start)*k,zoff)
            grid(b,[[iris(t,k/4)for t in line]for k in range(5)],m,False,s<0)
        ellipse(b,globe((center-1.69*s)/hw,eyeH+1.871,.572),(.583,.959,.882),'hmCatch',8,4)
        ellipse(b,globe((center+1.7*s)/hw,eyeH-.618,.531),(.146,.24,.246),'hmCatch',6,3)
        # Individual brows have a broad root and a short falling tail.
        def brow(t,k):
            y=s*(13.03+t*39.14)
            peak=4.735*sin(t*pi*.917)
            z=z0+11.196+self.brow+peak-2.982*t*t+(k-.451)*(5.17-.974*self.f)*(.38+.73*max(0.,1-t**2.6))
            return self.surface(y,z,.368+.537*sin(k*pi))
        steps=[t/17 for t in range(18)]
        grid(b,[[brow(t,k/3)for t in steps]for k in range(4)],'hmBrow',False,s<0)
        for j in range(13):
            u=.038+j*.0718
            a=brow(u,0.);c=brow(u+.051,1.136)
            thread(b,[(a[0]+.261,*a[1:]),(c[0]+.315,*c[1:])],[.278,.043],'hmDark',4)
    def lips(self,b):
        def p(x,t,upper):
            u=abs(x);k=max(.012,1.-u*u)**.806
            z=43.612+self.corner*u**2.3-.412*gauss(x/.314)+.431*gauss((u-.289)/.217)
            if upper:z+=t*k*(3.998+2.223*gauss((u-.247)/.211))
            else:z-=t*k*(5.167+.591*self.f)
            y=self.mouth*x
            lip=(.394+k*(1.956+(.766 if upper else 1.26)*sin(t*pi)))*(1.-.986*t*t)
            return self.surface(y,z,lip)
        spacing=[(j/15.-1.)for j in range(31)]
        for upper in [False,True]:
            grid(b,[[p(x,j/5,upper)for x in spacing]for j in range(6)],('hmLipDeep'if self.dark else 'hmLip'if self.f else'hmRosy')if upper else('hmLowerDeep'if self.dark else 'hmLower'if self.f else'hmLip'),False,not upper)
        thread(b,[p(t,0.,True)for t in spacing],[.153+.444*(1-t*t)for t in spacing],'hmLipLine',5)
    def spectacles(self,b):
        metal='hmMetal' if self.i in (0,7,11)else 'hmNavy'
        fine=self.i in (0,7)
        h=19.877 if fine else 16.862
        w=23.312
        style=.91 if fine else .61
        size=1.021 if fine else 1.89
        for s in (-1,1):
            def rim(t):
                sp=lambda a:math.copysign(abs(a)**style,a)
                y=33.643+w*sp(cos(t))
                return (99.54-.217*(y-33.643),s*y,self.eyeZ-1.74+h*sp(sin(t))+.936*cos(t))
            thread(b,[rim(j*tau/32)for j in range(33)],size,metal,6)
            thread(b,[rim(2.918), (106.619,s*5.,self.eyeZ+4.97),(107.182,0.,self.eyeZ+5.169)],size+.22,metal,6)
            thread(b,[rim(.362),(91.97,s*65.31,self.eyeZ+5.226),(83.91,s*67.479,self.eyeZ+5.69),(16.,s*78.72,116.88),(-11.,s*79.918,114.76),(-26.,s*79.166,98.)],[1.759,2.061,1.769,1.522,2.137,1.869],metal,6)
            ellipse(b,(92.892,s*65.337,self.eyeZ+4.76),(3.14,1.92,2.057),'hmPowder',6,4)
            thread(b,[rim(3.487),(100.354,9.41*s,self.eyeZ-4.1),(96.485,9.821*s,self.eyeZ-7.138)],.854,metal,6)
            ellipse(b,(92.748,9.824*s,self.eyeZ-7.916),(3.892,1.978,5.341),'hmBone',9,5)
    def hair(self,b):
        i=self.i;f=self.f;cut=self.cut
        rng=self.seed
        side=1 if i%4<2 else -1
        base,mid,light,shadow=[
            ('hmDark','hmRaven','hmMid','hmDark'),
            ('hmRaven','hmWarmLock','hmBrown','hmDark'),
            ('hmWarmLock','hmBrown','hmCocoa','hmRaven'),
            ('hmDark','hmRaven','hmGrain','hmDark'),
            ('hmBrown','hmCocoa','hmAuburn','hmWarmLock'),
            ('hmRaven','hmDark','hmMid','hmDark')][cut]
        bob=f and cut in (1,3)
        tied=f and cut in (2,5)
        crop=not f and cut==4
        # Contoured edge of the hairline dips at each temple, then clears the ears.
        def hairline(t):
            c=cos(t)
            return 50.+53.*blend((c+.716)/.628)+59.*blend((c-.166)/.62)+14.*gauss(c/.13)-7.2*gauss((c-.215)/.074)+2.83*sin(6*t+i)+1.967*cos(t*11)+f*(9.3*blend((c-.35)/.47)+6.84*gauss((sin(t)-side*.248)/.158))
        def shell(t,v,dy=0.):
            h=hairline(t)
            a=math.asin((h-111.)/119.)
            q=a+(pi/2-a)*v
            s,c=sin(q),cos(q)
            boost=(.25 if crop else 1.)*(2.21+5.354*max(.0,cos(t)))*sin(v*pi)
            r=(.87*cos(t*6.0+v*4.0)+.68*sin(9.*t-v*4.62))*sin(v*pi)+boost+dy
            x=-5.+(108.54+r)*cos(t)*c
            w=(81.76+r+1.714*bob)*c
            z=111.+(116.4+r+3.27*(not crop))*s
            if z<224.:
                # The temple is flatter than a sphere. Follow the actual
                # head section here, including the lateral frontal bone.
                weight=1.-blend((z-207.)/17.)
                back,fr,width=self.section(min(z,218.))
                if cos(t)>0:
                    xa=(back+fr)*.5+((fr-back)*.5*(1.+(.25+.061*f)*sin(t)**2)+7.18+dy)*cos(t)
                    x+=max(0.,xa-x)*weight*blend(cos(t)*5.4)
                w+=max(0.,width+6.34+dy-w)*weight
            return (x,w*sin(t),z)
        n=64
        steps=[j*tau/n for j in range(n)]
        rows=[[(x*.838,y*.79,z+10.32) for x,y,z in (shell(t,0.)for t in steps)]]
        rows+=[[shell(t,j/14.04)for t in steps] for j in range(15)]
        grid(b,rows,base,True)
        b.face(rows[-1],base,True)
        # Strands sweep across the grain of the scalp. The layer underneath
        # gives every silhouette continuous volume at architectural distance.
        for j in range(56):
            a=tau*(j+rng.uniform(-.28,.28))/56
            def path(t):
                v=.96-t*.967
                return shell(a+(v-.13)*side*(.173 if tied else .541)+sin(6*v+j*.741)*.0334,v,1.14+rng.random()*.42)
            pts=[path(j/9)for j in range(10)]
            rounded(b,pts,rng.choice([base,base,mid,mid,shadow]),rng.uniform(2.19,5.51),.892,
                     (cos(a),sin(a),.34),5)
            if j%4==0:thread(b,[(x+cos(a),y+sin(a),z+.47)for x,y,z in pts],.347,light,4)
        if bob:
            tail=-93.4 if cut==3 else -9.37
            # One draped horseshoe shell with tucked-in ends behind the jaw.
            def curtain(t,v,extra=0.):
                p=shell(t,.531)
                end=tail+8.34*sin(8*t+.81)+5.13*cos(13*t)+19.*abs(sin(t))**3
                w=7.3*sin(t*5+v*5.)*v*v
                a=(119.7+extra+w)*cos(t)
                h=(87.22+extra+4.314*sin(t*8.-2.*v)+6.*sin(v*pi))*sin(t)
                return cubic(p,(-12.+118*cos(t),92*sin(t),134.),
                             (-14.+114.*cos(t),92.1*sin(t),12.),(-12.+a-.106*end,h,end),v)
            arc=[1.219+j/42.*(tau-2.438)for j in range(43)]
            plates=[[curtain(t,j/12.)for t in arc]for j in range(13)]
            grid(b,plates,base,False,True)
            inner=[[(x*.81,y*.832,z+4.65)for x,y,z in row]for row in plates]
            grid(b,inner,shadow)
            grid(b,[plates[-1],inner[-1]],mid)
            for j in (0,-1):
                grid(b,[[p[j]for p in face] for face in (plates,inner)],base,False,j<0)
            for j in range(63):
                a=1.073+(tau-2.146)*(j+rng.uniform(-.45,.45))/62
                depth=rng.uniform(-.234,4.25)
                tip=rng.uniform(.931,1.07)
                q=[curtain(a+cos(t*3.13+j*.189)*.053,t*tip,depth)for t in (k/9 for k in range(10))]
                rounded(b,q,rng.choice([base,mid,shadow,base]),rng.uniform(3.,7.4),2.215,(cos(a),sin(a),0.))
                if j%2:thread(b,[(x+cos(a)*2.,y+sin(a)*2.,z) for x,y,z in q],.348,light,4)
        if tied:
            center=(-92.3,0.,181.2 if cut==5 else 146.8)
            x,y,z=center
            ellipse(b,center,(28.,23.,21.),base,14,8)
            ellipse(b,(x-12.,0.,z+4.),(12.7,24.,23.),'hmBand',16,9)
            if cut==5:
                k=(-125.,0.,205.3)
                ellipse(b,k,(35.2,42.9,34.31),base,18,11)
                for j in range(23):
                    a=j*tau/23
                    pts=[]
                    for v in np.linspace(-1.18,1.264,11):
                        t=a+v*1.12
                        pts.append((k[0]+35.1*sin(v),43.93*cos(v)*sin(t),k[2]+35.47*cos(v)*cos(t)))
                    rounded(b,pts,rng.choice([base,mid,shadow,mid]),5.,2.31,(0,sin(a),cos(a)))
            else:
                for j in range(29):
                    a=tau*j/29
                    d=rng.uniform(.42,1.)
                    q,h=sin(a)*d,cos(a)*d
                    pts=[(x-7.,q*14.,z+h*16.),(x-70.+h*36.,q*32.,z+58.+h*34.),
                         (-129.+h*36.,q*43.,-31.),(-184.+h*27.,q*36.-23.,-93.+rng.uniform(-17.,42.))]
                    strand(b,pts,rng.uniform(6.21,11.87),8.812,rng.choice([base,base,mid,shadow]),(0.,1.,.013),10)
        # The broad fold at the part splits into finer locks near the face.
        if f:
            for s in (-1,1):
                for j in range(12):
                    u=j/11
                    a=side*(17.9-11.9*u)
                    length=8.31+u*52. if bob else 90.4+u*37.
                    cub=[(47.-59.*u,a+u*11*s,214.8+10.*cos(u)),
                         (116.-43.*u,34.2*s,211.-u*2.63),
                         (91.-33.*u,79.*s,148.+u*6.8),
                         (15.+u*37.,s*(65.5+u*4.91),length)]
                    strand(b,cub,rng.uniform(4.31,8.28),4.91,rng.choice([base,mid,mid,shadow]),(.43,s*.11,1.),10)
                for j in range(4):
                    cub=[(77.,37.*s,184.),(82.,60.*s,147.),(43.+3.7*j,67.9*s,109.),(32.+3.4*j,s*64.,rng.uniform(44.,106.))]
                    strand(b,cub,.44+j*.252,.431,mid,(0,0,1),9,4)
                for j in range(8):
                    u=j/7
                    y=side*21.-4.*s*u
                    a=47.-u*21.
                    pts=[(35.+4.*u,y,219.3),(88.+7.*u,y+4.6*s,213.4),
                         (87.-9.*u,s*(45.+18.*u),164.+24.*u),(a,s*69.,119.+u*28.)]
                    strand(b,pts,rng.uniform(4.17,6.58),3.47,rng.choice([mid,base,base]),
                           (1.,.0,.134),10)
            # A second part controls the curved edge above the forehead.
            for j in range(13):
                t=j/12.
                dep=sin(t*pi)
                cub=[(56.-11.*t,side*(16.-7.*t),212.3+4.*t),(94.+3.*dep,side*(6.-14.*t),194.+8.*t),
                     (91.-4.*t,-side*(41.+12.*t),151.+29.*t),(58.-19.*t,-side*(61.+9.*t),123.+18.*t)]
                strand(b,cub,4.11,3.67,rng.choice([base,base,mid]),(.315,0,1.),9)
        elif not crop:
            for j in range(28):
                u=(j+rng.uniform(-.314,.31))/27
                cluster=.24+gauss((u-.36)/.275)
                y=side*(-63.+126.*u)
                x=72.+34.*(1.-(2.*u-1.)**2)
                root=(34.-17.*u,.536*y+side*19.,212.+12.*sin(pi*u))
                dest=144.8+12.23*cos(6.39*u+i)-6.55*sin(17.*u)+rng.uniform(-10.31,6.33)
                q=[root,(x-11.1,y+22.4*side,233.-23.9*abs(2.*u-1.)),
                   (x+4.61,y-8.51*side,189.+6.*sin(4.*u)),(x-13.-3.18*cluster,y-19.62*side*sin(pi*u)**2+4.13*side*cos(13.*u),dest)]
                strand(b,q,rng.uniform(4.4,7.02),4.333,rng.choice([mid,shadow,base,base]),(0.,side,.294),9,6)
                if j%2==0:
                    strand(b,[(x+4.33,y+1.89*s*side,z+2.21-11.24*(s==3)) for s,(x,y,z) in enumerate(q)],
                           .677,.384,rng.choice([light,base]),(0.,side,.19),10,4)
            for s in (-1,1):
                for j in range(5):
                    k=j/4
                    strand(b,[(31.,s*46.,194.),(85.-38*k,68*s,209.),(50.-33*k,85.*s,143.),(16.+19*k,71*s,94.+14*k)],
                           7.,4.113,rng.choice([base,mid]),(0,s,.15),8,5)

@lru_cache(maxsize=28)
def sculpt(index,cut,tone,f):
    person=Sculpt(index,tone,f,cut)
    b=Body('Portrait',None)
    person.head(b)
    person.hair(b)
    if index in (0,3,5,7,11):person.spectacles(b)
    b.v=[(.001*x*person.depth,.001*y*person.width,.001*z*person.height) for x,y,z in b.v]
    return b

def head(b,cut,tone,f,mode,u):
    # Cache neutral portraits separately from gait, pose and phone gestures.
    s=sculpt(b.index,cut,tone,f)
    iv=len(b.v);irec=len(b.f)
    b.v.extend(s.v)
    b.f.extend(tuple(j+iv for j in q)for q in s.f)
    b.m.extend(s.m)
    b.smooth.extend(irec+i for i in s.smooth)
