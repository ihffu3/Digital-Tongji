// Outdoor routes use the north-up orthographic camera. For stairs, plot
// actual changes in foot level against horizontal distance along the path.
import {contours} from './contours.js';
import {preview} from './views.js';

const w=360,h=234;
const fix=v=>+v.toFixed(2);
const number=d=>d.toFixed(1).replace(/\.0$/,'');
const pair=p=>p.map(fix).join(',');
const dot=(xy,r,attr='')=>`<circle cx="${fix(xy[0])}" cy="${fix(xy[1])}" r="${r}" ${attr}/>`;

function chart(r){
  const rises=contours[r.id];
  const z0=r.pts[0][2],end=r.pts.at(-1)[2],diff=Math.abs(end-z0);
  const x=s=>42+s/r.length*(w-67);
  const y=z=>h-36-(z-Math.min(z0,end))*(h-74)/diff;
  const pos=(s,z)=>[x(s),y(z)];
  const dots=r.stops.map(s=>pos(s.at,r.pts[s.i][2]));
  let d='M'+pair(dots[0]);
  const source=r.backward?r.pts.at(-1)[2]:z0;
  for(let i=0;i<rises.length;i++){
    const k=r.backward?rises.length-i-1:i;
    const [at,to]=rises[k];
    d+='H'+fix(x(r.backward?r.length-at:at))+'V'+fix(y(r.backward?(k?rises[k-1][1]:source):to));
  }
  d+='H'+x(r.length);
  const area=d+`V${h-36}H42Z`;
  const grid=[0,.5,1].map(t=>{
    const z=Math.min(z0,end)+diff*t;
    return `<path d="M42 ${fix(y(z))}H${w-20}" stroke="#c6d9d9" stroke-dasharray="3 3"/>
      <text x="36" y="${fix(y(z))+4}" text-anchor="end">${number(z-z0)}</text>`;
  }).join('');
  const diffLabel=(end>z0?'升高':'下降')+number(diff)+' 米';
  const label=rises.length+' 级台阶 · '+diffLabel;
  const background=`<rect width="100%" height="100%" fill="#eef5f4"/>
    <g fill="#344e5a" font-size="12">
      ${grid}<text x="12" y="19">相对起点高度（米）</text>
      <text x="42" y="${h-10}">0</text>
      <text x="${w-19}" y="${h-10}" text-anchor="end">水平距离 ${number(r.length)} 米</text>
    </g>
    <path d="${area}" fill="#b9dfd6" fill-opacity=".83"/>`;
  return {dots,d,background,label};
}
function plan(r,view,src){
  const xs=r.pts.map(a=>a[0]),ys=r.pts.map(a=>a[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((w-68)/(x1-x0),(h-48)/(y1-y0));
  const to=([x,y])=>[w*.5+(x-(x0+x1)*.5)*s,h*.5-(y-(y0+y1)*.5)*s];
  const [cx,cy]=to(view.eye),wide=s*view.ortho,high=wide/view.ratio;
  const [X,Y]=[cx-wide*.5,cy-high*.5];
  const length=s>1.3?20:s>.54?50:100;
  const dots=r.stops.map(p=>to(r.pts[p.i]));
  const d='M'+r.pts.map(p=>pair(to(p))).join('L');
  const scale=fix(length*s);
  const background=`<image x="${fix(X)}" y="${fix(Y)}" width="${fix(wide)}" height="${fix(high)}" preserveAspectRatio="none" href="${src}"/>
    <rect width="100%" height="100%" fill="#06263c" opacity=".17"/>
    <g fill="#fff" font-size="12" font-weight="700" style="paint-order:stroke" stroke-width="2.2" stroke="#173645">
      <path d="M333 35l7-22 7 22-7-4Z"/><text x="340" y="50" text-anchor="middle">北</text>
      <text x="14" y="${h-21}">${length} 米</text>
    </g>
    <path d="M14 ${h-18}v5h${scale}v-5" stroke="#173645" stroke-width="5" fill="none"/>
    <path d="M14 ${h-18}v5h${scale}v-5" stroke="#fff" stroke-width="2.3" fill="none"/>`;
  return {dots,d,background,label:'正北总平面 · 模型内路线'};
}

export function routePlot(box,r,{V,photoURL,openImage},initial){
  const {dots,d,background,label}=r.inside?chart(r):plan(r,V[2],photoURL(2));
  const n=r.stops.length;
  const figure=box.querySelector('.sp-course-figure');
  figure.innerHTML=`<figcaption>${label}</figcaption>
    <svg class="sp-course-plot" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
      ${background}
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="${d}" stroke="white" stroke-width="${r.inside?5:7}"/>
        <path d="${d}" stroke="#005f53" stroke-width="${r.inside?2:3.7}"/>
      </g>
      <g stroke="#005448" stroke-width="2" fill="white">${dots.map((p,i)=>dot(p,i&&i<n-1?3.5:6)).join('')}</g>
      <g class="sp-at-stop">${dot([0,0],9,'fill="#d95a20" stroke="#fff" stroke-width="2.4"')}${dot([0,0],2.8,'fill="#fff"')}</g>
    </svg>
    <button type="button" class="sp-route-photo">
      <img alt="" decoding="async"><span><small></small><strong></strong></span>
    </button>`;
  const target=figure.querySelector('.sp-at-stop');
  const button=figure.querySelector('button');
  let selected;
  function show(i){
    if(i===selected||!r.stops[i])return;
    selected=i;
    const stop=r.stops[i],id=stop.view;
    target.setAttribute('transform','translate('+pair(dots[i])+')');
    button.querySelector('img').src=preview(id);
    button.querySelector('small').textContent='第 '+(i+1)+' 站 · 相关机位 '+String(id).padStart(3,'0');
    button.querySelector('strong').textContent=stop.name;
    button.title='查看机位 '+id+' · '+V[id].title;
  }
  button.addEventListener('click',()=>{
    const id=r.stops[selected].view;
    openImage(id,'views',V[id].site);
  });
  const follow=e=>show(+e.target.closest('[data-station]')?.dataset.station);
  const stations=box.querySelector('.sp-legs');
  stations.addEventListener('focusin',follow);
  stations.addEventListener('pointerover',follow);
  show(initial??0);
}
