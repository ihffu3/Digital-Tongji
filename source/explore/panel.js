export function setup(panel,{D,H,ic}){
  const groups=new Map();
  for(const p of Object.values(D.places)){
    const k=p.reg?p.group:'广场、河道与校园景观';
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(p);
  }
  const options=[...groups].map(([g,spots])=>`<optgroup label="${H(g)}">${spots.filter(p=>p.id!=='overview').map(p=>`<option value="${H(p.id)}">${H(p.name)}</option>`).join('')}</optgroup>`).join('');
  const btn=(id,svg,name,extra='')=>`<button type="button" data-cmd="${id}" title="${name}" aria-label="${name}" ${extra}>${ic(svg)}</button>`;
  const tick=(k,t,yes=false)=>`<label class="sp-check"><input type="checkbox" data-opt="${k}"${yes?' checked':''}><span>${t}</span></label>`;
  panel.innerHTML=`
    <div class="sp-window">
      <canvas id="spScene" tabindex="0" aria-label="嘉定校区三维沙盘" aria-describedby="spTip"></canvas>
      <img id="spPolish" alt="Blender 按当前视角渲染的静帧" draggable="false" hidden>
      <div id="spNames"></div>
      <div id="spHint" hidden></div>
      <div id="spTop">
        <div class="sp-search">
          <label class="sp-place">${ic('pin')}<span class="screen">定位楼宇或景观</span>
            <select id="spPlace"><option value="overview">全校鸟瞰</option>${options}</select>${ic('down')}
          </label>
          ${btn('browse','search','搜索地点与视角（/）')}
        </div>
        <div class="sp-options">
          <div class="sp-look" role="group" aria-label="光照与材质">
            <button data-tone="sun" aria-pressed="true">日景</button><button data-tone="gold" aria-pressed="false">斜阳</button><button data-tone="night" aria-pressed="false">暮色</button><button data-tone="clay" aria-pressed="false">白模</button>
          </div>
          <div class="sp-look sp-layers" role="group" aria-label="显示设置">
            ${btn('names','label','显示地名','aria-pressed="true"')}
            ${btn('settings','layers','图层与剖切','aria-expanded="false" aria-controls="spSettings"')}
            ${btn('full','expand','全屏观察（H）','aria-pressed="false"')}
          </div>
        </div>
      </div>
      <div class="sp-palette">
        <button id="spNorth" data-cmd="north" title="正北向上" aria-label="正北向上"><span>N</span>${ic('north')}</button>
        <div class="sp-vertical" role="group" aria-label="调整视角">
          ${btn('plus','plus','放大') + btn('minus','minus','缩小')}
          ${btn('top','box','切换俯视或斜视') + btn('reset','fit','回到全校（Home）')}
        </div>
        ${btn('help','book','操作与精度说明（?）')}
      </div>
      <div id="spInfo" hidden></div>
      <div id="spTrail" role="group" aria-label="步行探索">
        <div><button type="button" data-cmd="starts" aria-haspopup="dialog" title="选择步行起点（R）">${ic('pin')}换起点${ic('down')}</button><span id="spPace" title="本段累计步行距离"></span></div>
        <button type="button" id="spDoor" data-cmd="door" hidden></button>
        <section id="spRoute" aria-label="步行路线" hidden>
          <div class="sp-leg-distance">
            <button type="button" data-travel="face" title="面朝前进方向" aria-label="面朝前进方向">${ic('way')}</button>
            <button type="button" data-travel="photo" aria-haspopup="dialog">
              <span><strong class="sp-where"></strong>${ic('photo')}</span>
              <small class="sp-distance"></small>
            </button>
            <button type="button" data-travel="off" title="收起路线，继续手动步行" aria-label="收起路线，继续手动步行">${ic('x')}</button>
          </div>
          <div class="sp-leg-actions">
            <button type="button" data-travel="list" aria-haspopup="dialog" title="选择路线和站点">路线</button>
            <button type="button" data-travel="prev">${ic('left')}</button>
            <button type="button" data-travel="follow">走到下站</button>
            <button type="button" data-travel="next">${ic('right')}</button>
          </div>
          <span class="sp-fraction" aria-hidden="true"></span>
        </section>
      </div>
      <button id="spMini" type="button" aria-expanded="true" aria-label="收起步行小地图" title="正北向上，点击收起小地图">
        <canvas width="400" height="308" aria-hidden="true"></canvas>
        <span class="sp-mini-fold">${ic('down')}</span>
        <span class="sp-mini-open">${ic('map')}小地图</span>
      </button>
      <div id="spPad" role="group" aria-label="步行方向，拖动摇杆移动">
        ${[['up',0,1,'前进'],['left',-1,0,'左移'],['right',1,0,'右移'],['down',0,-1,'后退']].map(([i,x,y,t])=>`<button type="button" data-heading="${x},${y}" aria-label="${t}">${ic(i)}</button>`).join('')}
        <span class="sp-thumbstick" aria-hidden="true"></span>
      </div>
      <div id="spMetrics"><span id="spBar"></span><span class="sp-mark">© OpenStreetMap contributors</span></div>
      <div id="spTip"><span class="sp-desk">拖动旋转　右键平移　滚轮缩放　双击拉近</span><span class="sp-touch">单指转动　双指缩放　双击拉近</span><span class="screen">按 G 步行，再按 G 返回。按 R 选择步行起点。方向键旋转，Shift 加方向键平移，加减号缩放，Home 回全校。按问号查看帮助。</span></div>
      <div id="spDock" role="group" aria-label="观察方式">
        <button type="button" data-cmd="orbit" aria-pressed="true" title="围绕目标旋转">${ic('orbit')}环绕</button>
        <button type="button" data-cmd="walk" aria-pressed="false" title="自由观察（F），可用 WASD 移动">${ic('walk')}自由</button>
        <button type="button" data-cmd="foot" aria-pressed="false" title="步行或返回原视角（G）">${ic('foot')}步行</button>
        <span class="sp-divider"></span>
        <button type="button" data-cmd="refine" title="使用本机 Blender 查看当前角度的光影">${ic('sparkle')}精细查看</button>
        ${btn('hide','hide','隐藏界面（空格）')}
      </div>
      <div id="spProgress" role="status" hidden></div>
      <div id="spToast" role="status" hidden></div>
      <div id="spRender" hidden></div>
      <div id="spTape" hidden>
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><line/><circle r="4"/><circle r="4"/></svg>
        <div><span></span>${btn('undo','x','结束测距或选点')}</div>
      </div>
      <aside id="spSettings" aria-labelledby="spSettingsTitle" hidden>
        <div class="sp-help-title"><h2 id="spSettingsTitle">图层与剖切</h2>${btn('unsets','x','关闭视图设置')}</div>
        <div class="sp-grid">
          ${tick('trees','树木与草地',true)}${tick('people','人物',true)}
          ${tick('city','校外街区')}${tick('tint','突出选中楼宇')}
          ${tick('isolate','单独显示选中楼宇')}${tick('train','磁浮样车')}
        </div>
        <div class="sp-adjust" id="spLighting">
          <div><label for="spSun">太阳方位</label><output id="spBearing" for="spSun">西南</output></div>
          <input type="range" id="spSun" aria-label="太阳方位，正北为零度，顺时针" min="0" max="359" value="193" step="1">
          <div><label for="spAltitude">太阳高度角</label><output id="spElevation" for="spAltitude">38°</output></div>
          <input type="range" id="spAltitude" aria-label="太阳高度角，距地平线的角度" min="3" max="87" value="38" step="1">
        </div>
        <div class="sp-adjust" id="spCut">
          <div>${tick('slice','水平剖切')}<output id="spCutLevel" for="spPlane">未开启</output></div>
          <input type="range" id="spPlane" aria-label="剖切面高度，米" min="-5.4" max="78" value="20" step="0.1" disabled>
        </div>
        <div class="sp-adjust" id="spArch" hidden>
          <div><label for="spRoof">泳馆屋盖开度</label><output id="spRoofLevel" for="spRoof">0%</output></div>
          <input type="range" id="spRoof" aria-label="泳馆屋盖开度，百分比" min="0" max="100" value="0" step="1">
        </div>
        <label class="sp-tier"><span>画质</span><select id="spQuality"><option value="auto">自动</option><option value="fine">高清</option><option value="fast">流畅</option></select></label>
        <div class="sp-adjust" id="spLens" hidden>
          <div><label for="spIris">背景虚化</label><output id="spBlur" for="spIris">48%</output></div>
          <input type="range" id="spIris" aria-label="景深虚化强度，百分比" min="1" max="100" value="48" step="1">
        </div>
        <div class="sp-ops">
          <button type="button" data-cmd="dof" title="点选模型表面，保留焦平面细节（B）">${ic('view')}点选对焦</button>
          <button type="button" data-cmd="deep" title="关闭景深虚化">${ic('fit')}全景清晰</button>
          <button type="button" data-cmd="step">${ic('foot')}选点步行</button>
          <button type="button" data-cmd="starts" aria-haspopup="dialog">${ic('pin')}步行起点</button>
          <button type="button" data-cmd="ground">${ic('pin')}到此处平视</button>
          <button type="button" data-cmd="tape">${ic('move')}测量模型</button>
          <button type="button" data-cmd="save">${ic('bookm')}记住视角</button>
          <button type="button" data-cmd="open">${ic('view')}上次保存</button>
          <button type="button" data-cmd="share">${ic('link')}复制视角链接</button>
        </div>
        <p>自动画质会在停止操作后补全近景。尺寸依据模型估算。</p>
      </aside>
      ${btn('show','view','显示界面（空格）','id="spUnhide" hidden')}
      <div class="sp-loading" id="spStatus" role="status"><span class="sp-signal"></span><p>正在载入三维校园</p></div>
    </div>
    <dialog id="spTrails" aria-labelledby="spTrailsTitle" aria-describedby="spTrailsHint">
      <div class="sp-help-title"><h2 id="spTrailsTitle">选择步行起点</h2>${btn('cancelStarts','x','关闭步行起点','autofocus')}</div>
      <div id="spTrailTabs" role="group" aria-label="按类型筛选起点">
        ${['全部','室外','入口','楼梯','室内'].map((name,i)=>`<button type="button" data-section-id="${i?i-1:'all'}" aria-pressed="${!i}">${name}</button>`).join('')}
        <button type="button" data-section-id="routes" aria-pressed="false">路线</button>
      </div>
      <div id="spTrailBody">
        <p id="spTrailsHint">选择一处出发，或在沙盘上点选地面。室内按公开图像推绘，门口按钮可切换内外视角。</p>
        <button type="button" data-cmd="step">${ic('foot')}在沙盘上选点</button>
        <div id="spStops"></div>
        <div id="spRoutes" hidden></div>
      </div>
    </dialog>
    <dialog id="spHelp" aria-labelledby="spHelpTitle">
      <div class="sp-help-title"><h2 id="spHelpTitle">如何看细节</h2>${btn('close','x','关闭帮助')}</div>
      <p>在「选择视角」里打开一处实景对应的模型。可试试蝴蝶桥 026、图书馆电子阅览 144、游泳馆 202 和梦想嘉园 351。</p>
      <dl>
        <dt>环绕</dt><dd>拖动旋转，右键拖动平移。把指针移到想看的地方滚动滚轮，或双击拉近。触屏可用双指缩放、平移。</dd>
        <dt>步行</dt><dd>按 G 落到附近地面。全校鸟瞰从南门出发，再按 G 返回。WASD 行走，拖动转头，滚轮变焦。触屏可同时拖动左侧摇杆和右侧画面。按住 Shift 加速，C 慢行。按 R 换起点，出现进出提示时按回车切换。距离按模型水平位移累计，换起点后重新计数。</dd>
        <dt>路线</dt><dd>按 R 选择「路线」，选中一站后可自行探索。按 P 或点「走到下站」沿路前行，再按一次暂停。拖动画面也能停下。左右箭头可直接切换站点，点站号换路线或反向出发。距离和路线只在模型内有效。</dd>
        <dt>自由</dt><dd>按 F 切换。拖动转头，滚轮改变视野。W、A、S、D 移动，Q 降低，E 升高。移动速度随观察距离变化，与环绕相同。按住 C 降为十分之一速度，按住 Shift 加速。可穿过墙体。</dd>
        <dt>键盘</dt><dd>点一下画面，用方向键转动，Shift 加方向键平移，加减键缩放，Enter 对焦到中心。</dd>
        <dt>景深</dt><dd>按 B 再点选模型表面，或按回车对焦中心。图层中可调虚化强度，按 B 恢复清晰。离开构图后暂时停用，切换视角时重置。</dd>
        <dt>常用</dt><dd>按 / 查找地点和机位，空格隐藏界面，H 全屏，Home 回到全校。按 Esc 退出当前工具。</dd>
        <dt>图层</dt><dd>点击右上叠层图标，可调阳光方向、隐藏树木、水平剖切或测量模型。选中体育中心还能推开泳馆屋盖。</dd>
        <dt>精细查看</dt><dd>从项目文件夹双击「打开三维校园.cmd」。选好视角后点击「精细查看」，本机会按当前构图计算材质和光影。再次拖动即可继续转动。</dd>
      </dl>
      <p>三维模型依据卫星影像、校方资料和公开照片重建，部分高度、立面与室内布局含推测。比例尺取自观察中心，剖切面未封口，测量值仅供浏览。</p>
    </dialog>
    <dialog id="spNote" aria-labelledby="spNoteTitle"><div class="sp-help-title"><h2 id="spNoteTitle">精细查看</h2>${btn('dismiss','x','关闭提示')}</div><div id="spMessage"></div></dialog>`;
  return btn;
}
