// A single studio renders both catalog previews (at build time) and local uploads.
// Frame projected vertices so a tall mic, a flat stage and a clustered group all fit.
import * as T from 'three';

const views = {
  mixing_board:[.46,.88,1], foh_console:[-1,.68,.44], projection_screen:[1,.21,.33],
  stage_truss_rig:[1,.24,.29], fabric_drape_wall:[1,.22,.34], drum_kit:[-.94,.6,-.44],
  pa_speaker_stack:[1,.27,.48],vip_lounge_pod:[-.56,.62,-1],guitar_on_stand:[-.48,.25,-1],
  floor_uplight:[1,.89,.56], camera_360_rig:[1,.15,.4], mic_stand:[.54,.25,1]
};

export async function createPropStudio() {
  const options={antialias:true, alpha:true, preserveDrawingBuffer:true};
  const renderer = T.WebGLRenderer ? new T.WebGLRenderer(options)
    : new T.WebGPURenderer({...options,forceWebGL:true});
  if (renderer.init) await renderer.init();
  renderer.setSize(420,300,false);
  renderer.setClearColor(0,0);
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-1.4,1.4,1,-1,.01,40);
  const light=(color,intensity,x,y,z)=>{
    const sun=new T.DirectionalLight(color,intensity);
    sun.position.set(x,y,z);
    scene.add(sun);
  };
  scene.add(new T.HemisphereLight(0xfff8ed,0x9dacc8,1.65));
  light(0xffedd1,2.4,3,6,4);
  light(0xd1e5ff,1.25,-4,2,3);
  light(0xfffaf0,2.9,1,4,-4);
  const v=new T.Vector3(), frame=new T.Box3();
  return {
    render(template, name='') {
      const model=template.clone(true);
      const box=new T.Box3().setFromObject(model,true);
      if(box.isEmpty()) throw Error('No visible geometry');
      const size=box.getSize(new T.Vector3());
      const center=box.getCenter(new T.Vector3());
      const rig=new T.Group();
      rig.add(model);
      model.position.sub(center);
      rig.scale.setScalar(1/Math.max(size.x,size.y,size.z,1e-6));
      const view=views[name] || (size.z>size.x ? [1,.48,.55] : [.55,.48,1]);
      camera.position.set(...view).normalize().multiplyScalar(5);
      camera.lookAt(0,0,0);
      camera.updateMatrixWorld();
      rig.updateMatrixWorld(true);
      frame.makeEmpty();
      const mat=new T.Matrix4();
      rig.traverseVisible(o=>{
        const pos=o.geometry?.attributes.position;
        if(!pos)return;
        mat.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);
        for(let i=0;i<pos.count;i++)frame.expandByPoint(v.fromBufferAttribute(pos,i).applyMatrix4(mat));
      });
      if(frame.isEmpty()) throw Error('Empty projection');
      frame.getCenter(v);
      camera.translateX(v.x);
      camera.translateY(v.y);
      frame.getSize(v);
      camera.zoom=.88/Math.max(v.x/2.8,v.y/2,.001);
      camera.updateProjectionMatrix();
      scene.add(rig);
      try {
        renderer.render(scene,camera);
        return renderer.domElement.toDataURL('image/webp',.94);
      } finally { scene.remove(rig); }
    },
    dispose(){renderer.dispose()}
  };
}
