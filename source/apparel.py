"""Cloth, footwear, books and handheld objects for architectural entourage.
Coordinates are metres, with X forward and Z vertical. Each moving actor uses a
constant mesh topology regardless of the sampled step of the gait.
"""
from portrait import ellipse, grid, thread, cubic, rounded, soft, gauss, blend
from kit import *
from arbor import normalized
from math import tau
palette("""
hmPiping=d1cfbf hmStitch=676363 hmEdge=383c45 hmSlider=939399 hmBadge=a37851
hmDry=ba906a hmShoe=d3d1c3 hmRimsole=f5efdf hmTread=454850 hmDot=807975
hmPhone=303436 hmPhoneEdge=6c7778 hmPhonePane=1a2730 hmScreen=1c1918 hmRing=819295
hmPage=d1c9b6 hmBluePrint=426477 hmPrint=8a867a hmBookBand=af5739 hmLoop=353940
hmFingernail=ce8975 hmFingernail2=b2725e hmFingernail3=855040
""")
def sp(x,p=.92):return math.copysign(abs(x)**p,x)
def sections(data,z):
    k=next((j for j,l in enumerate(data) if l[0]>=z),len(data)-1)
    a,c=data[max(0,k-1)],data[k]
    return lerp(a[1:],c[1:],soft((z-a[0])/max(1.e-6,c[0]-a[0])))
def path(b,pts,w,h,color,normal=(1,0,0),sides=6):
    rounded(b,pts,color,w,h,normal,sides,lambda t:1.)
def ribbon(b,pts,w,h,color,normal=(1,0,0)):
    path(b,pts,w,h,color,normal,8)

class Shirt:
    def __init__(self,b,raw,mode,loft):
        top,leg,sh,bag,cut,skin,f,kind=raw
        self.i=b.index;self.f=f;self.top=top;self.kind=kind;self.b=b
        self.bias=sin(4.31*b.index)*.023
        self.run=mode in ('run','crew')
        sit=self.sit=mode in ('seated','desk')
        self.base=.006 if self.run or sit else -.004
        w=1.-.077*f
        m=.012 if kind=='sweat' else .004 if kind=='knit' else .0
        h=self.base
        a=.127+m*.016
        self.data=[
            (h-.009,.005,.139,.187),(h-.003,.005,.141,.189),(h+.014,.004,.142,.192),
            (h+.031,.003,.141,.191),(h+.046,.001,.137,.184),
            (h+.064,-.002,.126+m,.179),(h+.081,-.004,.122+m,.169),
            (.104,-.003,.118+m,.162),(.127,-.004,.121+m,.166-.013*f),
            (.147,-.006,.119+m,.159-.014*f),(.169,-.003,.113+m,.156-.014*f),
            (.192,.0,.114+m,.159-.017*f),(.223,.007,.112+m,.164*w),
            (.239,.008,.116+m,.165*w),(.256,.008,.119+m,.172*w),
            (.291,.009,.121+m,.176*w),(.317,.011,.122+m,.181*w),
            (.342,.012,a+m,.184*w),(.377,.009,.126+m,.187*w),
            (.411,-.002,.118+m,.189*w),(.435,-.004,.109+m,.196*w),
            (.455,-.003,.101+m,.196*w),(.474,-.004,.092+m,.185*w),
            (.488,-.005,.082+m,.17*w),(.499,-.008,.082,.141*w),
            (.508,-.009,.078,.111*w),(.512,-.009,.073,.086),
            (.513,-.009,.061,.066)]
        # A fitted mesh surface is also used to place all stitches and buttons.
        rows=[]
        for z,x,r,t in self.data:
            rows.append([self.p(z,k*tau/40)for k in range(40)])
        grid(b,rows,top,True)
        b.face(rows[0][::-1],top);b.face(rows[-1],top)
        trim=kind in ('sweat','knit')
        if trim and not self.sit:
            loft(b,[(.0,0,h-.002,.144,.193),(.0,0,h+.006,.149,.2),(.0,0,h+.023,.157,.203),(.0,0,h+.034,.151,.196)],top,30,.864,.009)
        hem=[self.p(h+(.019 if trim else .008),j*tau/48,.0018)for j in range(49)]
        thread(b,hem,.00132,top,5)
        for s in (-1,1):
            thread(b,[self.p(z,s*1.634,.0004)for z,x,r,t in self.data[1:19]],.001168,top,4)
        # Neck is rounded at both ends and broadens where it joins the shoulders.
        loft(b,[(-.01,0,.467,.069,.073),(-.007,0,.497,.063,.062),(.001,0,.522,.054,.051),
               (.009,0,.545,.053,.048),(.017,0,.576,.054,.048),(.017,0,.629,.058,.055)],skin,23)
        other='humivory' if b.index%2 else top
        self.neckband(top if kind in ('sweat','button','knit','tee')else other)
        if kind=='button':self.button(loft)
        if kind=='sweat':self.hood(loft)
        if kind in ('run','sport','tee') and b.index%3!=0:
            # Tiny abstract woven patch on the left, following the fabric.
            col='humlogo'if top!='humivory' else 'humblue'
            grid(b,[[self.front(.046+j*.0056,.342+k*.0055,.0017)for j in range(7)]for k in range(4)],col)
            thread(b,[self.front(.05+j*.004,.35+.0031*cos(j*1.513),.0022)for j in range(8)],.00116,top,4)
        if mode in ('walk','phone','stand','chat')and b.index not in (2,4,6,10):
            self.pack(bag,loft)

    def p(self,z,t,pad=0.):
        x,r,w=sections(self.data,z)
        u,v=cos(t),sin(t)
        taper=gauss((z-.133)/.157)
        wave=.0024*sin(8*t+4.89*z+self.i)+.00117*cos(14*t-8*z)
        wrinkle=.00414*sin(z*86.+4.37*v+2.*sin(3.*t+.475*self.i))+.00285*cos(z*68.1-3.*u+v*8.32)
        dr=wave+(wrinkle+.00247*sin(15.*t-27.*z))*taper
        dr+=.00271*gauss((z-.391)/.078)*cos(t*7.13+3.12*z)
        cap=blend((.102-z)*11.06) if self.run else .716*blend((.097-z)*10.28)
        lift=(.046*u*u if self.run else .024)*cap
        if self.sit:lift+=.091*max(0.,u)**.835*blend((.232-z)/.228)
        return x+sp(u,.882)*(r+dr+pad+.022*cap),sp(v,.899)*(w+dr+pad+.015*cap),z+.00231*sin(4*t+self.bias*37)*taper+lift
    def front(self,y,z,pad=.0):
        x,r,w=sections(self.data,z)
        t=math.asin(sp(min(1.,max(-1.,y/w)),1./.899))
        p,q,h=self.p(z,t,pad)
        return p,q,h
    def neckband(self,col):
        rows=[]
        for a,w,h in ((.084,.085,.505),(.078,.083,.519),(.069,.076,.523),(.062,.062,.522),(.059,.056,.513)):
            rows.append([(-.004+a*cos(t),w*sin(t),h-.026*max(.0,cos(t))**2+.005*max(.0,-cos(t))) for t in (j*tau/35. for j in range(35))])
        grid(self.b,rows,col,True)
        thread(self.b,rows[1]+rows[1][:1],.00157,col,5)
    def button(self,loft):
        b=self.b;top=self.top
        zs=[row[0]for row in self.data if row[0]<.47]
        # Folded placket.
        grid(b,[[self.front(y,z,.00256)for y in (-.014,-.007,.0,.009,.015)]for z in zs],top)
        thread(b,[self.front(.0135,z,.0031)for z in zs],.00128,top)
        for z in (.022,.108,.19,.271,.353,.428):
            x,y,z=self.front(.0,z,.0051)
            ellipse(b,(x,y,z),(.00285,.0054,.0054),'humlogo',9,5)
            for d in (-1,1):ellipse(b,(x+.00254,y+d*.00146,z),(.00061,.0007,.00091),'hmStitch',6,3)
        for s in (-1,1):
            a=(.069,.008*s,.533);d=(.122,.079*s,.431)
            edge=[a,(.043,s*.073,.529),(-.041,s*.069,.527),(-.046,s*.073,.5),(.089,s*.092,.47),d,(.109,s*.022,.469)]
            b.face(edge[::s],top,True)
            thread(b,[edge[-3],d,edge[-1],a],.00216,top,5)
            b.face([a,edge[-1],(.08,0,.485)],'humivory',True)
        # A stitched breast pocket with a shallow cover.
        co=[(.049,.347),(.095,.347),(.095,.292),(.073,.283),(.049,.292),(.049,.347)]
        thread(b,[self.front(y,z,.00215)for y,z in co],.00105,top)
        grid(b,[[self.front(.049+.0076*j,z,.00239)for j in range(7)]for z in (.337,.349)],top)

    def hood(self,loft):
        b=self.b;top=self.top
        # Fold the back of the hood around the nape, tapering to two ties.
        rows=[]
        for v in (j/10. for j in range(11)):
            row=[]
            for i in range(40):
                t=tau*i/40.
                w=sin(t);u=cos(t);d=sin(v*pi)
                x=lerp((-.129+.037*u,0.,.361+.037*w*w),(-.024+.111*u,0.,.524-.041*u),v)
                row.append((x[0]+.028*d*(u-1.)+.0048*sin(t*5.+v*2.),w*(.071+.043*v+.026*d),
                            x[2]+.0095*sin(4.0*t+v)+.012*d))
            rows.append(row)
        grid(b,rows,top,True)
        b.face(rows[0][::-1],top)
        inner=[[(x*.90,y*.824,z+.001)for x,y,z in r] for r in rows]
        grid(b,inner,top,True,True)
        grid(b,[rows[-1],inner[-1]],top,True)
        thread(b,rows[-1]+rows[-1][:1],.00723,top,8)
        for s in (-1,1):
            # Edge of the pocket folds in at the opening.
            thread(b,[self.front(s*y,z,.0039)for y,z in ((.081,.044),(.092,.079),(.089,.106),(.077,.125),(.047,.152),(.0,.152))],.00304,top,5)
            pts=[self.front(s*(.029+.0064*sin(z*21.+self.i*.43)),z,.009)
                 for z in (.469,.459,.437,.413,.391,.378,.354,.338,.317,.307+.012*s)]
            a=pts[0]
            ellipse(b,a,(.00289,.0071,.0071),'hmSlider',9,6)
            thread(b,pts,.00358,'humivory',6)
            x,y,z=pts[-1]
            thread(b,[pts[-1],(x,y,z-.0154)],.00378,'hmSlider',6)
            ellipse(b,(x,y,z-.0154),(.00347,.00374,.0028),'hmEdge',7,4)

    def pack(self,bag,loft):
        b=self.b;top=self.top
        loft(b,[(-.166,0,.034,.062,.114),(-.173,0,.045,.074,.139),(-.174,0,.066,.079,.145),
                (-.176,0,.154,.078,.147),(-.177,0,.278,.079,.15),(-.172,0,.358,.077,.143),
                (-.169,0,.399,.065,.133),(-.151,0,.441,.054,.105),(-.146,0,.459,.039,.081),
                (-.139,0,.465,.026,.059)],bag,26,.647,.019)
        loft(b,[(-.239,0,.063,.026,.109),(-.252,0,.076,.031,.122),(-.257,0,.139,.031,.123),
                (-.255,0,.215,.029,.119),(-.257,0,.242,.026,.116),(-.255,0,.253,.022,.106),
                (-.252,0,.265,.013,.096)],[bag,bag,bag,bag,'hmEdge',bag],20,.581)
        # Low-profile webbing, first compartment and the folded grab handle.
        for y in (-.042,.042):
            ellipse(b,(-.284,y,.143),(.003,.008,.008),'hmEdge',7,4)
        ribbon(b,[(-.167,-.06,.438),(-.175,-.042,.477),(-.178,-.022,.485),(-.178,.022,.485),(-.175,.042,.477),(-.167,.06,.438)],.011,.0041,'hmEdge')
        b.block((-.288,.046),.005,.061,.186,.034,'hmBadge')
        for y in (.026,.067):ellipse(b,(-.291,y,.203),(.0015,.0027,.0027),'hmSlider',7,4)
        for s in (-1,1):
            y=s*(.121 if self.kind=='sweat' else .106)
            side=[(-.179,s*.12,.414),(-.118,s*.137,.458),(-.065,y,.497),
                  (-.031,y,.51),(.005,y,.511),(.041,y,.504)]
            for z in (.486,.475,.453,.435,.411,.383,.351,.334,.319,.302,.275,.252):
                side.append(self.front(y+s*(.0 if z>.334 else (.334-z)*.157),z,.0062 if self.kind!='sweat' else .0086))
            side += [(.051,.142*s,.214),(-.024,.163*s,.169),(-.106,.161*s,.112),(-.175,.139*s,.082)]
            def offset(p,dy):return [(x,y+dy,z)for x,y,z in p]
            # Padded shoulder straps and the thinner lower nylon tails.
            ribbon(b,side[:-2],.024,.00692,bag,(-1.,0.,.265))
            for t in (-1,1):thread(b,offset(side[1:-5],t*.0185),.00154,bag,5)
            ribbon(b,side[-5:],.015,.0041,'hmLoop',(.611,.43*s,0))
            anchor=side[14]
            p,q,r=anchor
            path(b,[(p+.007,q-.022,r+.009),(p+.007,q+.022,r+.009)],.008,.0043,'hmEdge')
            for v in (-1,1):
                thread(b,[(p+.007,q+.021*v,r+.01),(p+.008,q+.017*v,r-.017)],.00291,'hmSlider',5)
            thread(b,[(p+.008,q-.017,r-.017),(p+.008,q+.017,r-.017)],.00291,'hmEdge',5)
            for off,m in ((.0,'hmEdge'),(.01,bag)):
                outer=[(-.186-off,s*.143,.116),(-.196-off,s*.148,.211),(-.207-off,s*.146,.311),
                       (-.203-off,s*.14,.357),(-.191-off,s*.133,.406),(-.168-off,s*.101,.446),
                       (-.155-off,s*.062,.458),(-.156-off,0.,.463)]
                thread(b,outer,.0032,m,6)
            thread(b,[(-.207,s*.149,.336),(-.214,s*.157,.331),(-.229,s*.151,.304)],.0041,'hmSlider',6)
            # Outer front pouch is turned in along this seam.
            pts=[(-.273,.114*s,.089),(-.282,.108*s,.136),(-.281,.108*s,.214),(-.275,.097*s,.233),
                 (-.28,.06*s,.235),(-.283,0,.235)]
            thread(b,pts,.00221,'hmLoop',5)
        thread(b,[(-.283,.047,.235),(-.289,.048,.224),(-.293,.043,.207)],.00323,'hmSlider',6)
        if b.index in (3,5,7,9,11):
            loft(b,[(-.173,.154,.079,.031,.031),(-.173,.154,.087,.037,.037),
                    (-.173,.154,.243,.037,.037),(-.173,.154,.264,.033,.033),(-.173,.154,.271,.027,.027)],'humcaps',16)
            b.cyl((-.173,.154),.029,.269,.024,'humlogo',16)
            thread(b,[(-.173+.038*cos(t),.154+.038*sin(t),.215)for t in np.linspace(.0,pi,12)],.0056,bag,6)


def vec(p,q):return tuple(y-x for x,y in zip(p,q))
def add(p,*items):return tuple(sum(c)for c in zip(p,*items))
def scalevec(x,k):return tuple(q*k for q in x)
def direction(p,q):return normalized(vec(p,q))
def local(p,*terms):return add(p,*(scalevec(a,t)for a,t in terms))

def sweep(b,points,radii,clr,n=16,axis=(0.,1.,0.),grain=.0):
    """Unbroken cuff, forearm or hand from successive oval sections."""
    rows=[]
    transport=axis is None
    for k,p in enumerate(points):
        prev=points[max(0,k-1)];nxt=points[min(len(points)-1,k+1)]
        w=direction(prev,nxt)
        if transport and k==0:axis=(0.,0.,1.) if abs(w[2])<.838 else(0.,1.,0.)
        u=normalized(cross(w,axis));v=cross(w,u)
        if transport:axis=scalevec(v,-1.)
        a,c=radii[k]
        row=[]
        for j in range(n):
            t=tau*j/n
            r=1+grain*(sin(7.*t+3.29*k)*.44+.56*cos(4*t+.78*k))
            row.append(local(p,(u,a*cos(t)*r),(v,c*sin(t)*r)))
        rows.append(row)
    grid(b,rows,clr,True)
    b.face(rows[0][::-1],clr);b.face(rows[-1],clr)
    return rows

def sleeve(b,sh,elbow,wrist,kind,top,skin,s,f):
    # One continuous sleeve or arm folds at the elbow. The rotating cross
    # section bisects the upper arm and forearm at the inner bend.
    short=kind in ('run','sport','tee')
    trim='humivory'if b.index%3==2 else top
    m=.956 if f else 1.
    def cap(v):return lerp(sh,elbow,v)
    def lower(v):return lerp(elbow,wrist,v)
    def arc(v):return add(scalevec(cap(.69),((1-v)**2)),scalevec(elbow,2*v*(1-v)),scalevec(lower(.339),v*v))
    points=[cap(j)for j in (-.182,-.165,-.131,-.085,-.017,.074,.187,.293,.395,.47,.506,.512,.54,.549)]
    sizes=[(.023,.025),(.038,.042),(.052,.055),(.062,.065),(.072,.069),(.073,.071),
           (.071,.068),(.069,.065),(.067,.063),(.068,.065),(.067,.064),(.068,.066),(.069,.066),(.066,.064)]
    if short:
        body=sweep(b,points,[(x*m,y*m)for x,y in sizes],top,18,grain=.019)
        for j in (10,12):thread(b,body[j]+body[j][:1],.00153,trim,5)
        points=[cap(.381),cap(.567),cap(.69)]
        sizes=[(.052,.049),(.054,.048),(.048,.043)]
    else:
        points=points[:10]+[cap(.56),cap(.619),cap(.69)]
        sizes=sizes[:10]+[(.066,.062),(.068,.063),(.064,.063)]
    points+=[arc(j/6.)for j in range(1,7)]
    if short:
        sizes+=[(.045,.042),(.043,.041),(.044,.041),(.046,.04),(.045,.04),(.043,.038)]
        points += [lower(x)for x in (.463,.657,.813,.932,1.,1.039)]
        sizes+=[(.041,.037),(.036,.031),(.029,.026),(.025,.021),(.024,.021),(.023,.021)]
    else:
        sizes+=[(.063,.064),(.062,.058),(.066,.061),(.063,.062),(.061,.06),(.061,.056)]
        points += [lower(x)for x in (.4,.48,.54,.633,.71,.758,.79,.811,.84,.854,.88,.914,.964,.977,.984)]
        sizes +=[(.056,.053),(.059,.056),(.055,.055),(.054,.053),(.051,.049),
                 (.049,.047),(.053,.052),(.055,.05),(.048,.047),(.043,.044),(.041,.041),
                 (.039,.04),(.038,.038),(.037,.036),(.033,.031)]
    rows=sweep(b,points,[(x*m,y*m)for x,y in sizes],skin if short else top,17,grain=.0 if short else .053)
    if not short:
        for j in (-2,-5):thread(b,rows[j]+rows[j][:1],.00154,top,5)
        if kind=='button':
            ellipse(b,rows[-3][13 if s>0 else 4],(.0044,.0044,.0046),'humlogo',8,4)
    else:
        # A watch band and a small dark face, only on selected figures.
        if s==1 and b.index in (0,3,12,14,17):
            ks=[lower(t)for t in (.796,.817,.881,.898)]
            sweep(b,ks,[(.03,.028),(.032,.03),(.029,.027),(.028,.026)],'humink',16)
            p=add(lower(.853),(0,.028,0))
            ellipse(b,p,(.021,.005,.021),'hmSlider',16,6)
            ellipse(b,add(p,(0,.00344,0)),(.018,.004,.018),'hmScreen',16,6)

def digit(b,pts,skin,girth=.0083,detail=True):
    rr=[girth*k for k in (.948,1.,.872,.77,.68)]
    sweep(b,pts,[(r,r*.934)for r in rr],skin,7,axis=None)
    ellipse(b,pts[-1],(girth*.681,)*3,skin,7,4)
    if detail:
        col='hmFingernail3'if skin=='humskin5'else'hmFingernail2'if skin=='humskin3'else'hmFingernail'
        v=direction(pts[-2],pts[-1])
        p=add(pts[-1],scalevec(v,-.0017))
        ellipse(b,p,(girth*.676,)*3,col,6,4)

def open_hand(b,elbow,wrist,skin,s,run=False):
    v=direction(elbow,wrist);out=normalized(cross(v,(0.,1.,0.)))
    inward=scalevec(cross(v,out),s)
    def h(x,y=.0,z=.0):return local(wrist,(v,x),(out,y),(inward,z))
    sweep(b,[h(-.021),h(.001),h(.023),h(.044,.002),h(.064),h(.077,.0,.004)],
          [(.024,.02),(.024,.021),(.033,.022),(.038,.021),(.037,.018),(.032,.014)],skin,13)
    for i in range(4):
        k=(1.48-i)*.017
        d=(.066,.073,.067,.054)[i]
        bend=.0034*i
        if run:
            pts=[h(.061,k),h(.084,k,.003),h(.099,k,.024),h(.079,k,.04),h(.054,k,.037)]
        else:
            pts=[h(.063,k),h(.078,k,.002),h(.073+.431*d,k*1.045,.006+bend),
                 h(.073+.787*d,k*1.049,.014+1.14*bend),h(.073+d,k*.98,.026+.93*bend)]
        digit(b,pts,skin,.0091-.00057*i,False)
    digit(b,[h(.014,.014,.001),h(.026,.027,.014),h(.039,.038,.03),
             h(.052,.037,.04),h(.066,.022 if run else .03,.043)],skin,.0124,False)


def mobile_pos(x,y,z):
    a=.258
    return (.256+x*cos(a)+z*sin(a),y,.386+z*cos(a)-x*sin(a))
def handset(b,skin):
    pos=mobile_pos
    def slab(x,y,z,w,h,r,levels,mat):
        rows=[]
        for d,k in levels:
            arc=[]
            for j in range(4):
                a=(w*.5-r)*(1 if j in (0,3)else -1)
                c=(h*.5-r)*(1 if j<2 else -1)
                for n in range(6):
                    t=(j+n/5)*pi*.5
                    arc.append(pos(x+d,y+a+r*k*cos(t),z+c+r*k*sin(t)))
            rows.append(arc)
        grid(b,rows,mat,True)
        b.face(rows[0][::-1],mat);b.face(rows[-1],mat)
    slab(0.,0.,0.,.076,.154,.011,[(-.0043,.815),(-.0035,1.),(.0027,1.),(.0047,.825)],'hmPhoneEdge')
    slab(-.00446,0.,0.,.071,.149,.009,[(-.00033,1.),(.00012,1.)],'hmScreen')
    slab(.00452,0.,0.,.073,.151,.009,[(-.0001,1.),(.00057,1.)],'hmPhone')
    slab(.00516,.017,.056,.032,.033,.008,[(0.,1.),(.0031,.93)],'hmPhonePane')
    for y,z in [(.024,.062),(.011,.049)]:
        for x,r,c in [(.0088,.00626,'hmRing'),(.0102,.00557,'hmScreen'),(.01086,.00312,'hmPhonePane')]:
            ellipse(b,pos(x,y,z),(.00146,r,r),c,12,5)
    ellipse(b,pos(.00893,.011,.063),(.00121,.00254,.00254),'hmPiping',8,4)
    for side,h in [(1,.016),(-1,.023)]:thread(b,[pos(.0,side*.038,h),pos(.0,side*.038,h+.0157)],.0009,'hmPhoneEdge',6)

def phone_hand(b,wrist,s,skin):
    def m(y,z,x=.0):return mobile_pos(x,y*s,z-.009*s)
    a=m(.058,-.053,-.013)
    q=m(.046,-.026,.003)
    sweep(b,[add(wrist,(-.017,.007*s,-.008)),wrist,lerp(wrist,a,.51),a,lerp(a,q,.46),q],
          [(.023,.019),(.022,.017),(.028,.017),(.034,.021),(.032,.019),(.026,.014)],skin,14,axis=(.39,1.,-.12))
    ellipse(b,m(.053,-.029,-.001),(.0195,.0163,.0334),skin,13,7)
    # Fingers curl around the outside edge while both thumbs stay on the screen.
    for j in range(4):
        z=-.003-.016*j
        d=.01+.004*j
        pts=[m(.053,z-.018,-.006),m(.048,z-.006,.006),m(.037,z-.003,.014),
             m(.024+.003*j,z+.001,.014),m(d,z+.004,.0115)]
        digit(b,pts,skin,.0081-.0005*j,True)
    digit(b,[a,m(.047,-.039,-.024),m(.038,-.021,-.022),m(.023,-.009,-.016),m(.012,-.006,-.012)],skin,.011)

def book_pos(y,v,pad,desk):
    d=abs(y)/.119
    curl=.0127*sin(pi*d)
    return (.248+.109*v-.856*pad-.012*curl,y,.257+.173*v+.021*d+curl+.524*pad+(.025 if desk else 0.))
def book(b,desk):
    def page(y,v,p=.0):return book_pos(y,v,p,desk)
    for s in (-1,1):
        for z,m in ((-.009,'humcover'),(-.006,'hmPage'),(.004,'humpaper')):
            w=.127 if m=='humcover'else .119
            grid(b,[[page(s*j/10*w,v,z)for j in range(11)]for v in (0.,.5,1.)],m,False,s<0)
        for y in [s*.119]:
            b.face([page(y,.0,-.006),page(y,.0,.004),page(y,1.,.004),page(y,1.,-.006)],'hmPage')
        for v in (0.,1.):
            grid(b,[[page(s*j*.0119,v,z)for j in range(11)]for z in (-.006,.004)],'hmPage')
        # Original abstract page design with a section title and small diagrams.
        for k in range(16):
            y0=.013 if k>0 else .019
            y1=.103 if k%4 else .073
            v=.903-k*.052
            grid(b,[[page(s*(y0+(y1-y0)*j/7),v+h,.00461)for j in range(8)]for h in (0.,.0072 if k else .022)],
                 'hmPrint' if k else 'hmBluePrint')
    thread(b,[page(0.,.0,-.004),page(0.,1.,-.004)],.007,'humcover',9)
    thread(b,[page(.036,.91,-.0094),page(.036,.09,-.0094)],.00137,'hmBookBand',4)

def book_hand(b,wrist,s,skin,desk):
    def pos(y,v,d):return book_pos(y*s,v,d,desk)
    q=pos(.124,.09,-.021)
    sweep(b,[add(wrist,(-.019,.005*s,-.006)),wrist,lerp(wrist,q,.56),q,pos(.118,.139,-.016)],
          [(.024,.019),(.023,.019),(.032,.024),(.035,.022),(.033,.019)],skin,13,axis=(.13,.92,-.13))
    for j in range(4):
        v=.252-j*.078
        pts=[pos(.134,v-.095,-.017),pos(.125,v-.033,-.024),pos(.112,v,-.025),
             pos(.091,v+.023,-.022),pos(.072+j*.003,v+.043,-.017)]
        digit(b,pts,skin,.00887-j*.00061)
    digit(b,[wrist,pos(.134,.03,.007),pos(.124,.117,.021),
             pos(.107,.19,.018),pos(.092,.218,.014)],skin,.0114)


def leg_form(b,hip,knee,ank,pants,skin,top,s,run,f):
    """Taper continuously across a flexed knee, from fabric to the ankle."""
    a=lambda v:lerp(hip,knee,v)
    c=lambda v:lerp(knee,ank,v)
    def join(v):
        return add(scalevec(a(.742),(1.-v)**2),scalevec(knee,2*v*(1.-v)),scalevec(c(.261),v*v))
    if run:
        sh=[a(t)for t in (-.071,-.04,.024,.12,.25,.37,.445,.475,.491,.515,.52)]
        widths=[(.066,.068),(.086,.081),(.093,.084),(.099,.091),(.106,.095),(.1,.086),
                (.101,.09),(.099,.087),(.098,.086),(.098,.086),(.093,.083)]
        rows=sweep(b,sh,widths,pants,20,grain=.033)
        for j in (-2,-4):thread(b,rows[j]+rows[j][:1],.00261,'humlogo'if j==-2 else pants,5)
        k=15 if s>0 else 5
        for l,col in ((k,'humivory'),(k+1,top)):thread(b,[r[l]for r in rows[3:-1]],.00424,col)
        pts=[a(t)for t in (.343,.454,.531,.612,.679,.742)]
        wh=[(.083,.079),(.081,.073),(.078,.071),(.074,.067),(.065,.059),(.062,.055)]
        pts+=[join(j/7)for j in range(1,8)]
        wh+=[(.061,.052),(.058,.051),(.056,.052),(.055,.051),(.056,.05),(.059,.051),(.06,.053)]
        pts+=[c(t)for t in (.318,.382,.478,.564,.62,.711,.844,1.028)]
        wh+=[(.06,.053),(.058,.051),(.052,.045),(.044,.043),(.041,.038),(.035,.032),(.03,.03),(.033,.03)]
        sweep(b,pts,wh,skin)
        return
    cuff=.05 if f else .057
    pts=[a(t)for t in (-.088,-.032,.083,.198,.331,.47,.607,.709,.742)]
    wh=[(.048,.065),(.081,.081),(.098,.088),(.106,.09),(.102,.087),(.095,.078),
        (.088,.073),(.081,.068),(.079,.069)]
    pts += [join(j/8.)for j in range(1,9)]
    wh += [(.078,.069),(.076,.069),(.076,.068),(.076,.065),(.074,.064),
           (.071,.062),(.073,.063),(.074,.063)]
    pts += [c(t)for t in (.32,.418,.55,.65,.705,.759,.783,.814,.84,.869,.884,.903,.926,.93)]
    wh += [(.073,.062),(.071,.061),(.068,.061),(.064,cuff+.003),(.063,cuff+.003),
           (.061,cuff),(.062,cuff+.004),(.06,cuff+.002),(.059,cuff-.001),(.061,cuff),
           (.064,cuff+.004),(.063,cuff+.004),(.062,cuff+.003),(.056,cuff)]
    rings=sweep(b,pts,wh,pants,20,grain=.032)
    thread(b,[row[15 if s>0 else 5]for row in rings[3:-1]],.00148,pants,5)
    for j in (-2,-4):thread(b,rings[j]+rings[j][:1],.00126,pants,5)

def trainer(b,ax,ay,az,phi,m,accent,s,run):
    # Side-wall thickness and the forefoot curvature follow the rolling foot.
    def p(x,y,z):return (ax+x*cos(phi)-z*sin(phi),ay+y,az+z*cos(phi)+x*sin(phi))
    template=[(-.078,.012,.0),(-.073,.032,.0),(-.058,.043,.0),(-.025,.047,.0),
              (.009,.046,.0),(.043,.047,.0),(.081,.052,.0),(.118,.055,.0),(.143,.054,.002),
              (.166,.047,.006),(.18,.036,.011),(.187,.021,.015),(.19,.007,.018)]
    outline=[(x,y*sign,z)for sign,series in ((-1,template),(1,template[::-1]))for x,y,z in series]
    rows=[]
    for z,scl in ((-.087,.949),(-.081,1.),(-.072,1.014),(-.058,1.013),(-.049,.989),(-.044,.972)):
        rows.append([p(.055+(x-.055)*scl,y*scl,z+dz*(1.-(z+.087)*6.1))for x,y,dz in outline])
    for j,col in enumerate(('hmTread' if m=='humblack'else'hmShoe','hmShoe','hmRimsole','humsole',accent)):
        grid(b,rows[j:j+2],col,True)
    b.face(rows[0][::-1],'hmTread')
    b.face(rows[-1],m)
    for i in range(6):
        x=-.043+.032*i
        h=.029+.008*i/5
        path(b,[p(x-.006,-h,-.086),p(x,0,-.086),p(x-.006,h,-.086)],.0035,.001,'hmTread',(0,0,1))
    # Heel cup, tongue and toe box are one connected, curved surface.
    top=[(-.069,.021,.003),(-.059,.036,.014),(-.037,.043,.029),(.0,.043,.027),
         (.026,.043,.027),(.047,.045,.021),(.071,.047,.012),(.097,.048,.001),
         (.118,.049,-.011),(.142,.048,-.017),(.165,.039,-.021),(.178,.029,-.024),(.185,.012,-.031)]
    def surf(x,t,add=.0):
        w,z=sections(top,x)
        return p(x,(w+add)*sin(t),-.048+(z+.048+add)*cos(t))
    rows=[[surf(x,-pi/2.+pi*j/16)for j in range(17)]for x,y,z in top]
    grid(b,rows,m,False,True)
    b.face(rows[0],m);b.face(rows[-1][::-1],m)
    for sign in (-1,1):
        lines=[[surf(x,sign*t,.0026)for x in (.012,.033,.051,.068,.086,.104,.119)]for t in (.34,.451,.607)]
        grid(b,lines,m if run else 'humsole',False,sign<0)
        thread(b,lines[1],.00132,accent,5)
        q=[surf(x,sign*t,.0024)for x,t in ((-.058,1.49),(-.021,1.19),(.035,1.275),(.07,1.073),(.093,1.171),(.127,1.486))]
        thread(b,q,.0039,accent,6)
        if sign>0:thread(b,[surf(.151,t,.001)for t in np.linspace(-1.46,1.46,15)],.00155,m,5)
        for i in range(5):
            u=.048+.0139*i
            a=surf(u,sign*.507,.0044)
            ellipse(b,a,(.00361,.0033,.0024),'hmSlider',7,4)
            pts=[surf(u+(.012 if sign>0 else .007)*k/5,sign*(.507-.203*k),.00616+(sign>0)*.00234)for k in range(6)]
            thread(b,pts,.00207,'hmRimsole'if m!='humblack'else'hmTread',5)
    edge=[p(-.058+.049*(1+cos(t)),.037*sin(t),.023+.012*cos(t))for t in np.linspace(.0,tau,26)]
    thread(b,edge,.00421,m,6)
    ribbon(b,[p(-.069,-.013,-.027),p(-.063,-.011,.011),p(-.071,-.008,.023),p(-.069,.009,.024),p(-.058,.011,.009),p(-.069,.012,-.027)],.0041,.0028,accent)
