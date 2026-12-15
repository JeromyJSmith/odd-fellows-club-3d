// One reversible timeline. The camera settles before each material pass and
// remains parked for a few seconds after the last surface has changed.
export const duration=240;
export const reveals=[
  {name:'Pearl Street', start:.307,end:.348,resume:.368},
  {name:'Public stair', start:.483,end:.509,resume:.523},
  {name:'Grand Hall', start:.656,end:.696,resume:.716},
  {name:'West stair', start:.891,end:.915,resume:.930}
];
export const chapters=[
  [0,'Plan','Middle floor','A–102   /   MODEL DIMENSIONS'],
  [.105,'Rise','Walls in section','02   /   VERTICAL CUT'],
  [.301,'Pearl St','Pearl Street','03   /   CENTRAL ENTRY'],
  [.478,'Stair','The public stair','04   /   GROUND TO MIDDLE'],
  [.650,'Hall','Grand Hall','05   /   MIDDLE FLOOR'],
  [.760,'Dais','North dais','06   /   STAGE END'],
  [.885,'West stair','West stair','07   /   GALLERY ACCESS'],
  [.992,'Gallery','West gallery','08   /   TOP FLOOR']
];
export const clamp=x=>Math.max(0,Math.min(1,x));
export function ramp(a,b,p){
  const t=clamp((p-a)/(b-a));
  return t*t*(3-2*t);
}
// Blend in and out over the first and last sixth of each walk. In between,
// maintain a steady pace instead of accelerating through the middle.
function travel(a,b,p){
  const t=clamp((p-a)/(b-a)), edge=1/6;
  const s=Math.min(t,1-t);
  const d=(s<edge?s*s/(2*edge):s-edge/2)/(1-edge);
  return t<.5?d:1-d;
}
export function timing(p){
  const rise=ramp(.005,.16,p);
  const close=travel(.18,.226,p);
  const turn=ramp(.228,.297,p);
  const approach=travel(reveals[0].resume,.445,p);
  const colors=reveals.map(({start,end})=>clamp((p-start)/(end-start)));
  const chapter=[0,.027,.228,.474,.636,.742,.827,.961].findLastIndex(t=>p>=t);
  return {rise,close,turn,approach,colors,chapter};
}

// Allocate time for turning as well as metres walked. Near the landing and
// the west door a few steps include a right angle turn.
export function makeRoute(path,direction){
  const last=path.points.length-1;
  const legs=[
    [.445,.474,4],                       // inside the central doors
    [reveals[1].resume,.646,17],         // first full view of the hall
    [reveals[2].resume,.756,20],         // dais
    [.767,.883,28],                      // foot of the gallery flight
    [reveals[3].resume,.992,last]
  ];
  let from=0;
  const samples=legs.map(([start,end,to])=>{
    const lo=from/last, hi=to/last;
    from=to;
    let prev=path.getPoint(lo), view=direction(lo);
    const cost=[0], steps=64*(to-Math.round(lo*last));
    for(let i=1;i<=steps;i++){
      const t=lo+(hi-lo)*i/steps;
      const point=path.getPoint(t), next=direction(t);
      cost.push(cost[i-1]+Math.hypot(point.distanceTo(prev),2.8*next.angleTo(view)));
      prev=point;view=next;
    }
    return {start,end,lo,hi,cost};
  });
  return p=>{
    for(const {start,end,lo,hi,cost} of samples){
      if(p<=start)return lo;
      if(p>=end)continue;
      const d=travel(start,end,p)*cost.at(-1);
      const i=cost.findIndex(v=>v>=d);
      if(i<=0)return i===0?lo:hi;
      const f=(d-cost[i-1])/(cost[i]-cost[i-1]);
      return lo+(hi-lo)*(i-1+f)/(cost.length-1);
    }
    return 1;
  };
}
