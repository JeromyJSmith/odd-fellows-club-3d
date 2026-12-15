import * as T from 'three';

export const rooms={all:'Whole building',shell:'Grand Hall',billiards:'Billiards',skyLounge:'Sky Lounge',
  kitchen:'Upper rooms',exterior:'Exterior',f1Lobby:'Entry & public stair',staircase:'Middle stair',
  baths:'Middle rooms',westCorridor:'West corridor'};
export const surfaces={all:'All surfaces',floor:'Floors & steps',walls:'Walls & trim',items:'Items & furniture',ceiling:'Ceilings & lights',roof:'Roof'};
export const layers={overhead:'All overhead',beam:'Billiards beam',ceiling:'Ceilings',lights:'Hanging fixtures',
  deck:'Upper floor slabs',upper:'Upper rooms',gallery:'West gallery',roof:'Roof & parapet',
  items:'Furniture & items',walls:'Walls & trim',floor:'Floors & steps'};
export const axes={x:'X+   West → East','-x':'X−   East → West',y:'Y+   Bottom → Top','-y':'Y−   Top → Bottom',z:'Z+   North → South','-z':'Z−   South → North'};
const overhead=new Set(['beam','ceiling','lights','deck','upper','gallery','roof']);

function classify(o,room,groups){
  const n=o.name;
  const roof=groups.includes('roof')||/^(brick_parapet|chimney_|classical_cornice|pediment_|iof_plaque)/.test(n);
  const ceiling=groups.includes('ceiling')||/ceiling|soffit|^balc_lamp/.test(n);
  const floor=/(^|_)(floor\d*|deck|landing|flight|pad|threshold|steps?|riser)(_|$)|^step_up|^stage_dais/.test(n)
    && !/elev_landing|landing_(plaster|dado|door|crown)/.test(n);
  const item=o.userData.layer==='fixedFixtures'||(room!=='exterior'&&(
    o.userData.layer==='looseFurniture'||/^(perim_|pool_|stage_|cue_|ball_|gooseneck_|radiator|piano|beer_|draft_|oak_display|cabinet_|painting_|odd_fellows|workshop_(?!door)|kitchen_(?!wall|tile|door)|mc_(fountain|dresser)|wc_locker)/.test(n)));
  const surface=roof?'roof':ceiling?'ceiling':floor?'floor':item?'items':'walls';
  let layer=surface;
  if(n==='beam_soffit')layer='beam';
  else if(ceiling&&/lamp|fixture|light_track|pendant/.test(n))layer='lights';
  else if(room==='shell'&&/^balc(ony_gallery|_(?!alcove))/.test(n))layer='gallery';
  else if(room==='exterior'&&groups.includes('floor3_exterior')&&/^f3_|^floor3_|threshold_floor/.test(n)&&!/^f3_arch/.test(n))layer='deck';
  else if(room==='staircase'&&/_f3_|newel_arrival/.test(n))layer='deck';
  else if((room==='skyLounge'||room==='kitchen')&&!ceiling)layer=floor?'deck':'upper';
  else if(/^cornice_/.test(n))layer='ceiling';
  return {layer,surface};
}

export function fraction(cue,p){
  if(cue.mode==='off')return 0;
  if(cue.mode==='on')return 1;
  if(p<cue.start)return 0;
  if(p>=cue.end)return 1;
  return (p-cue.start)/(cue.end-cue.start);
}

// Sweep in building coordinates. Project each selection's world bounds onto
// the chosen axis, so a single chair gets its full specified reveal time.
function sweep(box,axis,f){
  const key=axis.at(-1), sign=axis.startsWith('-')?-1:1;
  const vector=new T.Vector3();
  vector[key]=sign;
  const start=sign>0?box.min[key]:-box.max[key];
  const length=box.max[key]-box.min[key];
  const edge=Math.max(.0001,.0002*length);
  return {vector,front:start-edge+f*(length+2*edge),edge};
}

export function buildCues(root,camera,canvas){
  root.updateMatrixWorld(true);
  const records=[],groups=new Map(),byMesh=new Map(),owners=new Map();
  const down=new T.Vector3(0,-1,0);
  function group(id){
    if(!groups.has(id))groups.set(id,{id,box:new T.Box3(),plane:new T.Plane(down.clone(),5.5),count:0});
    return groups.get(id);
  }
  root.traverse(o=>{
    if(!o.isMesh||!o.visible)return;
    const parents=[];
    for(let a=o.parent;a!==root;a=a.parent)parents.unshift(a.name);
    const room=Object.hasOwn(rooms,parents[0])?parents[0]:'exterior';
    const {layer,surface}=classify(o,room,parents);
    const id='object/'+[...parents,o.name||o.material.name||'art'].join('/');
    // The four hall windows are authored in the exterior GLB. Include
    // them when targeting either side of the Grand Hall wall.
    const extra=/^sg_(glass|casing|voussoir)_/.test(o.name)?['shell/walls','shell/all']:[];
    const keys=[id,...extra,room+'/'+surface,room+'/all','all/'+surface,'all/all'];
    const wall=group(layer);
    const list=[layer,...keys];
    if(overhead.has(layer))list.push('overhead');
    const box=new T.Box3().setFromObject(o);
    for(const key of list){
      const g=group(key);
      g.box.union(box);g.count++;
    }
    // Only split materials shared across independently clipped layers.
    const assign=mat=>{
      if(owners.has(mat)&&owners.get(mat)!==layer)mat=mat.clone();
      owners.set(mat,layer);
      mat.clippingPlanes=[wall.plane];
      return mat;
    };
    o.material=Array.isArray(o.material)?o.material.map(assign):assign(o.material);
    const record={o,id,room,surface,layer,keys,wall,original:o.material};
    groups.get(id).object=record;
    records.push(record);byMesh.set(o,record);
  });
  const ray=new T.Raycaster();
  function pick(e){
    const b=canvas.getBoundingClientRect();
    ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera);
    for(const hit of ray.intersectObject(root)){
      const r=byMesh.get(hit.object);
      if(r?.o.visible&&r.wall.plane.distanceToPoint(hit.point)>=-.0001)return r;
    }
  }

  // RG encodes custom overrides. B distinguishes the exterior from rooms
  // seen through it. Each pane carries its own lighting cue in A.
  const masks=new Map(),black=new T.Color(0);
  function maskFor(r,key){
    const pane=r.o.userData.streetLamp;
    const zone=pane ? .5 : ({exterior:.25,shell:.75,westCorridor:1}[r.room]??0);
    const id=[r.layer,key,zone,pane?r.id:''].join('|');
    if(masks.has(id))return masks.get(id);
    const mat=new T.ShaderMaterial({
      side:T.DoubleSide,clipping:true,clippingPlanes:[r.wall.plane],
      uniforms:{zone:{value:zone},light:pane||{value:0},axis:{value:new T.Vector3()},front:{value:0},edge:{value:1},activeCue:{value:key?1:0}},
      vertexShader:`
        #include <clipping_planes_pars_vertex>
        varying vec3 world;
        void main(){
          world=(modelMatrix*vec4(position,1.)).xyz;
          vec4 mvPosition=viewMatrix*vec4(world,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <clipping_planes_vertex>
        }`,
      fragmentShader:`
        #include <clipping_planes_pars_fragment>
        varying vec3 world;
        uniform vec3 axis;
        uniform float front,edge,activeCue,zone,light;
        void main(){
          #include <clipping_planes_fragment>
          float distanceToCut=front-dot(axis,world);
          float aa=max(edge,.65*fwidth(distanceToCut));
          float color=smoothstep(-aa,aa,distanceToCut);
          gl_FragColor=vec4(color,activeCue,zone,light);
        }`
    });
    masks.set(id,mat);
    return mat;
  }
  let active={},hasColors=false,hasLayers=false;
  function configure(cues){
    active=cues;
    hasColors=Object.keys(cues).some(k=>k.includes('/'));
    hasLayers=Object.keys(cues).some(k=>!k.includes('/'));
    for(const r of records){
      r.track=r.keys.find(key=>active[key]);
      r.mask=maskFor(r,r.track);
    }
  }
  function apply(p,height){
    const values=new Map();
    for(const [key,cue] of Object.entries(active)){
      const g=groups.get(key);
      if(!g)continue;
      const f=fraction(cue,p);
      values.set(key,{...sweep(g.box,cue.axis,f),f});
    }
    for(const key of Object.keys(layers)){
      const group=groups.get(key);
      if(!group)continue;
      const v=values.get(key)??(overhead.has(key)?values.get('overhead'):null);
      group.hidden=v?.f===0;
      if(v)group.plane.set(v.vector, -v.front).negate();
      else group.plane.set(down,height);
    }
    for(const r of records){
      r.o.visible=!r.wall.hidden;
      if(hasColors&&r.track){
        const v=values.get(r.track),u=r.mask.uniforms;
        u.axis.value.copy(v.vector);u.front.value=v.front;u.edge.value=v.edge;
      }
    }
    return {hasLayers,hasColors,values:Object.fromEntries([...values].map(([key,v])=>[key,v.f]))};
  }
  function drawMask(renderer,scene,target){
    const shadows=renderer.shadowMap.enabled, background=scene.background;
    renderer.setRenderTarget(target);
    renderer.shadowMap.enabled=false;
    scene.background=black;
    try{
      for(const r of records)r.o.material=r.mask;
      renderer.render(scene,camera);
    }finally{
      for(const r of records)r.o.material=r.original;
      renderer.shadowMap.enabled=shadows;
      scene.background=background;
    }
  }
  return {groups,configure,apply,pick,drawMask};
}
