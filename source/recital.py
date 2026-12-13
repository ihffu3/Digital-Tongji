"""艺嘉 102. Y2/59,66,69 and Y3–Y5. 138 seats on each telescopic bank.
The concert piano, lights and performance arrangement are illustrative.
Local coordinates are in the hall frame. No survey or backstage assumed.
"""
from arts_centre import *
palette("""
resinblack=131316 resinred=49161a pianowhite=f2ece1 pianoblack=18181c hammertone=90603e hammerbrass=ce9b56
reedsound=c38a50 reedgold=dead65 felt=f0c81b redfelt=982230 lowwire=714530
perffloor=817572 perffloor1=7f7371 perffloor2=847571 perfwall=e4e1dc perfwhite=eee6dc
perfshell=deddd7 perfbrace=333136 perfshadow=17151e perfdeck=353439 perfcarpet=4e4952
perftimber=cab198 perfseat=701b24 perfseat2=811d29 perfseat3=921a27 perfbrass=95785a
perfvelvet=282435 perfglow=ece4da perflamp=fff4db perfblue=9dc1fb perfexit=7af7ae
""")
ROOM=GROUP+'/102 多功能音乐厅'
X=-19.23;Y=-2.13;Z=.247
ax=Axis(a(X,Y),t)
def scene_materials():
    if not bpy:return
    for key,col in [('resinblack',.134),('pianoblack',.186),('pianowhite',.244),('hammerbrass',.231),
                    ('reedgold',.29),('lowwire',.246),('perfbrace',.427),('perffloor',.383),
                    ('perffloor1',.383),('perffloor2',.383),('perftimber',.476),('perfbrass',.347)]:
        m=mat(key);n=m.node_tree.nodes['Principled BSDF']
        n.inputs['Roughness'].default_value=col
        n.inputs['Specular IOR Level'].default_value=.54
        if key in ('hammerbrass','lowwire','reedgold','perfbrass'):n.inputs['Metallic'].default_value=.928
        if key in ('resinblack','pianoblack'):
            n.inputs['Coat Weight'].default_value=.579;n.inputs['Coat Roughness'].default_value=.094
    for key,p in [('perflamp',5.67),('perfblue',4.841),('perfglow',1.591),('perfexit',2.034)]:
        m=mat(key);n=m.node_tree.nodes['Principled BSDF']
        n.inputs['Emission Color'].default_value=linear(PALETTE[key]);n.inputs['Emission Strength'].default_value=p
def piano_axis():return Axis(ax(.025,-.624),t+1.079)
def instrument():
    b=Body('102 · 三角琴与琴凳',ROOM,{'类型':'音乐会陈设推绘，非现场固定设备','琴键':'52 白键、36 黑键，A0 至 C8'})
    # Geometry created in the instrument frame to hinge the lid about its actual spine.
    def block(x,y,l,w,z,h,m,q=0):b.block((x,y),l,w,z,h,m,q)
    c=(0,0);side=.757
    outline=[(-side,-.421),(side,-.421),(side,.237)]
    def cubic(p0,p1,p2,p3,n=16):
        for u in np.linspace(.0,1.,n+1)[1:]:
            outline.append(tuple(v*(1-u)**3+3*w*u*(1-u)**2+3*h*(1-u)*u*u+k*u**3 for v,w,h,k in zip(p0,p1,p2,p3)))
    cubic(outline[-1],(.761,.809),(.196,.669),(.104,1.318))
    cubic(outline[-1],(.032,1.881),(-.044,2.046),(-.431,2.046))
    cubic(outline[-1],(-.66,2.046),(-.757,1.91),(-.757,1.616))
    shape=Polygon(outline);inner=shape.buffer(-.047,join_style=2)
    b.solid(shape,.605,.108,'resinblack','hammertone')
    case=shape-box(-.668,-1.,.668,-.137)
    b.solid((shape-inner)&case,.702,.284,'resinblack')
    b.solid((shape-inner)&case,.986,.0055,'hammerbrass')
    b.solid(inner,.711,.021,'hammertone','reedsound')
    b.solid((inner-inner.buffer(-.021))&case,.733,.197,'resinred','hammerbrass')
    # Caster plates and turned feet
    for x,y in [(-.656,-.208),(.656,-.208),(-.417,1.84)]:
        for s in [-1,1]:b.rod((x+s*.008,y,.033),(x+s*.031,y,.033),.033,'hammerbrass',24)
        block(x,y,.072,.069,.064,.027,'hammerbrass')
        b.cyl((x,y),.034,.088,.038,'hammerbrass',12)
        b.cyl((x,y),.049,.125,.378,'resinblack',8,.076)
        block(x,y,.15,.157,.495,.064,'resinblack')
        block(x,y,.187,.193,.558,.061,'resinblack')
        block(x,y,.093,.092,.121,.015,'hammerbrass')
    block(0,-.054,.26,.092,.093,.106,'resinblack')
    block(0,-.047,.29,.105,.178,.026,'resinblack')
    for x in [-.089,.089]:
        block(x,-.044,.036,.053,.184,.44,'resinblack')
        b.rod((x,-.06,.146),(x,.39,.608),.0063,'lowwire',8)
    for x in [-.081,0.,.081]:
        b.rod((x,-.055,.132),(x,-.272,.082),.014,'reedgold',12)
        oval(b,(x,-.252,.083),(.019,.045,.008),'hammerbrass',12,5)
        b.rod((x*.62,-.033,.155),(x*.62,-.033,.616),.004,'hammerbrass',8)
    # White fronts are individually modeled, with accidentals stopping short of the player's edge.
    block(0,-.263,1.404,.332,.663,.046,'resinblack')
    keyw=.02402;offset=-26*keyw;white=0
    for key in range(21,109):
        if key%12 in (1,3,6,8,10):
            x=offset+white*keyw
            block(x,-.259,.0135,.102,.745,.015,'pianoblack')
            block(x,-.258,.0124,.1,.759,.002,'pianoblack')
        else:
            x=offset+(white+.5)*keyw;white+=1
            block(x,-.303,keyw-.00128,.195,.704,.043,'pianowhite')
    assert white==52
    block(0,-.192,1.298,.014,.743,.01,'redfelt')
    for s in [-1,1]:block(s*.689,-.268,.123,.318,.692,.087,'resinblack')
    block(0,-.154,1.394,.083,.722,.176,'resinblack')
    for z in [.762,.863]:block(0,-.196,1.381,.003,z,.0028,'hammerbrass')
    block(0,-.067,1.413,.098,.793,.174,'resinblack')
    block(0,-.04,1.443,.168,.965,.026,'resinblack')
    # Soundboard, frame, bridge pins and crossing strings.
    frame=inner.buffer(-.029)&box(-.71,.051,.71,2.111)
    b.solid(frame-frame.buffer(-.064),.771,.053,'reedsound','hammerbrass')
    for x in [-.519,-.262,.024,.381,.602]:
        edge=frame.intersection(LineString([(x,-.01),(x,2.21)]))
        if edge.is_empty:continue
        y=edge.bounds[3]
        block(x,(y+.066)/2,.036,y-.066,.774,.052,'hammerbrass')
    for j in range(88):
        x=-.596+j*(1.193/87);g=frame.intersection(LineString([(x,0),(x,2.1)]))
        end=g.bounds[3]-.029
        for k in range(1 if j<10 else 2 if j<26 else 3):
            X0=x+k*.00357
            b.rod((X0,.153,.855),(X0,end,.831),.00092 if j<28 else .00063,'lowwire' if j<28 else 'reedgold',5)
            b.cyl((X0,.118+.016*k),.0024,.797,.062,'steel',6)
    # Open lid
    k=len(b.v)
    lid=shape.buffer(.013,quad_segs=4)&box(-.99,.049,.99,2.17)
    b.solid(lid,.995,.025,'resinblack')
    b.solid(lid.buffer(-.028)-lid.buffer(-.034),.992,.003,'lowwire')
    c,s=cos(.561),sin(.561)
    for j in range(k,len(b.v)):
        x,y,z=b.v[j]
        b.v[j]=(-side+(x+side)*c-(z-.995)*s,y,.995+(x+side)*s+(z-.995)*c)
    for y in [.12,.94,1.675]:
        b.rod((-side,y-.071,.996),(-side,y+.071,.996),.011,'hammerbrass',12)
    b.rod((.641,.477,.835),(-side+1.081*c,.309,.995+1.081*s),.0138,'resinblack',10)
    # Small hinged music rack above the keys.
    def hinged(y,z):
        return (.068+y*.955+z*.297,.978+z*.955-y*.297)
    for u0,u1,z,w in [(-.431,.431,0.,.027),(-.437,.437,.2,.039)]:
        pts=[(x,*hinged(.022,h)) for x,h in [(u0,z),(u1,z),(u1,z+w),(u0,z+w)]]
        b.face(pts,'resinblack')
    for x in [-.424,-.229,0.,.229,.424]:
        b.rod((x,*hinged(.022,.02)),(x,*hinged(.022,.212)),.011,'resinblack',8)
    block(0,.058,.906,.12,1.,.019,'pianoblack')
    # Fitted bench
    block(0,.134,1.061,.206,.951,.025,'resinblack')
    for x in [-.239,.239]:
        for y in [-.817,-1.085]:
            b.cyl((x,y),.021,0.,.421,'resinblack',8,.033)
            b.cyl((x,y),.024,.014,.019,'hammerbrass',10)
    block(0,-.947,.57,.348,.381,.062,'resinblack')
    b.solid(rect((0,-.947),.514,.284,0).buffer(.036),.444,.074,'pianoblack')
    for x in np.linspace(-.218,.218,5):
        for y in np.linspace(-1.063,-.833,3):b.cyl((x,y),.009,.513,.007,'resinblack',10)
    for s in [-1,1]:
        b.rod((s*.27,-.951,.419),(s*.333,-.951,.419),.02,'hammerbrass',14)
        b.rod((s*.307,-.951,.419),(s*.341,-.951,.419),.041,'resinblack',18)
    u=piano_axis()
    ob=b.save((0,0,0))
    if ob:
        ob.location=(*u.c,Z);ob.rotation_euler[2]=u.t
        bevel=ob.modifiers.new('漆面倒角','BEVEL');bevel.width=.00048;bevel.segments=2
        bevel.limit_method='ANGLE';bevel.use_clamp_overlap=False

def chair():
    b=Body('102 · 翻折椅原型',ROOM)
    b.block((0,.039),.411,.399,.377,.069,'perfshadow')
    b.block((0,.043),.416,.391,.428,.041,'perfseat')
    oval(b,(0.,.064,.469),(.21,.183,.04),'perfseat2',16,6)
    b.rod((-.229,.010,.359),(.229,.010,.359),.026,'perfbrace',10)
    for s in [-1,1]:
        b.block((s*.225,-.042),.026,.213,.024,.395,'perfbrace')
        b.block((s*.22,-.002),.042,.421,.574,.047,'perfbrace')
        b.block((s*.22,-.061),.022,.122,.428,.148,'perfbrace')
        b.block((s*.219,-.022),.041,.281,.017,.026,'perfshadow')
        b.rod((s*.225,-.186,.229),(s*.221,-.204,.585),.012,'perfbrace',8)
    def profile(x,z,f):
        return (x,-.207+.89*x*x-.117*(z-.491)+.079*f,z+.024*f)
    for k in range(-7,7):
        x1=k*.031;x2=x1+.031
        def v(x,f):
            return [profile(x,.333,f),profile(x,.886-.53*x*x,f)]
        (p,q),(r,s)=v(x1,0),v(x2,0)
        (u,v1),(w,g)=v(x1,1),v(x2,1)
        b.face([p,r,s,q],'perfshadow',True)
        b.face([u,v1,g,w],'perfseat2',True)
        b.face([q,s,g,v1],'perfseat',True)
        b.face([p,u,w,r],'perfbrace')
        if k==-7:b.face([p,q,v1,u],'perfseat')
        if k==6:b.face([r,w,g,s],'perfseat')
    return b.save((0,0,0),True)
def stands():
    # Level 1 plan: 7 x 17 plus a back row of 19 seats in each of the opposite banks.
    # Y3: 276 seats, 28 steps + 4 end steps, 28 side rails, 23 m rear rail.
    proto=chair()
    for side in [1,-1]:
        code='南' if side>0 else '北'
        b=Body('102 · '+code+'看台',ROOM,{'依据':'Y2 一层图及 Y3 电动活动看台清单。按展开状态绘制','座数':138})
        u=Axis(ax(),t+(0. if side>0 else pi))
        pts=[];pitch=.956;start=-6.714;rise=.331
        def box0(x,y,l,w,z,h,m):b.block(u(x,y),l,w,Z+z,h,m,u.t)
        for j in range(8):
            y=start-(j+.5)*pitch;z=rise*(j+1);n=17 if j<7 else 19
            box0(0,y,11.634,pitch+.003,.003,z-.146,'perfshadow')
            box0(0,y,11.677,pitch+.003,z-.146,.126,'perfbrace')
            box0(0,y,11.679,pitch+.003,z-.02,.02,'perfcarpet')
            box0(0,y+pitch*.5,11.702,.051,z-.124,.111,'perfdeck')
            box0(0,y+pitch*.5,11.724,.027,z-.031,.022,'perfbrass')
            for s in [-1,1]:
                x=s*5.284
                box0(x,y+pitch*.75,1.071,pitch*.501,z-rise-.098,.268,'perfdeck')
                box0(x,y+pitch-.008,1.072,.027,z-rise+.149,.021,'perftimber')
                box0(x,y+pitch*.55,.184,.065,z-.247,.042,'perfglow')
                if j==7:continue
                for yy in [y-.436,y+.436]:
                    b.cyl(u(s*5.769,yy),.022,Z+z-.016,1.088,'perfbrace',10)
                for h in [.363,.738,1.064]:
                    b.rod(u(s*5.769,y-.438,Z+z+h),u(s*5.769,y+.438,Z+z+h),.021,'perfbrace',9)
                box0(s*5.77,y,.084,.906,z-.028,.084,'perfshadow')
            for k in range(n):
                x=(k-(n-1)*.5)*.556
                pts.append((u(x,y-.063,Z+z),u.t,(1.,1.,1.)))
        for j in range(13):b.cyl(u(-5.758+j*.9596,-14.314),.024,Z+8*rise,1.101,'perfbrace',10)
        for h in [.473,.773,1.108]:
            b.rod(u(-5.75,-14.314,Z+8*rise+h),u(5.75,-14.314,Z+8*rise+h),.024,'perfbrace',10)
        assert len(pts)==138
        cloud('102 · '+code+'侧 138 席',ROOM,pts,proto,None,'音乐厅')
        b.save()
def envelope():
    b=Body('102 · 厅壁与舞台地板',ROOM,{'依据':'Y2 一层及横剖、Y4 现场。声学饰面、顶棚、灯具与门厅为推绘'})
    def box0(x,y,l,w,z,h,m):b.block(ax(x,y),l,w,z,h,m,t)
    # Walls and ceiling. 18.24 by 29.46 m gross hall.
    box0(0,0,18.24,29.46,.209,.029,'perfshell')
    for j in range(94):
        x=(j-46.5)*.1895
        box0(x,0,.1885,29.15,.235,.012,['perffloor','perffloor1','perffloor2'][j%3])
        for k in range(11):box0(x,(j%8)*.372-13.893+2.349*k,.188,.0017,.245,.002,'hammertone')
    for s in [-1,1]:
        box0(0,s*14.594,18.24,.272,.192,10.865,'yijwall')
        box0(0,s*14.407,17.471,.128,.223,9.51,'perfwall')
        box0(s*8.989,0,.262,29.16,.188,10.866,'yijwall')
        box0(s*8.794,0,.179,29.15,.223,9.576,'perfwall')
        box0(s*8.692,0,.054,29.18,.223,.176,'perfdeck')
        for k in range(14):
            y=(k-6.5)*2.026
            for z in [3.708,6.512,8.834]:
                box0(s*8.681,y,.044,2.016,z,.024,'perfshell')
            if k in (0,1,12,13):continue
            box0(s*8.686,y+1.009,.032,.026,.408,8.511,'perfshell')
        for j in [-1,1]:
            y=j*12.863
            box0(s*8.642,y,.151,2.116,.248,2.354,'perfbrace')
            for k in [-1,1]:
                box0(s*8.559,y+k*.491,.076,.97,.251,2.27,'perfdeck')
                box0(s*8.51,y+k*.091,.056,.054,1.042,.538,'perfbrass')
            box0(s*8.587,y,.201,.496,2.714,.241,'perfdeck')
            box0(s*8.48,y,.019,.457,2.739,.185,'perfexit')
        # Concealed valances and a redundant series of fine battens are visible high above.
        for j in range(43):
            x=(j-21)*.386
            box0(x,s*14.307,.365,.127,4.376,4.937,'perfshell' if j%2 else 'perfwall')
        box0(0,s*14.246,16.932,.099,4.236,.116,'perfglow')
        for j in range(11):
            y=(j-5)*2.461
            box0(s*8.549,y,.303,2.385,8.827,.508,'perfbrace')
            box0(s*8.353,y,.117,2.269,8.813,.057,'perfglow')
        # Low movable benches along the side walls (Y4 / 02)
        for j in range(6):box0(s*8.161,(j-2.5)*1.917,.701,1.896,.247,.409,'perfdeck')
    box0(0,0,18.23,29.431,9.955,1.101,'perfshadow')
    # Exterior finish on the corridor side, closed inter-leaf doors and number plates.
    for x,y in [(9.133,k) for k in (-12.862,12.862)]:
        box0(x,y,.164,2.242,.191,2.674,'perfdeck')
        for s in [-1,1]:
            box0(x+.092,y+s*.532,.109,1.049,.209,2.582,'yjwood')
            box0(x+.184,y+s*.095,.085,.049,1.218,.67,'hammerbrass')
        box0(x+.092,y-1.671,.09,.712,1.634,.409,'perfbrace')
        text3('艺嘉 · 音乐厅门牌','102',ax(x+.151,y-1.666,1.832),t+pi/2,.184,'perfwhite',ROOM,.008)
    b.save()
def batten():
    b=Body('102 · 灯栅与扩声',ROOM)
    def box0(x,y,l,w,z,h,m):b.block(ax(x,y),l,w,z,h,m,t)
    from mathutils import Vector
    for x in [-7.582,-4.017,0.,4.017,7.582]:
        box0(x,0,.163,28.92,9.375,.418,'perfbrace')
    for k in range(9):
        y=(k-4)*3.075
        for w in [-.188,.188]:
            for z in [8.714,9.108]:
                b.rod(ax(-8.34,y+w,z),ax(8.34,y+w,z),.024,'perfbrace',8)
            for i in range(38):
                x=-8.303+i*.437
                b.rod(ax(x,y+w,8.714),ax(x+.437,y+w,9.108),.016,'perfdeck',6)
                b.rod(ax(x,y+w,9.108),ax(x+.437,y+w,8.714),.012,'perfdeck',6)
        for x in [-7.46,-2.916,2.916,7.46]:
            for z in [8.713,9.107]:b.rod(ax(x,y-.21,z),ax(x,y+.21,z),.021,'perfbrace',8)
            b.cyl(ax(x,y),.026,9.071,.973,'perfbrace',8)
        for i in range(9):
            x=(i-4)*1.787
            box0(x,y,.14,.38,8.64,.167,'perfdeck')
            d=Vector((-x*.024,-y*.03,-1.)).normalized()
            p=Vector((x,y,8.641))
            for lo,hi,r,c in [(0.,.287,.105,'perfdeck'),(.287,.393,.139,'perfbrace'),(.393,.406,.112,'perflamp' if i%4 else 'perfblue')]:
                b.rod(ax(*(p+d*lo)),ax(*(p+d*hi)),r,c,14)
    for s in [-1,1]:
        for j in [-1,1]:
            for k in range(5):box0(6.625*s,5.73*j,.682,.567,6.221+.37*k,.348,'perfshadow')
            for x in [6.458,6.78]:b.cyl(ax(s*x,j*5.73),.024,8.,2.,'perfbrace',8)
    b.save()
    for s in [-1,1]:
        for y in [-10.169,10.169]:
            local_light('音乐厅 · 分区观众席',X+s*2.672,Y+y,7.876,4.927,4.365,419,(.841,.871,1.))
        local_light('音乐厅 · 高侧光',X+s*7.82,Y,7.318,1.273,17.824,307,(.883,.871,1.))
    local_light('音乐厅 · 琴区',X,Y-.711,7.63,4.86,3.5,1244,(1.,.911,.787))
    local_light('音乐厅 · 舞台面光',X,Y+3.949,6.92,3.616,1.281,621,(1.,.843,.709),.51)
    local_light('音乐厅 · 琴背光',X-1.931,Y-3.728,6.92,2.015,1.123,437,(.731,.821,1.),-.49)
def recital():
    scene_materials()
    envelope()
    stands()
    batten()
    instrument()
    if bpy:
        from mathutils import Vector
        for i,(x,y,j,k,power,angle0,hue) in enumerate([
            (2.94,-2.935,.42,-.28,586,.438,(1.,.871,.693)),
            (-1.74,2.947,-.3,-.41,739,.49,(1.,.801,.58)),
            (4.59,2.878,-1.208,.527,413,.49,(.512,.698,1.)),
            (-3.96,-5.983,-.426,.182,331,.457,(.792,.751,1.))]):
            light=bpy.data.lights.new('独奏 · '+str(i),'SPOT')
            light.shadow_soft_size=.142;light.spot_size=angle0;light.spot_blend=.661
            light.energy=power;light.color=hue;light['独奏功率']=power
            light.use_custom_distance=True;light.cutoff_distance=18.17
            ob=bpy.data.objects.new(light.name,light);collection(ROOM).objects.link(ob)
            ob.location=ax(x,y,8.17)
            ob.rotation_euler=(Vector(ax(j,k,Z+.61))-ob.location).to_track_quat('-Z','Y').to_euler()
        for j,(x,y,tx,ty,c) in enumerate([(-7.076,-3.592,-.31,.48,(.219,.497,1.)),(-2.136,-6.1,.712,.549,(1.,.478,.23)),(6.521,3.511,.43,-.276,(.531,.681,1.))]):
            light=bpy.data.lights.new('独奏 · 侧台灯 '+str(j),'AREA')
            light.shape='RECTANGLE';light.size=.518;light.size_y=3.514;light.color=c
            light.energy=0.;light.spread=1.594;light['侧台功率']=[381.,316.,208.][j]
            light.use_custom_distance=True;light.cutoff_distance=16.21
            ob=bpy.data.objects.new(light.name,light);collection(ROOM).objects.link(ob)
            ob.location=ax(x,y,4.424)
            ob.rotation_euler=(Vector(ax(tx,ty,1.177))-ob.location).to_track_quat('-Z','Y').to_euler()
        for li in bpy.data.lights:
            if '音乐厅 ·' in li.name:li['演奏原始功率']=li.energy
def music_lighting(evening=False):
    if not bpy or not bpy.data.materials.get('perfglow'):return
    for li in bpy.data.lights:
        if '侧台功率' in li:li.energy=li['侧台功率'] if evening else 0.
        if '独奏功率' in li:li.energy=li['独奏功率']*(2.736 if evening else 1.)
        if '演奏原始功率' in li:
            factor=.128 if '观众席' in li.name or '高侧光' in li.name else .204
            li.energy=li['演奏原始功率']*(factor if evening else 1.)
    for name,p in [('perflamp',5.67),('perfblue',4.841),('perfglow',1.591)]:
        bpy.data.materials[name].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=p*(.054 if evening and name!='perfblue' else 1.)
def views(cam):
    u=piano_axis()
    cam('288 艺嘉 102 · 双面音乐厅',ax(7.913,3.215,4.372),ax(-1.142,-.33,2.831),0,11.617)
    cam('289 艺嘉 102 · 舞台与阶梯',ax(3.728,-10.751,3.545),ax(-1.03,1.176,1.953),0,27.235)
    cam('290 艺嘉 102 · 琴键',u(-.948,-1.912,1.64),u(.053,-.169,1.112),0,38.983)
    cam('291 艺嘉 102 · 独奏',u(3.923,-2.385,1.827),u(-.019,.433,1.152),0,40.132)
    cam('292 艺嘉 102 · 台口',ax(-2.638,5.416,1.329),ax(.082,-.241,1.736),0,34.611)
    cam('293 艺嘉 102 · 灯下',u(1.785,-2.061,1.742),u(.13,-.003,1.162),0,47.281)
    cam('294 艺嘉 102 · 琴弦',u(1.542,-.118,2.624),u(-.14,.797,1.109),0,49.63)
