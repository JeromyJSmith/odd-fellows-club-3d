import {installClosure} from './closure.js';
import {timing,duration,chapters,reveals,makeRoute,ramp,clamp} from './timing.js';
import * as T from 'three';
import {loadImaginariumBuilding,resolveBase,designerUrl} from '../shared/showcase_core.js';
import {arrival} from '../../arrival.js';
import {planRenderer} from './ink.js';
import {annotate} from './sheet.js';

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
  pivot.position.set(i ? .88 : -.88,0,13.22);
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
ground.position.y=-.045;
ground.receiveShadow=true;
scene.add(ground);
const closeRoof=installClosure(renderer,b.root);
const render=planRenderer(renderer,scene,b,camera);
const stops=arrival.slice(2);
const path=new T.CatmullRomCurve3(stops.map(p=>new T.Vector3(...p.slice(0,3))));
const views=new T.CatmullRomCurve3(stops.map((p,i)=>
  new T.Vector3(...p.slice(3,6)).sub(path.points[i]).normalize()));
const direction=t=>views.getPoint(t).normalize();
const route=makeRoute(path,direction);
path.arcLengthDivisions=4096;
const lerp=T.MathUtils.lerp;
const eye=new T.Vector3(),look=new T.Vector3();
for(const [p,label] of chapters){
  const button=document.createElement('button');
  button.textContent=label;
  button.onclick=()=>jump(p);
  $('chapters').append(button);
}
function draw(p){
  const wide=camera.aspect>1.08;
  const {rise,close,turn,approach,colors,chapter:current}=timing(p);
  const height=lerp(5.5,16.6,rise);
  const covers=closeRoof(close);
  ground.visible=close===1;
  const parameter=route(p);
  // A high view protects the floor plan until the ceiling and roof are on.
  const initial=wide?Math.max(27.6,47/camera.aspect):Math.max(53,24/camera.aspect);
  const frame=lerp(initial,Math.max(33,43/camera.aspect),turn)+7*Math.sin(Math.PI*turn);
  const lens=2.4+7*rise+25.6*turn;
  const distance=frame/(2*Math.tan(T.MathUtils.degToRad(lens*.5)));
  const azimuth=lerp(wide?Math.PI*.5-.12*rise:0,.57,turn);
  const zenith=lerp((wide ? .265 : .16)*rise,1.215,turn)+.00001;
  look.set(0,lerp(4.3,4.7,turn),lerp(-2.3,1.35,turn));
  eye.setFromSphericalCoords(distance,zenith,azimuth).add(look);
  // Ease the apparent scale change on approach. A linear position blend
  // would speed up sharply in the last few metres before the doorway.
  const blend=1-Math.expm1((1-approach)*1.65)/Math.expm1(1.65);
  const railEye=path.getPoint(parameter);
  eye.lerp(railEye,blend);
  look.lerp(railEye.addScaledVector(direction(parameter),7),blend);
  camera.position.copy(eye);
  camera.lookAt(look);
  camera.near=Math.max(.04,eye.distanceTo(look)-39);
  camera.far=eye.distanceTo(look)+100;
  camera.fov=lerp(lens,lerp(65,73,ramp(.445,.474,p)),approach);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  doors.forEach((g,i)=>g.rotation.y=(i?-1:1)*1.52*ramp(.435,.466,p));
  render(p,height,colors);
  annotate($('keys'),camera,1-ramp(.005,.039,p),wide,path);
  for(const [i,button] of [...$('chapters').children].entries()){
    if(i===current) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current');
  }
  const roofing=p>=.18&&p<.228;
  document.querySelector('h1').textContent=roofing?'Roof enclosure':chapters[current][2];
  $('sheet').textContent=chapters[current][3];
  const reveal=reveals.findIndex(r=>p>=r.start&&p<r.resume);
  $('readout').textContent=roofing?'Roof   ·   '+Math.round(close*100)+'%':
    p<.18?'Cut +'+(height-4.3).toFixed(2)+' m above F2   ·   Model estimate':
    reveal>=0?'Color   ·   '+Math.round(colors[reveal]*100)+'%':'1543 Pearl Street    /    Boulder, CO';
  $('percent').textContent=Math.round(p*100)+'%';
  $('progress').value=Math.round(p*10000);
  $('progress').style.setProperty('--filled',100*p+'%');
  window.__SHOWCASE_STATE__={ready:true,tau:p,height,eye:eye.toArray(),aim:look.toArray(),chapter:current,
    covers,close,colors,fov:camera.fov,duration,playing,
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
  dirty=true;
  if(!on)aim=progress;
}
function seek(p){
  aim=progress=clamp(p);
  scrollTo({top:progress*extent(),behavior:'instant'});
  dirty=true;
}
function jump(p){play(false);seek(p)}
function toggle(){if(!playing && progress>=1)seek(0);play(!playing)}
$('play').onclick=toggle;
$('rewind').onclick=()=>jump(0);
$('progress').oninput=e=>jump(+e.target.value/10000);
const rate=()=>Number($('speed').value);
function nudge(pixels){
  if(playing)play(false);
  // Limit queued motion. A strong trackpad flick must not skip a whole room.
  const step=T.MathUtils.clamp(pixels,-400,400)*rate()/extent();
  if(step*(aim-progress)<0)aim=progress;
  const queue=.0025*rate();
  aim=clamp(progress+T.MathUtils.clamp(aim-progress+step,-queue,queue));
  scrollTo({top:aim*extent(),behavior:'instant'});
}
addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||e.target.closest('select'))return;
  e.preventDefault();
  nudge(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1));
},{passive:false});
let touchY;
$('scene').addEventListener('touchstart',e=>{
  if(playing)play(false);
  touchY=e.touches[0].clientY;
},{passive:true});
$('scene').addEventListener('touchmove',e=>{
  if(e.touches.length!==1)return;
  nudge(touchY-e.touches[0].clientY);
  touchY=e.touches[0].clientY;
},{passive:true});
addEventListener('scroll',()=>{
  const y=clamp(scrollY/extent());
  if(!playing && Math.abs(y-aim)>1/extent())aim=y;
},{passive:true});
addEventListener('resize',()=>{resize();seek(progress)});
addEventListener('keydown',e=>{
  if(e.target.matches('input,select')||e.key===' '&&e.target.matches('a,button'))return;
  if(e.key===' '){e.preventDefault();toggle()}
  else if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault();
    jump(e.key==='Home'?0:e.key==='End'?1:progress+(e.key==='ArrowRight' ? .001 : -.001));
  }else if(playing)play(false);
});
function animate(now){
  const dt=Math.min(.1,(now-previous)/1000);
  previous=now;
  if(playing){
    const next=progress+dt*rate()/duration;
    const stop=$('hold').checked&&reveals.find(r=>progress<r.end&&next>=r.end);
    seek(stop?stop.end:next);
    if(stop||progress===1)play(false);
  }else if(progress!==aim){
    const limit=dt*2*rate()/duration;
    const delta=(aim-progress)*(1-Math.exp(-dt*15));
    progress=Math.abs(aim-progress)<.00002?aim:progress+T.MathUtils.clamp(delta,-limit,limit);
    dirty=true;
  }
  if(dirty){draw(progress);dirty=false}
  requestAnimationFrame(animate);
}
T.DefaultLoadingManager.onLoad=()=>dirty=true;
resize();
progress=aim=clamp(scrollY/extent());
animate(performance.now());
$('loading').remove();
window.__SHOWCASE_VARIANT__='lintel';
window.__SHOWCASE_SET_AT__=window.__SET_SHOWCASE_PROGRESS__=jump;
window.__SHOWCASE_READY__=true;
window.dispatchEvent(new Event('showcase-ready'));
