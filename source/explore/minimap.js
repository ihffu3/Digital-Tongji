// Use the same north-up orthographic map and world metres as route_plot.
// Keep the map fixed along a route, drifting only when the walker leaves it.
export function miniMap(panel,view,photoURL,gates,engine,focusCanvas){
  const button=panel.querySelector('#spMini'),canvas=button.querySelector('canvas');
  const ctx=canvas.getContext('2d'),map=new Image();
  const W=200,H=154;
  let expanded=true,ready=false,last='',trip,bounds;
  map.onload=()=>{ready=true;engine()?.request()};
  button.addEventListener('click',()=>{
    expanded=!expanded;
    button.setAttribute('aria-expanded',String(expanded));
    button.setAttribute('aria-label',expanded?'收起步行小地图':'展开步行小地图');
    button.title=expanded?'正北向上，点击收起小地图':'展开步行小地图';
    focusCanvas();engine().request();
  });
  function circle(x,y,r,fill,stroke='#fff',width=2){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
    ctx.fillStyle=fill;ctx.fill();
    if(width){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function line(color,width){
    ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
  }
  function frame(route,eye){
    if(!route)return [eye.x,eye.y,.96];
    if(route!==trip){
      trip=route;
      const xs=route.pts.map(p=>p[0]),ys=route.pts.map(p=>p[1]);
      bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
    }
    const x0=Math.min(eye.x,bounds[0]),x1=Math.max(eye.x,bounds[2]);
    const y0=Math.min(eye.y,bounds[1]),y1=Math.max(eye.y,bounds[3]);
    const zoom=Math.min((W-58)/Math.max(.1,x1-x0),(H-62)/Math.max(.1,y1-y0),route.inside?4:1.24);
    return [(x0+x1)/2,(y0+y1)/2,zoom];
  }
  return function update(eye,route,inside){
    if(!expanded||panel.classList.contains('sp-clean'))return;
    if(!map.src)map.src=photoURL(2);
    if(!ready)return;
    const {az,fov}=engine().cursor;
    const key=[eye.x,eye.y,az,fov,inside,route?.id,route?.backward].join('/');
    if(last===key)return;
    last=key;
    const [cx,cy,s]=frame(route,eye);
    const x=u=>W/2+(u-cx)*s,y=v=>H/2-(v-cy)*s;
    // The topographic image has its own aspect ratio, independent of the viewport.
    const w=s*view.ortho,h=w/view.ratio;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.fillStyle='#e0e9e6';ctx.fillRect(0,0,W,H);
    ctx.drawImage(map,x(view.eye[0])-w/2,y(view.eye[1])-h/2,w,h);
    ctx.fillStyle='rgba(9,42,52,.17)';ctx.fillRect(0,0,W,H);
    ctx.lineCap=ctx.lineJoin='round';
    if(route){
      ctx.beginPath();
      for(const [a,b] of route.pts)ctx.lineTo(x(a),y(b));
      line('rgba(255,255,255,.95)',6);line('#006759',3);
      for(const stop of route.stops){
        const [a,b]=route.pts[stop.i];
        circle(x(a),y(b),3.45,'white','#00564d',1.85);
      }
    }
    const px=x(eye.x),py=y(eye.y),heading=-Math.PI/2-az;
    let doors=0;
    for(const gate of gates){
      const [u,v]=gate[inside?3:2];
      let a=x(u),b=y(v);
      if(a<8||b<8||a>W-8||b>H-8||Math.hypot(u-eye.x,v-eye.y)>135)continue;
      doors++;
      // At the threshold the avatar would cover a metre-scale doorway.
      // Anchor a short leader to its real position, clear of the sight cone.
      if(Math.hypot(a-px,b-py)<15){
        ctx.beginPath();ctx.moveTo(a,b);
        a=px+(px>W/2?-22:22);
        b=py+(Math.sin(heading)<0?18:-18);
        ctx.lineTo(a,b);line('#fff',3.8);line('#8b4306',1.8);
      }
      // A square amber doorway distinguishes a portal from a circular stop.
      ctx.fillStyle='#8b4306';ctx.fillRect(a-6,b-6,12,12);
      ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.strokeRect(a-6,b-6,12,12);
      ctx.beginPath();ctx.moveTo(a-2.4,b+3);ctx.lineTo(a-2.4,b-3);
      ctx.lineTo(a+2.4,b-3);ctx.lineTo(a+2.4,b+3);line('#fff',1.45);
    }
    const arc=Math.max(.27,Math.min(1.16,fov*Math.PI/360));
    ctx.beginPath();ctx.moveTo(px,py);ctx.arc(px,py,28,heading-arc,heading+arc);ctx.closePath();
    ctx.fillStyle='rgba(15,95,191,.60)';ctx.fill();line('#fff',1.35);
    circle(px,py,6.1,'#075cbd','#fff',2.45);
    // North marker and a horizontal scale in model metres.
    circle(16,16,11,'#f8fcfb','#153945',.7);
    ctx.fillStyle='#113f50';ctx.textAlign='center';ctx.font='bold 12px system-ui';
    ctx.fillText('N',16,20);
    const metres=[1,2,5,10,20,50,100,200,500].filter(n=>n*s<45).at(-1)||1;
    const edge=10+metres*s;
    ctx.beginPath();ctx.moveTo(10,H-13);ctx.lineTo(10,H-9);ctx.lineTo(edge,H-9);ctx.lineTo(edge,H-13);
    line('#123743',4.3);line('#fff',1.8);
    ctx.textAlign='left';ctx.font='600 12px system-ui';ctx.lineWidth=3.1;ctx.strokeStyle='#123743';ctx.fillStyle='#fff';
    ctx.strokeText(metres+' 米',9,H-17);ctx.fillText(metres+' 米',9,H-17);
    if(__QA__)canvas.mapState={px,py,heading,doors,scale:s,eye:[eye.x,eye.y],route:route?.id,stops:route?.stops.length||0};
  };
}
