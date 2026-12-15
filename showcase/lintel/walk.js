import {streetContext,streetView,streetWindows} from './street.js';
import {buildCues} from './cues.js';
import {timingPanel} from './timing-panel.js';
import * as T from 'three';
import {loadImaginariumBuilding,resolveBase,designerUrl} from '../shared/showcase_core.js';
import {arrival} from '../../arrival.js';
import {planRenderer} from './ink.js';
import {annotate} from './sheet.js';

// Scroll position is the playhead. A restored offset can skip the opening.
history.scrollRestoration='manual';
const $=id=>document.getElementById(id);
const root=resolveBase().root;
document.querySelector('.venue-index').href=root+'index.html';
document.querySelector('.studies').href=root+'index.html#studies';
document.querySelector('.designer').href=designerUrl();
const scene=new T.Scene(), camera=new T.PerspectiveCamera();
const renderer=new T.WebGLRenderer({canvas:$('gl'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const b=await loadImaginariumBuilding(scene,{mood:'studio',requireComplete:true}).catch(err=>{
  $('loading').textContent='A building component failed to load. Reload to try again.';
  throw err;
});
scene.fog=null;
const {hemi,sun}=b.lights;
sun.position.set(26,32,19);
sun.shadow.bias=-.00012;
sun.shadow.normalBias=.022;
sun.intensity=2.3;
hemi.intensity=1.45;
hemi.groundColor.set(0xc4a484);
for(const [x,y,z,power,range] of [[0,3.5,13,16,7],[0,5.6,7,12,8],[1.5,7.1,2,7,7],
   [2,9,-5,66,13],[2,9,-11,64,13],[-6.8,10.8,-2,6,7]]){
  const light=new T.PointLight(0xffdfae,power,range);
  light.position.set(x,y,z);scene.add(light);
}
scene.updateMatrixWorld(true);
const doors=['l','r'].map((side,i)=>{
  const pivot=new T.Group();
  pivot.position.set(i?.88:-.88,0,13.22);
  b.groups.f1.add(pivot);
  for(const item of ['leaf','glass_lower','glass_upper','hardware']){
    pivot.attach(b.exterior.getObjectByName('entrance_door_'+item+'_'+side));
  }
  return pivot;
});
// The loader supplies metre-based UVs. Keep the full oak plank width here.
// Adjust UVs without cloning a texture that may still be loading.
b.root.traverse(o=>{
  if(!o.isMesh || !o.material.map || !/floor_main|floor_oak/.test(o.name))return;
  const {x,y}=o.material.map.repeat;
  const uv=o.geometry.getAttribute('uv');
  if(!uv)return;
  const adjusted=uv.clone();
  for(let i=0;i<uv.count;i++)adjusted.setXY(i,uv.getX(i)/x,uv.getY(i)/y);
  o.geometry.setAttribute('uv',adjusted);
});
const ground=new T.Mesh(new T.PlaneGeometry(125,125),new T.ShadowMaterial({opacity:.21}));
ground.material.depthWrite=true;
ground.rotation.x=-Math.PI/2;
ground.position.y=-.45;
ground.receiveShadow=true;
const street=streetContext(),lightWindows=streetWindows(b.exterior);
scene.add(ground,street);
const cues=buildCues(b.root,camera,renderer.domElement);
const render=planRenderer(renderer,scene,b,camera,cues,street);
const curve=offset=>new T.CatmullRomCurve3(arrival.slice(2).map(p=>new T.Vector3(...p.slice(offset,offset+3))));
const path=curve(0), gaze=curve(3);
path.arcLengthDivisions=4096;
const lerp=T.MathUtils.lerp;
const ramp=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
const clamp=x=>T.MathUtils.clamp(x,0,1);
const eye=new T.Vector3(),look=new T.Vector3();
const chapters=[
  [0,'Plan','Middle floor','A–102   /   MODEL DIMENSIONS'],
  [.164,'Rise','Walls in section','02   /   VERTICAL CUT'],
  [.229,'Pearl St','Pearl Street','03   /   SOUTH ELEVATION'],
  [.512,'Stair','The public stair','04   /   GROUND TO MIDDLE'],
  [.65,'Hall','Grand Hall','05   /   MIDDLE FLOOR'],
  [.71,'Dais','North dais','06   /   STAGE END'],
  [.90,'West stair','West stair','07   /   GALLERY ACCESS'],
  [1,'Gallery','West gallery','08   /   TOP FLOOR']
];
for(const [p,label] of chapters){
  const button=document.createElement('button');
  button.textContent=label;
  button.onclick=()=>jump(p);
  $('chapters').append(button);
}
function draw(t){
  const p=editor.cameraTime(t);
  const wide=camera.aspect>1.08;
  const height=lerp(5.5,16.6,ramp(.052,.239,p));
  const flat=ramp(.014,.245,p);
  // Start the wash as the crown clears the section. The return orbit
  // waits for the last lit window. Keep the slow approach independent.
  const {side,orbit,pan,lift}=streetView(p,camera.aspect);
  const approach=ramp(.429,.470,p);
  street.visible=ground.visible=p>=.22;
  const windows=lightWindows(p);
  const initial=wide?Math.max(27.6,47/camera.aspect):Math.max(53,24/camera.aspect);
  const front=Math.max(29.5,31/camera.aspect);
  const corner=Math.sin(Math.PI*side);
  const elevation=lerp(front,Math.max(26.5,47/camera.aspect),side)+2.6*corner;
  const frame=lerp(initial,elevation,flat)+5*Math.sin(Math.PI*flat);
  const lens=lerp(2.4,35,flat);
  const distance=frame/(2*Math.tan(T.MathUtils.degToRad(lens*.5)));
  const azimuth=lerp(wide?Math.PI*.5:0,orbit,ramp(.063,.229,p));
  const zenith=lerp(1.47,1.31,side)*flat+.00001;
  look.set(0,lerp(4.3,6.9-1.42*corner-.46*side,flat),lerp(-2.3,lerp(4,-1.6,side),flat));
  look.x+=pan;
  look.y+=lift;
  eye.setFromSphericalCoords(distance,zenith,azimuth).add(look);

  // Ease projected scale (distance to the facade times the lens tangent).
  // Linear travel in metres accelerates violently once close to the door.
  // Drift to a rest just inside the hall as oak and glass begin
  // to appear. Ease out of it without a catch-up cut to the dais.
  const rest=.012*(ramp(.62,.646,p)-ramp(.66,.73,p));
  const rail=p<.55?lerp(.362,.55,clamp((p-.47)/.08)):p-rest;
  const parameter=path.getUtoTmapping(clamp((rail-.362)/.638));
  const entry=path.getPoint(parameter),target=gaze.getPoint(parameter);
  camera.fov=lerp(lens,lerp(65,76,ramp(.362,.43,rail)),approach);
  if(approach===1){
    eye.copy(entry);look.copy(target);
  }else if(approach>0){
    const tan=degrees=>Math.tan(T.MathUtils.degToRad(degrees*.5));
    const z=15.405;
    const start=(eye.z-z)*tan(lens),end=(entry.z-z)*tan(65);
    const depth=start*Math.pow(end/start,approach)/tan(camera.fov);
    eye.lerp(entry,(eye.z-z-depth)/(eye.z-entry.z));
    look.lerp(target,approach);
  }
  // Look down the run of steps and into the room before lifting to the stage.
  look.y-=.63*(ramp(.487,.505,p)-ramp(.528,.553,p));
  look.y-=1.55*(ramp(.618,.646,p)-ramp(.66,.695,p));
  camera.position.copy(eye);
  camera.lookAt(look);
  camera.near=Math.max(.04,eye.distanceTo(look)-39);
  camera.far=eye.distanceTo(look)+100;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  const open=ramp(.477,.498,p);
  doors.forEach((g,i)=>g.rotation.y=(i?-1:1)*1.52*open);
  const state=cues.apply(t,height);
  render(p,height,state);
  editor.update(t);
  annotate($('keys'),camera,1-ramp(.024,.074,p),wide,path);
  const current=[0,.063,.229,.498,.606,.683,.839,.956].findLastIndex(v=>v<=p);
  for(const [i,button] of [...$('chapters').children].entries()){
    if(i===current) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current');
  }
  document.querySelector('h1').textContent=chapters[current][2];
  $('sheet').textContent=chapters[current][3];
  if(current===2){
    if(p>=.282&&p<.394){
      document.querySelector('h1').textContent='16th Street';
      $('sheet').textContent=p<.324?'03   /   EAST ELEVATION':'03   /   STAINED GLASS';
    }else if(p>=.394)$('sheet').textContent='03   /   CENTRAL ENTRY';
  }
  $('readout').textContent=p<.229 ? 'Cut +'+(height-4.3).toFixed(2)+' m above F2   ·   Model estimate' :
    '1543 Pearl Street    /    Boulder, CO';
  $('percent').textContent=Math.round(t*100)+'%';
  $('progress').value=Math.round(t*10000);
  $('progress').style.setProperty('--filled',100*t+'%');
  window.__SHOWCASE_STATE__={ready:true,tau:t,cameraTime:p,windows,open,fov:camera.fov,cues:state.values,height,eye:eye.toArray(),aim:look.toArray(),chapter:current,
    components:b.root.children.filter(o=>o.isGroup).map(o=>o.name)};
}

let aim=0,progress=0,playing=false,dirty=true,previous=0;
const extent=()=>document.documentElement.scrollHeight-innerHeight;
function resize(){
  const w=$('scene').clientWidth,h=$('scene').clientHeight;
  camera.aspect=w/h;
  renderer.setSize(w,h,false);
  $('keys').width=renderer.domElement.width;
  $('keys').height=renderer.domElement.height;
  dirty=true;
}
function play(on){
  playing=on;
  $('play').textContent=on?'Ⅱ Pause':'▶ Play';
  if(!on)aim=progress;
}
function seek(p){
  aim=progress=clamp(p);
  scrollTo({top:progress*extent(),behavior:'instant'});
  dirty=true;
}
function jump(p){play(false);seek(p)}
function toggle(){if(progress>=.999)seek(0);play(!playing)}
$('play').onclick=toggle;
$('rewind').onclick=()=>jump(0);
$('progress').oninput=e=>jump(+e.target.value/10000);
for(const event of ['wheel','touchstart'])addEventListener(event,()=>{if(playing)play(false)},{passive:true});
addEventListener('scroll',()=>{
  const y=clamp(scrollY/extent());
  if(!playing && Math.abs(y-aim)>1/extent())aim=y;
},{passive:true});
addEventListener('resize',resize);
addEventListener('keydown',e=>{
  if(e.target.closest('#editor')||e.target.matches('input,button,select,a'))return;
  if(e.key===' '){e.preventDefault();toggle()}
  else if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault();
    jump(e.key==='Home'?0:e.key==='End'?1:progress+(e.key==='ArrowRight'?.015:-.015));
  }else if(playing)play(false);
});
// Seconds per unit of the original editable timeline. Reserve time for
// looking at the two elevations independently of the length of the rail.
function pace(p){
  if(p<.229)return 67;
  if(p<.421)return 148;
  if(p<.47)return 194;
  return p<.55?154:p<.73?140:105;
}
function animate(now){
  const dt=Math.min(.1,(now-previous)/1000);
  previous=now;
  if(playing){
    seek(progress+dt*Number($('speed').value)/pace(progress));
    if(progress===1)play(false);
  }else if(progress!==aim){
    // Slow scroll bursts through the elevations and thresholds. Direct
    // scrubbing, chapter jumps and the timing editor remain frame-exact.
    const limited=Math.max(progress,aim)>.235;
    if(limited&&Math.abs(aim-progress)>.008){
      aim=progress+Math.sign(aim-progress)*.008;
      scrollTo({top:aim*extent(),behavior:'instant'});
    }
    const step=limited?dt*2/pace(progress):1;
    const delta=(aim-progress)*(1-Math.exp(-dt*11));
    progress=Math.abs(aim-progress)<.00005?aim:progress+T.MathUtils.clamp(delta,-step,step);
    dirty=true;
  }
  if(dirty){draw(progress);dirty=false}
  requestAnimationFrame(animate);
}
const query=new URLSearchParams(location.search),editMode=query.get('edit');
const editor=timingPanel(cues,{
  previewOriginal:query.get('view')==='street'&&!editMode,
  now:()=>progress,
  pause:()=>jump(progress),
  seek:jump,
  resize
});
T.DefaultLoadingManager.onLoad=()=>dirty=true;
resize();
// Both the hub and the earlier shared preview start on the flat drawing.
// Only explicit editor links open partway through the sequence.
jump(0);
if(editMode==='color'||editMode==='layers'){
  jump(editMode==='color' ? .65 : .105);
  editor.open(editMode==='color'?'shell/floor':'overhead');
}
animate(performance.now());
$('loading').remove();
window.__SHOWCASE_VARIANT__='lintel';
window.__SHOWCASE_SET_AT__=window.__SET_SHOWCASE_PROGRESS__=jump;
window.__SHOWCASE_READY__=true;
window.dispatchEvent(new Event('showcase-ready'));
