// Standalone viewer only. Media arrive in small independent blocks. Consume
// each block as it is parsed: never build one giant JS string or data URL.
(()=>{
  const D=window.CAMPUS;
  const files=D.files=Object.create(null);
  const bar=document.getElementById('offline-progress');
  const label=document.getElementById('offline-count');
  let count=0;
  // A full album is larger than some browsers' private blob stores. The
  // source JPEGs stay in memory as bytes. Only the open images have URLs.
  // Thumbnails and the two campus maps are shared by the whole interface.
  const recent=new Map();
  function photo(name,data){
    let url=recent.get(name);
    if(url)recent.delete(name);
    else url=URL.createObjectURL(new Blob([data],{type:'image/jpeg'}));
    recent.set(name,url);
    if(recent.size>12){
      const [old,unused]=recent.entries().next().value;
      recent.delete(old);
      URL.revokeObjectURL(unused);
    }
    return url;
  }
  function bytes(text){
    if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(text);
    const raw=atob(text),result=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)result[i]=raw.charCodeAt(i);
    return result;
  }
  function receive(name,type){
    const call=document.currentScript;
    const part=call.previousElementSibling;
    if(!part||part.type!=='application/octet-stream'||files[name]){
      throw Error('离线资源不完整 '+name);
    }
    const raw=part.textContent;
    const data=type==='text/javascript'?raw:bytes(raw);
    if(name.startsWith('gallery/')&&name!=='gallery/001.jpg'&&name!=='gallery/002.jpg'){
      Object.defineProperty(files,name,{enumerable:true,get:()=>photo(name,data)});
    }else files[name]=URL.createObjectURL(new Blob([data],{type}));
    part.remove();
    call.remove();
    if(++count%8===0||count===bar.max){
      bar.value=count;
      label.textContent=Math.round(100*count/bar.max)+'%';
    }
  }
  function finish(compact){
    D.compact=compact;
    if(count!==bar.max||!files.index||!files.credits||!files['space.js']){
      throw Error('沙盘未完整载入');
    }
    for(const v of Object.values(D.views)){
      const id=String(v.id).padStart(3,'0')+'.jpg';
      v.hi=false;
      if(!('thumb/'+id in files)||((!compact||v.id<=2)&&!('gallery/'+id in files))){
        throw Error('缺少图集文件 '+id);
      }
    }
    document.getElementById('sheet').src=files['gallery/001.jpg'];
    const anchor=document.querySelector('[data-campus-index]');
    anchor.href=files.index;
    anchor.download='楼宇索引.csv';
    const notice=document.getElementById('offline-status');
    if(failed)return;
    notice.remove();
    document.documentElement.classList.remove('offline-starting');
    window.removeEventListener('error',failure);
    delete window.receiveCampus;
    delete window.finishCampus;
  }
  let failed=false;
  function failure(){
    failed=true;
    const note=document.getElementById('offline-label');
    note.textContent='文件没有完整载入，请重新复制后再打开。';
    bar.hidden=true;label.hidden=true;
  }
  window.addEventListener('error',failure);
  window.receiveCampus=receive;
  window.finishCampus=finish;
})();
