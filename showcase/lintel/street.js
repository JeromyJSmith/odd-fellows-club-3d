import * as T from 'three';

// The same preview curb and apron extents used by the designer. Keep context
// separate from the nine model components and their editable cue bounds.
export function streetContext(){
  const street=new T.Group();
  function slab(x0,x1,z0,z1,y,depth,color){
    const mesh=new T.Mesh(new T.BoxGeometry(x1-x0,depth,z1-z0),
      new T.MeshStandardMaterial({color,roughness:.96}));
    mesh.position.set((x0+x1)/2,y-depth/2,(z0+z1)/2);
    mesh.receiveShadow=true;
    street.add(mesh);
  }
  slab(-12.6,10.5,-26,17.8,-.01,.16,0xb7aa92);
  slab(-26,26,17.8,30,-.15,.28,0x494f58);
  slab(10.5,26,-26,17.8,-.15,.28,0x494f58);
  return street;
}

// Each leaded pane retains its own photographic emissive texture. Animate
// intensity only on the street side. Inside, use the designer's original light.
export function streetWindows(exterior){
  const lamps=[];
  exterior.traverse(o=>{
    if(!o.isMesh)return;
    // Use the glass surface as the depth sample, not the room behind it.
    if(o.material.transparent)o.material.depthWrite=true;
    if(!/^(sg|ea_arch|fe_win|f1e_win|oculus|f2_win|f3_arch)_glass_/.test(o.name))return;
    const mat=o.material, stained=o.name.startsWith('sg_');
    const {y,z}=new T.Box3().setFromObject(o).getCenter(new T.Vector3());
    // Pearl upper arches before the lower sash. On 16th the sweep
    // follows the turn, then the four stained panels light in sequence.
    const start=z>15 ? .230+.00135*(16.5-y) :
      stained ? .332+(-z-2)*.00155 : .320+.00055*(11-y)+.00019*(14-z);
    const original=mat.emissiveIntensity;
    if(!stained)mat.emissive.set(0xffb562);
    const light=o.userData.streetLamp={value:0};
    lamps.push({mat,stained,start,original,light});
  });
  return t=>{
    const intensities=[];
    for(const {mat,stained,start,original,light} of lamps){
      const on=T.MathUtils.smoothstep(t,start,start+.005);
      const fade=T.MathUtils.smoothstep(t,.416,.465);
      light.value=on;
      mat.emissiveIntensity=stained ? T.MathUtils.lerp(1.6*on,original,fade) : 1.02*on;
      if(stained)intensities.push(mat.emissiveIntensity);
    }
    return intensities;
  };
}
