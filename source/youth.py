"""U3 and U7. Public student spaces only, fitted to the mapped envelope.
The paired stairs, foyer, reading room and lounge are representative views.
"""
from facade import *
from youyuan import piece,window,local as dorm_local,walkway
from planted import YU_AX
from scatter import oval,cloud
palette("""
yucone=f2f1ef yucwarm=f7f3e7 yuccool=ededed yucsun=f7bc29 yucdeep=dd9317
yucbase=918c82 yucglass=425363 yucourtglass=48596d yuciron=242426 yucwood=d9b77f
yucmaple=ccad84 yucbrown=a88158 yucgrain=ead2a8 yucwhite=e4e5df yucwall=cfcfc8
yucash=bcbcb3 yucoff=cfc9bf yucgrey=918f8c yucdeck=706b63 yucsteel=55534d
yucpanels=575149 yuccoal=322d2d yucteal=21536a yucblu=386178 yucmust=ddae42
yucpower=305065 yucdesk=f5f5ec yuclilac=c0b6be yucbrick=c3432c yucscarlet=ba3f2e
yucgreen=526c28 yucfern=6d9032 yuclime=a0ac4a yucjade=2e6139 yucsoil=604c35
yucpink=eba89c yucclay=cc7d60 yucblue=545a9c yuclav=8976b6 yucfog=c8d7d9
yuclamp=fbf4e3 yucdove=dddddb yucrush=bdc6bc yucpost=627375 yucwatch=2d3032
""")
A=263922893;B=263922890
GROUP=LIFE+'/友园 · 青年社区中心'
def simple(b,u,x,y,w,d,z,h,c):piece(b,u,x,y,w,d,z,h,c)
def vect(b,u,x,y,z,d,h,c,n=16):b.cyl(u(x,y),d,z,h,c,n)
def light(u,x,y,z,energy,size,width):
    if not bpy or not HI:return
    d=bpy.data.lights.new('友园 · 室内照明','AREA')
    d.use_custom_distance=True;d.cutoff_distance=11.25;d.shape='RECTANGLE'
    d.size=size;d.size_y=width;d.energy=energy;d.color=(1.,.945,.887)
    ob=bpy.data.objects.new(d.name,d);collection(GROUP).objects.link(ob)
    ob.location=u(x,y,z);ob.rotation_euler.z=u.t
def vine(b,u,x,y,base,s=1.,seed=1):
    rng=random.Random(int(seed+3712))
    vect(b,u,x,y,base,.161*s,.042*s,'yuciron')
    b.cyl(u(x,y),.138*s,base+.042*s,.369*s,'yucwhite',14,.216*s)
    vect(b,u,x,y,base+.411*s,.195*s,.019*s,'yucsoil')
    for j in range(18):
        theta=j*2.381;f=rng.uniform(.153,.399)*s;t=rng.uniform(.67,1.18)*s
        start=u(x,y,base+.41*s);end=u(x+cos(theta)*f,y+sin(theta)*f,base+t)
        b.rod(start,end,.008*s,'yucgreen',5)
        oval(b,end,(s*.164,s*.052,s*.021),rng.choice(['yucgreen','yucfern','yucjade']),7,4,u.t+theta)
def glazing(b,u,x,y,w,z,h,n,door=False):
    p=lambda a,d,l,r,z,h,c:piece(b,u,a,d,l,r,z,h,c)
    for j in range(n):
        xx=x+w*((j+.5)/n-.5)
        p(xx,y,w/n-.029,.014,z,h,'yucourtglass')
        for k in [z+.039,z+h-.051,z+h*.823 if door else z+.539]:
            p(xx,y-.014,w/n+.015,.116,k,.059,'yuciron')
        if door and abs(xx-x)<1.28:
            s=1 if xx<x else -1
            p(xx+s*.403*w/n,y-.124,.029,.043,z+.924,.641,'yuciron')
            p(xx+s*.403*w/n,y+.111,.031,.044,z+.924,.641,'yuciron')
        if not door and h>2.12:
            p(xx,y+.013,w/n,.127,z+h-.529,.068,'yuciron')
    for j in range(n+1):p(x+w*(j/n-.5),y,.056,.136,z,h,'yuciron')
def monitor(b,u,x,y,z,sz=1):
    piece(b,u,x,y,.233*sz,.166*sz,z,.024,'yucpost')
    piece(b,u,x,y,.05,.029,z+.014,.238*sz,'yucsteel')
    piece(b,u,x,y,.524*sz,.059,z+.114*sz,.299*sz,'yuciron')
    piece(b,u,x,y+.03,.486*sz,.005,z+.132*sz,.251*sz,'yucpower')
    piece(b,u,x,y+.186,.361*sz,.124*sz,z+.006,.019,'yuciron')
def sofa(b,u,x,y,z,n=2,angle1=0):
    r=Axis(u(x,y),u.t+angle1);w=n*.707
    for d in [-1,1]:
        for s in [-1,1]:piece(b,r,d*w*.437,.261*s,.042,.038,z,.16,'yucsteel')
        piece(b,r,d*(w*.5+.013),0,.184,.74,z+.179,.427,'yucbrick')
    piece(b,r,0,0,w,.673,z+.136,.18,'yucbrick')
    for j in range(n):
        v=.707*(j-(n-1)/2)
        piece(b,r,v,-.078,.697,.557,z+.308,.139,'yucbrick')
        piece(b,r,v,.279,.696,.174,z+.301,.598,'yucscarlet')
        if HI:
            oval(b,r(v,.233,z+.642),(.41,.108,.271),'yucbrick',9,6,r.t)
def floor_centre(b,u,t,y0,y1,w,is_a):
    # Paving grid continuing into the white painted porch.
    p=lambda x,y,d,a,z,h,c:piece(b,u,x,y,d,a,z,h,c)
    start=y0
    if is_a:
        # Keep the old pitch and every interior course. Only clip the
        # exterior parts at the front reveal for the 7–8 entrance.
        from youyuan_yard import REVEAL
        start=REVEAL
    p(0,(y1+start)/2,w+.13,y1-start,-.021,.192,'yucgrey')
    n=round(w/.846);nj=round((y1-y0)/.841)
    for i in range(n):
        for j in range(nj):
            x=w*((i+.5)/n-.5);y=y0+(y1-y0)*(j+.5)/nj
            depth=(y1-y0)/nj-.007
            if is_a and y-depth/2<start:
                top=y+depth/2
                if top<=start+.0005:
                    continue
                depth=top-start
                y=(top+start)/2
            p(x,y,w/n-.007,depth,.163,.017,'yucash' if (i-1)%3==0 and j%4==0 else 'yucwhite')
    holes=union(u.r(s*(w*.25+1.626),8.624,(w*.5-3.486),5.718) for s in (-1,1))
    holes=holes|u.r(0,-t,w+2.,3.331)
    b.solid(u.r(0,0,w,t*2)-holes,3.482,.201,'yucwarm')
    b.solid(u.r(0,0,w-.116,t*2-.191)-holes,3.683,.044,'yucgrain')
    if is_a:
        from youyuan_lobby import roof
        roof(b,u,t,w)
    else:
        p(0,0.,w+.412,t*2+.375,7.299,.242,'yuccoal')
        p(0,-t+.631,w,2.374,7.245,.077,'yucwarm')
        p(0,0.,w+.417,t*2+.38,7.541,.272,'yucwall')
        p(0,0.,w-.367,t*2-.469,7.817,.055,'yucdeck')
    for y in [y0+3.781,y0+8.43,y0+13.311,y1-4]:
        p(0,y,w,.173,3.226,.274,'yucwarm')
        for x in [-3.24,0,3.24]:
            p(x,y+.827,.188,1.65,3.191,.097,'yucwall')
            p(x,y+.827,.151,1.591,3.169,.028,'yijlight')
            for s in [-.397,.397]:
                vect(b,u,x,y+.827+s,3.259,.013,.266,'yucgrey',6)
        for s in [-1,1]:
            xx=(w*.5-.227)*s
            p(xx,y,.446,.431,.176,3.319,'yucsun')
            p(xx,y,.446,.431,3.631,3.723,'yucwhite')
            p(xx,y,.456,.441,.176,.125,'yucbase')
            p(xx,y,.452,.44,2.226,1.255,'yucwarm')
    for s in (-1,1):
        x=w*.5*s
        side=Axis(u(x,.0),u.t+s*pi/2)
        for j in (-1,1):
            glazing(b,side,j*t*.475,0,t*.942,.196,3.263,9,True)
            if j!=1*s:
                glazing(b,side,j*t*.475,0,t*.942,4.467,2.771,9)
                piece(b,side,j*t*.475,0,t*.942,.158,3.635,.868,'yucwarm')
            else:
                piece(b,side,j*t*.475,0,t*.942,.211,3.635,3.696,'yucwall')
        p(x,0,.367,.544,.217,7.144,'yucwarm')
    for j in [-1,0,1]:
        light(u,0.,j*6.68,3.126,296.43,6.03,3.738)
        light(u,0.,j*6.86,6.788,369.67,6.77,3.794)
    glazing(b,Axis(u(.0,t),u.t+pi),0,0,w-.412,.177,3.286,10)
    p(0,t,w,.233,3.623,3.681,'yucwall')
def front(b,u,t,w,is_a):
    p=lambda x,y,d,a,z,h,c:piece(b,u,x,y,d,a,z,h,c)
    center=-t+1.724
    col='yucwarm' if is_a else 'yupeach'
    lead='yucsun' if is_a else 'yucclay'
    for s in (-1,1):
        x=(w/2-.48)*s
        p(x,center-.921,.933,2.215,.168,2.448,lead)
        p(x,center-.921,.933,2.215,2.616,5.163,col)
        p(x,center-2.082,.923,.106,.177,.145,'yucbase')
        if HI:
            for z in [1.31,2.603,3.682,4.691,5.716,6.755]:
                p(x,center-2.03,.926,.027,z,.021,'yucash')
        p((w*.5-.194)*s,-t*.682,.377,.49,.164,2.232,lead)
        p((w*.5-.194)*s,-t*.682,.381,.491,2.396,1.253,'yucwarm')
        p((w*.5-1.133)*s,center+.207,.326,.527,.167,3.278,'yucwarm')
        p(x,center-.913,.955,2.249,7.685,.201,'yucwall')
    p(0,center,w-1.761,.293,3.067,.838,'yucwhite')
    p(0,center+.522,w-1.771,1.239,3.031,.18,'yucwarm')
    text3('楼号 · 友园','友园7-8号楼' if is_a else '友园9-10号楼',u(0,center-.186,3.53),u.t,.548 if is_a else .529,'yucgrey' if is_a else 'yucbrown',GROUP,.048)
    glazing(b,u,0,center,w-1.852,3.921,3.391,10)
    if HI:
        for j in range(1,13):
            p((w-1.796)*(j/13-.5),-t+.74,.019,1.952,7.225,.078,'yucgrey')
        for s in [-1,1]:
            for j in range(3):
                vect(b,u,s*(2.488+j*1.012),center+.548,3.0,.078,.041,'yijlight',12)
            p(s*(w/2-.641),-t+1.837,.838,1.74,.442,.117,'yucwood')
            for k in [-.58,.58]:
                p(s*(w/2-.641),-t+1.837+k,.637,.124,.18,.286,'yucsteel')
    glazing(b,u,0,center+2.194,w-.541,.18,3.286,10,True)
    for j in (-1,1):
        vine(b,u,j*(w*.5-1.178),center+1.704,.179,1.207,j*7)
    p(.0,-t-.73,w-.091,1.389,.016,.144,'yucwall')
def reception(b,u,t,w,is_a):
    p=lambda x,y,d,a,z,h,c:piece(b,u,x,y,d,a,z,h,c)
    y=3.787 if is_a else 4.064
    col='yucsun' if is_a else 'yupeach'
    for s in (-1,1):
        x=s*3.186
        p(x,y-.399,.439,.467,.17,2.399,col)
        p(x,y-.399,.442,.471,2.569,.944,'yucwhite')
        p(x,y-.399,.461,.476,.164,.151,'yucgrey')
        if is_a:
            for j,c in enumerate('同济天下' if s==-1 else '同舟共济'):
                text3('友园 · 立柱',c,u(x,y-.646,2.251-.319*j),u.t,.237,'yucwarm',GROUP,.006)
        else:vine(b,u,x,y-.872,.182,.93,int(x*14))
        p(s*3.187,-1.9,.466,.478,.18,3.288,col)
        p(s*3.187,-1.9,.482,.48,.176,.152,'yucsteel')
        p(s*3.187,-1.9,.47,.481,2.289,1.193,'yucwhite')
    p(0,y,5.844,.671,.181,.897,'yucgrain' if is_a else 'yucwhite')
    p(0,y-.339,5.862,.024,.27,.781,'yucwood' if is_a else 'yucwarm')
    if HI:
        for k in range(53):
            p(-2.873+k*.111,y-.369,.021,.053,.273,.777,'yucgrain' if is_a else 'yucwhite')
    p(0,y,5.941,.724,1.071,.067,'yucwarm')
    p(0,y,5.894,.687,.187,.098,'yucsteel')
    p(.183,y-.409,2.99,.061,.497,.444,'yucwarm')
    text3('友园 · 前台','友园 7–8 号楼' if is_a else '友园 9–10 号楼',u(.178,y-.451,.718),u.t,.235,'yucbrown',GROUP,.01)
    monitor(b,u,-1.687,y,1.143);monitor(b,u,1.847,y,1.143)
    yp=y+2.054
    p(0,yp,6.67,.174,.182,.939,'yucwhite')
    glazing(b,u,0,yp,6.377,1.082,2.392,6)
    for s in (-1,1):
        x=(w*.5-3.501)*.5+3.367
        for k in range(21):
            p(s*x,y+2.67+k*.242,w*.5-3.516,.246,.178,(3.533/21)*(k+1),'yucash')
            p(s*x,y+2.664+k*.242,w*.5-3.502,.239,.178+(3.533/21)*(k+1)-.013,.029,'yucwarm')
        for q in (-1,1):
            p0=u(s*x+q*(w*.25-1.921),y+2.543,1.218)
            p1=u(s*x+q*(w*.25-1.921),y+7.443,4.61)
            b.rod(p0,p1,.039,'yucsteel',9)
            for i in range(21):
                px,py,z=lerp(p0,p1,i/20);b.cyl((px,py),.021,z-.994,1.009,'yucsteel',6)
        p(3.289*s,y+3.758,.242,5.067,.184,3.352,'yucwhite')
    if not is_a:
        sofa(b,u,-4.124,-4.891,.179,3,-pi/2)
        sofa(b,u,-5.831,-6.598,.179,2,pi)
        sofa(b,u,-5.846,-2.961,.179,2,0.)
        vect(b,u,-5.752,-4.803,.18,.393,.056,'yucsteel')
        vect(b,u,-5.752,-4.803,.232,.068,.267,'yucsteel')
        vect(b,u,-5.752,-4.803,.487,.562,.044,'yucwhite')
        vine(b,u,-5.632,-4.919,.522,.354,520)
        vine(b,u,-6.862,-6.774,.184,1.32,23)
        vine(b,u,-6.971,-3.17,.184,1.24,48)

def shelving(b,u,w,z,n=5,seed=27):
    rng=random.Random(seed);slots=round(w/.739)
    for j in range(n+1):
        piece(b,u,0,0,w,.352,z+.361*j,.034,'yucgrain')
    for i in range(slots+1):
        x=w*(i/slots-.5);pitch=w/slots
        piece(b,u,x,.0,.034,.352,z,.361*n+.037,'yucmaple')
        if i>=slots:continue
        for j in range(n):
            low=z+.361*j+.039
            if rng.random()<.372:continue
            if rng.random()<.165:
                vine(b,u,x+pitch/2,.0,low,.266,seed+i+j+741);continue
            start=x+.068;k=0;total=rng.randint(2,14)
            while start<x+pitch-.064 and k<total:
                h=rng.uniform(.196,.311);d=rng.uniform(.029,.061)
                c=rng.choice(['yucwarm','yucpost','yucfog','yuclilac','yucwhite','yucbrick','yucsteel','yucbrown','yucteal','yucmust'])
                piece(b,u,start,-.037,d,.219,low,h,c)
                if k%2:piece(b,u,start,-.152,d*.712,.01,low+h*.171,.029,'yucwhite')
                start+=d+.004;k+=1
def bench(b,u):
    # Photo U3/08. Three risers along the glazed wall alternate blue and
    # mustard cushions, with open bookshelves at right.
    p=lambda x,y,d,a,z,h,c:piece(b,u,x,y,d,a,z,h,c)
    rng=random.Random(520);low=3.731
    for i in range(3):
        y=-9.20+(2-i)*.824
        p(.0,y,10.876,.827,low,(i+1)*.327,'yucgrain')
        for j in range(20):
            m=rng.choices(['yucmust','yucteal','yucwhite','yucfog'],[1,1,3,1])[0]
            x=(j-9.5)*.524;p(x,y+.034,.507,.484,low+(i+1)*.327,.072,m)
        for j in range(8):
            p(j*1.366-4.79,y+.414,.014,.007,low+i*.327,.327,'yucmaple')
    # Screen with pin-up wall at the far end, on the opposite face from
    # the window. Furniture placement is a possible layout only.
    z=low
    p(.0,3.822,12.269,.192,z,3.561,'yucwarm')
    p(-.971,3.643,4.784,.093,z+1.149,2.187,'yucwhite')
    p(-.971,3.652,4.941,.082,z+3.297,.114,'yucsteel')
    p(-.971,3.597,4.831,.029,z+1.148,.052,'yuciron')
    shelving(b,Axis(u(-1.467,3.467),u.t),7.37,z,2)
    shelving(b,Axis(u(5.88,-2.122),u.t-pi/2),7.211,z,6,19)
    shelving(b,Axis(u(-5.899,-3.036),u.t+pi/2),5.993,z,5,485)
    for s in (-1,1):
        for j in range(3):
            x=s*(2.963+j*.894)
            p(x,.171,2.308 if j==0 else .456,.092,7.118,.153,'yuccoal')
    for j in range(5):
        y=j*2.023-6.741
        p(.0,y,12.25,.22,7.02,.298,'yucpanels')
        if not j%2:
            for x in (-2.422,2.422):
                p(x,y-.764,3.711,.122,6.791,.142,'yucwall')
                p(x,y-.764,3.649,.111,6.767,.026,'yijlight')
                for d in (-1,1):vect(b,u,x+1.622*d,y-.764,6.872,.009,.461,'yucash',5)
    for x in (-4.694,4.737):
        for y in (-5.701,-1.017,2.0):
            vect(b,u,x,y,6.621,.009,.691,'yuciron',5)
            b.cyl(u(x,y),.184,6.513,.147,'yucpanels',14,.066)
            vect(b,u,x,y,6.506,.137,.019,'yijlight')
    def chair(x,y,theta=0):
        a=Axis(u(x,y),u.t+theta)
        piece(b,a,.0,0.,.476,.454,z+.416,.056,'yuccoal')
        piece(b,a,.0,.194,.434,.041,z+.607,.232,'yuciron')
        for s in (-1,1):
            for d in (-1,1):
                b.rod(a(.198*s,.191*d,z+.028),a(.161*s,.158*d,z+.439),.018,'yucpost',7)
            b.rod(a(.2*s,.179,z+.359),a(.2*s,.189,z+.813),.019,'yuccoal',7)
            piece(b,a,s*.213,0,.033,.311,z+.629,.044,'yuciron')
            piece(b,a,s*.217,-.121,.032,.033,z+.411,.256,'yuciron')
    for j in range(4):
        x=(j-1.5)*1.144-.271
        for k in (-1,1):
            y=-1.174+k*.71
            p(x,y,1.136,1.413,z+.736,.064,'yucmaple')
            for ux in (-1,1):
                for uy in (-1,1):piece(b,u,x+ux*.455,y+uy*.579,.061,.061,z+.018,.733,'yucash')
            chair(x,y+.892*k,0 if k==1 else pi)
            if rng.random()>.623:
                piece(b,u,x+.19,y+.116,.203,.29,z+.807,.022,'yucfog')
                piece(b,u,x+.189,y+.124,.201,.286,z+.83,.007,'yucpower')
        for s in (-1,1):
            if j<3:chair(-.264+s*2.601,-1.173+(j-1)*.816,-s*pi/2)
    for j in range(4):
        vect(b,u,-4.012+j*2.013,-5.519+.281*(j%2),z,.333,.413,'yucgrey',20)
        vect(b,u,-4.012+j*2.013,-5.519+.281*(j%2),z+.416,.342,.038,'yucash',20)
    for x,y in ((-5.153,2.32),(4.71,2.933),(-5.613,-6.866)):vine(b,u,x,y,low,1.321,int(x*16))
    p(4.53,3.669,1.375,.039,z+.579,2.151,'yucoff')
    p(4.53,3.644,1.124,.037,z+.751,1.583,'yuciron')
    p(4.53,3.622,.983,.019,z+.822,1.44,'yucblu')
def creative(b,u):
    # The shared high table and the notice board in the ground-floor photograph.
    v=Axis(u(5.456,.734),u.t-pi/2)
    p=lambda x,y,d,a,z,h,c:piece(b,v,x,y,d,a,z,h,c)
    p(0,.484,4.516,.138,.171,2.524,'yucgrain')
    p(0,.313,4.37,.119,1.293,1.247,'yucbrown')
    p(0,.223,4.263,.079,1.344,1.122,'yucgrain')
    p(0,.178,4.314,.112,2.41,.065,'yucsun')
    p(0,.184,4.147,.035,2.374,.034,'yijlight')
    p(0,-.612,4.381,.941,1.132,.079,'yucdesk')
    for k in (-1,1):
        for j in [-.982,-.188]:
            for i in [-1,1]:
                b.rod(v(k*1.97+.13*i,j,.183),v(k*1.974,j,1.136),.04,'yucwood',7)
        p(k*1.954,-.594,.081,.786,1.091,.071,'yucbrown')
    for j in range(13):
        x=(j-6)*.296
        for k in range(3):
            if j<4:
                p(x,.133,.287,.017,1.473+.283*k,.23,['yucteal','yucfern','yucfog','yuclilac'][(j+k)%4])
            elif j<8:
                p(x,.134,.254,.015,1.446+k*.317,.309,'yucwhite')
                p(x,.122,.224,.008,1.677+k*.317,.034,'yucblue')
                for d in range(3):p(x,.122,.172,.008,1.491+k*.317+.059*d,.011,'yuciron')
            else:
                b.rod(v(x,.091,1.597+.306*k+(j%2)*.123),v(x,.165,1.597+.306*k+(j%2)*.123),.146,'yucbrown',6)
                b.rod(v(x,.076,1.597+.306*k+(j%2)*.123),v(x,.096,1.597+.306*k+(j%2)*.123),.121,['yucpower','yucwarm','yucwhite'][(j+k)%3],6)
    for j in [-1.37,-.461,.46,1.37]:
        y=-1.383
        vect(b,v,j,y,.867,.241,.078,'yucsteel')
        p(j,y+.139,.374,.066,.943,.188,'yucgrey')
        for s in [-1,1]:
            for k in [-1,1]:b.rod(v(j+.22*s,y+.182*k,.191),v(j+.147*s,y+.134*k,.871),.024,'yucbrown',7)
            b.rod(v(j+.183*s,y-.153,.412),v(j+.183*s,y+.156,.412),.013,'yucsteel',6)
    p(0,-.463,4.411,.061,2.726,.063,'yuciron')
    for i in (-1,1):p(i*1.491,-.463,.025,.027,2.741,.735,'yuciron')
    for x in np.linspace(-1.732,1.732,6):
        vect(b,v,x,-.463,2.593,.049,.15,'yuciron')
        vect(b,v,x,-.463,2.583,.038,.016,'yijlight')
def service(i):
    if i==B:flower_yard()
    b=body(i);u,l,d=dorm_local(i)
    if i in YU_LINKS:
        walkway(b,u(-l*.5-.413,0),u(l*.5+.413,0),d,3.873)
    elif i in (A,B):
        a=YU_AX[i];t=l*.5
        floor_centre(b,a,t,-t,t,d,i==A)
        if i==A:
            from youyuan_lobby import facade78
            facade78(b,a,t,d,GROUP)
        else:front(b,a,t,d,False)
        reception(b,a,t,d,i==A)
        if i==A:
            creative(b,a);bench(b,a)
        else:
            for s in [-1,1]:
                shelving(b,Axis(a(s*6.558,-3.751),a.t-s*pi/2),4.478,3.727,4)
                for j in range(5):
                    sofa(b,a,s*5.463,-8.717+j*2.31,3.737,2,-s*pi/2)
    else:
        r=REG[i];h=r['h'];shell(b,r['g'],.136,h-.544,2,'yustone','office',3.68,i,'yuriser')
        cap(b,r['g'],h,.367,.231,'yukit','yuriser',True)
        a=YU_AX[i];w=min(6.218,d-.719)
        glazing(b,a,0,-l*.5-.56,w,.191,3.178,6,True)
        piece(b,a,0,-l*.5-1.318,w+1.263,3.119,3.374,.299,'yucwall')
        for s in [-1,1]:piece(b,a,s*(w*.5+.052),-l*.5-1.344,.351,2.682,.158,3.421,'yukit')
    b.save()
def views(cam):
    a=YU_AX[A];v=YU_AX[B]
    cam('317 友园 · 青年社区中心',a(-.23,-21.373,1.548),a(.063,-10.414,3.791),0,21.725)
    cam('318 友园 · 黄色立柱',a(.169,-4.772,1.635),a(.136,3.423,1.638),0,18.862)
    cam('319 友园 · 手作台',a(.399,.686,1.642),a(5.118,.675,1.583),0,25.917)
    cam('320 友园 · 窗边阶梯座',a(5.13,-9.077,5.426),a(-1.281,-2.564,4.514),0,17.299)
    cam('321 友园 · 公共研讨区',a(-4.657,2.619,5.468),a(.602,-4.128,4.897),0,18.127)
    cam('322 友园 · 红沙发',v(-6.981,-4.601,1.411),v(-4.314,-4.772,.881),0,19.843)
    from cultivation import views as garden_views
    garden_views(cam)

def flower_yard():
    if not HI:return
    from cultivation import build
    build()
