// Distances along these routes are horizontal metres. Keep the height when
// matching a walker to a return flight or a different turn of a spiral stair.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const tau=2*Math.PI;
export const shortest=a=>a-Math.round(a/tau)*tau;
export function course(route,backward=false){
  const pts=backward?[...route.points].reverse():route.points;
  const segments=[],at=[0];
  for(let i=1;i<pts.length;i++){
    const [x,y,z]=pts[i-1],dx=pts[i][0]-x,dy=pts[i][1]-y,dz=pts[i][2]-z;
    const len=Math.hypot(dx,dy);
    if(len<.0001)throw Error('重复路径点 '+route.id);
    segments.push({x,y,z,dx,dy,dz,len,off:at[i-1],az:Math.atan2(-dx,dy)});
    at.push(at[i-1]+len);
  }
  const stops=route.stops.map(s=>({...s,i:backward?pts.length-1-s.i:s.i})).sort((a,b)=>a.i-b.i);
  for(const s of stops)s.at=at[s.i];
  const turns=route.turns.map(t=>backward?{i:pts.length-1-t.i,degrees:-t.degrees}:t)
    .filter(t=>Math.abs(t.degrees)>=25).map(t=>({...t,at:at[t.i]})).sort((a,b)=>a.at-b.at);
  const length=at.at(-1);
  function sample(s){
    s=clamp(s,0,length);
    let i=segments.findIndex(q=>q.off+q.len>s);
    if(i<0)i=segments.length-1;
    const q=segments[i],t=(s-q.off)/q.len;
    return {x:q.x+t*q.dx,y:q.y+t*q.dy,z:q.z+t*q.dz,az:q.az,i,s};
  }
  function nearest(x,y,z,prev=null){
    let best=Infinity,s=0,away=0;
    for(const q of segments){
      const u=x-q.x,v=y-q.y,w=z-q.z;
      const t=clamp((u*q.dx+v*q.dy)/(q.len*q.len),0,1);
      const a=u-t*q.dx,b=v-t*q.dy,c=w-t*q.dz;
      const offset=q.off+t*q.len;
      const d=a*a+b*b+2.6*c*c;
      const continuity=prev===null?0:Math.min(1.5,Math.abs(offset-prev)*.053);
      const score=d+continuity*continuity;
      if(score<best){best=score;s=offset;away=Math.hypot(a,b)}
    }
    return {...sample(s),away};
  }
  return {id:route.id,name:route.name,key:route.key,inside:route.inside,backward,
          pts,stops,at,segments,turns,length,sample,nearest};
}
