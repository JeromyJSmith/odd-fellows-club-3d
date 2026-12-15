import {studies} from '../showcase/flat-to-3d/studies.js';
const $ = selector => document.querySelector(selector);
const {designer,showcase,exports:files} = document.body.dataset;
const viewer = new URL('./',new URL(designer,location.href));
const asset = name => new URL('previews/'+name+'.webp',import.meta.url).href;
const edit = camera => designer+'?camera='+camera;
const entries = [
  ['hall','Grand Hall','Floor 2',edit('great_hall_cove_interior')],
  ['gallery_seat','West Gallery','Floor 3 · Seated',edit('gallery_seat')],
  ['gallery_hall','Gallery from Below','Floor 2',edit('gallery_hall')],
  ['billiards','Billiards Lounge','Floor 2',viewer+'billiards.html',edit('billiards_photo')],
  ['sky_lounge_photo','Sky Lounge','Floor 3',edit('sky_lounge_photo')],
  ['pearl_landing','Pearl Stair Landing','Middle floor · F2',edit('pearl_landing')],
  ['west_switchback','West Switchback','F2 to F3 · Provisional',edit('west_switchback')],
  ['lift_landing','Alley Elevator','Ground · Middle · Top',edit('lift_landing')],
  ['upper_approach','Upper Floor Restrooms','F2 · Provisional',edit('upper_approach')],
  ['third_approach','Third Floor Restroom Area','F3 · Provisional',edit('third_approach')],
  ['map','Venue Map','Pearl & 16th',viewer+'map.html?view=hall',edit('se_corner')]
].map(([id,title,label,url,editor])=>({id,title,label,url,editor,category:'spaces',image:asset(id)}));

for (const [id,title,label] of [
  ['evening','Sundance Evening','Jan 21'],
  ['changeover','Changeover','Jan 22'],
  ['empty_shell','Empty Hall','Blank canvas'],
  ['staging_yard','Staging Yard','Equipment'],
  ['banquet_dinner','Banquet Dinner'],['cocktail_mixer','Cocktail Mixer'],
  ['dance_party','Dance Party'],['minimal_open_hall','Minimal Open Hall'],
  ['big_stage_minimal','Big Stage']
]) {
  const url = edit(id==='staging_yard'?'west_pallets':'stage_diag')+'&yard=1&preset='+id;
  entries.push({id,title,label:label || 'Review conflicts',url,category:'layouts',image:asset(id),conflict:!label});
}
for(const study of studies) entries.push({...study, category:'showcases',label:'Flat to 3D · '+study.number,editor:designer});
for (const [id,title,label] of [
  ['','Showcase Collection','All 12 experiences'],
  ['ferrow','Ferrow','Drafting'],['aerix','Aerix','Aerial'],
  ['kelingking','Kelingking','Descent'],['veloce','Veloce','Motion'],['lintel','Walk the Floor Plan','Lintel · Plan to gallery']
]) {
  entries.push({id:id||'hub',title,label,category:'showcases',url:showcase+(id?id+'/':''),
    image:id?asset(id):showcase+'photos/grand_hall_glass.jpg',editor:designer});
}
const plans = [['grand_hall','Grand Hall'],['billiards','Billiards Lounge'],['sky_lounge','Sky Lounge'],['exterior','Exterior']].map(([id,title])=>{
  const image=showcase+'blueprints/'+id+'_blueprint.svg';
  return {id,title,image,url:image,plan:true};
});
const icon = id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const views=$('#views'), input=$('input'), dialog=$('dialog'), content=$('#content');
const filters=[...document.querySelectorAll('[data-filter]')];
const toggles=[...document.querySelectorAll('.toggle button')];
const categoryName={spaces:'Space',layouts:'Layout',showcases:'Showcase'};
const stateKey = 'lodge-directory/'+viewer.pathname;
let state={filter:'all',query:'',list:false};
try {
  const previous=JSON.parse(sessionStorage.getItem(stateKey));
  if(previous && filters.some(b=>b.dataset.filter===previous.filter)) state=previous;
} catch { /* Storage can be disabled. Browsing still works. */ }
if(location.hash==='#studies') state={filter:'studies',query:'',list:false};
input.value=state.query;
function remember() {
  try {sessionStorage.setItem(stateKey,JSON.stringify(state))} catch {}
}
let filtered=[];
function render(){
  state.query=input.value;
  filtered=entries.filter(entry=>(state.filter==='all'||state.filter===entry.category||(state.filter==='studies'&&entry.number)) &&
    [entry.title,entry.label,entry.category].join(' ').toLowerCase().includes(state.query.trim().toLowerCase()));
  for(const b of filters)b.setAttribute('aria-pressed',String(state.filter===b.dataset.filter));
  toggles.forEach((b,i)=>b.setAttribute('aria-pressed',String(state.list===Boolean(i))));
  views.classList.toggle('list',state.list);
  views.classList.toggle('studies',state.filter==='studies');
  document.body.classList.toggle('study-index',state.filter==='studies');
  views.replaceChildren();
  $('#empty').hidden=filtered.length>0;
  filtered.forEach((entry,i)=>{
    const card=document.createElement('article');
    card.id='view-'+entry.id;
    card.innerHTML='<a class="photo" tabindex="-1" aria-hidden="true"><img alt=""></a>'+
      '<button class="look">'+icon('eye')+'</button>'+
      '<div class="info"><a><div><span class="meta"></span><h3></h3></div>'+icon('arrow')+'</a></div>';
    const image=card.querySelector('img');
    image.loading=i<3?'eager':'lazy';
    image.src=entry.image;
    image.onerror=()=>{image.hidden=true;card.querySelector('.photo').textContent='Preview unavailable'};
    for(const a of card.querySelectorAll('a'))a.href=entry.url;
    const button=card.querySelector('.look');
    button.title='Preview '+entry.title;
    button.ariaLabel=button.title;
    button.onclick=()=>preview(filtered,i);
    card.querySelector('h3').textContent=entry.title;
    card.querySelector('.meta').textContent=entry.number ? 'Study '+entry.number+'  /  07   ·   Flat to 3D' : categoryName[entry.category]+'  ·  '+entry.label;
    views.append(card);
  });
  remember();
}
filters.forEach(b=>b.onclick=()=>{
  state.filter=b.dataset.filter;
  if(state.filter==='studies'){ input.value=''; window.scrollTo(0,0); }
  if(location.hash==='#studies' || state.filter==='studies')
    history.replaceState(null,'',location.pathname+location.search+(state.filter==='studies'?'#studies':''));
  render();
});
toggles.forEach((b,i)=>b.onclick=()=>{state.list=Boolean(i);render()});
input.oninput=render;
$('#clear').onclick=()=>{input.value='';filters[0].click();input.focus()};
render();

// Returning from any room restores the part of the collection being sampled.
document.addEventListener('click',event=>{
  if(event.target.closest('a:not([download])')){state.top=scrollY;remember()}
});
if(document.referrer.startsWith(new URL('./',location.href).href) && state.top)
  requestAnimationFrame(()=>scrollTo(0,state.top));
window.addEventListener('hashchange',()=>{
  if(location.hash!=='#studies')return;
  state.filter='studies';state.list=false;input.value='';render();
  window.scrollTo(0,0);
});
state.top=0;
remember();

let advance;
function show(title,wide=false) {
  $('#dialog-title').textContent=title;
  dialog.classList.toggle('wide',wide);
  content.replaceChildren();
  advance=null;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
$('#close-dialog').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
});
dialog.onkeydown=e=>{
  if(advance && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();advance(e.key==='ArrowRight'?1:-1);
  }
};
function note(text) {
  const p=document.createElement('p');
  p.className='dialog-note';p.textContent=text;content.append(p);
}
function row(title,detail,href,download=false) {
  const a=document.createElement('a');
  a.className='row';a.href=href;
  if(download)a.download='';
  a.innerHTML='<span><strong></strong><small></small></span>'+icon(download?'down':'arrow');
  a.querySelector('strong').textContent=title;
  a.querySelector('small').textContent=detail;
  content.append(a);
}
function preview(items,i){
  const item=items[i];
  show(item.title,true);
  content.innerHTML='<div class="preview"><img></div><div class="buttons">'+
    '<button aria-label="Previous preview" class="round prev">'+icon('next')+'</button>'+
    '<span>'+(i+1)+' / '+items.length+'</span>'+
    '<button aria-label="Next preview" class="round next">'+icon('next')+'</button>'+
    '<a class="button dark"></a></div>';
  const pic=$('.preview img');
  pic.alt=item.title;
  pic.onerror=()=>{pic.hidden=true;$('.preview').textContent='Preview unavailable'};
  pic.src=item.image;
  $('.preview').classList.toggle('plan',!!item.plan);
  const open=$('.buttons a');
  open.href=item.url;
  open.textContent=item.plan?'Download SVG':item.category==='layouts'?'Edit layout':
    item.category==='showcases'?'Open showcase':item.id==='map'?'Open map':item.editor?'Open room':'Open in designer';
  if(item.plan)open.download='';
  if(item.editor){
    const editor=document.createElement('a');
    editor.className='button';editor.textContent=item.category==='showcases'?'Design a layout':'Open in designer';
    editor.href=item.editor;$('.buttons').append(editor);
  }
  if(item.description)note(item.description);
  if(item.conflict)note('This original layout has model conflicts. Open the issue list in the designer and edit a copy.');
  if(item.plan)note('Provisional model drawing. Verify dimensions at the venue.');
  advance=delta=>{
    preview(items,(i+delta+items.length)%items.length);
    $(delta>0?'.next':'.prev').focus({preventScroll:true});
  };
  $('.prev').onclick=()=>advance(-1);
  $('.next').onclick=()=>advance(1);
}
$('#plans').onclick=()=>preview(plans,0);
$('#files').onclick=()=>{
  show('Downloads');
  for(const [file,title] of [['unified.glb','Complete building · GLB'],['ar.usdz','Full model · USDZ'],['dollhouse.usdz','Cutaway · USDZ'],['unified.gltf','Building scene · glTF'],['unified.bin','Geometry for glTF · BIN']]){
    row(title,file.endsWith('bin')||file.endsWith('gltf')?'Keep the glTF and BIN files together.':'Portable 3D model',files+'odd_fellows_1543_pearl_'+file,true);
  }
  for(const key of ['evening','changeover'])row(entries.find(e=>e.id===key).title+' · JSON','Editable layout','./scenes/planning/'+key+'.json',true);
};
function copies(){
  const found=[];
  try {
    const dir=viewer.pathname;
    for(const [storage,prefix,kind] of [
      [sessionStorage,'lodge-index/'+dir,'draft'],
      ...[...new Set([new URL(designer,location.href).pathname,dir,dir+'index.html'])].map(path=>[localStorage,'lodge-planner-v2/'+path+'/','layout'])
    ]){
      for(const key of Object.keys(storage)){
        if(!key.startsWith(prefix))continue;
        const id=key.slice(prefix.length);
        if(!/^[\w-]+$/.test(id))continue;
        try{
          const raw=JSON.parse(storage.getItem(key));
          const layout=kind==='draft'?raw.layout:raw;
          const detail=(kind==='draft'?'This tab · '+new Date(raw.time).toLocaleString():'Saved locally · '+id.slice(0,8))+' · '+layout.items.length+' items';
          found.push({title:layout.title||layout.id||'Custom layout',detail,time:raw.time||0,
            url:designer+'#'+kind+'='+encodeURIComponent(id)});
        } catch { /* Ignore unrelated or malformed records. */ }
      }
    }
  }catch{return null}
  return found.sort((a,b)=>b.time-a.time);
}
$('#library').onclick=()=>{
  show('My layouts');
  const records=copies();
  if(!records)note('Browser storage is unavailable. You can still import and export JSON in the designer.');
  else if(!records.length)note('Use Save locally in the designer to keep a layout in this browser. Edits you bring back through Index also appear here until you close the tab.');
  else for(const item of records)row(item.title,item.detail,item.url);
  row('Open designer','Start with the building or import a layout.',designer);
};
window.addEventListener('pageshow',()=>{
  const last=copies()?.find(item=>item.time);
  $('#resume').hidden=!last;
  if(last){
    const a=document.createElement('a');
    a.href=last.url;
    a.textContent='Resume edits →';
    $('#resume').replaceChildren('Draft in this tab · '+last.title,a);
  }
});
