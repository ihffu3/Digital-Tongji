"""Gymnasium envelope and south forecourt. L3 photos 11 and 12, G1 photo 48, S1."""
from facade import *
from scatter import *
from terrain import *
palette("""
sportsblue=286897 sportsgray=a4abb2 sportframes=e5e7e7 sportpaver=89888a
seatblue=3b699f seataqua=4a80a0 seatcyan=77a8c8 seativory=ede9dc chairmetal=405166
stepred=ce2743 stepblue=2284c9 stepgreen=a5bd2b stepyellow=f7cc28 steppink=eb819c
stairnos=ebdec9
""")
ZONE=SPORT+'/体育中心'
def auditorium(b):
    from gymnasium import exterior
    exterior(b)
def chair(mat,high):
    b=Body('运动场座椅 · '+mat+(' 高清' if high else ' 预览'),ZONE)
    b.block((0,0),.411,.441,.222,.078,mat)
    b.block((-.2,0),.066,.439,.291,.274,mat)
    if high:
        b.block((-.218,0),.071,.401,.542,.091,mat)
        b.block((-.056,0),.212,.151,0,.223,'chairmetal')
        for s in [-1,1]:
            b.rod((-.173,.204*s,.252),(.124,.204*s,.277),.032,mat)
            b.rod((-.185,.206*s,.267),(-.21,.191*s,.577),.033,mat)
        for x in [-.158,-.12,-.08]:b.block((x,0),.013,.177,.301,.006,'chairmetal')
    return b.save((0,0,0),True)
def stand():
    from gymnasium import terraces
    terraces()
GLYPHS={
 'I':['11111','00100','00100','00100','00100','00100','11111'],
 'H':['0110110','1111111','1111111','1111111','0111110','0011100','0001000'],
 'T':['111111','001100','001100','001100','001100','001100','001100'],
 'O':['011110','110011','110011','110011','110011','110011','011110'],
 'N':['110011','111011','111011','110111','110111','110011','110011'],
 'G':['011110','110011','110000','110111','110011','110011','011110'],
 'J':['001111','000110','000110','000110','000110','110110','011100']}
def painted_stairs():
    # A cross-sectional staircase with two landings. Paint on both nosings and risers.
    b=Body('毕业季 · 彩绘台阶与广场',ZONE,{'说明':'据 G1/48 毕业季主题重构，涂装年代、文字和图案有简化。'})
    a=gym_steps;t=a.t;d=23.49;l=13.377;n=39
    def s(i):return i*(d-2*1.831)/n+(1.831 if i>=13 else 0)+(1.831 if i>=26 else 0)
    def z(i):return .169+6.046*i/n
    for j in range(n):
        q=(s(j)+s(j+1))*.5
        b.block(a(0,q),l,s(j+1)-s(j)+.006,.114,z(j+1)-.114,'sportpaver' if j%2 else 'slate',t)
        b.block(a(0,s(j)+.023),l,.057,z(j+1)-.014,.015,'stairnos',t)
    def pixel(x,w,i,m):
        b.block(a(x,s(i)-.008),w,.014,z(i),.1552,m,t)
        b.block(a(x,(s(i)+s(i+1))*.5),w,s(i+1)-s(i)-.004,z(i+1)+.001,.005,m,t)
    for txt,cols,at in [('IH',['stepblue','stepred'],28),('TONG',['stepblue','stepyellow','stepred','stepgreen'],15),('JI',['steppink','stepgreen'],3)]:
        r=.342 if len(txt)==4 else .447
        x0=-.5*(sum(len(GLYPHS[v][0]) for v in txt)+len(txt)-1)*r+.15
        for V,m in zip(txt,cols):
            g=GLYPHS[V]
            for j,row in enumerate(g):
                for k,pat in enumerate(row):
                    if pat=='1':pixel(x0+(k+.5)*r,r+.002,at+6-j,m)
            x0+=(len(g[0])+1)*r
    for d0 in [-1.,1.]:
        x=d0*(l/2-.131)
        for j in range(3):
            ii=j*13
            p,q=a(x,s(ii),z(ii)+1.259),a(x,s(ii+13),z(ii+13)+1.259)
            b.rod(p,q,.097,'trim',9)
            b.rod(a(x,s(ii),z(ii)+.173),a(x,s(ii+13),z(ii+13)+.173),.266,'cement',8)
            for j2 in range(25):
                u=lerp(p,q,j2/24)
                b.rod((u[0],u[1],u[2]-1.05),u,.026,'metal',5)
        if HI:
            # Thin inclined side panels follow the ascent; no raster photographs.
            x-=d0*.091
            for row in range(2):
                color='stepblue' if d0>0 else 'stepred'
                p=2.964+row*9.027;q=p+8.366
                pts=[a(x,y,.232+y*.256+dz) for y,dz in [(p,.319),(q,.319),(q,1.062),(p,1.062)]]
                b.face(pts,'chalk')
                b.rod(pts[0],pts[1],.051,color)
                b.rod(pts[3],pts[2],.038,color)
    o=gym_axis
    # Trim the edge to the skewed stair. Its last tread meets the slab at 6.215 m.
    slab=union([o.r(-1.421,-34.378,21.809,11.361),o.r(-6.732,-30.114,13.67,3.437)])-a.r(0,11.588,13.401,23.801)
    b.solid(slab,5.812,.388,'concrete')
    b.solid(slab,6.2,.023,'paving')
    for j in [-10.,-5.,0.,5.]:
        b.cyl(o(j,-34.781),.322,.027,5.821,'trim',9)
    plaza=gym_face-(drive|footprints|sportgrounds|walk)
    north=gym_terrace-(drive|footprints|sportgrounds|walk)
    b.solid(plaza|north,.018,.116,'stone','sportpaver')
    stripes=[]
    for j in range(-32,34):
        stripes.append(o.r(j*4.419+1.,-59.,.956,66.))
        stripes.append(o.r(j*4.419-2.,70.2,1.,53.))
    b.plane((plaza|north)&union(stripes),.138,'cement')
    for j in range(-13,13):
        p=o(j*2.687,-76.15)
        if plaza.contains(Point(p)):oval(b,(*p,.37),.241,'stone',10,6)
    b.save()
def gym():
    b=body(1456432428)
    auditorium(b)
    b.save()
    stand()
    painted_stairs()
if __name__=='__main__':
    gym()
    print(stats)
