import * as T from 'three';

// One lit pass. The real clip exposes the back of closed walls, marked in the
// half-float colour buffer so the ink pass can fill them like a section drawing.
export function planRenderer(renderer,scene,building,camera,cues){
  const cut = new T.Plane(new T.Vector3(0,-1,0),5.5);
  renderer.clippingPlanes=[cut];
  const seen=new Set();
  const marker={value:1};
  building.root.traverse(obj=>{
    if(!obj.isMesh) return;
    for(const mat of [obj.material].flat()){
      if(seen.has(mat)||mat.transparent) continue;
      seen.add(mat);
      mat.side=T.DoubleSide;
      obj.geometry.computeBoundingBox();
      const sizes=obj.geometry.boundingBox.getSize(new T.Vector3()).toArray().sort((a,b)=>a-b);
      // Thin partitions read as solid ink. Wide slabs and reserved restroom
      // volumes need a light hatch so a horizontal cut cannot flood the page.
      const fill=sizes[1]>2.45 && sizes[2]>3.4 && /slab|ceiling|deck|floor|unverified|roof/i.test(obj.name)?-2:-1;
      mat.customProgramCacheKey=()=>String(fill);
      mat.onBeforeCompile=shader=>{
        shader.uniforms.mark=marker;
        shader.fragmentShader='uniform float mark;\n'+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
          '#include <opaque_fragment>\nif (!gl_FrontFacing && mark>0.) gl_FragColor.r='+fill+'.;');
      };
    }
  });
  const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)});
  const mask=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  const screen=new T.Scene(), quad=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms={
    cueMask:{value:mask.texture},hasMask:{value:false},
    imageMap:{value:target.texture},depthMap:{value:target.depthTexture},
    inv:{value:new T.Matrix4()},pixel:{value:new T.Vector2()},time:{value:0}
  };
  const shader=new T.ShaderMaterial({uniforms,
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D imageMap,depthMap,cueMask;
      uniform bool hasMask;
      uniform mat4 inv;
      uniform vec2 pixel;
      uniform float time;
      vec3 point(vec2 uv){
        vec4 q=inv*vec4(vec3(uv,texture2D(depthMap,uv).r)*2.-1.,1.);
        return q.xyz/q.w;
      }
      float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.0058388))))-.5;}
      void main(){
        vec2 s=gl_FragCoord.xy;
        vec3 paper=vec3(.959,.944,.904)+.043*grain(s);
        vec3 ink=vec3(.102,.122,.111);
        vec3 c=texture2D(imageMap,st).rgb;
        vec3 w=point(st);
        if(texture2D(depthMap,st).r>=.999999){
          gl_FragColor=vec4(mix(paper,vec3(.88,.91,.94),smoothstep(.21,.36,time)),1.);
          return;
        }
        if (abs(w.y+.045)<.012) {
          // Keep the cast shadow on the paper. Do not project the masonry
          // reveal stripe across the horizon or leave a hard plane perimeter.
          float shade=1.-smoothstep(.24,.34,time)*(1.-smoothstep(.69,.85,c.r));
          gl_FragColor=vec4(mix(paper,vec3(.88,.91,.94),smoothstep(.21,.36,time))*(.85+.15*shade),1.);
          return;
        }
        vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
        float jump=max(length(point(st+dx)+point(st-dx)-2.*w),
                       length(point(st+dy)+point(st-dy)-2.*w));
        float edge=smoothstep(.017,.076,jump);
        float l=dot(max(vec3(0.),c),vec3(.25,.65,.1));
        float hatch=step(.82,fract((s.x+s.y)*.146))*smoothstep(.18,.93,1.-l);
        vec3 plate=mix(paper*(.94+.06*min(1.,l)-.095*hatch),ink,edge);
        if(c.r<0.) plate=ink;
        if(c.r< -1.5) plate=mix(paper*.86,ink,max(edge,.24*step(.8,fract((s.x-s.y)*.12))));
        // The wave advances in building coordinates. Hold the gallery in ink
        // until the camera turns west, even while looking across the hall.
        float reveal=.31+(15.4-w.z)*.0109;
        if(w.z>12.9) reveal=.29+.005*(w.x+8.);
        if(w.z<1.) reveal=.53+(.9-w.z)*.0095+.002*(7.-w.x);
        if(w.x< -4.6 && w.z<1.) reveal=.74+.007*(w.y-4.3)-.004*w.z;
        float d=time-reveal;
        vec2 cue=hasMask?texture2D(cueMask,st).rg:vec2(0.);
        // Short contact shadows from nearby surfaces in the same depth pass.
        float occlusion=0.;
        vec3 normal=normalize(cross(dFdx(w),dFdy(w)));
        if(cue.g>.5?cue.r>0.:(time>.264 && d>-.014)){
          vec2 v=vec2(1.,0.);
          for(int i=0;i<12;i++){
            vec3 delta=point(st+v*pixel*(2.+float(i)*1.17))-w;
            float extent=length(delta);
            occlusion+=max(dot(normal,delta)/max(.001,extent)-.095,0.)*(1.-smoothstep(.12,.85,extent));
            v=mat2(-.737,.676,-.676,-.737)*v;
          }
        }
        vec3 radiance=max(c,vec3(0.))*exp(-.136*occlusion);
        vec3 lit=pow(radiance/(.98+.42*radiance),vec3(.45455));
        vec3 col=mix(plate,lit,smoothstep(-.012,.012,d));
        col=mix(col,vec3(.91,.35,.11),.86*(1.-smoothstep(.00045,.0018,abs(d))));
        // Negative red marks a cut face, not a cyan material.
        if(cue.g>.5) col=c.r<0.?plate:mix(plate,lit,cue.r);
        gl_FragColor=vec4(col,1.);
      }
    `
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
  return (progress,height,state)=>{
    cut.constant=height;
    renderer.localClippingEnabled=state.hasLayers;
    renderer.clippingPlanes=state.hasLayers?[]:[cut];
    uniforms.hasMask.value=state.hasColors;
    marker.value=progress<.25?1:0;
    const {width,height:h}=renderer.domElement;
    target.setSize(width,h);
    uniforms.pixel.value.set(1/width,1/h);
    uniforms.inv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    uniforms.time.value=progress;
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    if(state.hasColors){
      mask.setSize(width,h);
      cues.drawMask(renderer,scene,mask);
    }
    renderer.setRenderTarget(null);
    renderer.render(screen,quad);
  };
}
