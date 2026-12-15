// The file:// edition always works by itself. A private loopback session from
// the project launcher enables on-demand Cycles frames for arbitrary angles.
export function detailViewer(panel,api){
  const {ic,H,note,engine,active,notify,info,focusCanvas,view}=api;
  const host=location.hostname==='127.0.0.1'&&location.protocol==='http:';
  const overlay=panel.querySelector('#spPolish'),bar=panel.querySelector('#spRender');
  const btn=panel.querySelector('[data-cmd="refine"]');
  let seq=0,live=false,working=false,id='',url='',since=0,connected=false;
  const showing=()=>working||!bar.hidden;
  const headers={'Content-Type':'application/json','X-Jiading-Viewer':'1'};
  const post=async(path,data={})=>{
    const r=await fetch('frame/'+path,{method:'POST',cache:'no-store',headers,body:JSON.stringify(data)});
    const result=await r.json();
    if(!r.ok)throw Error(result.message||'连接失败');
    return result;
  };
  async function beat(){
    if(!host)return;
    try{const d=await post('alive');live=d.ready===true}
    catch{live=false}
    sync();
  }
  function sync(){
    btn.setAttribute('aria-pressed',String(!overlay.hidden));
    panel.classList.toggle('sp-detail',!overlay.hidden);
    panel.classList.toggle('sp-rendering',working);
  }
  function connect(){
    if(!host||connected)return;
    connected=true;
    beat();setInterval(beat,13000);
    post('recall').then(({camera})=>{if(camera)api.remember(camera)}).catch(()=>{});
    window.addEventListener('pagehide',()=>{
      if(live)fetch('frame/bye',{method:'POST',headers,body:'{}',keepalive:true}).catch(()=>{});
    });
  }
  function discard(){
    if(!working&&bar.hidden)return;
    ++seq;
    if(id&&working&&live)post('cancel',{id}).catch(()=>{});
    id='';working=false;url='';overlay.style.opacity='1';overlay.hidden=true;overlay.removeAttribute('src');
    bar.hidden=true;bar.replaceChildren();sync();
  }
  function progress(text){
    if(!working)return;
    if(bar.hidden||!bar.querySelector('[data-note]')){
      bar.innerHTML=`<span role="status" data-note></span><button type="button" data-r="cancel">取消</button>`;
    }
    bar.querySelector('[data-note]').textContent=text;
    bar.hidden=false;
  }
  function unavailable(){
    if(!host&&globalThis.CAMPUS?.files){
      info('单文件沙盘','<p>你可以自由缩放、步行和查看内嵌图集。若要从当前角度重新渲染光影，请在配有 Blender 的完整项目中运行 <strong>打开三维校园.cmd</strong>。</p>');
    }else if(!host){
      info('在任意角度精细查看',`<p>请在项目文件夹中双击 <strong>打开三维校园.cmd</strong>。用它打开的沙盘可调用同目录的 Blender，按你选择的角度重新计算光照、反射和细小构件。</p><p>直接打开 HTML 也能自由缩放、进入室内和剖切。图集里可查看预先算好的光影。</p><a href="#gallery" class="action">查看图集 ${ic('right')}</a>`);
    }else info('本机渲染暂不可用','<p>没有连上这个项目的本机渲染进程。请从项目目录双击 <strong>打开三维校园.cmd</strong> 重新打开。当前页面仍可进行实时观察。</p>');
  }
  const delay=ms=>new Promise(done=>setTimeout(done,ms));
  async function open(){
    if(showing()){discard();return}
    if(host&&!live)await beat();
    if(!live){unavailable();return}
    const m=engine().mode;
    if(m.cut<90||m.isolate||m.clay){
      info('先回到完整场景','<p>水平剖切、单独显示和白模适用于实时检查。请先关闭这些选项，或点击下方按钮切回完整场景并计算光影。</p><button class="action" type="button" data-r="normal">恢复完整场景并计算</button>');return;
    }
    const t=++seq;working=true;since=performance.now();sync();
    try{
      await engine().idle();
      if(t!==seq||!active())return;
      const snapshot=engine().frame();snapshot.view=view();
      progress('正在准备本机精细查看…');
      const req=await post('make',snapshot);
      if(t!==seq){post('cancel',{id:req.id}).catch(()=>{});return}
      id=req.id;
      for(let i=0;i<1200&&t===seq;i++){
        await delay(i<20?370:760);
        if(t!==seq)return;
        const r=await post('state',{id});
        if(t!==seq)return;
        if(r.phase==='failed')throw Error(r.message||'Blender 计算未完成');
        if(r.phase==='canceled'){discard();return}
        if(r.phase==='done'){
          url='frame/result/'+id+'.jpg';
          overlay.src=url;await overlay.decode();
          if(t!==seq)return;
          working=false;overlay.hidden=false;sync();
          const seconds=((performance.now()-since)/1000).toFixed(1);
          bar.innerHTML=`<span role="status">精细光影 · ${seconds} 秒</span><button type="button" data-r="compare">按住对比</button><a href="${url}" download="嘉定校区-当前视角.jpg">${ic('download')}保存</a><button type="button" data-r="cancel" aria-label="回到实时沙盘" title="回到实时沙盘">${ic('x')}</button>`;
          return;
        }
        const seconds=Math.floor((performance.now()-since)/1000);
        progress(`${r.phase==='rendering'?'正在计算光影':'正在载入 Blender 场景'} · ${seconds} 秒`);
      }
      if(t===seq)throw Error('等待时间过长，请重试。');
    }catch(e){
      if(t!==seq)return;
      discard();
      info('无法完成本次精细查看',`<p>${H(e.message)}</p><p>当前实时视角已保留，可以调整角度后重试。</p>`);
    }
  }
  function compare(on){
    if(!url||working)return;
    overlay.style.opacity=on?'0':'1';
  }
  panel.addEventListener('click',e=>{
    const action=e.target.closest('button')?.dataset.r;
    if(action==='cancel'){discard();focusCanvas()}
    if(action==='normal'){
      note.close();engine().style({isolate:false,cut:165,clay:false});api.onChange();open();
    }
  });
  bar.addEventListener('pointerdown',e=>{
    const b=e.target.closest('[data-r="compare"]');if(!b)return;
    b.setPointerCapture(e.pointerId);compare(true);
  });
  for(const event of ['lostpointercapture','pointerup','pointercancel'])bar.addEventListener(event,()=>compare(false),true);
  window.addEventListener('blur',()=>compare(false));
  for(const event of ['keydown','keyup'])bar.addEventListener(event,e=>{
    if(!e.target.closest('[data-r="compare"]')||![' ','Enter'].includes(e.key))return;
    e.preventDefault();compare(event==='keydown');
  });
  return {connect,open,showing,sync,discard,idle(){},host,
    async remember(bookmark){
      if(host)return await post('bookmark',bookmark);
    }
  };
}
