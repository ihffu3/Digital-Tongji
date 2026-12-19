"""Street level details at the A building and 2025 Jiyi Plaza."""
from market import *
from terrain import *
palette("""
salmonroof=c27239 ochrewall=dcaf7d shoplinen=edd7b6 shoplight=ffefc5 brickshade=a52a25
darkmat=32363b kioskgreen=448868 kioskblue=3b7985 postcard=fead46 boothglass=767469
starpurple=8471b2 goldpaint=e9c688 redcoat=ad2024
""")
def cafe(b,a,h,l,w):
    # Low wing, opening on the side of the library. J2, G1 63.
    u=Axis(a(-4.35,w/2+.113),a.t+pi)
    b.block(u(0,1.314),10.58,3.47,.119,1.53,'darkmat',u.t)
    b.block(u(0,1.224),10.67,3.59,1.649,.082,'slate',u.t)
    b.block(u(0,.437),10.34,.117,1.731,2.573,'shoplinen',u.t)
    b.block(u(0,-.459),10.58,1.87,1.646,.085,'slate',u.t)
    for j in [-4.02,-3.1,0.,3.1,4.02]:
        b.cyl(u(j,-.14),.034,1.732,.771,'iron',8)
        b.cyl(u(j,-.14),.361,2.503,.065,'coffeewood',14)
    for x in [-4.92,-2.36,2.36,4.92]:
        b.block(u(x,.132),.319,.443,1.697,2.657,'brickshade',u.t)
    for j in range(12):
        k=j-5.5;x=k*.814
        b.face([u(x-.405,-.716,1.713),u(x+.405,-.716,1.713),u(x+.405,-.716,4.231),u(x-.405,-.716,4.231)],'postglass')
        b.block(u(x-.4,-.751),.051,.117,1.705,2.433,'trim',u.t)
        b.cyl(u(x,-.239),.077,3.836,.182,'postlamp',8)
    b.block(u(0,-.758),10.11,.132,3.776,.095,'silver',u.t)
    b.block(u(0,-.51),10.86,1.55,4.076,.198,'graphite',u.t)
    b.block(u(0,-.413),10.86,1.22,4.274,1.831,'cement',u.t)
    for j in range(46):b.block(u(0,-1.092),10.82,.324,4.114+j*.212,.098,'silver',u.t)
    b.block(u(0,-1.296),2.247,.179,5.723,1.667,'ivory',u.t)
    for v in [-.978,.978]:b.block(u(v,-1.417),.113,.098,5.794,1.51,'redcoat',u.t)
    text3('安楼观景平台 · 餐厅','KFC',u(0,-1.417,6.536),u.t,.884,'redcoat',TEACH,.038)
    for x in [-1.04,1.04]:
        b.block(u(x,-.846),1.887,.174,1.831,1.827,'glasswarm',u.t)
        b.block(u(x*.086,-.95),.041,.039,2.35,.456,'silver',u.t)
    stairs(b,u(0,-4.51),u.t+pi/2,5.54,3.135,1.612,.102,10,'basalt')
    for s in [-1.,1.]:
        b.block(u(s*3.382,-2.17),1.231,2.133,.1,1.63,'darkmat',u.t)
        b.block(u(s*3.382,-2.17),1.243,2.171,1.73,.044,'stone',u.t)
        for y in np.arange(-4.63,-1.39,.433):b.cyl(u(2.698*s,y),.019,.172+(y+4.63)*.492,.906,'silver',6)
    # Street-level entry to practice space next to it.
    v=Axis(a(5.0,w/2-.36),a.t+pi)
    stairs(b,v(0,-3.96),v.t+pi/2,7.49,3.01,1.611,.1,10,'slate')
    b.block(v(0,-.423),7.69,1.177,.117,1.594,'basalt',v.t)
    for j in range(10):b.block(v(0,-3.798+.301*j),2.07,.296,.273+j*.161,.026,'sunsand',v.t)
    b.block(v(0,-.153),7.358,.192,1.711,2.635,'marketglass',v.t)
    for x in range(-3,4):b.block(v(x,-.262),.076,.107,1.711,2.584,'silver',v.t)
    b.block(v(-2.216,-.518),.783,.772,1.71,2.61,'plinth',v.t)
    b.block(v(-2.216,-.912),.289,.057,1.944,2.23,'brickshade',v.t)
    for j,k in enumerate('同济大学劳动教育实践基地'):
        text3('安楼 · 实践基地铭牌',k,v(-2.216,-.951,3.978-j*.163),v.t,.144,'goldpaint',TEACH,.006)

from jiyi import kiosk,plaza
