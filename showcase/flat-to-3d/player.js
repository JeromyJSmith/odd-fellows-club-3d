import * as T from 'three';
import {loadImaginariumBuilding,resolveBase,designerUrl} from '../shared/showcase_core.js';
import {studies} from './studies.js';
import {drawingPass,sectionInk} from './drawing.js';
import {studyProps} from './props.js';

const $=id=>document.getElementById(id);
const clamp=x=>Math.max(0,Math.min(1,x));
const lerp=T.MathUtils.lerp;
const ramp=(a,b,p)=>T.MathUtils.smoothstep(p,a,b);
const stage=$('stage');
const query=new URLSearchParams(location.search);
const study=studies.find(s=>s.number===query.get('study') || Number(s.number)===Number(query.get('mode')))||studies[0];
const mode=Number(study.number);
const next=studies[mode%studies.length];
function select(i){location.assign(studies[(i+studies.length)%studies.length].url)}
document.querySelector('.venue-index').href=resolveBase().root+'index.html';
document.querySelector('.designer').href=designerUrl();
document.querySelector('h1').textContent=study.title;
document.title=study.number+' · '+study.title+' — Odd Fellows Club';
$('st-mode').textContent=study.number;
$('next').href=next.url;
$('next').textContent=next.number+'  '+next.title+' →';
for(const item of studies){
  const a=document.createElement('a');
  a.href=item.url; a.title=item.title; a.ariaLabel=item.title;
  a.className='demo-btn';
  if(item===study){a.classList.add('active');a.setAttribute('aria-current','page')}
  a.innerHTML='<b>'+item.number+'</b><span>'+item.short+'</span>';
  $('num-strip').append(a);
}

// Weeks are an illustrative sequence, not dates attributed to the 1899 lodge.
const phases=[
  ['Ground slab',0,1],['Pearl frontage',1,3],['Middle floor',3,5],
  ['Hall & gallery',5,8],['Upper rooms',8,10],['Roof & trim',10,12]
];
if(mode===5){
  $('schedule').hidden=false;
  for(let i=1;i<=12;i++)$('ticks').insertAdjacentHTML('beforeend','<span>'+i+'</span>');
  for(const [name,start,end] of phases){
    const row=document.createElement('div');
    row.innerHTML='<span>'+name+'</span><div class="track"><i style="grid-column:'+(start+1)+'/'+(end+1)+'"></i></div>';
    $('bars').append(row);
  }
}
const renderer=new T.WebGLRenderer({canvas:$('gl'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();
const camera=new T.PerspectiveCamera();
const drawing=drawingPass(renderer);
const paper=new T.Color(0xf2efe7),night=new T.Color(0x181714);
const b=await loadImaginariumBuilding(scene,{mood:'studio'}).catch(err=>{
  $('loading').textContent='The lodge could not load. Refresh to retry.'; throw err;
});
scene.fog=null;
const {hemi,sun}=b.lights;
sun.shadow.normalBias=.026;
sun.shadow.bias=-.00015;
sun.position.set(-26,26,26);
hemi.intensity=1.85;
sun.intensity=2.7;
scene.updateMatrixWorld(true);
const hinges=['l','r'].map((side,i)=>{
  const group=new T.Group();
  group.position.set(i?.88:-.88,0,13.22);
  b.groups.f1.add(group);
  for(const name of ['leaf','glass_lower','glass_upper','hardware']){
    const part=b.exterior.getObjectByName('entrance_door_'+name+'_'+side);
    group.attach(part);
  }
  return group;
});
// Keep the public arrival readable through the central pair of doors.
for(const z of [8,13.9]){
  const fill=new T.PointLight(0xffdfb5,11,7);
  fill.position.set(0,2.78,z);
  scene.add(fill);
}
const parts=[];
const colourFront={value:0};
const props=studyProps(scene);
const cardMaterials=new Set();
function cardFinish(mat){
  if(cardMaterials.has(mat))return;
  cardMaterials.add(mat);
  mat.onBeforeCompile=shader=>{
    shader.uniforms.front=colourFront;
    shader.uniforms.bulb={value:props.bulb};
    shader.vertexShader='varying vec3 wp;\n'+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\nwp=(modelMatrix*vec4(transformed,1.)).xyz;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-smoothstep(front-.05,front+.05,distance(wp,bulb));');
    shader.fragmentShader='varying vec3 wp; uniform vec3 bulb; uniform float front;\n'+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor=mix(diffuseColor,vec4(.94,.90,.81,1.),smoothstep(front-.05,front+.05,distance(wp,bulb)));');
  };
}
scene.updateMatrixWorld(true);
b.root.traverse(mesh=>{
  if(!mesh.isMesh)return;
  mesh.castShadow=!mesh.material.transparent; mesh.receiveShadow=true;
  const box=new T.Box3().setFromObject(mesh);
  const center=box.getCenter(new T.Vector3());
  const layer=box.max.y<.38?0:mesh.parent===b.groups.roof||center.y>12.55?5:
    center.y<4.28?1:center.y<7.98?2:center.z<.7?3:4;
  const offset=mesh.position.clone();
  const facade=/glass|pane|sash|storefront/.test(mesh.name) && mesh.parent.parent===b.exterior;
  parts.push({mesh,box,center,offset,layer,visible:mesh.visible,facade});
  if(mode===6)cardFinish(mesh.material);
});
phases.forEach(([,a,z],i)=>{
  const group=parts.filter(o=>o.layer===i).sort((u,v)=>u.box.min.y-v.box.min.y);
  group.forEach((o,n)=>{
    o.start=a+(z-a)*.84*n/group.length;
    o.end=o.start+.16*(z-a);
  });
});
const base=new T.Mesh(new T.BoxGeometry(23,.22,44),new T.MeshStandardMaterial({color:0xe0d9cb}));
base.position.set(0,-.14,-2);base.receiveShadow=true;scene.add(base);
base.visible=[1,4,5,7].includes(mode);
const cut=mode===3?'x':'z';
if(mode===2||mode===3){
  const coordinate=mode===3?.12:-.9;
  const plane=new T.Plane(new T.Vector3(...(mode===3?[1,0,0]:[0,0,-1])),mode===3?-coordinate:coordinate);
  renderer.clippingPlanes=[plane];
  scene.add(sectionInk(parts,cut,coordinate));
}
const outline=new T.Box3Helper(new T.Box3(),0xff671a);
scene.add(outline);
outline.visible=false;
props.crane.visible=false;
props.desk.visible=mode===6;
const eye=new T.Vector3(),focus=new T.Vector3();
function pose(pos,at,lens){
  camera.fov=lens;
  camera.position.copy(pos);
  camera.lookAt(at);
  camera.near=Math.max(.032,pos.distanceTo(at)-62);
  camera.far=pos.distanceTo(at)+140;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
// Keep the drawing centred on the cut while the focal length changes.
function frame(at,height,lens,azimuth=0,elevation=0){
  const d=height/(2*Math.tan(T.MathUtils.degToRad(lens/2)));
  focus.set(...at);
  eye.setFromSphericalCoords(d,Math.PI/2-elevation,azimuth).add(focus);
  pose(eye,focus,lens);
}
function arrival(t){
  const start=camera.position.clone(), at=focus.clone();
  const approach=ramp(0,.7,t), enter=ramp(.69,1,t);
  eye.copy(start).lerp(new T.Vector3(0,1.82,19),approach);
  eye.z-=6.15*enter;
  focus.copy(at).lerp(new T.Vector3(0,1.76,12),approach);
  focus.z-=7*enter;focus.y+=.55*enter;
  pose(eye,focus,lerp(camera.fov,64,approach));
  hinges.forEach((g,i)=>g.rotation.y=(i?-1:1)*1.51*ramp(.61,.87,t));
}
function build(week,animated){
  let active=null;
  for(const part of parts){
    const k=ramp(part.start,part.end,week);
    part.mesh.visible=part.visible && k>0;
    part.mesh.position.copy(part.offset);
    if(part.mesh.visible && k<1){
      part.mesh.position.y+=(1-k)*(animated?4.5:1.15);
      if(animated){
        part.mesh.position.x+=Math.sin(k*Math.PI*2)*.14*(1-k);
        if(!active || part.start<active.start)active=part;
      }
    }
  }
  if(animated){
    props.crane.visible=week<12;
    outline.visible=!!active;
    if(active){
      outline.box.setFromObject(active.mesh);
      const c=outline.box.getCenter(new T.Vector3());
      props.lift(c.x,outline.box.max.y+.4,c.z);
    }else props.lift(1,16,0);
  }
}
const sheetHeight=()=>Math.max(32,48/camera.aspect);
function draw(p){
  let front=100,ink=0,note='';
  scene.background=paper;
  const portrait=1/camera.aspect;
  if(mode===1){
    const settle=ramp(.28,.63,p);
    for(const o of parts){
      const k=1-ramp(.085*o.layer,.085*o.layer+.19,p);
      o.mesh.position.copy(o.offset);
      o.mesh.position.y+=k*[0,2,6,8,10,14][o.layer];
      if(o.facade){
        if(Math.abs(o.center.x)>7.6)o.mesh.position.x+=Math.sign(o.center.x)*k*4;
        else o.mesh.position.z+=Math.sign(o.center.z)*k*5;
      }
    }
    const widen=ramp(.43,.72,p);
    frame([0,lerp(14.1,7,settle),-1],Math.max(lerp(52,34,settle),portrait*lerp(57,44,settle)),lerp(2,39,widen),.82-.45*widen,.39-.17*widen);
    ink=1-ramp(.28,.65,p);
    arrival(ramp(.68,1,p));
    note=p<.62?'01—06   /   Floor assembly':'Pearl Street   /   Main entrance';
  }else if(mode===2){
    const t=ramp(0,.26,p)*(1-ramp(.84,1,p)),visit=ramp(.49,.7,p)*(1-ramp(.72,.91,p));
    frame([visit*2,7.1,-.9],lerp(Math.max(19.5,22*portrait),10,visit),lerp(1.5,62,t),-.12*t-.23*visit,.04*t);
    front=-11+22*ramp(.18,.54,p)*(1-ramp(.76,.98,p));
    note='A–A   /   Grand Hall · looking north';
  }else if(mode===3){
    const open=ramp(0,.22,p)*(1-ramp(.86,1,p));
    const visit=ramp(.4,.56,p)*(1-ramp(.82,.94,p));
    const top=ramp(.6,.77,p);
    frame([.12,lerp(7,5.9+3.85*top,visit),lerp(-1.8,10.6,visit)],
      lerp(Math.max(19,46*portrait),Math.max(5.7,8*portrait),visit),lerp(1.6,61,open),-Math.PI/2);
    front=-24+45*ramp(.16,.43,p);
    note=visit<.45?'B–B   /   West to east':top<.5?'F2   /   Billiards Lounge':'F3   /   Sky Lounge';
  }else if(mode===4||mode===5){
    const timeline=mode===4;
    const week=timeline?lerp(1,12,clamp((p-.17)/.67)):12*clamp(p/.8);
    const live=phases.findIndex(([,a,z])=>week>=a&&week<z);
    build(week,!timeline);
    if(timeline){
      const zoom=ramp(.02,.19,p);
      const back=ramp(.86,1,p);
      const tour=zoom*(1-back);
      frame([0,3.5+3*tour,-1],sheetHeight(),2+39*tour,.7+tour*(.5-p),.47-.26*tour);
      ink=1-tour;
      $('sequence').hidden=zoom===1&&back===0;
      $('sequence').style.opacity=1-tour;
      $('sequence').style.transformOrigin=back?'83% 75%':'17% 25%';
      $('sequence').style.transform='scale('+(1+tour*1.7)+')';
    }else{
      frame([-2,10,0],Math.max(43,59*portrait),32,.64,.40);
      arrival(ramp(.8,1,p));
      $('schedule').style.setProperty('--today',week/12);
      $('scrub').value=week/12*1000;
      phases.forEach(([,a,z],i)=>{
        const row=$('bars').children[i];
        row.style.setProperty('--fill',clamp((week-a)/(z-a))*100+'%');
        row.classList.toggle('live',i===live);
      });
    }
    note=live<0?'Assembly complete':'Illustrative week '+(Math.floor(week)+1)+'   /   '+phases[live][0];
  }else if(mode===6){
    const dive=ramp(.14,.48,p)*(1-ramp(.74,.98,p));
    const lit=ramp(.28,.6,p)*(1-ramp(.7,.92,p));
    front=lit*62;
    colourFront.value=front;
    scene.background=night.clone().lerp(paper,lit);
    props.light.intensity=1250*(1-lit);
    props.figure.visible=dive<.9;
    hemi.intensity=1.22+lit*.7;
    sun.intensity=1.05+lit*1.65;
    sun.position.copy(props.bulb).multiplyScalar(2);
    frame([-4+4*dive,6,-1],lerp(Math.max(46,68*portrait),Math.max(29,33*portrait),dive),34+17*dive,.73-.55*dive,.44-.37*dive);
    arrival(ramp(.47,.65,p)*(1-ramp(.69,.84,p)));
    note=lit>.7?'Full scale   /   Pearl Street':'Card study   /   1:100';
  }else{
    const relief=ramp(0,.28,p),time=ramp(.5,.78,p);
    sun.position.set(-26+56*time,26-13*time,26);
    // In portrait the return along 16th Street projects beyond the front wall.
    const narrow=ramp(1,1.6,portrait)*relief;
    frame([1.6*narrow,7.15,15.4],Math.max(20,(21+6*narrow)*portrait),
      2+42*relief,.28*relief,.06*relief);
    front=-12+40*ramp(.22,.54,p);
    arrival(ramp(.72,1,p));
    note=p<.54?'South elevation   /   Pearl Street':p<.8?'Illustrative daylight   /   Afternoon':'Main entrance   /   Central stair';
  }
  drawing(scene,camera,mode,front,ink,props.bulb);
  $('note').textContent=note;
  $('st-prog').textContent=Math.round(p*100)+'%';
  $('progress').value=Math.round(p*1000);
}

let playing=false,previous=0,dirty=true;
const position=()=>clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
function resize(){
  const {clientWidth:w,clientHeight:h}=stage;
  camera.aspect=w/h;
  renderer.setSize(w,h,false);
  dirty=true;
}
function play(on){
  playing=on;
  previous=performance.now();
  $('play').textContent=on?'Ⅱ Pause':'▶ Play';
}
function seek(t){
  scrollTo(0,clamp(t)*(document.documentElement.scrollHeight-innerHeight));
  dirty=true;
}
function toggle(){
  if(position()>.999){last=0;seek(0)}
  play(!playing);
}
$('play').onclick=toggle;
$('rewind').onclick=()=>{play(false);seek(0)};
for(const id of ['progress','scrub']){
  $(id).oninput=e=>{
    play(false);
    seek(e.target.value/1000*(id==='scrub'?.8:1));
  };
}
addEventListener('keydown',e=>{
  if(e.target.matches('button,input,a') || e.altKey || e.ctrlKey || e.metaKey)return;
  if(e.key===' '){e.preventDefault();toggle();return}
  play(false);
  if(/^[1-7]$/.test(e.key))select(Number(e.key)-1);
  if(e.key==='ArrowRight')select(mode);
  if(e.key==='ArrowLeft')select(mode-2);
});
for(const event of ['wheel','touchstart'])addEventListener(event,e=>{
  if(!e.target.closest('button'))play(false);
},{passive:true});
addEventListener('scroll',()=>dirty=true,{passive:true});
addEventListener('resize',resize);
resize();
if(mode===4){
  // Six genuine renders of the same construction sequence, sampled at phase ends.
  renderer.setSize(560,350,false);
  camera.aspect=560/350;
  for(const [label,,end] of phases){
    build(end,false);
    frame([0,6,-1],33,2,.7,.47);
    drawing(scene,camera,4,0,1,props.bulb);
    const tile=document.createElement('figure');
    const image=new Image();
    image.src=renderer.domElement.toDataURL();
    image.alt=label;
    const caption=document.createElement('figcaption');
    caption.textContent='W'+String(end).padStart(2,'0')+'   '+label;
    tile.append(image,caption);
    $('sequence').append(tile);
  }
  resize();
}
T.DefaultLoadingManager.onLoad=()=>dirty=true;
let last=0;
function animate(now){
  if(playing){
    const elapsed=Math.max(0,Math.min(.1,(now-previous)/1000));
    previous=now;
    last=clamp(last+elapsed/(mode===5?30:21));
    seek(last);
    if(last>=1)play(false);
  }
  if(dirty){
    if(!playing)last=position();
    draw(last);
    dirty=false;
  }
  requestAnimationFrame(animate);
}
animate(performance.now());
$('loading').remove();
window.__SHOWCASE_VARIANT__='flat-to-3d';
window.__SHOWCASE_MODE_COUNT__=studies.length;
window.__SET_SHOWCASE_MODE__=select;
window.__SET_SHOWCASE_PROGRESS__=p=>{play(false);seek(p)};
window.__SHOWCASE_READY__=true;
window.dispatchEvent(new Event('showcase-ready'));
