import * as THREE from 'three';
import { GLTFLoader } from './vendor/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from './vendor/jsm/loaders/DRACOLoader.js';
import { EffectComposer } from './vendor/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/jsm/postprocessing/OutputPass.js';

import { LITE, file } from './files.js';
import { layouts, feet } from './layout.js';
import { crowd } from './people.js';
import { lighting, RELIGHT } from './lights.js';
import { band } from './music.js';
import { FX, FULL, DIAL, surface, looks } from './looks.js';
import { building, hallMaps, past, parts, hops } from './building.js';

// The room lights: a dimmer with three stops, and the flicker of every candle flame.
const LEVELS = [['Mood lighting', 1], ['Candlelight', .55], ['Lights up', 2.6]], GLOW = { uT: { value: 0 }, uBall: { value: 1 }, uGlow: { value: 1 } };
const STILL = matchMedia('(prefers-reduced-motion:reduce)').matches;
const EYE = 1.727;                       // starting eye height, 5 ft 8 in
const $ = s => document.querySelector(s), canvas = $('#c'), q = new URLSearchParams(location.search);
// Viewpoints in room metres: x, y, look-at x, y, z. Signs hang at sign: x, y, z.
const PLACES = {
  outside: { label: 'Outside', room: 'out', level: 'main', views: {
    'Pearl Street': { v: [2.6, -27.5, 0, -15, 6.6] }, 'Front door': { v: [.5, -20.6, -.1, -15, 2.5] }, Corner: { v: [20.5, -29, 2, -8, 6.6] }, 'Stained glass': { v: [20.6, 3.2, 7.7, 6.4, 6.4], sign: [7.95, 7, 10.9] } } },
  ballroom: { label: 'Ballroom', room: 'hall', level: 'main', views: {
    Entrance: { v: [6.75, -.2, -3, 0, 1.9] }, 'The Bar': { v: [4.45, -2.2, .7, .7, 1.05], sign: [1.5, 0, 2.55] }, 'Window lounge': { v: [-.75, .35, -4.4, 3.5, 1.0], sign: [-2.95, 2.7, 1.75] }, 'Picture lounge': { v: [-.75, -.35, -4.4, -3.5, 1.1], sign: [-2.95, -2.7, 1.75] },
    Stage: { v: [-1.5, 0, -7.4, 0, 2.1], sign: [-6.9, 0, 4.85] }, 'Stained glass': { v: [3.4, -3.55, -1.6, 5.2, 2.1], sign: [1.76, 6.0, 5.5] }, Balcony: { to: 'mezzanine' }, 'View from the balcony': { to: 'mezzanine' } } },
  // the balcony is part of the Ballroom: same tab, same model, only a second floor to walk on
  mezzanine: { label: 'Ballroom', name: 'Balcony', part: 'ballroom', room: 'hall', level: 'gallery', views: { Balcony: { v: [-5.0, -7.4, 3.4, -6.6, 5.0], sign: [-.7, -7.0, 6.0] }, 'Card table': { v: [-1.55, -7.75, -3.45, -6.8, 5.0], sign: [-3.29, -6.86, 6.0] }, 'View from the balcony': { v: [2.35, -7.3, -2.6, 2.2, 1.6], sign: [2.4, -6.7, 6.0] } } },
  halls: { label: 'Entrance Hall', room: 'out', level: 'low', views: {
    'Entrance hall': { v: [.55, -1.6, -5.2, -2.0, 5.5], sign: [-2.6, -2.2, 6.5] }, 'Front stairs': { v: [0, -12.9, 0, -5.5, 5.0] }, 'Small room': { v: [6.7, -1.2, 3.2, -3.4, 5.4], sign: [5.0, -2.6, 6.4] } } },
  upper: { label: '3rd Floor Hall', room: 'out', level: 'high', views: {
    '3rd-floor hall': { v: [-5.3, -6.9, -.4, -5.4, 9.5], sign: [-2.2, -5.2, 10.2] }, 'Short hall': { v: [-3.9, -7.0, -3.95, -10, 9.5] }, 'Top of the balcony stairs': { v: [-6.9, 1.5, -6.3, 8, 9.4] } } },
  sky: { label: 'Sky Lounge', room: 'sky', level: 'main', views: {
    Entrance: { v: [.8, 2.585, 5.4, -.6, 1.35] }, 'Brass tables': { v: [2.0, -3.3, 6.9, 3.6, 1.15], sign: [4.25, -3.25, 1.35] }, 'Plant wall': { v: [3.7, 3.3, 3.7, 6.4, 1.75], sign: [3.7, 6.2, 3.55] }, 'City windows': { v: [5.6, 4.4, 1.6, -4.5, 1.2], sign: [3.7, -6.5, 3.35] }, 'Music corner': { v: [2.35, -2.1, 3.7, -5.7, .75], sign: [3.75, -5.4, 1.95] } } },
  rebekah: { label: 'Rebekah Room', room: 'rebekah', level: 'main', views: {
    Entrance: { v: [.45, 1.30, -.2, -3.2, 1.2] }, 'Leather sofas': { v: [3.2, -.55, -3.2, -.62, 1.2], sign: [.55, -.85, 1.45] }, 'Wing chairs': { v: [-.55, -.45, -2.5, -3.0, .95], sign: [-2.16, -2.75, 1.75] }, 'Wine corner': { v: [.30, .95, -2.4, 2.9, 1.0], sign: [-1.95, 2.6, 1.7] }, 'Fig and olive trees': { v: [1.2, .95, -3.4, .1, 1.2], sign: [-3.3, .1, 2.75] } } },
  pool: { label: 'Pool Room', room: 'pool', level: 'main', views: {
    Entrance: { v: [-2.75, 2.35, 6.0, -1.6, 1.15] }, 'Velvet tables': { v: [-6.45, 1.35, 1.0, -.55, 1.05], sign: [2.07, .06, 1.62] }, 'Cue racks': { v: [.35, 1.55, 2.0, 3.4, 1.55], sign: [1.66, 3.3, 2.3] }, 'Leather lounge': { v: [-2.95, -1.75, -7, .6, 1.1], sign: [-6.2, 0, 2.2] }, 'Pearl Street windows': { v: [6.6, -2.25, -2.5, -2.6, 1.3], sign: [1.75, -3.3, 2.6] } } },
  closets: { label: 'Closets', room: 'closets', level: 'main', views: {
    Entrance: { v: [.10, -5.95, -.10, 4.5, 1.45] }, Closets: { v: [.36, -1.4, -.44, .9, 1.25], sign: [-.2, .4, 2.55] }, 'Balcony stairs': { v: [.12, -3.4, -.15, -7.2, 1.35], sign: [-.2, -6.5, 2.35] }, 'Tower door': { v: [.20, 4.2, .10, 7.8, 1.3], sign: [.14, 7.6, 2.4] } } },
};
// Shortcuts to other rooms, hung at a doorway or the balcony edge
const DOORS = { outside: [['halls', [0, -15.5, 2.95], 'Go inside']], halls: [['ballroom', [-4.7, -.75, 6.45]], ['closets', [-6.7, -1.1, 6.45]], ['pool', [-2.3, -7.8, 6.5]], ['pool', [6.38, -7.8, 6.5]], ['upper', [-6.8, -2.6, 6.6], 'Up to the 3rd floor'], ['outside', [0, -8.6, 5.3], 'Down to the street']], upper: [['sky', [.1, -5.6, 10.4]], ['rebekah', [-3.95, -7.9, 10.4]], ['mezzanine', [-6.5, 1.7, 10.2], 'To the balcony'], ['halls', [-6.6, -5.4, 8.9], 'Down to the 2nd floor']], ballroom: [['mezzanine', [-1.6, -6.2, 5.35], 'Up to the balcony'], ['sky', [6.8, -5.45, 3.1]], ['pool', [6.8, -5.45, 3.75]], ['closets', [-6.4, -6.0, 2.3]], ['outside', [6.8, -5.45, 2.45], 'Go outside']], mezzanine: [['ballroom', [1.5, 0, 2.7], 'Down to the floor']], sky: [['ballroom', [.25, 2.67, 3.1]], ['rebekah', [.25, 2.67, 2.45]]], rebekah: [['ballroom', [.47, 1.75, 2.75]], ['sky', [.47, 1.75, 2.1]]], pool: [['ballroom', [-2.30, 3.25, 2.5]], ['closets', [-2.30, 3.25, 1.95]]], closets: [['ballroom', [.55, 6.45, 1.95]], ['pool', [.55, -7.4, 1.95]]] };
// Floor-plan images: north-up. to(x,y) gives 0..1 across and down; from() is the inverse.
const hallMap = (cx, cy, w, h) => ({ w, h, c: [cx, cy], to: (x, y) => [(y - cy) / w + .5, (x - cx) / h + .5], from: (u, v) => [(v - .5) * h + cx, (u - .5) * w + cy], north: Math.PI / 2 });
// Where each room sits in the building (east, north, up; turn), and its sign in the opened-up building
const SITE = { hall: { at: [.888, 7, 4.3], turn: -Math.PI / 2, cut: 'ballroom' }, sky: { at: [0, -8.185, 8.15], turn: 0, cut: 'sky' }, rebekah: { at: [-3.73, -11.34, 8.15], turn: 0, cut: 'rebekah' }, pool: { at: [0, -11.36, 4.3], turn: 0, cut: 'pool' }, closets: { at: [-6.595, 6.925, 4.3], turn: 0, cut: 'closets' } };
const INSIDE = { ballroom: [.9, 7, 7.6], sky: [3.7, -8.2, 11], rebekah: [-3.73, -11.9, 11], pool: [0, -11.6, 7.2], closets: [-6.5, 7.5, 7.4] };
// Labels in the opened-up building, by floor. A click moves the view closer.
const SPOTS = { 3: { Balcony: [-6.1, 8.5, 9.7], 'Stairs from 2nd floor': [-5.3, -6.9, 8.6], Kitchen: [-2.2, -3.2, 9.3], 'Sky Lounge entrance': [-.4, -5.6, 9.2], 'Bathroom  ': [-1.3, -7.9, 9.2], 'Short hall': [-3.26, -8.7, 9.2], 'Balcony stairs': [-6.3, .4, 9.3] }, 2: { 'Entrance hall': [-2.4, -2.3, 5.2], 'Stairs to 3rd floor': [-6.85, -4.7, 6.1], 'Balcony stairs': [-6.6, .4, 6.3], 'Small room': [4.9, -2.7, 5.2], Bathroom: [2.1, -1.7, 5.3], 'Bathroom ': [2.1, -5.4, 5.3], 'Very small room': [6.6, -6.1, 5.3] } };
const hallPlan = src => ({ src, w: 15.8, h: 32, c: [0, -.6], to: (x, y) => [x / 15.8 + .5, (15.4 - y) / 32], from: (u, v) => [(u - .5) * 15.8, 15.4 - v * 32], north: 0 });
const MAPS = { halls: hallPlan('halls_plan_low'), upper: hallPlan('halls_plan_high'), outside: { src: 'out_plan_main', span: 30, w: 42, h: 54, c: [2, -5], to: (x, y) => [(x - 2) / 42 + .5, .5 - (y + 5) / 54], from: (u, v) => [(u - .5) * 42 + 2, (.5 - v) * 54 - 5], north: 0 }, ballroom: { src: 'hall_plan_main', ...hallMap(0, 0, 13.4, 16.2) }, mezzanine: { src: 'hall_plan_gallery', ...hallMap(0, -1, 15.4, 16.2) },
  sky: { src: 'sky_plan_main', w: 7.8, h: 13.6, c: [3.68, 0], to: (x, y) => [(x - 3.68) / 7.8 + .5, .5 - y / 13.6], from: (u, v) => [(u - .5) * 7.8 + 3.68, (.5 - v) * 13.6], north: 0 },
  rebekah: { src: 'rebekah_plan_main', w: 7.6, h: 7.6, c: [0, 0], to: (x, y) => [x / 7.6 + .5, .5 - y / 7.6], from: (u, v) => [(u - .5) * 7.6, (.5 - v) * 7.6], north: 0 },
  pool: { src: 'pool_plan_main', w: 15.2, h: 7.4, c: [0, 0], to: (x, y) => [x / 15.2 + .5, .5 - y / 7.4], from: (u, v) => [(u - .5) * 15.2, (.5 - v) * 7.4], north: 0 },
  closets: { src: 'closets_plan_main', w: 3, h: 16.4, c: [0, 0], to: (x, y) => [x / 3 + .5, .5 - y / 16.4], from: (u, v) => [(u - .5) * 3, (.5 - v) * 16.4], north: 0 } };
const ROOMS = { out: { min: [-14, 0, -20], max: [14, 14, 24], box: [[-60, -.3, -60], [60, 60, 60]] }, hall: { min: [-7.65, 0, -6.3], max: [7.65, 9.15, 6.3] }, sky: { min: [0, 0, -6.65], max: [7.36, 4.65, 6.65] }, rebekah: { min: [-3.62, 0, -3.5], max: [3.62, 4.45, 3.5] }, pool: { min: [-7.36, 0, -3.475], max: [7.36, 3.45, 3.485] }, closets: { min: [-.87, 0, -7.8], max: [.645, 3.42, 7.97] } };

// Overview cutaway. top: ceiling height to lift off. walls: outward x, y, distance, and the height kept as a low wall.
// Each part disappears only while the camera is on the far side of it.
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * .7071, b * .7071, 8.35, 1.25]);
const CUTS = { outside: { top: 99, plan: 40, walls: [], look: [.5, 0, 5.2], r: 17, az: .72, pol: 1.0 }, ballroom: { top: 6.7, plan: 3.55, walls: [[0, 1, 5.75, 1.25], [0, -1, 7.42, 4.0], [1, 0, 6.9, 1.25], [-1, 0, 5.95, 1.25], ...DIAG], look: [0, -.9, 1.5], r: 7.6, az: 1.78, pol: .92 },
  mezzanine: {},
  sky: { top: 3.6, plan: 3.3, walls: [[0, 1, 6.15, 1.25], [0, -1, 6.3, 1.25], [1, 0, 7.12, 1.25], [-1, 0, -.22, 1.25]], look: [3.68, 0, .7], r: 6.0, az: 2.6, pol: .8 },
  rebekah: { top: 3.4, plan: 3.3, notch: [-.26, 1.86], walls: [[0, 1, 3.44, 1.1], [0, -1, 3.44, 1.1], [1, 0, 3.5, 1.1], [-1, 0, 3.56, 1.1]], look: [0, -.4, .7], r: 4.6, az: -.5, pol: .8 },
  pool: { top: 2.96, plan: 2.9, walls: [[0, 1, 3.40, 1.1], [0, -1, 3.40, 1.1], [1, 0, 7.30, 1.1], [-1, 0, 7.30, 1.1]], look: [0, 0, .6], r: 7.6, az: .35, pol: .8 },
  closets: { top: 3.2, plan: 3.2, walls: [[0, 1, 7.74, 1.1], [0, -1, 7.86, 1.1], [1, 0, .62, 1.1], [-1, 0, .40, 1.1]], look: [0, 0, .6], r: 7.4, az: 1.25, pol: .8 } };
CUTS.mezzanine = { ...CUTS.ballroom, plan: 5.75 }; CUTS.halls = CUTS.upper = CUTS.outside;
const inHall = () => S.place === 'halls' || S.place === 'upper';      // on foot between the rooms
// Light of the twelve nearest floor lanterns, in the hallways and on the hallway side of the room walls
const LANTERNS = `uniform float uMood; uniform vec4 uLamp[12];
vec3 lanterns( vec3 p, vec3 n ) { vec3 L = vec3( .10, .035, .045 ) * ( .8 + .2 * n.y );
  for ( int i = 0; i < 12; i ++ ) { vec3 d = uLamp[ i ].xyz - p; float q = dot( d, d ); if ( q > 30. || abs( d.y ) > 3.4 ) continue; float f = 1. - q / 30.; L += vec3( 1., .47, .19 ) * uLamp[ i ].w * f * f * ( .22 + .78 * max( 0., dot( n, d ) / sqrt( q ) ) ) / ( .35 + q ); }
  return L; }\n`;
const cutter = () => ({ uCam: { value: new THREE.Matrix4() }, uPl: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uN: { value: 0 }, uTop: { value: 99 }, uKeep: { value: 0 }, uOut: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uOutN: { value: 0 }, uBk: { value: new THREE.Vector2(99, 99) }, uLamp: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uMood: { value: 0 } });
const SHELL = { uOpen: { value: 0 }, uWall: { value: 0 }, uLow: { value: 0 }, uIn: { value: 0 }, uSide: { value: new THREE.Vector4() }, uDay: { value: 1 }, uMood: { value: 0 }, uLamp: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) } };      // the opened-up building: 0 closed to 1 open, and which sides face the camera (E, W, S, N)

// AgX "Punchy" to match the Cycles stills
{ const a = THREE.ShaderChunk.tonemapping_pars_fragment, b = a.replace('color = AgXOutsetMatrix * color;', `color = AgXOutsetMatrix * color;
  color = pow( max( color, vec3( 0. ) ), vec3( 1.24 ) ); { float l = dot( color, vec3( .2126, .7152, .0722 ) ); color = l + 1.12 * ( color - l ); }`);
  if (a === b) console.warn('AgX look patch did not apply'); THREE.ShaderChunk.tonemapping_pars_fragment = b; }

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio, 2); renderer.setPixelRatio(ratio);
const scene = new THREE.Scene(); const DARK = new THREE.Color(0x070203); scene.background = DARK;
const cam = new THREE.PerspectiveCamera(66, 1, .05, 110); cam.rotation.order = 'YXZ';
const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), FX ? .24 : .16, FX ? .62 : .55, FX ? 1 : 1.1); comp.addPass(bloom); comp.addPass(new OutputPass());
const fx = looks({ renderer, scene, cam, comp, still: STILL }), FILM = FX ? { AgX: .68, Neutral: .92, halls: .78 } : null;      // ACES film curve everywhere; the two numbers keep each place as bright as it was
const tl = new THREE.TextureLoader(), gl = new GLTFLoader(), dl = new DRACOLoader().setDecoderPath('./vendor/draco/'); gl.setDRACOLoader(dl); dl.preload();
const pmrem = new THREE.PMREMGenerator(renderer), maxA = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const texCache = {}, cache = {}, ready = {};
// One dropped connection should not cost a room: try three times, and never remember a failure.
async function sure(f, n = 3) { for (let i = 1; ; i++) try { return await f(); } catch (e) { if (i >= n) throw e; await new Promise(r => setTimeout(r, 350 * i)); } }
function tex(url, srgb, rep = 1, ch = 0) {
  const k = url + srgb + rep + ch; if (texCache[k]) return texCache[k];
  texCache[k] = sure(() => tl.loadAsync(url)).then(t => { t.flipY = false; t.wrapS = t.wrapT = ch ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.channel = ch; t.anisotropy = maxA; return t; }); texCache[k].catch(() => delete texCache[k]);
  return texCache[k];
}
async function probe(url) {              // Blender panoramas face -Z; three's equirect centre is +X
  const im = await sure(() => new THREE.ImageLoader().loadAsync(url)), c = document.createElement('canvas'), w = c.width = im.width, h = c.height = im.height, g = c.getContext('2d');
  g.drawImage(im, -w / 4, 0); g.drawImage(im, w * 3 / 4, 0);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const rt = pmrem.fromEquirectangular(t); t.dispose(); return rt.texture;
}
// Low amber lamps that rake along the Ballroom's wall seating from one side, so the channels, the leather and the pillows stand out.
const RAKE = `{ vec3 lp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( abs( lp.z ) > 5.2 && lp.y < 1.5 && lp.y > .5 ) { vec3 ln = normalize( ( uCam * vec4( normal, 0. ) ).xyz ), le = normalize( uCam[3].xyz - lp ), ls = vec3( 0. ); float ld = 0.;
	for ( int i = 0; i < 4; i ++ ) { float sx = i < 2 ? -1. : 1., x = sx * ( i == 0 || i == 2 ? 1.95 : 4.35 ), sz = sign( lp.z ); vec3 a = vec3( x + sx * .9, 1.9, sz * 4.85 ), d = a - lp; float q = dot( d, d ); if ( q > 6. ) continue; vec3 l = d / sqrt( q );
		float f = smoothstep( .78, .97, dot( - l, normalize( vec3( - sx, -1.04, sz * 1.05 ) ) ) ) * max( 0., dot( ln, l ) ) / q; ld += f; ls += f * pow( max( 0., dot( ln, normalize( l + le ) ) ), mix( 60., 8., roughnessFactor ) ); }
	vec3 lc = relight( vec3( 1., .46, .19 ) ); outgoingLight += lc * ( diffuseColor.rgb * ld * RAKE_D + ls * RAKE_S ); } }\n`;
async function material(name, group, meta, env, id, room) {
  const s = meta.specs[name] || { color: [.4, .3, .2], rough: .6 }, m = new THREE.MeshStandardMaterial({ name }), T = f => file('tex/' + f), r = 1 / (s.scale || 1);
  m.color.setRGB(...(s.tex ? (s.tint || [1, 1, 1]) : s.color)); m.roughness = s.rtex ? 1 : Math.max(s.rough, s.metal ? .3 : 0); m.metalness = s.metal || 0;
  const jobs = [];
  if (s.tex) jobs.push(tex(T(s.tex), true, r).then(t => m.map = t));
  if (s.rtex) jobs.push(tex(T(s.rtex), false, r).then(t => m.roughnessMap = t));
  if (s.ntex) jobs.push(tex(T(s.ntex), false, r).then(t => { m.normalMap = t; m.normalScale.setScalar((s.ns ?? 1) * (s.metal ? .45 : 1)); }));
  if (s.es) { m.emissive.setRGB(...(s.etex ? [1, 1, 1] : s.emit)); m.emissiveIntensity = s.es; if (s.etex) { m.color.setScalar(.02); jobs.push(tex(T(s.etex), true, r).then(t => m.emissiveMap = t)); } }
  const lit = group !== 'V'; if (lit) { jobs.push(tex(file(`${meta.room}_lm_${group}.jpg`), true, 1, 1).then(t => m.lightMap = t)); m.lightMapIntensity = meta.lm[group] * Math.PI; } else m.vertexColors = true;
  if (s.trans) { m.transparent = true; m.depthWrite = false; m.opacity = s.alpha ? Math.min(.8, s.alpha + .25) : name === 'glass_clear' ? .34 : name.startsWith('glass') ? .24 : .82; if (!name.startsWith('glass')) m.color.multiplyScalar(.6); m.roughness = .05; }
  if (/leaf|rose|petal|glass_(panel|lun)|rug_runner|screen/.test(name)) m.side = THREE.DoubleSide;
  if (id === 'out' && Math.abs(s.rough - .92) < .005) m.side = THREE.DoubleSide;      // the chipped stone is a thin skin
  m.envMap = env; m.envMapIntensity = meta.probe.range * (s.metal ? 1 : .85);
  const B = ROOMS[id], p = meta.probe.pos, sheen = new THREE.Color(...(s.sheen_t || [1, 1, 1])).multiplyScalar((s.sheen || 0) * .5);
  const glowBar = id === 'hall' && name === 'brass_flute', golden = !!s.metal && !!s.color && !s.tex && s.color[0] > s.color[2] * 1.5;      // brass, gilt and bronze reflect warm; chrome, steel and mirrors keep the colour of the light
  const strip = id !== 'out' && name === 'led_amber', lampish = id !== 'out' && /^(shade_glow|alabaster_glow|opal_glow|bulb|amber_bulb|rshade|lamp_amber|lens_core|lens_glow)$/.test(name);
  const seat = id === 'hall' && group === 'V' && /^(leather_black|pillow|velvet_(rust|red|green))$/.test(name);
  const wick = /^(flame|wax_glow)$/.test(name) && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, GLOW, id === 'out' ? {} : light.u(id), room.cut, id === 'out' ? SHELL : {}, group === 'A' ? { uLM0: room.uLM0, uHas0: room.uHas0, uMask: room.uMask, uBox: room.uBox } : {}, { uMin: { value: new THREE.Vector3(...(B.box?.[0] || B.min)) }, uMax: { value: new THREE.Vector3(...(B.box?.[1] || B.max)) }, uProbe: { value: new THREE.Vector3(p[0], p[2], -p[1]) }, uSheen: { value: sheen } });
    const maps = ( THREE.ShaderChunk.lights_fragment_maps.replace('vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );', group !== 'A' ? '$&' : `$&
      if ( uHas0 > 0. ) { vec3 mp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; vec4 mk = texture2D( uMask, vec2( mp.x - uBox.x, - mp.z - uBox.y ) / uBox.zw ); float keep = mp.y > 3.75 ? mk.g : mix( mk.r, 1., smoothstep( 1.9, 3.6, mp.y ) ); lightMapTexel = mix( texture2D( uLM0, vLightMapUv ), lightMapTexel, keep ); }`).replace('vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;', id === 'out' ? '$&' : 'vec3 lightMapIrradiance = relight( lightMapTexel.rgb ) * lightMapIntensity;').replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '') + (id === 'out' ? '' : `
      if ( uOutN > 0 ) { vec3 bp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, bn = ( uCam * vec4( normal, 0. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( bp.xz, uOut[ i ].xy ) > uOut[ i ].z - .15 && dot( bn.xz, uOut[ i ].xy ) > .5 ) { irradiance = max( irradiance, vec3( 1., .93, .82 ) * uOut[ i ].w ); if ( uMood > 0. ) irradiance = lanterns( bp, bn ) * uMood; break; } } if ( bp.x > uBk.x && - bp.z > uBk.y && max( bn.x, - bn.z ) > .5 ) irradiance = max( irradiance, vec3( 1.4, 1.3, 1.15 ) ); }`) )
      .replace('radiance += iblRadiance;', s.metal ? (id === 'out' ? 'iblRadiance *= mix( .10, 1., uDay ); ' : 'iblRadiance = relight( iblRadiance ); ') + (!golden ? 'radiance += iblRadiance;' : `radiance += mix( iblRadiance, ${id === 'out' ? 'dot( iblRadiance, vec3( .45, .45, .1 ) )' : 'mix( dot( iblRadiance, vec3( .45, .45, .1 ) ), max( iblRadiance.r, max( iblRadiance.g, iblRadiance.b ) ) * .5, uMix )'} * vec3( 1.75, 1.02, .40 ), ${id === 'out' ? '.7' : 'mix( .7, .45, uMix )'} ) * ${id === 'out' ? '1.05' : glowBar ? 'mix( .34, .8, uMix )' : 'mix( .66, .95, uMix )'};`) : (id === 'out' ? 'iblRadiance *= mix( .04, 1., uDay ); ' : 'iblRadiance = relight( iblRadiance ); ') + 'radiance += iblRadiance * mix( .22, 1., smoothstep( 0., 1.1, dot( irradiance, vec3( .3, .5, .2 ) ) ) );');
    sh.fragmentShader = (id === 'out' ? '' : RELIGHT) + LANTERNS + 'uniform float uT, uBall, uGlow; uniform mat4 uCam; uniform vec4 uPl[8]; uniform int uN, uOutN; uniform vec2 uBk; uniform vec4 uOut[8]; uniform float uTop, uKeep; uniform vec3 uMin, uMax, uProbe, uSheen;\n' + (id === 'out' ? 'uniform float uOpen, uWall, uLow, uIn, uDay; uniform vec4 uSide;\n' : '') + (group === 'A' ? 'uniform sampler2D uLM0, uMask; uniform vec4 uBox; uniform float uHas0;\n' : '') + sh.fragmentShader
      .replace('#include <clipping_planes_fragment>', id === 'out' ? `if ( uOpen > 0. || uWall > 0. ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; bool nn = cp.z < .93; float fl = nn ? ( cp.x < -5.5 ? mix( 7.95, 6.45, uLow ) : 4.16 ) : mix( cp.x > -.12 ? 8.02 : 9.75, 6.45, uLow ), base = nn ? 5.55 : mix( 9.4, 5.55, uLow );
        if ( cp.x > -7.4 && cp.x < ( uSide.x > 0. ? 7.25 : 7.4 ) && cp.z > -14.86 && cp.z < ( uSide.z > 0. ? 14.6 : 14.86 ) ) { if ( cp.y > mix( 17., fl, uOpen ) ) discard; }
        else if ( cp.y > mix( 17., mix( 4.45, base, uOpen ), cp.y < 13.3 ? uWall : uOpen ) && cp.z < 16.3 && cp.z > -23. && cp.x > -7.94 && cp.x < 9.2 && ( uSide.x > 0. && cp.x >= 7.25 || uSide.y > 0. && cp.x <= -7.4 || uSide.z > 0. && cp.z >= 14.6 || uSide.w > 0. && cp.z <= -14.86 ) ) discard; }` : `if ( uTop < 90. || uN > 0 ) { vec3 cp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( cp.y > uTop ) discard; bool st = uKeep > 0. && ( cp.x > 7.95 || cp.x + cp.z > 12.84 && cp.z < 6.6 || cp.x > 6.2 && cp.x < 7.85 && cp.z > 5.7 && cp.z < 8.25 || cp.x > 5.4 && cp.x < 7.85 && cp.z > 6.6 && cp.z < 8.25 && cp.y < 4.9 ); if ( ! st ) for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( cp.y > uPl[ i ].w && dot( cp.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } }`)
      .replace('#include <alphatest_fragment>', id !== 'out' && /leaf|fern|frond|palm/.test(name) ? `#include <alphatest_fragment>
	if ( uOutN > 0 ) { vec3 lp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; for ( int i = 0; i < 8; i ++ ) { if ( i >= uOutN ) break; if ( dot( lp.xz, uOut[ i ].xy ) > uOut[ i ].z ) discard; } }` : '#include <alphatest_fragment>')      // seen from outside the room, no leaf reaches through its wall
      .replace('#include <color_fragment>', '')
      .replace('#include <emissivemap_fragment>', glowBar ? `#include <emissivemap_fragment>
        { vec3 gp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, gn = ( uCam * vec4( normal, 0. ) ).xyz; if ( gp.y < 1.02 && gp.y > .06 ) { vec2 gr = normalize( ( gp.xz - vec2( 1.5, 0. ) ) / vec2( 1.9, 3.3 ) ); float gh = 1. - ( gp.y - .06 ) / .96, gs = pow( saturate( dot( normalize( gn.xz + 1e-4 ), gr ) ), 14. ); totalEmissiveRadiance += mix( vec3( 1., .012, .20 ), uL[3].rgb, uMix ) * ( .10 + .75 * gs ) * pow( clamp( gh, 0., 1. ), 1.3 ) * uGlow; } }` : wick ? `#include <emissivemap_fragment>
        { vec3 fp = floor( ( uCam * vec4( - vViewPosition, 1. ) ).xyz * 7. ); float ph = fract( sin( dot( fp.xz, vec2( 12.99, 78.23 ) ) ) * 43758.5 ) * 6.28; totalEmissiveRadiance *= .9 + .11 * sin( uT * 5.3 + ph ) + .08 * sin( uT * 11.7 + ph * 3. ) + .05 * sin( uT * 23. + ph * 5. ); }` : '#include <emissivemap_fragment>' + (lampish ? '\ntotalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[2], uKz.z );' : strip ? '\ntotalEmissiveRadiance = reglow( totalEmissiveRadiance, uL[3], uKz.w );' : ''))
      .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );',
        `reflectVec = normalize( ( uCam * vec4( reflectVec, 0. ) ).xyz );
         vec3 wp = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, mm = max( ( uMax - wp ) / reflectVec, ( uMin - wp ) / reflectVec ); float tt = min( min( mm.x, mm.y ), mm.z );
         if ( tt > 0. ) reflectVec = normalize( wp + reflectVec * tt - uProbe );`))
      .replace('#include <lights_fragment_maps>', (lit ? '' : `irradiance += ${id === 'out' ? 'vColor.rgb' : 'relight( vColor.rgb )'} * ${(meta.vrange * Math.PI).toFixed(4)};\n`) + maps + (id === 'out' ? '\nif ( uOpen > 0. || uWall > 0. || uIn > 0. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( abs( ip.x ) < 7.62 && abs( ip.z ) < 15.05 && ip.y > ( uIn > 0. ? .05 : 4.1 ) ) { vec3 wn = ( uCam * vec4( normal, 0. ) ).xyz; irradiance = max( irradiance, vec3( 1.5, 1.25, 1.05 ) * ( .9 + .14 * wn.x + .14 * wn.y + .07 * wn.z ) * max( uIn, max( uOpen, uWall ) ) ); } }\n	if ( uMood > 0. || uDay < 1. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz, wn = ( uCam * vec4( normal, 0. ) ).xyz; irradiance *= uDay; bool indoors = abs( ip.x ) < 7.62 && ip.z < 14.86 && ip.z > - 15.2 && ip.y < 13.9;\n	  if ( ! indoors ) irradiance += vec3( .035, .045, .085 ) * ( 1. - uDay ); else { irradiance += lanterns( ip, wn ) * uMood; } }' : id === 'hall' ? '\nif ( uKeep > 0. ) { vec3 ip = ( uCam * vec4( - vViewPosition, 1. ) ).xyz; if ( ip.x > 7.95 || ip.x + ip.z > 12.84 && ip.z < 6.6 || ip.x > 6.2 && ip.x < 7.85 && ip.z > 5.7 && ip.z < 8.25 ) irradiance = max( irradiance, vec3( 2.6, 2.2, 1.85 ) ); }' : '') + (id !== 'hall' ? '' : `
      if ( uBall > 0. ) {              // light thrown round the room by the mirror ball
        vec3 bw = ( uCam * vec4( - vViewPosition, 1. ) ).xyz - vec3( -6.30, 4.02, 0. ), bm = ( uCam * vec4( normal, 0. ) ).xyz; float bl = length( bw ); vec3 bd = bw / bl;
        float la = asin( bd.y ) * 11., row = floor( la ), lat = ( row + .5 ) / 11., n = max( 5., floor( 62. * cos( lat ) ) ), lo = fract( atan( bd.z, bd.x ) / 6.28318 + uT * .011 ) * n, h = fract( sin( row * 91.7 + mod( floor( lo ), n ) * 47.3 ) * 43758.5 );
        vec2 q = vec2( ( fract( lo ) - .5 ) * 6.28318 / n * cos( lat ), ( fract( la ) - .5 ) / 11. ) + ( vec2( fract( h * 7. ), fract( h * 13. ) ) - .5 ) * .03;
        float px = .0095, spot = ( 1. - smoothstep( px, px * 1.9, length( q ) ) ) * step( .42, h ) * max( 0., - dot( bd, bm ) );
        if ( bl > .5 ) irradiance += relight( mix( vec3( 1., .10, .34 ), vec3( 1., .50, .30 ), step( .8, h ) ) ) * spot * uBall * 9. / ( 3. + bl * bl * .10 );
      }`) + '\nvec3 gIrr = irradiance;')
      .replace('#include <opaque_fragment>', 'outgoingLight += uSheen * gIrr * pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 3. ) * .16;\n' + (seat ? RAKE.replace('RAKE_D', name === 'leather_black' ? '9.' : name === 'pillow' ? '1.8' : '4.2').replace('RAKE_S', name === 'leather_black' ? '.55' : '.02') : '') + '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => [id, group, s.metal ? golden ? 2 : 1 : 0, wick ? 1 : 0, glowBar ? 1 : 0, lampish ? 1 : strip ? 2 : 0, /leaf|fern|frond|palm/.test(name) ? 1 : 0, seat ? name === 'leather_black' ? 3 : name === 'pillow' ? 2 : 1 : 0].join();
  surface(m, name, s, id, group); await Promise.all(jobs); return m;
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
// Slow beams from the four lights on the stage lip. They sit in the room's own space, so they travel with it.
const beams = [];
function beamLights(group) {
  const g = new THREE.CylinderGeometry(.55, .035, 8.5, 28, 1, true).translate(0, 4.25, 0);
  for (const [y, c, p] of [[-4.15, 0xff0a50, 0], [-2.3, 0x7a10ff, 1.7], [2.3, 0xff0a50, 3.1], [4.15, 0xff5a14, 4.6]]) {
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) }, k: { value: 1 } },
      vertexShader: 'varying float h, e; void main() { h = position.y / 8.5; vec4 v = modelViewMatrix * vec4( position, 1. ); vec3 n = normalize( normalMatrix * vec3( normal.x, 0., normal.z ) ); e = abs( dot( n, normalize( - v.xyz ) ) ); gl_Position = projectionMatrix * v; }',
      fragmentShader: 'uniform vec3 c; uniform float k; varying float h, e; void main() { gl_FragColor = vec4( c * k * .34 * pow( clamp( e, 0., 1. ), 1.6 ) * pow( clamp( 1. - h, 0., 1. ), 1.7 ) * smoothstep( 0., .015, h ), 1. ); }' }));
    m.position.set(-5.3, .56, -y); m.renderOrder = 3; m.frustumCulled = false; m.userData = { p, s: Math.sign(y), own: new THREE.Color(c) }; group.add(m); beams.push(m);
  }
}
let clk = 2, slow = 2, shine = 1; const dyed = new THREE.Color();
function sweep(dt) {                       // still when the visitor asks for less motion, unless they start a light program themselves
  const go = !STILL || light.moving, up = S.lights === 2, h = light.rooms.hall, to = (v, on) => { v += ((on ? 1 : 0) - v) * .06; return v < .01 ? 0 : v; }; if (go) { clk += dt; slow += dt * (h.prog === 'party' ? 2.6 * h.speed : 1); } GLOW.uT.value = clk; GLOW.uBall.value = to(GLOW.uBall.value, !up && h.ball); shine = to(shine, !up && h.beams); const t = slow;
  beams.forEach((m, i) => { const { p, s, own } = m.userData, b = light.beam(i); m.visible = shine > 0 && (!S.over || S.place !== 'outside'); m.material.uniforms.c.value.copy(own); m.material.uniforms.k.value = shine * (b ? 1 + (b[2] - 1) * b[1] : 1); if (b) m.material.uniforms.c.value.lerp(dyed.setRGB(b[0][0], b[0][1], b[0][2]), b[1]); m.rotation.set(s * (.30 + .30 * Math.sin(t * .21 + p)), 0, -.62 - .22 * Math.sin(t * .17 + p * 2), 'XYZ'); }); }
// Everything a room needs is asked for at once, so textures do not wait for the model. `ahead` also brings the model, for rooms next door.
const warmed = new Set(), warm = (meta, ahead) => { for (const f of meta.needs ?? []) { if (warmed.has(f)) continue; warmed.add(f); const i = new Image(); i.crossOrigin = 'anonymous'; if (ahead) i.fetchPriority = 'low'; i.src = file(f); } };
let nextUp = 0; function nextDoor() { clearTimeout(nextUp); if (LITE || phone.matches || navigator.connection?.saveData) return; const from = S.place; nextUp = setTimeout(async () => { for (const [k] of DOORS[from] ?? []) { const id = PLACES[k].room; if (S.place !== from) return; if (cache[id] || id === 'out' || warmed.has(id)) continue; warmed.add(id);
  try { const j = await (await fetch(`./assets/${id}.json`, { priority: 'low' })).json(); warm(j, true); for (const f of [`${id}.glb`, SOFT[id]]) if (f) await (await fetch(file(f), { priority: 'low' })).arrayBuffer(); await (await fetch(file(`${id}_probe.jpg`), { priority: 'low' })).blob(); } catch { } } }, 6000); }
let FIRST = [];                          // what the first room still brings in after it shows: people, the guest. Other rooms wait for it.
let WAY = null;                            // the doorways between places, once loaded
const SOFT = { hall: 'hall_soft.glb' };      // the Ballroom's curtains, wall seating and pillows (soft_web.py)
async function loadRoom(id) {
  if (cache[id]) return cache[id];
  return cache[id] = (async () => {   // ready[id] is set once everything has arrived
    const meta = await sure(async () => { const a = await fetch(`./assets/${id}.json`); if (!a.ok) throw new Error(a.status); return a.json(); }); warm(meta);
    const [g, env, B, soft] = await Promise.all([sure(() => gl.loadAsync(file(`${id}.glb`), e => e.total && prog(.75 * e.loaded / e.total))), probe(file(`${id}_probe.jpg`)), building(sure), SOFT[id] && sure(() => gl.loadAsync(file(SOFT[id])))]); WAY = B; if (soft) g.scene.add(...soft.scene.children);
    const mats = {}, jobs = [], room = { id, meta, env, mats, group: g.scene, cut: cutter(), uLM0: { value: null }, uHas0: { value: 0 }, uMask: { value: null }, uBox: { value: new THREE.Vector4(0, 0, 1, 1) } };
    g.scene.traverse(o => { if (!o.isMesh) return; const gr = (o.name + ' ' + o.parent.name).match(/_(A|B|V)(?=_|\s|\d|$)/)[1], n = o.material.name.replace(/\.\d+$/, ''), k = gr + n;
      if (id !== 'out' && gr === 'V' && /pouf|velvet|pillow|leather|walnut/.test(n)) calm(o.geometry);
      if (id === 'sky' && gr === 'V' && /pouf|velvet_(wine|rust)|pillow_cream/.test(n)) caps(o.geometry);
      mats[k] ??= material(n, gr, meta, env, id, room); jobs.push(mats[k].then(m => { o.material = m; if (m.transparent) o.renderOrder = 2; })); o.matrixAutoUpdate = false; o.updateMatrix(); });
    await Promise.all(jobs); if (id === 'hall') beamLights(g.scene); prog(.95);
    const nav = {}; for (const n of meta.nav) nav[n.name] = { ...n, h: Uint8Array.from(atob(n.h), c => c.charCodeAt(0)), b: Uint8Array.from(atob(n.b), c => c.charCodeAt(0)), c: Uint8Array.from(atob(n.c), c => c.charCodeAt(0)), s: Uint8Array.from(atob(n.s), c => c.charCodeAt(0)) };
    if (B) { for (const k in B.patch[id]) nav[k] = past(nav[k], B.patch[id][k], id === 'out' ? 0 : undefined); if (id === 'out') Object.assign(nav, hallMaps(B)); }
    room.nav = nav; if (id === 'out') { room.sky = await sure(() => tl.loadAsync(file('tex/day_sky.jpg'))); room.sky.mapping = THREE.EquirectangularReflectionMapping; room.sky.colorSpace = THREE.SRGBColorSpace; }
    else { const now = S.room; room.crowd = folk; plans.attach(room, g.scene); plans.restore(); plans.leave(); if (now?.src) plans.enter(now); const a = SITE[id]; room.site = new THREE.Matrix4().makeRotationY(a.turn).setPosition(a.at[0], a.at[2], -a.at[1]); room.inv = room.site.clone().invert(); }
    if (id !== 'out') { const j = folk.join(room); if (window.__ready || !FIRST) await j; else FIRST.push(j); }
    ready[id] = room; if (S.room) regroup(); return room;
  })();
}
const prog = v => $('#bar i').style.width = (v * 100).toFixed(0) + '%';
// ---------------------------------------------------------------- walking
const S = { back: null, goal: null, roll: 0, rise: 0, detour: null, side: 0, balk: 0, jam: 0, push: null, place: null, view: null, room: null, nav: null, x: 0, y: 0, h: 0, yaw: 0, pitch: 0, path: null, face: null, aim: null, steer: false, follow: false, body: 0, pace: 0, phase: 0, pull: 0, tour: null, eye: EYE, over: false, lights: 0, lit: 1, arrange: false, doll: false, floor: 3, level: 'main', dirty: new Set() };
const O = { t: new THREE.Vector3(), az: 0, pol: 1, d: 10 }, fly = { t: 1, p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 66 };
const plans = layouts({ scene, cam, canvas, S, material, tex, toast: t => hud.toast(t), onName: (room, k) => { if (room.id === 'hall') setMood(k, true); }, onChange: room => { for (const k in PLACES) if (PLACES[k].room === room.id) S.dirty.add(k); if (S.room === room && S.nav && !cell(S.x, S.y)?.free) [S.x, S.y] = nearest(S.x, S.y); } });
const folk = crowd({ gl, sure, material, music: { get on() { return music.on; }, get style() { return music.style; }, beat: () => music.beat() }, refresh: room => plans.refresh(room) });
const keys = new Set(), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), phone = matchMedia('(max-width:860px)');
const idx = (x, y) => { const n = S.nav, i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return i < 0 || j < 0 || i >= n.nx || j >= n.ny ? -1 : i * n.ny + j; };
function cell(x, y) { const k = idx(x, y); return k < 0 ? null : { free: !S.nav.b[k], h: S.nav.h[k] * .005 }; }
const above = () => S.rise > .9;      // high enough to pass over furniture; only walls stop you
const can = (x, y, a = cell(S.x, S.y)) => { if (above()) { const k = idx(x, y); return k >= 0 && !S.nav.c[k]; } const c = cell(x, y); return c && c.free && (!a || Math.abs(c.h - a.h) < .3); };
function nearest(x, y) { for (let r = 0; r < 4; r += .05) for (let a = 0; a < 6.283; a += .2) { const X = x + r * Math.cos(a), Y = y + r * Math.sin(a); if (cell(X, Y)?.free) return [X, Y]; } return [x, y]; }
let toward = 0;      // while walking to another place: the doorway wanted; the others count as closed
const closed = (n, k) => toward && n.g && n.g[k] && n.g[k] !== toward;
function clear(ax, ay, bx, by) { const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / .04); let p = cell(ax, ay); for (let i = 1; i <= n; i++) { const c = cell(ax + (bx - ax) * i / n, ay + (by - ay) * i / n); if (!c || !c.free || Math.abs(c.h - p.h) > .3 || toward && closed(S.nav, idx(ax + (bx - ax) * i / n, ay + (by - ay) * i / n))) return false; p = c; } return true; }
// A* over the 5 cm floor grid, then pulled straight. Ends at the closest reachable point.
function route(tx, ty, reach = 1e9) {
  const n = S.nav, N = n.nx * n.ny, G = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), done = new Uint8Array(N), heap = [], [sx, sy] = nearest(S.x, S.y), s = idx(sx, sy), si = Math.floor(s / n.ny), sj = s % n.ny, ti = (tx - n.x0) / n.cell, tj = (ty - n.y0) / n.cell;
  const H = k => Math.hypot(Math.floor(k / n.ny) - ti, k % n.ny - tj), push = (f, k) => { let i = heap.push([f, k]) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t[1]; };
  let best = s, bh = H(s); G[s] = 0; push(bh, s);
  while (heap.length) { const k = pop(); if (done[k]) continue; done[k] = 1; const h = H(k); if (h < bh) { bh = h; best = k; if (h < 1) break; } const i = Math.floor(k / n.ny), j = k % n.ny;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const I = i + a, J = j + b; if (!a && !b || I < 0 || J < 0 || I >= n.nx || J >= n.ny) continue; const q = I * n.ny + J; if (done[q] || n.b[q] || closed(n, q) || Math.abs(I - si) > reach || Math.abs(J - sj) > reach || Math.abs(n.h[q] - n.h[k]) > 60 || (a && b && (n.b[i * n.ny + J] || n.b[I * n.ny + j]))) continue; const g = G[k] + (a && b ? 1.414 : 1); if (g < G[q]) { G[q] = g; from[q] = k; push(g + H(q), q); } } }
  const raw = []; for (let k = best; k >= 0; k = from[k]) raw.unshift([n.x0 + (Math.floor(k / n.ny) + .5) * n.cell, n.y0 + (k % n.ny + .5) * n.cell]);
  const out = []; let at = 0; while (at < raw.length - 1) { let k = raw.length - 1; while (k > at + 1 && !clear(...raw[at], ...raw[k])) k = at + Math.max(1, (k - at) * .7 | 0); out.push(raw[k]); at = k; } return out;
}
// One stretch of walking along a unit heading. Something in the way: go around it and pick up the same line behind it.
// Where there is no way around, as at a wall, slide along it, keeping to one side.
function move(ux, uy, d) {
  if (S.push && S.push.ux * ux + S.push.uy * uy < .94) S.push = null; if (!S.push) { S.push = { ux, uy, x: S.x, y: S.y, far: 0 }; S.side = S.jam = S.balk = 0; } const along = () => { const p = S.push; p.far = Math.max(p.far, (S.x - p.x) * p.ux + (S.y - p.y) * p.uy); };
  if (S.detour && S.detour.ux * ux + S.detour.uy * uy < .94) S.detour = null;
  while (d > 1e-5) {
    const D = S.detour; if (D) { const [tx, ty] = D.pts[0], l = Math.hypot(tx - S.x, ty - S.y), g = Math.min(d, l); if (l > 1e-6) { S.x += (tx - S.x) / l * g; S.y += (ty - S.y) / l * g; } d -= g; if (g >= l - 1e-6) { D.pts.shift(); if (!D.pts.length) S.detour = null; } continue; }
    const g = Math.min(d, .04); if (can(S.x + ux * g, S.y + uy * g)) { S.x += ux * g; S.y += uy * g; d -= g; S.free = (S.free || 0) + g; if (S.free > .3) S.side = S.jam = 0; along(); continue; }
    S.free = 0; along(); if (!above() && --S.balk < 0) { S.detour = around(ux, uy, S.jam > 1); if (S.detour) { S.jam = 0; continue; } S.jam++; S.balk = 15; }
    const turn = (a, w) => [ux * Math.cos(a) - uy * Math.sin(a) * w, uy * Math.cos(a) + ux * Math.sin(a) * w], first = w => [.3, .6, .9, 1.2, 1.5].find(a => { const [X, Y] = turn(a, w); return can(S.x + X * g, S.y + Y * g); }) ?? 9;
    let w = S.side, a = w ? first(w) : 9; if (a === 9) { const l = first(1), o = first(-1); a = Math.min(l, o); w = l <= o ? 1 : -1; } if (a === 9) return;
    const [X, Y] = turn(a, w), k = Math.max(.25, Math.cos(a)); S.side = w; S.x += X * g * k; S.y += Y * g * k; d -= g;
  }
}
// A short way past whatever stands ahead, ending on the line you were walking. None if it would be a long trek, unless you keep pushing (`far`).
// Every detour has to end farther along than you have already been, so it can never walk you in circles.
function around(ux, uy, far) {
  const p = S.push, N = S.nav, on = (x, y) => (x - p.x) * p.ux + (y - p.y) * p.uy, d0 = on(S.x, S.y), lines = [[S.x, S.y, 0]]; if (far) lines.push([p.x, p.y, d0]);
  for (const [x0, y0, a] of lines) { let tries = 0, last = -9; for (let D = .3; D < 7.2 && tries < 8; D += .1) { const x = x0 + ux * (a + D), y = y0 + uy * (a + D), c = cell(x, y); if (!c?.free || D - last < .5 || on(x, y) < p.far + .25) continue; last = D; tries++;
    const pts = route(x, y, Math.ceil((D * .5 + (far ? 6 : 4.5)) / N.cell)), e = pts.at(-1); if (!e || Math.hypot(e[0] - x, e[1] - y) > .15 || on(...e) < p.far + .15) continue;
    let l = 0, px = S.x, py = S.y; for (const q of pts) { l += Math.hypot(q[0] - px, q[1] - py); [px, py] = q; } if (l < D * 2 + (far ? 5.5 : 3.2)) return { ux, uy, pts }; } }
  return null;
}
// Never stay inside something: step out to the nearest open floor, staying above it until there is room to come down.
function settle(dt) { if (S.over || S.detour || S.path || above() || !S.nav || cell(S.x, S.y)?.free) return; const [x, y] = nearest(S.x, S.y), l = Math.hypot(x - S.x, y - S.y), g = Math.min(l, 3 * dt); if (S.rise > .5) S.rise = .9; if (l > 1e-6) { S.x += (x - S.x) / l * g; S.y += (y - S.y) / l * g; } S.detour = null; }
const eye = () => S.nav.z + S.h + S.eye, bearing = (x, y) => Math.atan2(-(x - S.x), y - S.y);
function aimAt(v) { return { yaw: bearing(v[2], v[3]), pitch: Math.atan2(v[4] - eye(), Math.hypot(v[2] - S.x, v[3] - S.y)) }; }
function stand(v) { [S.x, S.y] = nearest(v[0], v[1]); S.h = cell(S.x, S.y)?.h || 0; S.rise = 0; S.detour = null; S.path = S.face = S.aim = null; const a = aimAt(v); S.yaw = S.body = a.yaw; S.pitch = a.pitch; S.pull = 0; if (S.follow) makeRoom(); frameAll(); }
function frameAll() { const C = CUTS[S.place], v = Math.tan(21 * Math.PI / 180), h = v * cam.aspect; O.t.set(C.look[0], C.look[2], -C.look[1]); O.az = C.az; O.pol = C.pol; O.d = C.r * (S.place === 'outside' && cam.aspect < 1 ? .84 : 1) / Math.min(v, h * .92); }
function makeRoom() { for (let i = 0; i < 40 && room() < .95; i++) { const X = S.x - Math.sin(S.yaw) * .05, Y = S.y + Math.cos(S.yaw) * .05; if (!can(X, Y)) break; S.x = X; S.y = Y; S.h = cell(X, Y).h; } S.pull = room(); }
// How much of the 2.3 m follow distance is free of walls, 0..1
function room() { const s = Math.sin(S.yaw), k = Math.cos(S.yaw), bx = s * 2.3 + k * .42, by = -k * 2.3 + s * .42; let f = 0; for (let i = 1; i <= 46; i++) { const q = idx(S.x + bx * i / 46, S.y + by * i / 46); if (q < 0 || S.nav.c[q]) break; f = i / 46; } return f; }
function walkTo(x, y, v = null, steer = true) { S.back = null; const k = idx(x, y); toward = k >= 0 && S.nav.g?.[k] || -1; S.path = route(x, y); toward = 0; S.face = v; S.aim = null; S.steer = steer; if (!S.path.length && v) S.aim = aimAt(v); }
// ---------------------------------------------------------------- from place to place on foot
let turned = 0, opening = null; const NONE = new THREE.Matrix4(), siteOf = R => R?.site || NONE, turnOf = R => SITE[R?.id]?.turn || 0, SKY = { day: 1, ev: 0, dip: 0, view: null, snap: true }, WP = new THREE.Vector3();
// Every loaded room is set where it stands in the building, seen from the room you are in. near() decides which are drawn.
function regroup() {
  const inv = siteOf(S.room).clone().invert(); for (const id in ready) { const R = ready[id], g = R.group, me = R === S.room; g.matrixAutoUpdate = false; if (me) g.matrix.identity(); else g.matrix.copy(inv).multiply(siteOf(R)); R.back = g.matrix.clone().invert(); g.matrixWorldNeedsUpdate = true; g.visible = me; if (!g.parent) scene.add(g);
    if (id !== 'out') { const C = CUTS[SITE[id].cut], W = me ? [] : C.walls; R.cut.uOutN.value = W.length; R.cut.uBk.value.set(...(!me && S.over && C.notch || [99, 99])); W.forEach(([a, b, d], i) => R.cut.uOut.value[i].set(a, -b, d, S.over ? 1.4 : .10)); } }      // the backs of these walls were baked dark, as nobody sees them from inside the room
}
function settleIn(R) { S.room = R; regroup(); const out = R.id === 'out'; cam.near = out && S.over ? .1 : .05; cam.far = 400; cam.updateProjectionMatrix(); $('#dock [data-act=arrange]').disabled = out; dress(R); }
// Step over a threshold: same spot, same view, measured from the next place. Nothing is cut or faded.
function pass(place) {
  const P = PLACES[place], R = ready[P.room], A = S.room, from = S.place; if (!R || !R.nav[P.level]) return; const M = siteOf(R).clone().invert().multiply(siteOf(A)), t = turnOf(A) - turnOf(R), at = (x, y) => { WP.set(x, 0, -y).applyMatrix4(M); return [WP.x, -WP.z]; };
  WP.set(S.x, S.nav.z + S.h, -S.y).applyMatrix4(M); const up = WP.y; if (S.path) S.path = S.path.map(p => at(...p)); [S.x, S.y] = at(S.x, S.y); S.yaw += t; S.body += t; turned = t; S.face = S.aim = S.detour = S.push = null; if (fly.t < 1) fly.t = 1;
  if (R !== A) { if (A.src) plans.leave?.(); if (R.src) plans.enter(R); settleIn(R); } S.place = place; S.level = P.level; S.nav = R.nav[P.level]; S.h = up - S.nav.z; S.view = Object.keys(P.views)[0]; $('#start').hidden = true;
  hud.enter().then(() => { if (S.place === place && P.label !== PLACES[from].label) hud.toast(P.name || P.label); }); shellBar(); if (S.goal) onward();
}
function threshold() { if (S.over || S.arrange || busy) return; const k = idx(S.x, S.y), g = k < 0 || !S.nav.g || S.nav.b[k] ? 0 : S.nav.g[k]; if (!g) return; const to = WAY.to[g], id = PLACES[to].room; if (ready[id]) return pass(to);
  if (opening !== id) { opening = id; hud.toast('Opening the ' + PLACES[to].label); loadRoom(id).catch(() => { cache[id] = null; hud.toast(PLACES[to].label + ' did not load. Try again.'); }).finally(() => { opening = null; }); } }      // the door opens as soon as the room has arrived
// Which connected area a spot of the building belongs to. A hallway floor is several; so are the closets. A room not loaded yet counts as one.
const HALLS = ['outside', 'halls', 'upper'], navOf = p => ready[PLACES[p].room]?.nav[PLACES[p].level];
function area(place, X, Y) { const n = navOf(place); if (!n) return place; const R = ready[PLACES[place].room], P = parts(n); if (R.inv) { WP.set(X, 0, -Y).applyMatrix4(R.inv); X = WP.x; Y = -WP.z; } const I = Math.floor((X - n.x0) / n.cell), J = Math.floor((Y - n.y0) / n.cell);
  for (let r = 0; r < 14; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const i = I + a, j = J + b; if (i >= 0 && j >= 0 && i < n.nx && j < n.ny && P[i * n.ny + j]) return place + P[i * n.ny + j]; } return place; }
const spot = (n, k) => [n.x0 + (Math.floor(k / n.ny) + .5) * n.cell, n.y0 + (k % n.ny + .5) * n.cell];
function links() {
  const key = Object.keys(ready).join(); if (WAY.key === key) return WAY.links; WAY.key = key; const L = WAY.links = {}, add = (a, b) => { (L[a] ??= new Set()).add(b); (L[b] ??= new Set()).add(a); };
  for (const p of HALLS) { const n = navOf(p), P = parts(n); if (n.g) for (let k = 0; k < P.length; k++) if (n.g[k] && P[k]) add(p + P[k], area(WAY.to[n.g[k]], ...spot(n, k))); } return L;
}
// Walk all the way to a place, door by door
const place = (p, x, y) => { const R = ready[PLACES[p].room]; if (!R?.site) return [x, y]; WP.set(x, 0, -y).applyMatrix4(R.site); return [WP.x, -WP.z]; };      // a spot of a room, in building metres
function onward() {
  const to = S.goal, v = (PLACES[to].views[S.goalView] || Object.values(PLACES[to].views)[0]).v, n = S.nav, site = siteOf(S.room), out = (x, y) => { WP.set(x, 0, -y).applyMatrix4(site); return [WP.x, -WP.z]; }, goal = area(to, ...place(to, v[0], v[1])); if (area(S.place, ...out(S.x, S.y)) === goal) { S.goal = S.goalView = null; return walkTo(v[0], v[1], v); }
  const far = hops(links(), goal), at = nearest(S.x, S.y), Q = [idx(...at)], seen = new Uint8Array(n.b.length), exits = {}; seen[Q[0]] = 1;
  for (let q = 0; q < Q.length; q++) { const k = Q[q], j = k % n.ny; if (n.g?.[k]) { exits[area(WAY.to[n.g[k]], ...out(...spot(n, k)))] ??= k; continue; } for (const m of [k - n.ny, k + n.ny, j ? k - 1 : -1, j < n.ny - 1 ? k + 1 : -1]) if (m >= 0 && m < seen.length && !seen[m] && !n.b[m] && Math.abs(n.h[m] - n.h[k]) <= 60) { seen[m] = 1; Q.push(m); } }      // the nearest way into each area, by walking distance
  const best = Object.keys(exits).filter(a => a in far).sort((a, b) => far[a] - far[b])[0]; if (!best) return S.goal = null; const k = exits[best], [x, y] = spot(n, k); loadRoom(PLACES[WAY.to[n.g[k]]].room); walkTo(x, y); S.path.push([x, y]);
}
// Send a room's pictures and shaders to the graphics card a little at a time, so that it appears without a hitch
async function primeRoom(R) {
  if (R.warm) return; const T = new Set(); R.group.traverse(o => { for (const m of [o.material].flat()) if (m) for (const k in m) if (m[k]?.isTexture && m[k].image) T.add(m[k]); });
  try { await renderer.compileAsync(R.group, cam, scene); } catch (e) { console.warn(e); } for (const t of T) { renderer.initTexture(t); await wait(12); } R.warm = true;
}
// Draw what can be seen through the doors nearby, and fetch rooms before you reach them
let fetching = false; const AHEAD = LITE ? 6 : 17;      // metres from a door. Phones fetch a room only when you come near it
function near() {
  if (S.over || !WAY) { if (S.place !== 'outside') for (const id in ready) ready[id].group.visible = ready[id] === S.room; return; }
  WP.copy(cam.position).applyMatrix4(siteOf(S.room)); const show = new Set([S.room.id]), want = []; if (S.place !== 'outside' || S.y > -24) for (const d of WAY.doors) { const l = Math.hypot(WP.x - d.x, (WP.y - d.z - 1.4) * 2, WP.z + d.y); if (l > 17) continue; for (const p of [d.a, d.b]) { const id = PLACES[p].room; want.push([l, id]); if (l < 13 && (ready[id]?.warm || l < 1.5)) show.add(id); if (ready[id] && !ready[id].warm && !fetching && !busy) { fetching = true; primeRoom(ready[id]).finally(() => { fetching = false; }); } } }
  for (const id in ready) ready[id].group.visible = show.has(id); if (!fetching && !busy && !FIRST) { const w = want.sort((a, b) => a[0] - b[0]).find(([l, id]) => l < AHEAD && !ready[id]); if (w) { fetching = true; loadRoom(w[1]).then(primeRoom).catch(() => { cache[w[1]] = null; }).finally(() => setTimeout(() => { fetching = false; }, 400)); } }
}
// Outside it is day. Climbing the stairs, daylight fades and the lanterns take over; the rooms are always at night.
function evening(dt) {
  const quick = SKY.snap, e = k => quick ? 1 : 1 - Math.exp(-dt * k), z = S.nav.z + S.h, k = Math.max(0, Math.min(1, (z - .5) / 3)), day = S.place === 'outside' ? 1 : inHall() ? 1 - k * k * (3 - 2 * k) : 0; SKY.snap = false; SKY.day += (day - SKY.day) * e(4); if (SKY.day < .004) SKY.day = 0;
  const view = S.place === 'outside' || inHall() && SKY.day > .5 ? 'AgX' : 'Neutral', L = S.room.meta.look, to = view === 'AgX' ? ready.out?.meta.look.exposure ?? L.exposure : S.room.id === 'out' ? -.35 : L.exposure;
  if (view !== SKY.view) { SKY.dip = quick ? 1 : SKY.dip + dt / .16; if (SKY.dip >= 1) { SKY.view = view; SKY.ev = to; SKY.dip = quick ? 0 : 1; renderer.toneMapping = FILM ? THREE.ACESFilmicToneMapping : view === 'AgX' ? THREE.AgXToneMapping : THREE.NeutralToneMapping; } } else { SKY.dip = Math.max(0, SKY.dip - dt / .45); SKY.ev += (to - SKY.ev) * e(2.5); }
  scene.background = SKY.day > .01 && ready.out ? ready.out.sky : DARK; scene.backgroundIntensity = SKY.day; SHELL.uDay.value = S.over && S.place === 'outside' ? 1 : SKY.day; SHELL.uMood.value = S.over ? 0 : (1 + 1.2 * SKY.day) * 3.2;
  if (WAY?.lamps && !S.over) { WP.copy(cam.position).applyMatrix4(siteOf(S.room)); const a = WAY.lamps.map(([x, y, z]) => [x, z + .55, -y, Math.hypot(x - WP.x, (z + 1 - WP.y) * 2, y + WP.z)]).sort((p, q) => p[3] - q[3]); SHELL.uLamp.value.forEach((v, i) => a[i] ? v.set(a[i][0], a[i][1], a[i][2], 1) : v.set(0, -99, 0, 0)); for (const id in ready) if (id !== 'out') ready[id].cut.uLamp.value.forEach((v, i) => { const o = SHELL.uLamp.value[i]; WP.set(o.x, o.y, o.z).applyMatrix4(ready[id].inv); v.set(WP.x, WP.y, WP.z, o.w); }); }
  for (const id in ready) if (id !== 'out') ready[id].cut.uMood.value = SHELL.uMood.value;
  if (S.room.id === 'out') for (const m of skins) m.envMapIntensity = S.room.meta.probe.range * (.35 + 1.75 * SKY.day);
}
const wait = ms => new Promise(r => setTimeout(r, ms));
let busy = false;
async function go(place, view, quiet) {
  const to = PLACES[place].views[view]?.to; if (to) return go(to, view, quiet); const P = PLACES[place], v = view && P.views[view] ? view : Object.keys(P.views)[0], same = S.room && S.place && ready[P.room] === S.room && (P.room !== 'out' || !S.over && place !== 'outside' && S.place !== 'outside');
  if (busy) return; if (S.place === place) { S.view = v; if (S.over) { stand(P.views[v].v); return mode('eyes'); } if (WAY && inHall()) { S.goal = place; S.goalView = v; onward(); } else walkTo(P.views[v].v[0], P.views[v].v[1], P.views[v].v); return; }
  busy = true; keys.clear(); S.back = null;
  try {
    if (S.arrange && P.room === 'out') arrange(false);
    if (!ready[P.room]) { $('#msg').textContent = place === 'outside' ? 'Walking up to the building' : 'Opening the ' + P.label; prog(0); $('#load').classList.remove('off'); } else if (S.place && !same) { $('#fade').classList.add('on'); await wait(360); }
    let R; try { R = await loadRoom(P.room); } catch (e) { console.error(e); cache[P.room] = null; $('#msg').textContent = 'The room did not load. Reload the page to try again.'; if (window.__ready) hud.toast(P.label + ' did not load. Try again.'); return; }
    if (R.src) plans.enter(R); if (S.room !== R) { shut(); settleIn(R); }
    if (same) glide(); S.place = place; S.level = P.level; S.nav = R.nav[P.level]; S.view = v; stand(P.views[v].v); SKY.snap = true; if (S.over && inHall()) mode('over'); else if (S.over && place === 'outside') bringRooms(); shellBar(); if (S.arrange) plans.open(); await hud.enter(); if (!quiet) hud.toast(P.name || P.label); renderer.compile(scene, cam); window.__ready = true; nextDoor();
  } finally { busy = false; $('#fade').classList.remove('on'); if (window.__ready) { $('#load').classList.add('off'); setTimeout(() => document.documentElement.classList.remove('still'), 700); } }
}
// ---------------------------------------------------------------- the whole building, opened up
// Loads the finished rooms, sets them in place inside the exterior, and lifts off the roof and the near walls.
let wipe = 0, wall = 0, low = 0;
// The building stays whole at any distance. The Dollhouse button takes off the roof and the walls facing the camera.
const off = (v, a, b) => Math.max(a - v, 0, v - b), gap = p => Math.hypot(off(p.x, -7.93, 7.93), off(p.y, 0, 13.8), off(p.z, -15.4, 15.4));       // metres from the building, 0 inside
function glide() { fly.p.copy(cam.position); fly.q.copy(cam.quaternion); fly.f = cam.fov; fly.t = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0; }
function comeClose(x, y, z, d) { glide(); O.t.set(x, z, -y); O.pol = Math.min(O.pol, .6); O.d = d; }
async function bringRooms() {            // also needed with the building whole, so flying in through a wall shows the finished rooms
  const need = Object.keys(SITE).filter(k => !ready[k]); if (need.length && S.doll) hud.toast('Bringing in the rooms');
  try { for (const k of Object.keys(SITE)) await loadRoom(k); } catch (e) { console.error(e); for (const k of need) if (!ready[k]) cache[k] = null; if (S.doll) hud.toast('The rooms did not load. Try again.'); S.doll = false; return shellBar(); }
  if (S.place !== 'outside' || !S.over) return; regroup();
}
function shut() { wipe = wall = SHELL.uOpen.value = SHELL.uWall.value = 0; }
function shellBar() {
  const on = S.over && S.doll; $('#shell').hidden = S.place !== 'outside'; $('#start').classList.toggle('up', S.place === 'outside'); $('#doll').setAttribute('aria-pressed', on); $('#floors').hidden = !on;
  for (const b of document.querySelectorAll('#floors button')) b.setAttribute('aria-pressed', +b.dataset.open === S.floor);
}
function setDoll(on) {
  take(); S.doll = on; if (!S.over) mode('over'); else if (on) bringRooms();
  if (on && (O.pol > 1.1 || gap(cam.position) === 0)) { if (fly.t >= 1) glide(); O.pol = Math.min(O.pol, .9); if (gap(cam.position) === 0) O.d = Math.max(O.d, 16); } shellBar();
}
function setFloor(n) { if (n === 2 && O.pol > .62) { glide(); O.pol = .62; } S.floor = n; shellBar(); }
const inPlace = () => S.place === 'outside' && Object.keys(SITE).every(k => ready[k]);
// ---------------------------------------------------------------- the guest
const guest = new THREE.Group(), steps = {}, MAN = { stride: [1.24, 2.3], eye: 1.635 }; guest.visible = false; scene.add(guest); const GUEST = { uL: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) }, uKz: { value: new THREE.Vector4(1, 1, 1, 1) }, uMix: { value: 0 } }; let skins = [], moves = null;
let guestReady = null; const callGuest = () => guestReady ??= gl.loadAsync(file('avatar.glb')).then(g => {
  g.scene.traverse(o => { if (o.userData.stride) { MAN.stride = o.userData.stride; MAN.eye = o.userData.eye; } if (o.isMesh) { o.frustumCulled = false; if (!skins.includes(o.material)) { skins.push(o.material); o.material.onBeforeCompile = sh => { Object.assign(sh.uniforms, GUEST); sh.fragmentShader = RELIGHT + sh.fragmentShader.replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', 'iblIrradiance += relight( getIBLIrradiance( geometryNormal ) );').replace('radiance += iblRadiance;', 'radiance += relight( iblRadiance );')); }; } } });
  moves = new THREE.AnimationMixer(g.scene); for (const c of g.animations) { const a = steps[c.name] = moves.clipAction(c); a.play().setEffectiveWeight(+(c.name === 'idle')); if (c.name !== 'idle') a.setEffectiveTimeScale(0); } guest.add(g.scene);
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.75)'); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(.95, .95), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; guest.add(sh); if (S.room) dress(S.room);
}).catch(e => console.warn('Guest model unavailable', e));
function dress(R) { for (const m of skins) { m.envMap = R.env; m.envMapIntensity = R.meta.probe.range * (R.meta.room === 'out' ? 2.1 : 7.5); m.needsUpdate = true; } }
// Standing, walking and hurrying are blended by speed. The step follows the distance walked, so a planted foot stays where it is.
function pose(dt) {
  guest.visible = S.follow || S.over; if (!guest.visible) return; const k = S.eye / MAN.eye, v = S.pace / k, ease = (a, b) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, go = ease(.05, .7), run = ease(2, 2.9);
  guest.position.set(S.x, S.nav.z + S.h, -S.y); guest.rotation.y = S.body; guest.scale.setScalar(k); if (!steps.walk) return;
  S.phase = (S.phase + v * dt / (MAN.stride[0] + (MAN.stride[1] - MAN.stride[0]) * run)) % 1; for (const n of ['walk', 'stride']) steps[n].time = S.phase * steps[n].getClip().duration;
  steps.idle.setEffectiveWeight(1 - go); steps.walk.setEffectiveWeight(go * (1 - run)); steps.stride.setEffectiveWeight(go * run); moves.update(dt);
}
// ---------------------------------------------------------------- input
const MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] }, ACT = { KeyC: 'camera', KeyO: 'over', KeyL: 'arrange', KeyT: 'tour', KeyN: 'snap', KeyP: 'people', KeyB: 'guide', KeyG: 'lights', KeyJ: 'music', KeyM: 'plan', KeyK: 'color', KeyH: 'fold', KeyI: 'tags' };
const modal = () => !!document.querySelector('dialog[open]'), take = () => { S.goal = S.goalView = null; endTour(); $('#start').hidden = true; };
function setEye(v) { S.eye = Math.max(1.067, Math.min(2.439, Math.round(v / .0254) * .0254)); $('#eye output').textContent = feet(S.eye); try { localStorage.setItem('velvet-lodge-eye', S.eye); } catch {} }
function mode(m) {                       // eyes, follow or over
  if (m === 'over' && inHall()) { S.back = { place: S.place, x: S.x, y: S.y, h: S.h, yaw: S.yaw, pitch: S.pitch, body: S.body }; S.doll = true; S.floor = S.place === 'upper' ? 3 : 2; become('outside'); O.t.set(S.x, S.h + .6, -S.y); O.az = .72; O.pol = .62; O.d = 24; }      // from a hallway: the whole building opened at this floor
  else if (m !== 'over' && S.back) { const b = S.back; S.back = null; become(b.place); Object.assign(S, b); delete S.back; S.back = null; }
  if (S.place) { fly.p.copy(cam.position); fly.q.copy(cam.quaternion); fly.f = cam.fov; fly.t = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0; }
  S.over = m === 'over'; S.follow = m === 'follow'; S.pull = 0; keys.clear(); if (S.over) S.path = S.aim = null; for (const k of ['eyes', 'follow', 'over']) hud.press(k, k === m); $('#eye').hidden = S.over; $('#lift').hidden = false; S.rise = 0; if (S.room) { regroup(); cam.near = S.room.id === 'out' && S.over ? .1 : .05; cam.updateProjectionMatrix(); } if (S.place === 'outside' && S.over) bringRooms(); shellBar();
}
function become(place) { S.path = S.aim = S.detour = null; S.place = place; S.level = PLACES[place].level; S.nav = S.room.nav[S.level]; S.view = Object.keys(PLACES[place].views)[0]; hud.enter(); }
function arrange(on = !S.arrange) { S.arrange = on; if (on) { take(); if (!S.over) mode('over'); plans.open(); } else plans.close(); document.body.classList.toggle('arranging', on); $('#arrange').hidden = !on; hud.press('arrange', on); offset(); }
// Keep the room centred in the space the panel leaves free
function offset() { const w = innerWidth, h = innerHeight; if (!S.arrange) cam.clearViewOffset(); else if (phone.matches) cam.setViewOffset(w, h, 0, h * .16, w, h); else cam.setViewOffset(w, h, -164, 0, w, h); }
S.spot = () => { const c = new THREE.Raycaster(); c.setFromCamera(new THREE.Vector2(0, 0), cam); const o = c.ray.origin, d = c.ray.direction, t = (S.nav.z - o.y) / d.y; return S.over && t > 0 ? { x: o.x + d.x * t, y: -(o.z + d.z * t) } : { x: S.x - Math.sin(S.yaw) * 1.6, y: S.y + Math.cos(S.yaw) * 1.6 }; };
addEventListener('keydown', e => {
  if (modal() || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (S.arrange && (e.metaKey || e.ctrlKey) && e.code === 'KeyZ') { e.preventDefault(); return plans.undo(); } if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (S.arrange) { if (e.code === 'Escape') return plans.deselect() || arrange(false); if (plans.selected) { if (e.code === 'KeyR') return plans.turn(e.shiftKey ? -15 : 15); if (/^(Delete|Backspace)$/.test(e.code)) { e.preventDefault(); return plans.remove(); }
    if (/^Arrow/.test(e.code)) { e.preventDefault(); const a = S.over ? O.az + Math.PI / 2 : S.yaw + Math.PI / 2, q = Math.round((a + { ArrowUp: 0, ArrowLeft: Math.PI / 2, ArrowDown: Math.PI, ArrowRight: -Math.PI / 2 }[e.code]) / (Math.PI / 2)) * Math.PI / 2; return plans.nudge(.05 * Math.round(Math.cos(q)), .05 * Math.round(Math.sin(q))); } } }
  if (ACT[e.code] && !e.repeat) { e.preventDefault(); return act(ACT[e.code]); } if (e.code === 'BracketLeft' || e.code === 'BracketRight') return setEye(S.eye + (e.code === 'BracketLeft' ? -.0508 : .0508));
  if (MOVE[e.code] || /^Arrow|^Key[QE]$/.test(e.code) || /^Page(Up|Down)$/.test(e.code)) { e.preventDefault(); keys.add(e.code); S.path = S.aim = null; take(); } else if (/^Shift/.test(e.code)) keys.add(e.code); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
let P0 = null; const fingers = new Map(); let pinch = null;
// Overview camera: O.t is the point it turns about. Slides keep the ground under the pointer; lifts move straight up and down.
const LIMIT = { out: [45, .2, 24, 45] }, hold = () => { const B = ROOMS[S.room.id], L = LIMIT[S.room.id], t = O.t; if (L) { t.x = Math.max(-L[0], Math.min(L[0], t.x)); t.y = Math.max(L[1], Math.min(L[2], t.y)); t.z = Math.max(-L[3], Math.min(L[3], t.z)); } else { t.x = Math.max(B.min[0] - 4, Math.min(B.max[0] + 4, t.x)); t.y = Math.max(0, Math.min(B.max[1] + 4, t.y)); t.z = Math.max(B.min[2] - 4, Math.min(B.max[2] + 4, t.z)); } };
const perPx = () => 2 * Math.max(O.d, 4) * Math.tan(cam.fov * Math.PI / 360) / innerHeight;
const pan = (dx, dy) => { const k = perPx(), s = Math.sin(O.az), c = Math.cos(O.az), f = 1 / Math.max(.35, Math.abs(Math.cos(O.pol))); O.t.x -= dx * k * c + dy * k * f * s; O.t.z -= -dx * k * s + dy * k * f * c; hold(); };
const raise = (dx, dy) => { const k = perPx(); O.t.x -= dx * k * Math.cos(O.az); O.t.z += dx * k * Math.sin(O.az); O.t.y += dy * k; hold(); };
const NEAREST = 2, RAY = new THREE.Raycaster(), W0 = new THREE.Vector3();
// Zoom toward the pointer. Once the turning point is near, zooming in carries it forward too, so the view goes on through walls.
const zoom = (f, x = innerWidth / 2, y = innerHeight / 2) => {
  RAY.setFromCamera(W0.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, 0), cam); const o = RAY.ray.origin, d = RAY.ray.direction, n = cam.getWorldDirection(W0), D = Math.min(S.place === 'outside' ? 90 : 60, O.d * f), along = O.t.clone().sub(o).dot(n) / Math.max(.2, d.dot(n));
  if (D >= NEAREST) { if (along > 0) O.t.lerp(o.clone().addScaledVector(d, along), 1 - D / O.d); O.d = D; } else { O.t.addScaledVector(d, Math.max(O.d, 4) * (1 - f)); O.d = NEAREST; } hold();
};
// Right-drag in the walking views is an ordinary pan: the scene stays under the pointer, about 4 m ahead.
function slide(dx, dy) { const k = 8 * Math.tan(cam.fov * Math.PI / 360) / innerHeight, d = -dx * k; S.path = S.aim = S.face = null; S.steer = false; rise(dy * k); if (d) move(Math.cos(S.yaw) * Math.sign(d), Math.sin(S.yaw) * Math.sign(d), Math.abs(d)); }
canvas.addEventListener('contextmenu', e => e.preventDefault()); canvas.addEventListener('mousedown', e => e.button === 1 && e.preventDefault()); canvas.addEventListener('auxclick', e => e.preventDefault());   // no browser autoscroll
canvas.addEventListener('pointerdown', e => { if (!S.nav) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch {} if (fingers.size === 2) { plans.up(); P0 = null; pinch = null; return; } if (fingers.size > 2) return;
  P0 = { x: e.clientX, y: e.clientY, id: e.pointerId, d: 0, b: e.ctrlKey ? 2 : e.button, ctrl: e.ctrlKey, pan: e.button === 1 || e.shiftKey, lift: e.button === 2 || e.ctrlKey || e.altKey, piece: S.arrange && e.button === 0 && !e.shiftKey && !e.altKey && !e.ctrlKey && plans.down(e) }; canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', e => {
  if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (fingers.size === 2) { const [a, b] = [...fingers.values()], n = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; if (pinch) { if (S.over) { zoom(pinch.d / n.d); pan(n.x - pinch.x, n.y - pinch.y); } else lens((pinch.d - n.d) * .1); } pinch = n; return; }
  if (!P0 || e.pointerId !== P0.id) return; const dx = e.clientX - P0.x, dy = e.clientY - P0.y, k = cam.fov * Math.PI / 180 / innerHeight; P0.d += Math.abs(dx) + Math.abs(dy); P0.x = e.clientX; P0.y = e.clientY; if (P0.d < 6) return; if (P0.piece) return plans.move(e); take();
  if (S.over) { if (P0.lift || e.buttons & 2) raise(dx, dy); else if (P0.pan) pan(dx, dy); else { O.az -= dx * .0055; O.pol = Math.max(.02, Math.min(2.3, O.pol - dy * .0045)); } return; }
  if (e.buttons & 2 || P0.ctrl) return slide(dx, dy);
  S.steer = false; S.aim = null; S.yaw += dx * k; S.pitch = Math.max(-1.35, Math.min(1.35, S.pitch + dy * k)); });
const up = e => { fingers.delete(e.pointerId); pinch = null; canvas.classList.remove('drag'); if (P0?.piece) plans.up(); else if (P0 && P0.b === 0 && P0.d < 6 && e.type === 'pointerup' && S.nav) { if (S.arrange && plans.deselect()) { P0 = null; return; } const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); const o = r.ray.origin, d = r.ray.direction, t = (S.nav.z + S.h - o.y) / d.y; if (!S.arrange && t > 0 && t < (S.over || S.place === 'outside' ? 90 : 18)) { take(); walkTo(o.x + d.x * t, -(o.z + d.z * t), null, false); } } P0 = null; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
const lens = v => { S.fov = Math.max(38, Math.min(80, (S.fov || 66) + v)); };
// Scrolling walks forward and back in the walking views; a pinch on a trackpad changes the lens. In Overview it zooms.
canvas.addEventListener('wheel', e => { e.preventDefault(); if (!S.nav) return; const v = e.deltaY * (e.deltaMode ? 16 : 1); if (S.over) return zoom(Math.exp(Math.max(-60, Math.min(60, v)) * .0022), e.clientX, e.clientY); if (e.ctrlKey) return lens(v * .2); if (Math.abs(v) < Math.abs(e.deltaX)) return; take(); S.path = S.aim = S.face = null; S.steer = false; S.roll = Math.max(-2.5, Math.min(2.5, (S.roll * v > 0 ? 0 : S.roll) - Math.max(-120, Math.min(120, v)) * .006)); }, { passive: false });
// Lift the camera off the floor while walking, up to just under the ceiling. Down to knee height; the eye height button puts you back.
function rise(d) { if (!d) return; S.rise = Math.max(.4 - S.eye, Math.min(inHall() ? 2.75 - S.eye : ROOMS[S.room.id].max[1] - .3 + (S.place === 'outside' ? 10 : 0) - eye(), S.rise + d)); }
// ---------------------------------------------------------------- frame
function step(dt) {
  let fx = 0, fy = 0, turn = 0; for (const k of keys) { if (MOVE[k]) { fx += MOVE[k][0]; fy += MOVE[k][1]; } if (k === 'ArrowLeft' || k === 'KeyQ') turn++; if (k === 'ArrowRight' || k === 'KeyE') turn--; }
  const overKeys = S.over && keys.size; if (!S.over) { const has = (...k) => k.some(c => keys.has(c)) ? 1 : 0; rise((has('PageUp', 'Up') - has('PageDown', 'Down')) * (S.place === 'outside' ? 5 : 1.6) * dt); } if (S.over) turn = 0; S.yaw += turn * 1.6 * dt; let vx = 0, vy = 0; const fast = keys.has('ShiftLeft') || keys.has('ShiftRight'), ox = S.x, oy = S.y; let lx = 0, ly = 0; turned = 0;
  if (overKeys) { const on = (...k) => k.some(c => keys.has(c)) ? 1 : 0; fx = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft'); const up = on('KeyE', 'PageUp', 'Up') - on('KeyQ', 'PageDown', 'Down'), v = Math.max(3, O.d * .4) * (fast ? 2.5 : 1) * dt, s = Math.sin(O.az), c = Math.cos(O.az);
    if (fx || fy || up) { O.t.x += (fx * c - fy * s) * v; O.t.z += (-fx * s - fy * c) * v; O.t.y += up * Math.max(2, Math.min(6, O.d * .12)) * (fast ? 2.5 : 1) * dt; hold(); } fx = fy = 0; }
  const under = S.over ? null : cell(S.x, S.y), climb = under?.free ? Math.max(.12, Math.min(1, .12 / Math.abs(under.h - S.h || .01))) : 1;      // steep stairs are taken slowly
  if (fx || fy) { const l = Math.hypot(fx, fy), s = Math.sin(S.yaw), c = Math.cos(S.yaw), sp = (fast ? 3 : 1.5) * (S.place === 'outside' ? 1.7 : 1); vx = (fx * c - fy * s) / l * sp; vy = (fx * s + fy * c) / l * sp;
    move(vx / sp, vy / sp, sp * dt * climb);
  } else if (S.path) { let go = (fast ? 3 : 1.7) * (S.place === 'outside' ? 2.4 : 1) * dt * climb; while (go > 0 && S.path.length) { const [tx, ty] = S.path[0], d = Math.hypot(tx - S.x, ty - S.y); if (d <= go) { S.x = tx; S.y = ty; go -= d; S.path.shift(); } else { S.x += (tx - S.x) / d * go; S.y += (ty - S.y) / d * go; go = 0; } }
    if (!S.path.length) { S.path = null; if (S.face) S.aim = aimAt(S.face); S.face = null; } }
  if (S.over || S.path) S.roll = 0; if (S.roll) { const g = Math.abs(S.roll) < .01 ? S.roll : S.roll * (1 - Math.exp(-dt * 8)), w = Math.sign(g); S.roll -= g; if (Math.abs(S.roll) < 1e-4) S.roll = 0; move(-Math.sin(S.yaw) * w, Math.cos(S.yaw) * w, Math.min(Math.abs(g) * (S.place === 'outside' ? 2 : 1), 7 * dt * climb)); }
  if (!fx && !fy && !P0 && !S.roll) S.detour = S.push = null; settle(dt); if (ox !== S.x || oy !== S.y) { lx = S.x - ox; ly = S.y - oy; const c = cell(S.x, S.y); if (c?.free) S.h += (c.h - S.h) * (1 - Math.exp(-dt * 10)); } threshold();
  const spun = lx || ly ? turned : 0, mx = lx * Math.cos(spun) - ly * Math.sin(spun), my = lx * Math.sin(spun) + ly * Math.cos(spun), m = Math.hypot(mx, my), ease = k => 1 - Math.exp(-dt * k); S.pace += (m / Math.max(dt, 1e-4) - S.pace) * ease(10);
  if (m > 1e-4) { const h = Math.atan2(-mx, my); S.body += wrap(h - S.body) * ease(9); if (S.path && S.steer) { S.yaw += wrap(h - S.yaw) * ease(2.6); S.pitch += (-.04 - S.pitch) * ease(1.6); } }
  else if (S.aim) { const a = wrap(S.aim.yaw - S.yaw), b = S.aim.pitch - S.pitch; S.yaw += a * ease(3); S.pitch += b * ease(3); S.body += wrap(S.aim.yaw - S.body) * ease(4); if (Math.abs(a) + Math.abs(b) < .004) S.aim = null; }
  if (!m) { const c = cell(S.x, S.y); if (c?.free) S.h += (c.h - S.h) * ease(10); }
  // Following: the camera stays at 5 ft, over the guest's shoulder, and closes in quickly where a wall is behind.
  let X = S.x, Y = S.y; if (S.follow) { const s = Math.sin(S.yaw), k = Math.cos(S.yaw), bx = s * 2.3 + k * .42, by = -k * 2.3 + s * .42; const f = room(); S.pull += (f - S.pull) * ease(f < S.pull ? 14 : 3); X += bx * S.pull; Y += by * S.pull; }
  cam.position.set(X, eye() + S.rise, -Y); cam.rotation.set(S.pitch, S.yaw, 0); let fov = S.fov || 66;
  if (S.over) { const s = Math.sin(O.pol); cam.position.set(O.t.x + O.d * s * Math.sin(O.az), Math.max(.12, O.t.y + O.d * Math.cos(O.pol)), O.t.z + O.d * s * Math.cos(O.az)); cam.lookAt(O.t); if (O.pol < .03) cam.rotation.z = 0; fov = 42; }
  if (fly.t < 1) { fly.t = Math.min(1, fly.t + dt / .9); const e = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p, cam.position, e); cam.quaternion.slerpQuaternions(fly.q, cam.quaternion, e); fov = fly.f + (fov - fly.f) * e; }
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.updateMatrixWorld(); near(); lift(dt); evening(dt); cutaway(); pose(dt); if (S.follow && S.pull < .5 || S.over && fly.t < .4) guest.visible = false;
}
function lift(dt) {
  const open = !!(S.over && S.doll && inPlace());
  const quick = matchMedia('(prefers-reduced-motion:reduce)').matches; wall = open ? Math.min(1, wall + dt / .9) : Math.max(0, wall - dt / .9); if (quick) wall = open ? 1 : 0; SHELL.uWall.value = wall * wall * (3 - 2 * wall);
  const to = open ? 1 : 0; wipe = to > wipe ? Math.min(1, wipe + dt / 1.5) : Math.max(0, wipe - dt / 1.1); if (quick) wipe = to; const e = wipe * wipe * (3 - 2 * wipe); SHELL.uOpen.value = e; const lt = S.floor === 2 ? 1 : 0; low = lt > low ? Math.min(1, low + dt / .8) : Math.max(0, low - dt / .8); SHELL.uLow.value = low;
  if (S.place !== 'outside' || !S.over) SHELL.uIn.value = 0; else { SHELL.uIn.value = S.over && gap(cam.position) === 0 ? 1 : 0; for (const k in SITE) if (ready[k]) ready[k].group.visible = (wall > 0 || S.over && gap(cam.position) < 3) && !((k === 'sky' || k === 'rebekah') && low > .3 && wipe > .3); const p = cam.position; SHELL.uSide.value.set(p.x > 7.6 ? 1 : 0, p.x < -7.6 ? 1 : 0, p.z > 15 ? 1 : 0, p.z < -15 ? 1 : 0); }
}
const LP = new THREE.Vector3();
function cutRoom(R, C, p, on) { const u = R.cut; u.uKeep.value = 0; u.uN.value = 0; u.uTop.value = 99; if (!on) return; if (p.y > C.top) u.uTop.value = C.top; for (const [a, b, d, h] of C.walls) if (p.x * a - p.z * b > d) u.uPl.value[u.uN.value++].set(a, -b, d, h); }
function cutaway() {
  const p = cam.position, far = S.over ? fly.t : 1 - fly.t, on = S.over || fly.t < 1, out = S.place === 'outside'; renderer.toneMappingExposure = 2 ** SKY.ev * (1 - .94 * Math.min(1, SKY.dip)) * (SKY.view === 'AgX' ? 1 : S.lit) * (1 + (out ? 0 : S.place === 'sky' ? .7 : .2) * (on ? far : 0)) * (FILM ? FILM[inHall() && SKY.view === 'Neutral' ? 'halls' : SKY.view] ?? 1 : 1);
  S.room.cut.uCam.value.copy(cam.matrixWorld); cutRoom(S.room, CUTS[S.place], p, on);
  for (const k in ready) if (ready[k] !== S.room) ready[k].cut.uCam.value.multiplyMatrices(ready[k].back, cam.matrixWorld); if (!S.over) { for (const k in ready) if (ready[k] !== S.room) { ready[k].cut.uN.value = 0; ready[k].cut.uTop.value = 99; ready[k].cut.uKeep.value = 0; } return; }
  if (out) for (const k in SITE) if (ready[k]) { cutRoom(ready[k], CUTS[SITE[k].cut], LP.copy(p).applyMatrix4(ready[k].inv), wall > 0); for (let i = 0; i < ready[k].cut.uN.value; i++) ready[k].cut.uPl.value[i].w = Math.min(ready[k].cut.uPl.value[i].w, .03); ready[k].cut.uKeep.value = k === 'hall' ? 1 : 0; const top = CUTS[SITE[k].cut].top; ready[k].cut.uTop.value = wipe === 0 ? 99 : low > 0 && k === 'hall' ? Math.min(top, 6.7 + (2.15 - 6.7) * low) : top; }
}
// Floor plan drawn from the live room, so moved furniture shows on the map: only this room, without the building around it or the light beams.
function shoot(place) {
  const M = MAPS[place], A = innerWidth / innerHeight, vh = Math.max(M.h, M.w / A), o = new THREE.OrthographicCamera(-vh * A / 2, vh * A / 2, vh / 2, -vh / 2, .01, 30), hall = PLACES[place].room === 'hall', CUT = S.room.cut, top = CUTS[place].plan, V3 = THREE.Vector3;
  o.matrixAutoUpdate = false; o.matrix.makeBasis(hall ? new V3(0, 0, -1) : new V3(1, 0, 0), hall ? new V3(-1, 0, 0) : new V3(0, 0, -1), new V3(0, 1, 0)).setPosition(M.c[0], top + 6, -M.c[1]); o.updateMatrixWorld(true);
  const pass = comp.passes[0], g = guest.visible, x = renderer.toneMappingExposure, hid = [...Object.values(ready).filter(R => R !== S.room).map(R => R.group), ...beams].filter(q => q.visible); for (const q of hid) q.visible = false; pass.camera = o; CUT.uCam.value.copy(o.matrixWorld); CUT.uN.value = 0; CUT.uTop.value = top; guest.visible = false; renderer.toneMappingExposure = x * 2; fx.pause(() => folk.without(() => comp.render()));
  const c = document.createElement('canvas'); c.height = Math.min(1200, canvas.height); c.width = Math.round(c.height * M.w / M.h); const w = canvas.width * M.w / (vh * A), h = canvas.height * M.h / vh; c.getContext('2d').drawImage(canvas, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h, 0, 0, c.width, c.height);
  pass.camera = cam; CUT.uCam.value.copy(cam.matrixWorld); guest.visible = g; for (const q of hid) q.visible = true; renderer.toneMappingExposure = x; return c;
}
function replan() { for (const k of [...S.dirty]) if (PLACES[k].room === S.room?.id) { S.dirty.delete(k); hud.setPlan(k, plans.pristine() && !light.custom(S.room.id) ? null : shoot(k)); } }
// ---------------------------------------------------------------- tour
const TOUR = [['outside', 'Pearl Street'], ['outside', 'Stained glass'], ['outside', 'Front door'], ['ballroom', 'Entrance'], ['ballroom', 'The Bar'], ['ballroom', 'Stained glass'], ['ballroom', 'Window lounge'], ['ballroom', 'Stage'], ['mezzanine', 'Balcony'], ['mezzanine', 'Card table'], ['mezzanine', 'View from the balcony'], ['sky', 'Entrance'], ['sky', 'Brass tables'], ['sky', 'Plant wall'], ['sky', 'City windows'], ['sky', 'Music corner'], ['rebekah', 'Entrance'], ['rebekah', 'Leather sofas'], ['rebekah', 'Wing chairs'], ['rebekah', 'Wine corner'], ['pool', 'Entrance'], ['pool', 'Velvet tables'], ['pool', 'Leather lounge'], ['closets', 'Entrance'], ['closets', 'Closets']];
function endTour() { if (!S.tour) return; S.tour = null; hud.press('tour', false); }
async function tour() {
  if (S.arrange) arrange(false); if (S.over) mode('follow'); const me = S.tour = {}; hud.press('tour', true); $('#start').hidden = true; const alive = () => S.tour === me;
  const at = Math.max(0, TOUR.findIndex(([p]) => p === S.place)); for (const [p, v] of [...TOUR.slice(at), ...TOUR.slice(0, at)]) {      // from where you are, all the way round
    if (!alive()) return; while (busy) await wait(100); const moved = p !== S.place; await go(p, v, true); if (!alive()) return; hud.toast(v === 'Entrance' || v === 'Pearl Street' ? PLACES[p].label : v); if (moved) await wait(600); while (alive() && (S.path || S.aim)) await wait(120); if (alive()) await wait(2600); }
  if (alive()) { endTour(); hud.toast('Look around as long as you like'); }
}
// Where the band plays, in each room's own metres. Elsewhere you hear the Ballroom through the walls.
const music = band(), STAGE = { hall: [-6.4, 0], sky: [4.7, -5] };
const light = lighting({ S, PLACES, music, toast: t => hud.toast(t), changed: ids => { clearTimeout(light.wait); light.wait = setTimeout(() => { for (const k in PLACES) if (ids.includes(PLACES[k].room) && !light.rooms[PLACES[k].room].prog) S.dirty.add(k); }, 900); } });
function listen() { if (!music.on) return; const s = STAGE[S.room.id], c = cam.position; if (!s) return music.hear(S.place === 'outside' ? 14 : inHall() ? Math.max(4, Math.min(14, Math.hypot(c.x - .9, c.y - 5, c.z + 7) * .8)) : 9, 0, true); const dx = s[0] - c.x, dy = s[1] + c.z, d = Math.hypot(dx, dy), e = cam.matrixWorld.elements; music.hear(d, (dx * e[0] - dy * e[2]) / (d + 1.5), false); }
// ---------------------------------------------------------------- events: furniture, guests, light and music that go together
const FEEL = { 'Cocktail party': ['Velvet', null], 'Dance party': ['Velvet', 'party'], 'Show night': ['Velvet', null], Dinner: ['Candlelit', null], Ceremony: ['Rose gold', null] }; let struck = false;
const playing = on => { if (music.on !== on) music.toggle(); $('#mood [data-act=music]').setAttribute('aria-pressed', music.on); };
function setMood(k, asked) {               // asked: somebody pressed a button, so light may change and music may start
  const E = FEEL[k], ball = k === 'Dance party'; music.style = ball ? 'dance' : 'lounge'; if (asked) { light.mood(...(E || [])); if (ball && !music.on) { playing(true); struck = true; } else if (!ball && struck) { playing(false); struck = false; } hud.toast(E ? k + (ball ? ': music on' : '') : k); } events();
}
const EVENTS = () => Object.entries(plans.events('hall')).filter(([, v]) => v.tag);
function events() { const cur = ready.hall ? S.room?.id === 'hall' ? plans.name.replace(' (edited)', '') : ready.hall.lname || 'As designed' : 'As designed'; $('#events').replaceChildren(...[['Everyday', { all: true }], ...EVENTS()].map(([k, v]) => { const b = document.createElement('button'), me = v.all ? !FEEL[cur] : cur === k; b.type = 'button'; b.textContent = v.all ? 'No event' : k; b.setAttribute('aria-pressed', me); b.onclick = () => { b.blur(); event(v.all ? 'As designed' : k); }; return b; })); $('#eventnote').textContent = plans.events('hall')[cur]?.note || 'Pick an event. The furniture, guests, lights and music change together.'; }
async function event(k) { if (S.room?.id !== 'hall') await go('ballroom', 'Entrance'); if (S.arrange) arrange(false); await plans.choose(k); events(); }
function act(a) {
  if (a === 'camera') mode(S.over ? 'eyes' : S.follow ? 'over' : 'follow'); if (a === 'eyes' || a === 'follow' || a === 'over') { if (a === 'over' && S.over) frameAll(); mode(a); } if (a === 'arrange') S.room.id === 'out' ? hud.toast('Go into a room to arrange furniture') : arrange();
  if (a === 'tour') S.tour ? (endTour(), S.path = null) : tour();
  if (a === 'people') folk.toggle().then(on => { hud.press('people', on); hud.toast(['ballroom', 'mezzanine', 'sky', 'outside'].includes(S.place) ? on ? 'People shown' : 'People hidden' : 'Guests are in the Ballroom and Sky Lounge: ' + (on ? 'shown' : 'hidden')); });
  if (a === 'guide') { keys.clear(); $('#guide').showModal(); } if (a === 'plan') { keys.clear(); hud.plan(); }
  if (a === 'color') { const c = $('#corner'), up = !c.classList.contains('tucked') && $('#t-color').getAttribute('aria-selected') === 'true'; tab(up ? 'plan' : 'color'); } if (a === 'fold') foldAll();
  if (a === 'tags') tags(document.body.classList.contains('notags'), true);
  if (a === 'music') { struck = false; const on = music.toggle(); $('#mood [data-act=music]').setAttribute('aria-pressed', on); hud.toast(on ? 'Music on' : 'Music off'); }
  if (a === 'lights') { S.lights = (S.lights + 1) % LEVELS.length; hud.toast(S.place === 'outside' ? LEVELS[S.lights][0] + ' inside' : LEVELS[S.lights][0]); $('#mood [data-act=lights]').dataset.level = S.lights; }
  if (a === 'snap') { comp.render(); canvas.toBlob(b => { if (!b) return hud.toast('The picture could not be saved'); const l = document.createElement('a'); l.href = URL.createObjectURL(b); l.download = `odd-fellows-${S.place}.png`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5e3); hud.toast('Picture saved'); }, 'image/png'); }
}
// ---------------------------------------------------------------- signs, compass, floor plan
// ---------------------------------------------------------------- folding panels, and the corner's three tabs
const FOLDS = ['rooms', 'mood', 'corner', 'dock', 'eye'], roomFold = document.createElement('button'); roomFold.className = 'tuck'; roomFold.dataset.tuck = 'rooms'; roomFold.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'; roomFold.setAttribute('aria-label', 'Collapse the room list'); roomFold.setAttribute('aria-expanded', 'true');
const keep = (k, v) => { try { localStorage.setItem('velvet-lodge-' + k, v); } catch {} }, kept = k => { try { return localStorage.getItem('velvet-lodge-' + k); } catch { return null; } };
const isTucked = k => $('#' + k).classList.contains('tucked');
function tuck(k, on) { const p = $('#' + k), b = k === 'rooms' ? roomFold : p.querySelector('.tuck'); p.classList.toggle('tucked', on); b.setAttribute('aria-expanded', !on); b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/^\w+/, on ? 'Open' : 'Collapse')); keep('folded', FOLDS.filter(isTucked).join()); }
function foldAll() { const on = FOLDS.some(k => !isTucked(k)); for (const k of FOLDS) tuck(k, on); hud.toast(on ? 'Controls folded. Press H to open them' : 'Controls open'); }
function tags(on, say) { document.body.classList.toggle('notags', !on); hud.press('tags', on); keep('tags', on ? 1 : 0); if (say) hud.toast(on ? 'Tags shown' : 'Tags hidden'); }
function tab(t) { for (const b of document.querySelectorAll('.tabs [data-tab]')) { const on = b.dataset.tab === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#p-' + b.dataset.tab).hidden = !on; } if (isTucked('corner')) tuck('corner', false); keep('tab', t); light.sync(); if (t === 'events') events(); }
document.addEventListener('click', e => { const b = e.target.closest('.tuck'); if (b) { tuck(b.dataset.tuck, !isTucked(b.dataset.tuck)); b.blur(); } });
$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) b.getAttribute('aria-selected') === 'true' && !isTucked('corner') ? tuck('corner', true) : tab(b.dataset.tab); });
$('.tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], L = ['plan', 'color', 'scenes', 'events'], i = L.indexOf(document.activeElement.dataset.tab); if (d && i >= 0) { e.preventDefault(); const t = L[(i + d + 4) % 4]; tab(t); $('#t-' + t).focus(); } });
const hud = (() => {
  const signs = $('#signs'), cp = $('#compass'), cx = cp.getContext('2d'), mc = $('#mini canvas'), mx = mc.getContext('2d'), pc = $('#plan canvas'), px = pc.getContext('2d'), imgs = {}; let list = [], tt, frame = 0;
  const img = k => imgs[k] ??= sure(() => new THREE.ImageLoader().loadAsync(file(MAPS[k].src + '.jpg'))).catch(() => null), pics = {}; const V = new THREE.Vector3();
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
    const M = MAPS[S.place], w = mc.width, s = w / (M.span || 7.5), [u, v] = M.to(S.x, S.y); mx.fillStyle = '#120506'; mx.fillRect(0, 0, w, w); const W = M.w * s, H = M.h * s, X = q => w / 2 + (q - u) * W, Y = q => w / 2 + (q - v) * H;
    if (pic()) mx.drawImage(pic(), X(0), Y(0), W, H); dots(mx, X, Y, 6);
    mx.save(); mx.translate(w / 2, w / 2); mx.rotate(S.over ? guestHeading() : heading()); const g = mx.createRadialGradient(0, 0, 0, 0, 0, w * .36); g.addColorStop(0, 'rgba(255,226,168,.55)'); g.addColorStop(1, 'rgba(255,226,168,0)'); mx.fillStyle = g; mx.beginPath(); mx.moveTo(0, 0); mx.arc(0, 0, w * .36, -Math.PI / 2 - .55, -Math.PI / 2 + .55); mx.fill(); mx.restore(); arrow(mx, w / 2, w / 2, 17, S.over ? guestHeading() : heading());
    mx.font = '30px "Iowan Old Style",Palatino,Georgia,serif'; mx.textAlign = 'center'; mx.lineWidth = 6; mx.strokeStyle = '#120506'; mx.strokeText('N', w / 2, 36); mx.fillStyle = '#ffd896'; mx.fillText('N', w / 2, 36);
  }
  function drawPlan() { const M = MAPS[S.place]; pc.height = 1200; pc.width = Math.round(1200 * M.w / M.h); if (pic()) px.drawImage(pic(), 0, 0, pc.width, pc.height); const X = q => q * pc.width, Y = q => q * pc.height;
    px.font = '34px "Iowan Old Style",Palatino,Georgia,serif'; px.textAlign = 'center'; for (const l of list) if (!l.door) { const [u, v] = M.to(l.p[0], l.p[1]), hw = px.measureText(l.t).width / 2 + 8, x = Math.max(hw, Math.min(pc.width - hw, X(u))), my = Y(M.to(S.x, S.y)[1]), mxx = X(M.to(S.x, S.y)[0]), near = Math.abs(mxx - x) < hw + 24 && Math.abs(my - Y(v)) < 56, y = Math.max(40, near ? my - 52 : Y(v)); px.lineWidth = 9; px.strokeStyle = 'rgba(18,5,6,.92)'; px.lineJoin = 'round'; px.strokeText(l.t, x, y); px.fillStyle = '#ffe2a8'; px.fillText(l.t, x, y); }
    const [u, v] = M.to(S.x, S.y); arrow(px, X(u), Y(v), 30, heading()); }
  function plan() { const P = PLACES[S.place], main = P.part || S.place; $('#plan h2').textContent = P.name || P.label; $('#places').replaceChildren(...Object.keys(PLACES[main].views).map(v => btn(v, () => { $('#plan').close(); take(); go(main, v); }))); $('#plan').showModal(); drawPlan(); }
  pc.addEventListener('click', e => { const r = pc.getBoundingClientRect(), [x, y] = MAPS[S.place].from((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); $('#plan').close(); take(); walkTo(x, y); });
  async function enter() {
    const P = PLACES[S.place]; pics[S.place] = await img(S.place);
    $('#rooms').replaceChildren(...Object.entries(PLACES).map(([k, p]) => { const b = btn(p.name || p.label, () => { if (k === S.place && !S.over && $('#rooms').classList.contains('tucked')) return tuck('rooms', false); take(); if (k !== S.place) go(k); }); b.setAttribute('aria-pressed', k === S.place); return b; }), roomFold); light.sync(); { const row = $('#rooms'), b = row.querySelector('[aria-pressed=true]'); if (b) row.scrollLeft = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2; }
    list = [...Object.entries(P.views).filter(([, o]) => o.sign).map(([t, o]) => ({ t, p: o.sign, f: () => go(S.place, t) })), ...DOORS[S.place].map(([k, p, t]) => ({ t: t || 'To the ' + PLACES[k].label, p, door: true, f: () => go(k) })), ...(S.place === 'outside' ? Object.entries(INSIDE).map(([k, p]) => ({ t: PLACES[k].label, p, door: true, open: true, fl: ({ ballroom: 0, pool: 2, closets: 2 })[k] ?? 3, f: () => { mode('follow'); go(k); } })) : []), ...(S.place === 'outside' ? Object.entries(SPOTS).flatMap(([fl, o]) => Object.entries(o).map(([t, p]) => ({ t: t.trim(), p, door: true, open: true, spot: true, fl: +fl, f: () => comeClose(p[0], p[1], p[2] - .8, 9) }))) : [])];
    for (const l of list) { l.b = btn(l.t, () => { take(); l.f(); }, l.door ? 'room off' : 'off'); } signs.replaceChildren(...list.map(l => l.b)); for (const l of list) { l.w = l.b.offsetWidth; l.hh = l.b.offsetHeight; }
  }
  function draw() {
    if (!S.place || !list.length) return; const W = innerWidth, H = innerHeight, sm = phone.matches, taken = solid(); if (S.arrange) { for (const l of list) l.b.classList.add('off'); plans.draw(); if (++frame % 2) { if (!sm) compass(); if (mc.offsetParent) mini(); } return; }
    for (const l of list) { V.set(l.p[0], l.p[2], -l.p[1]); l.d = V.distanceTo(cam.position); V.project(cam); l.x = (V.x + 1) / 2 * W; l.y = (1 - V.y) / 2 * H; l.on = V.z < 1 && l.d > 1.9 && !(l.d > (S.over ? 110 : S.place === 'outside' ? 34 : sm ? 9 : 15)) && (l.open ? S.over && Math.max(wipe, wall) > .8 && (!l.fl || l.fl === S.floor) : !(S.over && l.door) && !(S.place === 'outside' && wall > 0)); }
    for (const l of [...list].sort((a, b) => a.d - b.d)) { const k = l.open ? 1 : Math.max(.78, Math.min(1.06, 6 / l.d)), w = l.w * k / 2, t = l.y - l.hh * k - 14, box = [l.x - w, t, l.x + w, l.y]; if (l.on && (box[0] < 4 || box[2] > W - 4 || t < 4 || l.y > H - 4 || taken.some(q => box[0] < q[2] + 6 && box[2] > q[0] - 6 && box[1] < q[3] + 6 && box[3] > q[1] - 6))) l.on = false; if (l.on) taken.push(box);
      l.b.classList.toggle('off', !l.on); if (l.on) l.b.style.transform = `translate(${(l.x - l.w / 2).toFixed(1)}px,${(l.y - l.hh - 14).toFixed(1)}px) scale(${k.toFixed(3)})`; }
    plans.draw(); if (++frame % 2) { if (!sm) compass(); if (mc.offsetParent) mini(); }
  }
  let rects = [], tick = 0; function solid() { if (tick++ % 20 === 0) rects = [$('#toast').classList.contains('on') ? '#toast' : '#rooms', '#rooms', '#dock', '#mood', '#corner', '#eye', '#lift', '#start', '#shell', ...(phone.matches ? [] : ['#compass'])].map($).filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); return [...rects]; }
  return { enter, draw, plan, setPlan: (k, c) => { live[k] = c; }, press: (a, on) => $(`[data-act=${a}]`).setAttribute('aria-pressed', on), toast: t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }, list: () => list };
})();
for (const bar of ['#dock', '#mood']) $(bar).addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.act) { if (b.dataset.act !== 'tour') $('#start').hidden = true; act(b.dataset.act); b.blur(); } });
$('#eye').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.dataset.tuck) { if (!b.dataset.d) S.rise = 0; setEye(b.dataset.d ? S.eye + +b.dataset.d : EYE); b.blur(); } }); $('#arrange [data-done]').onclick = () => arrange(false);
$('#mini').onclick = () => act('plan'); $('#walkin').onclick = () => { take(); canvas.focus(); if (S.place !== 'outside') return; if (!WAY || S.over) return go('halls'); S.goal = 'ballroom'; onward(); }; $('#doll').onclick = e => { setDoll(!(S.over && S.doll)); e.currentTarget.blur(); }; $('#floors').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.blur(); setFloor(+b.dataset.open); } });
for (const b of document.querySelectorAll('#lift button')) { const k = b.dataset.lift, end = () => keys.delete(k); b.addEventListener('pointerdown', e => { take(); keys.add(k); try { b.setPointerCapture(e.pointerId); } catch {} }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, end); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('click', e => { if (!e.detail) { const d = k === 'Up' ? .5 : -.5; if (S.over) { O.t.y += d; hold(); } else rise(d); } else b.blur(); }); }
$('#tourin').onclick = () => tour();
for (const d of document.querySelectorAll('dialog')) { d.querySelector('[data-close]').onclick = () => d.close(); d.addEventListener('click', e => e.target === d && d.close()); }
function size() { const w = innerWidth, h = innerHeight; if (!w || !h) return; cam.aspect = w / h; offset(); cam.updateProjectionMatrix(); renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); comp.setPixelRatio(ratio); comp.setSize(w, h); }
hud.press('people', folk.on); tags(kept('tags') !== '0'); { const t = kept('tab'), f = (kept('folded') || '').split(','); if (t === 'color' || t === 'scenes' || t === 'events') tab(t); for (const k of FOLDS) if (f.includes(k)) tuck(k, true); } addEventListener('resize', size); size();
// What the extra passes need to know about this moment
const tint = [0, 0, 0], movers = []; let slowly = 0;
function film(dt) {
  if (!FULL) return; const id = S.room.id, u = light.u(id), z = u?.uL.value, h = ready.hall, dim = S.lit; for (let i = 0; i < 3; i++) tint[i] = (z ? z[0].getComponent(i) * .55 + z[1].getComponent(i) * .25 + z[2].getComponent(i) * .5 : [.9, .4, .18][i]) * dim;
  movers.length = 0; if (id === 'hall') { if (folk.on) for (const p of folk.stage.all) for (const m of p.body.children) if (m.isMesh) movers.push(m); if (folk.fest.on) for (const m of folk.fest.bodies()) movers.push(m); if (guest.visible) guest.traverse(o => o.isSkinnedMesh && movers.push(o)); }
  fx.before({ dt, indoors: S.place !== 'outside', over: S.over || fly.t < 1, colors: tint, beams, casters: movers, top: 9, id, cuts: c => { const hid = []; for (const k in ready) if (ready[k] !== S.room && ready[k].group.visible) { ready[k].group.visible = false; hid.push(ready[k].group); } for (const k in ready) { const R = ready[k]; R === S.room ? R.cut.uCam.value.copy(c.matrixWorld) : R.cut.uCam.value.multiplyMatrices(R.back, c.matrixWorld); } return () => { for (const g of hid) g.visible = true; for (const k in ready) { const R = ready[k]; R === S.room ? R.cut.uCam.value.copy(cam.matrixWorld) : R.cut.uCam.value.multiplyMatrices(R.back, cam.matrixWorld); } }; } });
}
let last = 0, acc = 0, n = 0; window.__lodge = { fx, DIAL, FILM, bloom, S, O, SKY, keys, plans, mode, pass, loadRoom, walkThere: p => { S.goal = p; onward(); }, near, regroup, WAY: () => WAY, arrange, setEye, cam, go, act, walkTo, route, renderer, step, hud, PLACES, ready, light, tab, setDoll, setFloor, SHELL, folk, fps: 0 };
renderer.setAnimationLoop(t => { if (document.hidden) { last = t; return; } const dt = Math.min(.05, (t - last) / 1000 || 0); acc += t - last; last = t; light.tick(dt); sweep(dt); if (ready.hall && folk.on && ready.hall.group.visible) folk.stage.tick(dt); if (ready.hall && folk.fest.on && ready.hall.group.visible) folk.fest.tick(dt, S.place === 'ballroom' && !S.over ? [S.x, S.y] : null); if (S.room) { const u = light.u(S.room.id); if (u) { for (let i = 0; i < 4; i++) GUEST.uL.value[i].copy(u.uL.value[i]); GUEST.uKz.value.copy(u.uKz.value); GUEST.uMix.value = u.uMix.value; } else GUEST.uMix.value = 0; } S.lit += (LEVELS[S.lights][1] - S.lit) * (1 - Math.exp(-dt * 3.2)); if (!S.nav || busy && !window.__ready) return; step(dt); if (S.dirty.size && !plans.dragging) { cam.updateMatrixWorld(); replan(); cutaway(); } film(dt); comp.render(); hud.draw(); listen();
  if (++n === 60) { const ms = acc / 60; window.__lodge.fps = 1000 / ms; n = 0; acc = 0; slowly = ms > 22 && !document.hidden && !fetching && !busy && !FIRST && !S.over ? slowly + 1 : 0; if (slowly > 2 && fx.ease()) { slowly = 0; return; } if (ms > 30 && ratio > 1 && !document.hidden) { ratio = Math.max(1, ratio * .8); size(); } } });
const seen = (() => { try { return +localStorage.getItem('velvet-lodge-eye'); } catch { return 0; } })(); setEye(seen > 1 ? seen : EYE); mode({ eyes: 'eyes', overview: 'over' }[q.get('camera')] || (q.get('view') === 'overview' ? 'over' : 'follow'));
const shared = (() => { try { return { hall: 'ballroom', sky: 'sky', rebekah: 'rebekah', pool: 'pool', closets: 'closets' }[JSON.parse(atob(location.hash.match(/layout=([\w-]+)/)[1].replace(/-/g, '+').replace(/_/g, '/')))[0]]; } catch { return null; } })();   // a layout link opens its own room
await go(PLACES[q.get('room')] ? q.get('room') : shared || Object.keys(PLACES).find(k => PLACES[k].views[q.get('view')]) || 'ballroom', q.get('view')); $('#start').hidden = q.has('view') || S.over; if (S.place !== 'outside') $('#walkin').textContent = 'Look around';
{ const k = plans.name.replace(' (edited)', ''), want = EVENTS().find(([, v]) => v.tag === q.get('event')); if (want) { await event(want[0]); if (struck) { playing(false); struck = false; } } else if (S.room?.id === 'hall') setMood(k); events(); }
callGuest(); Promise.allSettled([...FIRST, guestReady]).then(() => { FIRST = null; });
// Fetch the ballroom quietly so going inside is quick
if (S.place === 'outside' && !navigator.connection?.saveData) setTimeout(() => loadRoom('hall').catch(() => { cache.hall = null; }), 1500);
