"""Close planting, with low-detail viewport silhouettes. Origin at soil level.
Short copper-red or green shoots, split fan leaves and hollyhocks. All meshes
are procedural and share the same lighting model as the campus trees.
"""
from scatter import *
palette("""
blade_rsh0=422439 blade_rsh1=57283e blade_rsh2=753449 blade_rsh3=884450 blade_rsh4=9c5861
blade_gsh0=23391c blade_gsh1=2f4b26 blade_gsh2=42642b blade_gsh3=537534 blade_gsh4=6b8b38
blade_palm0=294c15 blade_palm1=40611c blade_palm2=507823 blade_palm3=66912c blade_palm4=899c37
blade_lime1=6b8324 blade_lime2=92a143 blade_lime3=b7b944 blade_ginger=8d7b36
bloom_ginger=e3623f bloom_apricot=faaa63 bloom_mango=edab23 bloom_mauve=983756 bloom_cran=cd3755
bloom_petal=fbe7d0 bloom_claret=862b33 bloom_coral=f0908a palmroot=664a2c palmbranch=847143
""")
def globe(red=True,hi=True):
    rng=random.Random(5023+(3 if red else 0))
    col='blade_rsh' if red else 'blade_gsh'
    b=Body('红花檵木球' if red else '海桐球',GREEN)
    if not hi:oval(b,(0,0,1),(1.,1.,1.),col+'2',10,5,.2,.05,rng)
    else:
        # Slightly denser core under the tip growth.
        oval(b,(0.,0.,1.),(.843,.841,.832),col+'0',28,12,0,.089,rng)
        for j in range(1370):
            u=2.*(j+.55)/1370.-.969;v=j*2.39996+rng.uniform(-.015,.015)
            r=sqrt(max(.0001,1.-u*u));h=1.+.98*u
            mag=rng.uniform(.928,1.024)+.019*sin(3.8*v+4.97*u)
            a=Axis((mag*r*cos(v),mag*r*sin(v)),v)
            for i in range(7):
                phi=2.39*i+rng.uniform(0.,1.3)
                radius=rng.uniform(.089,.126);w=radius*rng.uniform(.261,.43)
                dv=rng.uniform(-.047,.039)
                def pt(k,l):
                    x=k*radius
                    return a(x*cos(phi)*u-l*sin(phi)+r*dv+.038*k*r,x*sin(phi)+l*cos(phi),h-r*cos(phi)*x+dv*u+.036*k)
                base=pt(-.18,0);tip=pt(1.,0)
                shade=col+str(rng.choices(range(5),[1,5,9,6,2])[0])
                p=pt(.519,0);p=(*p[:2],p[2]+.021)
                for s in [-1.,1.]:
                    b.face([base,pt(.241,w*.722*s),pt(.715,w*s),tip,p] if s<0 else [p,tip,pt(.715,w*s),pt(.241,w*.722*s),base],shade)
    return b.save((0,0,0),True)
def palm(hi):
    b=Body('棕榈 · 掌叶',GREEN);rng=random.Random(12009)
    b.cyl((0.,0.),.079,.035,1.004,'palmroot',10,.127)
    if hi:
        for j in range(46):
            b.cyl((0.,0.),.088+j*.00091,.08+j*.021,.035,'palmroot' if j%3 else 'palmbranch',10,.098+j*.00091)
    n=37 if hi else 19
    for j in range(n):
        az=j*2.399963;el=rng.uniform(-.07,.11)+.166+1.243*(j/n)
        a=Axis((0.,0.),az);length=rng.uniform(.527,.697)
        dx=length*cos(el);dz=length*sin(el)
        b.rod(a(0,0,.956),a(dx,0,1.+dz),.022,'palmbranch',6,.012)
        depth=rng.uniform(.575,.761)
        count=25 if hi else 6
        def p(u,k,f):
            d=(u/count-.5)*2.245
            fold=(.017 if u%2==0 else -.015)*k
            x=depth*k*cos(d);y=depth*k*sin(d)*.884
            return a(dx+x*cos(el)-fold*sin(el),y,1.+dz+x*sin(el)+fold-.229*k*k*(1.661-el)-.486*max(0,k-.625)**2*f)
        for q in range(count):
            m='blade_palm'+str(rng.choices(range(5),[1,5,11,6,2])[0])
            l=rng.uniform(.812,1.16);f=rng.uniform(.83,1.365)
            if not hi:b.face([a(dx,0,1.+dz),p(q,l,f),p(q+1,l,f)],m)
            else:
                b.face([a(dx,0,1.+dz),p(q,.48,f),p(q+1,.48,f)],m)
                b.face([p(q,.48,f),p(q+.086,.79,f),p(q+.914,.79,f),p(q+1,.48,f)],m)
                b.face([p(q+.086,.79,f),p(q+.516,l,f),p(q+.914,.79,f)],m)
    return b.save((0,0,0),True)
def hollyhock(shade,hi):
    b=Body('蜀葵 · '+str(shade),GREEN);rng=random.Random(2319+shade)
    color=('bloom_cran','bloom_mango','bloom_mauve','bloom_coral')[shade]
    b.rod((0,0,0),(.066,-.026,1.456),.012,'blade_gsh4',6,.003)
    if hi:
        for j in range(16):
            h=.17+j*.071;az=j*2.39996;L=(1.32-h*.7)*rng.uniform(.088,.137)
            u=Axis((.044*h,-.021*h),az)
            c=u(L*.782,0.,h+.08)
            b.rod(u(0,0,h),c,.003,'blade_gsh3',5)
            m='blade_gsh'+str(rng.choice([2,3,4]))
            def point(i):
                t=(i/15-.5)*pi*1.53;r=L*(1. if i%2 else .756)
                return u(L*.78+r*cos(t),r*sin(t),h+.072-.43*r+.042*sin(i*2.427))
            for j in range(15):b.face([c,point(j),point(j+1)],m)
    for j in range(9):
        h=1.047+.048*j;az=j*2.39996;axis=Axis((.044*h,-.018*h),az)
        c=axis(.064,0,h+.016)
        if hi:b.rod(axis(0,0,h),c,.004,'blade_gsh3',5)
        if j>=6 or not hi:
            oval(b,c,(.022,.022,.021),'blade_gsh4' if j>=6 else color,6,3);continue
        oval(b,c,(.016,.015,.016),'bloom_mango',7,4)
        for k in range(5):
            def f(ang,r):return axis(.068+r*.491,r*cos(ang),h+.016+r*sin(ang))
            g=k*pi*.4
            b.face([c,f(g-.651,.029),f(g-.41,.05),f(g,.063),f(g+.42,.054),f(g+.701,.031)],color)
    return b.save((0,0,0),True)
def edging(hi=True):
    b=Body('沿阶草',GREEN);rng=random.Random(290)
    for j in range(85 if hi else 6):
        a=Axis((rng.uniform(-.071,.071),rng.uniform(-.072,.072)),rng.random()*2*pi)
        l=rng.uniform(.077,.271);h=rng.uniform(.11,.371);w=rng.uniform(.006,.017) if hi else .067
        m='blade_lime'+str(rng.choice([1,1,2,2,2,3]))
        b.face([a(0,-w,0),a(l*.481,-w,h),a(l*.481,w,h),a(0,w,0)],m)
        b.face([a(l*.481,-w,h),a(l,0,h*.766),a(l*.481,w,h)],m)
    return b.save((0,0,0),True)
_cache={}
def plant(label,group,poses,fn,*args):
    if not poses:return
    key=(fn.__name__,args)
    if key not in _cache:_cache[key]=(fn(*args,False),fn(*args,True) if HI else None)
    cloud(label,group,poses,*_cache[key],'近景植栽')
