import * as T from 'three';

// One arc around the corner. Track along the glazing as the orbit
// changes direction so the frame keeps moving through the east view.
export function streetView(t,aspect){
  const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b);
  const corner=.45*ease(.08,.209)*(1-ease(.224,.264));
  const side=corner+ease(.264,.34)-ease(.34,.424);
  const east=ease(.231,.264)-ease(.264,.32);
  const returnTurn=ease(.348,.39)-ease(.39,.424);
  const width=T.MathUtils.smoothstep(aspect,.5,1.85);
  return {
    side,
    pan:(4.6*corner+1.8*east+1.4*returnTurn)*(.25+.75*width),
    lift:1.3*(ease(.222,.248)-ease(.248,.279))-1.45*ease(.364,.423),
    track:2.5*(ease(.298,.355)-ease(.355,.408)),
    orbit:1.49*side,
  };
}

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
    // Pearl panes are revealed per fragment by the same wash as their
    // frames. Only the east panes have an independent lighting sequence.
    const start=z>15 ? .224 :
      stained ? .332+(-z-2)*.00155 : .320+.00055*(11-y)+.00019*(14-z);
    const original=mat.emissiveIntensity;
    if(!stained)mat.emissive.set(0xffe6c6);
    const light=o.userData.streetLamp={value:0};
    lamps.push({mat,stained,start,original,light});
  });
  return t=>{
    const intensities=[];
    for(const {mat,stained,start,original,light} of lamps){
      const on=T.MathUtils.smoothstep(t,start,start+.005);
      const fade=T.MathUtils.smoothstep(t,.416,.465);
      light.value=on;
      mat.emissiveIntensity=stained ? T.MathUtils.lerp(1.6*on,original,fade) : .66*on;
      if(stained)intensities.push(mat.emissiveIntensity);
    }
    return intensities;
  };
}
