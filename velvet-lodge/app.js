import * as THREE from 'three';
import { GLTFLoader } from './vendor/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from './vendor/jsm/loaders/DRACOLoader.js';
import { EffectComposer } from './vendor/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/jsm/postprocessing/OutputPass.js';

import { layouts, feet } from './layout.js';

const EYE = 1.727;                       // starting eye height, 5 ft 8 in
const $ = s => document.querySelector(s), canvas = $('#c'), q = new URLSearchParams(location.search);
// Viewpoints in room metres: x, y, look-at x, y, z. Signs hang at sign: x, y, z.
const PLACES = {
  ballroom: { label: 'Ballroom', room: 'hall', level: 'main', views: {
    Entrance: { v: [6.75, -.2, -3, 0, 1.9] }, 'The Bar': { v: [4.45, -2.2, .7, .7, 1.05], sign: [1.5, 0, 2.55] }, 'Window lounge': { v: [-.75, .35, -4.4, 3.5, 1.0], sign: [-2.95, 2.7, 1.75] }, 'Curtain lounge': { v: [-.75, -.35, -4.4, -3.5, 1.1], sign: [-2.95, -2.7, 1.75] },
    Stage: { v: [-3.9, 0, -7.4, 0, 2.6], sign: [-6.9, 0, 4.85] }, 'Stained glass': { v: [3.4, -3.55, -1.6, 5.2, 2.1], sign: [1.76, 6.0, 5.5] } } },
  mezzanine: { label: 'Mezzanine', room: 'hall', level: 'gallery', views: { Gallery: { v: [-5.0, -7.4, 3.4, -6.6, 5.0], sign: [-3.2, -7.0, 6.0] }, Overlook: { v: [-.35, -7.0, -2.2, 3.2, .9], sign: [-.35, -6.9, 6.0] } } },
  sky: { label: 'Sky Lounge', room: 'sky', level: 'main', views: {
    Entrance: { v: [3.7, -5.75, 3.7, 6, 1.35] }, 'Brass tables': { v: [2.0, -3.3, 6.9, 3.6, 1.15], sign: [4.25, -3.25, 1.35] }, 'Plant wall': { v: [3.7, 3.3, 3.7, 6.4, 1.75], sign: [3.7, 6.2, 3.55] }, 'City windows': { v: [5.6, 4.4, 1.6, -4.5, 1.2], sign: [3.7, -6.5, 3.35] } } },
};
// Shortcuts to other rooms, hung at a doorway or the balcony edge
const DOORS = { ballroom: [['mezzanine', [-1.6, -6.2, 5.35]], ['sky', [7.3, 2.53, 2.75]]], mezzanine: [['ballroom', [1.5, 0, 2.7]]], sky: [['ballroom', [.25, 4.7, 3.2]]] };
// Floor-plan images: north-up. to(x,y) gives 0..1 across and down; from() is the inverse.
const hallMap = (cx, cy, w, h) => ({ w, h, c: [cx, cy], to: (x, y) => [(y - cy) / w + .5, (x - cx) / h + .5], from: (u, v) => [(v - .5) * h + cx, (u - .5) * w + cy], north: Math.PI / 2 });
const MAPS = { ballroom: { src: 'hall_plan_main', ...hallMap(0, 0, 13.4, 16.2) }, mezzanine: { src: 'hall_plan_gallery', ...hallMap(0, -1, 15.4, 16.2) },
  sky: { src: 'sky_plan_main', w: 7.8, h: 13.6, c: [3.68, 0], to: (x, y) => [(x - 3.68) / 7.8 + .5, .5 - y / 13.6], from: (u, v) => [(u - .5) * 7.8 + 3.68, (.5 - v) * 13.6], north: 0 } };
const ROOMS = { hall: { min: [-7.65, 0, -6.3], max: [7.65, 9.15, 6.3] }, sky: { min: [0, 0, -6.65], max: [7.36, 4.65, 6.65] } };

// Overview cutaway. top: ceiling height to lift off. walls: outward x, y, distance, and the height kept as a low wall.
// Each part disappears only while the camera is on the far side of it.
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * .7071, b * .7071, 8.35, 1.25]);
const CUTS = { ballroom: { top: 6.7, plan: 3.55, walls: [[0, 1, 5.75, 1.25], [0, -1, 5.75, 1.25], [1, 0, 6.9, 1.25], [-1, 0, 5.95, 1.25], ...DIAG], look: [0, 0, .9], r: 7.0, az: 1.15, pol: .86 },
  mezzanine: { top: 5.9, plan: 5.75, walls: [[0, 1, 5.75, 1.25], [0, -1, 7.42, 3.9], [1, 0, 5.62, 4.9], [-1, 0, 5.62, 4.9], ...DIAG], look: [-1.5, -6.7, 4.2], r: 3.3, az: .3, pol: .92 },
  sky: { top: 3.6, plan: 3.3, walls: [[0, 1, 6.15, 1.25], [0, -1, 6.3, 1.25], [1, 0, 7.12, 1.25], [-1, 0, -.22, 1.25]], look: [3.68, 0, .7], r: 6.0, az: 2.6, pol: .8 } };
const CUT = { uCam: { value: null }, uPl: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uN: { value: 0 }, uTop: { value: 99 } };

// AgX "Punchy" to match the Cycles stills
{ const a = THREE.ShaderChunk.tonemapping_pars_fragment, b = a.replace('color = AgXOutsetMatrix * color;', `color = AgXOutsetMatrix * color;
  color = pow( max( color, vec3( 0. ) ), vec3( 1.24 ) ); { float l = dot( color, vec3( .2126, .7152, .0722 ) ); color = l + 1.12 * ( color - l ); }`);
  if (a === b) console.warn('AgX look patch did not apply'); THREE.ShaderChunk.tonemapping_pars_fragment = b; }

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio, 2); renderer.setPixelRatio(ratio);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070203);
const cam = new THREE.PerspectiveCamera(66, 1, .05, 110); cam.rotation.order = 'YXZ'; CUT.uCam.value = cam.matrixWorld;
const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .16, .55, 1.1); comp.addPass(bloom); comp.addPass(new OutputPass());
const tl = new THREE.TextureLoader(), gl = new GLTFLoader(), dl = new DRACOLoader().setDecoderPath('./vendor/draco/'); gl.setDRACOLoader(dl);
const pmrem = new THREE.PMREMGenerator(renderer), maxA = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const texCache = {}, cache = {};
function tex(url, srgb, rep = 1, ch = 0) {
  const k = url + srgb + rep + ch; if (texCache[k]) return texCache[k];
  texCache[k] = tl.loadAsync(url).then(t => { t.flipY = false; t.wrapS = t.wrapT = ch ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.channel = ch; t.anisotropy = maxA; return t; });
  return texCache[k];
}
async function probe(url) {              // Blender panoramas face -Z; three's equirect centre is +X
  const im = await new THREE.ImageLoader().loadAsync(url), c = document.createElement('canvas'), w = c.width = im.width, h = c.height = im.height, g = c.getContext('2d');
  g.drawImage(im, -w / 4, 0); g.drawImage(im, w * 3 / 4, 0);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const rt = pmrem.fromEquirectangular(t); t.dispose(); return rt.texture;
}
async function material(name, group, meta, env, id, room) {
  const s = meta.specs[name] || { color: [.4, .3, .2], rough: .6 }, m = new THREE.MeshStandardMaterial({ name }), T = f => './assets/tex/' + f, r = 1 / (s.scale || 1);
  m.color.setRGB(...(s.tex ? (s.tint || [1, 1, 1]) : s.color)); m.roughness = s.rtex ? 1 : Math.max(s.rough, s.metal ? .3 : 0); m.metalness = s.metal || 0;
  const jobs = [];
  if (s.tex) jobs.push(tex(T(s.tex), true, r).then(t => m.map = t));
  if (s.rtex) jobs.push(tex(T(s.rtex), false, r).then(t => m.roughnessMap = t));
  if (s.ntex) jobs.push(tex(T(s.ntex), false, r).then(t => { m.normalMap = t; m.normalScale.setScalar((s.ns ?? 1) * (s.metal ? .45 : 1)); }));
  if (s.es) { m.emissive.setRGB(...(s.etex ? [1, 1, 1] : s.emit)); m.emissiveIntensity = s.es; if (s.etex) { m.color.setScalar(.02); jobs.push(tex(T(s.etex), true, r).then(t => m.emissiveMap = t)); } }
  const lit = group !== 'V'; if (lit) { jobs.push(tex(`./assets/${meta.room}_lm_${group}.jpg`, true, 1, 1).then(t => m.lightMap = t)); m.lightMapIntensity = meta.lm[group] * Math.PI; } else m.vertexColors = true;
  if (s.trans) { m.transparent = true; m.depthWrite = false; m.opacity = name === 'glass_clear' ? .34 : name.startsWith('glass') ? .24 : .82; if (!name.startsWith('glass')) m.color.multiplyScalar(.6); m.roughness = .05; }
  if (/leaf|rose|petal|glass_(panel|lun)|rug_runner|screen/.test(name)) m.side = THREE.DoubleSide;
  m.envMap = env; m.envMapIntensity = meta.probe.range * (s.metal ? 1 : .85);
  const B = ROOMS[id], p = meta.probe.pos, sheen = new THREE.Color(...(s.sheen_t || [1, 1, 1])).multiplyScalar((s.sheen || 0) * .5);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, CUT, group === 'A' ? { uLM0: room.uLM0, uHas0: room.uHas0, uMask: room.uMask, uBox: room.uBox } : {}, { uMin: { value: new THREE.Vector3(...B.min) }, uMax: { value: new THREE.Vector3(...B.max) }, uProbe: { value: new THREE.Vector3(p[0], p[2], -p[1]) }, uSheen: { value: sheen } });
    const maps = THREE.ShaderChunk.lights_fragment_maps.replace('vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );', group !== 'A' ? '$&' : `$&
      if ( uHas0 > 0. ) { vec3 mp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; vec4 mk = texture2D( uMask, vec2( mp.x - uBox.x, - mp.z - uBox.y ) / uBox.zw ); float keep = mp.y > 3.75 ? mk.g : mix( mk.r, 1., smoothstep( 1.9, 3.6, mp.y ) ); lightMapTexel = mix( texture2D( uLM0, vLightMapUv ), lightMapTexel, keep ); }`).replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '')
      .replace('radiance += iblRadiance;', s.metal ? 'radiance += mix( iblRadiance, dot( iblRadiance, vec3( .45, .45, .1 ) ) * vec3( 1.75, 1.02, .40 ), .7 ) * 1.05;' : 'radiance += iblRadiance * mix( .22, 1., smoothstep( 0., 1.1, dot( irradiance, vec3( .3, .5, .2 ) ) ) );');
    sh.fragmentShader = 'uniform mat4 uCam; uniform vec4 uPl[8]; uniform int uN; uniform float uTop; uniform vec3 uMin, uMax, uProbe, uSheen;\n' + (group === 'A' ? 'uniform sampler2D uLM0, uMask; uniform vec4 uBox; uniform float uHas0;\n' : '') + sh.fragmentShader
      .replace('#include <clipping_planes_fragment>', `if ( uTop < 90. || uN > 0 ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( cp.y > uTop ) discard; for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( cp.y > uPl[ i ].w && dot( cp.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } }`)
      .replace('#include <color_fragment>', '')
      .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );',
        `reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
         vec3 wp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, mm = max( ( uMax - wp ) / reflectVec, ( uMin - wp ) / reflectVec ); float tt = min( min( mm.x, mm.y ), mm.z );
         if ( tt > 0. ) reflectVec = normalize( wp + reflectVec * tt - uProbe );`))
      .replace('#include <lights_fragment_maps>', (lit ? '' : `irradiance += vColor.rgb * ${(meta.vrange * Math.PI).toFixed(4)};\n`) + maps + '\nvec3 gIrr = irradiance;')
      .replace('#include <opaque_fragment>', 'outgoingLight += uSheen * gIrr * pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 3. ) * .16;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => [id, group, s.metal ? 1 : 0].join();
  await Promise.all(jobs); return m;
}
// Seam vertices share a position but were lit separately; keep the darker reading so caps never flare.
function calm(geo) {
  const p = geo.attributes.position, c = geo.attributes.color, m = new Map(), key = i => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`, lum = i => c.getX(i) + c.getY(i) + c.getZ(i);
  for (let i = 0; i < p.count; i++) { const k = key(i), j = m.get(k); if (j === undefined || lum(i) < lum(j)) m.set(k, i); }
  for (let i = 0; i < p.count; i++) { const j = m.get(key(i)); if (lum(i) > 2.2 * lum(j)) c.setXYZ(i, 1.6 * c.getX(j), 1.6 * c.getY(j), 1.6 * c.getZ(j)); }
}
// Pouf caps are long slivers that bake badly: give them the light of the rim beside them.
function caps(geo) {
  const p = geo.attributes.position, c = geo.attributes.color, rim = [], top = [];
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > .4055 && y < .45) top.push(i); else if (y > .37 && y <= .4055) rim.push(i); }
  const v = top.map(i => { let b = -1, bd = .12; for (const j of rim) { const d = (p.getX(i) - p.getX(j)) ** 2 + (p.getZ(i) - p.getZ(j)) ** 2; if (d < bd) { bd = d; b = j; } } return b; });
  top.forEach((i, k) => { const j = v[k]; if (j >= 0) c.setXYZ(i, c.getX(j), c.getY(j), c.getZ(j)); });
}
async function loadRoom(id) {
  if (cache[id]) return cache[id];
  return cache[id] = (async () => {
    const meta = await (await fetch(`./assets/${id}.json`)).json();
    const [g, env] = await Promise.all([gl.loadAsync(`./assets/${id}.glb`, e => e.total && prog(.75 * e.loaded / e.total)), probe(`./assets/${id}_probe.jpg`)]);
    const mats = {}, jobs = [], room = { id, meta, env, mats, group: g.scene, uLM0: { value: null }, uHas0: { value: 0 }, uMask: { value: null }, uBox: { value: new THREE.Vector4(0, 0, 1, 1) } };
    g.scene.traverse(o => { if (!o.isMesh) return; const gr = (o.name + ' ' + o.parent.name).match(/_(A|B|V)(?=_|\s|\d|$)/)[1], n = o.material.name.replace(/\.\d+$/, ''), k = gr + n;
      if (gr === 'V' && /pouf|velvet|pillow|leather|walnut/.test(n)) calm(o.geometry);
      if (id === 'sky' && gr === 'V' && /pouf|velvet_(wine|rust)|pillow_cream/.test(n)) caps(o.geometry);
      mats[k] ??= material(n, gr, meta, env, id, room); jobs.push(mats[k].then(m => { o.material = m; if (m.transparent) o.renderOrder = 2; })); o.matrixAutoUpdate = false; o.updateMatrix(); });
    await Promise.all(jobs); prog(.95);
    const nav = {}; for (const n of meta.nav) nav[n.name] = { ...n, h: Uint8Array.from(atob(n.h), c => c.charCodeAt(0)), b: Uint8Array.from(atob(n.b), c => c.charCodeAt(0)), c: Uint8Array.from(atob(n.c), c => c.charCodeAt(0)), s: Uint8Array.from(atob(n.s), c => c.charCodeAt(0)) };
    room.nav = nav; plans.attach(room, g.scene); plans.restore(); return room;
  })();
}
const prog = v => $('#bar i').style.width = (v * 100).toFixed(0) + '%';
// ---------------------------------------------------------------- walking
const S = { place: null, view: null, room: null, nav: null, x: 0, y: 0, h: 0, yaw: 0, pitch: 0, path: null, face: null, aim: null, steer: false, follow: false, body: 0, pace: 0, phase: 0, pull: 0, tour: null, eye: EYE, over: false, arrange: false, level: 'main', dirty: new Set() };
const O = { t: new THREE.Vector3(), az: 0, pol: 1, d: 10 }, fly = { t: 1, p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 66 };
const plans = layouts({ scene, cam, canvas, S, material, tex, toast: t => hud.toast(t), onChange: room => { for (const k in PLACES) if (PLACES[k].room === room.id) S.dirty.add(k); if (S.room === room && S.nav && !cell(S.x, S.y)?.free) [S.x, S.y] = nearest(S.x, S.y); } });
const keys = new Set(), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), phone = matchMedia('(max-width:860px)');
const idx = (x, y) => { const n = S.nav, i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return i < 0 || j < 0 || i >= n.nx || j >= n.ny ? -1 : i * n.ny + j; };
function cell(x, y) { const k = idx(x, y); return k < 0 ? null : { free: !S.nav.b[k], h: S.nav.h[k] * .005 }; }
const can = (x, y, a = cell(S.x, S.y)) => { const c = cell(x, y); return c && c.free && (!a || Math.abs(c.h - a.h) < .26); };
function nearest(x, y) { for (let r = 0; r < 4; r += .05) for (let a = 0; a < 6.283; a += .2) { const X = x + r * Math.cos(a), Y = y + r * Math.sin(a); if (cell(X, Y)?.free) return [X, Y]; } return [x, y]; }
function clear(ax, ay, bx, by) { const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / .04); let p = cell(ax, ay); for (let i = 1; i <= n; i++) { const c = cell(ax + (bx - ax) * i / n, ay + (by - ay) * i / n); if (!c || !c.free || Math.abs(c.h - p.h) > .26) return false; p = c; } return true; }
// A* over the 5 cm floor grid, then pulled straight. Ends at the closest reachable point.
function route(tx, ty) {
  const n = S.nav, N = n.nx * n.ny, G = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), done = new Uint8Array(N), heap = [], [sx, sy] = nearest(S.x, S.y), s = idx(sx, sy), ti = (tx - n.x0) / n.cell, tj = (ty - n.y0) / n.cell;
  const H = k => Math.hypot(Math.floor(k / n.ny) - ti, k % n.ny - tj), push = (f, k) => { let i = heap.push([f, k]) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t[1]; };
  let best = s, bh = H(s); G[s] = 0; push(bh, s);
  while (heap.length) { const k = pop(); if (done[k]) continue; done[k] = 1; const h = H(k); if (h < bh) { bh = h; best = k; if (h < 1) break; } const i = Math.floor(k / n.ny), j = k % n.ny;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const I = i + a, J = j + b; if (!a && !b || I < 0 || J < 0 || I >= n.nx || J >= n.ny) continue; const q = I * n.ny + J; if (done[q] || n.b[q] || Math.abs(n.h[q] - n.h[k]) > 52 || (a && b && (n.b[i * n.ny + J] || n.b[I * n.ny + j]))) continue; const g = G[k] + (a && b ? 1.414 : 1); if (g < G[q]) { G[q] = g; from[q] = k; push(g + H(q), q); } } }
  const raw = []; for (let k = best; k >= 0; k = from[k]) raw.unshift([n.x0 + (Math.floor(k / n.ny) + .5) * n.cell, n.y0 + (k % n.ny + .5) * n.cell]);
  const out = []; let at = 0; while (at < raw.length - 1) { let k = raw.length - 1; while (k > at + 1 && !clear(...raw[at], ...raw[k])) k = at + Math.max(1, (k - at) * .7 | 0); out.push(raw[k]); at = k; } return out;
}
const eye = () => S.nav.z + S.h + S.eye, bearing = (x, y) => Math.atan2(-(x - S.x), y - S.y);
function aimAt(v) { return { yaw: bearing(v[2], v[3]), pitch: Math.atan2(v[4] - eye(), Math.hypot(v[2] - S.x, v[3] - S.y)) }; }
function stand(v) { [S.x, S.y] = nearest(v[0], v[1]); S.h = cell(S.x, S.y)?.h || 0; S.path = S.face = S.aim = null; const a = aimAt(v); S.yaw = S.body = a.yaw; S.pitch = a.pitch; S.pull = 0; if (S.follow) makeRoom(); frameAll(); }
function frameAll() { const C = CUTS[S.place], v = Math.tan(21 * Math.PI / 180), h = v * cam.aspect; O.t.set(C.look[0], C.look[2], -C.look[1]); O.az = C.az; O.pol = C.pol; O.d = C.r / Math.min(v, h * .92); }
function makeRoom() { for (let i = 0; i < 40 && room() < .95; i++) { const X = S.x - Math.sin(S.yaw) * .05, Y = S.y + Math.cos(S.yaw) * .05; if (!can(X, Y)) break; S.x = X; S.y = Y; S.h = cell(X, Y).h; } S.pull = room(); }
// How much of the 2.3 m follow distance is free of walls, 0..1
function room() { const s = Math.sin(S.yaw), k = Math.cos(S.yaw), bx = s * 2.3 + k * .42, by = -k * 2.3 + s * .42; let f = 0; for (let i = 1; i <= 46; i++) { const q = idx(S.x + bx * i / 46, S.y + by * i / 46); if (q < 0 || S.nav.c[q]) break; f = i / 46; } return f; }
function walkTo(x, y, v = null, steer = true) { S.path = route(x, y); S.face = v; S.aim = null; S.steer = steer; if (!S.path.length && v) S.aim = aimAt(v); }
const wait = ms => new Promise(r => setTimeout(r, ms));
let busy = false;
async function go(place, view, quiet) {
  const P = PLACES[place], v = view && P.views[view] ? view : Object.keys(P.views)[0];
  if (busy) return; if (S.place === place) { S.view = v; if (S.over) { stand(P.views[v].v); return mode('eyes'); } walkTo(P.views[v].v[0], P.views[v].v[1], P.views[v].v); return; }
  busy = true; keys.clear();
  try {
    if (!cache[P.room]) { $('#msg').textContent = 'Opening the ' + P.label; prog(0); $('#load').classList.remove('off'); } else if (S.place) { $('#fade').classList.add('on'); await wait(360); }
    let R; try { R = await loadRoom(P.room); } catch (e) { console.error(e); cache[P.room] = null; $('#msg').textContent = 'The room did not load. Reload the page to try again.'; return; }
    plans.enter(R); if (S.room !== R) { if (S.room) scene.remove(S.room.group); scene.add(R.group); S.room = R; const L = R.meta.look; renderer.toneMapping = L.view === 'AgX' ? THREE.AgXToneMapping : THREE.NeutralToneMapping; renderer.toneMappingExposure = 2 ** L.exposure; dress(R); }
    S.place = place; S.level = P.level; S.nav = R.nav[P.level]; S.view = v; stand(P.views[v].v); if (S.arrange) plans.open(); await hud.enter(); if (!quiet) hud.toast(P.label); renderer.compile(scene, cam); window.__ready = true;
  } finally { busy = false; $('#fade').classList.remove('on'); if (window.__ready) $('#load').classList.add('off'); }
}
// ---------------------------------------------------------------- the guest
const guest = new THREE.Group(), limbs = {}; guest.visible = false; scene.add(guest); let skins = [];
const guestReady = gl.loadAsync('./assets/avatar.glb').then(g => {
  const PIV = { arm_l: [-.188, 1.098, 0], arm_r: [.188, 1.098, 0], leg_l: [-.088, .47, 0], leg_r: [.088, .47, 0] }, parts = []; g.scene.updateMatrixWorld(true); g.scene.traverse(o => o.isMesh && parts.push(o));
  for (const k in PIV) { limbs[k] = new THREE.Group(); limbs[k].position.set(...PIV[k]); guest.add(limbs[k]); }
  for (const o of parts) { let n = o; while (n.parent && !/^av_/.test(n.name)) n = n.parent; const m = n.name.match(/_(arm|cuff|hand|leg|shoe)_([lr])/), k = m && (/arm|cuff|hand/.test(m[1]) ? 'arm_' : 'leg_') + m[2]; o.geometry.applyMatrix4(o.matrixWorld); const q = new THREE.Mesh(o.geometry, o.material); if (k) { q.position.set(...PIV[k]).negate(); limbs[k].add(q); } else guest.add(q); skins.push(o.material); }
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.75)'); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(.95, .95), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; guest.add(sh); if (S.room) dress(S.room);
}).catch(e => console.warn('Guest model unavailable', e));
function dress(R) { for (const m of skins) { m.envMap = R.env; m.envMapIntensity = R.meta.probe.range * (m.metalness ? 1.3 : 3.4); m.needsUpdate = true; } }
function pose(dt) {
  guest.visible = S.follow || S.over; if (!guest.visible) return; S.phase += S.pace * dt * 4.6; const a = Math.min(1, S.pace / 1.5) * .62, s = Math.sin(S.phase) * a, t = performance.now() / 1000;
  guest.position.set(S.x, S.nav.z + S.h + Math.abs(Math.cos(S.phase)) * .022 * a, -S.y); guest.rotation.y = S.body; guest.scale.setScalar((S.eye + .1) / 1.66); if (!limbs.arm_l) return;
  limbs.leg_l.rotation.x = s; limbs.leg_r.rotation.x = -s; limbs.arm_l.rotation.x = -s * .8 + Math.sin(t * 1.3) * .02; limbs.arm_r.rotation.x = s * .8 - Math.sin(t * 1.3) * .02;
}
// ---------------------------------------------------------------- input
const MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] }, ACT = { KeyC: 'camera', KeyO: 'over', KeyL: 'arrange', KeyT: 'tour', KeyN: 'snap', KeyB: 'guide', KeyM: 'plan' };
const modal = () => !!document.querySelector('dialog[open]'), take = () => { endTour(); $('#start').hidden = true; };
function setEye(v) { S.eye = Math.max(1.067, Math.min(2.439, Math.round(v / .0254) * .0254)); $('#eye output').textContent = feet(S.eye); try { localStorage.setItem('velvet-lodge-eye', S.eye); } catch {} }
function mode(m) {                       // eyes, follow or over
  if (S.place) { fly.p.copy(cam.position); fly.q.copy(cam.quaternion); fly.f = cam.fov; fly.t = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0; }
  S.over = m === 'over'; S.follow = m === 'follow'; S.pull = 0; keys.clear(); if (S.over) S.path = S.aim = null; for (const k of ['eyes', 'follow', 'over']) hud.press(k, k === m); $('#eye').hidden = S.over;
}
function arrange(on = !S.arrange) { S.arrange = on; if (on) { take(); if (!S.over) mode('over'); plans.open(); } else plans.close(); document.body.classList.toggle('arranging', on); $('#arrange').hidden = !on; hud.press('arrange', on); offset(); }
// Keep the room centred in the space the panel leaves free
function offset() { const w = innerWidth, h = innerHeight; if (!S.arrange) cam.clearViewOffset(); else if (phone.matches) cam.setViewOffset(w, h, 0, h * .16, w, h); else cam.setViewOffset(w, h, -164, 0, w, h); }
S.spot = () => { const c = new THREE.Raycaster(); c.setFromCamera(new THREE.Vector2(0, 0), cam); const o = c.ray.origin, d = c.ray.direction, t = (S.nav.z - o.y) / d.y; return S.over && t > 0 ? { x: o.x + d.x * t, y: -(o.z + d.z * t) } : { x: S.x - Math.sin(S.yaw) * 1.6, y: S.y + Math.cos(S.yaw) * 1.6 }; };
addEventListener('keydown', e => {
  if (modal() || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (S.arrange && (e.metaKey || e.ctrlKey) && e.code === 'KeyZ') { e.preventDefault(); return plans.undo(); } if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (S.arrange) { if (e.code === 'Escape') return plans.deselect() || arrange(false); if (plans.selected) { if (e.code === 'KeyR') return plans.turn(e.shiftKey ? -15 : 15); if (/^(Delete|Backspace)$/.test(e.code)) { e.preventDefault(); return plans.remove(); }
    if (/^Arrow/.test(e.code)) { e.preventDefault(); const a = S.over ? O.az + Math.PI / 2 : S.yaw + Math.PI / 2, q = Math.round((a + { ArrowUp: 0, ArrowLeft: Math.PI / 2, ArrowDown: Math.PI, ArrowRight: -Math.PI / 2 }[e.code]) / (Math.PI / 2)) * Math.PI / 2; return plans.nudge(.05 * Math.round(Math.cos(q)), .05 * Math.round(Math.sin(q))); } } }
  if (ACT[e.code] && !e.repeat) { e.preventDefault(); return act(ACT[e.code]); } if (e.code === 'BracketLeft' || e.code === 'BracketRight') return setEye(S.eye + (e.code === 'BracketLeft' ? -.0508 : .0508));
  if (MOVE[e.code] || /^Arrow|^Key[QE]$/.test(e.code)) { e.preventDefault(); keys.add(e.code); S.path = S.aim = null; take(); } else if (/^Shift/.test(e.code)) keys.add(e.code); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
let P0 = null; const fingers = new Map(); let pinch = null;
const pan = (dx, dy) => { const k = 2 * O.d * Math.tan(cam.fov * Math.PI / 360) / innerHeight, s = Math.sin(O.az), c = Math.cos(O.az), f = 1 / Math.max(.35, Math.cos(O.pol)); O.t.x -= dx * k * c + dy * k * f * s; O.t.z -= -dx * k * s + dy * k * f * c; const B = ROOMS[S.room.id]; O.t.x = Math.max(B.min[0], Math.min(B.max[0], O.t.x)); O.t.z = Math.max(B.min[2] - 2, Math.min(B.max[2] + 2, O.t.z)); };
const zoom = f => { O.d = Math.max(.8, Math.min(60, O.d * f)); };
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => { if (!S.nav) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch {} if (fingers.size === 2) { plans.up(); P0 = null; pinch = null; return; } if (fingers.size > 2) return;
  P0 = { x: e.clientX, y: e.clientY, id: e.pointerId, d: 0, pan: e.button === 2 || e.shiftKey, piece: S.arrange && e.button === 0 && !e.shiftKey && plans.down(e) }; canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', e => {
  if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (fingers.size === 2) { const [a, b] = [...fingers.values()], n = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; if (pinch) { if (S.over) { zoom(pinch.d / n.d); pan(n.x - pinch.x, n.y - pinch.y); } else lens((pinch.d - n.d) * .1); } pinch = n; return; }
  if (!P0 || e.pointerId !== P0.id) return; const dx = e.clientX - P0.x, dy = e.clientY - P0.y, k = cam.fov * Math.PI / 180 / innerHeight; P0.d += Math.abs(dx) + Math.abs(dy); P0.x = e.clientX; P0.y = e.clientY; if (P0.d < 6) return; if (P0.piece) return plans.move(e); take();
  if (S.over) { if (P0.pan) pan(dx, dy); else { O.az -= dx * .0055; O.pol = Math.max(.02, Math.min(1.9, O.pol - dy * .0045)); } return; }
  S.steer = false; S.aim = null; S.yaw += dx * k; S.pitch = Math.max(-1.35, Math.min(1.35, S.pitch + dy * k)); });
const up = e => { fingers.delete(e.pointerId); pinch = null; canvas.classList.remove('drag'); if (P0?.piece) plans.up(); else if (P0 && P0.d < 6 && e.type === 'pointerup' && S.nav) { if (S.arrange && plans.deselect()) { P0 = null; return; } const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); const o = r.ray.origin, d = r.ray.direction, t = (S.nav.z + S.h - o.y) / d.y; if (!S.arrange && t > 0 && t < (S.over ? 80 : 18)) { take(); walkTo(o.x + d.x * t, -(o.z + d.z * t), null, false); } } P0 = null; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
const lens = v => { S.fov = Math.max(38, Math.min(80, (S.fov || 66) + v)); };
canvas.addEventListener('wheel', e => { e.preventDefault(); const v = e.deltaY * (e.deltaMode ? 16 : 1); S.over ? zoom(Math.exp(Math.max(-60, Math.min(60, v)) * .0022)) : lens(v * .02); }, { passive: false });
// ---------------------------------------------------------------- frame
function step(dt) {
  let fx = 0, fy = 0, turn = 0; for (const k of keys) { if (MOVE[k]) { fx += MOVE[k][0]; fy += MOVE[k][1]; } if (k === 'ArrowLeft' || k === 'KeyQ') turn++; if (k === 'ArrowRight' || k === 'KeyE') turn--; }
  S.yaw += turn * 1.6 * dt; let vx = 0, vy = 0; const fast = keys.has('ShiftLeft') || keys.has('ShiftRight'), ox = S.x, oy = S.y;
  if (S.over && (fx || fy || turn)) { pan(-fx * 420 * dt, fy * 420 * dt); O.az -= turn * 1.4 * dt; fx = fy = 0; }
  if (fx || fy) { const l = Math.hypot(fx, fy), s = Math.sin(S.yaw), c = Math.cos(S.yaw), sp = fast ? 3 : 1.5; vx = (fx * c - fy * s) / l * sp; vy = (fx * s + fy * c) / l * sp;
    if (can(S.x + vx * dt, S.y + vy * dt)) { S.x += vx * dt; S.y += vy * dt; } else for (const r of [.4, -.4, .8, -.8, 1.2, -1.2, 1.45, -1.45]) { const k = (Math.cos(r) + .1) * dt, X = S.x + (vx * Math.cos(r) - vy * Math.sin(r)) * k, Y = S.y + (vx * Math.sin(r) + vy * Math.cos(r)) * k; if (can(X, Y)) { S.x = X; S.y = Y; break; } }
  } else if (S.path) { let go = (fast ? 3 : 1.7) * dt; while (go > 0 && S.path.length) { const [tx, ty] = S.path[0], d = Math.hypot(tx - S.x, ty - S.y); if (d <= go) { S.x = tx; S.y = ty; go -= d; S.path.shift(); } else { S.x += (tx - S.x) / d * go; S.y += (ty - S.y) / d * go; go = 0; } }
    if (!S.path.length) { S.path = null; if (S.face) S.aim = aimAt(S.face); S.face = null; } }
  const mx = S.x - ox, my = S.y - oy, m = Math.hypot(mx, my), ease = k => 1 - Math.exp(-dt * k); S.pace += (m / Math.max(dt, 1e-4) - S.pace) * ease(10);
  if (m > 1e-4) { const h = Math.atan2(-mx, my); S.body += wrap(h - S.body) * ease(9); if (S.path && S.steer) { S.yaw += wrap(h - S.yaw) * ease(2.6); S.pitch += (-.04 - S.pitch) * ease(1.6); } }
  else if (S.aim) { const a = wrap(S.aim.yaw - S.yaw), b = S.aim.pitch - S.pitch; S.yaw += a * ease(3); S.pitch += b * ease(3); S.body += wrap(S.aim.yaw - S.body) * ease(4); if (Math.abs(a) + Math.abs(b) < .004) S.aim = null; }
  const c = cell(S.x, S.y); if (c) S.h += (c.h - S.h) * ease(10);
  // Following: the camera stays at 5 ft, over the guest's shoulder, and never enters a wall.
  let X = S.x, Y = S.y; if (S.follow) { const s = Math.sin(S.yaw), k = Math.cos(S.yaw), bx = s * 2.3 + k * .42, by = -k * 2.3 + s * .42; const f = room(); S.pull = f < S.pull ? f : S.pull + (f - S.pull) * ease(4); X += bx * S.pull; Y += by * S.pull; }
  cam.position.set(X, eye(), -Y); cam.rotation.set(S.pitch, S.yaw, 0); let fov = S.fov || 66;
  if (S.over) { const s = Math.sin(O.pol); cam.position.set(O.t.x + O.d * s * Math.sin(O.az), Math.max(.12, O.t.y + O.d * Math.cos(O.pol)), O.t.z + O.d * s * Math.cos(O.az)); cam.lookAt(O.t); if (O.pol < .03) cam.rotation.z = 0; fov = 42; }
  if (fly.t < 1) { fly.t = Math.min(1, fly.t + dt / .9); const e = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p, cam.position, e); cam.quaternion.slerpQuaternions(fly.q, cam.quaternion, e); fov = fly.f + (fov - fly.f) * e; }
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); cutaway(); pose(dt); if (S.follow && S.pull < .5 || S.over && fly.t < .4) guest.visible = false;
}
function cutaway() {
  const C = CUTS[S.place], p = cam.position, far = S.over ? fly.t : 1 - fly.t; renderer.toneMappingExposure = 2 ** S.room.meta.look.exposure * (1 + (S.place === 'sky' ? .7 : .2) * (S.over || fly.t < 1 ? far : 0)); CUT.uN.value = 0; CUT.uTop.value = 99; if (!S.over && fly.t >= 1) return;
  if (p.y > C.top) CUT.uTop.value = C.top; for (const [a, b, d, h] of C.walls) if (p.x * a - p.z * b > d) CUT.uPl.value[CUT.uN.value++].set(a, -b, d, h);
}
// Floor plan drawn from the live room, so moved furniture shows on the map.
function shoot(place) {
  const M = MAPS[place], A = innerWidth / innerHeight, vh = Math.max(M.h, M.w / A), o = new THREE.OrthographicCamera(-vh * A / 2, vh * A / 2, vh / 2, -vh / 2, .01, 30), hall = place !== 'sky', top = CUTS[place].plan, V3 = THREE.Vector3;
  o.matrixAutoUpdate = false; o.matrix.makeBasis(hall ? new V3(0, 0, -1) : new V3(1, 0, 0), hall ? new V3(-1, 0, 0) : new V3(0, 0, -1), new V3(0, 1, 0)).setPosition(M.c[0], top + 6, -M.c[1]); o.updateMatrixWorld(true);
  const pass = comp.passes[0], g = guest.visible, x = renderer.toneMappingExposure; pass.camera = o; CUT.uCam.value = o.matrixWorld; CUT.uN.value = 0; CUT.uTop.value = top; guest.visible = false; renderer.toneMappingExposure = x * 1.6; comp.render();
  const c = document.createElement('canvas'); c.height = Math.min(1200, canvas.height); c.width = Math.round(c.height * M.w / M.h); const w = canvas.width * M.w / (vh * A), h = canvas.height * M.h / vh; c.getContext('2d').drawImage(canvas, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h, 0, 0, c.width, c.height);
  pass.camera = cam; CUT.uCam.value = cam.matrixWorld; guest.visible = g; renderer.toneMappingExposure = x; return c;
}
function replan() { for (const k of [...S.dirty]) if (PLACES[k].room === S.room?.id) { S.dirty.delete(k); hud.setPlan(k, plans.pristine() ? null : shoot(k)); } }
// ---------------------------------------------------------------- tour
const TOUR = [['ballroom', 'Entrance'], ['ballroom', 'The Bar'], ['ballroom', 'Stained glass'], ['ballroom', 'Window lounge'], ['ballroom', 'Stage'], ['mezzanine', 'Gallery'], ['mezzanine', 'Overlook'], ['sky', 'Entrance'], ['sky', 'Brass tables'], ['sky', 'Plant wall'], ['sky', 'City windows']];
function endTour() { if (!S.tour) return; S.tour = null; hud.press('tour', false); }
async function tour() {
  if (S.arrange) arrange(false); if (S.over) mode('follow'); const me = S.tour = {}; hud.press('tour', true); $('#start').hidden = true; const alive = () => S.tour === me;
  for (const [p, v] of TOUR) { if (!alive()) return; while (busy) await wait(100); const moved = p !== S.place; await go(p, v, true); if (!alive()) return; hud.toast(v === 'Entrance' ? PLACES[p].label : v); if (moved) await wait(600); while (alive() && (S.path || S.aim)) await wait(120); if (alive()) await wait(2600); }
  if (alive()) { endTour(); hud.toast('Look around as long as you like'); }
}
function act(a) {
  if (a === 'camera') mode(S.over ? 'eyes' : S.follow ? 'over' : 'follow'); if (a === 'eyes' || a === 'follow' || a === 'over') { if (a === 'over' && S.over) frameAll(); mode(a); } if (a === 'arrange') arrange();
  if (a === 'tour') S.tour ? (endTour(), S.path = null) : tour();
  if (a === 'guide') { keys.clear(); $('#guide').showModal(); } if (a === 'plan') { keys.clear(); hud.plan(); }
  if (a === 'snap') { comp.render(); canvas.toBlob(b => { if (!b) return hud.toast('The picture could not be saved'); const l = document.createElement('a'); l.href = URL.createObjectURL(b); l.download = `odd-fellows-${S.place}.png`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5e3); hud.toast('Picture saved'); }, 'image/png'); }
}
// ---------------------------------------------------------------- signs, compass, floor plan
const hud = (() => {
  const signs = $('#signs'), cp = $('#compass'), cx = cp.getContext('2d'), mc = $('#mini canvas'), mx = mc.getContext('2d'), pc = $('#plan canvas'), px = pc.getContext('2d'), imgs = {}; let list = [], tt, frame = 0;
  const img = k => imgs[k] ??= new THREE.ImageLoader().loadAsync(`./assets/${MAPS[k].src}.jpg`).catch(() => null), pics = {}; const V = new THREE.Vector3();
  const btn = (t, f, c) => { const b = document.createElement('button'); b.textContent = t; b.onclick = f; if (c) b.className = c; return b; };
  const heading = () => MAPS[S.place].north - (S.over ? O.az : S.yaw), guestHeading = () => MAPS[S.place].north - S.body, live = {}, pic = () => live[S.place] || pics[S.place];      // clockwise from north
  function arrow(g, x, y, r, a) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -r); g.lineTo(r * .72, r * .8); g.lineTo(0, r * .42); g.lineTo(-r * .72, r * .8); g.closePath(); g.fillStyle = '#ffe2a8'; g.strokeStyle = '#210b06'; g.lineWidth = r * .22; g.stroke(); g.fill(); g.restore(); }
  function compass() {
    const w = cp.width, h = cp.height, a = heading(), R = 760, sp = 1.25; cx.clearRect(0, 0, w, h); cx.lineCap = 'round'; cx.shadowColor = 'rgba(0,0,0,.8)'; cx.shadowBlur = 8;
    const at = (t, r) => { const q = t * .52; return [w / 2 + Math.sin(q) * r, h - 30 - R + Math.cos(q) * r]; };
    cx.strokeStyle = '#d9a65a'; cx.lineWidth = 2; cx.beginPath(); for (let t = -1; t <= 1.001; t += .05) { const [x, y] = at(t, R); t === -1 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.stroke();
    for (let d = 0; d < 360; d += 15) { const t = wrap(d * Math.PI / 180 - a) / sp; if (Math.abs(t) > .97) continue; const big = d % 90 === 0; cx.globalAlpha = Math.min(1, (1 - Math.abs(t)) * 3); const [x1, y1] = at(t, R), [x2, y2] = at(t, R - (big ? 0 : d % 45 ? 9 : 16)); if (big) { cx.font = `${d ? 34 : 42}px "Iowan Old Style",Palatino,Georgia,serif`; cx.textAlign = 'center'; cx.fillStyle = d ? '#f6e7cb' : '#ffd896'; cx.fillText('NESW'[d / 90], x1, y1 - 10); } else { cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); } }
    cx.globalAlpha = 1; cx.fillStyle = '#ffe2a8'; cx.beginPath(); cx.moveTo(w / 2, h - 24); cx.lineTo(w / 2 + 9, h - 8); cx.lineTo(w / 2 - 9, h - 8); cx.fill();
  }
  function dots(g, X, Y, r) { g.fillStyle = '#ffd896'; g.strokeStyle = '#210b06'; g.lineWidth = r * .4; for (const l of list) if (!l.door) { const [u, v] = MAPS[S.place].to(l.p[0], l.p[1]); g.beginPath(); g.arc(X(u), Y(v), r, 0, 7); g.stroke(); g.fill(); } }
  function mini() {
    const M = MAPS[S.place], w = mc.width, s = w / 7.5, [u, v] = M.to(S.x, S.y); mx.fillStyle = '#120506'; mx.fillRect(0, 0, w, w); const W = M.w * s, H = M.h * s, X = q => w / 2 + (q - u) * W, Y = q => w / 2 + (q - v) * H;
    if (pic()) mx.drawImage(pic(), X(0), Y(0), W, H); dots(mx, X, Y, 6);
    mx.save(); mx.translate(w / 2, w / 2); mx.rotate(S.over ? guestHeading() : heading()); const g = mx.createRadialGradient(0, 0, 0, 0, 0, w * .36); g.addColorStop(0, 'rgba(255,226,168,.55)'); g.addColorStop(1, 'rgba(255,226,168,0)'); mx.fillStyle = g; mx.beginPath(); mx.moveTo(0, 0); mx.arc(0, 0, w * .36, -Math.PI / 2 - .55, -Math.PI / 2 + .55); mx.fill(); mx.restore(); arrow(mx, w / 2, w / 2, 17, S.over ? guestHeading() : heading());
    mx.font = '30px "Iowan Old Style",Palatino,Georgia,serif'; mx.textAlign = 'center'; mx.lineWidth = 6; mx.strokeStyle = '#120506'; mx.strokeText('N', w / 2, 36); mx.fillStyle = '#ffd896'; mx.fillText('N', w / 2, 36);
  }
  function drawPlan() { const M = MAPS[S.place]; pc.height = 1200; pc.width = Math.round(1200 * M.w / M.h); if (pic()) px.drawImage(pic(), 0, 0, pc.width, pc.height); const X = q => q * pc.width, Y = q => q * pc.height;
    px.font = '34px "Iowan Old Style",Palatino,Georgia,serif'; px.textAlign = 'center'; for (const l of list) if (!l.door) { const [u, v] = M.to(l.p[0], l.p[1]), hw = px.measureText(l.t).width / 2 + 8, x = Math.max(hw, Math.min(pc.width - hw, X(u))), my = Y(M.to(S.x, S.y)[1]), mxx = X(M.to(S.x, S.y)[0]), near = Math.abs(mxx - x) < hw + 24 && Math.abs(my - Y(v)) < 56, y = Math.max(40, near ? my - 52 : Y(v)); px.lineWidth = 9; px.strokeStyle = 'rgba(18,5,6,.92)'; px.lineJoin = 'round'; px.strokeText(l.t, x, y); px.fillStyle = '#ffe2a8'; px.fillText(l.t, x, y); }
    const [u, v] = M.to(S.x, S.y); arrow(px, X(u), Y(v), 30, heading()); }
  function plan() { const P = PLACES[S.place]; $('#plan h2').textContent = P.label; $('#places').replaceChildren(...Object.keys(P.views).map(v => btn(v, () => { $('#plan').close(); take(); go(S.place, v); }))); $('#plan').showModal(); drawPlan(); }
  pc.addEventListener('click', e => { const r = pc.getBoundingClientRect(), [x, y] = MAPS[S.place].from((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); $('#plan').close(); take(); walkTo(x, y); });
  async function enter() {
    const P = PLACES[S.place]; pics[S.place] = await img(S.place);
    $('#rooms').replaceChildren(...Object.entries(PLACES).map(([k, p]) => { const b = btn(p.label, () => { take(); if (k !== S.place) go(k); }); b.setAttribute('aria-pressed', k === S.place); return b; }));
    list = [...Object.entries(P.views).filter(([, o]) => o.sign).map(([t, o]) => ({ t, p: o.sign, f: () => go(S.place, t) })), ...DOORS[S.place].map(([k, p]) => ({ t: 'To the ' + PLACES[k].label, p, door: true, f: () => go(k) }))];
    for (const l of list) { l.b = btn(l.t, () => { take(); l.f(); }, l.door ? 'room off' : 'off'); } signs.replaceChildren(...list.map(l => l.b)); for (const l of list) { l.w = l.b.offsetWidth; l.hh = l.b.offsetHeight; }
  }
  function draw() {
    if (!S.place || !list.length) return; const W = innerWidth, H = innerHeight, sm = phone.matches, taken = solid(); if (S.arrange) { for (const l of list) l.b.classList.add('off'); plans.draw(); if (++frame % 2) { if (!sm) compass(); mini(); } return; }
    for (const l of list) { V.set(l.p[0], l.p[2], -l.p[1]); l.d = V.distanceTo(cam.position); V.project(cam); l.x = (V.x + 1) / 2 * W; l.y = (1 - V.y) / 2 * H; l.on = V.z < 1 && l.d > 1.9 && !(l.d > (S.over ? 80 : sm ? 9 : 15)) && !(S.over && l.door); }
    for (const l of [...list].sort((a, b) => a.d - b.d)) { const k = Math.max(.78, Math.min(1.06, 6 / l.d)), w = l.w * k / 2, t = l.y - l.hh * k - 14, box = [l.x - w, t, l.x + w, l.y]; if (l.on && (box[0] < 4 || box[2] > W - 4 || t < 4 || l.y > H - 4 || taken.some(q => box[0] < q[2] + 6 && box[2] > q[0] - 6 && box[1] < q[3] + 6 && box[3] > q[1] - 6))) l.on = false; if (l.on) taken.push(box);
      l.b.classList.toggle('off', !l.on); if (l.on) l.b.style.transform = `translate(${(l.x - l.w / 2).toFixed(1)}px,${(l.y - l.hh - 14).toFixed(1)}px) scale(${k.toFixed(3)})`; }
    plans.draw(); if (++frame % 2) { if (!sm) compass(); mini(); }
  }
  let rects = [], tick = 0; function solid() { if (tick++ % 20 === 0) rects = [$('#toast').classList.contains('on') ? '#toast' : '#rooms', '#rooms', '#dock', '#mini', '#eye', '#start', ...(phone.matches ? [] : ['#compass'])].map($).filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); return [...rects]; }
  return { enter, draw, plan, setPlan: (k, c) => { live[k] = c; }, press: (a, on) => $(`#dock [data-act=${a}]`).setAttribute('aria-pressed', on), toast: t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }, list: () => list };
})();
$('#dock').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { if (b.dataset.act !== 'tour') $('#start').hidden = true; act(b.dataset.act); b.blur(); } });
$('#eye').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setEye(b.dataset.d ? S.eye + +b.dataset.d : EYE); b.blur(); } }); $('#arrange [data-done]').onclick = () => arrange(false);
$('#mini').onclick = () => act('plan'); $('#walkin').onclick = () => { take(); canvas.focus(); }; $('#tourin').onclick = () => tour();
for (const d of document.querySelectorAll('dialog')) { d.querySelector('[data-close]').onclick = () => d.close(); d.addEventListener('click', e => e.target === d && d.close()); }
function size() { const w = innerWidth, h = innerHeight; if (!w || !h) return; cam.aspect = w / h; offset(); cam.updateProjectionMatrix(); renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); comp.setPixelRatio(ratio); comp.setSize(w, h); }
addEventListener('resize', size); size();
let last = 0, acc = 0, n = 0; window.__lodge = { S, O, plans, mode, arrange, setEye, cam, go, act, walkTo, route, renderer, step, hud, PLACES, fps: 0 };
renderer.setAnimationLoop(t => { const dt = Math.min(.05, (t - last) / 1000 || 0); acc += t - last; last = t; if (!S.nav || busy && !window.__ready) return; step(dt); if (S.dirty.size && !plans.dragging) { cam.updateMatrixWorld(); replan(); cutaway(); } comp.render(); hud.draw();
  if (++n === 60) { const ms = acc / 60; window.__lodge.fps = 1000 / ms; n = 0; acc = 0; if (ms > 30 && ratio > 1 && !document.hidden) { ratio = Math.max(1, ratio * .8); size(); } } });
const seen = (() => { try { return +localStorage.getItem('velvet-lodge-eye'); } catch { return 0; } })(); setEye(seen > 1 ? seen : EYE); mode({ eyes: 'eyes', overview: 'over' }[q.get('camera')] || (q.get('view') === 'overview' ? 'over' : 'follow'));
await go(PLACES[q.get('room')] ? q.get('room') : 'ballroom', q.get('view')); $('#start').hidden = q.has('view');
