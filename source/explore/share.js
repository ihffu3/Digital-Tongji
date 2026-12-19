// c1: fixed camera, short display flags, optional lens/focus blocks, site ID.
// URLs contain no JSON, executable text, local storage or personal identifiers.
// World positions use doubles so returning to a stair or a flower is precise.
const flags=['walk','grounded','inside','gold','night','clay','city','train','recital',
             'trees','people','names','tint','isolate','focal'];
const eras=[0,38,100,185,323];
const lens=['roll','sx','sy','clip'];
const focus=['fx','fy','fz'];
const inRange=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b;
const safeId=/^[a-zA-Z0-9_-]{1,48}$/;
const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function valid(c,m){
  return ['x','y','z'].every(k=>inRange(c[k],-15000,15000))&&inRange(c.d,.075,11200)&&
    inRange(c.az,-Math.PI-1e-9,Math.PI+1e-9)&&inRange(c.tilt,-Math.PI/2,Math.PI/2)&&
    inRange(c.fov,3.2,136)&&(!m.grounded||m.walk)&&!(c.ortho&&m.walk)&&
    inRange(c.roll,-3.15,3.15)&&inRange(c.sx,-4,4)&&inRange(c.sy,-4,4)&&inRange(c.clip,0,200)&&
    inRange(m.sunAz,-180,194)&&inRange(m.sunEl,3,87)&&inRange(m.lowEl,3,87)&&eras.includes(m.era)&&
    !(m.clay&&(m.night||m.gold))&&inRange(m.roof,0,1)&&
    (m.cut===165||inRange(m.cut,-5.4,78))&&
    (!m.focal||inRange(m.strength,1,100)&&focus.every(k=>inRange(m[k],-18000,18000)));
}

export function encodeView({cursor:c,mode:m,chosen,current=0}){
  const id=chosen&&chosen!=='overview'?chosen:m.key==='overview'?'overview':'';
  if(!valid(c,m)||(id&&!safeId.test(id))||!Number.isInteger(current)||!inRange(current,0,65535))return null;
  const bytes=new Uint8Array(160),v=new DataView(bytes.buffer);
  let i=0;
  const byte=n=>v.setUint8(i++,n);
  const short=n=>{v.setInt16(i,n);i+=2};
  const fixed=(n,scale)=>{v.setInt32(i,Math.round(n*scale));i+=4};
  const real=n=>{v.setFloat64(i,n);i+=8};
  const shifted=lens.some(k=>c[k]!==0);
  short(flags.reduce((a,k,j)=>a|(+!!m[k]<<j),c.ortho?32768:0));
  byte(eras.indexOf(m.era)|(shifted?8:0));
  short(current);
  for(const k of ['sunAz','sunEl','lowEl'])short(Math.round(m[k]*100));
  short(Math.round(m.cut*10));byte(Math.round(m.roof*100));
  for(const k of ['x','y','z','d'])real(c[k]);
  fixed(c.az,5e8);fixed(c.tilt,1e9);fixed(c.fov,1e6);
  if(shifted)for(const k of lens)fixed(c[k],1e7);
  if(m.focal){byte(m.strength);for(const k of focus)real(m[k])}
  for(const ch of id)byte(ch.charCodeAt(0));
  return 'c1-'+base64url(bytes.subarray(0,i));
}

export function decodeView(key,places,views){
  if(!/^c1-[\w-]{78,196}$/.test(key))return null;
  try{
    const raw=atob(key.slice(3).replace(/-/g,'+').replace(/_/g,'/'));
    const bytes=Uint8Array.from(raw,ch=>ch.charCodeAt(0)),v=new DataView(bytes.buffer);
    let i=0;
    const byte=()=>v.getUint8(i++);
    const short=()=>{const n=v.getInt16(i);i+=2;return n};
    const fixed=scale=>{const n=v.getInt32(i);i+=4;return n/scale};
    const real=()=>{const n=v.getFloat64(i);i+=8;return n};
    const bits=short(),options=byte(),current=short()&65535;
    const mode={era:eras[options&7]},cursor={ortho:!!(bits&32768)};
    flags.forEach((k,j)=>mode[k]=!!(bits&(1<<j)));
    for(const k of ['sunAz','sunEl','lowEl'])mode[k]=short()/100;
    mode.cut=short()/10;mode.roof=byte()/100;
    for(const k of ['x','y','z','d'])cursor[k]=real();
    cursor.az=fixed(5e8);cursor.tilt=fixed(1e9);cursor.fov=fixed(1e6);
    for(const k of lens)cursor[k]=(options&8)?fixed(1e7):0;
    if(mode.focal){mode.strength=byte();for(const k of focus)mode[k]=real()}
    const chosen=raw.slice(i)||'overview';
    if(!Object.hasOwn(places,chosen)||current&&!Object.hasOwn(views,current))return null;
    mode.key=raw.slice(i);
    const data={cursor,mode,chosen,current};
    // Strict canonical spelling also rejects extra flags, garbage and padding.
    return encodeView(data)===key?data:null;
  }catch{return null}
}
