"""One-car experimental train in the June 2020 campus photographs R9–12.
An independent display, off in the present-day overview. All gradients and
transverse sections approximate; this is a visual exterior only."""
from terrain import *
palette("""
mgbody=abb0b7 mgfrost=e1e0e2 mgsatin=c5c6c9 mgdeep=5f6671 mgblue=09379e mgstripe=2e56ab
mgwhite=e8e7e5 mgseal=242324 mginset=484b50 mgtint=4e5a69 mgflash=ed972c mgbrown=644538
mgpanel=837c71 mgjoint=625e59 mglight=bdb7aa mgdrip=716c60 mgsill=909091 mgduct=626364
""")
ma=Axis((134.9885277,736.6330614),-.03125472764)
def guide():
    b=Body('高速磁浮试验线 · 高架梁与桥墩',SPORT,{'依据':'R9–12、I2，平面轴线取 OSM。截面、分缝、支承高度参照照片估计。'})
    for i in (135428573,703847711):
        pts=ways[i][0];gl=LineString(pts)
        b.line(pts,2.68,7.55,1.04,'plinth',.277)
        b.line(pts,3.57,8.59,.36,'concrete',.338)
        b.line(pts,2.764,8.949,.025,'mgpanel',.216)
        for s in (-1,1):
            b.line(pts,.38,8.95,.27,'mgdeep',.257,1.47*s)
            b.line(pts,.533,9.156,.067,'mgsatin',.372,s*1.501)
            b.line(pts,.189,8.639,.107,'mgsill',.396,s*1.813)
            b.line(pts,.17,8.496,.076,'mgseal',.323,s*1.517)
            b.line(pts,.089,7.595,.069,'mgdrip',.221,s*1.355)
        step=23.8
        for k in np.arange(2,gl.length,step/4):
            x=gl.interpolate(k).coords[0];t=angle(gl.interpolate(k-.32).coords[0],gl.interpolate(k+.32).coords[0])
            a=Axis(x,t)
            b.block(a(0,0),.053,2.672,8.964,.023,'mgjoint',t)
            for s in (-1,1):
                b.block(a(0,s*1.51),.033,.541,9.171,.056,'mgdeep',t)
                b.block(a(0,s*1.776),.095,.036,8.574,.403,'mgsill',t)
            if round((k-2)*4/step)%4:continue
            for s in (-1,1):
                b.block(a(0,s*1.331),.087,.046,7.54,1.068,'mgjoint',t)
                b.block(a(0,s*1.718),.37,.137,8.573,.116,'mgjoint',t)
            side=0.
            if drive.distance(Point(x))<1.5 or footprints.distance(Point(x))<1.9:
                choices=[d for r in [1.3,2.,2.6,3.3,4.1] for d in (r,-r)
                         if drive.distance(Point(a(0,d)))>1.74 and footprints.distance(Point(a(0,d)))>1.9]
                if not choices:continue
                side=choices[0]
                # Splayed offset pier, with cap extending under the beam.
                b.block(a(0,side*.5),2.13,3.705+abs(side),6.876,.514,'mgpanel',t)
                for q in (-.56,.56):
                    b.rod(a(q,side,4.871),a(q,0.,6.99),.354,'concrete',8,.435)
                x=a(0,side);a=Axis(x,t)
            b.block(x,2.74,2.94,.015,.71,'plinth',t)
            levels=[(.69,.85,1.144),(4.614,.85,1.144),(5.01,.85,1.23),(6.47,.943,1.837),(6.94,.987,1.906)]
            # Chamfered concrete piers with splayed heads and paired reveals.
            def loop(z,w,d):
                return [a(u,v,z) for u,v in [(w-.23,d),(-w+.23,d),(-w,d-.21),(-w,-d+.21),(-w+.23,-d),(w-.23,-d),(w,-d+.21),(w,d-.21)]]
            for l0,l1 in zip(levels,levels[1:]):
                r0,r1=loop(*l0),loop(*l1)
                for j in range(8):b.face([r0[j-1],r0[j],r1[j],r1[j-1]],'concrete')
                z0,w0,d0=l0;z1,w1,d1=l1
                for s in (-1,1):
                    for e in (-1,1):
                        b.face([a(s*(w0+.008),d0*f*e,z0) for f in (.396,.582)]+[a(s*(w1+.008),d1*f*e,z1) for f in (.582,.396)],'mgdrip')
                        b.face([a(.331*e,s*(d0+.011),z0),a(.476*e,s*(d0+.011),z0),a(.476*e,s*(d1+.011),z1),a(.331*e,s*(d1+.011),z1)],'mgpanel')
            b.block(x,2.168,3.851,6.915,.47,'mgpanel',t)
            b.block(x,2.173,3.873,7.338,.057,'mgjoint',t)
            for u in (-.563,.563):
                for v in (-.816,.816):b.block(a(u,v-side),.691,.68,7.361,.218,'iron',t)
    b.save()
    if HI:demo()
def demo():
    a=ma;t=a.t
    b=Body('试验线 · 2020 样车',SPORT+'/试验线历史场景',{'显示':'223—225 号相机。常规校景关闭。','依据':'R9–12 单节样车。位置及外观尺寸为场景重建，未模拟车辆结构和线路功能。'})
    L=12.38
    def panel(x,y,l,w,z,h,m):b.block(a(x,y),l,w,z,h,m,t)
    # Cross-section follows the softly rounded roof and dark reflected band.
    ctrl=[(1.662,9.365),(1.762,9.413),(1.834,9.502),(1.865,9.676),(1.889,10.251),(1.896,10.481),(1.913,11.056),(1.903,11.48),(1.868,11.968),(1.826,12.293),(1.784,12.582),(1.711,12.814),(1.59,13.026),(1.438,13.191),(1.267,13.319),(.962,13.444),(.538,13.512),(.207,13.535),(0.,13.543)]
    def w(z):return float(np.interp(z,[q[1] for q in ctrl],[q[0] for q in ctrl]))
    def section(x,off=0):
        half=[(y-off*y/1.913,z-off*(z-11.386)/2.157) for y,z in ctrl]
        return [a(x,y,z) for y,z in half]+[a(x,-y,z) for y,z in half[-2::-1]]
    def bridge(r,s,m):
        n=len(r)
        for j in range(n):
            mat=m(j) if callable(m) else m
            b.face([r[j-1],r[j],s[j],s[j-1]],mat,True)
    def side(j):
        k=min(j,len(ctrl)*2-1-j)
        if k==0:return 'mgseal'
        if k>10:return 'mgfrost'
        if 7<=k<=10:return 'mgdeep'
        if k==6:return 'mgblue'
        if k<=2:return 'mginset'
        return 'mgbody'
    bridge(section(-L+.035),section(L-.035),side)
    def strip(x0,z0,x1,z1,hh,s,m,dep=.012):
        # Ribbon subdivided at changes in curvature so the paint stays on the shell.
        n=max(1,int(abs(z0-z1)/.055),int(abs(x1-x0)/1.43))
        for j in range(n):
            U=[]
            for k in (j,j+1):
                x=x0+(x1-x0)*k/n;z=z0+(z1-z0)*k/n
                U.extend([a(x,s*(w(z+dz)+dep),z+dz) for dz in (0,hh)])
            b.face([U[0],U[2],U[3],U[1]] if s<0 else [U[0],U[1],U[3],U[2]],m,True)
    def window(cx,cz,ww,h,r,s):
        rings=[]
        for f,rel,m in [(.0,.016,'mgseal'),(-.039,.023,'mgseal'),(-.064,.029,'mgsatin'),(-.087,.019,'mgtint')]:
            out=[]
            for j,(dx,dz) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
                for q in range(6):
                    ang=(j+q/5)*pi*.5
                    x=cx+(ww*.5-r)*dx+(r+f)*cos(ang)
                    z=cz+(h*.5-r)*dz+(r+f)*sin(ang)
                    out.append(a(x,s*(w(z)+rel+.018),z))
            if s>0:out.reverse()
            if rings:
                prev=rings[-1]
                for j in range(len(out)):b.face([prev[j-1],prev[j],out[j],out[j-1]],m,True)
            rings.append(out)
        b.face(rings[-1],'mgtint')
    for s in (-1,1):
        panel(0,1.884*s,24.41,.123,8.695,.79,'mgdeep')
        panel(0,1.946*s,24.186,.042,8.846,.448,'mgblue')
        panel(0,1.966*s,24.233,.039,9.294,.133,'mgwhite')
        panel(0,1.958*s,24.233,.047,8.774,.046,'mgsatin')
        for x in np.linspace(-12.088,12.088,9):
            panel(x,1.971*s,.034,.055,8.821,.597,'mgbody')
            for z in [8.895,9.377]:panel(x,1.994*s,.04,.012,z,.042,'mgseal')
        strip(-L+.05,9.751,L-.05,9.751,.042,s,'mgfrost')
        strip(-L+.05,10.209,L-.05,10.209,.05,s,'mgdeep')
        strip(-L+.05,10.26,L-.05,10.26,.032,s,'mgfrost')
        strip(-L+.05,11.06,L-.05,11.06,.043,s,'mgstripe')
        for i in range(8):window((i-3.5)*2.052,11.808,1.522,.872,.156,s)
        for d in (-1,1):
            window(d*8.997,11.808,.771,.884,.174,s)
            window(d*11.228,11.637,.785,.969,.21,s)
            for j in range(5):
                strip(d*12.301,10.475+j*.119,d*(9.346+.128*j),10.475+j*.118,.034,s,'mgsatin',.02)
                strip(d*(9.346+.128*j),10.475+j*.118,d*12.245,12.635+.049*j,.043,s,'mgstripe',.027)
            for xx in (10.317,12.03):
                for j in range(26):
                    z=9.852+.109*j
                    b.rod(a(d*xx,s*(w(z)+.031),z),a(d*xx,s*(w(z+.109)+.031),z+.109),.012,'mgseal',6)
            for z in (9.852,12.684):strip(d*10.317,z,d*12.028,z,.023,s,'mgseal',.031)
            panel(d*10.474,s*1.958,.061,.059,11.307,.24,'mgseal')
            for k in range(7):panel(d*11.257,s*1.796,.952,.128,12.612+.047*k,.021,'mgdeep')
            for k in range(3):panel(d*11.828,s*1.912,.127,.037,11.96-.173*k,.056,'mgwhite')
            panel(d*11.463,s*1.814,1.452,.143,8.841,.423,'mginset')
    for d in (-1,1):
        end=section(d*L,.017)
        bridge(section(d*(L-.035)),end,'mgfrost')
        b.face(end if d==1 else end[::-1],'mginset')
        for dx,off,m in [(.038,.161,'mgwhite'),(.041,.214,'mgsatin'),(.047,.271,'mgseal')]:
            nxt=section(d*(L+dx),off);r=end
            for j in range(len(r)):b.face([r[j-1],r[j],nxt[j],nxt[j-1]],m)
            end=nxt
        panel(d*(L+.093),0,.152,1.165,9.978,2.799,'mgseal')
        panel(d*(L+.173),0,.04,.893,10.042,2.515,'mginset')
        panel(d*(L+.211),0,.061,.028,10.052,2.517,'mgseal')
        for s in (-1,1):
            for k in range(4):
                panel(d*(L+.106+k*.07),s*.579,.045,.147,9.987,2.757,'mgseal' if k<3 else 'mgbody')
            panel(d*(L+.112),s*.849,.127,.39,9.767,.165,'mgfrost')
            panel(d*(L+.187),s*.89,.027,.127,9.792,.102,'mgflash')
            panel(d*(L+.137),s*1.474,.129,.1,9.88,2.194,'mgdeep')
            for k in range(6):
                panel(d*(L+.194),s*1.483,.041,.075,10.128+k*.342,.047,'mgsatin')
            b.rod(a(d*(L+.357),s*.504,9.696),a(d*(L+.791),s*.224,9.667),.076,'mgbody',8)
        panel(d*(L+.303),0,.503,.966,9.44,.211,'mgseal')
        panel(d*(L+.639),0,.405,.581,9.512,.286,'mgdeep')
        panel(d*(L+.188),0,.236,1.384,12.748,.105,'mgbody')
        panel(d*(L+.145),0,.133,1.07,12.878,.139,'mgdeep')
        panel(d*(L+.04),0,.267,.863,13.523,.15,'mgbrown')
        panel(d*(L+.06),0,.239,.482,13.665,.15,'mgflash')
        b.cyl(a(d*11.681,0),.09,13.495,.197,'mgdeep')
        b.cyl(a(d*11.681,0),.034,13.67,.35,'mgsatin')
    ob=b.save((*a(0,0),0))
    if ob:ob.hide_render=True;ob.hide_viewport=True
def mag_views(cam):
    a=ma
    cam('223 磁浮样车 · 试跑记忆',a(-29.,-22.15,16.78),a(-.78,0,10.813),0,41.14)
    cam('224 磁浮试验线 · 2020',a(-43.48,-21.02,26.746),a(7.86,-7.34,9.72),0,33.176)
    cam('225 磁浮样车 · 端部',a(-20.447,-6.735,12.793),a(-9.209,-.086,11.615),0,38.643)
    cam('226 校园北部 · 试验高架',a(84.274,-41.286,32.846),a(-26.391,.723,6.791),0,47.821)
