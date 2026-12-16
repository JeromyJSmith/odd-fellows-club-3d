import {DOORS,RADIUS} from './planner.js';

// Metres in designer coordinates. Bounds are inset from the tier changes,
// leaving the seven door thresholds and their approach strips outside.
const floor = [-4.58,6.12,-4.66,4.66], dais = [-6.94,-5.14,-2.75,2.75];
const gallery = [-4,4,6.55,7.75], rad = Math.PI/180;
const tidy = x=>Math.round(x*10000)/10000;
const face = (x,z,tx,tz)=>tidy(Math.atan2(z-tz,tx-x)/rad);
const figures = ['guest_figure_a','guest_figure_c','guest_figure_b'];

export function pack(i,catalogMeta) {
  const cat = catalogMeta instanceof Map ? Object.fromEntries(catalogMeta) :
    Array.isArray(catalogMeta) ? Object.fromEntries(catalogMeta.map(m=>[m.sku,m])) : catalogMeta;
  const items=[], boxes=[], capture_cameras=[], lanes=[];
  const circle=i.mode==='round', focus=circle?0:-5.95;
  function put(sku,x,z,rot_deg=0,role='furniture',y=0,opts={}) {
    const m=cat[sku];
    if (!m) return false;
    const c=Math.abs(Math.cos(rot_deg*rad)), s=Math.abs(Math.sin(rot_deg*rad));
    const w=opts.custom_d_m??m.width_m??m.d_m, d=opts.custom_w_m??m.depth_m??m.w_m;
    const a=(w*c+d*s)/2,b=(w*s+d*c)/2, h=opts.custom_h_m??m.height_m??m.h_m;
    const [l,r,f,k]=y===3.85?gallery:y===.457?dais:floor;
    if (!(x-a>=l && x+a<=r && z-b>=f && z+b<=k)) return false;
    // Distance from the portal center to the nearest point on the AABB.
    if(DOORS.some(door=>Math.abs((door.y??0)-y)<1 &&
      Math.max(0,Math.abs(x-door.x)-a)**2 + Math.max(0,Math.abs(z-door.z)-b)**2 < RADIUS**2))return false;
    if(boxes.some(t=>y<t.top-.001 && y+h>t.y+.001 && Math.abs(x-t.x)<a+t.a+.025 && Math.abs(z-t.z)<b+t.b+.025)) return false;
    // Preserve a clear center ray between each lens and its subject.
    if(y===0 && h>1.32 && lanes.some(([px,pz,ux,uz,len])=>{
      const t=(x-px)*ux+(z-pz)*uz;
      return t>0 && t<len && Math.abs((x-px)*uz-(z-pz)*ux)<a*Math.abs(uz)+b*Math.abs(ux)+.09;
    })) return false;
    boxes.push({x,z,a,b,y,top:y+h});
    items.push({sku,role,x:tidy(x),y,z:tidy(z),rot_deg,...opts});
    return true;
  }
  const rigs={
    wide:['camera_broadcast_tripod',4.75,0,.305,1.524,'Master wide',62],
    reverse:['crowd_reaction_cam_mic',circle?-2.7:-1.75,-3.88,.185,1.46,'Audience reverse',76],
    roving:['camera_roving_gimbal',.6,3.88,.2855,1.48,'Dance floor',70],
    balcony:['camera_broadcast_tripod',0,7.14,.305,1.524,'Balcony wide',70]
  };
  for(const key of new Set(i.cameras??[])){
    if(!Object.hasOwn(rigs,key)) continue;
    const [sku,x,z,offset,height,label,fov]=rigs[key], y=key==='balcony'?3.85:0;
    const id='cam_'+key, yaw=face(x,z,focus,0);
    if(!put(sku,x,z,yaw,'capture',y,{id,label}))continue;
    const len=Math.hypot(focus-x,z),ux=(focus-x)/len,uz=-z/len;
    capture_cameras.push({id,label,pos:[tidy(x+ux*offset),tidy(y+height),tidy(z+uz*offset)],tgt:[focus,circle?1.8:1.95,0],fov});
    lanes.push([x,z,ux,uz,y?len*.35:len]);
  }
  const stage=(sku,x,z,role='stage',rot=0)=>put(sku,x,z,rot,role,.457);
  if(circle){
    put('big_stage_deck',0,0,0,'stage',0,{custom_d_m:2.8,custom_w_m:3,custom_h_m:.32});
    put('improv_stools',-.78,0,90,'stage',.32);
    put('actor_performer_lead',.15,-.36,0,'cast',.32);
    put('guest_figure_c',.55,.68,135,'cast',.32);
  }else if(i.mode==='dj'){
    stage('dj_booth_pa',-5.68,0);
    stage('actor_musician_pose',-6.52,0,'cast');
  }else if(i.mode==='karaoke'||i.mode==='concert'||i.band){
    stage('mic_stand',-5.52,0,'stage',180);
    stage('actor_performer_lead',-6.34,.64,'cast');
    stage('guest_figure_a',-6.22,-.31,'cast');
    stage('stage_monitor',-5.47,-.76);
    if(i.band){
      stage('keyboard_on_stand',-6.19,-2);
      stage('actor_musician_pose',-6.49,-1.28,'cast');
      stage('guitar_on_stand',-5.56,1.67);
      stage('actor_musician_pose',-6.44,1.89,'cast');
      put('drum_kit',-3.67,2.54,0,'stage');
    }
  }else if(i.podium || ['panel','keynote'].includes(i.mode)){
    stage('podium_lectern',-5.6,0);
    stage('actor_performer_lead',-6.39,0,'cast');
    if(i.mode==='panel')for(const side of [-1,1]){
      stage('improv_stools',-5.67,side*1.68,'stage',90);
      stage('actor_musician_pose',-6.49,side*1.68,'cast');
    }
  }
  if(i.band||['dj','concert','karaoke'].includes(i.mode)){
    for(const side of [-1,1]){
      put('pa_speaker_stack',-4.18,side*4.1,0,'sound');
      put('subwoofer_dual18',-3.39,side*4.07,0,'sound');
    }
  }

  // Try venue anchors before deterministic grid fallback. Stop on the
  // first unplaceable copy, so huge counts cannot force unbounded work.
  const grid=[];
  for(let z=4.28;z>=0;z-=.21)for(let x=5.74;x>=-4.28;x-=.22)
    grid.push([x,z],[x,-z]);
  function repeat(sku,n,anchors,rot=0,role='furniture'){
    let next=0;
    for(let j=0;j<n;j++){
      const fit=([x,z,angle=rot])=>put(sku,x,z,angle,role);
      if(anchors.some(fit))continue;
      while(next<grid.length && !fit(grid[next]))next++;
      if(next===grid.length)break;
      next++;
    }
  }
  const rows=[-2.99,.24,3.47].flatMap(x=>[ [x,-1.72],[x,1.72] ]);
  repeat('round_60_8chairs',i.rounds,rows);
  repeat('bar_8ft',i.bars,[[5.51,2.92],[5.51,-2.92],[-.65,-4.08,0]],90);
  repeat('vip_lounge_pod',i.lounges,[[3.2,-3.4],[3.2,3.4]]);
  repeat('rect_8ft',i.rect8,[[2,-4.1],[-1,4.1]]);
  repeat('rect_6ft',i.rect6,[[2,4.1],[-1,-4.1]]);
  if(i.foh){
    repeat('foh_console',1,[[5.06,-1.26],[5.06,1.26]],0,'production');
    const desk=items.find(t=>t.sku==='foh_console');
    if(desk && !put('crew_tech_foh',desk.x+.76,desk.z,180,'crew')){
      repeat('crew_tech_foh',1,[[desk.x-.76,desk.z,0],[desk.x,desk.z-1.02,-90],[desk.x,desk.z+1.02,90]],180,'crew');
    }
    repeat('mixing_board',1,[[5.43,1.17],[5.43,-2.56]],90,'production');
  }
  repeat('highboy_30',i.highboys,[-.55,3.56,1.91,-2.6,4.96].flatMap(x=>[[x,-4.05],[x,4.05]]));
  for(const [sku,n] of Object.entries(i.extras??{})){
    if(Object.hasOwn(cat,sku))repeat(sku,n,[]);
  }

  let remaining=i.crowd??0;
  const tables=items.filter(t=>t.sku==='round_60_8chairs');
  // The eight seats are sockets inside the combined table hull. Shift the
  // figure pivot inward by .195 m so hips land exactly on the .92 m ring.
  for(const deg of [0,180,90,270,45,225,135,315])for(const t of tables){
    if(remaining<=0)break;
    items.push({sku:'guest_seated',role:'guest',x:tidy(t.x+.725*Math.cos(deg*rad)),y:0,
      z:tidy(t.z+.725*Math.sin(deg*rad)),rot_deg:180-deg});
    remaining--;
  }
  const spots=[];
  if(circle){
    for(const radius of [2.65,3.75,4.5,5.4])for(let j=0;j<32;j++){
      const angle=((j*9)%32)*Math.PI/16;
      spots.push([radius*Math.cos(angle),radius*Math.sin(angle)]);
    }
  }else{
    for(const x of [-2.57,-.68,1.21,3.1,4.99])
      for(const z of [-1.23,1.23,2.95,-2.95,0])spots.push([x,z]);
  }
  // A failed candidate never becomes free during this solve. Each SKU
  // therefore scans each list at most once even at saturation.
  const cursors=new Map();
  function audience(sku,points){
    const key=sku+(points===grid?'_grid':'_anchor');
    let index=cursors.get(key)??0;
    while(index<points.length){
      const [x,z]=points[index++];
      if(put(sku,x,z,face(x,z,focus,0),'guest')){
        cursors.set(key,index);
        return true;
      }
    }
    cursors.set(key,index);
    return false;
  }
  let j=0;
  while(remaining>0){
    const count=j++%3===1?3:4;
    if(remaining>=count && audience(count===4?'guest_crowd_cluster':'guest_group_3',spots)){
      remaining-=count;
    }else{
      const sku=figures[j%3];
      if(!audience(sku,spots)&&!audience(sku,grid))break;
      remaining--;
    }
  }
  let balcony=i.balcony;
  for(let k=0;k<10 && balcony>0;k++){
    const x=(k%2?1:-1)*(.44+.793*Math.floor(k/2));
    if(put(figures[k%3],x,7.14,face(x,7.14,focus,0),'guest',3.85))balcony--;
  }
  return {items,capture_cameras};
}
