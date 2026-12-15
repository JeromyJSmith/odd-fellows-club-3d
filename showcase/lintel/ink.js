import * as T from 'three';

// One lit pass. The real clip exposes the back of closed walls, marked in the
// half-float colour buffer so the ink pass can fill them like a section drawing.
export function planRenderer(renderer,scene,building,camera,cues,street,stops){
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
    travel:{value:0},
    hall:{value:stops.hall},dais:{value:stops.dais},west:{value:stops.west},
    passage:{value:stops.passage},billiards:{value:stops.billiards},
    rooms:{value:stops.rooms},switchback:{value:stops.switchback},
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
      uniform float time,travel,hall,dais,west,passage,billiards,rooms,switchback;
      vec3 point(vec2 uv){
        vec4 q=inv*vec4(vec3(uv,texture2D(depthMap,uv).r)*2.-1.,1.);
        return q.xyz/q.w;
      }
      float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.0058388))))-.5;}
      void main(){
        vec2 s=gl_FragCoord.xy;
        vec3 paper=vec3(.959,.944,.904)+.043*grain(s);
        vec3 ink=vec3(.102,.122,.111);
        vec3 sky=mix(paper,mix(vec3(.946,.928,.879),vec3(.75,.836,.905),st.y),smoothstep(.229,.254,time));
        vec3 c=texture2D(imageMap,st).rgb;
        vec3 w=point(st);
        if(texture2D(depthMap,st).r>=.999999){
          gl_FragColor=vec4(sky,1.);
          return;
        }
        if (abs(w.y+.45)<.025) {
          // Keep the cast shadow on the paper. Do not project the masonry
          // reveal stripe across the horizon or leave a hard plane perimeter.
          float shade=1.-smoothstep(.229,.254,time)*(1.-smoothstep(.69,.85,c.r));
          gl_FragColor=vec4(sky*(.85+.15*shade),1.);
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
        vec4 cue=hasMask?texture2D(cueMask,st):vec4(0.);
        bool pavement=w.y<-.005;
        bool envelope=cue.b>.1 && cue.b<.65;
        bool windowPane=cue.b>.4 && cue.b<.65;
        float when;
        float pane=1.,clock=time,feather=.004;
        if(pavement){
          // Jointed concrete at the actual curb step. Follow the corner
          // away from Pearl along the length of the east sidewalk.
          feather=.003;
          bool east=w.x>7.93 && w.z<15.4;
          when=east ? .314+.008*clamp((15.4-w.z)/41.4,0.,1.):
                             .404+.012*clamp((8.-w.x)/12.,0.,1.)+.002*clamp((w.z-15.4)/3.,0.,1.);
          plate=mix(paper,mix(paper,ink,.36*edge),smoothstep(.22,.245,time));
          if(w.y>-.03){
            vec2 joint=abs(fract(w.xz/1.5+.5)-.5);
            vec2 d=joint/max(fwidth(w.xz/1.5),vec2(.0001));
            c*=.63+.37*smoothstep(.0,1.,min(d.x,d.y));
          }
        }else if(envelope && (time<.493 || (w.z>11.3 && w.y<3.5))){
          // Colour the skin only. The rooms behind doors and glazing
          // belong to their own later shots, even at the same depth.
          bool south=w.z>14.8 || (abs(w.x)<2. && w.z>13.05 && w.y<3.5);
          // Crown to curb. The east sweep begins only when the turn has
          // exposed the side wall. Keep the far end behind the near bays.
          float down=clamp((16.5-w.y)/16.5,0.,1.);
          float along=clamp((15.4-w.z)/38.,0.,1.);
          when=.273+.028*down+.014*along;
          if(w.z>12.&&w.x>7.45&&w.y>4.3)when=min(when,.229+.037*down+.013*(15.4-w.z));
          if(south){
            // A continuous slanted cut, starting at the crest.
            when=.229+.00225*(16.5-w.y)+.00060*(7.93-w.x);
            if(w.y<4.30){
              // On the way back, descend the right pier, sweep the
              // two shopfronts and finish at the recessed centre entrance.
              float across=clamp((8.-w.x)/16.,0.,1.);
              float drop=clamp(1.-w.y/4.3,0.,1.);
              float entry=1.-smoothstep(1.,2.5,abs(w.x));
              when=.391+.013*drop+.011*across+entry*.009*drop;
            }
          }
          if(windowPane && !south){
            // The individual pane cue climbs from zero to one. Let its
            // upper leadwork clear first, with no whole-window dissolve.
            pane=smoothstep(.25*down,.73+.25*down,cue.a);
          }
        }else{
          // Route distance is reversible. Keep each room behind its own
          // threshold, including where two floors share the same footprint.
          clock=travel;
          feather=1.05;
          if(w.y<4.25 || (w.z>3.8 && abs(w.x)<1.32 && w.y<5.3 && w.z<7.76)){
            when=max(5.6,16.7-w.z+.25*abs(w.x));
          }else if(w.z<.94){
            if(w.x< -5.68 && w.y>=8.){
              when=west+.4+(.94-w.z);
            }else if(cue.b>.88 || (w.x< -5.68 && w.z> -10.)){
              when=west-2.+1.25*(1.-w.z)+.38*(w.y-4.);
            }else if(w.x< -4.6 && w.z> -11.8){
              when=dais+.83*(w.z+11.8)-.15*(w.y-4.);
            }else{
              // The edge travels just in front of the walker, broadening
              // towards the stage while the west wall awaits the turn.
              float run=.94-w.z;
              when=max(hall+.12,hall-3.3+.79*run+.13*abs(w.x-3.4)-.14*(w.y-4.3));
              if(w.z>.918 && w.y>4.31)when=hall-9.+abs(w.x);
            }
          }else if(w.z>7.76){
            // Follow the east aisle, curl around the first table and
            // sweep the remaining tables towards the west doorway.
            float into=w.z-7.76;
            when=billiards-3.4+into+.34*abs(6.375-w.x);
            // Continue around the table ends without a break in the wipe.
            float across=billiards+3.9+(4.52-w.x)*1.45+.28*(7.-into);
            when=mix(when,across,1.-smoothstep(3.2,5.8,w.x));
          }else if(w.x>5.5 && w.z>=2.45){
            when=passage-3.5+(w.z-2.45)+.3*abs(6.375-w.x);
          }else if(w.x< -5.45 && w.z>1.06){
            when=switchback-4.4+(w.z-2.85)+.38*(w.y-4.);
          }else if(w.x< -1.21 && w.z>3.8){
            when=rooms-3.1+(7.76-w.z)+.31*abs(w.x+2.35);
          }else if(w.x< -1.21){
            when=rooms+3.+(-w.x-2.4);
          }else if(w.x>4.25){
            when=passage-4.4+(w.x-4.25);
          }else{
            when=hall-10.3+(3.85-w.z)*.55+1.1*abs(w.x);
          }
        }
        // Let the ink fall away gradually into the actual material.
        // Exterior cues are in timeline units, interior cues in metres.
        float fill=pane*smoothstep(when,when+feather,clock);
        if(cue.g>.5 && !pavement)fill=cue.r;
        // Cut faces carry a negative red marker, never a cyan pigment.
        if(c.r<0.)fill=0.;
        // Short contact shadows from nearby surfaces in the same depth pass.
        float occlusion=0.;
        vec3 normal=normalize(cross(dFdx(w),dFdy(w)));
        if(fill>0.){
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
        vec3 col=mix(plate,lit,fill);
        if(pavement){
          // Fade the edges of the context into the sheet instead of
          // cutting off the roads in mid-air.
          float road=max(max(w.x-10.5,w.z-17.8),max(-w.z-19.,-w.x-8.));
          col=mix(col,sky,smoothstep(.55,4.7,road));
        }
        gl_FragColor=vec4(col,1.);
      }
    `
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
  return (progress,height,state,travel)=>{
    cut.constant=height;
    renderer.localClippingEnabled=state.hasLayers;
    renderer.clippingPlanes=state.hasLayers?[]:[cut];
    uniforms.hasMask.value=state.hasColors || progress>=.22;
    marker.value=progress<.229?1:0;
    const {width,height:h}=renderer.domElement;
    target.setSize(width,h);
    uniforms.pixel.value.set(1/width,1/h);
    uniforms.inv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    uniforms.time.value=progress;
    uniforms.travel.value=travel;
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    if(uniforms.hasMask.value){
      mask.setSize(width,h);
      const visible=street.visible;
      street.visible=false;
      try{cues.drawMask(renderer,scene,mask)}
      finally{street.visible=visible}
    }
    renderer.setRenderTarget(null);
    renderer.render(screen,quad);
  };
}
