import * as T from 'three';

// One lit pass. The real clip exposes the back of closed walls, marked in the
// half-float colour buffer so the ink pass can fill them like a section drawing.
export function planRenderer(renderer,scene,building,camera){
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
  const screen=new T.Scene(), quad=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms={
    imageMap:{value:target.texture},depthMap:{value:target.depthTexture},
    inv:{value:new T.Matrix4()},pixel:{value:new T.Vector2()},time:{value:0},colors:{value:new T.Vector4()}
  };
  const shader=new T.ShaderMaterial({uniforms,
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D imageMap,depthMap;
      uniform mat4 inv;
      uniform vec2 pixel;
      uniform float time;
      uniform vec4 colors;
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
          gl_FragColor=vec4(mix(paper,vec3(.88,.91,.94),smoothstep(0.,1.,colors.x)),1.);
          return;
        }
        if (abs(w.y+.045)<.012) {
          // Keep the cast shadow on the paper. Do not project the masonry
          // reveal stripe across the horizon or leave a hard plane perimeter.
          float shade=1.-smoothstep(0.,1.,colors.x)*(1.-smoothstep(.69,.85,c.r));
          gl_FragColor=vec4(mix(paper,vec3(.88,.91,.94),smoothstep(0.,1.,colors.x))*(.85+.15*shade),1.);
          return;
        }
        vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
        float jump=max(length(point(st+dx)+point(st-dx)-2.*w),
                       length(point(st+dy)+point(st-dy)-2.*w));
        float edge=smoothstep(.017,.076,jump);
        float l=dot(max(vec3(0.),c),vec3(.25,.65,.1));
        float hatch=step(.82,fract((s.x+s.y)*.146))*smoothstep(.18,.93,1.-l);
        vec3 plate=mix(paper*(.94+.06*min(1.,l)-.095*hatch),ink,edge);
        if(c.r<0.) plate=mix(ink,paper*.77,smoothstep(.032,.06,time)*(1.-edge));
        if(c.r< -1.5) plate=mix(paper*.86,ink,max(edge,.24*step(.8,fract((s.x-s.y)*.12))));
        // Draw the whole facade in colour before approaching it. The rooms
        // behind its doors wait for their own stationary material passes.
        float pass=colors.x;
        bool inside=abs(w.x)<7.48 && w.z> -14.95 && w.y<13.57;
        if(inside && w.z<12.9 && w.y<7.85 && abs(w.x)<1.30 && w.z>.94)
          pass=mix(colors.x,colors.y,smoothstep(.414,.454,time));
        // At the hall threshold, include glazing and the wall beyond it.
        // The facade is out of sight by then.
        if(w.z<.67 && w.y>4.08)pass=mix(pass,colors.z,smoothstep(.527,.555,time));
        if(inside && w.x< -5.55 && w.z<1.13 && w.z> -3.1 && w.y<9.85)
          pass=mix(pass,colors.w,smoothstep(.789,.814,time));
        // This sweep only crosses the screen with the camera at rest.
        float front=mix(-.135,1.135,pass);
        float d=front-dot(st,vec2(.78,.22));
        // Short contact shadows from nearby surfaces in the same depth pass.
        float occlusion=0.;
        vec3 normal=normalize(cross(dFdx(w),dFdy(w)));
        if(d>-.12){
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
        vec3 col=mix(plate,lit,smoothstep(-.12,.12,d));

        gl_FragColor=vec4(col,1.);
      }
    `
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
  return (progress,height,colors)=>{
    cut.constant=height;
    marker.value=progress<.226?1:0;
    uniforms.colors.value.fromArray(colors);
    const {width,height:h}=renderer.domElement;
    target.setSize(width,h);
    uniforms.pixel.value.set(1/width,1/h);
    uniforms.inv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    uniforms.time.value=progress;
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    renderer.render(screen,quad);
  };
}
