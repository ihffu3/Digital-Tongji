"""Panlong Square on the central median. Sources G1/27, JS1/1, JT1, S1/S11.
Local north points along the avenue, towards the classroom bridge.
The two opposed elevations show different outlines and different plaques.
"""
from terrain import *
from scatter import oval,cloud
from arbor import leaf,pipe
from limestone import sculpt

palette("""
plkarst=989693 plcoping=847c71 plpink=a28b7a plgranite=81776e plcut=827867 plblack=40372f
plstone1=cabdb0 plstone2=c3b7ac plstone3=cbbcac plgravel=958c7a plmarker=ddd2be plcrevice=625d52
plbed=604730 plumshadow=68524d plazalea=ac204c plazalea2=e24677 plazalea3=c92955
plbud=88273d plshrub=31581f pllemon=718528 plscar=6a2623 plfibre=774f3d
plbrown=574935 plhatch=806f5c pldrain=413d37 plring=9b9080 plbrick=988477
plgranite1=918c80 plgranite2=86857b plgranite3=8e8f83 plgranite4=9a978a
""")
median=Axis((-3.08,7.30),radians(-33.6))
pl=Axis(median(9.50,16.30),median.t)
GROUP=STREET+'/蟠龙广场与樱花大道'

def course(b,x,y,l,w,z,h,m):
    b.block(pl(x,y),l,w,z,h,m,pl.t)

def taper(b,x,y,width,depth,z,X,Y,W,D,Z,material,lip=.035):
    pts=[]
    for u,v,w,h,t in [(x,y,width/2,depth/2,z),(X,Y,W/2,D/2,Z)]:
        for i,j in [(-w+lip,-h),(w-lip,-h),(w,-h+lip),(w,h-lip),(w-lip,h),(-w+lip,h),(-w,h-lip),(-w,-h+lip)]:
            pts.append(pl(u+i,v+j,t))
    b.batch(pts,[(i,(i+1)%8,(i+1)%8+8,i+8)for i in range(8)]+[tuple(range(7,-1,-1)),tuple(range(8,16))],material)

def mount():
    stone=Body('蟠龙峰 · 孔洞与岩层',GROUP,{'参考':'G1/27 正面，JS1/1 背面','几何':'前后两面分层造型，内部孔隙、表面与尺寸推绘。'})
    sculpt(stone,pl,.027 if HI else .064)
    stone.save()
    b=Body('蟠龙峰 · 斜撑与七块饰板',GROUP,{'参考':'G1/27、JS1/1、JT1','定位':'济海桥北堍，中央大道两车道之间，按彩色航拍及两期卫星图估计。底座文字为简化代指。'})
    course(b,0,0,5.283,3.216,.109,1.72,'plcrevice')
    course(b,0,0,5.391,3.324,.122,.189,'plgranite')
    course(b,0,0,5.356,3.278,1.521,.191,'plcoping')
    course(b,0,0,5.403,3.326,1.703,.153,'plpink')
    course(b,0,0,5.011,3.173,1.815,.054,'plgravel')
    for s in [-1,1]:
        for j in range(7):
            x=(j-3)*.603
            course(b,x,s*1.635,.598,.079,.311,1.197,'plstone'+str((j*5+1)%3+1))
            course(b,x,s*1.653,.593,.069,.286,.029,'plcut')
            course(b,x,s*1.664,.603,.058,1.517,.179,'plpink')
            course(b,x,s*1.688,.602,.027,1.696,.139,'plcoping')
        for j in range(4):
            course(b,s*2.673,(j-1.5)*.621,.086,.614,.318,1.194,'plstone'+str((j+1)%3+1))
        for v in [-1,1]:
            taper(b,s*2.548,v*1.597,.934,.927,.121,s*2.344,v*1.505,.526,.652,1.973,'plgranite')
            taper(b,s*2.805,v*1.805,.118,.511,.131,s*2.511,v*1.617,.086,.431,1.964,'plcut',.022)
            taper(b,s*2.344,v*1.505,.531,.659,1.969,s*2.343,v*1.504,.485,.609,1.997,'plcoping')
        course(b,0,s*1.66,4.226,.014,1.494,.014,'plcrevice')
    # Inscription is too small to read fully in either source. Keep only
    # the identification and represent the other engraved lines as grooves.
    taper(b,0,-1.716,.363,.092,1.531,0,-1.744,.468,.118,1.782,'plmarker',.012)
    text3('小铭牌 · 蟠龙峰','蟠 龙 峰',pl(0,-1.81,1.66),pl.t,.077,'plblack',GROUP,.003)
    rng=random.Random(416)
    for r in range(5):
        for j in range(29):
            if (r==4 and j>12)or rng.random()<.039:continue
            x=-.956+.069*j
            for t in range(2):
                course(b,x+rng.uniform(-.011,.011),1.677,.043*rng.uniform(.35,1.12),.004,1.144-r*.103-.021*t,.0082,'plhatch')
    for _ in range(686 if HI else 44):
        x=rng.uniform(-2.16,2.16);y=rng.uniform(-1.51,1.51)
        if x*x+y*y<.779:continue
        l=rng.uniform(.038,.123)
        oval(b,pl(x,y,1.876),(l,l*.79,l*.472),rng.choice(['plmarker','plpink','plgravel','plcut']),6,4,rng.uniform(0,pi),.171,rng)
    b.save()
    azalea()

def azalea():
    rng=random.Random(937)
    b=Body('蟠龙峰 · 台顶杜鹃',GROUP,{'参考':'JS1/1 · 台顶一簇粉色花灌木，花种为估计。'})
    for xc,yc,r,z in [(-1.33,.71,.451,2.087),(-1.627,.445,.481,2.023),(-1.055,.377,.494,1.985),(-1.601,1.016,.291,1.957)]:
        b.rod(pl(xc,yc,1.828),pl(xc,yc,z+.115),.043,'plbrown',8)
        oval(b,pl(xc,yc,z),(r,r*.935,r*.72),['plshrub','plbud','plazalea'],14,7,0,.095,rng)
        if not HI:continue
        for j in range(359):
            theta=rng.random()*2*pi;u=rng.uniform(-.095,1.);c=sqrt(1-u*u);k=r*rng.uniform(.864,1.059)
            x=xc+cos(theta)*k*c;y=yc+sin(theta)*k*c;zz=z+u*k*.728
            t=theta+pl.t
            leaf(b,pl(x,y,zz),t,rng.uniform(.052,.131),.029,.369,rng.uniform(-.969,.941),'plshrub')
            if rng.random()<.713:
                col=rng.choice(['plazalea','plazalea2','plazalea3'])
                for m in range(5):
                    a=t+m*1.257
                    leaf(b,pl(x,y,zz+.016),a,.058,.026,rng.uniform(-.38,1.43),.12,col)
    b.save()

def paving():
    from gardens import hedge
    rng=random.Random(5487)
    b=Body('蟠龙广场 · 临水花坛和弧形铺装',GROUP,{'参考':'JT1 南向航拍、S1 影像、JS1/1 和 G1/27'})
    # Circular head at the end of the axial lawn. Bridge approach opens
    # south into a second paved court with one circular planted island.
    shore=(pl.r(0,-20.155,21.053,19.924)|pl.r(0,-7.429,19.49,14.869)|circ(pl.c,9.236,116))
    for side in [-1,1]:
        shore|=pl.r(13.053*side,-10.016,9.213,3.048)
        shore|=pl.r(13.188*side,-21.571,8.516,3.144)
    shore=(shore-drive).intersection(dry.buffer(-.512))
    pads=[]
    for j in [-1,1]:
        pads.append(pl.r(6.667*j,-11.556,4.872,3.142).buffer(.362).buffer(-.146))
        pads.append(pl.r(5.604*j,-25.022,4.807,3.014).buffer(.852).buffer(-.331))
    ring0=circ(pl(.074,-18.824),3.316,88)
    pads.append(ring0)
    street=shore-union(pads)
    b.solid(street,.015,.105,'plgranite','paving2')
    # Mixed granite setts and courses with a narrow mortar joint.
    patch=pl.r(0,.6,13.434,11.944)-pl.r(0,0,6.021,4.116)
    if HI:
        for j in range(24):
            for i in range(17):
                y=.597+(j-11.5)*.495
                x=.019+(i-8)*.791+.397*(j%2)
                if abs(x)<2.161 and abs(y)<1.493:continue
                course(b,x,y,.783,.488,.117,.008,'plgranite'+str(rng.choice((1,1,2,3,3,3,4))))
    for i,q in enumerate(pads):
        curb=q-q.buffer(-.145)
        b.solid(curb,.061,.268,'plcoping','plring')
        b.solid(q.buffer(-.142),.013,.251,'plbed')
        if i<4:
            for loop0 in loop(q.buffer(-.676)):hedge(loop0,.931,.485 if i%2==0 else .944,'purple',.268)
            for loop0 in loop(q.buffer(-1.221)):hedge(loop0,.886,.775,'box',.259)
    b.solid(ring0.buffer(.785)-ring0,.111,.039,'plcut','plbrick')
    for q in (3.123,2.66,2.031,1.355,.587):
        for p in loop(circ(pl(.074,-18.824),q,38)):hedge(p,.791,.449+(3.18-q)*.327,'purple'if q>2.936 else 'holly',.262)
    for sign in (-1,1):
        # Low mirrored bands at the long lawn and its transition into paving.
        edge=[pl(sign*x,y)for x,y in [(9.6,4.288),(9.114,7.66),(7.854,9.193),(7.813,11.27)]]
        b.line(edge,.217,.081,.139,'plcoping')
        for y in (-3.16,3.363):
            x=sign*4.219
            course(b,x,y,.816,.286,.114,.018,'pldrain')
            for j in range(24):course(b,x+(j-11.5)*.033,y,.011,.283,.132,.003,'plcoping')
    b.save()
def build():
    paving()
    mount()
def camera27(cam):
    return cam('27 蟠龙广场 · 中央大道',pl(-1.588,-13.858,1.826),pl(-.124,0,4.226),0,32.847)
def views(cam):
    cam('383 蟠龙峰 · 面向济海',pl(3.941,24.42,1.281),pl(-.821,0,3.628),0,56.5)
    cam('384 蟠龙峰 · 石纹与孔洞',pl(3.796,4.795,4.143),pl(.261,.014,4.761),0,51.812)
    cam('385 蟠龙广场 · 双桥北堍',pl(-14.365,-48.355,44.864),pl(.06,-5.253,.137),0,39.272)
