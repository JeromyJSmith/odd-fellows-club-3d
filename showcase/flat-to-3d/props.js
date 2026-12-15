import * as T from 'three';

// Presentation objects live outside the released building graph.
export function studyProps(scene){
  const group=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
  };
  function make(parent,geometry,color,x,y,z){
    const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,side:T.DoubleSide}));
    m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; parent.add(m);return m;
  }
  const box=(p,c,x,y,z,w,h,d)=>make(p,new T.BoxGeometry(w,h,d),c,x,y,z);
  const rod=(p,c,a,b,r)=>{
    const A=new T.Vector3(...a),B=new T.Vector3(...b);
    const beam=make(p,new T.CylinderGeometry(r,r,A.distanceTo(B),10),c,0,0,0);
    beam.position.lerpVectors(A,B,.5);
    beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());
  };
  const gold=0xe48b26, black=0x282721, cream=0xffefca;
  const crane=group(scene,-13,0,4),boom=group(crane,0,21,0);
  box(crane,black,0,.4,0,4,.8,4);
  for(const side of [-1,1]){
    for(const z of [-.6,.6])box(crane,gold,side*.6,10.5,z,.12,21,.12);
    for(let i=0;i<14;i++){
      const d=i%2?.6:-.6;
      rod(crane,gold,[side*.6,i*1.5,d],[side*.6,(i+1)*1.5,-d],.075);
      rod(crane,gold,[d,i*1.5,side*.6],[-d,(i+1)*1.5,side*.6],.075);
    }
    box(boom,gold,9,0,side*.5,36,.18,.16);
    for(let i=-9;i<27;i++){
      rod(boom,gold,[i,0,side*.5],[i+.5,1,0],.061);
      rod(boom,gold,[i+1,0,side*.5],[i+.5,1,0],.061);
    }
    rod(boom,black,[0,5,0],[side<0?-8:24,0,0],.055);
  }
  box(boom,gold,9,1,0,36,.16,.15);
  box(boom,gold,0,2.5,0,.48,5,.48);
  box(boom,black,-7.4,-.8,0,2.7,1.55,1.4);
  box(boom,0x314855,.9,-1,0,1.7,1.9,1.6);
  const rope=box(boom,black,13,-4,0,.075,1,.075);
  const hook=box(boom,gold,13,-8,0,.5,.7,.45);
  function lift(x,y,z) {
    boom.rotation.y=-Math.atan2(z-4,x+13);
    hook.position.set(Math.hypot(x+13,z-4),y,0);
    rope.scale.y=21-y;
    rope.position.set(hook.position.x,-rope.scale.y/2,0);
    hook.position.y-=21;
  }
  const desk=group(scene);
  box(desk,0x302620,0,-1.5,0,160,1,150);
  box(desk,0x33433f,0,-.93,0,65,.12,53);
  for(let i=0;i<3;i++)box(desk,0xe1cda4,0,-.77+i*.27,-2,23-i*.45,.26,44-i*.45);
  const lamp=group(desk,-23,0,2);
  make(lamp,new T.CylinderGeometry(3.9,4,.65,40),black,0,-.51,0);
  rod(lamp,black,[0,0,0],[-6,14,0],.42);
  rod(lamp,black,[-6,14,0],[6,21,2],.42);
  const shade=make(lamp,new T.CylinderGeometry(1.2,4.8,5,40,1,true),0xb95222,6,19,2);
  shade.rotation.z=.56;
  const bulb=new T.Vector3(-15.8,17,4);
  const globe=make(desk,new T.SphereGeometry(1.55,28,14),cream,...bulb.toArray());
  globe.material.emissive.set(cream);
  const light=new T.PointLight(0xffd697,1400,80,2);
  light.position.copy(bulb);desk.add(light);
  const figure=group(desk,1.5,0,17);
  make(figure,new T.SphereGeometry(.15,16,8),black,0,1.62,0);
  box(figure,black,0,1.12,0,.38,.72,.25);
  for(const sign of [-1,1])box(figure,black,.11*sign,.4,0,.14,.82,.15);
  for(let i=0;i<3;i++){
    const pencil=group(desk,16+i*1.6,-.45,7);
    pencil.rotation.y=-.25;
    box(pencil,i===1?black:gold,0,0,0,.65,.65,21);
    const end=make(pencil,new T.ConeGeometry(.44,2,8),cream,0,0,11.5);
    end.rotation.x=Math.PI/2;
  }
  return {crane,lift,desk,bulb,figure,light};
}
