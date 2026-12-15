import * as T from 'three';

// Recover positions from the very same depth buffer as the lit view. The scan
// stays on the masonry when the lens opens, including on reverse playback.
export function drawingPass(renderer) {
  const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)});
  const screen=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const u={
    lit:{value:target.texture}, depth:{value:target.depthTexture},
    pixel:{value:new T.Vector2()}, inversePV:{value:new T.Matrix4()},
    ink:{value:0}, mode:{value:0}, front:{value:0}, bulb:{value:new T.Vector3()}
  };
  const surface=new T.ShaderMaterial({
    uniforms:u,vertexShader:`
      varying vec2 st;
      void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D lit,depth;
      uniform mat4 inversePV;
      uniform vec2 pixel;
      uniform vec3 bulb;
      uniform float mode,front,ink;
      vec3 point(vec2 xy){
        vec4 q=inversePV*vec4(2.*vec3(xy,texture2D(depth,xy).r)-1.,1.);
        return q.xyz/q.w;
      }
      void main(){
        vec3 paper=vec3(.949,.937,.906), colour=texture2D(lit,st).rgb;
        colour=pow(max(vec3(0.),colour),vec3(.45455));
        colour=min(colour,vec3(1.));
        if(texture2D(depth,st).r<.999999){
          vec3 w=point(st);
          float dx=distance(w,point(st+vec2(pixel.x,0.)));
          float dy=distance(w,point(st+vec2(0.,pixel.y)));
          float ex=distance(w,point(st-vec2(pixel.x,0.)));
          float ey=distance(w,point(st-vec2(0.,pixel.y)));
          float jump=max(abs(dx-ex),abs(dy-ey));
          float edge=smoothstep(.025,.125,jump);
          float l=dot(colour,vec3(.28,.57,.15));
          float hatch=step(.78,fract((gl_FragCoord.x+gl_FragCoord.y)/5.))*smoothstep(.28,.75,1.-l);
          vec3 plate=mix(paper*(.79+.21*l-.16*hatch),vec3(.105,.10,.09),edge*.96);
          float d=100.;
          if(mode==2.) d=w.x-front;
          if(mode==3.) d=w.z-front;
          if(mode==7.) d=w.x+w.y-front;
          if(mode==6.) {
            d=distance(w,bulb)-front;
            plate=colour;
          }
          float amount=(mode==1.||mode==4.) ? ink : smoothstep(-.04,.04,d);
          if(mode==5.) amount=0.;
          colour=mix(colour,plate,amount);
          colour=mix(colour,vec3(1.,.49,.105),1.-smoothstep(.015,.082,abs(d)));
        }
        gl_FragColor=vec4(colour,1.);
      }`
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),surface));
  return (world,camera,mode,front,ink,bulb)=>{
    const {width,height}=renderer.domElement;
    target.setSize(width,height);
    u.pixel.value.set(1/width,1/height);
    u.inversePV.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    u.mode.value=mode; u.ink.value=ink; u.front.value=front; u.bulb.value.copy(bulb);
    renderer.setRenderTarget(target);
    renderer.render(world,camera);
    renderer.setRenderTarget(null);
    renderer.render(screen,ortho);
  };
}

// Intersect triangles in building metres. Each visible segment belongs to the
// actual cut face rather than a projected bounding rectangle.
export function sectionInk(parts,axis,cut) {
  const lines=[],a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
  for(const {mesh,box,visible} of parts){
    if(!visible || box.min[axis]>=cut || box.max[axis]<=cut) continue;
    const {index,attributes:{position}}=mesh.geometry;
    const vertex=(v,i)=>v.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(mesh.matrixWorld);
    for(let i=0;i<(index||position).count;i+=3){
      vertex(a,i);vertex(b,i+1);vertex(c,i+2);
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        if((p[axis]>cut)===(q[axis]>cut))continue;
        const v=p.clone().lerp(q,(cut-p[axis])/(q[axis]-p[axis]));
        v[axis]+=axis==='x'?.006:-.006;
        lines.push(v);
      }
    }
  }
  return new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0x2f2116}));
}
