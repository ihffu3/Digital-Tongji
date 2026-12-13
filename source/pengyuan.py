"""Three new residences with a dining court, handover imagery P2. Both
oblique views and fitted envelopes are recorded by match_peng.py. The shared
display floor illustrates published unit types, not actual room assignments."""
from housing import *
from facade import *
from plan import drive,dry,footprints
palette("""
pgface=b55b40 pgpiers=ae4c33 pgside=ad4e36 pgbond=a4412d pgcap=d35c2e pgsoffit=dc6838
pgtrim=ecece1 pglow=d87939 pgonyx=3b4144 pggrey=747a7e pgscreen=5e656a pgcurtain=8d8987
pggold=d6aa68 pgdeck=898581 pgblock=a9a9a7 pgbright=e5e2dc pgbronze=5a463c pgoak=d2ad7b
pgwarm=ba9065 pgchair=edf0ee pgchrome=afb1b1 pgmint=7bc3cd pgtext=3a858e pgnavy=333c44
pgroom=e8e4dc pgfloor=c7b29b pgpine=e5c392 pgwood=cb9e6c pgyellow=f9bc1e pgapricot=f5891b
pglight=fff1dc pgmilk=f5f1ec pgcurt=998778 pgmesh=655c54 pgdoor=b6946b pgdark=282a2d
pgcarpet=b2ada3 pgcarbon=414142 pgcash=d1b99b pgleaf=628360 pgpath=bfbaba pgpav=a3a3a4
""")
CP=LIFE+'/朋园 · 新建社区'
ROOM=CP+'/样板层 · 两种公开户型'
W=PGW/2;L=PGL/2;H=PGH
ROOF=PGH-3.54
bay=3.37;org=-17.776
def units(j):return org+(j+.5)*bay
def pg(b,a,x,y,l,w,z,h,m):b.block(a(x,y),l,w,z,h,m,a.t)
def at(pgax,i):return Axis(pgax.c,pgax.t+(pi if i else 0.))
def place(j,side=0):return at(PG_AXES[1540669962+j],side)
def base(j):return PGB if j==7 else 7.882 if j==8 else 7.472
def storey(j,k):
    return base(j)+(ROOF-base(j))*k/15.
def numbered(b,a,x,y,z,j):
    pg(b,a,x,y,5.61,.061,z-.854,1.728,'pgblock')
    for s,xc,h,hh in [('朋园',-1.64,.144,.581),(str(j),-.114,-.021,1.528),('号楼',1.129,-.289,.414)]:
        text3('朋园标牌 · '+str(j),s,a(x+xc,y-.076,z+h),a.t,hh,'pggold',CP,.039)
def screen(b,a,x,y,l,w,z,h,n):
    pg(b,a,x,y,l,w,z,h,'glass3')
    for i in range(n+1):
        pg(b,a,x+(i/n-.5)*l,y-w*.58,.081,w*.531,z,h,'pgscreen')
def cladding(b,a,j):
    r=random.Random(16436+j)
    bot=base(j)
    for side in range(2):
        u=at(a,side)
        # Recessed central balconies and different circulation windows at each end.
        for x,w,m in [(-L+1.501,3.002,'pgface'),(-18.073,.73,'pgside'),(17.419,2.897,'pgpiers'),(22.953,3.871,'pgface')]:
            pg(b,u,x,-W+.431,w,.867,bot,H-bot,m)
        pg(b,u,-19.938,-W+.188,3.677,.181,bot,H-bot-.151,'glass3')
        pg(b,u,20.047,-W+.364,2.492,.152,bot,H-bot,'darkglass')
        for k in range(15):
            z=storey(j,k);top=storey(j,k+1);d=top-z
            pg(b,u,-19.945,-W+.087,3.914,.15,z+.093,d*.391,'pgdeck')
            pg(b,u,-19.945,-W+.066,3.878,.097,z+.11,.043,'pgchrome')
            for x in [-20.912,-19.116,20.036]:
                pg(b,u,x,-W+.065,.061,.109,z,d,'pgonyx')
            pg(b,u,20.012,-W+.154,2.428,.402,z-.066,d*.441,'pgpiers')
            pg(b,u,20.012,-W+.131,2.533,.094,z+.947,.086,'pgdark')
            pg(b,u,-.614,-W+.496,34.325,1.187,z,.224,'pgbond' if k%3==0 else 'pgpiers')
            if k%3==0:pg(b,u,-.614,-W-.026,34.46,.31,z-.13,.203,'pgface')
            for k0 in range(10):
                x=units(k0);is_sample=(j==6 and k==5 and not side and k0 in (4,5))
                y=-W+.973
                if not is_sample:
                    pg(b,u,x,y+.169,bay,.347,z+.171,d-.17,'pggrey')
                    pg(b,u,x,y-.025,2.647,.061,z+.185,d-.524,'glass' if r.random()<.623 else 'glass4')
                    if HI:
                        for off in (-1.284,-.389,.389,1.284):
                            pg(b,u,x+off,y-.081,.061,.083,z+.201,d-.532,'pgonyx')
                        if r.random()<.457:pg(b,u,x+r.choice([-.906,.861]),y-.125,.685,.025,z+.361,r.uniform(1.421,2.514),r.choice(['pgcurtain','curtainwhite','nightsky','greyblue']))
                if k0==0 or k0==9:pg(b,u,x+(-1.606 if k0==0 else 1.606),-W+.452,.166,.873,z,.241+d,'pgface')
                pg(b,u,x,-W+.082,bay-.12,.062,z+.277,.708,'pgnavy' if (k0+k)%4 else 'pgcurtain')
                for h0 in (.272,.941,1.248):pg(b,u,x,-W+.046,bay-.063,.054,z+h0,.049,'pgchrome' if h0>1.1 else 'pgonyx')
                if HI:
                    for rr in range(1,11):
                        pg(b,u,x+bay*(rr/11-.5),-W+.017,.022,.033,z+.265,.985,'pgonyx')
                    pg(b,u,x,-W+.318,2.951,.039,top-.492,.047,'silver')
                    for off in (-1.248,1.248):pg(b,u,x+off,-W+.318,.027,.03,top-.473,.474,'pgchrome')
                    if r.random()<.226 and not is_sample:
                        pg(b,u,x+r.uniform(-.411,.637),-W+.306,.59,.046,top-1.446,1.013,r.choice(['pgcurt','offwhite','greyblue','velour','pgbronze']))
                    if r.random()<.363 and not is_sample:
                        AC_POINTS.append((u(x+1.089,-W+.469,z+.259),u.t,(.805,.791,.849)))
        for k in range(11):
            x=org+k*bay
            pg(b,u,x,-W+.39,.647 if k%2==0 else .284,1.114,bot,H-bot,'pgpiers' if k%2 else 'pgface')
            if not k%2:pg(b,u,x,-W-.167,.43,.045,bot+.461,H-bot-.461,'pgbond')
        pg(b,u,0,-W+.226,PGL+.067,.622,H-.601,.602,'pgside')
        pg(b,u,0,-W-.102,PGL+.137,.116,H-.635,.102,'pglow')
        pg(b,u,-.627,-W+.253,34.45,.875,ROOF-.117,.36,'pgpiers')
        # Two blade arrays over the return stair windows, flanked by brick.
        u=Axis(a(),a.t+pi/2+side*pi)
        pg(b,u,0,-L+.273,PGW-.035,.589,bot,H-bot,'pgside')
        pg(b,u,.317,-L-.007,6.517,.119,bot,H-bot-3.298,'glass2')
        for k in range(28):
            pg(b,u,-2.845+k*.235,-L-.164,.086,.371,bot,H-bot-3.33,'pgscreen' if k%4 else 'pgchrome')
        for k in range(15):
            z=storey(j,k);d=storey(j,k+1)-z
            pg(b,u,.341,-L-.085,6.773,.115,z+.272,.257,'pgdeck')
            for off in [5.149,5.658,6.167]:
                pg(b,u,off,-L-.051,.147,.071,z+.591,d-.921,'pgbond')
                pg(b,u,off-.08,-L-.087,.054,.067,z+.589,d-.926,'pgface')
        pg(b,u,0,-L-.066,PGW+.02,.131,H-.645,.115,'pglow')
    pg(b,a,0,0,PGL-.341,PGW-.441,ROOF-.303,.303,'pgdeck')
    parapet(b,a.r(0,0,PGL-.591,PGW-.439),ROOF,.771,.159,'pgbright')
    rooftop_grid(b,a.r(0,0,PGL-.899,PGW-.928),ROOF+.008,a.t,2.23)
    for end in (-1,1):
        pg(b,a,end*20.239,-1.064,6.056,8.769,ROOF,2.675,'pgblock')
        pg(b,a,end*20.239,-1.064,6.383,9.057,ROOF+2.655,.162,'pgbright')
        for k in range(3):vent(b,a(end*20.239,-4.002+2.81*k),a.t,ROOF+2.818,2.081,1.58,.491)
    if HI:
        for k in range(7):
            for d in [-1,1]:rooftop_panel(b,a,-13.931+4.645*k,d*3.629,4.372,4.516,ROOF+.084,.72)
        for k in range(8):pg(b,a,-13.661+3.914*k,0,3.661,.31,ROOF+.04,.194,'pgscreen')
    # Sample floor in the southwest block. All other floors retain a solid core.
    if j!=6:pg(b,a,0,0,PGL-1.312,PGW-2.619,bot,ROOF-bot-.162,'pgscreen')
    else:
        z=storey(6,5);zt=storey(6,6)
        pg(b,a,0,0,PGL-1.312,PGW-2.619,bot,z-bot,'pgscreen')
        pg(b,a,0,0,PGL-1.312,PGW-2.619,zt,ROOF-zt-.162,'pgscreen')
        if HI:
            from residences import suites
            suites()
def tower(i):
    b=body(i);j=i-1540669962;a=PG_AXES[i]
    cladding(b,a,j)
    h=base(j)
    pg(b,a,0,0,PGL+.327,PGW+.239,h-.641,.644,'pgsoffit')
    pg(b,a,0,0,PGL+.398,PGW+.351,h-.56,.092,'pglow')
    if j==7:
        pg(b,a,0,1.366,PGL-3.376,PGW-4.621,.127,h-.716,'glass3')
        pg(b,a,0,-.022,PGL+.611,PGW+.551,.096,.105,'pgpath')
        for k in range(8):
            x=-L+.89+k*(PGL-1.78)/7
            pg(b,a,x,-W+.894,.976,2.147,.174,h-.772,'pgblock')
            for y in np.arange(.956,h-.69,.768):
                pg(b,a,x,-W-.187,.98,.052,y,.017,'pggrey')
        for k in range(30):
            pg(b,a,(k-14.5)*1.56,-W+3.269,.074,.216,.185,h-.788,'pgscreen')
        pg(b,a,0,-W+3.261,46.815,.269,4.161,.742,'pgsoffit')
        pg(b,a,0,-W+3.172,46.812,.142,4.207,.129,'pglow')
        for u in (-18.,0.,18.):
            pg(b,a,u,-W+3.083,4.113,.293,.258,3.484,'glass4')
            for x in (-2.02,0.,2.02):pg(b,a,u+x,-W+2.918,.11,.182,.272,3.511,'pgchrome')
    else:
        for side in (0,1):
            u=at(a,side)
            for k in range(9):
                pg(b,u,(-L+.881)+k*(PGL-1.75)/8,-W+.491,1.047,1.38,.149,h-.729,'pgpiers' if j==6 else 'pgblock')
            for q in (-1,1):
                pg(b,u,q*12.477,-W+1.521,24.981,.29,.15,h-.751,'glass3')
            pg(b,u,0,-W+1.328,PGL-.431,.391,3.614,.422,'pgpiers')
            for k in range(30):pg(b,u,(k-14.5)*1.636,-W+1.252,.12,.206,.156,h-.761,'pgchrome')
            pg(b,u,L-.442,0,.936,PGW,.111,h-.702,'pgpiers')
        pg(b,a,0,0,PGL-1.452,PGW-3.47,.124,h-.749,'pgblock')
        if j==6:
            pg(b,a,4.44,-W-1.577,11.429,5.179,3.659,.327,'pgbright')
            pg(b,a,4.441,-W-4.129,11.578,.14,3.379,1.128,'pgblock')
            numbered(b,a,4.44,-W-4.226,3.934,6)
    b.save()
    if j==7 and HI:gateway()
def gateway():
    b=Body('朋园7号楼 · 长廊与门厅',CP,{'定标':'P2/03、06、32–33。外部踏步、内厅与楼下连廊据照片推绘。'})
    a=PG
    G=PG.r(-30.61,9.231,11.716,34.819)|PG.r(-17.98,19.227,20.416,9.542)
    b.solid((G-drive)-footprints,.074,.081,'pgpath','pgpav')
    # Set-back glass doors under the brick cantilever.
    u=Axis(a(-24.523,-.69),a.t-pi/2)
    pg(b,u,0.,.018,16.021,.547,4.155,4.856,'pgblock')
    for z0 in [4.616,5.262,5.916,6.57,7.22,7.94,8.54]:
        pg(b,u,0.,-.259,16.044,.024,z0,.021,'pggrey')
    for x in np.arange(-7.61,7.694,1.57):
        pg(b,u,x,.111,.116,.866,.184,4.257,'pgchrome')
        if abs(x)>3.16:pg(b,u,x+.729,.01,1.41,.143,.236,3.96,'glass2')
    pg(b,u,0.,.012,16.522,.321,3.37,.829,'pgblock')
    pg(b,u,0.,-.172,16.543,.076,3.39,.092,'pgtrim')
    for m in [-1.,1.]:
        pg(b,u,m*1.453,.005,2.812,.052,.236,3.141,'glass4')
        pg(b,u,m*.229,-.138,.069,.073,1.228,.877,'pgchrome')
    wallax=Axis(a(-26.823,6.752),a.t-pi/2)
    pg(b,wallax,-2.47,0,14.499,1.409,.114,7.011,'pgblock')
    pg(b,wallax,9.5,.182,12.049,1.071,5.072,2.001,'pgblock')
    for z in np.arange(.733,7.098,.752):
        pg(b,wallax,-2.473,-.709,14.477,.032,z,.022,'pgscreen')
        if z>5.09:pg(b,wallax,9.5,-.361,12.082,.025,z,.022,'pggrey')
    for x in np.arange(-9.5,4.748,2.473):pg(b,wallax,x,-.716,.019,.018,.184,6.953,'pggrey')
    numbered(b,wallax,1.373,-.763,3.26,7)
    # The open frame joining the dining hall to the nearest block.
    pg(b,a,-28.11,34.443,13.343,.697,4.916,2.579,'pgblock')
    for x in [-33.77,-28.3,-22.11]:
        pg(b,a,x,34.443,.891,.77,.078,4.858,'pgblock')
    for y in [16.54,24.126]:
        pg(b,a,-28.993,y,13.979,.428,4.563,1.106,'pgbright')
        pg(b,a,-28.993,y-.035,13.92,.49,5.667,.052,'pgtrim')
    pg(b,a,-28.99,20.311,13.974,7.963,4.354,.269,'pgblock')
    # Inclined connections flanked by tubular railings.
    for j in range(25):
        pg(b,a,-28.773,6.215+j*.397,3.868,.414,.129,.169*(j+1),'pgblock')
        pg(b,a,-28.773,6.071+j*.397,3.868,.068,.129+.169*(j+1),.011,'pgbright')
    for x in [-30.69,-26.864,-28.774]:
        b.rod(a(x,6.023,1.309),a(x,15.967,5.521),.056,'pgscreen',9)
        for j in range(11):b.cyl(a(x,6.12+j*.973),.029,.224+j*.414,1.089,'pgchrome',7)
    b.save()
def annex():
    a=K_AX;b=body('X21');l=K_E-K_W;w=K_D;h=PGK
    pg(b,a,0.,0.,l,w,.091,h-.091,'pgface')
    pg(b,a,0.,0.,l-.72,w-.74,h,.061,'pgdeck')
    parapet(b,a.r(0.,0.,l,w),h,.465,.329,'pgface')
    u=Axis(a(),a.t+pi)
    x=3.711
    pg(b,u,x,-w/2-.099,17.021,.217,.134,h-2.588,'pgblock')
    for i in range(12):
        pg(b,u,x+(i-5.5)*1.333,-w/2-.243,1.244,.091,.483,h-3.467,'glass2')
    for q in [2.90,3.15,5.242]:pg(b,u,x,-w/2-.312,16.32,.148,q,.131,'pgchrome')
    pg(b,u,-8.091,-w/2-.099,6.41,.257,.145,6.192,'glass3')
    pg(b,u,-8.091,-w/2-.777,7.81,1.734,5.669,.359,'pgbright')
    numbered(b,u,-8.067,-w/2-1.704,6.127,8)
    for s in [-1,1]:
        pg(b,a,s*(l/2-.334),0,.67,w+.612,.129,5.916,'pgblock')
        for k in range(5):pg(b,a,s*(l/2+.021),-w/2+1.592+2.911*k,.075,2.336,1.128,2.46,'glass4')
    for k in range(5):vent(b,a(8.596,1.632+2.116*k-4.),a.t,h+.064,2.474,1.456,.96)
    if HI:
        for k in range(4):rooftop_panel(b,a,-11.232+3.453*k,-3.16,3.161,3.52,h+.263,.719)
    b.save()

def peng_views(cam):
    from mathutils import Matrix
    for n,k,label in [(247,'32','朋园 · 东北侧建成对照'),(248,'03','朋园 · 西南侧建成对照')]:
        ref=json.loads((ROOT/('source/peng'+k+'.json')).read_text(encoding='utf8'))
        c=cam(f'{n} {label}',ref['eye'],(0.,0.,0.),0,ref['lens'])
        c.rotation_euler=Matrix(ref['rotation']).to_euler()
        c.data.shift_y=ref['shift']
        c['依据']='P2 / peng2_'+k+'.jpg · 压缩透视模型。'
    from residences import room_views
    room_views(cam)
    cam('253 朋园 · 七号楼入口',PG(-35.365,-7.841,1.811),PG(-24.967,4.846,5.976),0,22.146)
    cam('254 朋园 · 宿舍阳台',PG(15.771,-29.712,41.59),PG(4.851,-8.476,39.538),0,45.123)
    cam('255 朋园 · 社区入口的灯',PG(-55.721,-12.151,2.276),PG(-29.12,11.51,10.627),0,25.23)
