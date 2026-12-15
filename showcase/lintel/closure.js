import * as T from 'three';

// Keep the inhabited middle floor exposed until the roof pass. A single
// vertical plane admits all the overhead layers together, bottom to top
// at the same plan coordinate. The F3 exterior walls grow with the shell.
function coversRoom(part,node,groups){
  if(groups.includes('ceiling')||groups.includes('roof'))return true;
  if(part==='skyLounge'||part==='kitchen')return true;
  if(part==='exterior'&&groups.includes('floor3_exterior')){
    return !/^(wall_brick|ea_arch|f3_arch)/.test(node);
  }
  if(part==='staircase')return /_f3_|newel_arrival/.test(node);
  if(part==='shell')return /^(balcony_gallery|balc_(?!alcove)|cornice_)/.test(node);
  return /ceiling|soffit/.test(node);
}
export function installClosure(renderer,root){
  renderer.localClippingEnabled=true;
  const plane=new T.Plane(new T.Vector3(.22,0,1).normalize(),-20);
  const layers=[],materials=new Map();
  root.traverse(o=>{
    if(!o.isMesh)return;
    const groups=[];
    for(let parent=o.parent;parent!==root;parent=parent.parent)groups.unshift(parent.name);
    if(!coversRoom(groups[0],o.name,groups))return;
    layers.push(o);
    // A material may also be used on a wall that must remain visible.
    const clipped=mat=>{
      if(!materials.has(mat)){
        const copy=mat.clone();
        copy.clippingPlanes=[plane];
        copy.clipShadows=true;
        materials.set(mat,copy);
      }
      return materials.get(mat);
    };
    o.material=Array.isArray(o.material)?o.material.map(clipped):clipped(o.material);
  });
  return amount=>{
    plane.constant=-18+42*amount;
    for(const o of layers)o.visible=amount>0;
    return amount>0?layers.length:0;
  };
}
