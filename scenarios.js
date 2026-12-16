import * as THREE from 'three';

const PI = Math.PI;
const surfaces = {
  rear_wall: [8.8,5.45,[7.63,3.875,0], [0,-PI/2,0]],
  stage_backdrop: [5.7,4.75,[-7.02,2.925,0], [0,PI/2,0]],
  balcony_fascia: [11,1.23,[0,4.035,6.05], [0,PI,0]],
  east_arches: [12,1.87,[0,5.785,-6.25], [0,0,0]],
  cove_ceiling: [10.8,8.2,[0,9.08,0], [PI/2,0,0]],
};

function canvasMap(w,h,draw) {
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  const ctx=canvas.getContext('2d');
  draw?.(ctx);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=false;
  map.minFilter=THREE.LinearFilter;
  return map;
}

// Marquee bulbs chase around a gathered velvet border. Keep type in the
// upper half of the stage, above the performers and the audience.
function marquee(c,w,h,p,t,ink) {
  const stage=p.surface==='stage_backdrop', banner=h<w*.3;
  c.globalCompositeOperation='source-over';
  c.globalAlpha=1;
  const folds=c.createLinearGradient(0,0,w,0);
  for(let i=0;i<=48;i++) folds.addColorStop(i/48,i%2?'#8c0036':'#20001a');
  c.fillStyle=folds;
  c.fillRect(0,0,w,h);
  const inset=Math.min(w,h)*.08;
  c.fillStyle='#16051e';
  c.fillRect(inset,inset,w-2*inset,h-2*inset);
  c.strokeStyle='#fbac59';
  c.lineWidth=2;
  c.strokeRect(inset,inset,w-2*inset,h-2*inset);
  c.globalCompositeOperation='lighter';
  const r=Math.min(8,h*.021);
  for(let i=0;i<2;i++) {
    c.save();
    if(i) { c.translate(w,h); c.rotate(PI); }
    for(let j=0;j<32;j++) {
      const x=(j+.5)*w/32;
      c.fillStyle='#ffcc72';
      c.globalAlpha=.62+.38*Math.cos(j*1.4-t*6);
      c.beginPath();
      c.arc(x,inset/2,r,0,2*PI);
      c.fill();
    }
    const x=w*(.12+.045*Math.cos(t)), y=h*.5;
    const glow=c.createRadialGradient(x,y,0,x,y,h*.38);
    glow.addColorStop(0,'#ffe8bd');
    glow.addColorStop(.12,ink(i));
    glow.addColorStop(1,'transparent');
    c.fillStyle=glow;
    c.globalAlpha=.8;
    c.fillRect(0,0,w,h);
    c.fillStyle='#ffce93';
    c.fillRect(x-1,y-h*.25,2,h*.5);
    c.fillRect(x-w*.08,y-1,w*.16,2);
    c.restore();
  }
  for(let i=0;i<56;i++) {
    const rise=h*(.04+.19*Math.abs(Math.sin(i*.48+t*3)*Math.cos(i*.21-t)));
    c.globalAlpha=.88;
    c.fillStyle=ink(Math.floor(i/7));
    c.fillRect(w*(.095+i*.0145),h-inset-rise,w*.009,rise);
  }
  c.globalAlpha=1;
  c.textAlign='center';
  c.fillStyle='#fff4ce';
  c.font='900 '+Math.round(h*(banner ? .46 : .215))+'px Arial';
  c.fillText(p.title||'',w/2,h*(stage ? .32 : .62),w*(stage ? .5 : .77));
  c.font='bold '+Math.round(h*.081)+'px Arial';
  c.fillText(p.subtitle||'',w/2,h*.445,w*(stage ? .51 : .74));
}

function paint(map,p,time) {
  const {width:w,height:h}=map.image;
  const c=map.image.getContext('2d');
  const t=time*(p.speed??1);
  const colors=p.palette?.length?p.palette:['#77ffff','#ac70ff','#fff7cd'];
  const ink=i=>colors[i%colors.length];
  c.clearRect(0,0,w,h);
  c.save();
  if(p.theme==='karaoke_theatrical') {
    marquee(c,w,h,p,t,ink);
    c.restore();
    map.needsUpdate=true;
    return;
  }
  c.globalCompositeOperation='lighter';
  const wash=c.createLinearGradient(0,0,w,h);
  colors.forEach((color,i)=>wash.addColorStop(i/Math.max(1,colors.length-1),color));
  c.fillStyle=wash;
  c.globalAlpha=.17;
  c.fillRect(0,0,w,h);
  c.translate(w/2,h/2);
  c.lineWidth=1.6;
  switch(p.theme) {
    case 'kinetic_concert':
      c.rotate(t*.18);
      for(let i=0;i<48;i++) {
        c.rotate(PI/24);
        c.fillStyle=ink(i);
        c.globalAlpha=.55+.4*Math.sin(i*.8+t*3);
        c.beginPath();
        c.moveTo(h*.09,0);
        c.lineTo(w,0);
        c.lineTo(w,w*(.045+.025*Math.cos(t*2+i)));
        c.fill();
      }
      break;
    case 'gala_gold_filigree':
      for(let k=-Math.ceil(w/h);k<=Math.ceil(w/h);k++) {
        c.save();
        c.translate(k*h*.8,0);
        c.rotate(.1*Math.sin(t+k));
        for(let i=0;i<32;i++) {
          c.rotate(PI/16);
          c.globalAlpha=.58+.28*Math.cos(t+i);
          c.strokeStyle=ink(i);
          c.beginPath();
          c.ellipse(h*.22,0,h*.23,h*.067,0,0,2*PI);
          c.stroke();
        }
        c.restore();
      }
      break;
    case 'architectural_grid':
    case 'custom_banner':
      c.strokeStyle=wash;
      c.globalAlpha=p.theme==='custom_banner'?.22:.85;
      for(let i=0;i<9;i++) {
        const f=1-((i+t*.32)%9)/9;
        c.strokeRect(-w*f/2,-h*f/2,w*f,h*f);
      }
      break;
    default: // celestial_aurora
      for(let i=0;i<60;i++) {
        c.strokeStyle=ink(Math.floor(i/20));
        c.globalAlpha=.12+.35*Math.sin(PI*i/60);
        c.lineWidth=3;
        c.beginPath();
        for(let j=0;j<=128;j++) {
          const u=j/128;
          c.lineTo((u-.5)*w,h*(.19*Math.sin(8*u+t+i*.035)+.11*Math.cos(14*u-t*.5)+.006*(i-30)));
        }
        c.stroke();
      }
      for(let i=0;i<190;i++) {
        c.fillStyle=ink(i);
        c.globalAlpha=.55+.45*Math.sin(i+t*2);
        c.fillRect(w*(.5*Math.sin(i*137.6)),h*(.5*Math.cos(i*83.1)),2,2);
      }
  }
  c.restore();
  if(p.title||p.subtitle) {
    c.textAlign='center';
    c.fillStyle='#fff9e5';
    c.shadowBlur=8;
    c.shadowColor='#100924';
    c.font='600 '+Math.round(h*.19)+'px Georgia';
    c.fillText(p.title||'',w/2,h*.53,w*.86);
    c.font=Math.round(h*.09)+'px sans-serif';
    c.fillText(p.subtitle||'',w/2,h*.71,w*.78);
  }
  map.needsUpdate=true;
}

function buildFX(spec) {
  const root=new THREE.Group();
  root.name='ScenarioFX';
  const updates=[],phaseChanges=[];
  function mesh(kind,geometry,map,color,opacity) {
    const m=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({
      map,color:color??0xffffff,opacity:opacity??.7,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
      blending:THREE.AdditiveBlending,toneMapped:false,
    }));
    m.name='scenario_'+kind;
    m.userData.fxKind=kind;
    m.raycast=()=>{};
    root.add(m);
    return m;
  }
  for(const p of spec.projection_mapping||[]) {
    const [w,h,pos,rot]=surfaces[p.surface];
    const map=canvasMap(1024,Math.round(1024*h/w));
    const plane=mesh('projection',new THREE.PlaneGeometry(w,h),map,null,p.opacity);
    plane.position.set(...pos);
    plane.rotation.set(...rot);
    plane.userData.surface=p.surface;
    const projection={...p};
    if(p.surface==='stage_backdrop') phaseChanges.push(phase=>{
      projection.subtitle=phase.subtitle??p.subtitle;
    });
    updates.push(t=>paint(map,projection,t));
  }
  // White alpha masks, tinted independently for each fixture.
  function mask(kind) {
    return canvasMap(128,128,c=>{
      const data=c.createImageData(128,128);
      for(let i=0;i<128*128;i++) {
        const x=(i%128-63.5)/64,y=(i>>7)/127;
        const r=kind==='beam'?Math.sin(x*PI):x;
        const a=kind==='pool'?Math.exp(-5*(x*x+(2*y-1)**2)):
          kind==='beam'?Math.exp(-2*r*r)*(.1+.9*(1-y)**2):
          Math.exp(-4*(r/(1-.82*y))**2)*y**1.6;
        data.data.set([255,255,255,255*a],4*i);
      }
      c.putImageData(data,0,0);
    });
  }
  let spots=0;
  for(const [i,b] of (spec.beams||[]).entries()) {
    const origin=new THREE.Vector3(...b.origin), end=new THREE.Vector3(...b.target);
    const bottom=b.radiusBottom??.8, top=b.radiusTop??.055;
    const beam=mesh('beam',new THREE.CylinderGeometry(top,bottom,1,40,1,true),mask('beam'),b.color,b.opacity);
    beam.material.side=THREE.DoubleSide;
    const pool=mesh('pool',new THREE.PlaneGeometry(bottom*3,bottom*3),mask('pool'),b.color,(b.opacity??.4)*1.5);
    pool.rotation.x=-PI/2;
    phaseChanges.push(phase=>{
      beam.material.opacity=phase.beam_opacity??b.opacity??.7;
      pool.material.opacity=(phase.beam_opacity??b.opacity??.4)*1.5;
    });
    if(b.spotIntensity>0 && spots++<4) {
      const spot=new THREE.SpotLight(b.color,b.spotIntensity,0,Math.atan2(bottom,origin.distanceTo(end)),.75);
      spot.position.copy(origin);
      spot.target=pool;
      phaseChanges.push(phase=>{ spot.intensity=phase.spot_intensity??b.spotIntensity; });
      root.add(spot);
    }
    const axis=new THREE.Vector3(0,1,0), delta=new THREE.Vector3();
    updates.push(t=>{
      const sway=Number(b.sway)||0;
      pool.position.copy(end);
      pool.position.x+=sway*Math.sin(t*.75+i);
      pool.position.z+=sway*Math.cos(t*.53+i);
      pool.position.y+=.012;
      delta.subVectors(origin,pool.position);
      beam.scale.y=delta.length();
      beam.position.lerpVectors(origin,pool.position,.5);
      beam.quaternion.setFromUnitVectors(axis,delta.normalize());
    });
  }
  for(const u of spec.uplights||[]) {
    const plume=mesh('uplight',new THREE.PlaneGeometry(u.width,u.height),mask('plume'),u.color,u.opacity);
    const normal=new THREE.Vector3(...u.wallNormal).normalize();
    plume.position.set(...u.pos).addScaledVector(normal,.015);
    plume.position.y+=u.height/2;
    plume.rotation.y=Math.atan2(normal.x,normal.z);
  }
  let last=-Infinity;
  function update(t) {
    if(Math.floor(t*24)===last) return;
    last=Math.floor(t*24);
    for(const draw of updates) draw(t);
  }
  update(0);
  return {root,update,setPhase(phase) {
    for(const change of phaseChanges) change(phase);
    last=-Infinity;
  },dispose(){
    root.removeFromParent();
    root.traverse(o=>{
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
      if(o.isLight) o.dispose();
    });
  }};
}

async function manifest(id) {
  if(!/^[\w-]+$/.test(id)) throw Error('Invalid scenario ID');
  const response=await fetch('./scenes/scenarios/'+id+'.json');
  if(!response.ok) throw Error('Scenario unavailable: '+id);
  return response.json();
}

export async function createScenarios({scene,shell,place,chooseCamera,notify,warn,light,aim,atLens,canView}) {
  const stage=shell?.getObjectByName('stage_ceremonial');
  const select=document.querySelector('#scenario-select');
  let phaseId=null,lens=null;
  const listCameras=()=>active?.capture_cameras||[];
  const phase=()=>active?.time_phases?.[phaseId]||{};
  function panel() {
    const phases=Object.entries(active?.time_phases||{}).map(([id,p])=>({id,label:p.label}));
    const cameras=listCameras().map(({id,label})=>({id,label}));
    return {phases,cameras,phase:phaseId,capture:lens?.id};
  }
  function refreshPanel() {
    window.renderShowControls(document,panel());
    notify(false);
  }
  function setPhase(id) {
    if(!Object.hasOwn(active?.time_phases||{},id)) return false;
    phaseId=id;
    fx.setPhase(phase());
    light(active,phase());
    url(active.id);
    refreshPanel();
    return true;
  }
  function viewCamera(id,write=true) {
    const next=listCameras().find(c=>c.id===id);
    if(!next || !canView(next)) return false;
    lens=next;
    aim(next);
    if(write) {
      url(active.id);
      refreshPanel();
    }
    return true;
  }
  function leaveCamera() {
    if(!lens) return;
    lens=null;
    url(active.id);
    refreshPanel();
  }
  let list=[],active=null,fx,stageVisible,revision=0;
  try {
    const rows=await manifest('index');
    if(Array.isArray(rows)) list=rows;
  } catch(e) { console.warn(e); }
  for(const row of list) select.add(new Option(row.title,row.id));
  function sync() {
    const id=active?.id||'';
    select.querySelector('[value="quick-arrange"]')?.remove();
    if(id==='quick-arrange') select.add(new Option('Arranged',id));
    select.value=id;
    window.renderShowControls(document,panel());
    window.renderScenarioCards(document,list,id);
    window.__VIEWER_SCENARIO_READY__=id||null;
    window.__VIEWER_FURNITURE_DONE__=true;
    notify();
  }
  function release() {
    fx?.dispose();
    fx=null;
    if(stage && active) stage.visible=stageVisible;
    lens=null;
    phaseId=null;
    active=null;
  }
  function url(id) {
    const next=new URL(location.href);
    if(id!=='quick-arrange') next.searchParams.delete('arrange');
    if(id && id!=='quick-arrange') next.searchParams.set('scenario',id);
    else next.searchParams.delete('scenario');
    for(const [key,value] of [['phase',phaseId],['capture',lens?.id]]) {
      if(value) next.searchParams.set(key,value);
      else next.searchParams.delete(key);
    }
    history.replaceState(history.state,'',next);
  }
  function detach() {
    revision++;
    if(!active) return;
    release();
    url(null);
    sync();
  }
  async function apply(input,opts={}) {
    const token=++revision;
    window.__VIEWER_SCENARIO_READY__=null;
    window.__VIEWER_FURNITURE_DONE__=false;
    let pending;
    try {
      const spec=typeof input==='string' ? await manifest(input) : input;
      if(token!==revision) return;
      if(spec) pending=buildFX(spec);
      await place(spec,()=>revision===token);
      if(token!==revision) return;
      release();
      active=spec;
      fx=pending;
      pending=null;
      if(fx) scene.add(fx.root);
      if(stage) {
        stageVisible=stage.visible;
        if(spec?.hide_stage_ceremonial) stage.visible=false;
      }
      phaseId=Object.hasOwn(spec?.time_phases||{},opts.phase)?opts.phase:spec?.default_phase??null;
      if(phaseId) fx.setPhase(phase());
      if(spec && !(opts.capture && viewCamera(opts.capture,false)) && opts.camera!==false)
        chooseCamera(spec.recommended_camera);
      light(spec,phase());
      if(opts.url!==false) url(spec?.id);
      return active;
    } finally {
      pending?.dispose();
      if(token===revision) sync();
    }
  }
  function pick(id) {
    return apply(id||null).catch(e=>{ console.warn(e); warn(e.message); });
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-phase],[data-capture]');
    if(b?.dataset.phase) setPhase(b.dataset.phase);
    if(b?.dataset.capture) viewCamera(b.dataset.capture);
  });
  select.onchange=()=>pick(select.value);
  document.querySelector('.scenario-cards').onclick=e=>{
    const button=e.target.closest('[data-scenario]');
    if(button) pick(button.dataset.scenario);
  };
  select.disabled=false;
  window.renderScenarioCards(document,list,'');
  return {list:()=>list,getActive:()=>active,apply,clear:()=>apply(null),setPhase,listCameras,viewCamera,
    getPhase:()=>phaseId,getCapture:()=>lens?.id??null,phase,panel,leaveCamera,detach,pick,
    update(t){ if(lens && !atLens(lens)) leaveCamera(); fx?.update(t); }};
}
