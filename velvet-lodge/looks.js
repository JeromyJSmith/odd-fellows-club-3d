// How surfaces and air look, on top of the baked light: fine grain, bumps and gloss from noise, light through thin things, a rim of light on edges,
// live shadows of whoever moves, a mirror image in the polished floors, shade in corners, and haze that the stage beams shine through.
// Phones keep the surface work and skip the extra passes. ?fx=0 shows everything without any of it, for comparing.
import * as THREE from 'three';
import { Pass, FullScreenQuad } from './vendor/jsm/postprocessing/Pass.js';
import { LITE } from './files.js';
export const FX = new URLSearchParams(location.search).get('fx') !== '0', FULL = FX && !LITE;

// ------------------------------------------------ what each material is made of: grain size (per metre), colour, bump height (metres), gloss; light through it
const KIND = [
  [/^(skin|people)/, [70, .05, .00016, .05]], [/^(velvet|drape|oxblood|suit|dress|trouser|shirt|denim|knit|vest|tee|strap|pillow|pouf|cloth|seat|satin|tie|felt|fur|rug|tweed|gear_grille|sheer|basket)/, [150, .11, .00030, .06]], [/^(leather|trunk|shoe|vinyl|gear_black|book)/, [120, .10, .00035, .16]],
  [/^(hall_white|hall_ceiling|cream|warm_plaster|wall_|ceiling|trim_|rail_|beam_|radiator|track|art_print|paper)/, [22, .045, .0006, .07]], [/^(ebony|walnut|floor|oak|honey|stage_deck|carved|mission|golden|closet_wal|blind|maple|rosewood|cue|stick|bark)/, [34, .09, .0003, .14]],
  [/^(brass_hammered)/, [55, .05, .0010, .10]], [/^(brass|chrome|gilt|cymbal|gold|iron|chair_gold|shaker|white_iron)/, [40, .05, .00004, .13]], [/^(terracotta|soil|glaze|drumhead)/, [38, .12, .0007, .12]], [/^(leaf|stem|rose|petal)/, [45, .14, .0005, .10]], [/^(marble|checker|guitar|ball|ivory|key|guard|pearl|mug|glass_none)/, [18, .02, 0, .05]], [/^hair/, [190, .16, .0005, .10]], [/^ground/, [60, .05, 0, .03]]];
const THIN = [[/^leaf|^stem/, [.62, 1, .16, .42]], [/^(rose|petal)/, [1, .34, .30, .50]], [/^(sheer|pillow_cream|cloth_event)/, [1, .80, .58, .30]], [/^(drape|velvet|dress|satin)/, [1, .30, .18, .16]], [/^(wax|rshade|shade)/, [1, .55, .24, .55]], [/^(ivory|marble)/, [1, .7, .5, .10]]];
const pick = (L, n) => L.find(([r]) => r.test(n))?.[1], FLOOR = /^(floor|oak_floor|honey_floor|checker)$/;
function grain(name, s, id) {
  if (s.es || s.trans || /^(mirror|night|screen|glass|lens)/.test(name)) return [1, 0, 0, 0];
  if (id === 'out' && name.startsWith('own')) return s.metal ? [40, .04, 0, .10] : s.color && !s.tex && s.rough > .8 && s.color[0] > s.color[2] * 1.7 ? [13, .24, .0016, .06] : s.rough > .7 ? [13, .035, .0009, .06] : [30, .05, .0004, .10];      // rough sandstone: pale and dark patches; then plaster, and paint
  return pick(KIND, name) || [30, .04, .0002, .08];
}
const HEAD = `uniform vec4 uGrain, uThin; uniform float uRim, dGrain, dThin, dRim; varying vec3 vObj;
float hash3( vec3 p ) { p = fract( p * .1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float corner( vec3 i, vec3 f, vec3 o ) { vec3 q = i + o; float a = hash3( q ) * 6.28318, z = hash3( q + 17.3 ) * 2. - 1.; return dot( vec3( cos( a ) * sqrt( 1. - z * z ), sin( a ) * sqrt( 1. - z * z ), z ), f - o ); }
float perlin( vec3 p ) { vec3 i = floor( p ), f = p - i, u = f * f * f * ( f * ( f * 6. - 15. ) + 10. ); vec2 e = vec2( 0., 1. );
  return 1.5 * mix( mix( mix( corner( i, f, e.xxx ), corner( i, f, e.yxx ), u.x ), mix( corner( i, f, e.xyx ), corner( i, f, e.yyx ), u.x ), u.y ), mix( mix( corner( i, f, e.xxy ), corner( i, f, e.yxy ), u.x ), mix( corner( i, f, e.xyy ), corner( i, f, e.yyy ), u.x ), u.y ), u.z ); }
`;
const SHADOW = `uniform sampler2D uSh; uniform mat4 uShM; uniform float uShOn;
float moved( vec3 p, vec3 n ) { vec4 q = uShM * vec4( p + n * .02, 1. ); vec3 c = q.xyz * .5 + .5; if ( uShOn <= 0. || min( c.x, c.y ) < .01 || max( c.x, c.y ) > .99 ) return 0.;
  float a = 6.28318 * fract( 52.98292 * fract( dot( floor( gl_FragCoord.xy ), vec2( .06711, .00584 ) ) ) ), gap = 0., k = 0., s = 0.; mat2 r = mat2( cos( a ), sin( a ), - sin( a ), cos( a ) );
  for ( int i = 0; i < 5; i ++ ) { float t = float( i ) * 2.4; float d = texture2D( uSh, c.xy + r * vec2( cos( t ), sin( t ) ) * ( .3 + .17 * float( i ) ) * .013 ).r; if ( d < c.z - .004 ) { gap += c.z - d; k ++; } } if ( k < .5 ) return 0.;
  float w = clamp( gap / k * .055, .0012, .013 );      // the higher the thing that throws it, the softer the edge
  for ( int i = 0; i < 14; i ++ ) { float t = float( i ) * 2.4; s += step( texture2D( uSh, c.xy + r * vec2( cos( t ), sin( t ) ) * sqrt( ( float( i ) + .5 ) / 14. ) * w ).r, c.z - .004 ); } return s / 14.; }
`;
const none = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); none.needsUpdate = true;
const SH = { uSh: { value: none }, uShM: { value: new THREE.Matrix4() }, uShOn: { value: 0 } }, MIR = { uRe: { value: none }, uReM: { value: new THREE.Matrix4() } }, MINE = {}, mine = id => MINE[id] ??= { value: 0 }, SUN = new THREE.Vector3(.42, 1, -.34).normalize();

// Adds all of it to a room material. Runs after the room's own shader changes.
export const DIAL = { grain: { value: 1 }, thin: { value: 1 }, rim: { value: 1 } };      // for tests: 0 switches one of them off
export function surface(m, name, s, id, group) {
  if (!FX) return; const g = grain(name, s, id), thin = pick(THIN, name) || [0, 0, 0, 0], folk = name === 'people_all', floor = FULL && id !== 'out' && FLOOR.test(name), cast = FULL && id === 'hall' && !folk, solid = !s.trans && !s.es, was = m.onBeforeCompile, key = m.customProgramCacheKey;
  const U = { uGrain: { value: new THREE.Vector4(...g) }, uThin: { value: new THREE.Vector4(...thin) }, uRim: { value: !solid || group !== 'V' ? 0 : folk ? 1.15 : .28 } }, light = id === 'out' ? '' : 'relight';
  m.onBeforeCompile = (sh, r) => {
    was(sh, r); Object.assign(sh.uniforms, U, { dGrain: DIAL.grain, dThin: DIAL.thin, dRim: DIAL.rim }, floor ? { ...MIR, uReOn: mine(id) } : {}, cast ? SH : {}); sh.vertexShader = 'varying vec3 vObj;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    sh.fragmentShader = HEAD + (cast ? SHADOW : '') + (floor ? 'uniform sampler2D uRe; uniform mat4 uReM; uniform float uReOn;\n' : '') + sh.fragmentShader
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
	float gSkin = ${folk ? '1. - smoothstep( .003, .009, abs( vTint.a - .52 ) )' : '0.'};
	if ( uGrain.y * dGrain > 0. ) { vec3 gp = vObj * uGrain.x; float foot = max( length( dFdx( gp ) ), length( dFdy( gp ) ) ), near = 1. - smoothstep( .3, .9, foot ), wide = 1. - smoothstep( 1.6, 5., foot );
	  float fine = near > 0. ? perlin( gp ) * near : 0., broad = wide > 0. ? perlin( gp * .17 + 9.7 ) * wide : 0., amt = ${folk ? 'mix( 1.6, .55, gSkin )' : '1.'};
	  diffuseColor.rgb *= 1. + uGrain.y * amt * ( broad * 1.1 + fine * .9 ); roughnessFactor = clamp( roughnessFactor + uGrain.w * ( broad + fine * .5 ), .04, 1. );
	  if ( near > 0. && uGrain.z > 0. ) { float h = fine * uGrain.z * amt; vec3 sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); float det = dot( sx, r1 ) * faceDirection; vec3 gd = sign( det ) * ( dFdx( h ) * r1 + dFdy( h ) * r2 ); normal = normalize( max( abs( det ), 1e-12 ) * normal - gd ); } }${floor ? '\n	roughnessFactor *= .72;' : ''}`)
      .replace('\nvec3 gIrr = irradiance;', `${cast ? '\nif ( uShOn > 0. ) { vec3 sw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, sn = ( uCam * vec4( nonPerturbedNormal, 0. ) ).xyz; float up = smoothstep( .15, .6, dot( sn, vec3( ' + SUN.toArray().map(v => v.toFixed(4)) + ' ) ) ); if ( up > 0. ) irradiance *= 1. - .62 * up * moved( sw, sn ); }' : ''}
	{ vec3 bd = ( uCam * vec4( normal - nonPerturbedNormal, 0. ) ).xyz; irradiance *= clamp( 1. + dot( bd, vec3( .34, .80, .46 ) ), .55, 1.5 )${folk ? ' * 1.3' : ''}; }      // baked light has no direction of its own, so bumps are lit from above
	vec3 gIrr = irradiance;${floor ? `
	{ vec3 fw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( uReOn > 0. && fw.y < .06 && fw.y > -.05 ) { vec3 fn = ( uCam * vec4( normal, 0. ) ).xyz; vec4 q = uReM * vec4( fw, 1. ); if ( q.w > 0. ) { vec2 ru = q.xy / q.w + fn.xz * .045; vec3 rc = min( textureLod( uRe, ru, 1.2 + 3.6 * roughnessFactor ).rgb, vec3( 6. ) ); radiance = mix( radiance, rc * 1.5, uReOn ); } } }` : ''}`)
      .replace('#include <opaque_fragment>', solid ? `{ vec3 vv = normalize( vViewPosition ); float nv = saturate( dot( normal, vv ) );
	  vec4 th = ${folk ? 'mix( uThin, vec4( 1., .30, .16, .30 ), gSkin )' : 'uThin'}; if ( th.a * dThin > 0. ) { vec3 back = ${light}( getIBLIrradiance( - normal ) ) * .3; back = min( back, gIrr * 1.6 + .02 ); outgoingLight += diffuseColor.rgb * th.rgb * ( back * .7 + gIrr * .35 * ( 1. - nv ) ) * th.a * .3183; }
	  if ( uRim * dRim > 0. ) { vec3 behind = ${light}( getIBLIrradiance( normalize( normal - vv * 1.4 ) ) ) * .3; outgoingLight += min( behind, vec3( 1.2 ) ) * pow( 1. - nv, 3. ) * uRim * ( .30 + diffuseColor.rgb ); } }
	#include <opaque_fragment>` : '#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => key.call(m) + `|${solid ? 1 : 0}${floor ? 1 : 0}${cast ? 1 : 0}${folk ? 1 : 0}`;
}

// ------------------------------------------------ the extra passes
const QUAD = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 1., 1. ); }';
class Air extends Pass {                  // corner shade in the alpha, lit haze in the colour, at half size; then laid over the picture
  constructor(cam) {
    super(); this.cam = cam; this.half = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); const v4 = () => new THREE.Vector4();
    this.u = { tD: { value: null }, uP: { value: new THREE.Matrix4() }, uPi: { value: new THREE.Matrix4() }, uW: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() }, uAir: { value: new THREE.Vector4() }, uT: { value: 0 }, uAp: { value: Array.from({ length: 4 }, v4) }, uAx: { value: Array.from({ length: 4 }, v4) }, uBc: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) }, uTop: { value: 9 } };
    this.a = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: QUAD, fragmentShader: `uniform highp sampler2D tD; uniform mat4 uP, uPi, uW; uniform vec2 uPx; uniform vec4 uAir, uAp[4], uAx[4]; uniform vec3 uBc[4]; uniform float uT, uTop; varying vec2 vUv;
vec3 at( vec2 u ) { vec4 p = uPi * vec4( vec3( u, texture2D( tD, u ).r ) * 2. - 1., 1. ); return p.xyz / p.w; }
float h3( vec3 p ) { p = fract( p * .1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float n3( vec3 p ) { vec3 i = floor( p ), f = p - i; f = f * f * ( 3. - 2. * f ); vec2 e = vec2( 0., 1. ); return mix( mix( mix( h3( i ), h3( i + e.yxx ), f.x ), mix( h3( i + e.xyx ), h3( i + e.yyx ), f.x ), f.y ), mix( mix( h3( i + e.xxy ), h3( i + e.yxy ), f.x ), mix( h3( i + e.xyy ), h3( i + 1. ), f.x ), f.y ), f.z ); }
void main() {
  vec3 p = at( vUv ), l = at( vUv - vec2( uPx.x, 0. ) ), r = at( vUv + vec2( uPx.x, 0. ) ), d = at( vUv - vec2( 0., uPx.y ) ), t = at( vUv + vec2( 0., uPx.y ) );
  vec3 n = normalize( cross( abs( r.z - p.z ) < abs( p.z - l.z ) ? r - p : p - l, abs( t.z - p.z ) < abs( p.z - d.z ) ? t - p : p - d ) );
  vec2 c = mod( floor( gl_FragCoord.xy ), 4. ); float b = fract( ( c.x * 5. + c.y * 7. ) / 16. + .03 ), dist = - p.z, ao = 0.; 
  if ( dist < 40. ) { float R = min( .42, dist * .22 ), rad = R * uP[1][1] * .5 / dist; for ( int i = 0; i < 12; i ++ ) { float k = ( float( i ) + b ) / 12., a = float( i ) * 2.4 + b * 6.28318; vec3 v = at( vUv + vec2( cos( a ) * uPx.x / uPx.y, sin( a ) ) * rad * k ) - p; float q = dot( v, v ); ao += max( 0., dot( v, n ) - .012 - dist * .0025 ) / ( sqrt( q ) + .02 ) * max( 0., 1. - q / ( R * R ) ); } ao = clamp( ao / 12. * 2.6, 0., 1. ); }
  vec3 haze = vec3( 0. );
  if ( uAir.a > 0. ) { vec3 o = uW[3].xyz, w = ( uW * vec4( p, 1. ) ).xyz - o; float far = length( w ), len = min( far, 15. ), st = len / 12.; w /= far;
    for ( int i = 0; i < 12; i ++ ) { vec3 x = o + w * st * ( float( i ) + b ); if ( x.y > uTop ) continue; float m = n3( x * .9 + vec3( uT * .05, - uT * .03, uT * .02 ) ), dn = ( .35 + 1.3 * m * m ) * exp( - max( 0., x.y ) * .16 ); vec3 s = uAir.rgb;
      for ( int j = 0; j < 4; j ++ ) { vec3 v = x - uAp[j].xyz; float h = dot( v, uAx[j].xyz ); if ( h > 0. && h < 8.5 ) { float w0 = .035 + h * .0606, q = length( v - uAx[j].xyz * h ) / w0; s += uBc[j] * smoothstep( 1., .15, q ) * pow( 1. - h / 8.5, 1.3 ); } }
      haze += s * dn * st; } haze *= uAir.a; }
  gl_FragColor = vec4( haze, 1. - ao ); }` }));
    this.v = { tC: { value: null }, tA: { value: this.half.texture }, tD: this.u.tD, uPi: this.u.uPi, uHp: { value: new THREE.Vector2() }, uAo: { value: .8 } };
    this.b = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.v, depthTest: false, depthWrite: false, vertexShader: QUAD, fragmentShader: `uniform sampler2D tC, tA; uniform highp sampler2D tD; uniform mat4 uPi; uniform vec2 uHp; uniform float uAo; varying vec2 vUv;
float z( vec2 u ) { float d = texture2D( tD, u ).r * 2. - 1.; return - ( uPi[2][2] * d + uPi[3][2] ) / ( uPi[2][3] * d + uPi[3][3] ); }
void main() { vec4 c = texture2D( tC, vUv ), s = vec4( 0. ); c.rgb = clamp( c.rgb, 0., 60. ); float z0 = z( vUv ), k = 0.; vec2 o = ( floor( vUv / uHp - .5 ) + .5 ) * uHp;
  for ( int x = -1; x < 3; x ++ ) for ( int y = -1; y < 3; y ++ ) { vec2 u = o + vec2( x, y ) * uHp; float w = 1e-4 + exp( - abs( z( u ) - z0 ) / ( .03 + .02 * z0 ) ); s += texture2D( tA, u ) * w; k += w; } s /= k;
  float l = dot( c.rgb, vec3( .3, .6, .1 ) ); gl_FragColor = vec4( c.rgb * mix( 1., s.a, uAo * ( 1. - smoothstep( .5, 1.6, l ) ) ) + s.rgb, c.a ); }` }));
  }
  setSize(w, h) { const a = Math.max(1, w >> 1), b = Math.max(1, h >> 1); this.half.setSize(a, b); this.u.uPx.value.set(1 / a, 1 / b); this.v.uHp.value.set(1 / a, 1 / b); }
  render(r, write, read) { const c = this.cam; this.u.tD.value = read.depthTexture; this.u.uP.value.copy(c.projectionMatrix); this.u.uPi.value.copy(c.projectionMatrixInverse); this.u.uW.value.copy(c.matrixWorld); this.v.tC.value = read.texture; r.setRenderTarget(this.half); this.a.render(r); r.setRenderTarget(this.renderToScreen ? null : write); this.b.render(r); }
}

export function looks({ renderer, scene, cam, comp, still }) {
  if (!FULL) return { before() {}, ease() { for (const k of FX ? ['grain', 'thin', 'rim'] : []) if (DIAL[k].value) { DIAL[k].value = 0; return true; } return false; }, pause: f => f(), on: { mirror: false, air: false } };
  const air = new Air(cam), on = { mirror: true, air: true, shadow: true }; comp.insertPass(air, 1); for (const t of [comp.renderTarget1, comp.renderTarget2]) t.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  // shadows of the people who move: seen from the ceiling lights, into one picture
  const S = 1024, sun = new THREE.OrthographicCamera(-7.6, 7.6, 7.6, -7.6, .1, 14), map = new THREE.WebGLRenderTarget(S, S, { depthTexture: new THREE.DepthTexture(S, S, THREE.UnsignedIntType), minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), flat = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
  sun.position.set(-.6, 0, 0).addScaledVector(SUN, 8); sun.lookAt(-.6, 0, 0); sun.updateMatrixWorld(); sun.layers.set(5);
  function shadows(casters) { SH.uShOn.value = 0; if (!on.shadow || !casters.length) return; for (const m of casters) m.layers.enable(5); const bg = scene.background, om = scene.overrideMaterial; scene.background = null; scene.overrideMaterial = flat; SH.uSh.value = none; renderer.setRenderTarget(map); renderer.clear(); renderer.render(scene, sun); renderer.setRenderTarget(null); scene.background = bg; scene.overrideMaterial = om; SH.uSh.value = map.depthTexture; SH.uShM.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse); SH.uShOn.value = 1; }
  // the room upside down below its floor, seen by a camera mirrored in the floor
  const mir = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), low = new THREE.PerspectiveCamera(), size = new THREE.Vector2(), pl = new THREE.Plane(), cp = new THREE.Vector4(), q = new THREE.Vector4(), e = new THREE.Vector3(), at = new THREE.Vector3(), up = new THREE.Vector3();
  function dull() { for (const k in MINE) MINE[k].value = 0; }
  function mirror(cuts, id) {
    dull(); if (!on.mirror || cam.matrixWorld.elements[13] < .1) return; renderer.getDrawingBufferSize(size).multiplyScalar(.5).floor(); if (mir.width !== size.x || mir.height !== size.y) mir.setSize(size.x, size.y);
    e.setFromMatrixPosition(cam.matrixWorld); at.set(0, 0, -1).transformDirection(cam.matrixWorld); up.set(0, 1, 0).transformDirection(cam.matrixWorld); low.position.set(e.x, -e.y, e.z); low.up.set(up.x, -up.y, up.z); low.lookAt(e.x + at.x, -e.y - at.y, e.z + at.z); low.updateMatrixWorld(); low.projectionMatrix.copy(cam.projectionMatrix);
    MIR.uReM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(low.projectionMatrix).multiply(low.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(up.set(0, 1, 0), at.set(0, .012, 0)).applyMatrix4(low.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = low.projectionMatrix.elements; q.set((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(q)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1; P[14] = cp.w; low.projectionMatrixInverse.copy(low.projectionMatrix).invert();
    const back = cuts(low), t = renderer.toneMapping; MIR.uRe.value = none; renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(mir); renderer.clear(); renderer.render(scene, low); renderer.setRenderTarget(null); renderer.toneMapping = t; back(); MIR.uRe.value = mir.texture; mine(id).value = 1;
  }
  const U = air.u, V = new THREE.Vector3(); let turn = 0, last = null;
  return { on, air,
    before({ dt, indoors, over, colors, beams, casters, cuts, top, id }) {      // called once a frame, after everything has moved and before the picture
      if (!still) U.uT.value += dt; const k = indoors && !over && on.air ? 1 : 0; air.enabled = on.air && (indoors || !over); U.uAir.value.set(...colors, .0045 * k); U.uTop.value = top;
      beams.forEach((m, i) => { const vis = k && m.visible && m.parent.visible; m.updateWorldMatrix(true, false); U.uAp.value[i].setFromMatrixPosition(m.matrixWorld); V.set(0, 1, 0).transformDirection(m.matrixWorld); U.uAx.value[i].set(V.x, V.y, V.z, 0); const c = m.material.uniforms.c.value, p = vis ? m.material.uniforms.k.value * 22 : 0; U.uBc.value[i].set(c.r * p, c.g * p, c.b * p); });
      turn ^= 1; if (id !== last) { last = id; turn = 1; dull(); SH.uShOn.value = 0; }      // the two extra pictures take turns, so no frame carries both
      if (!indoors || over) dull(); else if (turn || !on.mirror) mirror(cuts, id); if (!turn || !casters.length || !on.shadow) shadows(casters);
    },
    ease() { for (const k of ['mirror', 'air', 'shadow']) if (on[k]) { on[k] = false; return true; } return false; },      // too slow: drop the dearest thing first
    pause(f) { const a = air.enabled, s = SH.uShOn.value; air.enabled = false; SH.uShOn.value = 0; dull(); f(); air.enabled = a; SH.uShOn.value = s; } };
}
