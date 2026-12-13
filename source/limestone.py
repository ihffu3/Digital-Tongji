"""Two-sided scholar-stone study for the planted median north of Ji Hai.

G1 / real_27 shows the south face, JS1 / jspring_01 the north face.
The contours constrain the mass, secondary outcrops and the high fissure.
Surface relief and the shape of interior cavities are a sculptural inference.
"""
import numpy as np

# heights, min/max X and front/back Y relative to the crown of the plinth
sections=[
    (-.22,-.46,.53,-.33,.38),(-.13,-.68,.85,-.511,.498),(.01,-.78,.84,-.614,.58),
    (.24,-.744,.759,-.69,.573),(.481,-.81,.824,-.587,.56),(.756,-.811,1.224,-.659,.641),
    (.977,-.708,1.101,-.746,.693),(1.17,-.613,.943,-.704,.587),(1.394,-.862,.93,-.746,.673),
    (1.689,-.951,.885,-.676,.683),(1.887,-.821,.874,-.828,.621),(2.10,-.86,.865,-.711,.789),
    (2.274,-.75,.899,-.673,.703),(2.562,-.834,.847,-.683,.734),(2.712,-.73,.874,-.696,.703),
    (2.787,-.819,.904,-.74,.693),(3.077,-.699,.888,-.705,.736),(3.269,-.636,.944,-.729,.611),
    (3.492,-.521,1.019,-.678,.617),(3.565,-.62,.932,-.649,.594),(3.726,-.572,.51,-.572,.568),
    (3.79,-.57,.28,-.524,.565),(3.932,-.531,.246,-.587,.449),(4.229,-.424,.259,-.434,.439),
    (4.459,-.446,.282,-.508,.501),(4.637,-.432,.193,-.447,.365),(4.768,-.281,.108,-.341,.282),
    (4.867,-.164,-.038,-.103,.062)]
def cloud(shape,size,seed):
    """Deterministic lattice noise by separable cubic interpolation."""
    rng=np.random.default_rng(seed)
    a=rng.standard_normal(tuple(3+int(n/d)for n,d in zip(shape,size))).astype('f')
    for j,(n,d)in enumerate(zip(shape,size)):
        x=np.arange(n,dtype='f')/d+.41
        low=x.astype('i')
        x-=low
        x=x*x*(3.-2.*x)
        x=x.reshape([n if i==j else 1 for i in range(3)])
        a=a.take(low,axis=j)*(1.-x)+a.take(low+1,axis=j)*x
    return a

def sculpt(b,ax,pitch=.028):
    from organic import field_mesh
    origin=np.array([-1.725,-1.336,-.57],dtype='f')
    span=np.array([3.558,2.734,5.98])
    shape=tuple(np.ceil(span/pitch).astype('i'))
    x,y,z=[np.arange(n,dtype='f')*pitch+k for k,n in zip(origin,shape)]
    s=np.array(sections)
    def profile(i):
        return np.interp(z,s[:,0],s[:,i]).astype('f')[None,None,:]
    l,r,f,t=map(profile,[1,2,3,4])
    rx=np.maximum(.081,(r-l)*.5);ry=np.maximum(.063,(t-f)*.5)
    x=x[:,None,None];y=y[None,:,None];z=z[None,None,:]
    u=x-(l+r)*.5;v=y-(t+f)*.5
    rock=((abs(u/rx)**2.37+abs(v/ry)**2.37)**.422-1.)*np.minimum(rx,ry)
    floor=np.maximum(-.168-z,z-4.84)
    rock=np.maximum(rock,floor)
    def merge(a,b,k=.056):
        h=np.maximum(0,k-np.abs(a-b))
        return np.minimum(a,b)-h*h/(4*k)
    def carve(a,b,k=.027):
        return -merge(-a,b,k)
    def ellipse(cx,cy,cz,rx,ry,rz,roll=0.,skew=0.):
        return (((x-cx)**2/rx**2+(y-cy)**2/ry**2+((z-cz)+roll*(x-cx)+skew*(y-cy))**2/rz**2)**.5-1.)*min(rx,ry,rz)
    # Projecting layers, ledges and partly detached lobes seen in both views.
    for ledge in [(-.184,-.588,.544,.641,.286,.283,-.82),(-.549,-.386,1.108,.275,.317,.284),
        (-.609,-.418,1.527,.34,.427,.33,-.59),(-.245,-.611,1.76,.199,.249,.441,.36),
        (.411,-.673,1.254,.332,.166,.607,-.42),(.482,-.596,2.26,.24,.318,.495,-.67),
        (-.444,-.571,2.537,.37,.317,.199,.248),(-.16,-.556,2.833,.649,.315,.139,.369),
        (.02,-.565,3.113,.755,.372,.291,.382),(.39,-.62,3.55,.176,.196,.212),
        (-.474,-.308,3.536,.141,.412,.217,-.29),(-.134,-.368,4.032,.22,.352,.417),
        (.037,-.281,4.551,.181,.294,.149,-.238),(-.211,-.277,4.669,.226,.24,.166),
        (.606,.486,1.671,.396,.291,.324,.123),(.528,.512,2.699,.329,.314,.508,.459),
        (.706,.43,3.495,.435,.444,.297,.264),(-.36,.442,3.365,.246,.329,.394,.34),
        (-.312,.487,1.074,.341,.266,.426,-.254),(.269,.527,1.498,.357,.234,.972,.57),
        (-.126,.574,2.049,.311,.353,.458,.465)]:
        rock=merge(rock,ellipse(*ledge),.089)
    # The through holes have offset mouths. Other recesses stop within
    # the stone, so the near and reverse elevations do not look identical.
    for pocket in [(-.534,-.521,.872,.271,.376,.124,-.94),(-.103,-.652,.383,.087,.142,.082),
        (.353,-.632,.297,.164,.29,.191),(-.248,-.384,1.138,.241,.531,.095,-1.04),
        (-.657,-.705,1.849,.152,.276,.244,.616),(.171,-.409,1.837,.175,.616,.378,-.41),
        (.396,-.531,1.46,.167,.407,.172),(-.326,-.77,2.198,.218,.341,.194),
        (.138,-.485,2.266,.221,.613,.158,.23),(.172,-.347,2.574,.208,.57,.092,.393),
        (.014,-.655,2.701,.67,.51,.068,.31),(.502,-.532,2.763,.224,.35,.079,-.766),
        (.466,-.476,3.193,.229,.436,.19,-.89),(-.073,-.413,3.392,.147,.569,.112,-.784),
        (-.078,-.448,4.36,.313,.356,.075,-.26),(.142,-.238,4.585,.164,.42,.064,.013),
        (.038,.401,1.307,.353,.45,.109,-.537),(.172,.627,.711,.126,.275,.309),
        (-.171,.611,2.094,.18,.38,.262,.432),(-.263,.313,2.917,.124,.59,.095,-.179),
        (.139,.42,2.747,.109,.514,.175,-.403),(.238,.391,3.148,.153,.579,.151,.036),
        (.119,.488,3.941,.095,.256,.344,.321),(-.271,.276,4.326,.124,.214,.135,.227)]:
        rock=carve(rock,ellipse(*pocket),.037)
    for xx,zz,rr,hh,theta in [(.212,1.984,.092,.135,.091),(.019,2.284,.077,.055,-.16),(.178,2.773,.068,.053,.082)]:
        rock=carve(rock,(((x-xx+theta*y)**2/rr**2+(z-zz+.137*y)**2/hh**2)**.5-1)*min(rr,hh),.023)
    for i,(power,scale) in enumerate([(.048,(.44,.41,.413)),(.035,(.169,.19,.255)),(.026,(.107,.148,.069)),(.014,(.053,.051,.097)),(.007,(.038,.04,.033))]):
        rock+=power*cloud(shape,np.asarray(scale)/pitch,188633+i)
    # Avoid detached fragments along the rims. Preserve the perforations.
    rock=np.maximum(rock,np.maximum(-.123-z,z-4.836))
    rock[[0,-1],:,:]=.105;rock[:,[0,-1],:]=.105;rock[:,:,[0,-1]]=.105
    # Do not leave ambiguous checkerboards across a face of the dual grid.
    # Fill the closest of the two exterior nodes. All edits move inward in
    # sign so that a previously resolved diagonal cannot start a cycle.
    for axis in range(3):
        view=np.moveaxis(rock,axis,0)
        view[1:-1]=view[1:-1]*.62+(view[2:]+view[:-2])*.19
    for attempt in range(16):
        total=0
        for k in range(3):
            view=np.moveaxis(rock,k,0)
            q=[view[:,:-1,:-1],view[:,1:,:-1],view[:,1:,1:],view[:,:-1,1:]]
            p=[a<0 for a in q]
            conflict=(p[0]==p[2])&(p[1]==p[3])&(p[0]!=p[1])
            if not np.any(conflict):continue
            where=np.where(conflict)
            total+=len(where[0])
            w=np.array([u[where] for u in q])
            chosen=np.argmin(np.where(w>0,w,np.inf),axis=0)
            for j,g in enumerate(q):g[tuple(u[chosen==j] for u in where)]=-pitch*.16
        if not total:break
    assert not total and not b.v
    field_mesh(b,rock,origin,pitch,'plkarst')
    # Retain only the connected stone. Cellular noise can otherwise leave
    # detached grains or small closed shells trapped within it.
    quad=np.asarray(b.f,dtype='i')
    comp=np.arange(len(b.v),dtype='i')
    for _ in range(200):
        prev=comp.copy()
        linkage=comp[quad].min(1)
        for j in range(4):np.minimum.at(comp,quad[:,j],linkage)
        comp=comp[comp]
        if np.all(comp==prev):break
    keep=comp==np.bincount(comp).argmax()
    relabel=np.cumsum(keep)-1
    verts=np.asarray(b.v)[keep]
    b.f=[tuple(q) for q in relabel[quad[keep[quad[:,0]]]].tolist()]
    b.smooth=list(range(len(b.f)));b.m=['plkarst']*len(b.f)
    h=1.043
    b.v=[ax(x*h,y*h,1.889+z*h)for x,y,z in verts.tolist()]
