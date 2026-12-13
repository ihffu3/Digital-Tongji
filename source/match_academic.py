"""Second oblique photograph. Check western end heights in the A–C teaching cluster."""
from match import *
path=Path(__file__).parent
marks=[
 ('Cnw',(16.7,282.3),(69,436)), ('Csw',(4.6,264.8),(122,449)),
 ('Cne',(107.1,219.9),(361,349)), ('Cse',(95.1,202.5),(420,354)),
 ('Bnw',(-11.1,240.3),(218,451)),('Bsw',(-28.2,215.9),(359,476)),
 ('Bne',(76.9,179.1),(505,354)),('Bse',(59.5,154.5),(585,357)),
 ('Anw',(-33.,173.7),(628,433)), ('Asw',(-53.1,145.),(827,451)),
 ('Ane',(40.2,122.9),(711,364)), ('Ase',(20.1,94.2),(852,369)),
 ('Swn',(82.55,157.04),(545,342)),('Snn',(114.15,203.94),(406,334)),
 ('Sene',(151.65,179.24),(497,311)),('Sese',(120.05,132.04),(605,321)),
 ('Xnw',(-49.7,185.3),(558,504)),('Xsw',(-69.8,156.6),(807,539)),
 ('Xne',(-33.,173.7),(626,456)),('Xse',(-53.1,145.),(822,478)),
 ('BbaseNW',(-11.1,240.3),(227,535)),('BbaseSW',(-28.2,215.9),(359,560)),
 ('CbaseSW',(4.6,264.8),(125,527))]
observed=np.asarray([m[2] for m in marks],float)
def vertices(h):
    return np.asarray([(*p,h[ord(name[0])-65] if name[0] in 'ABC' and 'base' not in name else h[3] if name.startswith('S') else h[4] if name.startswith('X') else 0) for name,p,uv in marks])
def intrinsic(f):return np.array([[f,0,540],[0,f,304],[0,0,1.]])
base=[18.6]*3+[16.4,14.]
def err(x,all_=True):
    v,jac=cv2.projectPoints(vertices(x[7:]),x[:3],x[3:6],intrinsic(x[6]),None)
    e=(v[:,0]-observed).ravel()
    return np.r_[e,(x[7:]-base)*[3.,3.,3.,3.,.25]] if all_ else e
if __name__=='__main__':
    ok,r,t=cv2.solvePnP(vertices(base),observed,intrinsic(800.),None)
    result=least_squares(err,np.r_[r[:,0],t[:,0],800.,base],loss='soft_l1',f_scale=4.)
    x=result.x
    R=cv2.Rodrigues(x[:3])[0]
    eye=-R.T@x[3:6];Q=R.T@np.diag([1,-1,-1])
    errors=err(x,False).reshape(-1,2)
    doc=dict(archive='G1 / real_65.jpg',width=1080,height=608,eye=eye.tolist(),rotation=Q.tolist(),lens=x[6]*36/1080,ABC_star_X22=x[7:].tolist())
    print(doc)
    doc['points']=[]
    for i,(name,p,uv) in enumerate(marks):
        doc['points'].append(dict(name=name,observed=uv,world=vertices(x[7:])[i].tolist(),projected=(errors[i]+observed[i]).tolist()))
        print(name,*np.round(errors[i],1))
    (path/'academic.json').write_text(json.dumps(doc,ensure_ascii=False,indent=1),encoding='utf8')
