import * as T from 'three';

// The numbered Pearl Street route is in model coordinates, not pixels.
// The east orbit fits between the upper right arch and the fascia.
// [x, height, playhead] for the descending arc and its upward hook.
const pearlPath=[
  [0,15.1,.229],       // 1  Emblem
  [-7.35,14.3,.236],   // 2  West parapet
  [-5.4,10,.241],
  [-1.5,7,.246],
  [5.2,5.6,.253],      // 3  Last rectangular window
  [7.35,8.3,.260],     // 4  East return
  [6.4,10.9,.267],     // 5  Right arch
];

// A reversible arrival field for the upper facade. The swept edge widens
// behind the tip. Compute once, independent of viewport and playback rate.
export function pearlWash(){
  const size=256, data=new Uint8Array(size*size);
  const curve=new T.CatmullRomCurve3(pearlPath.map(p=>new T.Vector3(...p)),false,'catmullrom',.4);
  const samples=curve.getPoints(80);
  for(let j=0;j<size;j++){
    const y=17*(j+.5)/size;
    for(let i=0;i<size;i++){
      const x=18*(i+.5)/size-9;
      let arrival=.272;
      for(const pt of samples){
        const d2=(pt.x-x)**2+(pt.y-y)**2;
        arrival=Math.min(arrival,pt.z+.003*Math.sqrt(d2)+.001*d2);
      }
      data[j*size+i]=Math.round((arrival-.229)/.043*255);
    }
  }
  const texture=new T.DataTexture(data,size,size,T.RedFormat);
  texture.minFilter=texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

// Keep the camera looking into the stroke. Use eased, overlapping moves
// instead of making the camera chase every change in brush direction.
export function streetView(t,aspect){
  const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b);
  const side=ease(.244,.322)-ease(.367,.421);
  const left=ease(.225,.239)-ease(.239,.259);
  const right=ease(.239,.259)-ease(.271,.319);
  const upper=ease(.201,.232)-ease(.238,.255);
  const arch=ease(.253,.277)-ease(.290,.322);
  const pier=ease(.367,.401)-ease(.401,.428);
  const width=T.MathUtils.smoothstep(aspect,.5,1.85);
  return {
    side,
    pan:(-3.4*left+3.5*right+3*pier)*(.22+.78*width),
    lift:(1.65*upper-.85*right+1.75*arch-1.48*pier)*(.75+.25*width),
    orbit:1.48*side-.11*left,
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
