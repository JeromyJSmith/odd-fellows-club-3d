// billiards.js — Wave 3 Job 304 Part C: Billiards Lounge (2nd Floor) 3D viewer.
// Pure Three.js r170 (WebGPU with WebGL2 fallback, vendored) — ZERO Blender, zero API keys,
// GitHub Pages subpath-safe relative resolution via ./model_manifest.json (same contract as
// viewer.js / map.js). Room = models/billiards/billiards_room.glb (Sculta Z-up → glTF Y-up):
//   +X = East (16th St) · −X = West · +Z = South (Pearl St facade) · −Z = North hallway · +Y = Up.
// Authentic touches: warm oak hardwood_floor.png on floor_oak (world-XZ planar UVs @ 2.0 m)
// and the cropped circular golden IOOF seal (billiards_ioof_seal.png) as a glowing badge
// plane centered in Pearl St Window #2 — just like the real lounge photo 4510c9be*.png.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const q = new URLSearchParams(location.search);
const MODE = window.__VIEWER_MODE__ || 'webgl';
const $ = (s) => document.querySelector(s);
const statusEl = $('#status');
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message || e)));
window.addEventListener('unhandledrejection', (e) => errors.push('unhandledrejection: ' + String(e.reason)));

let billiardsLoaded = false;
let currentPreset = 0;
let firstFrameDone = false;

function setStatus(msg, cls) { if (statusEl) { statusEl.textContent = msg; statusEl.className = cls || ''; } }
function publishStats() {
  window.__BILLIARDS_STATS__ = {
    billiards_loaded: billiardsLoaded, preset: PRESETS[currentPreset]?.key || null,
    mood: currentMood, errors: errors.slice(0, 12),
  };
}
function maybeReady() { if (firstFrameDone) { window.__BILLIARDS_READY__ = true; publishStats(); } }

// ---------------------------------------------------------------- renderer (WebGPU → WebGL2 fallback)
let renderer = null;
if (MODE === 'webgpu' && THREE.WebGPURenderer) {
  try {
    renderer = new THREE.WebGPURenderer({ antialias: true });
    await renderer.init();
  } catch (err) {
    console.warn('[billiards] WebGPU init failed, switching to WebGL:', err?.message || err);
    const keep = q.get('camera') ? '&camera=' + encodeURIComponent(q.get('camera')) : '';
    location.replace(location.pathname + '?renderer=webgl' + keep);
    await new Promise(() => {});
  }
} else {
  renderer = new THREE.WebGLRenderer({ antialias: true });
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
$('#app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.05, 200);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.52;

// ---------------------------------------------------------------- lights (rebuilt per mood)
const lightRig = new THREE.Group();
scene.add(lightRig);
let currentMood = 0;
const TABLE_Y = 2.55;

function clearRig() { while (lightRig.children.length) lightRig.remove(lightRig.children[0]); }
function tableCenters() {
  const list = [];
  if (!roomRoot) return list;
  for (let i = 1; i <= 3; i++) {
    const t = roomRoot?.getObjectByName('pool_table_' + i);
    if (t) { const bb = new THREE.Box3().setFromObject(t); list.push(bb.getCenter(new THREE.Vector3())); }
  }
  return list;
}

function applyMood(i) {
  currentMood = i;
  clearRig();
  const centers = tableCenters();
  if (i === 0) {
    // Boulder Morning Sun — bright warm shafts through SE Pearl/16th windows (4510c9be vibe)
    scene.background = new THREE.Color(0xdfe8f2);
    lightRig.add(new THREE.HemisphereLight(0xcfe4ff, 0x8a7a66, 0.9));
    const sun = new THREE.DirectionalLight(0xffe2b0, 4.4);
    sun.position.set(26, 22, 16);                       // SE = +X east, +Z south, high
    lightRig.add(sun);
    lightRig.add(new THREE.AmbientLight(0xfff2df, 0.34));
  } else if (i === 1) {
    // Evening Pool Hall — warm pendant pools over the three tables
    scene.background = new THREE.Color(0x171310);
    lightRig.add(new THREE.HemisphereLight(0x3a4668, 0x2a2018, 0.28));
    for (const c of centers) {
      const p = new THREE.PointLight(0xffb46b, 22, 10, 2);
      p.position.set(c.x, TABLE_Y, c.z);
      lightRig.add(p);
    }
    lightRig.add(new THREE.AmbientLight(0x40342a, 0.25));
    boostPendants(1.25);
  } else {
    // Night Lounge — near-dark cool ambience, faint warm accents
    scene.background = new THREE.Color(0x0d0f14);
    lightRig.add(new THREE.HemisphereLight(0x1c2436, 0x14100c, 0.14));
    for (const c of centers) {
      const p = new THREE.PointLight(0xff9a4b, 7, 8, 2);
      p.position.set(c.x, TABLE_Y, c.z);
      lightRig.add(p);
    }
    boostPendants(0.5);
  }
  document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', +b.dataset.mood === i));
  publishStats();
}
function boostPendants(k) {
  roomRoot?.traverse((o) => {
    if (!/^pendant_/i.test(o.name || '') || !o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) if (m) { m.emissive = new THREE.Color(0xffc27a); m.emissiveIntensity = k; }
  });
}

// ---------------------------------------------------------------- textures + manifest resolver
let MANIFEST = null;
async function loadManifest() {
  try {
    const r = await fetch('./model_manifest.json', { cache: 'no-cache' });
    if (r.ok) MANIFEST = await r.json();
  } catch { /* graceful */ }
}
function rootBaseFromLocation() {
  const i = location.pathname.indexOf('./');
  return i >= 0 ? location.origin + location.pathname.slice(0, i) + '/' : '/';
}
async function resolveAsset(rootRelPath) {
  const cands = [new URL('../../' + rootRelPath, import.meta.url).href];
  if (MANIFEST?.models) {
    const hit = MANIFEST.models.find((m) => m.endsWith('/' + rootRelPath));
    if (hit) cands.push(rootBaseFromLocation() + hit.slice(1));
  }
  cands.push('/' + rootRelPath);
  for (const u of cands) {
    try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) return { url: u, buf: await r.arrayBuffer() }; } catch {}
  }
  return null;
}
function hasTex(name) {
  if (!MANIFEST?.textures) return true;
  return MANIFEST.textures.some((t) => t.endsWith('./textures/' + name));
}
function loadTex(url) {
  return new Promise((res) => {
    new THREE.TextureLoader().load(url, (t) => res(t), undefined, () => res(null));
  });
}
// World-space XZ planar UVs with metric repeat (same helper family as viewer.js/map.js).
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
    for (const mm of mats) if (mm?.map) { mm.map.wrapS = mm.map.wrapT = THREE.RepeatWrapping; }
  });
}

let roomRoot = null;
let sealBadge = null;

async function buildRoom() {
  const hit = await resolveAsset('models/billiards/billiards_room.glb');
  if (!hit) {
    setStatus('⚠ billiards_room.glb still building (t2g) —\nviewer idle until the GLB lands.', 'warn');
    return;
  }
  const gltf = await new GLTFLoader().parseAsync(hit.buf, '');
  roomRoot = gltf.scene;
  roomRoot.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
  scene.add(roomRoot);

  // warm oak hardwood on floor_oak @ 2.0 m repeat
  const floor = roomRoot.getObjectByName('floor_oak');
  if (floor && hasTex('hardwood_floor.png')) {
    const tex = await loadTex(new URL('./textures/hardwood_floor.png', import.meta.url).href);
    if (tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      floor.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0 });
      worldXZUV(floor, 2.0);
    }
  }
  // circular golden IOOF seal glowing in Pearl St Window #2 (like 4510c9be*.png)
  const pane2 = roomRoot.getObjectByName('window_pane_pearl_2');
  if (pane2 && hasTex('billiards_ioof_seal.png')) {
    const seal = await loadTex(new URL('./textures/billiards_ioof_seal.png', import.meta.url).href);
    if (seal) {
      seal.colorSpace = THREE.SRGBColorSpace;
      pane2.updateWorldMatrix(true, false);
      const bb = new THREE.Box3().setFromObject(pane2);
      const c = bb.getCenter(new THREE.Vector3());
      const mat = new THREE.MeshStandardMaterial({
        map: seal, transparent: true, side: THREE.DoubleSide, depthWrite: false,
        emissiveMap: seal, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.55,
        roughness: 0.5, metalness: 0,
      });
      sealBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), mat);
      sealBadge.name = 'ioof_seal_badge';
      sealBadge.position.set(c.x, c.y, c.z - 0.05);     // just inside the south-facing pane
      scene.add(sealBadge);
    }
  }
  billiardsLoaded = true;
  setStatus('✓ Billiards Lounge loaded — 2nd floor, 1543 Pearl St\n(3× 9-ft tables · IOOF seal in Pearl Window #2).', 'ok');
  publishStats();
}

// ---------------------------------------------------------------- presets (ceil:true ⇒ HIDE ceiling groups)
const PRESETS = [
  { key: 'west',   label: 'West Photo Angle',   pos: [-6.4, 1.85, -1.6], tgt: [5.5, 1.15, 0.8],  ceil: false },
  { key: 'iso',    label: 'Iso Cutaway',        pos: [10.8, 8.6, 10.2],  tgt: [0, 1.1, 0],       ceil: true },
  { key: 'pearl',  label: 'Pearl St Windows',   pos: [-1.6, 1.7, -2.9],  tgt: [1.4, 1.55, 3.9],  ceil: false },
  { key: 'corner', label: '16th St Corner',     pos: [-4.6, 1.8, -2.6],  tgt: [7.6, 1.6, 3.9],   ceil: false },
  { key: 'top',    label: 'Top-Down Plan',      pos: [0, 14.5, 0.02],    tgt: [0, 0, 0],         ceil: true },
];
const CAM_ALIAS = { photo: 'west', cutaway: 'iso', topdown: 'top', se: 'corner' };

let ceilingHidden = false;
function setCeilingHidden(hide) {
  ceilingHidden = !!hide;
  roomRoot?.traverse((o) => {
    if (/^(ceiling|fixtures|light_track_|pendant_|beam_soffit|ceiling_slab)/i.test(o.name || '')) o.visible = !hide;
  });
  $('#tg-ceiling')?.classList.toggle('on', !hide);
  if ($('#tg-ceiling')) $('#tg-ceiling').textContent = hide ? 'Show Ceiling' : 'Hide Ceiling';
}

function applyPreset(i, animate) {
  const p = PRESETS[i];
  if (!p) return;
  currentPreset = i;
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', +b.dataset.preset === i));
  setCeilingHidden(p.ceil);
  if (animate) {
    const p0 = camera.position.clone(), t0 = controls.target.clone();
    const p1 = new THREE.Vector3(...p.pos), t1 = new THREE.Vector3(...p.tgt);
    const t = { v: 0 };
    const step = () => {
      t.v = Math.min(1, t.v + 0.045);
      const e = t.v * t.v * (3 - 2 * t.v);              // smoothstep ease
      camera.position.lerpVectors(p0, p1, e);
      controls.target.lerpVectors(t0, t1, e);
      if (t.v < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  } else {
    camera.position.set(...p.pos);
    controls.target.set(...p.tgt);
  }
  controls.update();
  publishStats();
}

// ---------------------------------------------------------------- UI wiring
document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => applyPreset(+b.dataset.preset, true)));
document.querySelectorAll('[data-mood]').forEach((b) => b.addEventListener('click', () => applyMood(+b.dataset.mood)));
$('#tg-ceiling')?.addEventListener('click', () => setCeilingHidden(!ceilingHidden));

let grid = null;
$('#tg-grid')?.addEventListener('click', () => {
  const on = !grid;
  $('#tg-grid').classList.toggle('on', on);
  if (on && !grid) {
    grid = new THREE.GridHelper(16, 32, 0x4d7ec7, 0x2a2f38);
    grid.position.y = 0.02;
    scene.add(grid);
  } else if (grid) { grid.visible = on; }
});

let wire = false;
$('#tg-wire')?.addEventListener('click', () => {
  wire = !wire;
  $('#tg-wire').classList.toggle('on', wire);
  roomRoot?.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) if (m) m.wireframe = wire;
  });
});

$('#tg-parts')?.addEventListener('click', () => {
  const el = $('#parts');
  const on = el.style.display === 'none';
  el.style.display = on ? 'block' : 'none';
  $('#tg-parts').classList.toggle('on', on);
  if (on && !el.childElementCount && roomRoot) {
    const seen = new Set();
    roomRoot.traverse((o) => {
      if (!o.isMesh || !o.name || seen.has(o.name)) return;
      seen.add(o.name);
      const row = document.createElement('div');
      const cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = true;
      cb.addEventListener('change', () => { o.visible = cb.checked; });
      row.append(cb, document.createTextNode(o.name));
      el.appendChild(row);
    });
  }
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ---------------------------------------------------------------- boot
(async function boot() {
  await loadManifest();
  await buildRoom();
  applyMood(0);
  const cam = CAM_ALIAS[q.get('camera')] || q.get('camera');
  const i = PRESETS.findIndex((p) => p.key === cam);
  applyPreset(i >= 0 ? i : 0, false);
  if (!billiardsLoaded) maybeReady();
  // first rendered frame arms the ready gate
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
    if (!firstFrameDone) { firstFrameDone = true; maybeReady(); }
  });
})();