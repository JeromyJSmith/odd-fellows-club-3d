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
import { attachGhostFly, applyCalmControls, attachCameraMouse, attachLookInput, rotateFreeGaze, createWallCollision } from './building_shared.js';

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
// Sun-drenched Colorado daylight filmic response (Job 304-v2C)
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
$('#app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
// Wave 12 P4: 76° default lens for the standalone Billiards Lounge viewer.
const camera = new THREE.PerspectiveCamera(76, innerWidth / innerHeight, 0.05, 200);
const controls = new OrbitControls(camera, renderer.domElement);
// Job 503B P0: hard polar clamp + calm damped controls — NEVER dives below floor / flips.
camera.up.set(0, 1, 0);
applyCalmControls(controls, camera);
// Wave 12 Addendum 10a: wheel owns smooth dolly-along-gaze through collision (no dolly wall).
controls.enableZoom = false;
let billSpeed = 1.2, cameraMove = 0;
window.__QA_CAM__ = camera;
renderer.domElement.addEventListener('wheel', (ev) => {
  ev.preventDefault();
  const g = new THREE.Vector3();
  camera.getWorldDirection(g);
  cameraMove++;
  const pixels = ev.deltaY*(ev.deltaMode===1 ? 16 : ev.deltaMode===2 ? innerHeight : 1);
  const step = -THREE.MathUtils.clamp(pixels,-100,100)*billSpeed/400;
  const d = g.multiplyScalar(step);
  const horiz = billCol && billCol.enabled
    ? billCol.resolveMove(new THREE.Vector3(d.x, 0, d.z), 0.016)
    : new THREE.Vector3(d.x, 0, d.z);
  const vert = billCol ? billCol.tryVertical(d.y, 0.016) : new THREE.Vector3(0, d.y, 0);
  camera.position.add(horiz).add(vert);
  controls.target.add(horiz).add(vert);
}, { passive: false });
// Ghost-fly WASD stays available behind its explicit toggle; the uncapped scroll
// teleport was removed from attachGhostFly (wheel = pure OrbitControls zoom now).
// Wave 12 Lane B: shared look rig + architectural wall collision mirrored from the main viewer.
let billCol = null;
const ghostFly = attachGhostFly(camera, controls, renderer.domElement, {
  defaultOn: true,
  resolveMove: (d, dt) => (billCol && billCol.enabled ? billCol.resolveMove(d, dt) : d),
});
billCol = createWallCollision(camera, controls, {
  getColliders: () => {
    const list = [];
    roomRoot?.traverse((o) => { if (o.isMesh && o.geometry?.attributes?.position) list.push(o); });
    return list;
  },
  capsuleRadius: 0.28,
});
ghostFly.setSpeed(billSpeed);
attachCameraMouse(renderer.domElement, camera, controls, {
  targets: () => roomRoot ? [roomRoot] : [],
  onStart: () => { cameraMove++; },
});
const billLook = attachLookInput();
function billLookPump(dt) {
  const {yaw, pitch} = billLook.arrowDelta(dt);
  if (yaw || pitch) rotateFreeGaze(camera, controls, yaw, pitch);
}
$('#tg-ghostfly')?.addEventListener('click', () => {
  const on = !ghostFly.enabled;
  ghostFly.setEnabled(on);
  $('#tg-ghostfly').classList.toggle('on', on);
  $('#tg-ghostfly').textContent = on ? 'Ghost Fly: ON' : 'Ghost Fly: OFF';
});
document.querySelectorAll('[data-flyspeed]').forEach((b) => b.addEventListener('click', () => {
  billSpeed = +b.dataset.flyspeed;
  ghostFly.setSpeed(billSpeed);
  document.querySelectorAll('[data-flyspeed]').forEach((x) => x.classList.toggle('on', x === b));
}));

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
    // Boulder Morning Sun — SUN-DRENCHED default (4510c9be vibe): warm SE sun,
    // cool sky bounce, bright hemi/ambient + sunlit window-portal floods.
    scene.background = new THREE.Color(0xcce6ff);
    lightRig.add(new THREE.HemisphereLight(0xe4f3ff, 0xd8a86e, 1.85));
    const sun = new THREE.DirectionalLight(0xfff1d2, 3.6);
    sun.position.set(14, 10, 16);                        // SE morning sun
    lightRig.add(sun);
    const bounce = new THREE.DirectionalLight(0xd8ecff, 0.9);
    bounce.position.set(-10, 8, -10);                    // gentle cool sky bounce
    lightRig.add(bounce);
    lightRig.add(new THREE.AmbientLight(0xfff5e6, 0.68));
    for (const px of [-5.18, -1.73, 1.73, 5.18]) {       // 4 Pearl St window portals
      const p = new THREE.PointLight(0xfff3da, 6.5, 9.5, 1.5);
      p.position.set(px, 1.95, 2.7);
      lightRig.add(p);
    }
    for (const pz of [-1.8, 1.8]) {                      // 2 East 16th St fills
      const p = new THREE.PointLight(0xeaf4ff, 5.5, 9.0, 1.5);
      p.position.set(6.4, 1.95, pz);
      lightRig.add(p);
    }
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
  setBackdropTint(i);
  setGlowIntensity(i);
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
  const marker = '/scenes/' + 'viewer/';
  const i = location.pathname.indexOf(marker);
  if (i >= 0) return location.origin + location.pathname.slice(0, i) + '/';
  const dir = location.pathname.endsWith('/') ? location.pathname : location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
  return location.origin + dir;
}
async function resolveAsset(rootRelPath) {
  const rel = String(rootRelPath || '').replace(/^\/+/, '');
  const cands = [];
  const push = (u) => { if (u && !cands.includes(u)) cands.push(u); };
  if (MANIFEST?.models) {
    const hit = MANIFEST.models.find((m) => m.endsWith('/' + rel) || m === './' + rel || m === rel);
    if (hit) {
      push(hit.startsWith('./') || hit.startsWith('../')
        ? new URL(hit, import.meta.url).href
        : new URL(hit, location.origin).href);
    }
  }
  push(new URL('./' + rel, import.meta.url).href);
  if (location.pathname.includes('/scenes/' + 'viewer/')) {
    push(new URL('../../' + rel, import.meta.url).href);
  }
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
const skyMats = [];      // sunlit exterior backdrop materials (tinted per mood)

function setBackdropTint(_i) {}
function setGlowIntensity(i) {
  const k = [0.7, 1.9, 0.8][i] ?? 0.7;
  roomRoot?.traverse((o) => {
    if (!/^lamp_glow_/i.test(o.name || '') || !o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) if (m) { m.emissive = new THREE.Color(0xfff6e5); m.emissiveIntensity = k; }
  });
}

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
      // gleaming warm honey-oak catching the Colorado sun (Job 503B wave-5 polish)
      floor.material = new THREE.MeshStandardMaterial({ map: tex, color: 0xe6c8a0, roughness: 0.34, metalness: 0.05 });
      worldXZUV(floor, 2.2);
    }
  }
  // Clean Machine photo-audit polish: authentic deep oxblood-burgundy lower walls
  // (wall_*_band_*) + muted olive-sage upper walls (sage_band_*), keeping cream picture rails crisp.
  roomRoot.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.name || '';
    if (/^wall_(east|west|north|south)_band_[12]$/i.test(n)) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m && m.color) { m.color.set(0x521d1d); m.roughness = 0.72; }
    } else if (/^sage_band_(east|west|north|south)_[12]$/i.test(n)) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m && m.color) { m.color.set(0x56634b); m.roughness = 0.78; }
    }
  });
  // crisp transparent architectural glass on the open-aperture window panes
  roomRoot.traverse((o) => {
    if (!o.isMesh || !/^window_pane_(pearl_[1-4]|east_[1-2])$/.test(o.name || '')) return;
    o.material = new THREE.MeshStandardMaterial({
      color: 0xe6f4ff, transparent: true, opacity: 0.14, roughness: 0.08, metalness: 0.05, depthWrite: false,
    });
  });
  // borrowed-light window: bright softly-frosted hallway glow
  const borrow = roomRoot.getObjectByName('borrowed_window_glass');
  if (borrow) {
    borrow.material = new THREE.MeshStandardMaterial({
      color: 0xf6fbff, transparent: true, opacity: 0.45, roughness: 0.6,
      emissive: new THREE.Color(0xfff8ea), emissiveIntensity: 0.55,
    });
  }
  // espresso-sheen leather table covers catching window highlights
  roomRoot.traverse((o) => {
    if (!o.isMesh || !/^pool_cover_/i.test(o.name || '')) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) if (m) { m.roughness = 0.32; m.metalness = 0.06; }
  });
  // Clean open studio sky outside windows (no floating backdrop billboards)
  // "We're the Champs" plaque face
  const plaque = roomRoot.getObjectByName('champs_plaque');
  if (plaque && hasTex('billiards_champs_sign.png')) {
    const ctex = await loadTex(new URL('./textures/billiards_champs_sign.png', import.meta.url).href);
    if (ctex) {
      ctex.colorSpace = THREE.SRGBColorSpace;
      plaque.updateWorldMatrix(true, false);
      const pb = new THREE.Box3().setFromObject(plaque);
      const pc = pb.getCenter(new THREE.Vector3());
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(1.04, 0.23),
        new THREE.MeshBasicMaterial({ map: ctex }));
      sign.name = 'champs_sign_face';
      sign.position.set(pc.x, pc.y, pb.max.z + 0.008);
      scene.add(sign);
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
      // lower-right (western) pane of Pearl Window #2 — foreground-right in the
      // West Photo Angle, bright & legible against daylight like 4510c9be.png
      sealBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.64),
        new THREE.MeshBasicMaterial({ map: seal, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      sealBadge.name = 'ioof_seal_badge';
      sealBadge.position.set(c.x - 0.65, 1.32, c.z - 0.07);
      scene.add(sealBadge);
    }
  }
  billiardsLoaded = true;
  setStatus('✓ Billiards Lounge loaded — 2nd floor, 1543 Pearl St\n(3× 9-ft tables · IOOF seal in Pearl Window #2).', 'ok');
  publishStats();
}

// ---------------------------------------------------------------- presets (ceil:true ⇒ HIDE ceiling groups)
const PRESETS = [
  { key: 'west',   label: 'West Photo Angle',   pos: [-6.45, 1.82, -1.42], tgt: [4.8, 1.25, 0.55], ceil: false },  // photo-matched wide angle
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
    if (/^(ceiling|fixtures|light_track_|pendant_|beam_soffit|ceiling_slab|lamp_glow_)/i.test(o.name || '')) o.visible = !hide;
  });
  $('#tg-ceiling')?.classList.toggle('on', !hide);
  if ($('#tg-ceiling')) $('#tg-ceiling').textContent = hide ? 'Show Ceiling' : 'Hide Ceiling';
}

function applyPreset(i, animate) {
  const p = PRESETS[i];
  if (!p) return;
  const move = ++cameraMove;
  currentPreset = i;
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', +b.dataset.preset === i));
  setCeilingHidden(p.ceil);
  if (animate) {
    const p0 = camera.position.clone(), t0 = controls.target.clone();
    const p1 = new THREE.Vector3(...p.pos), t1 = new THREE.Vector3(...p.tgt);
    const t = { v: 0 };
    const step = () => {
      if (move !== cameraMove) return;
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
  let ghostLastT = 0;
  renderer.setAnimationLoop(() => {
    const now = performance.now() / 1000;
    const dt = Math.min(0.1, now - (ghostLastT || now));
    ghostLastT = now;
    ghostFly.update(dt);
    billLookPump(dt);
    controls.update();
    renderer.render(scene, camera);
    if (!firstFrameDone) { firstFrameDone = true; maybeReady(); }
  });
})();