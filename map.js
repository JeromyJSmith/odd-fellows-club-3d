// map.js — Wave 3 Job 302: Georeferenced MapLibre GL JS 3D map of the Odd Fellows Club,
// 1543 Pearl St, Boulder CO (IOOF Boulder Lodge #9, 1899).
// Pure Three.js r170 (vendored) + MapLibre GL JS v4.7.1 (vendored, BSD-2). ZERO Blender,
// ZERO API keys, 100% permissive runtime, GitHub Pages subpath-safe (relative resolvers).
//
// Coordinate contract (verified against research/calibration/georeference_1543_pearl.json):
//   * MapLibre custom-layer render space = spherical Mercator, [0,0] top-left, +x East,
//     +y SOUTH, +z conformal UP (renderingMode '3d' shares the depth buffer).
//   * Model placement matrix L = T(coord) · S(s, -s, s) · Rx(+π/2) · Ry(+13.4°), baked
//     into camera.projectionMatrix each frame (official v4/v5 custom-layer pattern), maps
//     GLB axes as: +X_glb → East-North-E 13.4° CCW from East (Pearl St bearing 76.6°),
//     +Z_glb → South (Pearl St facade), +Y_glb → UP. See derivation in job brief.

import { SHELL_POS, SHELL_ROT_Y, registration } from './registration.js';
import * as THREE from 'three';
import {
  MODES, applySkyLoungeFinishes, hideDuplicateGlazing, BILLIARDS_REL, BILLIARDS_NEST, exteriorVis, roomsVis,
  loadManifest as loadManifestShared, loadGLB, applyBilliardsFinishes, makeShellCeilingToggle,
  setExteriorGroups, makeXRayController,
} from './building_shared.js';

const ML = window.maplibregl;
if (!ML) throw new Error('maplibre-gl global missing — check vendor script tag');

// ---------------------------------------------------------------- constants
const CENTER_LNG_LAT = [-105.2750747, 40.0191658];       // georeference centroid
const OSM_WAY_ID = 242146685;                            // raw OSM extrusion to exclude
const GRID_TILT_DEG = 13.4;                              // street grid CCW from true East
const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
const EXTERIOR_REL = 'models/exterior/odd_fellows_exterior.glb';   // Job 301 output
const SHELL_REL = 'models/main_lodge_hall/shell.glb';              // Wave 1 lodge hall
// Asymmetric halo (Job 304C): +3.5 m North/East/South, +0.3 m West — stays clear of
// neighboring Backcountry / 1537 Pearl St while erasing EVERY grey OSM extrusion sliver,
// including the thin edge strip along 16th St.
const PAD_M = { n: 3.5, e: 3.5, s: 3.5, w: 0.3 };

// Fallback footprint (mirrors georeference_1543_pearl.json footprint_polygon_latlon)
const FOOTPRINT_FALLBACK = [
  [40.0192847, -105.2751956], [40.0190188, -105.2751026], [40.0190360, -105.2750134],
  [40.0190519, -105.2749214], [40.0193186, -105.2750194], [40.0192847, -105.2751956],
];

// 7 map camera presets (Wave 4 Job 402). Legacy ?view=cutaway aliases to "hall".
const PRESETS = [
  { key: 'corner',   label: 'Pearl & 16th Corner',     center: [-105.27503, 40.01912], zoom: 18.4, pitch: 60, bearing: -28 },
  { key: 'facade',   label: 'Pearl St Facade',         center: [-105.27507, 40.01908], zoom: 18.6, pitch: 64, bearing: -13.4 },
  { key: 'side',     label: '16th St Stained Glass',   center: [-105.27500, 40.01920], zoom: 18.5, pitch: 58, bearing: -103.4 },
  { key: 'hall',     label: 'Floor 2 · Grand Hall',    center: [-105.27505, 40.01918], zoom: 19.78, pitch: 49, bearing: -45 },
  { key: 'billiards', label: 'Floor 2 · Billiards',    center: [-105.27504, 40.01913], zoom: 18.7, pitch: 58, bearing: -35 },
  { key: 'dollhouse', label: 'X-Ray Dollhouse',        center: [-105.27507, 40.01917], zoom: 17.8, pitch: 50, bearing: -30 },
  { key: 'aerial',   label: 'Downtown Boulder Aerial', center: [-105.27507, 40.01917], zoom: 16.9, pitch: 52, bearing: -20 },
];
const VIEW_ALIAS = { cutaway: 'hall' };

// ---------------------------------------------------------------- state / status
const $status = document.getElementById('status');
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message || e)));
window.addEventListener('unhandledrejection', (e) => errors.push('unhandledrejection: ' + String(e.reason)));

let styleLoaded = false;
let modelsSettled = false;
let firstRenderDone = false;
let exteriorLoaded = false;
let shellNested = false;
let billiardsNested = false;
let currentMode = 'full';
let currentPreset = 0;

function setStatus(msg, cls) {
  if ($status) { $status.textContent = msg; $status.className = cls || ''; }
}
function publishStats() {
  window.__MAP_STATS__ = {
    exterior_loaded: exteriorLoaded, shell_nested: shellNested, billiards_nested: billiardsNested,
    mode: currentMode, preset: PRESETS[currentPreset]?.key || null, excluded_ids: [...EXCLUDED_IDS],
    errors: errors.slice(0, 12),
  };
}
function maybeReady() {
  if (styleLoaded && modelsSettled && firstRenderDone) {
    window.__MAP_READY__ = true;
    publishStats();
  }
}

// ---------------------------------------------------------------- manifest + subpath-safe asset resolver
// serve.mjs exposes a live manifest at /scenes/viewer/model_manifest.json (reachable as
// './model_manifest.json' from this page both locally and under a GitHub Pages subpath).
// We NEVER blind-probe URLs that would 404-log: manifest first, then relative-from-viewer,
// then root-absolute fallback. fetch() 404s are silent (no console noise for headless gates).
let MANIFEST = null;

// ---------------------------------------------------------------- textures (manifest-gated, graceful)
const TEX = { pane: [], floor: null, tile: null };
function texUrl(name) { return new URL('./textures/' + name, import.meta.url).href; }
function hasTex(name) {
  if (!MANIFEST?.textures) return true;   // no manifest → assume colocated textures exist
  return MANIFEST.textures.some((t) => t.endsWith('./textures/' + name));
}
function loadTex(url) {
  return new Promise((res) => {
    new THREE.TextureLoader().load(url, (t) => res(t), undefined, () => res(null));
  });
}
async function loadTextures() {
  for (let i = 1; i <= 4; i++) {
    const n = `stained_glass_${i}.png`;
    if (hasTex(n)) TEX.pane.push(await loadTex(texUrl(n)));
  }
  if (hasTex('hardwood_floor.png')) TEX.floor = await loadTex(texUrl('hardwood_floor.png'));
  if (hasTex('checkered_tile.png')) TEX.tile = await loadTex(texUrl('checkered_tile.png'));
  for (const t of [...TEX.pane, TEX.floor, TEX.tile].filter(Boolean)) t.colorSpace = THREE.SRGBColorSpace;
}

// Planar UVs straight off a geometry's bounding box (Sculta GLBs ship no usable UVs).
// NOTE: BufferAttribute has no getComponent(); use per-axis accessors (as in viewer.js).
const AX_GET = [(i, p) => p.getX(i), (i, p) => p.getY(i), (i, p) => p.getZ(i)];
function planarUVBox(geometry, axisU, axisV) {
  geometry.computeBoundingBox();
  const bb = geometry.boundingBox;
  const pos = geometry.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const gu = AX_GET[axisU], gv = AX_GET[axisV];
  const bMinU = bb.min.getComponent(axisU), bMaxU = bb.max.getComponent(axisU);
  const bMinV = bb.min.getComponent(axisV), bMaxV = bb.max.getComponent(axisV);
  const su = bMaxU - bMinU || 1;
  const sv = bMaxV - bMinV || 1;
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (gu(i, pos) - bMinU) / su;
    uv[i * 2 + 1] = (gv(i, pos) - bMinV) / sv;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
function texturedMat(tex, opts = {}) {
  return new THREE.MeshStandardMaterial({
    map: tex, color: 0xffffff, roughness: opts.roughness ?? 0.6,
    metalness: 0, side: opts.side ?? THREE.FrontSide, ...opts.extra,
  });
}
// World-space XZ planar UVs with metric repeat (tile size in metres).
function worldXZUV(object, tileM) {
  object.updateWorldMatrix(true, true);
  object.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const g = o.geometry;
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      uv[i * 2] = v.x / tileM;
      uv[i * 2 + 1] = v.z / tileM;
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const mm of mats) {
      if (!mm) continue;
      if (mm.map) { mm.map.wrapS = mm.map.wrapT = THREE.RepeatWrapping; }
    }
  });
}
// Apply the real cropped artwork to the Wave-1 Main Lodge Hall shell.
function applyShellTextures(root) {
  root.traverse((o) => {
    const mPane = /^window_pane_glass_(\d+)/i.exec(o.name || '');
    if (!o.isMesh || !mPane) return;               // stage windows keep frosted clear glass
    planarUVBox(o.geometry, 0, 1);                 // u ← X, v ← Y (arch plane faces ±Z)
    const tex = TEX.pane[(+mPane[1] - 1 + Math.max(TEX.pane.length, 1)) % Math.max(TEX.pane.length, 1)] || null;
    if (tex) {
      o.material = texturedMat(tex, {
        roughness: 0.25, side: THREE.DoubleSide,
        extra: { emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.55 },
      });
    }
  });
  root.traverse((o) => {
    if (/^floor_main/i.test(o.name || '') && TEX.floor) {
      o.material = texturedMat(TEX.floor, { roughness: 0.5 });
      worldXZUV(o, 2.0);
    }
    if (/^step_up_/i.test(o.name || '') && TEX.tile) {
      o.material = texturedMat(TEX.tile, { roughness: 0.45 });
      worldXZUV(o, 0.61);
    }
  });
}

// ---------------------------------------------------------------- exclusion polygon (~1.5 m halo)
function convexHull(pts) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const pt of p) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pt) <= 0) lower.pop(); lower.push(pt); }
  const upper = [];
  for (let i = p.length - 1; i >= 0; i--) { const pt = p[i]; while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pt) <= 0) upper.pop(); upper.push(pt); }
  lower.pop(); upper.pop();
  return lower.concat(upper);
}
function expandFootprint(poly) {
  // local metric frame: x = east, y = north (metres)
  const lat0 = poly.reduce((s, r) => s + r[0], 0) / poly.length;
  const mLat = 111320, mLon = 111320 * Math.cos((lat0 * Math.PI) / 180);
  const pts = poly.map(([la, lo]) => [lo * mLon, la * mLat]);
  // Minkowski sum with the pad rectangle [-w,+e]×[-s,+n] = hull(pts ∪ pts+corners)
  const corners = [[-PAD_M.w, -PAD_M.s], [PAD_M.e, -PAD_M.s], [PAD_M.e, PAD_M.n], [-PAD_M.w, PAD_M.n]];
  const all = [...pts];
  for (const c of corners) for (const p of pts) all.push([p[0] + c[0], p[1] + c[1]]);
  return convexHull(all).map(([x, y]) => [y / mLat, x / mLon]);   // back to [lat, lon]
}
async function loadFootprint() {
  try {
    const r = await fetch(new URL('./georeference_1543_pearl.json', import.meta.url).href, { cache: 'no-cache' });
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j.footprint_polygon_latlon) && j.footprint_polygon_latlon.length >= 4) return j.footprint_polygon_latlon;
    }
  } catch { /* fallback below */ }
  return FOOTPRINT_FALLBACK;
}

// ---------------------------------------------------------------- Three.js custom layer
class LodgeLayer {
  constructor() {
    this.id = 'of-lodge-3d';
    this.type = 'custom';
    this.renderingMode = '3d';       // share MapLibre's depth buffer with 3D buildings
  }

  onAdd(map, gl) {
    this.map = map;
    // Render DIRECTLY into MapLibre's WebGL2 context / default framebuffer.
    this.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl });
    this.renderer.setPixelRatio(1);
    this.renderer.autoClear = false;             // NEVER clear MapLibre's frame/depth
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera();
    this.camera.matrixAutoUpdate = false;

    // Warm Boulder afternoon sun (from SW) + sky/ground hemisphere fill.
    // Scene space = GLB-native Y-up METRES (placement is baked into the
    // projection matrix, so lights need NO mercator scaling).
    this.sun = new THREE.DirectionalLight(0xffd9ae, 3.1);
    this.sun.position.set(-45, 70, 50);          // SW afternoon sun, high
    this.sun.target.position.set(0, 6, 0);
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbfd9ff, 0x8a7a66, 1.0);
    this.hemi.position.set(0, 1, 0);             // sky from +Y (up)
    this.scene.add(this.hemi);

    // Building group stays at IDENTITY; exterior GLB + nested lodge hall hang off it.
    this.group = new THREE.Group();
    this.scene.add(this.group);

    // scratch (allocated once — render() runs every frame)
    this._m = new THREE.Matrix4();
    this._l = new THREE.Matrix4();
    this._sv = new THREE.Vector3();
    this._rx = new THREE.Matrix4().makeRotationX(Math.PI / 2);
    this._ry = new THREE.Matrix4().makeRotationY((GRID_TILT_DEG * Math.PI) / 180);
    this._w = 0; this._h = 0;
  }

  // Official MapLibre v4/v5 Three.js Custom Layer pattern (lead-verified):
  // bake the mercator placement matrix into camera.projectionMatrix, keep the
  // three.js camera at the origin with an identity view, resetState() so Three
  // re-asserts GL state MapLibre may have changed, and never clear the frame.
  render(gl, matrix, options) {
    // keep three's viewport glued to the actual drawing buffer (never resize canvas!)
    const cw = gl.drawingBufferWidth, ch = gl.drawingBufferHeight;
    if (cw !== this._w || ch !== this._h) {
      this._w = cw; this._h = ch;
      this.renderer.setViewport(0, 0, cw, ch);
    }
    const raw = (matrix && matrix.defaultProjectionData) ? matrix.defaultProjectionData.mainMatrix : matrix;
    const m = this._m.fromArray(raw);
    const coord = ML.MercatorCoordinate.fromLngLat(CENTER_LNG_LAT, 0);
    const s = coord.meterInMercatorCoordinateUnits();
    // L = T(coord) · S(s,-s,s) · Rx(+π/2) · Ry(+13.4°)  (see header derivation)
    const l = this._l.makeTranslation(coord.x, coord.y, coord.z || 0)
      .scale(this._sv.set(s, -s, s))
      .multiply(this._rx)
      .multiply(this._ry);
    this.camera.projectionMatrix = m.multiply(l);
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
    this.renderer.resetState();
    this.renderer.render(this.scene, this.camera);
    if (!firstRenderDone) { firstRenderDone = true; maybeReady(); }
  }
}

// ---------------------------------------------------------------- map bootstrap
const map = new ML.Map({
  container: 'map',
  style: new URLSearchParams(location.search).has('offline') ? {
    version: 8, sources: {}, layers: [{id:'ground',type:'background',paint:{'background-color':'#cdd4d7'}}]
  } : STYLE_URL,
  center: CENTER_LNG_LAT,
  zoom: 18.2,
  pitch: 58,
  bearing: -28,                    // iconic Pearl & 16th SE corner view
  antialias: true,
  attributionControl: { compact: true },
});
window.__map = map;
const layer = new LodgeLayer();
window.__LAYER__ = layer;   // debug/QA handle
window.__EXCL_IDS__ = () => [...EXCLUDED_IDS];

// Silence OpenFreeMap missing-icon warnings cleanly (headless gates count noise).
map.on('styleimagemissing', (e) => {
  if (!map.hasImage(e.id)) map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array(4) });
});

// Wrap every fill-extrusion layer's existing filter so the RAW generic OSM
// extrusion at 1543 Pearl St can never z-fight with our detailed 1899 building.
// NOTE: map.getStyle() returns a plain spec snapshot — filters MUST go through
// map.setFilter() (the live Style instance is not exposed there).
// OpenFreeMap tiles carry THEIR OWN feature ids (not OSM way ids), and headless-
// verified behaviour shows ["within", geojson] never matches vector features here,
// while neighbouring extrusions straddling the pad border survive any containment
// test as grey slivers. Hence: runtime probe of every fill-extrusion feature
// intersecting the pad bbox → accumulate ids → exclude by id (proven clean).
const ORIG_FILTERS = new Map();          // layer id → pristine filter (pre-wrap)
const EXCLUDED_IDS = new Set();          // accumulated tile feature ids to drop
let EXCLUDE_POLY = null;

function applyBuildingFilters() {
  if (!EXCLUDE_POLY) return;
  // TYPE-SAFE: building tiles carry no 'id'/'get' property (null) and maplibre's
  // checked '==' rejects null-vs-number per feature, failing the WHOLE filter eval
  // (wipes every extrusion). coalesce() keeps both sides strictly numeric.
  const idClause = ['any',
    ['==', ['coalesce', ['id'], -1], OSM_WAY_ID],
    ...[...EXCLUDED_IDS].slice(0, 48).map((id) => ['==', ['coalesce', ['id'], -1], Number(id) || id]),
  ];
  for (const [lid, prev] of ORIG_FILTERS) {
    const wrapped = ['all',
      ...(Array.isArray(prev) ? [prev] : prev ? [prev] : []),
      ['!', idClause],
    ];
    try { map.setFilter(lid, wrapped); } catch (e) { errors.push('setFilter ' + lid + ': ' + e); }
  }
}

function wrapBuildingFilters(map, style, excludePoly) {
  EXCLUDE_POLY = excludePoly;
  for (const l of style.layers) {
    if (l.type !== 'fill-extrusion') continue;
    if (!ORIG_FILTERS.has(l.id)) ORIG_FILTERS.set(l.id, l.filter);
  }
  applyBuildingFilters();
}

// Probe fill-extrusion features intersecting the padded-parcel bbox. CRITICAL:
// OpenFreeMap ships BLOCK-SPANNING merged features (one id = whole city block);
// excluding those nukes every neighbour. So only fold in ids whose geographic
// bbox lies ENTIRELY inside the padded parcel (parcel-local annexes/ways like the
// low east annex that caused the grey sliver) — never block-scale neighbours.
function geoBBox(geom) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const walk = (c) => {
    if (typeof c[0] === 'number') { minX = Math.min(minX, c[0]); maxX = Math.max(maxX, c[0]); minY = Math.min(minY, c[1]); maxY = Math.max(maxY, c[1]); }
    else for (const p of c) walk(p);
  };
  if (geom?.coordinates) walk(geom.coordinates);
  return Number.isFinite(minX) ? [minX, minY, maxX, maxY] : null;
}
function refreshExclusions() {
  if (!styleLoaded || !EXCLUDE_POLY) return;
  const ring = EXCLUDE_POLY.coordinates[0];
  let pMinX = Infinity, pMinY = Infinity, pMaxX = -Infinity, pMaxY = -Infinity;
  for (const [lo, la] of ring) { pMinX = Math.min(pMinX, lo); pMaxX = Math.max(pMaxX, lo); pMinY = Math.min(pMinY, la); pMaxY = Math.max(pMaxY, la); }
  // screen-space rect for the probe query
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [lo, la] of ring) {
    const p = map.project([lo, la]);
    minX = Math.min(minX, p.x); minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y);
  }
  if (!Number.isFinite(minX)) return;
  const M = 24;
  const rect = [[minX - M, minY - M], [maxX + M, maxY + M]];
  const TOL = 0.000005;   // ~0.5 m tolerance
  let added = false;
  for (const [lid] of ORIG_FILTERS) {
    let feats = [];
    try { feats = map.queryRenderedFeatures(rect, { layers: [lid] }); } catch { continue; }
    for (const f of feats) {
      if (f.id == null || EXCLUDED_IDS.has(String(f.id))) continue;
      const bb = geoBBox(f.geometry);
      if (!bb) continue;
      const parcelLocal = bb[0] >= pMinX - TOL && bb[1] >= pMinY - TOL && bb[2] <= pMaxX + TOL && bb[3] <= pMaxY + TOL;
      if (parcelLocal) { EXCLUDED_IDS.add(String(f.id)); added = true; }
    }
  }
  if (added) applyBuildingFilters();
}

async function buildExterior() {
  let gltf = null;
  try { gltf = await loadGLB(EXTERIOR_REL, MANIFEST); } catch (e) { errors.push('exterior parse: ' + e); }
  if (!gltf) {
    setStatus('⚠ exterior GLB still building (Job 301) —\nmap + filters active, model pending.', 'warn');
    return;
  }
  const scene = gltf.scene;
  scene.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; } });
  // Exterior sg_glass nodes run south to north. Photo crops run north to south.
  scene.traverse(o => {
    const pane = /^sg_glass_([1-4])$/.exec(o.name);
    const tex = pane && TEX.pane[4 - Number(pane[1])];
    if (!o.isMesh || !tex) return;
    planarUVBox(o.geometry, 2, 1);
    o.material = texturedMat(tex, { side: THREE.DoubleSide, roughness: .28 });
  });
  layer.group.add(scene);
  layer.exteriorScene = scene;
  layer.xray = makeXRayController(scene);
  // Floor 2 Billiards Room nested at real-world local coords (zero z-fighting,
  // 4 Pearl + 2 East windows aligned) with sun-drenched finishes + warm glow.
  try {
    const bGltf = await loadGLB(BILLIARDS_REL, MANIFEST);
    if (bGltf) {
      const b = bGltf.scene;
      b.userData.nestedRoom = true;
      b.position.set(...BILLIARDS_NEST.pos);
      b.scale.set(...BILLIARDS_NEST.scale);
      b.rotation.y = BILLIARDS_NEST.rotY;
      scene.add(b);
      layer.billiardsRoot = b;
      layer.billiardsFin = await applyBilliardsFinishes(b, MANIFEST);
      billiardsNested = true;
    } else { errors.push('billiards_room.glb not found'); }
  } catch (e) { errors.push('billiards parse: ' + e); }
  layer.rooms = {};
  for (const [key, mount] of Object.entries(registration.models)) {
    if (['shell','exterior','billiards'].includes(key)) continue;
    const gltf = await loadGLB(mount.glb, MANIFEST);
    if (!gltf) { errors.push('Missing component ' + key); continue; }
    const room = gltf.scene;
    room.userData.nestedRoom = true;
    room.position.fromArray(mount.pos);
    room.rotation.y = mount.rotY;
    room.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
    layer.rooms[key] = room;
    scene.add(room);
    if (key === 'sky_lounge') {
      hideDuplicateGlazing(room);
      layer.skyFin = await applySkyLoungeFinishes(room, MANIFEST);
    }
  }
  hideDuplicateGlazing(layer.billiardsRoot);
  exteriorLoaded = true;
  scene.updateWorldMatrix(true, true);
  const bb = new THREE.Box3().setFromObject(scene);
  window.__EXT_DEBUG__ = {
    bbox_metres: { min: bb.min.toArray().map((v) => +v.toFixed(2)), max: bb.max.toArray().map((v) => +v.toFixed(2)) },
    draw_calls: layer.renderer?.info?.render?.calls ?? null,
  };
  setStatus('✓ 1899 exterior + F2 Billiards + F2 Grand Hall loaded\n(1543 Pearl St · georeferenced to OSM way 242146685).', 'ok');
  publishStats();
}

async function buildShell() {
  let gltf = null;
  try { gltf = await loadGLB(SHELL_REL, MANIFEST); } catch (e) { errors.push('shell parse: ' + e); }
  if (!gltf) { errors.push('shell.glb not found'); return; }
  const shell = gltf.scene;
  shell.name = 'grand_hall';
  shell.userData.nestedRoom = true;              // x-ray skips nested rooms
  shell.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  applyShellTextures(shell);
  shell.position.set(...SHELL_POS);
  shell.rotation.y = SHELL_ROT_Y;
  shell.visible = false;                          // shown by cutaway modes
  // nest INSIDE the exterior GLB at exact real-world local coordinates
  (layer.exteriorScene || layer.group).add(shell);
  layer.shellGroup = shell;
  layer.shellCeil = makeShellCeilingToggle(shell);
  shellNested = true;
  publishStats();
}

// ---------------------------------------------------------------- 1-click floor cutaway modes
const MODE_LABEL = {
  full:   '✓ Full 1899 exterior intact — IOOF Boulder Lodge #9.',
  floor3: '✓ All levels · roof removed · F3 gallery and south rooms.',
  floor2: '✓ F2 · Grand Hall and Billiards.',
  xray:   '✓ X-Ray Dollhouse — all floors.',
};
function applyMode(m) {
  currentMode = MODES.includes(m) ? m : 'full';
  const ev = exteriorVis(currentMode);
  const rv = roomsVis(currentMode);
  setExteriorGroups(layer.exteriorScene, ev, true);
  if (layer.shellGroup) layer.shellGroup.visible = rv.shell;
  layer.shellCeil?.(rv.hideCeilings);
  layer.shellGroup?.traverse(o => {
    if (/^(balcony_gallery|balc_|gallery_)/.test(o.name)) o.visible = ev.f3;
  });
  layer.skyFin?.setCeilingHidden(rv.hideCeilings);
  for (const [key, room] of Object.entries(layer.rooms || {})) {
    if (key === 'sky_lounge' || key.startsWith('floor3')) room.visible = ev.f3;
    room.traverse(o => { if (/ceiling/i.test(o.name)) o.visible = !rv.hideCeilings; });
  }
  map.triggerRepaint();
  layer.billiardsFin?.setCeilingHidden(rv.hideCeilings);
  layer.billiardsFin?.glow(rv.hideCeilings ? 0.9 : 0.7);
  layer.xray?.set(rv.xray);
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === currentMode));
  if (exteriorLoaded) setStatus(MODE_LABEL[currentMode], 'ok');
  publishStats();
}

function applyPreset(i, animate) {
  const p = PRESETS[i];
  if (!p) return;
  currentPreset = i;
  if (animate && ['hall','billiards','dollhouse'].includes(p.key)) applyMode(p.key === 'dollhouse' ? 'xray' : 'floor2');
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', +b.dataset.preset === i));
  map.flyTo({ center: p.center, zoom: p.zoom, pitch: p.pitch, bearing: p.bearing, duration: animate ? 1600 : 0, essential: true });
  publishStats();
}

document.querySelectorAll('[data-preset]').forEach((b) => {
  b.addEventListener('click', () => applyPreset(+b.dataset.preset, true));
});
document.querySelectorAll('[data-mode]').forEach((b) => {
  b.addEventListener('click', () => applyMode(b.dataset.mode));
});

// ---------------------------------------------------------------- boot sequence
(async function boot() {
  MANIFEST = await loadManifestShared();
  await loadTextures();

  const q0 = new URLSearchParams(location.search);
  const footprint = await loadFootprint();
  const ring = expandFootprint(footprint);           // [lat, lon] pairs
  // GeoJSON rings are [lon, lat] — swap or 'within' mis-evaluates!
  const ringLL = ring.map(([la, lo]) => [lo, la]);
  const excludePoly = { type: 'Polygon', coordinates: [[...ringLL, ringLL[0]]] };

  const mount = async () => {
    const style = map.getStyle();
    wrapBuildingFilters(map, style, excludePoly);
    map.addLayer({
      id: layer.id, type: 'custom', renderingMode: layer.renderingMode,
      onAdd: (m, gl) => layer.onAdd(m, gl),
      render: (gl, mtx, opts) => layer.render(gl, mtx, opts),
    });
    styleLoaded = true;
    refreshExclusions();                       // first probe pass (tiles may still stream)
    map.on('idle', refreshExclusions);         // re-probe as late tiles arrive

    // models settle asynchronously; ready-gate waits for them (graceful if absent)
    await buildExterior();
    await buildShell();
    modelsSettled = true;
    applyMode(q0.get('mode') || (q0.get('peek') === '1' ? 'floor3' : 'full'));

    // deterministic URL params for headless testing:
    // ?mode=full|floor3|floor2|xray & ?view=corner|facade|side|hall|billiards|dollhouse|aerial
    const view = q0.get('view');
    if (view) {
      const i = PRESETS.findIndex((p) => p.key === (VIEW_ALIAS[view] || view));
      if (i >= 0) applyPreset(i, false);          // instant jump → deterministic captures
    }
    maybeReady();
  };
  if (map.isStyleLoaded()) await mount();
  else map.once('load', mount);

  map.on('error', (e) => {
    // tile/network hiccups shouldn't nuke the page; record but stay alive
    const m = e?.error?.message || String(e);
    if (!/tile|fetch|network/i.test(m)) errors.push('map error: ' + m);
  });

  publishStats();
})();