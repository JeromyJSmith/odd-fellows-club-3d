// Designer frame, Y-up metres. Geometry below is a model preview, never a clearance certificate.
import { buildingToDesigner, registration } from './registration.js';

const landing = registration.evidence.pearl_landing;
const [landingX,landingY,landingZ] = buildingToDesigner(...landing.portal_center_world_m);
const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0]);
const next = (p,i) => p[(i+1)%p.length];
const inside = (poly,p) => poly.every((a,i) => cross(a,next(poly,i),p) >= -1e-7);
const rect = (x,z,w,d) => [[x,z],[x+w,z],[x+w,z+d],[x,z+d]];
export function hull(points) {
  const sorted = [...points].sort(([x,z],[u,v]) => x-u || z-v);
  function half(seq) {
    const out = [];
    for (const p of seq) {
      while (out.length>1 && cross(out.at(-2),out.at(-1),p)<=0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  }
  return half(sorted).concat(half(sorted.reverse()));
}
function clip(subject, polygon) {
  let out = subject;
  for (const [i,a] of polygon.entries()) {
    const b = next(polygon,i), input = out;
    out = [];
    input.forEach((p,j) => {
      const q = next(input,j), u = cross(a,b,p), v = cross(a,b,q);
      if (u >= 0) out.push(p);
      if ((u >= 0) !== (v >= 0)) out.push(p.map((x,k) => x + u/(u-v)*(q[k]-x)));
    });
    if (!out.length) break;
  }
  return out;
}
export const area = p => Math.abs(p.reduce((sum,a,i) => sum+cross([0,0],a,next(p,i)),0))/2;
const overlap = (p,q) => area(clip(p,q))>1e-7;
function distance(polygon,[x,z]) {
  if (inside(polygon,[x,z])) return 0;
  return Math.min(...polygon.map(([a,b],i) => {
    const [u,v] = next(polygon,i), dx=u-a, dz=v-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz || 1)));
    return Math.hypot(a+t*dx-x,b+t*dz-z);
  }));
}

// Sculta oct_prism(TT), inside plaster faces, and south rooms inset to finish.
const X=7.9335-.28, Z=6.58-.28, C=1.706-.28*(2-Math.SQRT2);
const bounds = {
  grand_hall: [[-X+C,-Z],[X-C,-Z],[X,-Z+C],[X,Z-C],[X-C,Z],[-X+C,Z],[-X,Z-C],[-X,-Z+C]],
  west_gallery: rect(-5.39,6.30,10.78,1.89),
  sky_lounge: rect(8.535,-6.472,13.30,7.26),
  billiards: rect(14.875,-6.472,6.96,14.72),
  floor3_west_kitchen_rooms: rect(14.84,.998,7.003,7.24)
};
const names = {
  shell: /^(floor_main|stage_dais(_steps_[ew])?|step_up_(top|gold_trim)_.*|balcony_gallery|balc_south_landing_floor)$/,
  sky_lounge: /^floor_oak$/, billiards: /^floor_oak$/,
  floor3_west_kitchen_rooms: /^kr_floor_oak$/,
  west_locker_corridor: /^wc_(floor_slab|stair_flight)$/,
  floor2_west_bathrooms: /^mc_(anteroom_oak_floor|floor_slab)$/,
  floor1_entry_lobby: /^(f1_(front_stair_entry_pad|stair_flight_grand.*)|f2_landing_west_joint_floor_oak_[we])$/,
  wrap_staircase: /^stair_(landing|flight|riser)_/,
  exterior: /^(floor1_ground_slab|f[23]_.*(floor_oak(_[12])?|floor_slab)|f2_landing_.*oak|tower_.*threshold_floor)$/
};
function room(component,name) {
  if (component==='shell') return name.startsWith('balc') ? 'west_gallery':'grand_hall';
  if (component==='floor1_entry_lobby' && name.startsWith('f2_landing_')) return 'transition';
  if (component==='exterior') return name==='floor1_ground_slab' ? 'floor1' : name.startsWith('f3') ? 'f3_corridor':'transition';
  return component;
}
// Fixed/assumed-present objects keep blocking placement when a cutaway hides
// their draw layer. Test each convex projected envelope only at matching heights.
const obstacles = {
  shell:/^(radiator_|perim_|stage_(chair|cushion|curtain|lectern)|fixture_(fan|pendant))/,
  billiards:/^(pool_|armchair_|radiator_|cue_rack_|ball_cabinet_|side_table_|pendant_|beam_soffit)/,
  sky_lounge:/^(chair_sky_|round_table_|piano_|beer_keg_|keg_bar_|bench_|oak_display_|ceiling_(pendant|beam))/,
  floor3_west_kitchen_rooms:/^(workshop_|kitchen_|f3_bath_|kr_wall_)/,
  floor2_west_bathrooms:/^mc_(wall|wc|vanity|partition|dresser|fountain|door)_/,
  floor1_entry_lobby:/^f2_landing_(plaster_|door_cap|door_casing|dado_|crown_)/,
  west_locker_corridor:/^wc_locker/
};
function addObstacle(out,mesh,component) {
  const pos=mesh.geometry.attributes.position, v=mesh.position.clone(), points=[];
  let bottom=Infinity,top=-Infinity;
  for (let i=0;i<pos.count;i++) {
    v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
    bottom=Math.min(bottom,v.y);
    top=Math.max(top,v.y);
    points.push([v.x,v.z]);
  }
  let poly=hull(points);
  if (poly.length<3) return;
  if (mesh.name==='f2_landing_door_casing') {
    // Keep the clear opening out of the convex obstacle. The plaster
    // header is a separate mesh and the moving leaf has a swept zone.
    const [x0,x1,z0,z1]=box(poly);
    const a=landingZ-landing.width_m/2, b=landingZ+landing.width_m/2;
    for (const [low,high] of [[z0,a],[b,z1]]) {
      const jamb=rect(x0,low,x1-x0,high-low);
      out.push({id:component+'/'+mesh.name,poly:jamb,bottom,top,box:box(jamb)});
    }
    return;
  }
  if (mesh.name.startsWith('fixture_fan')) {
    // Enclose the rotating blades for all angles, including the gaps between blades.
    const [x,z]=poly.reduce(([a,b],[u,v])=>[a+u/poly.length,b+v/poly.length],[0,0]);
    const r=Math.max(...poly.map(([u,v])=>Math.hypot(u-x,v-z)))/Math.cos(Math.PI/48);
    poly=Array.from({length:48},(_,i)=>[x+r*Math.cos(i*Math.PI/24),z+r*Math.sin(i*Math.PI/24)]);
  }
  out.push({id:component+'/'+mesh.name,poly,bottom,top,box:box(poly)});
}
function box(poly) {
  const xs=poly.map(p=>p[0]), zs=poly.map(p=>p[1]);
  return [Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)];
}
function intersects([x0,x1,z0,z1],[u0,u1,v0,v1]) {
  return x1>u0 && x0<u1 && z1>v0 && z0<v1;
}

// Read only upward horizontal triangles of named support meshes. Flight treads
// share one source node and retain their individual elevations.
export function indexSupports(roots) {
  const surfaces = [];
  surfaces.obstacles=[];
  for (const [component,root] of Object.entries(roots)) {
    if (!root || !names[component]) continue;
    root.updateWorldMatrix(true,true);
    root.traverse(mesh => {
      const name=mesh.name;
      if (!mesh.isMesh) return;
      if (obstacles[component]?.test(name)) addObstacle(surfaces.obstacles,mesh,component);
      if (!names[component].test(name)) return;
      const pos=mesh.geometry.attributes.position, idx=mesh.geometry.index;
      const v=mesh.position.clone();
      function xyz(i) {
        return v.fromBufferAttribute(pos,idx ? idx.getX(i) : i).applyMatrix4(mesh.matrixWorld).toArray();
      }
      for (let i=0;i<(idx||pos).count;i+=3) {
        const vertices=[xyz(i),xyz(i+1),xyz(i+2)];
        const y=Math.round(vertices[0][1]*1e5)/1e5;
        if (vertices.some(p=>Math.abs(p[1]-y)>1e-5)) continue;
        if (name==='balcony_gallery' && y!==3.85) continue;
        const poly=vertices.map(([x,,z])=>[x,z]).reverse();
        if (cross(...poly)<1e-9) continue;
        surfaces.push({room_id:room(component,name),support_id:component+'/'+name,poly,box:box(poly),y,
          flight:/stair_flight|stair_riser/.test(name),mesh});
      }
    });
  }
  return surfaces;
}
function layer(y) { return y < -2 ? 1 : y>=3.4 ? 3 : 2; }
function surfaceAt(surfaces,x,z,y,excludeId) {
  // Prefer the requested tread when a flight runs above another floor.
  if (y>3.851 || y< -4.121) return null;
  let found=null;
  for (const s of surfaces) {
    if ((excludeId && s.deck===excludeId) || !inside(s.poly,[x,z])) continue;
    // The south turn is suspended over the F2 slab. Match its elevation
    // explicitly, like a tread, so a ground pick cannot jump up 1.925 m.
    if (s.flight || s.support_id==='wrap_staircase/stair_landing_m2') {
      if (Math.abs(s.y-y)<.01) return s;
      continue;
    }
    if (layer(y)!==layer(s.y)) continue;
    if (!found || s.y>found.y) found=s;
  }
  return found;
}
export function resolveSupport(surfaces,x,z,y=0,excludeId=null) {
  const s=surfaceAt(surfaces,x,z,y,excludeId);
  if (!s || s.room_id==='floor1') return null;
  // A continuous slab underneath a closed survey reservation is not usable space.
  if (surfaces.obstacles?.some(o => /restrooms_unverified$|f3_bath_unverified$/.test(o.id)
      && s.y >= o.bottom-.002 && s.y < o.top && inside(o.poly,[x,z]))) return null;
  const {room_id,support_id}=s;
  if (bounds[room_id] && !inside(bounds[room_id],[x,z])) return null;
  return {room_id,support_id,y:s.y};
}
export function addDeck(surfaces,o) {
  const base=resolveSupport(surfaces,o.x,o.z,o.y,o.id);
  if (base && o.poly.length>=3) surfaces.push({...base,deck:o.id,poly:o.poly,y:o.top,support_id:'deck/'+o.id});
}

export const RADIUS=1.22; // inherited preview buffer in metres
export const DOORS=[
  {id:'door_rear_glass',x:7.63,z:-2.53,normal:[-1,0]},
  {id:'door_sw_exit',x:6.88,z:5.54,normal:[-1,-1]},
  {id:'door_nw_exit',x:-6.88,z:5.54,normal:[1,-1]},
  {id:'door_ne_closet',x:-6.88,z:-5.54,normal:[1,1]},
  {id:'door_west_unassigned',x:1.24,y:.28,z:6.30,normal:[0,-1]},
  {id:'gallery_north',x:-5.39,z:7.45,normal:[1,0],width:1.05,y:3.85,room:'west_gallery'},
  {id:'gallery_landing',x:5.39,z:7.08,normal:[-1,0],width:.76,y:3.85,room:'west_gallery',arch:true},
  {id:'f2_landing_door',x:landingX,y:landingY,z:landingZ,normal:[1,0],width:landing.width_m,room:'transition'},
  {id:'billiards_north',x:14.88,z:3.188,normal:[1,0],width:1.10,room:'billiards'},
  {id:'billiards_ne',x:14.88,z:-5.492,normal:[1,0],width:.95,room:'billiards'},
  {id:'sky_west_arch',x:10.485,z:.788,normal:[0,-1],width:1.80,room:'sky_lounge',y:3.85,arch:true},
  {id:'workshop',x:14.84,z:4.288,normal:[1,0],width:1.60,room:'floor3_west_kitchen_rooms',y:3.85}
];
// Unknown handing. Check both possible inward 90° leaf sweeps as warnings.
// The occupied portal marker itself is a hard conflict.
function sweep({x,z,width=.914,normal:[a,b]},side) {
  const n=Math.hypot(a,b), u=a/n, v=b/n;
  const hx=x-side*v*width/2, hz=z+side*u*width/2;
  const points=[[hx,hz]];
  for(let i=0;i<=24;i++) {
    const t=i*Math.PI/48, r=width*Math.cos(t)*side, d=width*Math.sin(t);
    points.push([hx+r*v+d*u,hz-r*u+d*v]);
  }
  return hull(points);
}
export function doorConflict(poly,door) {
  const [a,b]=door.normal, t=(door.width??.914)/(2*Math.hypot(a,b));
  const threshold=hull([[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>[
    door.x+i*b*t+j*.04*a,door.z-i*a*t+j*.04*b
  ]));
  if (overlap(poly,threshold)) return 'blocked';
  if (!door.arch && [-1,1].some(side=>overlap(poly,sweep(door,side)))) return 'possible leaf sweep';
  if (distance(poly,[door.x,door.z])<RADIUS) return 'approach buffer';
  return null;
}
// Only the removable ceremony group leaves the stage. Curtain and perimeter stay solid.
export function stageObstacles(architecture, hidden) {
  return hidden ? architecture.obstacles.filter(o=>!/^shell\/stage_(chair|cushion|lectern)/.test(o.id))
    : architecture.obstacles;
}

// The combined banquet model's convex hull encloses its eight chair sockets.
// Accept a seated figure at a socket only, retaining all other collision checks.
function occupiesChair(a,b) {
  const [table,guest] = a.sku==='guest_seated' ? [b,a] : [a,b];
  if (!['round_60_8chairs','round_60'].includes(table.sku) || guest.sku!=='guest_seated') return false;
  // The centered guest mesh has its hips 195 mm behind its +X facing pivot.
  const dx=guest.x-.195*Math.cos(guest.yaw)-table.x;
  const dz=guest.z+.195*Math.sin(guest.yaw)-table.z;
  const angle=Math.atan2(dz,dx)+(table.yaw||0);
  return dx*Math.cos(guest.yaw)-dz*Math.sin(guest.yaw)<-.915 && Math.abs(table.bottom-guest.bottom)<.002 && Math.abs(Math.hypot(dx,dz)-.92)<.01
    && Math.abs(Math.sin(angle*4))<.04;
}
export function validatePlacement(surfaces,objects) {
  const issues=[];
  const add=(o,msg,hard=true,door_id=null,other_id=null)=>issues.push({id:o.id,hard,reason:o.id+' · '+msg,door_id,other_id});
  for (const [i,o] of objects.entries()) {
    const {poly,bottom,top}=o;
    const envelope=box(poly);
    for (const fixed of surfaces.obstacles||[]) {
      if (fixed.bottom>=top-.001 || bottom>=fixed.top-.001 || !intersects(fixed.box,envelope)) continue;
      if (overlap(poly,fixed.poly)) add(o,'overlaps '+fixed.id);
    }
    const s=surfaceAt(surfaces,o.x,o.z,o.y,o.id);
    const room=s?.room_id;
    const hallCorner=layer(o.y)===2 && Math.abs(o.x)<=X && Math.abs(o.z)<=Z && Math.abs(o.x)+Math.abs(o.z)>X+Z-C;
    if (hallCorner) add(o,'crosses hall boundary at chamfer');
    else if (!s || (bounds[room] && !poly.every(p=>inside(bounds[room],p)))) {
      add(o,'crosses '+(room==='grand_hall'?'hall':room||'support')+' boundary');
    }
    if (s) {
      if (Math.abs(bottom-s.y)>.002) add(o,'base off support');
      if (layer(s.y)===1) add(o,'F1 access unverified');
      if (s.flight || /stair|landing|steps_|corridor|transition/.test(s.support_id+' '+room)) add(o,'circulation reserved');
      let covered=0, crossTier=false;
      for (const t of surfaces) {
        if ((t.deck===o.id && t.deck) || (t.box && !intersects(t.box,envelope))) continue;
        if (t.y<s.y || t.y>=top-.001 || layer(s.y)!==layer(t.y)) continue;
        if (t.y===s.y && t.room_id===room) covered+=area(clip(poly,t.poly));
        if (t.y>s.y && overlap(poly,t.poly)) crossTier=true;
      }
      if (covered<area(poly)-1e-6 || crossTier) add(o,'crosses support edge or tier');
    }
    for (const door of DOORS) {
      const level=door.y||0;
      if (bottom>=level+2.032 || top<=level) continue;
      const problem=doorConflict(poly,door);
      if (problem) add(o,door.id+' '+problem,problem==='blocked',door.id);
    }
    for (const other of objects.slice(0,i)) {
      if (other.bottom>=top-.001 || bottom>=other.top-.001) continue;
      if (occupiesChair(o,other)) continue;
      if (overlap(other.poly,poly)) add(o,'overlaps '+other.id,true,null,other.id);
      else if (/^round_60/.test(o.sku) && /^round_60/.test(other.sku) &&
        (poly.some(p=>distance(other.poly,p)<.91)||other.poly.some(p=>distance(poly,p)<.91))) add(o,'close to '+other.id,false,null,other.id);
    }
  }
  const hardConflicts=issues.filter(i=>i.hard).map(i=>i.reason);
  const warnings=issues.filter(i=>!i.hard).map(i=>i.reason);
  return {issues,hardConflicts,warnings,reasons:[...hardConflicts,...warnings],violations:issues.length};
}

const localHulls = new WeakMap();
export function placementObject(item,THREE) {
  item.updateWorldMatrix(true,true);
  let poly = localHulls.get(item);
  if (!poly) {
    const points = [], inverse = item.matrixWorld.clone().invert();
    const v = new THREE.Vector3();
    item.traverse(m => {
      if (!m.isMesh) return;
      const mat = new THREE.Matrix4().multiplyMatrices(inverse,m.matrixWorld);
      const pos = m.geometry.attributes.position;
      for (let i=0;i<pos.count;i++) {
        v.fromBufferAttribute(pos,i).applyMatrix4(mat);
        points.push([v.x,v.z]);
      }
    });
    poly = hull(points);
    if (poly.length) localHulls.set(item,poly);
  }
  const b = new THREE.Box3().setFromObject(item);
  const {x,y,z} = item.position;
  return {id:item.name, sku:item.userData.sku,yaw:item.rotation.y,x,y,z,bottom:b.min.y,top:b.max.y,
    poly:poly.map(([u,v])=>{
      const w = new THREE.Vector3(u,0,v).applyMatrix4(item.matrixWorld);
      return [w.x,w.z];
    })};
}
