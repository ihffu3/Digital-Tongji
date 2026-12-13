"""Northeast edge. Public exterior photography U4 and the three roof epochs S1/S11.
Park bridges split at the outline of the campus display base. No site survey.
"""
from facade import *
from oldpeng import piece,window
palette("""
nered=c28164 newhite=d4c9b6 nenight=454343 neframe=3c3534 nepane=293848 necap=d2c6b1
nebrass=a29579 neiron=575250 neridge=783c32 neroof=944738 neback=9a715a neclay=a87859
nepave=989491 nebar=bcbab2 nedoor=9b9990 neglass=374957 neshade=40494e neoff=d8d7d1
nebarrel=938576 neside=9a9485 nelight=eee5d3 neport=494b4a
""")
def axes(i):
    c,l,d,t=extent(REG[i]['g'])
    if i=='X47':return Axis(c,radians(-12.37)),d,l
    return Axis(c,t),l,d
def brick(b,a,l,w,h,s):
    # U4, simple clay-coloured walls with very shallow stone joints.
    if s<0:a=Axis(a.c,a.t+pi)
    p=lambda x,y,g,d,z,h,c:piece(b,a,x,y,g,d,z,h,c)
    for j in range(2):
        p(.0,-.317,l+1.58-.55*j,w+1.938-.55*j,.037+j*.137,.149,'nepave' if j==0 else 'nebar')
    p(0,0,l,w,.271,h-.474,'nered')
    p(0,0,l+.073,w+.066,.241,.172,'nepave')
    for j in range(1,4):
        p(0,0,l+.025,w+.032,j*.813+.293,.029,'newhite')
    p(0,0,l+.94,w+.949,h-.369,.303,'newhite')
    p(0,0,l+.976,w+1.015,h-.084,.081,'neoff')
    p(0,0,l+.611,w+.622,h,.054,'neside')
    for a1,sz in [(Axis(a(0,-w/2),a.t),l),(Axis(a(l*.5,0),a.t+pi*.5),w),(Axis(a(-l*.5,0),a.t-pi*.5),w),(Axis(a(0,w/2),a.t+pi),l)]:
        q=sz*.72
        if a1.t==a.t:
            q=sz*.517
            window(b,a1,.682,-.071,q,1.184,1.619,15,columns=3,shades=False)
            piece(b,a1,-1.257,-.047,1.147,.169,.337,2.459,'neframe')
            piece(b,a1,-1.257,-.133,.966,.018,.421,2.339,'neglass')
            piece(b,a1,-.793,-.199,.028,.041,1.184,.511,'nebar')
            piece(b,a1,-1.253,-.971,1.836,2.134,2.829,.12,'neframe')
            for s in [-1,1]:piece(b,a1,-1.253+s*.862,-1.926,.084,.095,.332,2.524,'neframe')
        else:window(b,a1,0,-.081,q,1.184,1.619,37,columns=3,shades=False)
def construction(i):
    b=body(i);a,l,w=axes(i);h=REG[i]['h']
    if i in ('X44','X45'):brick(b,a,l,w,h,1 if i=='X44' else -1)
    elif i=='X47':
        p=lambda x,y,d,v,z,h,c:piece(b,a,x,y,d,v,z,h,c)
        p(0,0,l,w,.119,h-.487,'neoff')
        cap(b,REG[i]['g'],h,.386,.198,'necap','neshade')
        for s in [-1,1]:
            axis=Axis(a(l*.5*s,.0),a.t+s*pi/2)
            screen(b,axis(-.457*w,0),axis(.457*w,0),.564,h-1.12,'neglass',1.173,2,.113,.279,'neframe')
            for j in range(7):
                x=(j-3)*2.808
                piece(b,axis,x,-.624,.488,1.345,.177,h-.237,'neoff')
            for z in [.368,3.533,h-.68]:
                piece(b,axis,0,-.721,w-.134,1.584,z,.275,'nebar')
            piece(b,axis,0,-.737,w-.167,1.529,.041,.364,'neside')
            for k in range(2):
                piece(b,axis,0.,-1.886+.266*k,6.477-.247*k,1.347-.384*k,.078,.129+(k*.148),'nebar')
            piece(b,axis,0,-1.588,5.943,3.758,3.274,.341,'neframe')
            window(b,axis,0,-1.177,4.811,.388,2.886,602,columns=6,shades=False)
            for door in [-1.604,1.604]:
                piece(b,axis,door,-1.321,.031,.057,1.354,.518,'necap')
        for s in [-1,1]:piece(b,a,0,7.198*s,16.22,.199,h+.048,.156,'neiron')
    elif i=='X46':
        for sign in [-1,1]:
            for q in np.linspace(-.47*l,.47*l,5):
                piece(b,a,q,sign*(w*.5-.232),.226,.226,.118,h-.348,'nebar')
        piece(b,a,0,0,l,w,.082,.081,'nepave')
        piece(b,a,0,0,l,w,h-.24,.212,'neframe')
        piece(b,a,0,0,l+.368,w+.33,h-.048,.133,'neshade')
        for x in np.linspace(-.487*l,.487*l,17):
            piece(b,a,x,0,.047,w+.238,h+.086,.043,'neiron')
    else:
        top=h-.547 if i=='X18' else h-.706
        piece(b,a,0,0,l,w,.097,top-.133,'newhite' if i!='X34' else 'neoff')
        piece(b,a,0,0,l+.062,w+.075,.132,.483,'nepave')
        if i=='X18':
            cap(b,REG[i]['g'],h,.474,.273,'nebar','neshade')
        else:
            rise=1.427 if i=='X17' else .499
            gable(b,a.c,l,w,a.t,top,rise,'neroof' if i=='X17' else 'neoff','necap')
            for s in [-1,1]:piece(b,a,.0,s*(w*.5+.372),l+1.179,.271,top-.272,.278,'neridge' if i=='X17' else 'nebar')
            if i=='X17':
                for k in range(1,21):
                    for s in [-1,1]:
                        b.band(a(-l*.5-.5,(w*.5+.48)*s*k/21),a(l*.5+.5,(w*.5+.48)*s*k/21),.111,top+rise*(1-k/21)-.043,.067,'neridge')
        for s in [-1,1]:
            for end in [True,False]:
                axis=Axis(a(l*.5*s,.0),a.t+s*pi/2) if end else Axis(a(.0,s*w*.5),a.t+(pi if s>0 else 0))
                dim=w if end else l
                count=round(dim/(4.41 if i!='X18' else 3.612))
                for j in range(count):
                    x=dim*((j+.5)/count-.5)
                    if i=='X18' or not end and j%4!=1:
                        window(b,axis,x,-.053,min(2.715,dim/count*.692),top-1.944,1.234,34+j,columns=3,shades=False)
                        piece(b,axis,x,-.198,min(2.877,dim/count*.756),.426,top-2.052,.136,'nebar')
                    else:
                        d=min(3.293,dim/count*.818)
                        piece(b,axis,x,-.063,d,.168,.194,top-.664,'neiron')
                        for k in np.arange(.256,top-.591,.098):
                            piece(b,axis,x,-.174,d-.083,.052,k,.083,'nedoor')
                        piece(b,axis,x,-.688,d+.321,1.39,top-.341,.128,'nepave')
                        for q in [-1.,1.]:
                            b.rod(axis(x+q*d*.43,-.996,top-.286),axis(x+q*d*.43,-.044,top+.076),.024,'neframe')
    b.save()
def approaches(city):
    # OSM ways 164316065 & 830600182; the latter is just beyond the plinth.
    ps=ways[164316065][0];p=ps[-1]
    dari=ways[830600182][0];t=LineString(dari)
    b=Body('慈湖 · 外侧桥段及道路衔接',city,{'参考':'S1 + U4 + OSM'})
    u=Axis(p,angle(ps[0],ps[-1]));a=Axis(dari[-1],angle(dari[-1],dari[-2]))
    b.band(u(-5.517,0),u(4.877,0),11.193,-.389,.548,'concrete',.01)
    b.band(u(-5.411,0),u(4.877,0),8.128,.161,.008,'road',.01)
    for s in [-1,1]:
        b.band(u(-5.112,4.81*s),u(.662,4.81*s),1.564,.161,.091,'path2')
        balustrade(b,u(-4.944,s*5.427),u(1.736,s*5.427),.249,1.086,'zinc',2.24)
    for z in [.024,.068,.112,.153]:
        piece(b,u,4.281+(.153-z)*20.,.0,1.57,8.124,-.149,z+.144,'road')
    p=[u(5.327,0),u(16.353,0),ways[164316047][0][2]]
    b.line(p,8.136,-.102,.127,'road',.718)
    p=[(660.513,412.896)]+dari[1:]+[(621.116,449.823)]
    b.line(p,7.775,-.171,.269,'road',.868)
    for j,(p,q) in enumerate(zip(dari,dari[1:])):
        ax=Axis(p,angle(p,q));length=dist(p,q)
        b.band(p,q,9.867,-.598,.764,'concrete',.972)
        b.band(p,q,7.874,.166,.008+j*.001,'road',.559)
        for s in [-1,1]:
            b.band(ax(0,4.417*s),ax(length,4.417*s),.972,.17,.085,'path2',.382)
            balustrade(b,ax(.01,4.839*s),ax(length-.01,4.839*s),.246,1.074,'metal',2.316)
            for x in np.linspace(.129,length-.137,max(2,int(length/5)+1)):
                piece(b,ax,x,4.811*s,.288,.279,.168,1.281,'nebar')
        if j:
            for dx in (.16,.84):
                for s in [-1,1]:
                    b.cyl(ax(length*dx,s*3.124),.439,-1.238,.71,'concrete',12)
    b.line([dari[0],(669.925,400.851),(672.81,396.712)],7.538,-.155,.181,'road',.675)
    b.save()
    return union([LineString(dari).buffer(6.017),LineString(ps+[u(17.24,0)]).buffer(6.58),a.r(2.716,.0,14.691,10.69)])
def views(cam):
    a,l,w=axes('X47')
    cam('325 友园 · 北端双楼',a(103.181,-89.231,72.175),a(18.862,.453,5.066),0,36.536)
    cam('326 友园 · 两层门厅',a(-17.273,.274,2.179),a(-8.112,.0,3.644),0,13.928)
    cam('327 春归桥 · 林下', (510.233,317.574,2.069),(529.184,325.718,2.811),0,24.073)
    cam('328 慈湖 · 东侧跨水桥',(579.133,417.832,39.137),(634.315,442.898,1.884),0,30.144)
    cam('329 东北区 · 屋顶与林带',(574.487,574.187,69.687),(648.799,595.093,3.728),0,29.028)
