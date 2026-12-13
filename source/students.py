"""Original generic adult staff and students. Walking and running use heel-toe
contact and two-link legs, not billboard cards. Facing +x, left side +y."""
from terrain import *
from scatter import oval,cloud
from portrait import head as face
from apparel import trainer as shoe, leg_form, Shirt, sleeve, open_hand, phone_hand, handset, book, book_hand
PEOPLE='15  校园生活 · 示意人物'
palette("""
humivory=efead9 humsole=d8d4c7 humink=212233 humblue=264a78 humdenim=4d6483 humfade=839ab0 humdust=c5af95
humtea=93846a humwool=b69568 humcream=e5dcca humsky=9ab9d6 humlogo=eae7e4 humcool=409384 humcargo=556658
hummocha=623c2c humplum=762c42 humred=b53c2e humginger=d28b40 humforest=244034 humviolet=807694
humrose=c57778 humorange=de6426 humcitrus=f1bc28 humstone=9f9b90 humslate=373841 humblack=1c1c20
humhair=251f20 humhair2=372724 humhair3=191819 humhair4=49342b humhair5=5b4842
humskin=d59977 humskin2=c38964 humskin3=aa6649 humskin4=e8ad8a humskin5=8a5642 humlips=964e45 humeye=392522
humbag1=383c46 humbag2=999275 humbag3=766b68 humbag4=9b503d humbag5=223854 humzip=8e8a83
humpaper=eee6cf humcover=2a5662 humcaps=ccdedc
""")
# shirt, leg, shoe, accessory, hair cut, complexion, morphology, top type
wardrobe=[
 ('ivory','denim','white','bag1',0,1,0,'tee'),
 ('blue','ink','white','bag2',2,4,1,'sweat'),
 ('plum','fade','black','bag1',1,1,1,'knit'),
 ('cool','tea','white','bag3',0,2,0,'tee'),
 ('sky','slate','black','bag4',3,1,1,'button'),
 ('forest','dust','ink','bag3',4,3,0,'sweat'),
 ('ink','denim','white','bag1',0,1,0,'button'),
 ('cream','blue','white','bag5',2,4,1,'sweat'),
 ('violet','ink','ivory','bag2',5,2,1,'tee'),
 ('wool','black','ink','bag3',1,2,0,'knit'),
 ('ginger','ink','ivory','bag1',0,3,0,'sweat'),
 ('ivory','cargo','ink','bag5',3,4,1,'button'),
 ('red','black','ivory','bag2',4,1,0,'run'),
 ('sky','ink','blue','bag5',2,1,1,'run'),
 ('ivory','blue','orange','bag3',1,2,0,'run'),
 ('ink','slate','citrus','bag4',5,4,1,'run'),
 ('citrus','black','blue','bag1',0,5,0,'run'),
 ('blue','slate','ivory','bag2',4,2,0,'sport')]
def colours(index):
    top,leg,sh,bag,cut,tone,f,kind=wardrobe[index]
    return ['hum'+v if v!='white' else 'humlogo' for v in (top,leg,sh,bag)]+[cut,'humskin'+(str(tone) if tone!=1 else ''),f,kind]
def loft(b,sections,m,n=14,cr=1.,fac=0.):
    # section tuple = x y z radius-x radius-y [pitch, yaw]
    xyz=[];faces=[];mats=[]
    def sp(k):return math.copysign(abs(k)**cr,k)
    for i,sec in enumerate(sections):
        x,y,z,rx,ry=sec[:5]
        pitch=sec[5] if len(sec)>5 else 0.
        yaw=sec[6] if len(sec)>6 else 0.
        cp,spit=cos(pitch),sin(pitch)
        for j in range(n):
            t=j*2*pi/n
            dx=sp(cos(t))*rx;dy=sp(sin(t))*ry
            if fac:dx*=1+fac*sin(8*t+.8*i)
            dz=dx*spit;dx*=cp
            xyz.append((x+dx*cos(yaw)-dy*sin(yaw),y+dx*sin(yaw)+dy*cos(yaw),z+dz))
            if i>0:
                a=(i-1)*n+j;c=(i-1)*n+(j+1)%n
                faces.append((a,c,c+n,a+n))
                mats.append(m[min(i-1,len(m)-1)] if isinstance(m,list) else m)
    b.smooth.extend(range(len(b.f),len(b.f)+len(faces)))
    faces.extend([tuple(range(n-1,-1,-1)),tuple(range(len(xyz)-n,len(xyz)))])
    mats.extend([mats[0],mats[-1]])
    b.batch(xyz,faces,mats[0])
    b.m[-len(faces):]=mats
def point(p,q,s):return tuple(v+(w-v)*s for v,w in zip(p,q))
def bone(b,p,q,g,m,n=12,cr=.94,fac=0.):
    # g runs from upper to lower along the limb
    dx=q[0]-p[0];dz=q[2]-p[2]
    pitch=atan2(dx,-dz)
    sections=[]
    for ring in g[::-1]:
        s,r=ring[:2];width=ring[2] if len(ring)>2 else r
        x,y,z=point(p,q,s)
        sections.append((x,y,z,r,width,pitch))
    loft(b,sections,m[::-1] if isinstance(m,list) else m,n,cr,fac)
def gait(p,run):
    # Return fore-aft ankle offset, ground clearance and shoe pitch.
    u=p%1
    if run:
        if u<.322:
            r=u/.322
            return (.295-.753*r,.016*max(0.,1-7*r)+.098*r**5,.102*max(0.,1-7*r)-.613*r**5)
        r=(u-.322)/.678
        return (-.458+.753*(1.-cos(r*pi))*.5-.119*sin(2*pi*r),.098-.082*r+.247*sin(pi*r)**1.17+.074*sin(2*pi*r),-.613+.715*r-.741*sin(pi*r))
    if u<.583:
        r=u/.583
        return (.384-.794*r,.017*max(0.,1-6*r)+.083*r**8,.22*max(0.,1-6*r)-.544*r**8)
    r=(u-.583)/.417
    return (-.410+.794*(1.-cos(r*pi))*.5-.048*sin(2*pi*r),.083-.066*r+.081*sin(pi*r)**1.38+.03*sin(2*pi*r),-.544+.764*r-.392*sin(2*pi*r))
def knee(hip,ank):
    x,y,z=hip;xx,yy,zz=ank
    h=xx-x;v=z-zz;d=max(.03,hypot(h,v));s=.459;t=.444
    mid=(d*d+s*s-t*t)/(2*d)
    side=sqrt(max(.00034,s*s-mid*mid))
    return (x+(h*mid+v*side)/d,(y+yy)*.5,z+(-v*mid+h*side)/d)
def legs(b,hip,leg,sh,top,f,mode,u):
    run=mode=='run';sit=mode in ('seated','desk','cycle')
    for i,s in enumerate([-1,1]):
        x0,y0,z0=hip
        v=(u+i*.5)%1
        pos=(x0+(.021*cos(2*pi*v) if mode in ('walk','run') else 0.),y0+s*(.088 if not f else .094),z0)
        if sit:
            kn=(.395+s*.02,s*(.111 if f else .151),(.532 if mode=='desk' else .496)+s*.018)
            ank=(.443+s*.078,s*(.091 if f else .125),.087)
            phi=0.
        else:
            if mode in ('run','walk'):
                x,zz,phi=gait(v,run)
                ank=(x,s*(.052 if run else .073),.087+zz)
            else:
                phi=0.
                ank=(s*.078,s*(.089 if f else .137),.087)
            kn=knee(pos,ank)
        shoe(b,*ank,phi,sh,top if run else ('humsole' if sh!='humlogo' else leg),s,run)
        leg_form(b,pos,kn,ank,leg,colours(b.index)[5],top,s,run,f)
        if run:
            bone(b,kn,ank,[(.676,.044),(.71,.044),(.737,.041),(.955,.034),(1.074,.037)],['humlogo',top,'humivory','humivory'],16)
        else:
            bone(b,kn,ank,[(.886,.036),(1.075,.034)],'humink' if sh=='humblack' else 'humivory',14)

def transform(b,k,loc,lean,turn):
    cx,cy,cz=loc
    for i in range(k,len(b.v)):
        x,y,z=b.v[i]
        x,z=x*cos(lean)+z*sin(lean),-x*sin(lean)+z*cos(lean)
        b.v[i]=(cx+x*cos(turn)-y*sin(turn),cy+x*sin(turn)+y*cos(turn),cz+z)
def arms(b,top,skin,f,kind,mode,u):
    run=mode=='run';sit=mode in ('seated','desk')
    for i,s in enumerate([-1,1]):
        phase=2*pi*(u+i*.5)
        sh=(-.009,s*(.151 if f else .177),.446)
        if mode in ('walk','run'):
            w=cos(phase+(.766 if run else .148))
            alpha=(-.261 if run else -.066)-(.741 if run else .368)*w
            beta=alpha+(1.317-.089*w if run else .314-.119*w)
            elbow=(sh[0]+.305*sin(alpha),sh[1]+s*.039,.446-.305*cos(alpha))
            wrist=(elbow[0]+.251*sin(beta),elbow[1]-(.061-.034*w if run else -.006)*s,elbow[2]-.251*cos(beta))
        elif sit:
            elbow=(.016,.189*s,.18 if mode=='desk' else .141)
            wrist=(.202,.141*s,.254 if mode=='desk' else .229)
        elif mode=='phone' or (mode=='chat' and s==1):
            elbow=(.004,.201*s,.155)
            wrist=(.196,.089*s,.298-.011*s)if mode=='phone' else (.194,.117*s,.25)
        else:
            elbow=(-.044,.205*s,.143)
            wrist=(.003,.216*s,-.116)
        sleeve(b,sh,elbow,wrist,kind,top,skin,s,f)
        if mode=='phone':phone_hand(b,wrist,s,skin)
        elif sit:book_hand(b,wrist,s,skin,mode=='desk')
        else:open_hand(b,elbow,wrist,skin,s,run)
    if mode=='phone':handset(b,skin)
    if sit:book(b,mode=='desk')

def torso(b,raw,mode,u):
    top,leg,sh,bag,cut,skin,f,kind=raw
    run=mode=='run';sit=mode in ('seated','desk')
    Shirt(b,raw,mode,loft)
    if mode!='crew':arms(b,top,skin,f,kind,mode,u)
    k=len(b.v)
    face(b,cut,skin,f,mode,u)
    nod=.53 if mode in ('phone','seated','desk') else .185 if mode=='chat' else -.044 if run else .021
    if mode=='crew':nod=-.76*b.lean+.061
    turn=.061*cos(2*pi*u) if mode in ('walk','run') else [.136,-.073,-.116,.074][b.index%4]
    transform(b,k,(.031,0,.548),nod,turn)
def model(index,mode,u=0.):
    label={'walk':'步行','run':'慢跑','stand':'等候','chat':'交谈','phone':'看信息','seated':'读书','desk':'自习'}[mode]
    b=Body(label+' · '+str(index+1).zfill(2),PEOPLE)
    b.index=index
    p=2*pi*u
    raw=colours(index)
    top,leg,sh,bag,cut,skin,f,kind=raw
    if mode=='run':hip=(.0,.013*sin(p),.909-.048*cos(2*p-1.968));lean=.194+.022*sin(2*p);turn=.168*cos(p)
    elif mode=='walk':hip=(.0,-.016*sin(p),.945-.033*cos(2*p));lean=.049+.014*sin(2*p);turn=.101*cos(p)
    elif mode in ('seated','desk'):hip=(.002,0,.593 if mode=='desk' else .532);lean=.216;turn=0.
    else:hip=(0.,.015 if f else -.018,.974);lean=.041 if mode=='phone' else .024;turn=.081 if mode=='chat' else -.042
    oval(b,(hip[0]-.011,hip[1],hip[2]-.006),(.127,.173,.097),leg,16,9)
    x,y,z=hip
    loft(b,[(x,y,z-.084,.108,.165),(x,y,z-.058,.12,.178),(x,y,z+.004,.127,.176),(x,y,z+.035,.116,.168)],leg,16,.874)
    legs(b,hip,leg,sh,top,f,mode,u)
    k=len(b.v)
    torso(b,raw,mode,u)
    transform(b,k,hip,lean,turn)
    if not f:
        b.v=[(x*1.031,y*1.045,z) for x,y,z in b.v]
    return b
def prototype(index,mode):
    frame0=(index*17%19)/19
    b=model(index,mode,frame0)
    mesh=b.save((0,0,0),True)
    if not bpy:return
    if mode in ('walk','run'):
        # Shared geometry deforms identically for matching coat and gait.
        temp=bpy.data.objects.new('步态缓存',mesh)
        temp.shape_key_add(name='着地')
        n=14 if mode=='walk' else 10
        for j in range(1,n):
            key=temp.shape_key_add(name=('步幅 ' if mode=='walk' else '腾空 ')+str(j))
            vertices=model(index,mode,(frame0+j/n)%1).v
            assert len(vertices)==len(mesh.vertices),(len(vertices),len(mesh.vertices))
            key.data.foreach_set('co',np.asarray(vertices,np.float32).ravel())
            for i,value in [(0,0.),(j-1,0.),(j,1.),(j+1,0.),(n,0.)]:
                key.value=value;key.keyframe_insert('value',frame=1+2*i)
        for curve in mesh.shape_keys.animation_data.action.fcurves:
            for k in curve.keyframe_points:k.interpolation='LINEAR'
            curve.modifiers.new('CYCLES')
        bpy.data.objects.remove(temp,do_unlink=True)
    return mesh

class Population:
    def __init__(self):
        self.assets={}
        self.rng=random.Random(908674)
        self.static=collections.defaultdict(list)
        self.counts=collections.Counter()
        self.routes=[]
    def cache(self,index,mode):
        if (index,mode) not in self.assets:self.assets[index,mode]=prototype(index,mode)
        return self.assets[index,mode]
    def place(self,pos,t,mode='stand',index=None,s=1.,group='等候与交谈'):
        if index==None:index=self.rng.choice(dict(phone=[1,4,9,10],stand=[0,1,2,5,6,8,9,10],chat=[2,3,4,6,7,11],
            seated=[0,3,4,5,7,9,11],desk=[0,2,3,5,6,7,8,9,10,11])[mode])
        self.counts[mode]+=1
        if mode in ('seated','desk'):sc=(s,s,1.)
        else:sc=(s,s,s)
        self.static[group,index,mode].append((pos,t,sc))
    def show(self):
        for (group,idx,mode),positions in self.static.items():
            mesh=self.cache(idx,mode)
            cloud('嘉园生活 · '+group+' '+mode+str(idx),PEOPLE+'/'+group,positions,mesh,None,'生活场景')
        print('[Population]',dict(self.counts),'people,',len(self.routes),'paths',flush=True)
    def readers(self,points):
        r=random.Random(31788)
        occupied=[]
        for label,assets in points.items():
            tables=assets.get('长桌',[])
            if not tables:continue
            for pos,t,sc in assets.get('席位',[]):
                if r.random()>.201:continue
                p0=Point(pos[:2])
                desk,rotation,_=min(tables,key=lambda v:dist(pos,v[0]))
                u=Axis((0.,0.),-rotation)(pos[0]-desk[0],pos[1]-desk[1])
                if not (1.109<abs(u[1])<1.191 and .497<abs(u[0])<.721):continue
                if any(dist(pos,q)<1.005 for q in occupied):continue
                occupied.append(pos)
                self.place(pos,t+pi*.5,'desk',r.choice([0,2,3,5,6,7,8,9,10,11]),r.uniform(.926,1.002),'图书馆自习')
    def travel(self,curve,z,phase,index,scale=1.,run=False,tag='步道',height=None):
        mode='run' if run else 'walk'
        asset=self.cache(index,mode)
        lab='慢跑' if run else '散步'
        self.counts[mode]+=1
        # Synchronise world displacement with the contact portion of the gait.
        stride=.753/.322 if run else .794/.583
        dur=20 if run else 28
        d=curve.length;cycles=max(1,round(d/(stride*scale)))
        s=d/(cycles*stride)
        frames=cycles*dur
        off=(phase%1)*d
        def at(pos):return curve.interpolate(pos%d).coords[0]
        def sample(pos):
            p=at(pos)
            zz=z(pos%d,p) if callable(z) else float(z)
            return (*p,zz),angle(at(pos-.233),at(pos+.233))
        pos,t=sample(off)
        ob=instance(asset,PEOPLE+('/田径场' if run else '/步行'),tag+' · '+lab+' '+str(self.counts[mode]),pos,t,(s,height or s,height or s))
        if not ob:return
        ob['单圈帧数']=frames
        ob['状态']='通用成年人物 · 循环动态；行进线路为情景布置'
        # Dense samples only in bends, with a straight-through key at the cut.
        records=[(0.,pos,t)]
        step=.813 if run else .362
        n=ceil(d/step)
        for j in range(1,n+1):
            p,a=sample(off+j*d/n)
            a=records[-1][2]+(a-records[-1][2]+pi)%(2*pi)-pi
            records.append((j/n,p,a))
        for q,(u,p,yaw) in enumerate(records):
            if 0<q<len(records)-1:
                _,left,lt=records[q-1];_,right,rt=records[q+1]
                if abs(lt-yaw)+abs(rt-yaw)<.001 and dist(p,point(left,right,.5))<.001 and q%30!=0:continue
            ob.location=p;ob.rotation_euler[2]=yaw
            ob.keyframe_insert(data_path='location',frame=1+u*frames)
            ob.keyframe_insert(data_path='rotation_euler',index=2,frame=1+u*frames)
        # In 4.5 linked meshes can share the shape-key action as a second
        # slot. Address the object channel bag explicitly.
        anim=ob.animation_data
        curves=anim.action.layers[0].strips[0].channelbag(anim.action_slot).fcurves
        assert len(curves)==4
        for fc in curves:
            for key in fc.keyframe_points:key.interpolation='LINEAR'
            md=fc.modifiers.new('CYCLES')
            if fc.data_path=='rotation_euler':md.mode_after='REPEAT_OFFSET';md.mode_before='REPEAT_OFFSET'
        ob.location=pos;ob.rotation_euler[2]=t
    def route(self,path,z,r=.554,n=1,tag='散步',stagger=0.):
        if isinstance(path,list):path=LineString(path)
        if path.length<13:return
        shape=path.buffer(r,quad_segs=13)
        if shape.geom_type!='Polygon' or not shape.exterior.is_simple:return
        curve=LineString(shape.exterior.coords)
        self.routes.append(curve)
        rng=self.rng
        phase=rng.uniform(.04,.92)
        choices=rng.sample(range(12),min(12,n))
        for j in range(n):
            idx=choices[j%len(choices)]
            female=colours(idx)[6]
            sc=rng.uniform(.905,.967) if female else rng.uniform(.968,1.045)
            self.travel(curve,z,phase+j/n+stagger*rng.random(),idx,.971,False,tag,sc)
    def sports(self):
        # Use a separate radius per lane; all complete laps counterclockwise.
        for j,(c,t) in enumerate(FIELDS):
            for lane in [0,1,2,3,5]:
                r=36.5+(lane+.5)*1.22
                ring0=stadium(c,t,r)
                p=list(orient(ring0,sign=1).exterior.coords)
                curve=LineString(p)
                self.routes.append(curve)
                for k in range(3 if lane<3 else 2):
                    i=(5+j*3+lane*2+k)%5+12
                    sc=(.938 if colours(i)[6] else 1.011)+(lane-2)*.006
                    # Same pace within a lane, no overtaking across neighbouring turns.
                    speed=(.966+j*.021+lane*.006)
                    phase=.312+j*.144+.0186*lane+.035*(lane==2)
                    self.travel(curve,.124,phase+[0.,.284,.818][k],i,speed,True,'北场' if j==0 else '南场',sc)
    def outside(self,desk):
        rng=self.rng
        self.sports()
        for i in ('A03',838873489,135427150):
            _,g,w,n=bridges[i]
            c=g.coords[0];e=g.coords[-1];a=Axis(c,angle(c,e));L=dist(c,e)
            if i=='A03':
                for t,j in [(-3.853,5),(.028,3),(3.393,4)]:
                    self.route(a.pts((2.103,t),(L-2.38,t)),.166 if abs(t)>1. else .177,.607,j,'栋梁桥',.014)
            elif i==838873489:
                for t,j in [(-4.663,6),(4.663,5)]:
                    def deck(s,p):return .256 if dist(p,a(L*.69,0.))<6.84 else .166
                    self.route(a.pts((1.871,t),(L-2.,t)),deck,.641,j,'桃李桥',.018)
                for u,v in [(13.6,-.675),(42.9,.566),(96.7,-.332)]:
                    ang=rng.random()*pi
                    self.place(a(u,v,.177),ang,'chat')
                    self.place((*shift(a(u,v),1.149,ang),.177),ang+pi,'stand')
            else:self.route(a.pts((2.16,0.),(L-2.,0.)),.166,.517,3,'济海支汊')
        # Pedestrians on the arched deck follow its parabolic profile.
        _,g,w,_=bridges[164316004]
        start=g.coords[0];end=g.coords[-1]
        a=Axis(start,angle(start,end));L=dist(start,end)
        def arch(s,p):
            u=LineString([start,end]).project(Point(p))/L
            return .153+3.61*u*(1.-u)
        self.route(a.pts((1.276,-.051),(L-1.116,-.051)),arch,.782,3,'蝴蝶桥')
        self.route(riverside,.206,.654,6,'小吴塘')
        star=(350.77,300.44)
        for u,v in [(3.809,-5.746),(5.877,4.151),(-4.82,-2.941),(-5.786,4.367)]:
            ang=rng.uniform(0,2*pi)
            c=(star[0]+u,star[1]+v)
            self.place((*c,.153),ang,'chat',s=rng.uniform(.928,1.046))
            self.place((*shift(c,1.148,ang),.153),ang+pi+.048,'stand',s=rng.uniform(.91,1.046))
        self.place((349.578,298.421,.154),-1.868,'phone')
        # Use paths in the dry part of campus. Keep the swept arc away from
        # roads, buildings, vehicles, bollards and high-profile set pieces.
        blocks=[pave.intersection(footprints.buffer(1.4)),drive.buffer(1.37),footprints.buffer(1.618),water.buffer(1.26),
            bridgeway,tests,sportgrounds,park,trackyard,wx_pit,all_voids,circ(circle,38.4),circ(entrance,33.61),
            circ(libsq,22.391),circ(star,19.),LineString(riverside).buffer(2.32)]
        for label,items in desk.group.items():
            if any(x in label for x in ('路灯','迎宾灯','井盖','庭灯','果皮箱')):continue
            r=1.08 if label=='座椅' else 1.112 if label.endswith('bike') else 2.73 if '车' in label else .96
            for p,t,s in items:blocks.append(circ(p[:2],r,8))
        barrier=union(blocks)
        paths=[]
        for i,g,w,n in sorted(walks,key=lambda record:-record[1].length):
            if i in bridges or g.length<22.5:continue
            for piece in lines(g.difference(barrier)):
                if piece.length<24.7 or not piece.is_simple:continue
                if not site.covers(piece):continue
                if any(x.distance(piece)<2.406 for x in paths):continue
                path=piece.simplify(.274)
                if path.length<20.:continue
                paths.append(path)
                count=(2 if path.length<54.91 else 3 if path.length<83. else 4)
                self.route(path,.101,.497,count,'林荫步道',.044)
        # Long benches are placed facing local -Y. Their readers face that way.
        for p,t,sc in desk.group['座椅']:
            if rng.random()>.206:continue
            a=Axis(p[:2],t)
            if drive.distance(Point(p[:2]))<1.1 or water.distance(Point(p[:2]))<1.:continue
            if any(g.distance(Point(p[:2]))<1.171 for g in paths):continue
            if dist(p[:2],circle)<33.:continue
            self.place(a(rng.uniform(-.299,.321),-.007,p[2]),t-pi*.5,'seated',s=rng.uniform(.967,1.026),group='步道小憩')
        self.show()
pop=Population()
def people_views(cam):
    # Compose sustained views on the running straight and across the bridges.
    a=Axis(*FIELDS[0])
    cam('227 北区田径场 · 清晨',a(-36.,-45.517,2.24),a(17.252,-37.522,1.579),0,76.756)
    a=Axis(*FIELDS[1])
    cam('228 南区田径场 · 跑道',a(39.,-46.02,3.116),a(-21.,-37.13,1.081),0,63.853)
    for i,tag,x,y,z,u,v,h,lens in [('A03','229 栋梁桥 · 课间',4.191,-4.199,1.747,56.201,.684,2.811,48.897),
             (838873489,'230 桃李桥 · 同行',5.614,2.334,2.145,55.708,-1.832,4.068,48.499),
             (164316004,'231 蝴蝶桥 · 归途',.414,-.472,1.883,13.442,.263,2.435,30.466)]:
        _,g,_,_=bridges[i]
        a=Axis(g.coords[0],angle(g.coords[0],g.coords[-1]))
        cam(tag,a(x,y,z),a(u,v,h),0,lens)
    cam('232 满天星 · 广场',(340.331,295.277,3.712),(351.619,300.147,1.228),0,32.135)
