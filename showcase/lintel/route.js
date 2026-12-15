import * as T from 'three';

// The red pencil line on A–102, in world metres. The drawing projects
// two levels onto the same sheet. Rise to the gallery, retrace its stair,
// then loop through the hall again and take the east passage to Billiards.
export function buildRoute(arrival){
  const points=[],stops={};
  function add(x,z,y=5.95,mark){
    if(mark)stops[mark]=points.length;
    points.push(new T.Vector3(x,y,z));
  }
  const middle=(...pairs)=>pairs.forEach(([x,z,mark])=>add(x,z,5.95,mark));
  add(0,20,1.77);
  for(const [x,y,z] of arrival.slice(3,18))add(x,z,y);
  middle([3.418,0,'hall'],[3.47,-2.8],[3.57,-6.25],[2.75,-9.05],[1.2,-10.45,'dais'],
    [-.8,-10.88],[-2.27,-10.1],[-2.87,-8.25],[-2.97,-5.3],[-3.43,-2.55],[-4.4,-.55,'west']);
  const stair=arrival.slice(27,36);
  for(const [x,y,z] of stair)add(x,z,y);
  add(-6.7,-5,9.8);
  add(-6.64,-7.15,9.8,'gallery');
  add(-6.52,-10.75,9.8);
  add(-6.26,-11.72,9.8);
  add(-5.94,-11.45,9.8);
  add(-5.94,-9.1,9.8);
  add(-5.94,-5.4,9.8);
  for(const [x,y,z] of stair.slice().reverse())add(x,z,y);
  middle([-4.4,-.55,'return'],[-3.44,-1.1],[-1.6,-1.17],[-.36,-1.55],[-.63,-3.18],
    [.18,-3.93],[.7,-3.43],[.38,-2.36],[-.38,-2.03],[-2.74,-3.37],[-3.24,-5.31],
    [-2.82,-6.67],[.4,-6.8],[3.74,-6.59],[4.26,-5.8],[3.49,-1.5],[3.418,.73,'exit'],
    [3.59,1.48],[5.06,1.71],[6.11,1.9],[6.375,2.65,'passage'],[6.53,5.17],
    [6.375,7.85,'billiards'],[6.38,10.33],[6.49,13.15],[6.12,14.04],
    [5.54,13.39],[5.35,10.25],[4.73,9.15],[3.11,8.82],[1.87,9.46,'tables'],
    [1.53,12.9],[1.09,13.75],[-1.25,13.92],[-1.83,13.45],[-2.28,10.3],
    [-2.30,7.8,'rooms'],[-2.42,5.38],[-2.42,3.86,'door'],[-2.62,2.37],[-3.79,1.87],
    [-5.81,1.81],[-6.83,2.1],[-6.97,2.85,'switchback']);
  add(-6.97,4.53,6.91);
  add(-6.97,6.28,7.87);
  add(-6.78,6.99,7.87);
  add(-6.02,6.94,7.87);

  const path=new T.CatmullRomCurve3(points);
  path.arcLengthDivisions=points.length*100;
  const lengths=path.getLengths(),length=path.getLength();
  const metres=Object.fromEntries(Object.entries(stops).map(([key,i])=>
    [key,lengths[Math.round(i*path.arcLengthDivisions/(points.length-1))]]));
  const at=m=>path.getPointAt(T.MathUtils.clamp(m/length,0,1));
  const ramp=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
  // Sample the heading in distance, unwrap turns before smoothing, then
  // budget time for rotation. This keeps the eye ahead of the feet even
  // on tight hairpins, and gives the same pose on rewind and direct seek.
  const n=Math.ceil(length/.05),ds=length/n,raw=[],samples=[];
  for(let i=0;i<=n;i++){
    const m=i*ds,dir=at(m+1.12).sub(at(m+.08));
    if(m>length-.82)dir.lerp(new T.Vector3(0,.45,-1),ramp(length-.82,length-.08,m));
    let yaw=Math.atan2(dir.x,-dir.z);
    const prev=raw[i-1]?.yaw??yaw;
    yaw=prev+Math.atan2(Math.sin(yaw-prev),Math.cos(yaw-prev));
    const pitch=Math.atan2(dir.y,Math.hypot(dir.x,dir.z))*.72;
    raw.push({yaw,pitch});
  }
  const window=(x,a,b,c,d)=>ramp(a,b,x)-ramp(c,d,x);
  const {hall,dais,west,gallery,billiards,rooms}=metres;
  let elapsed=0;
  for(let i=0;i<=n;i++){
    const m=i*ds;
    let yaw=0,pitch=0,sum=0;
    for(let j=-35;j<=35;j++){
      const w=1+Math.cos(j*Math.PI/36),q=raw[T.MathUtils.clamp(i+j,0,n)];
      yaw+=w*q.yaw;pitch+=w*q.pitch;sum+=w;
    }
    yaw/=sum;
    pitch/=sum;
    // Ease towards the stage and look across the balustrade during
    // the long gallery pass, keeping the adjacent return flight in view.
    yaw+=.37*window(m,15.7,17.7,18,20);
    yaw-=.17*window(m,19,20.8,21.5,23);
    yaw-=.41*window(m,hall,hall+4,dais-4,dais-1);
    yaw+=.72*window(m,dais-5,dais-2,dais-.45,dais+3);
    pitch-=.13*window(m,14,17,19,21);
    pitch-=.11*window(m,hall-2,hall+1,hall+4,dais-3);
    yaw+=.38*window(m,dais,dais+4,west-4,west);
    yaw+=.68*window(m,gallery-4,gallery,gallery+1,gallery+5);
    yaw-=.57*window(m,gallery+5,gallery+7,gallery+10,gallery+14);
    pitch+=.14*window(m,hall+3,dais-2,dais+1,dais+5);
    pitch-=.36*window(m,gallery-4,gallery,gallery+10,gallery+14);
    pitch-=.15*window(m,billiards-1,billiards+2,rooms-2,rooms+1);
    if(i){
      const prev=samples[i-1];
      const speed=m<hall?2.15:2.52;
      elapsed+=Math.hypot(ds/speed,(yaw-prev.yaw)/1.14,(pitch-prev.pitch)/.95);
    }
    samples.push({m,yaw,pitch,elapsed});
  }
  // Keep the existing editor's entry and hall marks. Allocate the rest
  // of the timeline by travel time, including all new rooms.
  const anchors=[[0,.47],[hall,.62],[dais,.70],[length,1]];
  const span=anchors.map(([m,p])=>[samples[Math.round(m/ds)].elapsed,p]);
  // The marked viewpoint is just inside the chamfer. Keep the walking
  // distance fixed while the visitor turns left to the east windows.
  const doorway=.7235, glass=.731, back=.7385, join=.746;
  const [start,finish]=span.slice(-2);
  const secondsAt=p=>T.MathUtils.mapLinear(p,start[1],finish[1],start[0],finish[0]);
  const stop=secondsAt(doorway),panSeconds=5.6;
  const exit=secondsAt(join)+2*panSeconds;
  span.splice(-1,1,[stop,doorway],[stop+panSeconds,glass],[stop+2*panSeconds,back],
    [exit,join],[elapsed+2*panSeconds,1]);
  function segment(s,key){
    let i=1;
    while(i<span.length-1&&s>span[i][key])i++;
    return [span[i-1],span[i]];
  }
  const timeAt=m=>{
    const walked=samples[Math.round(m/ds)].elapsed;
    const sec=walked>stop?walked+2*panSeconds:walked;
    const [[a,p],[b,q]]=segment(sec,0);
    return T.MathUtils.mapLinear(sec,a,b,p,q);
  };
  const marks=Object.fromEntries(Object.entries(metres).map(([key,m])=>[key,timeAt(m)]));
  marks.doorway=doorway;
  marks.glass=glass;
  function pace(p){
    const [[a,t],[b,u]]=segment(p,1);
    return (b-a)/(u-t);
  }
  // A single frame can cross from a short chapter to a long one.
  // Carry seconds across the join so the frame cannot inherit the
  // preceding chapter's scale and lurch forward at the dais.
  function advance(p,seconds){
    const [[a,t],[b,u]]=segment(p,1);
    const next=T.MathUtils.clamp(T.MathUtils.mapLinear(p,t,u,a,b)+seconds,0,span.at(-1)[0]);
    const [[c,v],[d,w]]=segment(next,0);
    return T.MathUtils.mapLinear(next,c,d,v,w);
  }
  function pose(p){
    const [[a,t],[b,u]]=segment(p,1);
    const clock=T.MathUtils.mapLinear(Math.max(.47,p),t,u,a,b);
    const sec=clock-T.MathUtils.clamp(clock-stop,0,2*panSeconds);
    const turn=ramp(doorway,glass,p)-ramp(glass,back,p);
    let l=0,r=n;
    while(r-l>1){
      const k=(l+r)>>1;
      if(samples[k].elapsed<sec)l=k;else r=k;
    }
    const mix=k=>T.MathUtils.mapLinear(sec,samples[l].elapsed,samples[r].elapsed,samples[l][k],samples[r][k]);
    const yaw=mix('yaw'),pitch=mix('pitch'),m=mix('m');
    const entry=at(m);
    // Aim between the two middle panes. Unwrap the angle across south
    // so the camera never takes the long way around through the stair.
    const east=7.7-entry.x,north=entry.z+6.7;
    const delta=Math.atan2(east,north)-yaw;
    const bearing=yaw+turn*Math.atan2(Math.sin(delta),Math.cos(delta));
    const tilt=T.MathUtils.lerp(pitch,Math.atan2(7.4-entry.y,Math.hypot(east,north)),turn);
    const target=new T.Vector3().setFromSphericalCoords(5,Math.PI/2-tilt,Math.PI-bearing).add(entry);
    return {entry,target,m,turn};
  }
  return {path,pose,pace,advance,marks,metres,length};
}
