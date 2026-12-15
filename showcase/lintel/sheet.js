import * as T from 'three';

// Only annotations go on this transparent layer. All linework comes from WebGL.
export function annotate(canvas,camera,opacity,landscape,path,hall){
  const g=canvas.getContext('2d');
  const width=canvas.clientWidth,height=canvas.clientHeight;
  const scale=canvas.width/width;
  g.setTransform(scale,0,0,scale,0,0);
  g.clearRect(0,0,width,height);
  if(opacity<=0)return;
  g.globalAlpha=opacity;
  const accent='#b4411d',black='#23392e',paper='#faf6eb';
  const project=(x,z)=>{
    const p=new T.Vector3(x,4.3,z).project(camera);
    return [(1+p.x)*width/2,(1-p.y)*height/2];
  };
  function line(a,b,color=black,w=1){
    g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
  }
  function text(x,y,str,size=11,colour=black){
    g.font='bold '+size+'px ui-monospace,monospace';
    g.textAlign='center';g.textBaseline='middle';
    const span=g.measureText(str).width;
    g.fillStyle=paper;g.fillRect(x-span/2-4,y-size/2-3,span+8,size+6);
    g.fillStyle=colour;g.fillText(str,x,y);
  }
  function dimension(p,q,label){
    const a=project(...p),b=project(...q);
    line(a,b,black,.75);
    for(const [x,y] of [a,b])line([x-4,y+4],[x+4,y-4]);
    const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
    g.save();g.translate(x,y);if(Math.abs(a[1]-b[1])>Math.abs(a[0]-b[0]))g.rotate(-Math.PI/2);
    text(0,0,label,width<600?9:11);g.restore();
  }
  dimension([-9.2,15.405],[-9.2,-15.405],'30.81 m');
  dimension([-7.93,16.8],[7.93,16.8],'15.86 m');
  // The dotted trace is the actual projected camera rail from the stair
  // opening to the switchback. The Pearl approach below F2 is deliberately omitted.
  g.save();g.strokeStyle=accent;g.lineWidth=1.7;g.setLineDash([4,4]);
  g.beginPath();
  const start=(hall-10.5)/path.getLength();
  for(let i=0;i<=900;i++){
    const q=path.getPointAt(start+(1-start)*i/900);
    g.lineTo(...project(q.x,q.z));
  }
  g.stroke();g.restore();
  const size=width<600?9:12;
  for(const [x,z,name] of [[.1,-6.3,'GRAND HALL'],[2.25,11.7,'BILLIARDS'],[.8,-13.3,'DAIS'],[-3.5,5.2,'WEST ROOMS']]){
    text(...project(x,z),name,size,black);
  }
  const a=project(0,7.68),b=project(0,4.5);
  const v=landscape?[7,0]:[0,-7];
  line(a,b,accent,1.8);
  for(const k of [-.55,.55])line(b,[b[0]-v[0]+k*v[1],b[1]-v[1]+k*v[0]],accent,1.8);
  text(...project(0,5.94),'PEARL STAIR',size,accent);
  const [x,y]=project(9.45,-14.3);
  line([x,y],[x+3*v[0],y+3*v[1]],accent,1.5);
  text(x+4.6*v[0],y+4.6*v[1],'N',11,accent);
}
