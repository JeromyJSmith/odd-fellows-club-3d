import {axes,layers,rooms,surfaces} from './cues.js';

const storageKey='odd-fellows.plan-walk.timing.v1';
const $=id=>document.getElementById(id);
const pct=x=>+(100*x).toFixed(2);
const options=values=>Object.entries(values).map(([id,label])=>`<option value="${id}">${label}</option>`).join('');
function label(key){
  if(key.startsWith('object/'))return key.split('/').at(-1).replaceAll('_',' ');
  if(layers[key])return layers[key];
  const [room,surface]=key.split('/');
  return rooms[room]+' · '+surfaces[surface];
}
const controls=`
<div class="cue-head"><h2>Timing</h2><output id="position"></output><button id="dismiss" aria-label="Close timing">×</button></div>
<div class="switch"><button id="geometry">Layers</button><button id="colors">Color</button></div>
<div id="layer-fields">
  <label>Layer<select id="layer">${options(layers)}</select></label>
</div>
<div id="color-fields" hidden>
  <div class="target-row">
    <label>Room<select id="room">${options(rooms)}</select></label>
    <label>Surface<select id="surface">${options(surfaces)}</select></label>
  </div>
  <button id="pick">Pick an object in the view</button>
</div>
<div class="target-description"><span id="target-info"></span><button id="group-select" hidden>Use group</button></div>
<div class="switch" id="modes">
  <button data-mode="auto">Auto</button><button data-mode="off"></button>
  <button data-mode="on"></button><button data-mode="timed">Timed</button>
</div>
<label class="axis-label">Sweep direction<select id="axis">${options(axes)}</select></label>
<div class="cue-steps">
${['start','end'].map((key,i)=>`<div>
  <label for="${key}">${i?'Finish':'Start'}</label>
  <input type="range" id="${key}" min="0" max="10000" step="1">
  <input aria-label="${key} percent" type="number" id="${key}-pct" min="0" max="100" step=".01">
  <button id="${key}-now" aria-label="Set ${key} here">Set here</button>
</div>`).join('')}
</div>
<div class="cue-actions"><button id="preview">Preview sweep</button><label><input id="pin" type="checkbox"> Pin view</label></div>
<label id="isolate"><input type="checkbox" id="others"> Keep unassigned surfaces in sketch</label>
<p id="hint"></p>
<div class="saved-head"><b id="count"></b><button id="compare">View original</button></div>
<div id="track-list"></div>
<div class="save-row"><small id="saved"></small><button id="undo">Undo</button><button id="reset">Reset all</button></div>`;

function valid(cue){
  return cue&&['off','on','timed'].includes(cue.mode)&&Object.hasOwn(axes,cue.axis)
    &&Number.isFinite(cue.start)&&Number.isFinite(cue.end)&&cue.start>=0&&cue.end<=1&&cue.start<=cue.end;
}

export function timingPanel(model,walk){
  const panel=$('editor'),button=$('timing'),history=[];
  let cues={},persist=true,original=false,pinned=null,selected='overhead',color=false,picking=false;
  let preview=null,draft,dragging=false;
  try{
    const data=JSON.parse(localStorage.getItem(storageKey)||'{}');
    for(const [key,cue] of Object.entries(data)){
      if(model.groups.has(key)&&valid(cue))cues[key]=cue;
    }
  }catch{persist=false}
  // A shared preview opens on the default track without replacing local edits.
  original=walk.previewOriginal && Object.keys(cues).length>0;

  function save(){
    try{
      localStorage.setItem(storageKey,JSON.stringify(cues));persist=true;
    }catch{persist=false}
  }
  function apply(){
    model.configure(original?{}:cues);
    button.textContent=!original&&Object.keys(cues).length?'Timing •':'Timing';
    if(!panel.hidden)sync();
  }
  function stopPreview(){
    if(!preview)return;
    cancelAnimationFrame(preview.frame);
    const start=preview.at;
    preview=null;
    model.configure(original?{}:cues);
    $('preview').textContent='Preview sweep';
    walk.seek(start);
  }
  function setPicking(active){
    picking=active;
    $('scene').classList.toggle('picking',active);
    $('pick').textContent=active?'Click a surface · Cancel':'Pick an object in the view';
    $('pick').setAttribute('aria-pressed',active);
  }
  function select(key){
    stopPreview();setPicking(false);
    selected=key;color=key.includes('/');
    if(!color)$('layer').value=key;
    else if(key.startsWith('object/')){
      const {room,surface}=model.groups.get(key).object;
      $('room').value=room;
      $('surface').value=surface;
    }else{
      const [room,surface]=key.split('/');
      $('room').value=room;$('surface').value=surface;
    }
    const start=Math.min(.95,Math.round(walk.now()*10000)/10000);
    draft={mode:'auto',axis:color?'x':'-z',start,end:Math.round(start*10000+500)/10000,...cues[key]};
    sync();
  }
  function change(next){
    stopPreview();
    walk.pause();
    if(!dragging)history.push(cues);
    if(history.length>100)history.shift();
    cues=next;original=false;
    save();apply();
  }
  function edit(fields){
    draft={...draft,...fields};
    const next={...cues};
    if(draft.mode==='auto')delete next[selected];
    else next[selected]=draft;
    change(next);
  }
  function setPoint(key,value){
    if(!Number.isFinite(value))return;
    const t=Math.max(0,Math.min(1,Math.round(value*10000)/10000));
    const range={start:draft.start,end:draft.end,[key]:t};
    if(range.start>range.end)range[key==='start'?'end':'start']=t;
    edit({...range,mode:'timed'});
  }
  function sync(){
    const key=selected, target=model.groups.get(key), count=Object.keys(cues).length;
    $('layer-fields').hidden=color;$('color-fields').hidden=!color;
    $('geometry').setAttribute('aria-pressed',!color);$('colors').setAttribute('aria-pressed',color);
    $('group-select').hidden=!key.startsWith('object/');
    $('isolate').hidden=!color||key==='all/all';
    $('others').checked=cues['all/all']?.mode==='off';
    $('others').disabled=!!cues['all/all']&&!$('others').checked;
    $('target-info').textContent=(key.startsWith('object/')?label(key)+' · ':'')+
      (target?target.count+' '+(target.count===1?'mesh':'meshes'):'No matching surfaces');
    $('modes').querySelector('[data-mode=off]').textContent=color?'Sketch':'Hide';
    $('modes').querySelector('[data-mode=on]').textContent=color?'Color':'Show';
    for(const el of $('modes').children)el.setAttribute('aria-pressed',el.dataset.mode===draft.mode);
    for(const id of ['start','end']){
      $(id).value=Math.round(draft[id]*10000);
      if(document.activeElement!==$(id+'-pct'))$(id+'-pct').value=pct(draft[id]);
    }
    $('axis').value=draft.axis;
    const progress=$('progress');
    progress.classList.toggle('marked',draft.mode==='timed'&&!original);
    progress.style.setProperty('--from',pct(draft.start)+'%');
    progress.style.setProperty('--to',pct(draft.end)+'%');
    for(const el of panel.querySelectorAll('#modes button, .cue-steps input, .cue-steps button, #axis'))el.disabled=!target;
    $('preview').disabled=!target||draft.start===draft.end;
    $('hint').textContent=original?'Original walk. Switch back or edit to use your timing.':
      !target?'Choose another room or surface.':
      draft.mode==='timed'?(draft.start===draft.end?'Instant change. Move Finish later for a sweep.':'The orange bar marks this sweep. Set here uses the walk percentage.'):
      draft.mode==='auto'?'Scrub the walk, then set Start and Finish in %. Specific settings override groups.':
      (color?'This surface stays in '+(draft.mode==='off'?'sketch':'color'):'This layer stays '+(draft.mode==='off'?'hidden':'visible'))+' throughout the walk.';
    $('count').textContent='My cues · '+count;
    $('compare').textContent=original?'My timing':'View original';
    $('compare').disabled=$('reset').disabled=!count;
    $('undo').disabled=!history.length;
    $('saved').textContent=persist?(count?'Saved in this browser':'Original timing'):'This tab only';
    const rows=Object.entries(cues).map(([id,cue])=>{
      const row=document.createElement('button'),name=document.createElement('span'),when=document.createElement('span');
      row.className='track';
      row.setAttribute('aria-pressed',id===selected);
      name.textContent=label(id);
      const states=id.includes('/')?{on:'Color',off:'Sketch'}:{on:'Show',off:'Hide'};
      when.textContent=states[cue.mode]??(pct(cue.start)+'–'+pct(cue.end)+'%');
      row.append(name,when);row.onclick=()=>select(id);
      return row;
    });
    $('track-list').replaceChildren(...rows);
  }

  function toggle(){
    walk.pause();
    const open=panel.hidden;
    if(open){
      panel.innerHTML=controls;
      panel.hidden=false;
      wire();select(selected);
    }else{
      stopPreview();setPicking(false);
      pinned=null;
      $('progress').classList.remove('marked');
      panel.hidden=true;panel.replaceChildren();
      button.focus();
    }
    button.setAttribute('aria-expanded',open);
    walk.resize();
  }
  function wire(){
    $('dismiss').onclick=toggle;
    $('geometry').onclick=()=>select($('layer').value);
    $('layer').onchange=e=>select(e.target.value);
    $('colors').onclick=$('room').onchange=$('surface').onchange=()=>select($('room').value+'/'+$('surface').value);
    $('group-select').onclick=()=>select($('room').value+'/'+$('surface').value);
    $('others').onchange=e=>{
      const next={...cues};
      if(e.target.checked)next['all/all']={mode:'off',axis:'x',start:0,end:1};
      else delete next['all/all'];
      change(next);
    };
    $('pick').onclick=()=>{stopPreview();walk.pause();setPicking(!picking)};
    $('modes').onclick=e=>{if(e.target.dataset.mode)edit({mode:e.target.dataset.mode})};
    $('axis').onchange=e=>edit({axis:e.target.value,mode:'timed'});
    for(const id of ['start','end']){
      $(id).onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);history.push(cues);dragging=true};
      $(id).onlostpointercapture=()=>{dragging=false};
      $(id).oninput=e=>setPoint(id,+e.target.value/10000);
      $(id+'-pct').onchange=e=>{setPoint(id,e.target.valueAsNumber/100);e.target.value=pct(draft[id])};
      $(id+'-now').onclick=()=>setPoint(id,walk.now());
    }
    $('pin').onchange=e=>{stopPreview();walk.pause();pinned=e.target.checked?walk.now():null};
    $('preview').onclick=()=>{
      if(preview){stopPreview();return}
      walk.pause();
      model.configure({...cues,[selected]:{...draft,mode:'timed'}});
      const at=walk.now(),start=performance.now();
      preview={at};
      $('preview').textContent='Stop preview';
      function tick(now){
        const t=Math.max(0,Math.min(1,(now-start)/4300));
        walk.seek(draft.start+(draft.end-draft.start)*t);
        if(t<1)preview.frame=requestAnimationFrame(tick);
        else stopPreview();
      }
      preview.frame=requestAnimationFrame(tick);
    };
    $('compare').onclick=()=>{stopPreview();walk.pause();original=!original;apply()};
    $('reset').onclick=()=>{change({});select(selected)};
    $('undo').onclick=()=>{
      stopPreview();walk.pause();
      cues=history.pop();original=false;save();apply();select(selected);
    };
  }
  button.onclick=toggle;
  $('gl').addEventListener('click',e=>{
    if(!picking)return;
    const record=model.pick(e);
    if(!record){$('hint').textContent='No object here. Click a visible surface.';return}
    $('room').value=record.room;
    $('surface').value=record.surface;
    select(record.id);
  });
  addEventListener('keydown',e=>{
    if(e.key!=='Escape'||panel.hidden)return;
    if(preview)stopPreview();
    else if(picking)setPicking(false);
    else toggle();
  });
  // Direct navigation always takes priority over a preview.
  for(const event of ['pointerdown','wheel','keydown']){
    addEventListener(event,e=>{
      if(preview&&!panel.contains(e.target))stopPreview();
    },true);
  }
  apply();
  return {
    open(key){
      if(panel.hidden)toggle();
      select(key);
    },
    cameraTime:t=>pinned??preview?.at??t,
    update(t){
      if(panel.hidden)return;
      $('position').textContent=pct(t).toFixed(2)+'%';
    }
  };
}
