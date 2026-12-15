// Odd Fellows Club — Interactive WebGPU Event Room Designer (Job 203, Jero UX spec).
// Zero build step: plain ES module against vendored Three.js r170 (see index.html importmap).
// Y-up metres per research/master-plan.md §2.2: X ±7.65 (stage -X / rear +X),
// Z ±6.30 (stained glass -Z / balcony +Z), Y 0 floor .. 9.15 ceiling model.
// Job 503 Wave 5: 6 distinct labeled WEST GROUND staging pallets at Y=-4.30 (ground level),
// X[-10.5,+22.3] Z[14.50,34.70] — 4.15 m clear WEST of the west masonry & NW tower (Z=+10.35).
import * as THREE from 'three';
import { buildingToDesigner, SHELL_POS, registration, identify } from './registration.js';
import './field-review.js';
import { DOORS, RADIUS as ADA_R, hull, area, indexSupports, resolveSupport, addDeck, validatePlacement, placementObject as measureObject } from './planner.js';
import { migrateLayout, readLayout, legacyY } from './layout.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  MODES, EXTERIOR_REL, BILLIARDS_REL, BILLIARDS_NEST, SKY_LOUNGE_REL, SKY_LOUNGE_NEST, UNIFIED_INVERSE,
  WRAP_STAIRCASE_REL, FLOOR2_BATHS_REL, FLOOR3_KITCHEN_REL, WEST_LOCKER_CORRIDOR_REL, FLOOR1_LOBBY_REL,
  hideDuplicateGlazing, DUP_GLAZING_SHELL_RE,
  exteriorVis, roomsVis, setExteriorGroups, makeXRayController, makeShellCeilingToggle,
  applyBilliardsFinishes, applySkyLoungeFinishes, attachGhostFly, applyCalmControls, loadGLB, loadTex as loadTexShared, texURL,
  // Wave 12 Lane B shared systems
  LOOK_PITCH_LIM, attachLookInput, rotateFreeGaze, createWallCollision, makeViewAngleCutaway,
} from './building_shared.js';

const $ = (s) => document.querySelector(s);
const statusEl = $('#status');
const bannerEl = $('#banner');
const setStatus = (t) => { statusEl.textContent = t; };
const warn = (t) => { bannerEl.style.display = 'block'; bannerEl.textContent = t; console.warn('[viewer]', t); };

const q = new URLSearchParams(location.search);
const MODE = window.__VIEWER_MODE__ || 'webgl';
const FT = 0.3048;   // metres per foot

// ---------------------------------------------------------------- Wave 5 collaboration state (Job 503)
// Sundance nights + crew roles + localStorage persistence for calendar signups and spatial
// Role/Task pins. Custom props serialize inside layout items (sku 'custom_prop_standee').
// Preserve the first five legacy signup keys. Repeat weekdays need date keys.
const SUNDANCE_NIGHTS = Array.from({length:11}, (_,i)=>{
  const date = '2027-01-' + (21+i);
  const day = ['Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i%7];
  return {id:i<5 ? day.toLowerCase() : date, date, short:day+' '+(21+i), label:day+' · Jan '+(21+i)};
});
const CREW_ROLES = ['Performers/Cast', 'Stage/Sound/Lights', 'Experience Booth Host', 'Hospitality/Bar', 'Setup/Cleanup'];
const ROLE_CAPACITY = { 'Performers/Cast': 12, 'Stage/Sound/Lights': 8, 'Experience Booth Host': 6, 'Hospitality/Bar': 6, 'Setup/Cleanup': 10 };
const ROLE_COLORS = { 'Performers/Cast': '#fbbf24', 'Stage/Sound/Lights': '#7dd3fc', 'Experience Booth Host': '#fb7185', 'Hospitality/Bar': '#34d399', 'Setup/Cleanup': '#a78bfa' };
const TASK_PRIORITY_COLORS = { High: '#ff2d55', Medium: '#fbbf24', Low: '#34d399' };
const WAVE5_KEY = 'ofc_wave5_state_v1';
// claim: { id, kind:'signup'|'role', name, role, night, note?, pos?:[x,y,z] }
// task:  { id, title, assignee, priority, status:'Open'|'In Progress'|'Done', night, pos:[x,y,z] }
let wave5State = { activeNight: 0, claims: [], taskPins: [] };
let wave5UiReady = false;   // flipped true once the Wave-5 3D/UI layer has booted
let calReady = false;       // giant north calendar canvas texture ready
try {
  const j = JSON.parse(localStorage.getItem(WAVE5_KEY) || 'null');
  if (j && typeof j === 'object') {
    wave5State = {
      activeNight: j.activeNight | 0,
      claims: Array.isArray(j.claims) ? j.claims : [],
      taskPins: Array.isArray(j.taskPins) ? j.taskPins : [],
    };
  }
} catch { /* fresh state */ }
function saveWave5() { try { localStorage.setItem(WAVE5_KEY, JSON.stringify(wave5State)); } catch { /* private mode */ } }
function countClaims(nightId, role) { return wave5State.claims.filter((c) => c.night === nightId && c.role === role).length; }
const uid = () => 'w5_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// ---------------------------------------------------------------- renderer
let renderer = null;
if (MODE === 'webgpu' && THREE.WebGPURenderer) {
  try {
    renderer = new THREE.WebGPURenderer({ antialias: true });
    await renderer.init();
  } catch (err) {
    // Silent hand-off to the WebGL entry point (keeps the headless gate clean):
    // navigate away and park this module forever instead of throwing.
    console.warn('[viewer] WebGPU init failed, switching to WebGL:', err?.message || err);
    q.set('renderer','webgl');
    location.replace(location.pathname+'?'+q+location.hash);
    await new Promise(() => {});
  }
} else {
  renderer = new THREE.WebGLRenderer({ antialias: true });
}
window.__VIEWER_BACKEND__ = renderer.backend?.isWebGPUBackend ? 'webgpu' : 'webgl';
// Wave 12B · Mobile / Desktop Performance Profile ('auto' | 'mobile' | 'high')
let perfProfile = window.__VIEWER_PERF_PREF__ || 'auto';
const isMobilePerf = () => perfProfile === 'mobile' || (perfProfile === 'auto' && Boolean(window.__VIEWER_IS_MOBILE__));
const maxActivePointLights = () => (isMobilePerf() ? 2 : 4);
const applyPixelRatio = () => {
  if (!renderer) return;
  const cap = isMobilePerf() ? 1.35 : 2.0;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, cap));
};
applyPixelRatio();
renderer.setSize(innerWidth, innerHeight);
$('#app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
// Wave 12 QA probe: guaranteed-rendered micro-mesh (first child, frustumCulled=false, colorWrite
// off) so the headless t2h camera hook (CAM_HOOK_JS onBeforeRender probe) ALWAYS captures the
// live camera regardless of frustum culling / cutaway visibility.
const qaProbeMesh = new THREE.Mesh(new THREE.BoxGeometry(1e-3, 1e-3, 1e-3),
  new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
qaProbeMesh.frustumCulled = false;
qaProbeMesh.name = 'qa_camera_probe';
scene.add(qaProbeMesh);
scene.background = new THREE.Color(0xcfd8e3);
// Wave 12 Lane B P4: ~58° exterior hero default (rooms ride the per-waypoint tour FOV 82–85°).
const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.05, 400);
// Job 503B P0: opens STILL on the SE Pearl & 16th Hero Shot of the FULL 1899 Building.
camera.position.set(37.8, 5.4, -15.5);
const controls = new OrbitControls(camera, renderer.domElement);
// Wave 12 Addendum 3: MIDDLE drag = custom look rig, RIGHT drag = vertical elevation —
// null both OrbitControls slots so our handlers own them cleanly (LEFT stays orbit/rotate).
controls.mouseButtons.MIDDLE = null;
controls.enableZoom = false;   // Wave 12 Addendum 10a: wheel owns dolly-along-gaze (no 1.5 m wall!)
controls.mouseButtons.RIGHT = null;
renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());   // zero #ctxmenu popup!
// HARD POLAR CLAMP & CALM DAMPED CONTROLS — NEVER dives below floor or flips upside down.
camera.up.set(0, 1, 0);
applyCalmControls(controls, camera);      // Wave 12 A2/A3: minPolar 0.08 · maxPolar π−0.08 · full ±82° pitch look
// Job 703: Scroll-Walk rail owns the wheel at boot — OrbitControls MUST stay disabled in rail
// mode or its internal wheel/dolly listener yanks the camera off the CatmullRomCurve3 between
// frames (preventDefault cannot stop sibling listeners). setNavMode('free') re-enables it.
controls.enabled = false;
controls.target.set(13.0, 2.2, SHELL_POS[0]);
// Job 503B: default NORMAL-HUMAN-PROOF mode = smooth scroll-along-path rail walkthrough.
let navMode = 'rail';                      // 'rail' (default) | 'free'
let walkPref = true;                       // WASD walk-through-walls gate (only honored in free mode)
// Edge-drawer + pop-out sync state (declared early: select() during boot may open a drawer)
const DRAWER_SIDES = ['left', 'right', 'top', 'bottom'];
const poppedSides = new Set();
let uiSync = null;

// ---------------------------------------------------------------- light rig
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a7a66, 0.9);
const dir = new THREE.DirectionalLight(0xfff4e0, 1.6);
dir.position.set(0, 6, -14);
scene.add(hemi, dir);
const pendants = [];
for (let i = 0; i < 5; i++) {
  const p = new THREE.PointLight(0xffb46b, 0, 18, 1.6);
  p.position.set(-6 + i * 3, 4.6, 0);
  pendants.push(p);
  scene.add(p);
}
const spots = [];
for (let i = 0; i < 3; i++) {
  const s = new THREE.SpotLight(0xff2d78, 0, 30, 0.5, 0.45, 1.4);
  s.position.set(-6.5, 0.3, -2 + i * 2);
  s.target.position.set(-7.9, 2.5, -2 + i * 2);
  spots.push(s);
  scene.add(s, s.target);
}
const projSpot = new THREE.SpotLight(0xdfe8ff, 0, 40, 0.95, 0.6, 1.2);
projSpot.position.set(0, 3.2, 0);
projSpot.target.position.set(7.93, 2.6, 0);
scene.add(projSpot, projSpot.target);

// ---- Photorealistic Colorado daylight rig (full / floor2 / xray building views only)
const extSun = new THREE.DirectionalLight(0xffd9a6, 0);            // warm SW afternoon sun on the Pearl St brick
extSun.position.set(34, 26, 24);
extSun.target.position.set(8, -2, 2);
const skyFill = new THREE.HemisphereLight(0xd8e8fa, 0xa89a84, 0);  // cool sky dome
const sidewalkBounce = new THREE.DirectionalLight(0xf0e2c8, 0);    // warm sidewalk bounce fill
sidewalkBounce.position.set(14, 3, 20);
sidewalkBounce.target.position.set(8, 0, 2);
scene.add(extSun, extSun.target, skyFill, sidewalkBounce, sidewalkBounce.target);
renderer.toneMappingExposure = 1.12;

const MOODS = [
  { name: 'Daylight Stained-Glass', bg: 0xcfd8e3, hemi: 0.9, dir: 1.6, pend: 0, spot: 0, proj: 0 },
  { name: 'Warm Dinner Pendants', bg: 0x1a120c, hemi: 0.16, dir: 0.08, pend: 55, spot: 0, proj: 0 },
  { name: 'Club / Stage Uplight', bg: 0x0a0a12, hemi: 0.07, dir: 0, pend: 6, spot: 260, proj: 0, uplight: true },
  { name: 'Rear Wall Projection Test', bg: 0x101014, hemi: 0.1, dir: 0, pend: 0, spot: 0, proj: 420 },
];
let currentMood = 0;
let paneMeshes = null;
function applyMood(i) {
  currentMood = i;
  const m = MOODS[i];
  scene.background = new THREE.Color(m.bg);
  hemi.intensity = m.hemi;
  dir.intensity = m.dir;
  pendants.forEach((p) => { p.intensity = m.pend; });
  spots.forEach((s, k) => {
    s.intensity = m.spot;
    s.color.set(m.uplight ? (k === 1 ? 0x2d6bff : 0xff2d78) : 0xff2d78);
  });
  projSpot.intensity = m.proj;
  // Daylight mood makes the stained-glass panes read as luminous glazing.
  if (paneMeshes) {
    for (const mesh of paneMeshes) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mm of mats) {
        if (!mm || !('emissiveIntensity' in mm)) continue;
        if (i === 0) { mm.emissiveIntensity = 0.55; mm.emissive.setHex(0xffffff); }
        else { mm.emissiveIntensity = 0.12; mm.emissive.setHex(0x222222); }
        mm.needsUpdate = true;
      }
    }
  }
  document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('on', +b.dataset.mood === i));
}

// ---------------------------------------------------------------- helpers
const grid = new THREE.GridHelper(24, 24, 0x445566, 0x223344);
grid.position.y = 0.02;
grid.visible = false;
scene.add(grid);

const CEIL_RE = /ceiling|fixture/i;
let ceilingHidden = false;
const partRows = [];   // { input, obj } kept in sync so toggles never lie
function setCeiling(hidden) {
  ceilingHidden = hidden;
  if (!modelRoot) return;
  modelRoot.traverse((o) => { if (CEIL_RE.test(o.name || '')) o.visible = !hidden; });
  for (const r of partRows) if (CEIL_RE.test(r.obj.name || '')) r.input.checked = !hidden;
  $('#tg-ceiling').classList.toggle('on', hidden);
  $('#tg-ceiling').textContent = hidden ? 'Show Ceiling' : 'Hide Ceiling';
}

let wire = false;
function setWireframe(on) {
  wire = on;
  if (!modelRoot) return;
  modelRoot.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach((mm) => { if (mm && 'wireframe' in mm) mm.wireframe = on; });
  });
}

// Wave 9 P0-4: Single source of truth Building-world -> Viewer-world transform
// Exact inverse of SHELL_POS=[0.888, 4.30, -7.00], SHELL_ROT_Y=-π/2:
//   x_v = z_bldg + 7.00, y_v = y_bldg - 4.30, z_v = 0.888 - x_bldg
const bldgToViewer = buildingToDesigner;

const PRESETS = [
  // Iso Cutaway frames BOTH the full building AND the entire grounded West Ground Pallet field (Job 503 P0).
  { name: 'Iso Cutaway', key: 'iso_cutaway', pos: [24.0, 22.0, 46.0], tgt: [6.0, -1.0, 16.0], ceil: true },
  // camera INSIDE the hall on the balcony side (+Z), looking at the glazing wall (-Z)
  { name: 'Stained-Glass Wall', key: 'stained_glass', pos: [0, 2.2, 3.8], tgt: [0, 2.5, -5.0], ceil: false },
  { name: 'Stage Diagonal', key: 'stage_diagonal', pos: [6.8, 2.2, 3.6], tgt: [-6.5, 1.6, -0.5], ceil: false },
  { name: 'Rear Reverse', key: 'rear_reverse', pos: [-6.8, 2.0, 0.6], tgt: [7.9, 2.2, 0], ceil: false },
  // Top-Down Architectural Cutaway — Jero's critique angle: full building + all 6 West pallets, zero clipping
  { name: 'Top-Down Plan', key: 'top_down', pos: [6.0, 56.0, 15.0], tgt: [6.0, -1.0, 15.0], ceil: true },
  // Job 809: tight Floor 2 Middle-Core plan — Grand Hall + West Locker Corridor + Front Stairs +
  // drinking fountain + 2 bathrooms + tiny East anteroom w/ dresser + dual Pool Hall doors.
  { name: 'Floor 2 Core Plan', key: 'floor2_core_plan', pos: [9.0, 32.0, 2.0], tgt: [9.0, 0.0, 2.0], ceil: true, mode: 'floor2' },
  // ---- Wave 9 unified bldgToViewer() hero cameras (ZERO stale 2.435 drift!)
  { name: 'Pearl St Facade', key: 'pearl_front', pos: bldgToViewer(0.0, 6.8, 34.0), tgt: bldgToViewer(0.0, 7.2, 15.0), ceil: null },
  { name: 'Pearl & 16th Corner', key: 'se_corner', pos: bldgToViewer(20.5, 10.5, 29.5), tgt: bldgToViewer(0.0, 6.8, 2.0), ceil: null },
  { name: 'Floor 2 Billiards', key: 'billiards', pos: bldgToViewer(20.0, 12.2, 22.0), tgt: bldgToViewer(0.0, 5.6, 11.3), ceil: null },
  { name: 'Billiards Photo Angle', key: 'billiards_photo', pos: bldgToViewer(-6.2, 6.05, 10.0), tgt: bldgToViewer(4.5, 5.45, 11.9), ceil: null },
  { name: 'Dollhouse Iso', key: 'dollhouse', pos: bldgToViewer(25.0, 18.5, 28.0), tgt: bldgToViewer(0.0, 6.8, 2.0), ceil: null },
  { name: '16th St Full Facade', key: 'east_16th', pos: bldgToViewer(36.0, 7.2, 0.0), tgt: bldgToViewer(7.5, 6.6, 0.0), ceil: null },
  { name: 'North Alley', key: 'north_alley', pos: bldgToViewer(3.5, 9.5, -39.0), tgt: bldgToViewer(-1.0, 7.8, -15.4), ceil: null },
  { name: '16th St Stained Glass', key: 'east_north_sg', pos: bldgToViewer(27.0, 6.8, -6.5), tgt: bldgToViewer(7.5, 6.6, -6.5), ceil: null },
  { name: 'NE Corner & Alley Tower', key: 'ne_alley', pos: bldgToViewer(19.0, 7.2, -32.0), tgt: bldgToViewer(-2.0, 6.8, -14.0), ceil: null },
  { name: 'Sky Lounge Interior', key: 'sky_lounge_photo', pos: bldgToViewer(5.8, 9.75, 4.2), tgt: bldgToViewer(1.8, 9.45, 13.5), ceil: null, mode: 'full' },
  { name: 'Pearl St Storefront', key: 'pearl_storefront', pos: bldgToViewer(-3.0, 1.85, 25.4), tgt: bldgToViewer(0.0, 1.75, 14.0), ceil: null },
  { name: 'Pediment & IO 1899 OF', key: 'pediment_closeup', pos: bldgToViewer(-1.4, 13.7, 22.6), tgt: bldgToViewer(0.0, 14.62, 15.4), ceil: null },
  // ---- Wave 5 / Wave 9 unobstructed cutaway views for nested interiors
  { name: 'F3 Kitchen & West Nooks', key: 'f3_kitchen_west_nooks', pos: bldgToViewer(-12.5, 15.5, 14.5), tgt: bldgToViewer(-2.5, 9.2, 10.5), ceil: null, mode: 'floor3' },
  { name: 'Wrap Staircase & F2 Baths', key: 'wrap_staircase_f2_baths', pos: bldgToViewer(-13.5, 14.2, 11.5), tgt: bldgToViewer(-1.0, 5.4, 4.2), ceil: null, mode: 'floor2' },
  // ---- Wave 5 QA cameras: West Ground Pallet field + Giant North Sundance Calendar wall
  { name: 'West Pallets Overview', key: 'west_pallets', pos: [6.0, 18.0, 42.0], tgt: [6.0, -4.1, 23.5], ceil: null },
  { name: 'North Sundance Calendar', key: 'north_calendar', pos: [6.0, 10.5, 14.0], tgt: [-22.5, 9.5, 2.4], ceil: null },
  // ---- Job 703: Jero critique cameras (great-hall height / stepped cove visibility)
  { name: 'Jero Critique Cutaway', key: 'jero_critique_cutaway', pos: [12.0, 17.5, 29.0], tgt: [2.5, 4.5, -1.5], fov: 46, ceil: null, mode: 'floor3' },
  // Job 806: frames the FULL 43.3 ft width + smooth plaster cove + recessed balcony +
  // pleated curtain + stained glass + 0.22 m checkered tiles.
  { name: 'Great Hall Cove Interior', key: 'great_hall_cove_interior', pos: [5.8, 3.6, 4.2], tgt: [-3.5, 3.4, -2.0], fov: 74, ceil: null, mode: 'full' },
];
function applyPreset(i) {
  const p = PRESETS[i];
  if (!p) return;
  // Job 503B fix: ANY manual camera jump cleanly switches to Free Explore so the rail
  // never fights ?camera= / preset buttons / quick jumps.
  if (navMode !== 'free') setNavMode('free');
  camKey = p.key;
  const fovWant = typeof p.fov === 'number' ? p.fov : 58;   // Wave 12 P4: exterior hero default
  if (Math.abs(camera.fov - fovWant) > 0.05) { camera.fov = fovWant; camera.updateProjectionMatrix(); }
  camera.position.set(...p.pos);
  controls.target.set(...p.tgt);
  if (p.mode) applyMode(p.mode);                   // Job 703: preset-driven cutaway mode (camKey set first)
  if (typeof p.ceil === 'boolean') setCeiling(p.ceil);
  updateCeilingPolicy();
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', +b.dataset.preset === i));
}

// ---------------------------------------------------------------- textures (graceful fallback)
const TEX = { pane: [], banner: null, floor: null, tile: null, wainscot: null };
async function manifest() {
  try {
    const r = await fetch(new URL('./model_manifest.json', import.meta.url), { cache: 'no-cache' });
    if (!r.ok) return { models: [], textures: [] };
    return await r.json();
  } catch { return { models: [], textures: [] }; }
}
const MAN = await manifest();
const TEXSET = new Set(MAN.textures || []);
const MODELSET = new Set(MAN.models || []);

function loadTex(url) {
  return new Promise((res) => {
    new THREE.TextureLoader().load(url, (t) => res(t), undefined, () => res(null));
  });
}
async function loadTextures() {
  const want = ['./textures/stained_glass_1.png', './textures/stained_glass_2.png',
    './textures/stained_glass_3.png', './textures/stained_glass_4.png'];
  for (const u of want) if (TEXSET.has(u)) TEX.pane.push(await loadTex(u));
  if (TEXSET.has('./textures/lodge_banner.png')) TEX.banner = await loadTex('./textures/lodge_banner.png');
  if (TEXSET.has('./textures/hardwood_floor.png')) TEX.floor = await loadTex('./textures/hardwood_floor.png');
  if (TEXSET.has('./textures/checkered_tile.png')) TEX.tile = await loadTex('./textures/checkered_tile.png');
  TEX.wainscot = await loadTex(new URL('./textures/wainscot_wood.png', import.meta.url).href);
  for (const t of [...TEX.pane, TEX.banner, TEX.floor, TEX.tile, TEX.wainscot].filter(Boolean)) t.colorSpace = THREE.SRGBColorSpace;
}

// Planar UVs straight off a geometry's bounding box (Sculta GLBs ship no usable UVs).
// flipY=true textures: v=0 bottom, v=1 top → v maps minY→maxY directly.
// NOTE: BufferAttribute has no getComponent(); use per-axis accessors.
const AX_GET = [(i, p) => p.getX(i), (i, p) => p.getY(i), (i, p) => p.getZ(i)];
function planarUVBox(geometry, axisU, axisV, mesh = null) {
  if (mesh && geometry.index) geometry = mesh.geometry = geometry.toNonIndexed();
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

// Crisp box/triplanar metric UVs driven by PER-TRIANGLE face normals (dominant |nx| ->
// (z,y)/tile; dominant |ny| -> (x,z)/tile; dominant |nz| -> (x,y)/tile) so brick & stone
// courses stay crisp and horizontal on ALL 4 facades & parapet. NOTE: BufferAttribute has
// NO getComponent — use getX/getY/getZ only.
function boxProjectUV(mesh, tileU, tileV = tileU) {
  let g = mesh.geometry;
  if (!g?.attributes?.position) return;
  if (g.index) g = mesh.geometry = g.toNonIndexed();   // ALWAYS de-index first: per-triangle UVs, no shared-vertex stretch
  g.computeVertexNormals();
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
  for (let t = 0; t + 2 < pos.count; t += 3) {
    a.fromBufferAttribute(pos, t); b.fromBufferAttribute(pos, t + 1); c.fromBufferAttribute(pos, t + 2);
    ab.subVectors(b, a); ac.subVectors(c, a); n.crossVectors(ab, ac);
    const nx = Math.abs(n.x), ny = Math.abs(n.y), nz = Math.abs(n.z);
    for (let k = t; k < t + 3; k++) {
      let u, v;
      if (nx >= ny && nx >= nz)      { u = pos.getZ(k) / tileU; v = pos.getY(k) / tileV; }
      else if (ny >= nz)             { u = pos.getX(k) / tileU; v = pos.getZ(k) / tileV; }
      else                           { u = pos.getX(k) / tileU; v = pos.getY(k) / tileV; }
      uv[k * 2] = u; uv[k * 2 + 1] = v;
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  for (const mm of mats) {
    if (mm?.map) { mm.map.wrapS = mm.map.wrapT = THREE.RepeatWrapping; mm.map.needsUpdate = true; }
  }
}

// Explicit-axis planar UVs (de-indexed first) across the geometry bbox.
function planarUVAxis(mesh, uAxis, vAxis) {
  let g = mesh.geometry;
  if (!g?.attributes?.position) return;
  if (g.index) g = mesh.geometry = g.toNonIndexed();
  g.computeBoundingBox();
  const bb = g.boundingBox, pos = g.attributes.position;
  const mins = [bb.min.x, bb.min.y, bb.min.z];
  const ext = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z];
  const su = ext[uAxis] || 1, sv = ext[vAxis] || 1;
  const gu = AX_GET[uAxis], gv = AX_GET[vAxis];
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (gu(i, pos) - mins[uAxis]) / su;
    uv[i * 2 + 1] = (gv(i, pos) - mins[vAxis]) / sv;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// 0..1 planar UVs across the mesh's thinnest axis pair (fascia / plaque / blade sign faces).
function autoPlanarUV(mesh) {
  const g0 = mesh.geometry;
  if (!g0?.attributes?.position) return;
  g0.computeBoundingBox();
  const e = g0.boundingBox;
  const ext = [e.max.x - e.min.x, e.max.y - e.min.y, e.max.z - e.min.z];
  const nAxis = ext.indexOf(Math.min(...ext));                 // thinnest axis = face normal
  const [uA, vA] = [0, 1, 2].filter((a) => a !== nAxis);
  planarUVAxis(mesh, uA, vA);
}
// Fresh-white PBR material so WebGPU compiles the UV shader cleanly and never
// multiplies real artwork by Sculta tint colors.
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
      if ('roughness' in mm) mm.roughness = Math.min(mm.roughness ?? 0.55, 0.55);
    }
  });
}

function applyShellTextures() {
  if (!modelRoot) return;
  // 1) stained-glass panes: planar XY UVs + real cropped texture + emissive map
  const panes = [];
  modelRoot.traverse((o) => {
    const mPane = /^window_pane_glass_(\d+)/i.exec(o.name || '');
    if (!o.isMesh || !mPane) return;          // stage windows keep frosted clear glass
    planarUVBox(o.geometry, 0, 1, o);         // u ← X, v ← Y (arch plane faces ±Z)
    const tex = TEX.pane[(+mPane[1] - 1 + TEX.pane.length) % Math.max(TEX.pane.length, 1)] || null;
    if (tex) {
      o.material = texturedMat(tex, {
        roughness: 0.25, side: THREE.DoubleSide,
        extra: { emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.55 },
      });
    } else {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const mm of mats) if (mm) { mm.color.set(0xffffff); mm.needsUpdate = true; }
    }
    panes.push(o);
  });
  paneMeshes = panes.length ? panes : null;
  // 2) lodge banner plane INSIDE banner_frame's world bbox — Wave 9: brightened silk banner + dark walnut frame
  if (TEX.banner) {
    const bm = new THREE.MeshStandardMaterial({
      map: TEX.banner, emissiveMap: TEX.banner, emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.26, roughness: 0.72, side: THREE.DoubleSide,
    });
    const bp = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.66), bm);
    const frame = modelRoot && modelRoot.getObjectByName('banner_frame');
    if (frame) {
      frame.traverse((m) => {
        if (m.isMesh && m.material) {
          m.material = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.52, metalness: 0.04 });
        }
      });
      frame.updateWorldMatrix(true, false);
      const fb = new THREE.Box3().setFromObject(frame);
      const fc = fb.getCenter(new THREE.Vector3());
      bp.position.set(fc.x, fc.y, fc.z + 0.008);   // flush toward +Z (room-facing)
    } else {
      bp.position.set(0, 3.40, -4.725);            // graceful fallback
    }
    bp.name = 'lodge_banner_plane';
    bannerPlane = bp;
    scene.add(bp);
  }
  // Wave 9: Warm recessed balcony alcove point lights (3 open dark-walnut bays per 9da8fc33 / c79df896)
  if (!modelRoot.getObjectByName('balcony_alcove_lights')) {
    const bg = new THREE.Group();
    bg.name = 'balcony_alcove_lights';
    for (const bx of [-3.6, 0.0, 3.6]) {
      const pl = new THREE.PointLight(0xffdca8, 11, 10, 1.6);   // Wave 10: calmed — zero glare hotspots
      pl.position.set(bx, 5.45, 7.15);             // inside recessed alcove (+Z shell = -Y sculta)
      bg.add(pl);
    }
    modelRoot.add(bg);
  }
  // 3) hardwood floor: warm honey-amber oak (Jero Addendum #3 matching 81880413) + aged burgundy/cream 0.22 m checker
  modelRoot.traverse((o) => {
    if (/^floor_main/i.test(o.name || '') && TEX.floor) {
      o.material = texturedMat(TEX.floor, { roughness: 0.48, extra: { color: new THREE.Color(0xd8a26a) } });
      worldXZUV(o, 2.0);
    }
    if (/^step_up_gold_trim_/i.test(o.name || '')) {
      o.material = new THREE.MeshStandardMaterial({ color: 0xd4ab3d, roughness: 0.26, metalness: 0.88 });
    } else if (/^step_up_top_/i.test(o.name || '') && TEX.tile) {
      TEX.tile.wrapS = TEX.tile.wrapT = THREE.RepeatWrapping;
      TEX.tile.needsUpdate = true;
      o.material = texturedMat(TEX.tile, { roughness: 0.56 });
      // Wave 14: worn 1899 checkered tile STRICTLY on horizontal top surfaces (step_up_top_*);
      // 8x8 tile sheet @ 1.76 m repeat => crisp 0.22 m x 0.22 m square tiles on XZ tops.
      worldXZUV(o, 1.76);
    } else if (/^step_up_riser_/i.test(o.name || '')) {
      o.material = new THREE.MeshStandardMaterial({ color: 0x3b2313, roughness: 0.42, metalness: 0.04 });
    } else if (/^wainscot_/i.test(o.name || '') && TEX.wainscot) {
      TEX.wainscot.wrapS = TEX.wainscot.wrapT = THREE.RepeatWrapping;
      TEX.wainscot.needsUpdate = true;
      o.material = texturedMat(TEX.wainscot, { roughness: 0.36, metalness: 0.04 });
      boxProjectUV(o, 1.2);
    }
  });
  applyMood(currentMood);
}

// ================================================================ Wave 4 · Unified 1899 Building
// Photorealistic standalone WebGPU build: odd_fellows_exterior.glb at identity + billiards_room.glb
// nested TRUE 1:1 @ [0,4.25,11.355] + grounded Pearl St & 16th St sidewalk context, mounted with
// the EXACT inverse of SHELL_POS=[0.888,4.30,-7.00] / SHELL_ROT_Y=-π/2 so shell.glb stays at
// identity [0,0,0] and ALL layout presets / drag-rotate-resize / Gate G5 remain 100% intact.
const BUILDING_STATS = { exterior_loaded: false, shell_nested: false, billiards_nested: false, sky_lounge_nested: false,
  wrap_staircase_nested: false, f2_baths_nested: false, f3_kitchen_nested: false, f1_lobby_nested: false, mode: 'floor3', errors: [] };
window.__VIEWER_BUILDING__ = BUILDING_STATS;
let unifiedBuildingGroup = null, exteriorRoot = null, billiardsRoot = null, skyLoungeRoot = null;
let wrapStaircaseRoot = null, floor2BathsRoot = null, floor3KitchenRoot = null, westCorridorRoot = null, f1LobbyRoot = null;
let billiardsApi = null, skyLoungeApi = null, xrayCtlExt = null;
let viewCut = null;                       // Wave 12 A5: dynamic camera-angle facade cutaway controller
let currentMode = 'floor3', daylightOn = false, camKey = null;
let railTau = 0, railTauTarget = 0, railPlaying = false;
// Wave 12 Lane B: arc-length fraction where the tour steps OUT onto Pearl St & turns West
// around the SW corner — West Staging Pallets reveal cleanly from here (hidden at tau=0!).
// Re-computed precisely once the Wave-12 WALK curve is built (see YARD_REVEAL_U assignment).
let YARD_REVEAL_U = 0.92;
// ---- Wave 12 Lane B hoisted state (boot-order safe: referenced by early handlers) ----
let tourSpeed = 1;            // Scroll Walk speed multiplier 0.25..3.0 (presets 0.5/1/1.5/2/3)
let freeSpeed = 7;            // Free Explore WASD/Arrow-free fly speed m/s (Creep 1.5 · Walk 3.5 · Brisk 7 · Fast 14)
let fovManual = false;        // user owns the live FOV slider (50..110°)
let userFov = 76;             // last manual FOV / Free-Explore default
let savedRailTau = 0;         // tour interrupt/resume memory (↩ Resume Tour pill)
let savedWasPlaying = false;
let savedRailValid = false;
let elevHold = 0;             // ▲/▼ HUD hold direction (-1 / 0 / +1)
let wallCol = null;           // Wave 12 P3 architectural wall-collision controller
// Addendum 6 Undo/Redo stacks (50 steps) + Addendum 8 tape root — hoisted for boot-order safety.
const histUndo = [], histRedo = [];
let histRestoring = false;
const HIST_MAX = 50;
let tapesRoot = null;
let bannerPlane = null;
// Lodge banner shows in every mode where Grand Hall shell is visible; door buffers follow the active cutaway.
function syncOverlayVisibility() {
  if (bannerPlane) bannerPlane.visible = roomsVis(currentMode).shell;
  for (const z of zoneMeshes) z.mesh.visible = adaOn && (currentMode === 'floor3' || (currentMode === 'floor2' && !z.def.y));
}

function applyDaylight(on) {
  daylightOn = on;
  renderer.toneMapping = on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = 1.12;
  extSun.intensity = on ? 3.1 : 0;
  skyFill.intensity = on ? 0.95 : 0;
  sidewalkBounce.intensity = on ? 0.7 : 0;
  // crisp Colorado daylight sky (NEVER a floating backdrop plane — horizon is real geometry)
  scene.background = new THREE.Color(on ? 0xd8e9fb : MOODS[currentMood].bg);
}

// Job 806: the 1899 plaster cove is a SMOOTH sweeping surface — never ribbed flat facets.
// Preserve existing smooth normals; only compute them when the GLB ships without any.
function ensureSmoothCove(cove) {
  if (!cove || cove.userData.smoothed) return;
  cove.userData.smoothed = true;
  cove.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    if (g && !g.attributes.normal) g.computeVertexNormals();
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) if (m) { m.flatShading = false; m.needsUpdate = true; }
  });
}

function updateCeilingPolicy() {
  const rv = roomsVis(currentMode);
  if (modelRoot) {
    ensureSmoothCove(modelRoot.getObjectByName('ceiling_cove'));
    makeShellCeilingToggle(modelRoot)(rv.hideCeilings);
    // Job 703: floor cutaways hide ceiling_flat + ALL fixtures but KEEP the layered/stepped
    // octagonal ceiling_cove visible so it reads flush up to the exterior roofline. Top-Down
    // hides the cove too so the dance-floor plan stays unobstructed.
    if (rv.hideCeilings) {
      const hideCove = camKey === 'top_down' || currentMode === 'floor2';
      const grp = modelRoot.getObjectByName('ceiling');
      if (grp) grp.visible = !hideCove;
      const flat = modelRoot.getObjectByName('ceiling_flat');
      if (flat) flat.visible = false;
      const cove = modelRoot.getObjectByName('ceiling_cove');
      if (cove) { cove.visible = !hideCove; ensureSmoothCove(cove); }
      modelRoot.traverse((o) => { if (/(^|\/)fixture/i.test(o.name || '')) o.visible = false; });
      // In Floor 2 cutaway, also hide the 3rd-floor-level recessed balcony gallery/alcove so Floor 2 reads clearly
      for (const bname of ['balcony_gallery', 'balc_alcove', 'balc_south_landing_floor', 'gallery_panels']) {
        const bn = modelRoot.getObjectByName(bname);
        if (bn) bn.visible = currentMode !== 'floor2';
      }
    } else {
      for (const bname of ['balcony_gallery', 'balc_alcove', 'balc_south_landing_floor', 'gallery_panels']) {
        const bn = modelRoot.getObjectByName(bname);
        if (bn) bn.visible = true;
      }
    }
  }
  if (billiardsApi) {
    const showBilliardsCeiling = currentMode === 'floor2' && camKey === 'billiards_photo';
    billiardsApi.setCeilingHidden(rv.hideCeilings && !showBilliardsCeiling);
  }
  if (skyLoungeApi) {
    skyLoungeApi.setCeilingHidden(rv.hideCeilings);
  }
  // Job 503B fix: Wave-5 nested interiors also drop their ceilings in cutaway modes so the
  // Floor-3 Catering Kitchen & Green Rooms / F2 Baths / West Corridor read cleanly from Top-Down.
  floor3KitchenRoot?.traverse((o) => { if (/ceiling/i.test(o.name || '')) o.visible = !rv.hideCeilings; });
  floor2BathsRoot?.traverse((o) => { if (/ceiling/i.test(o.name || '')) o.visible = !rv.hideCeilings; });
  westCorridorRoot?.traverse((o) => { if (/ceiling/i.test(o.name || '')) o.visible = !rv.hideCeilings; });
  // Wave 10: the F1 lobby plaster ceiling (lobby_ceiling_plaster) drops in cutaway modes too.
  f1LobbyRoot?.traverse((o) => { if (/ceil/i.test(o.name || '')) o.visible = !rv.hideCeilings; });
}

// Grounded street context ONLY (sidewalk level) — permanent no-floating-billboards rule.
function makeGroundCanvas(kind) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 512;
  const g = cv.getContext('2d');
  if (kind === 'concrete') {
    g.fillStyle = '#b7b1a4'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(120,114,102,.18)' : 'rgba(214,209,197,.16)';
      g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, Math.random() * 2.2 + 0.4, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(90,86,78,.55)'; g.lineWidth = 3;               // expansion joints
    for (const p of [0, 128, 256, 384, 512]) {
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 512); g.stroke();
      g.beginPath(); g.moveTo(0, p); g.lineTo(512, p); g.stroke();
    }
  } else {
    g.fillStyle = '#3c4046'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3200; i++) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(28,30,34,.35)' : 'rgba(96,100,108,.22)';
      g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, Math.random() * 1.8 + 0.3, 0, 7); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function buildSidewalkContext() {
  const grp = new THREE.Group();
  grp.name = 'pearl_16th_street_context';
  const concrete = makeGroundCanvas('concrete');
  const asphalt = makeGroundCanvas('asphalt');
  // Wave 12 Polish Item 18 · THICK 3D SLABS, never paper-thin coplanar planes:
  // concrete sidewalk/apron 0.16 m thick (top y_bldg -0.01) + dark asphalt roadbed
  // 0.28 m thick (top y_bldg -0.15) → a real 14 cm curb step & ZERO Z-fighting at any altitude.
  const mk = (x0, x1, z0, z1, tex, tileM, topLocal, thick) => {
    const tt = tex.clone();
    tt.repeat.set((x1 - x0) / tileM, (z1 - z0) / tileM);
    tt.needsUpdate = true;
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(x1 - x0, thick, z1 - z0),
      new THREE.MeshStandardMaterial({ map: tt, roughness: 0.96, metalness: 0 }));
    m.position.set((x0 + x1) / 2, topLocal - thick / 2, (z0 + z1) / 2);   // top face flush at topLocal
    grp.add(m);
  };
  // warm concrete sidewalk apron wrapping the 1899 footprint (extended north over the
  // NW Rear Brick Elevator Tower @ Z=-22.4 & NE Annex @ Z=-18.6)
  mk(-12.6, 10.5, -26, 17.8, concrete, 6, -0.01, 0.16);
  // subtle dark asphalt roadbeds BELOW the sidewalk top: Pearl St South band (Z > 17.8)
  // + 16th St East band (X > 10.5) — real 14 cm vertical curb step, zero coplanar faces.
  mk(-26, 26, 17.8, 30, asphalt, 7, -0.15, 0.28);
  mk(10.5, 26, -26, 17.8, asphalt, 7, -0.15, 0.28);
  return grp;
}

// Photorealistic exterior PBR pass — NO flat solid massing. All 13 texture families from
// ./textures/ (subpath-safe relative URLs) with metric box-projected UVs.
async function applyExteriorPBR(root) {
  const cache = {};
  const need = async (name) => (cache[name] !== undefined ? cache[name] : (cache[name] = await loadTexShared(texURL(name))));
  const srgb = async (name) => { const t = await need(name); if (t) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const each = (re, fn) => root.traverse((o) => { if (o.isMesh && re.test(o.name || '')) fn(o); });
  const std = (o) => new THREE.MeshStandardMaterial(o);

  const rep = (t) => { if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; } return t; };
  const brickA = rep(await srgb('ext_brick_albedo.png')), brickB = rep(await need('ext_brick_bump.png'));
  const sandA = rep(await srgb('ext_sandstone_albedo.png')), sandB = rep(await need('ext_sandstone_bump.png'));
  const pilA = rep(await srgb('ext_stone_pilaster.png')), pilB = rep(await need('ext_stone_pilaster_bump.png'));
  const corA = rep(await srgb('ext_cornice_frieze.png')), corB = rep(await need('ext_cornice_bump.png'));
  const fasA = rep(await srgb('ext_storefront_fascia.png')), fasB = rep(await need('ext_storefront_fascia_bump.png'));
  const glzA = rep(await srgb('ext_storefront_glass.png'));
  const plqA = await srgb('ext_pediment_plaque.png'), plqB = await need('ext_pediment_plaque_bump.png');
  const crstA = await srgb('ext_pediment_crest.png'), crstB = await need('ext_pediment_crest_bump.png');
  for (const t of [plqA, plqB, crstA, crstB]) { if (t) { t.anisotropy = 8; t.needsUpdate = true; } }
  const bladeA = rep(await srgb('ext_blade_sign.png'));
  const hipA = rep(await srgb('ext_roof_hip.png')), memA = rep(await srgb('ext_roof_membrane.png'));

  // brick walls + parapet pediment + dentils + piers/chimney/annex/tower/oculus frames: world-aligned 1899 pressed red brick
  each(/^(wall_brick_|brick_parapet_pediment$|pediment_dentil_|brick_divider_pier$|chimney_north$|annex_ne_brick$|rear_tower_f[123]$|oculus_frame_)/, (o) => {
    boxProjectUV(o, 2.4);
    o.material = std({ map: brickA, bumpMap: brickB, bumpScale: 0.032, roughness: 0.85, metalness: 0.02 });
  });
  // Wave 12 Addendum 9 · LIGHT CHISELED COLORADO SANDSTONE: bright warm buff-peach / pale salmon-tan
  // (0xf4e4d6 — clearly lighter & brighter than the red brick!) on ext_stone_pilaster.png + deep
  // pitch-face ext_stone_pilaster_bump.png @ bumpScale 0.085, roughness 0.84, metalness 0.02,
  // box-projected UVs matching ~0.32 m stone courses (calibrated to sunlit CleanShot 2.53.14/2.57.12).
  each(/^(f3_arch_voussoir_|ea_arch_voussoir_|sg_voussoir_|oculus_key_|water_table_east_|belt_course_east_|sill_band_|lintel_band_|iof_plaque_frame$|pediment_finial_)/, (o) => {
    boxProjectUV(o, 0.32);
    o.material = std({ map: pilA, color: 0xf4e4d6, bumpMap: pilB, bumpScale: 0.085, roughness: 0.84, metalness: 0.02 });
  });
  // Carved Baroque terracotta scrolled pediment crest rectified directly from ext_04.jpg + high-relief bump
  each(/^pediment_baroque_crest$/, (o) => {
    let g = o.geometry;
    if (g.index) g = o.geometry = g.toNonIndexed();
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = THREE.MathUtils.clamp((pos.getX(i) + 2.40) / 4.80, 0, 1);
      uv[i * 2 + 1] = THREE.MathUtils.clamp((pos.getY(i) - 14.88) / 0.77, 0, 1);
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    o.material = std({ map: crstA, bumpMap: crstB, bumpScale: 0.06, roughness: 0.82, metalness: 0.02 });
  });
  // rusticated stone piers, pilasters & recessed storefront stone bulkhead curbs —
  // Wave 12 Addendum 9: same light buff-peach Colorado sandstone recipe as the trim bands.
  each(/^(stone_pilaster_|stone_pier_|storefront_curb_|se_bay_curb$)/, (o) => {
    boxProjectUV(o, 0.32);
    o.material = std({ map: pilA, color: 0xf4e4d6, bumpMap: pilB, bumpScale: 0.085, roughness: 0.84, metalness: 0.02 });
  });
  // classical pressed-metal cornice + floral-swag frieze: exact vertical V=(y-12.40)/1.25 so dentils sit cleanly above swags
  each(/^classical_cornice$/, (o) => {
    let g = o.geometry;
    if (g.index) g = o.geometry = g.toNonIndexed();
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
    for (let t = 0; t + 2 < pos.count; t += 3) {
      a.fromBufferAttribute(pos, t); b.fromBufferAttribute(pos, t + 1); c.fromBufferAttribute(pos, t + 2);
      ab.subVectors(b, a); ac.subVectors(c, a); n.crossVectors(ab, ac).normalize();
      const ax = Math.abs(n.x), az = Math.abs(n.z);
      for (let k = t; k < t + 3; k++) {
        const uCoord = ax >= az ? pos.getZ(k) : pos.getX(k);
        uv[k * 2] = uCoord / 3.2;
        uv[k * 2 + 1] = THREE.MathUtils.clamp((pos.getY(k) - 12.40) / 1.25, 0, 1);
      }
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    o.material = std({ map: corA, color: 0xf4eee0, bumpMap: corB, bumpScale: 0.04, roughness: 0.78, metalness: 0.04 });
  });
  // storefront fascia: real rectified warm-cream molded fascia + raised triangular-2 "2nd STREET" signage
  each(/^storefront_fascia$/, (o) => {
    let g = o.geometry;
    if (g.index) g = o.geometry = g.toNonIndexed();
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
    for (let t = 0; t + 2 < pos.count; t += 3) {
      a.fromBufferAttribute(pos, t); b.fromBufferAttribute(pos, t + 1); c.fromBufferAttribute(pos, t + 2);
      ab.subVectors(b, a); ac.subVectors(c, a); n.crossVectors(ab, ac).normalize();
      const front = n.z > 0.5;                                // Pearl St facing
      for (let k = t; k < t + 3; k++) {
        const u = THREE.MathUtils.clamp((pos.getX(k) + 7.93) / 15.86, 0, 1);
        const v = THREE.MathUtils.clamp((pos.getY(k) - 3.10) / 1.15, 0, 1);
        uv[k * 2] = front ? u : 0.05;
        uv[k * 2 + 1] = v;
      }
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    o.material = std({ map: fasA, bumpMap: fasB, bumpScale: 0.03, roughness: 0.56, metalness: 0.04 });
  });
  root.traverse((o) => { if (/^sign_strip/.test(o.name || '')) o.visible = false; });   // sign_strip_1/_2 never occlude the textured fascia
  // Rich glossy SKY-BLUE architectural window glass texture (Colorado cerulean sky
  // reflection gradient + subtle crisp diagonal specular sheen — unmistakable blue glass)
  function makeSkyBlueGlassTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.00, '#8ad0ff');   // crisp Colorado zenith sky reflection
    g.addColorStop(0.35, '#4ba3e3');   // glossy mid sky-blue glass
    g.addColorStop(0.72, '#2472b5');   // rich architectural cobalt-blue pane
    g.addColorStop(1.00, '#164b7d');   // deep glossy blue lower reflection
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // Subtle crisp diagonal daylight sky-glint across the pane
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(-0.55);
    const sheen = ctx.createLinearGradient(-140, 0, 140, 0);
    sheen.addColorStop(0.00, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.38, 'rgba(225,245,255,0.06)');
    sheen.addColorStop(0.48, 'rgba(235,248,255,0.28)');
    sheen.addColorStop(0.54, 'rgba(255,255,255,0.08)');
    sheen.addColorStop(0.68, 'rgba(225,245,255,0.16)');
    sheen.addColorStop(0.74, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-180, -220, 360, 440);
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }
  const skyBlueTex = makeSkyBlueGlassTex();

  // Warm tan/brown 1899 mosaic checkered tile texture for the deep recessed Pearl St vestibule floor
  function makeMosaicTileTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const n = 8, s = 256 / n;
    for (let r = 0; r < n; r++) {
      for (let col = 0; col < n; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#c9a87c' : '#7b5336';
        ctx.fillRect(col * s, r * s, s, s);
        ctx.strokeStyle = 'rgba(42,28,18,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(col * s + 1, r * s + 1, s - 2, s - 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }
  const mosaicTex = makeMosaicTileTex();

  // Pearl St dark-bronze storefront lintels, recessed soffits, frames, splayed vestibule walls & door leaves
  each(/^(storefront_lintel_|storefront_soffit_|storefront_frame_|se_bay_soffit$|se_bay_frame$|entrance_door_frame$|entrance_door_leaf_[lr]$|entrance_vestibule_soffit$|vestibule_splay_wall_[lr]$|vestibule_splay_door_[lr]$)/, (o) => {
    o.material = std({ color: 0x1b1e24, roughness: 0.30, metalness: 0.66 });
  });
  // Brushed stainless push bars & pull handles on center back double doors AND angled left/right splay doors
  each(/^(entrance_door_hardware_[lr]|vestibule_splay_bar_[lr])$/, (o) => {
    o.material = std({ color: 0xe4eaf2, roughness: 0.18, metalness: 0.90 });
  });
  each(/^entry_threshold$/, (o) => {
    boxProjectUV(o, 0.72);
    o.material = std({ map: mosaicTex, roughness: 0.56, metalness: 0.04 });
  });
  // Subtle warm soffit downlight inside the 2.20m-deep recessed Pearl St vestibule so angled doors & mosaic floor read crisply
  if (!root.getObjectByName('vestibule_soffit_light')) {
    const vl = new THREE.PointLight(0xffe6c2, 9.5, 7.0, 1.5);   // Wave 10: calmed soffit downlight
    vl.name = 'vestibule_soffit_light';
    vl.position.set(0, 2.72, 14.30);
    root.add(vl);
  }
  // Wave 9 P1-3: Realistic dark-charcoal reflective retail storefront glass (ZERO neon-blue emissive!)
  each(/^(storefront_pane_(left|right)_[1-3]|storefront_return_(left|right)|vestibule_splay_glass_(upper|lower)_[lr]|vestibule_splay_transom_[lr]|entrance_door_glass_(upper|lower)_[lr]|entrance_transom_glass|f1e_win_glass_se_[12]|f1e_win_glass_ne_[12]|annex_ne_window|oculus_glass_[1-4])$/, (o) => {
    o.material = std({
      color: 0x16202a, emissive: new THREE.Color(0x000000), emissiveIntensity: 0.0,
      transparent: true, opacity: 0.56, roughness: 0.06, metalness: 0.22, depthWrite: false, side: THREE.DoubleSide,
    });
  });
  // Unified warm-cream fascia palette matching Pearl St storefront_fascia (3.00.07 PM.jpg)
  each(/^(se_corner_fascia_return|ne_bay_fascia)$/, (o) => {
    o.material = std({ color: 0xd6ceb9, roughness: 0.64, metalness: 0.03 });
  });
  each(/^ne_corner_trim$/, (o) => {
    o.material = std({ color: 0xc8c2b4, roughness: 0.85, metalness: 0.02 });
  });
  each(/^annex_ne_fascia$/, (o) => {
    o.material = std({ color: 0x3b4d3e, roughness: 0.55, metalness: 0.25 });
  });
  each(/^(tower_bridge_f[123]|tower_entry_f1)$/, (o) => {
    o.material = std({ color: 0x2c3c32, roughness: 0.45, metalness: 0.2 });
  });
  // Recessed carved Lyons sandstone IO 1899 OF tablet rectified directly from ext_04.jpg + carved relief bump
  each(/^iof_plaque$/, (o) => {
    planarUVAxis(o, 0, 1);
    o.material = std({ map: plqA, bumpMap: plqB, bumpScale: 0.05, roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide });
  });
  const lettering = root.getObjectByName('iof_lettering');
  if (lettering) lettering.visible = false;               // 3D lettering would double-print over the plaque
  // blade sign: 0..1 on BOTH sides
  each(/^blade_sign_panel$/, (o) => {
    autoPlanarUV(o);
    o.material = std({ map: bladeA, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide });
  });
  // roofs
  each(/^roof_hip_north$/, (o) => {
    boxProjectUV(o, 3.0);
    o.material = std({ map: hipA, roughness: 0.88, metalness: 0.02 });
  });
  each(/^roof_flat_south$/, (o) => {
    boxProjectUV(o, 3.5);
    o.material = std({ map: memA, roughness: 0.92, metalness: 0.02 });
  });
  // continuous walkable 1899 oak decks (Floor 2 base slab + Floor 3 south deck)
  const hallWood = rep(await srgb('hardwood_floor.png'));
  each(/^(floor2_base_slab|floor3_south_deck)$/, (o) => {
    boxProjectUV(o, 2.4);
    o.material = std({
      map: hallWood, color: 0xe6cfa8, roughness: 0.44, metalness: 0.02,
    });
  });
  // 1) Wave 9 P1-3: Realistic translucent architectural window glass on upper floors (ZERO neon-blue emissive!)
  each(/^(f2_win_glass_[1-4]|fe_win_glass_[1-4]|f3_arch_glass_[1-4]|ea_arch_glass_[1-4]|na_arch_glass_[12]|rear_tower_win_[12]|skylight_glass)$/, (o) => {
    o.material = std({
      color: 0x3b4d5e, emissive: new THREE.Color(0x000000), emissiveIntensity: 0.0,
      transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.15, depthWrite: false,
      side: THREE.DoubleSide,
    });
  });
  // 2) Wave 9 P0-7: Monumental stained glass (East 16th St) mapped STRICTLY by world Z order!
  //    North-most Z=-11.55 -> stained_glass_1.png (All-Seeing Eye)
  //               Z=-8.52  -> stained_glass_2.png (Angel)
  //               Z=-5.48  -> stained_glass_3.png (Couple / Blue Globe)
  //    South-most Z=-2.45  -> stained_glass_4.png (Palm Tree)
  const sgNames = ['stained_glass_1.png', 'stained_glass_2.png', 'stained_glass_3.png', 'stained_glass_4.png'];
  const sgMeshes = [];
  root.traverse((o) => { if (o.isMesh && /^sg_glass_\d+$/.test(o.name || '')) sgMeshes.push(o); });
  // Sort ascending by local Z in exterior frame (North=-11.55 first, South=-2.45 last)
  sgMeshes.sort((a, b) => {
    a.geometry.computeBoundingBox(); b.geometry.computeBoundingBox();
    const za = (a.geometry.boundingBox.min.z + a.geometry.boundingBox.max.z) * 0.5;
    const zb = (b.geometry.boundingBox.min.z + b.geometry.boundingBox.max.z) * 0.5;
    return za - zb;
  });
  for (let i = 0; i < sgMeshes.length; i++) {
    const sg = sgMeshes[i];
    planarUVAxis(sg, 2, 1);                      // u <- Z (North=0 left from inside, South=1 right), v <- Y
    const tex = await srgb(sgNames[i % sgNames.length]);
    sg.material = std({
      map: tex, emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.78,
      transparent: false, roughness: 0.28, metalness: 0.0, side: THREE.DoubleSide,
    });
  }
}

// ---------------------------------------------------------------- Wave 10 Lane B · Animated 1543 Pearl St front doors
// The center glass double doors (entrance_door_leaf/glass_lower/glass_upper/hardware _l/_r)
// are reparented into hinge pivots on the OUTER jambs (bldg X=∓0.88, Z=13.22 — verified from
// the odd_fellows_exterior.glb leaf bboxes: leaf_l X[-0.88,-0.02], leaf_r X[0.02,0.88]) and
// swing smoothly INWARD (into the foyer, -Z) 0° -> ±82° driven by railTau:
//   smoothstep open [0.04, 0.10] · hold wide through 0.18 · gentle close [0.18, 0.24] ·
//   closed (0°) at STILL tau=0.00. updateEntranceDoors() runs inside applyRailPose()/setTau()
//   so headless audits see the doors WIDE OPEN at tau 0.10..0.18 immediately.
const entranceDoors = { left: null, right: null };
function setupEntranceDoorHinges() {
  if (!exteriorRoot || entranceDoors.left) return;
  const HINGE_L = new THREE.Vector3(-0.88, 0, 13.22);
  const HINGE_R = new THREE.Vector3(0.88, 0, 13.22);
  const partsFor = (sfx) => ['entrance_door_leaf_' + sfx, 'entrance_door_glass_lower_' + sfx,
    'entrance_door_glass_upper_' + sfx, 'entrance_door_hardware_' + sfx]
    .map((n) => exteriorRoot.getObjectByName(n)).filter(Boolean);
  // Geometry is baked in building frame with identity node transforms — shifting each part
  // by -hinge under a pivot AT the hinge keeps the world pose identical at rotation 0.
  const makePivot = (name, hinge, parts) => {
    if (!parts.length) return null;
    const parent = parts[0].parent || exteriorRoot;   // capture BEFORE reparenting into the pivot
    const pivot = new THREE.Object3D();
    pivot.name = name;
    pivot.position.copy(hinge);
    for (const p of parts) { p.position.sub(hinge); pivot.add(p); }
    parent.add(pivot);
    return pivot;
  };
  entranceDoors.left = makePivot('entrance_door_hinge_l', HINGE_L, partsFor('l'));
  entranceDoors.right = makePivot('entrance_door_hinge_r', HINGE_R, partsFor('r'));
  BUILDING_STATS.front_doors_hinged = Boolean(entranceDoors.left && entranceDoors.right);
}
const DOOR_SMOOTH = (a, b, x) => { const k = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
// Wave 12 Lane B: PROXIMITY-driven animated 1543 Pearl St front double doors — they swing
// 0 -> ±82° whenever the camera approaches/passes/exits the vestibule (entry AND the final
// ground-floor exit to the West Staging Yard both re-open them smoothly). Headless setTau()
// audits still see the doors WIDE OPEN because the pose lands the camera right at the doors.
const DOOR_WORLD_POS = new THREE.Vector3(...bldgToViewer(0.0, 1.85, 13.22));
function updateEntranceDoors(_tau) {
  const d = camera.position.distanceTo(DOOR_WORLD_POS);
  const open = 1 - DOOR_SMOOTH(2.2, 5.5, d);          // 1 inside the vestibule · 0 far on Pearl St
  const angle = open * THREE.MathUtils.degToRad(82);
  if (entranceDoors.left) entranceDoors.left.rotation.y = angle;    // +82° swings the left leaf inward (-Z)
  if (entranceDoors.right) entranceDoors.right.rotation.y = -angle; // mirrored — right leaf inward too
}

// Wave 10 Lane B: kill blown-out white specular glare on interior plaster — every interior
// plaster/wall/cove surface gets roughness >= 0.90 & metalness <= 0.02 (Grand Hall South wall,
// Floor 2 hallway, lobby, stairwell lining). Wood floors, wainscot & glass are NEVER touched.
function softenInteriorPlaster() {
  const roots = [modelRoot, billiardsRoot, skyLoungeRoot, wrapStaircaseRoot, floor2BathsRoot,
    floor3KitchenRoot, westCorridorRoot, f1LobbyRoot].filter(Boolean);
  const NAME_RE = /^(wall_(?!brick)|partition_(?!.*wainscot)|stairwell_lining(?!.*wainscot)|\S*plaster\S*|ceiling|\S*cove\S*|entrance_vestibule_soffit$)/i;
  for (const root of roots) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      const n = o.name || '';
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m || !('roughness' in m)) continue;
        if (m.transparent && m.opacity < 0.9) continue;               // never touch glazing
        const col = m.color;
        const brightCream = !!col && col.r > 0.72 && col.g > 0.68 && col.b > 0.60
          && !m.map && !m.emissiveMap && !(m.emissiveIntensity > 0);
        if (!NAME_RE.test(n) && !brightCream) continue;
        m.roughness = Math.max(m.roughness ?? 0, 0.90);
        m.metalness = Math.min(m.metalness ?? 0, 0.02);
        m.needsUpdate = true;
      }
    });
  }
}

async function loadUnifiedBuilding() {
  try {
    const gltf = await loadGLB(EXTERIOR_REL, MAN);
    if (!gltf) { BUILDING_STATS.errors.push('exterior GLB unavailable'); publishStatsSafe(); return; }
    exteriorRoot = gltf.scene;
    exteriorRoot.name = 'odd_fellows_exterior';
    unifiedBuildingGroup = new THREE.Group();
    unifiedBuildingGroup.name = 'unified_building_1899';
    unifiedBuildingGroup.add(exteriorRoot);
    // grounded Pearl St & 16th St sidewalk/street context (horizontal planes ONLY)
    const ctx = buildSidewalkContext();
    ctx.userData.nestedRoom = true;                    // x-ray ghost skips context planes
    unifiedBuildingGroup.add(ctx);
    // F2 Billiards Room nested INSIDE the building at TRUE 1:1 scale (zero shrinking!)
    try {
      const bGltf = await loadGLB(BILLIARDS_REL, MAN);
      if (bGltf) {
        billiardsRoot = bGltf.scene;
        billiardsRoot.name = 'billiards_room_nested';
        billiardsRoot.userData.nestedRoom = true;
        billiardsRoot.position.set(...BILLIARDS_NEST.pos);
        billiardsRoot.rotation.y = BILLIARDS_NEST.rotY;
        billiardsRoot.scale.set(...BILLIARDS_NEST.scale);
        unifiedBuildingGroup.add(billiardsRoot);
        billiardsApi = await applyBilliardsFinishes(billiardsRoot, MAN);
        // Job 503 P0: kill duplicate inner glazing — the SINGLE glossy sky-blue exterior facade
        // glass serves both sides (IOOF seal decal stays visible on Pearl Window #2).
        hideDuplicateGlazing(billiardsRoot);
        // extra warm interior PointLights so the lounge reads warm through the F2 glass
        for (const [lx, lz] of [[-4.2, 0.4], [4.2, 0.4]]) {
          const pl = new THREE.PointLight(0xffe9c4, 10, 13, 1.6);
          pl.position.set(lx, 2.5, lz);
          billiardsRoot.add(pl);
        }
        BUILDING_STATS.billiards_nested = true;
      } else {
        BUILDING_STATS.errors.push('billiards_room.glb unavailable');
      }
      // F3 South Sky Lounge — real GLB replaces the duplicate Upper Pool Room clone
      try {
        const sGltf = await loadGLB(SKY_LOUNGE_REL, MAN);
        if (sGltf) {
          skyLoungeRoot = sGltf.scene;
          skyLoungeRoot.name = 'sky_lounge_3f_nested';
          skyLoungeRoot.userData.nestedRoom = true;
          skyLoungeRoot.position.set(...SKY_LOUNGE_NEST.pos);
          skyLoungeRoot.rotation.y = SKY_LOUNGE_NEST.rotY;
          skyLoungeRoot.scale.set(...SKY_LOUNGE_NEST.scale);
          unifiedBuildingGroup.add(skyLoungeRoot);
          skyLoungeApi = await applySkyLoungeFinishes(skyLoungeRoot, MAN);
          // Job 503 P0: hide duplicate inner arch panes (single exterior sg_glass serves both sides)
          hideDuplicateGlazing(skyLoungeRoot);
          BUILDING_STATS.sky_lounge_nested = true;
        } else {
          warn('sky_lounge.glb not landed yet (t2g pending) — Floor 3 South stays open deck');
        }
      } catch (e) { BUILDING_STATS.errors.push('sky lounge parse: ' + (e?.message || e)); }
    } catch (e) { BUILDING_STATS.errors.push('billiards parse: ' + (e?.message || e)); }
    // ---- Wave 5 (Job 503): nested interiors INSIDE exteriorRoot @ [0,0,0] rotY=0 scale=[1,1,1].
    // Every interior is required for support and obstacle checks.
    const mountWave5 = async (rel, name, statKey, warmLights) => {
      try {
        const g5 = await loadGLB(rel, MAN);
        if (!g5) throw Error('Missing interior ' + rel);
        const root = g5.scene;
        root.name = name;
        root.userData.nestedRoom = true;            // X-Ray keeps nested rooms SOLID in translucent brick
        root.position.set(0, 0, 0);
        root.rotation.y = 0;
        root.scale.set(1, 1, 1);
        exteriorRoot.add(root);
        for (const [lx, ly, lz] of warmLights) {
          const pl = new THREE.PointLight(0xffe9c4, 10, 14, 1.6);   // Wave 10: calmed interior wash
          pl.position.set(lx, ly, lz);
          root.add(pl);
        }
        BUILDING_STATS[statKey] = true;
        return root;
      } catch (e) { BUILDING_STATS.errors.push(name + ': ' + (e?.message || e)); return null; }
    };
    wrapStaircaseRoot = await mountWave5(WRAP_STAIRCASE_REL, 'wrap_staircase_nested', 'wrap_staircase_nested',
      [[0, 6.5, 0], [3.5, 3.0, 0], [-3.5, 9.5, 0]]);                       // stairwell warm glow
    floor2BathsRoot = await mountWave5(FLOOR2_BATHS_REL, 'floor2_west_bathrooms_nested', 'f2_baths_nested',
      [[-4.0, 2.4, 0], [4.0, 2.4, 0]]);                                     // F2 west bathrooms warm light
    floor3KitchenRoot = await mountWave5(FLOOR3_KITCHEN_REL, 'floor3_west_kitchen_nested', 'f3_kitchen_nested',
      [[-5.0, 2.6, 0], [0, 2.6, 2.5], [5.0, 2.6, 0], [0, 2.6, -2.5]]);      // kitchen / nooks warm light
    // Job 806 Wave 8B: West locker corridor + recessed balcony stair door.
    westCorridorRoot = await mountWave5(WEST_LOCKER_CORRIDOR_REL, 'west_locker_corridor_nested', 'west_corridor_nested',
      [[-6.5, 2.6, 0], [-6.5, 2.6, 5.0], [-6.5, 2.6, -5.0]]);               // corridor warm wash
    // Wave 10 Lane B: 1899 Floor 1 Entry Lobby (t2g) — graceful null-skip while pending.
    f1LobbyRoot = await mountWave5(FLOOR1_LOBBY_REL, 'floor1_entry_lobby_nested', 'f1_lobby_nested', []);
    if (f1LobbyRoot) {
      // 3 subtle warm entry-foyer sconce PointLights at the real sconce housings (east foyer
      // wall X≈+1.5, Z 9.0/10.6/12.2) — LOW intensity, zero glare on the plaster.
      [[1.30, 2.15, 12.2], [1.30, 2.15, 10.6], [1.30, 2.15, 9.0]].forEach(([sx, sy, sz], i) => {
        const pl = new THREE.PointLight(0xffe9c4, 4.5, 6.5, 1.8);
        pl.name = `f1_sconce_light_${i + 1}`;
        pl.position.set(sx, sy, sz);
        f1LobbyRoot.add(pl);
      });
    }
    // EXACT inverse of SHELL_POS=[0.888,4.30,-7.00] / SHELL_ROT_Y=-π/2 (Job 806 widened hall):
    // building-frame (0.888, 4.30, -7.00) → Shell (0,0,0) with 0.000 m error.
    unifiedBuildingGroup.position.set(...UNIFIED_INVERSE.pos);
    unifiedBuildingGroup.rotation.y = UNIFIED_INVERSE.rotY;
    scene.add(unifiedBuildingGroup);
    xrayCtlExt = makeXRayController(unifiedBuildingGroup);
    // Wave 12 Addendum 5: classify west/east/south/north facade buckets ONCE for the dynamic
    // view-angle All-Floor Cutaway ('full' mode NEVER cuts — all four brick walls stay solid).
    viewCut = makeViewAngleCutaway([exteriorRoot, billiardsRoot, skyLoungeRoot].filter(Boolean));
    await applyExteriorPBR(exteriorRoot);
    // Wave 12B: Re-enable frustum culling on exteriorRoot after UV projection so offscreen
    // masonry/trim never burns mobile fragment/vertex budget (qaProbeMesh stays unculled).
    exteriorRoot.traverse((o) => {
      if (o.isMesh && o.geometry) {
        o.geometry.computeBoundingSphere();
        o.geometry.computeBoundingBox();
        o.frustumCulled = true;
      }
    });
    setupEntranceDoorHinges();                       // Wave 10: hinge the front glass double doors
    softenInteriorPlaster();                         // Wave 10: roughness >= 0.90 plaster, zero glare
    unifiedBuildingGroup.updateWorldMatrix(true, true);
    const probe = new THREE.Vector3(...SHELL_POS).applyMatrix4(unifiedBuildingGroup.matrixWorld);
    BUILDING_STATS.transform_error_m = +probe.length().toFixed(4);
    // Job 503 P0 QA: world-space bbox of the ACTUAL building masonry (exteriorRoot only —
    // street context planes excluded) so verify_viewer.mjs can assert ZERO pallet intersection.
    if (exteriorRoot) {
      const bb = new THREE.Box3().setFromObject(exteriorRoot);
      if (Number.isFinite(bb.max.z)) {
        window.__VIEWER_BUILDING_BBOX__ = { min: bb.min.toArray().map((v) => +v.toFixed(3)), max: bb.max.toArray().map((v) => +v.toFixed(3)) };
        BUILDING_STATS.building_bbox_max_z = +bb.max.z.toFixed(3);
      }
    }
    BUILDING_STATS.exterior_loaded = true;
  } catch (e) {
    BUILDING_STATS.errors.push('exterior: ' + (e?.message || e));
  }
  publishStatsSafe();
}
function publishStatsSafe() { window.__VIEWER_BUILDING__ = BUILDING_STATS; }

const HERO_STREET_PRESETS = new Set([
  'pearl_front', 'se_corner', 'east_16th', 'north_alley', 'east_north_sg',
  'ne_alley', 'pearl_storefront', 'pediment_closeup',
]);
function applyFurnitureModeVisibility() {
  // Wave 12 Lane B: West Staging Pallets stay HIDDEN at the tau=0 hero landing & through the
  // whole indoor tour, then reveal cleanly in mode='full' the moment the camera exits onto the
  // Pearl St sidewalk and turns West around the SW corner toward the West Staging Yard.
  const hideYardForHero = (currentMode === 'full') && (
    (navMode === 'rail' && railTau < YARD_REVEAL_U) || HERO_STREET_PRESETS.has(camKey)
  );
  const showYard = !hideYardForHero;
  for (const p of PALLETS) { const m = scene.getObjectByName(`west_pallet_${p.id}`); if (m) m.visible = showYard; }
  const apron = scene.getObjectByName('west_lot_apron');
  if (apron) apron.visible = showYard;
  for (const it of furnitureRoot.children) {
    if (isYard(it)) { it.visible = showYard && !it.userData.hiddenYard; continue; }
    it.visible = currentMode !== 'floor2' || it.position.y < 3.4;
    for (const ring of warnRings) if (ring.userData.item===it.name) ring.visible=it.visible;
    if (selected===it && selRing) selRing.visible=it.visible;
  }
}

// 1-click floor cutaway modes: full | floor3 (DEFAULT) | floor2 | xray
function applyMode(mode) {
  currentMode = MODES.includes(mode) ? mode : 'floor3';
  const ev = exteriorVis(currentMode);
  const rv = roomsVis(currentMode);
  // Wave 12 Addendum 5: NO hardcoded west-cut anymore — every facade stays solid in 'full';
  // only the dynamic camera-angle All-Floor Cutaway ('floor3') slices camera-facing walls.
  setExteriorGroups(exteriorRoot, ev);
  const para = exteriorRoot?.getObjectByName('brick_parapet_pediment');
  if (para) para.visible = currentMode !== 'floor3' && ev.f3;       // keep West parapet bar off Staging Yard Row 1
  if (modelRoot) modelRoot.visible = rv.shell;                     // double-height F2 Grand Hall
  if (skyLoungeRoot) skyLoungeRoot.visible = rv.skyLounge;           // floor2 drops F3 Sky Lounge
  if (billiardsRoot) billiardsRoot.visible = rv.billiards;           // F2 Billiards visible in both cuts
  if (wrapStaircaseRoot) wrapStaircaseRoot.visible = rv.staircase;   // staircase solid in every cutaway
  if (floor2BathsRoot) floor2BathsRoot.visible = rv.f2Baths;         // F2 baths visible in both cuts
  if (floor3KitchenRoot) floor3KitchenRoot.visible = rv.f3Kitchen;   // floor2 hides F3 Kitchen/Rooms
  if (westCorridorRoot) westCorridorRoot.visible = rv.westCorridor;  // Job 806: solid in full/floor2/floor3/xray
  if (f1LobbyRoot) f1LobbyRoot.visible = rv.f1Lobby;                 // Wave 10: F1 Entry Lobby in every cutaway
  // Job 503 P0: Floor 3 cutaway slices the tall brick collar cleanly level with the interior
  // walls — hide pediment crest/dentils/finials, IOOF plaque frame & classical cornice.
  exteriorRoot?.traverse((o) => {
    const n = o.name || '';
    if (/^(pediment_|iof_plaque|classical_cornice)/.test(n)) o.visible = currentMode !== 'floor3';
  });
  updateCeilingPolicy();
  if (xrayCtlExt) xrayCtlExt.set(currentMode === 'xray');          // cached ghost-brick clones; clean restore
  applyFurnitureModeVisibility();
  syncOverlayVisibility();
  applyMood(currentMood);                                          // interior mood baseline
  applyDaylight(currentMode !== 'floor3');                         // Colorado daylight for building views
  if (viewCut) viewCut.update(camera, currentMode);               // Wave 12 A5: immediate cutaway sync
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === currentMode));
  BUILDING_STATS.mode = currentMode;
  publishStatsSafe();
}
document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => applyMode(b.dataset.mode)));

// Ghost-fly float-through-walls navigation — calm WASD/Arrow + Space/C, active ONLY when
// navMode === 'free' (Job 503B P0). The uncapped scroll teleport was removed upstream.
const ghostFly = attachGhostFly(camera, controls, renderer.domElement, {
  isItemSelected: () => !!selected,
  defaultOn: false,
  // Wave 12 Lane B P3: real 3D wall/slab/railing collision (0.28 m capsule, smooth slide,
  // 2.0 s push-through tolerance) resolved through the shared collision controller.
  resolveMove: (d, dt) => (wallCol && wallCol.enabled ? wallCol.resolveMove(d, dt) : d),
});
$('#tg-ghostfly').addEventListener('click', () => {
  walkPref = !walkPref;
  ghostFly.setEnabled(navMode === 'free' && walkPref);
  $('#tg-ghostfly').classList.toggle('on', walkPref);
  $('#tg-ghostfly').textContent = walkPref ? 'Ghost Fly: ON' : 'Ghost Fly: OFF';
});
document.querySelectorAll('[data-flyspeed]').forEach((b) => b.addEventListener('click', () => {
  ghostFly.setSpeed(+b.dataset.flyspeed);
  document.querySelectorAll('[data-flyspeed]').forEach((x) => x.classList.toggle('on', x === b));
}));

// ---------------------------------------------------------------- West Ground Staging Pallets (Job 503 Wave 5)
// 6 distinct labeled bright architectural ground pallet mats at GROUND LEVEL Y=-4.30 (mat tops
// -4.29, lot apron -4.325), X[-10.5,+22.3] Z[14.50,34.70] — 4.15 m clear WEST of the outermost
// west masonry & NW tower (Z=+10.35). ZERO building/tower intersection, ZERO floating.
const YARD_LINE = 13.5;              // items beyond this Z live on the West Ground Pallets
const YARD = { y: -4.30 };           // grounded pallet level (Jero stop-the-line: was Y=0 = Floor-2 elevation!)
const PALLETS = [
  { id: 1, label: 'PALLET 1 · PRODUCTION & STAGE RIGS',           accent: '#fbbf24', x0: -10.5, x1: 5.0,  z0: 14.50, z1: 20.50 },
  { id: 2, label: 'PALLET 2 · LIGHTING & DRAPERY',                accent: '#7dd3fc', x0: 6.8,  x1: 22.3, z0: 14.50, z1: 20.50 },
  { id: 3, label: 'PALLET 3 · MUSICAL INSTRUMENTS & BACKLINE',    accent: '#34d399', x0: -10.5, x1: 5.0,  z0: 22.00, z1: 27.60 },
  { id: 4, label: 'PALLET 4 · COSTUMES & THEATER / IMPROV PROPS', accent: '#a78bfa', x0: 6.8,  x1: 22.3, z0: 22.00, z1: 27.60 },
  { id: 5, label: 'PALLET 5 · EXPERIENCE BOOTHS & HOSPITALITY',   accent: '#fb7185', x0: -10.5, x1: 5.0,  z0: 29.10, z1: 34.70 },
  { id: 6, label: 'PALLET 6 · CAST, PERFORMERS & GUESTS (1:1)',   accent: '#2dd4bf', x0: 6.8,  x1: 22.3, z0: 29.10, z1: 34.70 },
];
const PALLET_BY_GROUP = { Resizable: 0, Sound: 0, Lights: 1, Instruments: 2, Props: 3, Booths: 4, Furniture: 4, People: 5 };
function palletForSku(sku) {
  if (sku === 'custom_prop_standee') return PALLETS[3];
  return PALLETS[PALLET_BY_GROUP[metaOf(sku)?.group || 'Furniture'] ?? 4];
}
const palletMid = (p) => [(p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2];

function buildPalletMat(p) {
  const W = p.x1 - p.x0, D = p.z1 - p.z0;
  // Wave 12B: 512px crisp pallet textures on mobile/tablet (~24 MB VRAM saved), 1536px on desktop.
  const cw = isMobilePerf() ? 512 : 1536, ch = Math.round((cw * D) / W);
  const px = cw / W, py = ch / D;
  const cv = document.createElement('canvas');
  cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d');
  g.fillStyle = '#c2cedc'; g.fillRect(0, 0, cw, ch);            // crisp architectural slate-gray mat
  g.strokeStyle = '#7c8ea6'; g.lineWidth = 2;                    // clearly visible 1 m grid
  for (let x = 0; x <= W; x++) { g.beginPath(); g.moveTo(x * px, 0); g.lineTo(x * px, ch); g.stroke(); }
  for (let z = 0; z <= D; z++) { g.beginPath(); g.moveTo(0, z * py); g.lineTo(cw, z * py); g.stroke(); }
  g.strokeStyle = '#334155'; g.lineWidth = 10;                    // crisp dark slate border
  g.strokeRect(5, 5, cw - 10, ch - 10);
  // distinct colored header bar at the top (building-facing edge) of each pad
  const hy0 = 0.18 * py, hy1 = 1.02 * py;
  g.fillStyle = '#1e293b';
  g.fillRect(24, hy0, cw - 48, hy1 - hy0);
  g.fillStyle = p.accent;
  g.font = 'bold 54px ui-monospace, Menlo, monospace';
  g.textBaseline = 'middle';
  g.fillText(p.label, 48, (hy0 + hy1) / 2 + 2);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, renderer.capabilities?.getMaxAnisotropy?.() || 8);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set((p.x0 + p.x1) / 2, -4.29, (p.z0 + p.z1) / 2);  // flat on the lot, 1 cm above apron
  pad.name = `west_pallet_${p.id}`;
  scene.add(pad);
}
function buildWestPallets() {
  // Wave 12 Polish Item 18 · non-overlapping 3D ground slabs (distinct top heights = zero
  // Z-fighting): the LOT APRON is trimmed STRICTLY to the West side of the building/sidewalk
  // (butt-joined at the sidewalk's West edge X=-12.6, never under the 16th St asphalt), and a
  // raised staging deck carries the 6-pallet field with its top 1 cm under the pallet pads.
  const mkSlab = (x0, x1, z0, z1, top, thick, name) => {
    const tt = makeGroundCanvas('concrete').clone();
    tt.repeat.set((x1 - x0) / 6, (z1 - z0) / 6);
    tt.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, thick, z1 - z0),
      new THREE.MeshStandardMaterial({ map: tt, roughness: 0.96, metalness: 0 }));
    m.position.set((x0 + x1) / 2, top - thick / 2, (z0 + z1) / 2);
    m.name = name;
    scene.add(m);
    return m;
  };
  mkSlab(-26, -12.6, -26, 37, -4.33, 0.16, 'west_lot_apron');     // west lot ONLY
  mkSlab(-13, 25, 14.5, 37, -4.30, 0.30, 'west_staging_deck');    // pallet-field platform
  for (const p of PALLETS) buildPalletMat(p);
}
// Wave 15: Outdoor West Staging Pallets REMOVED — replaced by the Sidebar Props Tab +
// User Asset Upload + Drag-to-3D-Target-on-Release (zero outdoor yard clutter, faster mobile boot!).
window.__VIEWER_PALLETS__ = { pallets: [], apron: null };

// Dedicated bright overhead studio lighting covering X[-11,+23] Z[14.5,35.0] — gentle balanced
// studio fill ONLY (Jero visual critique: NO blinding point lights washing out the red-brick
// West wall or the pallet pads). NEVER dimmed by indoor moods.
{
  const yardKey = new THREE.DirectionalLight(0xffffff, 0.6);
  yardKey.position.set(6, 26, 40);
  yardKey.target.position.set(6, -4.3, 24.5);
  scene.add(yardKey, yardKey.target);
}

// ---------------------------------------------------------------- furniture / designer
// Embedded fallback metadata for all SKUs (production + resizable rigs + furniture).
// Overridden field-by-field by /models/furniture/catalog.json when it ships.
const CATALOG_FALLBACK = {
  // minimalist production rig (true scale)
  pa_speaker_stack: { label: 'PA Stack',        group: 'Sound',       seated: 0, standing: 0, radius: 0.55, scale_mode: 'locked' },
  stage_monitor:    { label: 'Monitor',         group: 'Sound',       seated: 0, standing: 0, radius: 0.40, scale_mode: 'locked' },
  foh_console:      { label: 'FOH Console',     group: 'Sound',       seated: 0, standing: 2, radius: 0.60, scale_mode: 'locked' },
  led_light_tower:  { label: 'LED Tower',       group: 'Lights',      seated: 0, standing: 0, radius: 0.45, scale_mode: 'locked' },
  floor_uplight:    { label: 'Floor Uplight',   group: 'Lights',      seated: 0, standing: 0, radius: 0.25, scale_mode: 'locked' },
  drum_kit:         { label: 'Drum Kit',        group: 'Instruments', seated: 0, standing: 0, radius: 0.80, scale_mode: 'locked' },
  synth_guitar_rig: { label: 'Synth+Amp',       group: 'Instruments', seated: 0, standing: 1, radius: 0.70, scale_mode: 'locked' },
  // ---- Wave 3B (Job 306): experience booths, resizable fabrics, 1:1 people ----
  story_booth_compact: { label: 'Share Your Experience Booth',  group: 'Booths',     seated: 0, standing: 1, radius: 0.95, scale_mode: 'locked', allow_on_stage: false, category: 'booth' },
  exit_story_kiosk:    { label: 'Exit Experience Booth',   group: 'Booths',     seated: 0, standing: 1, radius: 0.55, scale_mode: 'locked', allow_on_stage: false, category: 'booth' },
  fabric_drape_wall:   { label: 'Drape Wall',   group: 'Resizable',  seated: 0, standing: 0, radius: 1.0,  scale_mode: 'resizable', w_ft: 12, d_ft: 0.5, h_ft: 10,  allow_on_stage: true, category: 'experimental' },
  fabric_canopy_swag:  { label: 'Fabric Swag',  group: 'Resizable',  seated: 0, standing: 0, radius: 1.0,  scale_mode: 'resizable', w_ft: 10, d_ft: 3,   h_ft: 2.5, allow_on_stage: true, category: 'experimental' },
  guest_figure_a: { label: 'Guest A',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_figure_b: { label: 'Guest B',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_figure_c: { label: 'Guest C',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_group_3:  { label: 'Social Trio', group: 'People', seated: 0, standing: 3, radius: 0.75, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  // ---- Wave 5 (Job 503): Live Audio Mixing Board (1.25 x 0.75 x 1.02 m) + backline/costume/prop SKUs
  mixing_board:      { label: 'Live Audio Mixing Board', group: 'Sound',       seated: 0, standing: 1, radius: 0.75, scale_mode: 'locked', allow_on_stage: true, category: 'sound' },
  guitar_on_stand:   { label: 'Guitar on Stand',    group: 'Instruments', seated: 0, standing: 0, radius: 0.45, scale_mode: 'locked', category: 'backline' },
  mic_stand:         { label: 'Mic Stand',          group: 'Instruments', seated: 0, standing: 0, radius: 0.30, scale_mode: 'locked', category: 'backline' },
  keyboard_on_stand: { label: 'Keyboard on Stand',  group: 'Instruments', seated: 0, standing: 1, radius: 0.80, scale_mode: 'locked', category: 'backline' },
  conga_drums:       { label: 'Conga Drums',        group: 'Instruments', seated: 0, standing: 0, radius: 0.45, scale_mode: 'locked', category: 'backline' },
  percussion_table:  { label: 'Percussion Table',   group: 'Instruments', seated: 0, standing: 0, radius: 0.70, scale_mode: 'locked', category: 'backline' },
  costume_rack:      { label: 'Costume Rack',       group: 'Props',     seated: 0, standing: 0, radius: 0.90, scale_mode: 'locked', allow_on_stage: false, category: 'props' },
  prop_trunk:        { label: 'Prop Trunk',         group: 'Props',     seated: 0, standing: 0, radius: 0.70, scale_mode: 'locked', category: 'props' },
  improv_stools:     { label: 'Improv Stools',      group: 'Props',     seated: 0, standing: 2, radius: 0.60, scale_mode: 'locked', category: 'props' },
  custom_prop_standee: { label: 'Custom Photo Prop', group: 'Props',    seated: 0, standing: 0, radius: 1.00, scale_mode: 'resizable', w_ft: 3, h_ft: 5, allow_on_stage: true, category: 'props' },
  // resizable experimental rigs
  big_stage_deck:    { label: 'Big Stage Deck',    group: 'Resizable', seated: 0, standing: 0, radius: 1.0, scale_mode: 'resizable', w_ft: 20, d_ft: 12, h_ft: 2 },
  stage_truss_rig:   { label: 'Stage Truss Rig',   group: 'Resizable', seated: 0, standing: 0, radius: 1.0, scale_mode: 'resizable', w_ft: 24, d_ft: 2,  h_ft: 6 },
  projection_screen: { label: 'Projection Screen', group: 'Resizable', seated: 0, standing: 0, radius: 1.0, scale_mode: 'resizable', w_ft: 16, d_ft: 0.4, h_ft: 9 },
  // optional event furniture (true scale)
  round_60:    { label: '60" Round',     group: 'Furniture', seated: 8, standing: 0, radius: 0.76, scale_mode: 'locked' },
  table_8ft:   { label: '8ft Table',     group: 'Furniture', seated: 8, standing: 0, radius: 1.22, scale_mode: 'locked' },
  table_6ft:   { label: '6ft Table',     group: 'Furniture', seated: 6, standing: 0, radius: 0.91, scale_mode: 'locked' },
  highboy_30:  { label: '30" Highboy',   group: 'Furniture', seated: 0, standing: 4, radius: 0.45, scale_mode: 'locked' },
  dj_pa:       { label: 'DJ + PA',       group: 'Furniture', seated: 0, standing: 2, radius: 0.90, scale_mode: 'locked' },
  bar_8ft:     { label: '8ft Bar',       group: 'Furniture', seated: 0, standing: 3, radius: 1.22, scale_mode: 'locked' },
  lounge_vip:  { label: 'VIP Lounge',    group: 'Furniture', seated: 4, standing: 2, radius: 1.10, scale_mode: 'locked' },
};
let CATALOG = { ...CATALOG_FALLBACK };
// t2g SKU id -> GLB filename stem (two naming schemes coexist until catalog.json lands)
const SKU_FILE = {
  round_60: 'round_60_8chairs', table_8ft: 'rect_8ft', table_6ft: 'rect_6ft',
  dj_pa: 'dj_booth_pa', lounge_vip: 'vip_lounge_pod',
};
const skuFile = (sku) => `./models/furniture/${SKU_FILE[sku] || sku}.glb`;
// t2h presets sometimes author raw GLB stems as the sku — alias them to canonical metadata.
const SKU_ALIAS = {
  rect_8ft: 'table_8ft', rect_6ft: 'table_6ft', round_60_8chairs: 'round_60',
  dj_booth_pa: 'dj_pa', vip_lounge_pod: 'lounge_vip', highboy: 'highboy_30', bar: 'bar_8ft',
};
const canonSku = (sku) => SKU_ALIAS[sku] || sku;
const metaOf = (sku) => CATALOG[sku] || CATALOG_FALLBACK[sku] || CATALOG[canonSku(sku)] || CATALOG_FALLBACK[canonSku(sku)] || null;
// Wave 12 undo-redo QA flow: default SKU auto-placed on the first '+ Place Asset' canvas click.
const DEFAULT_SPAWN_SKU = Object.keys(CATALOG)[0] || 'round_table_6';
const isResizable = (sku) => metaOf(sku)?.scale_mode === 'resizable';
// Dynamic catalog override (graceful: only fetched when the manifest lists it)
async function loadCatalog() {
  const url = './models/furniture/catalog.json';
  if (!MODELSET.has(url)) return;
  try {
    const j = await (await fetch(url)).json();
    const entries = Array.isArray(j)
      ? j.map((c) => [c.sku || c.id || c.name, c])
      : Object.entries(j.sku || j.items || j);
    for (const [sku, c] of entries) {
      if (!c || typeof c !== 'object') continue;
      const base = CATALOG[sku] || (CATALOG[sku] = { ...CATALOG_FALLBACK[sku] || {} });
      const seated = [c.seated, c.seats, c.seated_capacity].find((v) => typeof v === 'number');
      const standing = [c.standing, c.standing_capacity].find((v) => typeof v === 'number');
      if (seated !== undefined) base.seated = seated;
      if (standing !== undefined) base.standing = standing;
      if (c.label || c.name) base.label = c.label || c.name;
      const grpMap = { sound: 'Sound', lights: 'Lights', lighting: 'Lights', instruments: 'Instruments', furniture: 'Furniture', resizable: 'Resizable', rig: 'Resizable' };
      if (c.group) base.group = c.group;
      else if (grpMap[String(c.category).toLowerCase()]) base.group = grpMap[String(c.category).toLowerCase()];
      const rad = [c.radius, (c.width_m && c.depth_m ? Math.max(c.width_m, c.depth_m) / 2 : undefined)].find((v) => typeof v === 'number');
      if (rad !== undefined) base.radius = rad;
      if (typeof c.allow_on_stage === 'boolean') base.allow_on_stage = c.allow_on_stage;
      if (c.scale_mode) base.scale_mode = c.scale_mode;
      for (const k of ['w_ft', 'd_ft', 'h_ft']) if (typeof c[k] === 'number') base[k] = c[k];
    }
  } catch { /* keep embedded fallback */ }
}

// YARD_LINE (items beyond this Z live on the West Ground Pallets) is defined with the pallets.

const furnitureRoot = new THREE.Group();
furnitureRoot.name = 'furniture';
scene.add(furnitureRoot);
const gltfCache = new Map();         // sku -> Promise<THREE.Group template>
let itemSeq = 0;
let selected = null;
let selRing = null;
const warnRings = [];
let adaOn = true;
let snapOn = true;
const zoneMeshes = [];
const yardRowCounters = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

function getTemplate(sku) {
  if (!gltfCache.has(sku)) {
    gltfCache.set(sku, new GLTFLoader().loadAsync(skuFile(sku)).then((g) => g.scene));
  }
  return gltfCache.get(sku);
}

function footprintBox(item) { return new THREE.Box3().setFromObject(item); }
const isYard = (item) => item.position.z > YARD_LINE;

// Home slots on the 6 West Ground Pallets (Job 503 Wave 5) — fixed spots first, then a
// deterministic per-pallet counter grid fallback so sidebar spawns never overlap.
const HOME_SLOTS = {
  // Pallet 1 · production & stage rigs
  big_stage_deck:    { x: -6.6, z: 18.05, rot: 90 },
  stage_truss_rig:   { x: 1.6,  z: 18.60, rot: 90 },
  projection_screen: { x: -6.2, z: 16.10, rot: 90 },
  mixing_board:      { x: 2.8,  z: 16.00 },
  // Pallet 2 · lighting & drapery
  fabric_drape_wall:  { x: 13.0, z: 19.30, rot: 90 },
  fabric_canopy_swag: { x: 19.3, z: 19.30, rot: 90 },
  // Pallet 3 · instruments & backline (Wave 5 SKUs)
  guitar_on_stand:   { x: -0.8, z: 24.20 },
  mic_stand:         { x: 0.6,  z: 24.20 },
  keyboard_on_stand: { x: 2.2,  z: 24.20 },
  conga_drums:       { x: 3.6,  z: 25.80 },
  percussion_table:  { x: -9.0, z: 23.60 },
  // Pallet 4 · costumes & theater/improv props (Wave 5 SKUs)
  costume_rack: { x: 9.0,  z: 25.80 },
  prop_trunk:   { x: 11.5, z: 25.80 },
  improv_stools:{ x: 14.0, z: 25.80 },
  // Pallet 5 · experience booths & hospitality
  story_booth_compact: { x: -8.8, z: 32.80 },
  exit_story_kiosk:    { x: -6.2, z: 32.80, rot: 90 },
  // Pallet 6 · cast, performers & guests
  guest_figure_a: { x: 9.5,  z: 32.50 },
  guest_figure_b: { x: 11.5, z: 32.50 },
  guest_figure_c: { x: 13.5, z: 32.50 },
  guest_group_3:  { x: 17.5, z: 32.50 },
};
function homeSlot(sku) {
  const fixed = HOME_SLOTS[sku];
  if (fixed) return fixed;
  const p = palletForSku(sku);
  const n = (yardRowCounters[p.id] = (yardRowCounters[p.id] || 0) + 1);
  const cols = Math.max(1, Math.floor((p.x1 - p.x0 - 2.4) / 1.9));
  const col = (n - 1) % cols, row = Math.floor((n - 1) / cols);
  return { x: p.x0 + 1.4 + col * 1.9, z: p.z0 + 2.1 + row * 2.1 };
}

// t2h preset mood strings -> mood index
const MOOD_STR = { daylight: 0, day: 0, warm: 1, pendants: 1, club: 2, uplight: 2, projection: 3, rear_projection: 3 };
const moodIndex = (m) => (typeof m === 'number' ? m : MOOD_STR[String(m).toLowerCase()] ?? 0);
// ?select= aliases for presets that carry no explicit ids
const SELECT_ALIAS = { big_stage_1: 'big_stage_deck', stage_truss_1: 'stage_truss_rig', screen_1: 'projection_screen' };

let architecture = [];
const placementObject = item => measureObject(item,THREE);
function supports() {
  const surfaces = architecture.slice();
  surfaces.obstacles=architecture.obstacles;
  for (const item of furnitureRoot.children) {
    if (item.userData.sku==='big_stage_deck' && !isYard(item) && item.children.length) {
      addDeck(surfaces,placementObject(item));
    }
  }
  return surfaces;
}
function supportAt(x,z,y=0,id=null,surfaces=supports()) {
  if (z>YARD_LINE && y<=3.85) return {room_id:'west_yard',support_id:'yard/apron',y:YARD.y};
  return resolveSupport(surfaces,x,z,y,id);
}
function supportY(item,x,z,hint=item.position.y-(item.userData.heightOffset||0)) {
  return supportAt(x,z,hint,item.name)?.y ?? hint;
}

function spawnItem(sku, x, z, rotDeg = 0, silent = false, id = null, opts = {}) {
  if (!silent && !histRestoring) pushHistory('place ' + sku);   // Wave 12 Addendum 6
  const meta = metaOf(sku);
  if (!meta) { if (!silent) warn(`unknown sku ${sku}`); return null; }
  // Wave 12 undo-redo fix: history/layout RESTORE must never drop items just because a
  // template manifest entry hasn't landed yet — geometry pops in via getTemplate() below.
  if (!MODELSET.has(skuFile(sku)) && !opts.restore) {
    if (!silent) warn(`furniture GLB missing for ${sku} (waiting on Job 201)`);
    return null;
  }
  const item = new THREE.Group();
  do { item.name = id || `item_${sku}_${++itemSeq}`; }
  while (!id && furnitureRoot.children.some(other=>other.name===item.name));
  item.userData.sku = sku;
  item.userData.id = item.name;
  // t2h presets author absolute sizes (custom_w_m along local Z, custom_d_m along local X)
  if (opts.custom) item.userData.custom = opts.custom;
  const y0 = typeof opts.y === 'number' ? opts.y : supportY(item, x, z);
  item.position.set(x, y0, z);
  item.rotation.y = THREE.MathUtils.degToRad(rotDeg);
  furnitureRoot.add(item);
  getTemplate(sku).then((tpl) => {
    const clone = tpl.clone(true);
    item.add(clone);
    // Measure the template in LOCAL space: setFromObject while parented under a
    // rotated/scaled group yields a race-dependent world AABB (swapped axes).
    clone.removeFromParent();
    clone.updateWorldMatrix(true, true);
    const tb = new THREE.Box3().setFromObject(clone);
    item.add(clone);
    item.userData.baseSize = tb.getSize(new THREE.Vector3());
    if (opts.scale) item.scale.fromArray(opts.scale);
    else if (item.userData.custom) applyCustomSize(item);
    if (selected === item) { select(item); }   // refresh ring/dims once real geometry lands
    refreshStats();
  }).catch(e => warn('Unable to load '+sku+' · '+e.message));
  refreshStats();
  return item;
}

// Absolute resize from authored metres: w→local Z, d→local X, h→local Y; keep bottom flush.
function applyCustomSize(item) {
  const c = item.userData.custom;
  const base = item.userData.baseSize;
  if (!c || !base || !(base.x > 0 && base.y > 0 && base.z > 0)) return;
  const before = footprintBox(item);
  const minBefore = before.min.y;
  item.scale.set(
    (c.d_m ?? base.x) / base.x,
    (c.h_m ?? base.y) / base.y,
    (c.w_m ?? base.z) / base.z);
  const after = footprintBox(item);
  item.position.y += minBefore - after.min.y;
}

function clearFurniture() {
  select(null);
  for (const r of warnRings) {
    r.parent?.remove(r);
    r.geometry.dispose();
    r.material.dispose();
  }
  warnRings.length = 0;
  for (const k of Object.keys(yardRowCounters)) yardRowCounters[k] = 0;
  while (furnitureRoot.children.length) furnitureRoot.remove(furnitureRoot.children[0]);
  refreshStats();
}

let layoutHeader = {};

const sourceRows = new WeakMap();
async function applyLayout(input, label) {
  const json = migrateLayout(input,registration.model_revision);
  const {items, ...header} = json;
  // Validate and load every referenced asset before swapping out the current scene.
  await Promise.all(items.map(async it=>{
    if (it.custom_prop) return;
    if (it.uploaded_id) {
      const asset = json.uploads?.[it.uploaded_id];
      const existing=uploadedAssets.get(it.uploaded_id);
      if (existing && asset && encodeAsset(existing.data)!==asset.base64Glb) throw Error('Conflicting upload ID '+it.uploaded_id);
      if (!uploadedTemplates.has(it.uploaded_id) && asset) await registerUploadedAsset({...asset,id:it.uploaded_id,skipPersist:true});
      if (!uploadedTemplates.has(it.uploaded_id)) throw Error('Missing upload '+it.uploaded_id);
    } else {
      if (!metaOf(it.sku) || !MODELSET.has(skuFile(it.sku))) throw Error('Missing SKU '+it.sku);
      await getTemplate(it.sku);
    }
  }));
  clearFurniture();
  layoutHeader = header;

  // Job 503: imported layouts restore calendar signups + spatial Role/Task pins
  if (json.wave5 && typeof json.wave5 === 'object') {
    if (Array.isArray(json.wave5.claims)) wave5State.claims = json.wave5.claims;
    if (Array.isArray(json.wave5.taskPins)) wave5State.taskPins = json.wave5.taskPins;
    if (typeof json.wave5.activeNight === 'number') wave5State.activeNight = json.wave5.activeNight | 0;
    // Imported calendar data belongs to this scene. Preserve the existing browser record.
    if (wave5UiReady) { drawCalendar(); rebuildPins(); renderCalDrawer(); }
  }
  const plannedNight = SUNDANCE_NIGHTS.findIndex(n=>n.date===json.night);
  if (plannedNight>=0) {
    wave5State.activeNight = plannedNight;
    if (wave5UiReady) { drawCalendar(); rebuildPins(); renderCalDrawer(); }
  }
  const allowYard = q.get('yard')==='1' || !['staging_yard','big_stage_minimal'].includes(label);
  for (const it of items) {
    const custom = (it.custom_w_m || it.custom_d_m || it.custom_h_m)
      ? { w_m: it.custom_w_m, d_m: it.custom_d_m, h_m: it.custom_h_m } : null;
    const y=it.y ?? supportAt(it.x,it.z)?.y ?? 0;
    let made;
    if (it.custom_prop) made=await spawnCustomProp(it.custom_prop,it.x,it.z,y);
    else if (it.uploaded_id) made=await spawnUploadedAssetAt(uploadedAssets.get(it.uploaded_id),it.x,y,it.z);
    else made=spawnItem(it.sku,it.x,it.z,it.rot_deg||0,true,it.id,{custom,y,scale:it.scale,restore:true});
    made.name=it.id;
    made.userData.id=it.id;
    made.userData.heightOffset=it.height_offset_m||0;
    made.rotation.y=THREE.MathUtils.degToRad(it.rot_deg||0);
    if (it.scale) made.scale.fromArray(it.scale);
    if (it.asset_id) made.userData.assetId=it.asset_id;
    made.userData.hiddenYard=!allowYard && it.z>YARD_LINE;
    sourceRows.set(made,it);
  }
  // Resolve legacy Y after every deck has loaded, independent of source row order.
  await Promise.resolve();
  for (const deck of furnitureRoot.children.filter(o=>o.userData.sku==='big_stage_deck')) {
    deck.position.y=legacyY(sourceRows.get(deck),input.schema_version,architecture);
  }
  const surfaces=supports();
  for (const item of furnitureRoot.children) {
    const it=sourceRows.get(item);
    const y=legacyY(it,input.schema_version,it.sku==='big_stage_deck'?architecture:surfaces);
    if (it.y!=null && it.y!==y) it.legacy_y_m=it.y;
    item.position.y=y;
  }
  applyMood(moodIndex(json.lighting_mood));
  applyFurnitureModeVisibility();   // re-apply cutaway-mode visibility AFTER async spawns
  window.__VIEWER_LAYOUT_SKIPPED__ = {hall_missing_glb:0,yard_pending_glb:0};
  window.__VIEWER_LAYOUT__ = json.id;
  window.__VIEWER_FURNITURE_DONE__ = true;
  refreshStats();
  return 0;
}

async function loadLayoutById(id) {
  try {
    const planning = ['evening','changeover'].includes(id);
    const r = await fetch(planning ? `./scenes/planning/${id}.json` : `./scenes/layouts/${id}.json`);
    if (!r.ok) { warn(`layout ${id} not found`); window.__VIEWER_FURNITURE_DONE__ = true; return null; }
    return await applyLayout(await r.json(), id);
  } catch (e) {
    warn(`layout ${id} failed: ${e.message}`);
    window.__VIEWER_FURNITURE_DONE__ = true;
    return null;
  }
}

// ---------------------------------------------------------------- selection / inspector
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let dragItem = null, dragMoved = false, downXY = null;
let resizeStepFt = 1;

function pickItem(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(furnitureRoot.children.filter(it=>it.visible), true);
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o.parent && o.parent !== furnitureRoot) o = o.parent;
  return o.parent === furnitureRoot ? o : null;
}

function localSize(item) {
  return item.userData.baseSize?.clone().multiply(item.scale);
}
function dimsText(item) {
  const size=localSize(item);
  if (!size) return 'loading geometry…';
  const {x,y,z}=size;
  const dims=item.userData.custom_prop?[x,z,y]:[z,x,y];
  return 'W × D × H · '+dims.map(v=>v.toFixed(2)).join(' × ')+' m ('+dims.map(v=>(v/FT).toFixed(1)).join(' × ')+' ft)';
}

function select(item) {
  selected = item;
  if (item) {
    openDrawer('right');
    if (typeof setRightTab === 'function') setRightTab('inspector');
  }
  if (selRing) {
    selRing.parent?.remove(selRing);
    selRing.geometry.dispose();
    selRing.material.dispose();
    selRing=null;
  }
  const insp = $('#inspector');
  const emp = $('#insp-empty');
  if (!item) {
    if (insp) insp.style.display = 'none';
    if (emp) emp.style.display = '';
    refreshStats();
    return;
  }
  const b = footprintBox(item);
  const span = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
  const rad = Number.isFinite(span) && span > 0 ? span / 2 + 0.18 : 0.75;
  selRing = new THREE.Mesh(
    new THREE.RingGeometry(rad * 0.9, rad * 1.05, 48),
    new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.set(item.position.x, item.position.y + 0.03, item.position.z);
  scene.add(selRing);
  if (emp) emp.style.display = 'none';
  if (insp) insp.style.display = '';
  updateInspector();
  refreshStats();
}

function updateInspector() {
  const item = selected;
  if (!item) return;
  const meta = metaOf(item.userData.sku) || {};
  const resizable = isResizable(item.userData.sku);
  const unlocked = !!item.userData.unlocked;
  const canResize = resizable || unlocked;
  const badge = $('#insp-badge');
  badge.innerHTML = resizable
    ? '<span style="background:#7a5a1e;color:#ffd98a;border-radius:999px;padding:2px 8px">📐 Resizable (Experimental)</span>'
    : `<span style="background:#333a45;color:#cfd6df;border-radius:999px;padding:2px 8px">🔒 True Scale (Standard)</span>`;
  $('#insp-name').textContent = `${meta.label || item.userData.sku} · ${item.name}${isYard(item) ? ' · YARD' : ''}`;
  $('#insp-dims').textContent = dimsText(item);
  const {x,y,z}=item.position;
  const surface=supportAt(x,z,y-(item.userData.heightOffset||0),item.name);
  $('#insp-support').textContent=surface
    ? surface.room_id+' · '+surface.support_id+' · Y '+surface.y.toFixed(3)+' m'
    : 'Unassigned support · verify position';
  $('#insp-quick').style.display = item.userData.sku === 'big_stage_deck' ? '' : 'none';
  $('#insp-unlock').checked = unlocked;
  $('#insp-unlock').disabled = resizable;
  for (const id of ['#rz-wm', '#rz-wp', '#rz-dm', '#rz-dp', '#rz-hm', '#rz-hp']) $(id).disabled = !canResize;
  const deg = ((THREE.MathUtils.radToDeg(item.rotation.y) % 360) + 360) % 360;
  $('#rot-slider').value = Math.round(deg);
}

function rotateSelected(dDeg) {
  if (!selected) return;
  pushHistory('rotate ' + (selected.name || selected.userData.sku));   // Wave 12 Addendum 6
  selected.rotation.y += THREE.MathUtils.degToRad(dDeg);
  refreshStats();
  updateInspector();
}

// Scale around bottom centre so the item stays flush on its support plane.
function rescaleItem(fn) {
  const item = selected;
  if (!item || !item.children.length) return;
  const before = footprintBox(item);
  const minBefore = before.min.y;
  fn(localSize(item)||before.getSize(new THREE.Vector3()));
  const after = footprintBox(item);
  item.position.y += minBefore - after.min.y;
  if (selRing) selRing.position.set(item.position.x, item.position.y + 0.03, item.position.z);
  updateInspector();
  refreshStats();
}
function resizeAxis(axisIdx, sign) {
  const item = selected;
  if (!item || !(isResizable(item.userData.sku) || item.userData.unlocked)) return;
  pushHistory('resize ' + (item.name || item.userData.sku));            // Wave 12 Addendum 6
  const step = resizeStepFt * FT;
  rescaleItem((size) => {
    const axis=(item.userData.custom_prop?['x','z','y']:['z','x','y'])[axisIdx];
    const cur=size[axis];
    if (cur>0) item.scale[axis]*=Math.max(0.2,cur+sign*step)/cur;
  });
}
function setStageSize(wFt, dFt) {
  const item = selected;
  if (!item || item.userData.sku !== 'big_stage_deck') return;
  pushHistory('stage size');                                             // Wave 12 Addendum 6
  const base = item.userData.baseSize || new THREE.Vector3(6.1, 0.61, 3.66);
  rescaleItem(() => {
    item.scale.set((dFt * FT) / base.x, 1, (wFt * FT) / base.z);
  });
}

function duplicateSelected() {
  if (!selected) return;
  pushHistory('duplicate ' + (selected.name || selected.userData.sku));  // Wave 12 Addendum 6
  const src = selected;
  const copy=src.clone(true);
  do { copy.name='item_'+src.userData.sku+'_'+(++itemSeq); }
  while (furnitureRoot.children.some(other=>other.name===copy.name));
  copy.userData.id=copy.name;
  copy.userData.baseSize=src.userData.baseSize?.clone();
  copy.position.x+=1.2;
  copy.position.y=supportY(copy,copy.position.x,copy.position.z)+(copy.userData.heightOffset||0);
  furnitureRoot.add(copy);
  select(copy);
}
function returnToYard() {
  if (!selected) return;
  pushHistory('return to yard ' + (selected.name || selected.userData.sku)); // Wave 12 Addendum 6
  const slot = homeSlot(selected.userData.sku);
  selected.position.set(slot.x, YARD.y, slot.z);
  if (slot.rot != null) selected.rotation.y = THREE.MathUtils.degToRad(slot.rot);
  if (selRing) selRing.position.set(slot.x, YARD.y + 0.03, slot.z);
  updateInspector();
  refreshStats();
}
function deleteSelected() {
  if (!selected) return;
  pushHistory('delete ' + (selected.name || selected.userData.sku));     // Wave 12 Addendum 6
  const it = selected;
  select(null);
  furnitureRoot.remove(it);
  refreshStats();
}

// ---------------------------------------------------------------- pointer drag / keys + Right-Click Pin-to-Yard
renderer.domElement.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0) return;
  downXY = [ev.clientX, ev.clientY];
  dragMoved = false;
  if (toolMode === 'tape_measure') return;              // Addendum 8: tape flow owns the click
  const hit = pickItem(ev);
  // If a placement pin is active and user clicks ANY Staging Yard asset -> place a fresh copy at the pin!
  if (hit && activePin && isYard(hit)) {
    placeFromYardItem(hit);
    return;
  }
  // Wave 12 Addendum 7a: SINGLE-CLICK ONLY SELECTS (updates Inspector) — moving requires dblclick.
  if (hit) select(hit);
});
renderer.domElement.addEventListener('pointermove', (ev) => {
  if (!dragItem) return;
  if (downXY && Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]) > 3) dragMoved = true;
  if (!dragMoved) return;
  const pt=raycastPlacementPoint(ev);
  if (pt) {
    const {x,y,z}=pt;
    dragItem.position.set(x,y,z);
    if (selRing) selRing.position.set(x, dragItem.position.y + 0.03, z);
    updateInspector();
  }
});
addEventListener('pointerup', () => {
  if (dragItem && dragMoved) { pushHistory('move ' + dragItem.name); refreshStats(); }   // legacy drag safety net
  dragItem = null;
  controls.enabled = navMode === 'free';        // never leave OrbitControls enabled during Scroll Walk
});
renderer.domElement.addEventListener('click', (ev) => {
  if (dragMoved) return;
  // Wave 12 Addendum 7: a single LEFT-CLICK while Active Move Mode glides an item COMMITS the move.
  if (movingItem) { commitMove(); return; }
  // Job 503B: left-click tool flow ('+ Place Asset' / '+ Pin Role / Task' / Tape Measure) takes priority
  if (toolMode) { handleToolClick(ev.clientX, ev.clientY, ev.shiftKey); return; }
  // Job 503: Role/Task pin + Giant North Calendar billboard picks take priority
  if (wave5UiReady) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const pinHits = raycaster.intersectObjects(pinsRoot.children, true);
    if (pinHits.length) {
      let o = pinHits[0].object;
      while (o.parent && o.parent !== pinsRoot) o = o.parent;
      if (o.parent === pinsRoot) { openPinPopover(o.userData, ev.clientX, ev.clientY); return; }
    }
    if (calGroup && calGroup.visible && calMesh && raycaster.intersectObject(calMesh, false).length) {
      openCalDrawer();
      startCamFly([6.0, 10.5, 14.0], [-22.5, 9.5, 2.4], 50, 1.0);
      return;
    }
  }
  if (!pickItem(ev)) { select(null); tryClickToFly(ev); }   // Wave 12 P7: clean click on architecture = fly-to
});
addEventListener('keydown', (ev) => {
  if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement || ev.target instanceof HTMLTextAreaElement) return;
  // ---- Wave 12 Addendum 6: Cmd/Ctrl+Z Undo · Cmd/Ctrl+Shift+Z / Ctrl+Y Redo ----
  if ((ev.metaKey || ev.ctrlKey) && !ev.altKey) {
    if (ev.code === 'KeyZ' && !ev.shiftKey) { ev.preventDefault(); undo(); return; }
    if ((ev.code === 'KeyZ' && ev.shiftKey) || ev.code === 'KeyY') { ev.preventDefault(); redo(); return; }
  }
  // ---- Wave 12 Addendum 2: ANY WASD / Space / C key instantly interrupts Scroll Walk ----
  if (navMode === 'rail' && ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'Space', 'KeyC'].includes(ev.code)) {
    ev.preventDefault();
    interruptToFree(null);
  }
  switch (ev.key) {
    case 'Enter': if (movingItem) { ev.preventDefault(); commitMove(); } break;   // Addendum 7: Enter places
    case 'm': case 'M': toggleTapeTool(); break;                                    // Addendum 8: tape measure
    // Item 22: Q/E belong to the PlayCanvas-style fly rig (descend/ascend) — they never rotate.
    case 'r': case 'R': rotateSelected(45); break;
    case 'Delete': case 'Backspace': deleteSelected(); break;
    // ---- Job 503B drawer / nav / tool shortcuts (ignored while typing) ----
    case '[': toggleDrawer('left'); break;
    case ']': toggleDrawer('right'); break;
    case 'l': case 'L': toggleDrawer('top'); break;
    case '?': toggleDrawer('bottom'); break;
    case 'p': case 'P': startTool('place_asset'); break;
    case 'f': case 'F': ev.preventDefault(); focusTarget(); break;   // Item 22: focus-frame, NOT a nav toggle
    case ' ': if (navMode === 'rail') { ev.preventDefault(); railTogglePlay(); } break;
    case '1': doJump('exterior'); break;
    case '2': doJump('hall'); break;
    case '3': doJump('billiards'); break;
    case '4': doJump('fl3'); break;
    case '5': doJump('pallets'); break;
    case '6': doJump('topdown'); break;
    case 'Escape':
      if (movingItem) cancelMove();                                                  // Addendum 7: zero-clutter cancel
      else if (toolMode === 'tape_measure') {
        if (tapeA) { tapeA = null; hideTapeIndicator(); setToolBanner(TAPE_BANNER_START); }
        else { stopTool(); setToolBanner(null); broadcastState(); }
      }
      else if (activePin || toolMode) cancelPlacementFull();                          // Addendum 6c: full restore
      else if ($('#pintoolmodal')?.classList.contains('show')) { $('#pintoolmodal').classList.remove('show'); pinSpot = null; }
      else {
        const openSide = ['left', 'right', 'top', 'bottom'].find((s) => drawerEl(s)?.classList.contains('open'));
        if (openSide) closeDrawer(openSide); else select(null);
      }
      break;
  }
});

// ---------------------------------------------------------------- UI wiring
document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => applyPreset(+b.dataset.preset)));
document.querySelectorAll('[data-mood]').forEach((b) => b.addEventListener('click', () => applyMood(+b.dataset.mood)));
$('#layout-select').addEventListener('change', (ev) => loadLayoutById(ev.target.value));
document.querySelectorAll('[data-sku]').forEach((b) => b.addEventListener('click', () => {
  const it = spawnItem(b.dataset.sku, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 0);
  if (it) select(it);
}));
$('#tg-ceiling').addEventListener('click', () => setCeiling(!ceilingHidden));
$('#tg-grid').addEventListener('click', () => { grid.visible = !grid.visible; $('#tg-grid').classList.toggle('on', grid.visible); });
$('#tg-wire').addEventListener('click', () => { setWireframe(!wire); $('#tg-wire').classList.toggle('on', wire); });
$('#tg-parts').addEventListener('click', () => {
  const el = $('#parts');
  el.style.display = el.style.display === 'none' ? '' : 'none';
  $('#tg-parts').classList.toggle('on', el.style.display !== 'none');
});
$('#tg-ada').addEventListener('click', () => {
  adaOn = !adaOn;
  $('#tg-ada').classList.toggle('on', adaOn);
  syncOverlayVisibility();
  refreshStats();
});
$('#tg-snap').addEventListener('click', () => {
  snapOn = !snapOn;
  $('#tg-snap').classList.toggle('on', snapOn);
  $('#tg-snap').textContent = snapOn ? 'Snap: 1 ft' : 'Snap: Free';
});
$('#rz-step1').addEventListener('click', () => { resizeStepFt = 1; $('#rz-step1').classList.add('on'); $('#rz-step2').classList.remove('on'); });
$('#rz-step2').addEventListener('click', () => { resizeStepFt = 2; $('#rz-step2').classList.add('on'); $('#rz-step1').classList.remove('on'); });
$('#rz-wm').addEventListener('click', () => resizeAxis(0, -1));
$('#rz-wp').addEventListener('click', () => resizeAxis(0, +1));
$('#rz-dm').addEventListener('click', () => resizeAxis(1, -1));
$('#rz-dp').addEventListener('click', () => resizeAxis(1, +1));
$('#rz-hm').addEventListener('click', () => resizeAxis(2, -1));
$('#rz-hp').addEventListener('click', () => resizeAxis(2, +1));
document.querySelectorAll('[data-stage]').forEach((b) => b.addEventListener('click', () => {
  const [w, d] = b.dataset.stage.split('x').map(Number);
  setStageSize(w, d);
}));
$('#rot-m90').addEventListener('click', () => rotateSelected(-90));
$('#rot-m15').addEventListener('click', () => rotateSelected(-15));
$('#rot-p15').addEventListener('click', () => rotateSelected(15));
$('#rot-p90').addEventListener('click', () => rotateSelected(90));
$('#rot-slider').addEventListener('input', (ev) => {
  if (!selected) return;
  selected.rotation.y = THREE.MathUtils.degToRad(+ev.target.value);
  refreshStats();
});
$('#insp-dup')?.addEventListener('click', duplicateSelected);
$('#insp-yard')?.addEventListener('click', returnToYard);
$('#insp-del')?.addEventListener('click', deleteSelected);
$('#insp-unlock').addEventListener('change', (ev) => {
  if (!selected) return;
  selected.userData.unlocked = ev.target.checked;
  updateInspector();
});
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ---------------------------------------------------------------- G5 ADA / egress / collision
function buildZones() {
  for (const d of DOORS) {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(ADA_R, 48),
      new THREE.MeshBasicMaterial({ color: 0xe6bf77, transparent: true, opacity: 0.22, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(d.x, (d.y||0)+0.025, d.z);
    m.name = `zone_${d.id}`;
    scene.add(m);
    zoneMeshes.push({ def: d, mesh: m });
  }
}
buildZones();

function evaluateG5() {
  const objects=furnitureRoot.children.filter(it=>!isYard(it) && it.children.length).map(placementObject);
  const result=validatePlacement(supports(),objects);
  const {reasons,issues,hardConflicts,warnings}=result;
  for (const zone of zoneMeshes) zone.bad=issues.some(i=>i.door_id===zone.def.id);
  for (const r of warnRings) {
    r.parent?.remove(r);
    r.geometry.dispose();
    r.material.dispose();
  }
  warnRings.length = 0;
  for (const it of furnitureRoot.children) {
    if (!issues.some(i=>i.id===it.name || i.other_id===it.name)) continue;
    const b = footprintBox(it);
    const rad = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2 + 0.14;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(rad * 0.92, rad * 1.06, 40),
      new THREE.MeshBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(it.position.x, it.position.y+0.035, it.position.z);
    ring.userData.item=it.name;
    ring.visible=it.visible;
    scene.add(ring);
    warnRings.push(ring);
  }
  const badge = $('#g5badge');
  if (BUILDING_STATS.errors.length) {
    reasons.push('Missing building data · placement review incomplete');
    hardConflicts.push(reasons.at(-1));
    result.violations = reasons.length;
  }
  badge.className = reasons.length ? 'card warn' : 'card';
  badge.textContent = hardConflicts.length ? 'Hard conflict · '+hardConflicts.length
    : warnings.length ? 'Warning · '+warnings.length : 'Model preview';
  badge.title = reasons.join('\n');
  $('#planner-issues').textContent = reasons.join('\n') || 'No modeled conflicts detected. Field verification required.';
  window.__VIEWER_G5__ = result;
  return reasons;
}

// ---------------------------------------------------------------- capacity readout
// Level central rectangle within the first step lines. Density is a planning assumption only.
const OPEN_AREA = (6.1485+4.60)*2*4.685;
function refreshStats() {
  let seated = 0, standing = 0, floorFootprint = 0, inHall = 0, inYard = 0;
  const surfaces=supports();
  for (const it of furnitureRoot.children) {
    const meta=metaOf(it.userData.sku);
    const {x,y,z}=it.position;
    const s=supportAt(x,z,y-(it.userData.heightOffset||0),it.name,surfaces);
    Object.assign(it.userData,{stableId:it.name,room_id:s?.room_id||'unassigned',support_id:s?.support_id||'unresolved',
      layer:it.userData.sku==='big_stage_deck'?'temporaryDecks':
        /table|rect_|round_|highboy|lounge|stools|bar_/.test(it.userData.sku)?'looseFurniture':'productionGear'});
    if (isYard(it)) { inYard++; continue; }
    if (s?.room_id!=='grand_hall') continue;
    inHall++;
    seated+=meta?.seated||0;
    standing+=meta?.standing||0;
    if (it.children.length && s.support_id==='shell/floor_main') floorFootprint+=area(placementObject(it).poly);
  }
  const openStanding=Math.max(0,Math.round((OPEN_AREA-floorFootprint)*1.14));
  applyFurnitureModeVisibility();
  $('#cap-seated').textContent = seated;
  $('#cap-standing').textContent = standing;
  $('#cap-open').textContent = openStanding;
  $('#cap-total').textContent = seated + standing;
  $('#cap-items').textContent = `${inHall} in hall | ${inYard} in yard`;
  const reasons = evaluateG5();
  window.__VIEWER_STATS__ = {
    item_count: furnitureRoot.children.length, in_hall: inHall, in_yard: inYard,
    seated, standing, open_floor_standing: openStanding,
    preview_count: seated + standing, capacity_verified:false, g5_violations: reasons.length,
    // Wave 4 unified-building gate fields
    exterior_loaded: BUILDING_STATS.exterior_loaded,
    shell_nested: BUILDING_STATS.shell_nested,
    billiards_nested: BUILDING_STATS.billiards_nested,
    mode: currentMode,
    errors: BUILDING_STATS.errors,
    transform_error_m: BUILDING_STATS.transform_error_m ?? null,
    sky_lounge_nested: BUILDING_STATS.sky_lounge_nested,
  };
}

// ---------------------------------------------------------------- layout I/O
function encodeAsset(buffer) {
  const bytes=new Uint8Array(buffer);
  let raw='';
  for (let i=0;i<bytes.length;i+=8192) raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
}
function buildLayoutDoc() {
  const uploads={};
  const surfaces=supports();
  const items=furnitureRoot.children.map(it=>{
    const {x,y,z}=it.position;
    const data=it.userData, source=sourceRows.get(it)||{};
    const binding=supportAt(x,z,y-(data.heightOffset||0),it.name,surfaces);
    const base=data.baseSize;
    if (data.uploadedId && !uploads[data.uploadedId]) {
      const asset=uploadedAssets.get(data.uploadedId);
      if (asset) uploads[data.uploadedId]={name:asset.name,kind:'glb',base64Glb:encodeAsset(asset.data)};
      else if (data.inlineAsset) uploads[data.uploadedId]=data.inlineAsset;
    }
    const dimensions=base && !data.custom_prop && (data.custom || it.scale.toArray().some(v=>v!==1))
      ? {custom_w_m:base.z*it.scale.z,custom_d_m:base.x*it.scale.x,custom_h_m:base.y*it.scale.y} : {};
    return {...source,id:it.name,name:source.name||it.name,sku:data.sku,layer:data.layer,
      asset_id:source.asset_id||data.assetId||data.uploadedId||data.sku,
      ...(data.uploadedId?{uploaded_id:data.uploadedId}:{}),
      ...(data.custom_prop?{custom_prop:data.custom_prop}:{}),
      x,y,z,rot_deg:source.rot_deg!=null && THREE.MathUtils.degToRad(source.rot_deg)===it.rotation.y
        ? source.rot_deg : THREE.MathUtils.radToDeg(it.rotation.y),scale:it.scale.toArray(),...dimensions,
      height_offset_m:data.heightOffset||0,
      room_id:binding?.room_id||'unassigned',support_id:binding?.support_id||'unresolved',
      ...(source.zone || isYard(it) ? {zone:isYard(it)?'yard':binding?.room_id}:{}),
    };
  });
  const night = SUNDANCE_NIGHTS[wave5State.activeNight]?.date;
  return {...layoutHeader,lighting_mood:currentMood,
    night:layoutHeader.night && !SUNDANCE_NIGHTS.some(n=>n.date===layoutHeader.night) ? layoutHeader.night : night,
    permissions:{...layoutHeader.permissions,use:'preview'}, approved:false, capacity_verified:false,
    wave5:{...layoutHeader.wave5, activeNight:wave5State.activeNight,claims:wave5State.claims,taskPins:wave5State.taskPins},
    uploads,items};
}
let initialLayout;
const snapshotKey = id=>'lodge-planner-v2/'+location.pathname+'/'+id;
function saveLayout() {
  try {
    const id=crypto.randomUUID();
    const saved=JSON.stringify(buildLayoutDoc());
    localStorage.setItem(snapshotKey(id),saved);
    history.replaceState(null,'','#layout='+id);
    initialLayout=saved;
    $('#save-status').textContent='Saved locally · reload this URL to restore';
  } catch(e) { warn('Local save failed. Export JSON instead. '+e.message); }
}
async function exportScene(binary=true) {
  const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');
  const doc=buildLayoutDoc();
  const scene=new THREE.Scene();
  scene.userData.lodgeLayout=doc;
  furnitureRoot.children.forEach((it,i)=>{
    const copy=it.clone(true);
    copy.userData={...doc.items[i],stableId:it.name,units:'m',model_revision:doc.model_revision};
    scene.add(copy);
  });
  return new GLTFExporter().parseAsync(scene,{binary,onlyVisible:false,trs:true});
}
window.__VIEWER_PLANNER__={supportAt,exportScene,saveLayout};
$('#btn-save-layout').addEventListener('click',saveLayout);
for (const ext of ['glb','gltf']) {
  $('#btn-'+ext).addEventListener('click',async()=>{
    try {
      const result=await exportScene(ext==='glb');
      const blob=new Blob([ext==='glb'?result:JSON.stringify(result)],{type:ext==='glb'?'model/gltf-binary':'model/gltf+json'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=layoutHeader.id+'.'+ext;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch(e) { warn('Export failed · '+e.message); }
  });
}
function exportLayout() {
  const doc = buildLayoutDoc();
  const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${doc.id}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
$('#btn-export').addEventListener('click', exportLayout);
$('#btn-import').addEventListener('click', () => $('#file-import').click());
$('#file-import').addEventListener('change', async (ev) => {
  const f = ev.target.files?.[0];
  if (!f) return;
  try {
    const doc = await readLayout(f);
    await applyLayout(doc, f.name);
  } catch (e) { warn(`import failed: ${e.message}`); }
  ev.target.value = '';
});

// ---------------------------------------------------------------- model load
let modelRoot = null;
let colliderCache = null;   // Wave 12: hoisted above loadModel() — shell meshes join the collider/tape-snap registry once loaded
const MODEL_PREFERENCE = [q.get('model'), './models/main_lodge_hall/shell.glb', './models/smoke_test/arch_wall.glb'].filter(Boolean);

async function availableModels() { return MAN.models || []; }

async function loadModel() {
  const have = new Set(await availableModels());
  const chain = MODEL_PREFERENCE.filter((u) => have.has(u));
  if (!chain.length) {
    warn(`no .glb in manifest (${[...have].join(', ') || 'none'}) — viewer runs empty`);
    setStatus('no model loaded');
    return null;
  }
  for (const url of chain) {
    try {
      const gltf = await new GLTFLoader().loadAsync(url);
      modelRoot = gltf.scene;
      identify(modelRoot, url);
      colliderCache = null;   // Wave 12: shell meshes join the collider/tape-snap registry once loaded
      // Wave 12 Addendum 5 QA contract: name the unified shell root so headless group-visibility
      // probes (/shell|main lodge/i) resolve it in every cutaway mode.
      if (!modelRoot.name) modelRoot.name = 'shell_main_lodge';
      scene.add(modelRoot);
      const box = new THREE.Box3().setFromObject(modelRoot);
      const size = box.getSize(new THREE.Vector3());
      const diag = size.length();
      if (diag < 8) {
        const d = Math.max(diag * 1.35, 2.5);
        camera.position.set(d * 0.72, d * 0.55, d * 0.72);
        controls.target.copy(box.getCenter(new THREE.Vector3()));
      }
      buildPartList(modelRoot);
      window.__VIEWER_MODEL__ = url;
      BUILDING_STATS.shell_nested = true;   // shell.glb stays at identity [0,0,0] — layouts/G5 untouched
      await loadTextures();
      applyShellTextures();
      // Job 503 P0: hide duplicate inner shell panes — the SINGLE exterior sg_glass_1..4 &
      // na_arch_glass_1..2 serve BOTH outside and inside (ZERO doubled windows).
      hideDuplicateGlazing(modelRoot, DUP_GLAZING_SHELL_RE);
      setStatus(`model ${url}\n${window.__VIEWER_MESHES__} parts + ${window.__VIEWER_GROUPS__} groups · bbox ${size.x.toFixed(2)}×${size.y.toFixed(2)}×${size.z.toFixed(2)} m`);
      return url;
    } catch (err) {
      console.warn('[viewer] failed to load', url, err?.message || err);
    }
  }
  warn('all manifest models failed to parse — viewer runs empty');
  setStatus('no model loaded');
  return null;
}

function buildPartList(root) {
  const host = $('#parts');
  host.textContent = '';
  window.__VIEWER_NODES__ = 0;
  let n = 0, meshes = 0, groups = 0;
  root.traverse((o) => {
    if (!o.name || n >= 400) return;
    n++;
    o.isMesh ? meshes++ : groups++;
    const row = document.createElement('div');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = o.visible;
    cb.addEventListener('change', () => { o.visible = cb.checked; });
    partRows.push({ input: cb, obj: o });
    const lab = document.createElement('span');
    lab.textContent = `${o.name}${o.isMesh ? '' : ' (group)'}`;
    row.append(cb, lab);
    host.appendChild(row);
  });
  window.__VIEWER_NODES__ = n;
  window.__VIEWER_MESHES__ = meshes;
  window.__VIEWER_GROUPS__ = groups;
  if (!n) host.textContent = '(no named nodes)';
}

// ---------------------------------------------------------------- boot
applyMood(0);
// Job 503B: NO applyPreset() at boot — it would flip navMode to 'free'. The bare load stays
// in Scroll-Walk rail mode on the hero shot; ?camera=/?preset= explicitly opt into Free Explore.
camKey = PRESETS[0].key;
const loaded = await loadModel();
setCeiling(PRESETS[0].ceil);
// Wave 4: mount the unified 1899 building (exterior + nested F2 Billiards + street context)
await loadUnifiedBuilding();
architecture=indexSupports({shell:modelRoot,exterior:exteriorRoot,sky_lounge:skyLoungeRoot,billiards:billiardsRoot,
  floor1_entry_lobby:f1LobbyRoot,floor2_west_bathrooms:floor2BathsRoot,wrap_staircase:wrapStaircaseRoot,
  west_locker_corridor:westCorridorRoot,floor3_west_kitchen_rooms:floor3KitchenRoot});
// Job 503: bare index.html load = FULL 1899 building hero (roof ON, IMAGINARIUM storefront,
// 6 West Ground Pallets + Giant North Calendar) — completely STILL, NO auto-play.
applyMode(q.get('mode') || 'full');
if (location.search === '') {
  // Iconic SE Pearl & 16th St hero shot via bldgToViewer() (ZERO stale 2.435 drift)
  camera.position.set(...bldgToViewer(16.5, 9.7, 30.8));
  controls.target.set(...bldgToViewer(-1.5, 6.5, 6.0));
  camera.fov = 50;
  camera.updateProjectionMatrix();
}

const CAM_ALIAS = { stage_diag: 'stage_diagonal', stained_glass_wall: 'stained_glass', iso: 'iso_cutaway' };
const camParam = q.get('camera');
if (camParam) {
  const key = CAM_ALIAS[camParam] || camParam;
  const idx = PRESETS.findIndex((p) => p.key === key || p.name.toLowerCase().replace(/[^a-z]+/g, '_') === key);
  if (idx >= 0) applyPreset(idx);
}
await loadCatalog();
const presetParam = q.get('preset') || 'empty_shell';   // Wave 15 default: clean 1899 Odd Fellows Hall (0 outdoor yard clones!)
await loadLayoutById(presetParam);
{
  const sel = $('#layout-select');
  if ([...sel.options].some((o) => o.value === presetParam)) sel.value = presetParam;
}
// debug hook for headless QA probes
window.__VIEWER_SCENE__ = scene;
// Wave 12 diagnostics: last uncaught error + live frame counter (headless QA probes).
window.__LAST_ERR__ = null;
window.addEventListener('error', (e) => { window.__LAST_ERR__ = String(e.message || e); });
window.addEventListener('unhandledrejection', (e) => {
  window.__LAST_ERR__ = window.__LAST_ERR__ || 'rej:' + String(e.reason?.message || e.reason);
});
// t2h double-click-move contract: world→screen projection helper.
window.__VIEWER_PROJECT__ = (x, y, z) => {
  const v = new THREE.Vector3(x, y, z).project(camera);
  const r = renderer.domElement.getBoundingClientRect();
  return { x: r.left + (v.x * 0.5 + 0.5) * r.width, y: r.top + (-v.y * 0.5 + 0.5) * r.height, depth: v.z };
};
// t2h QA debug: what does a screen-point ray hit? (placement-flow diagnostics)
window.__VIEWER_RAY_DEBUG__ = (sx, sy) => {
  const r = renderer.domElement.getBoundingClientRect();
  const p = new THREE.Vector2(((sx - r.left) / r.width) * 2 - 1, -((sy - r.top) / r.height) * 2 + 1);
  const rc = new THREE.Raycaster();
  rc.setFromCamera(p, camera);
  const raw = rc.intersectObjects(scene.children, true).slice(0, 6)
    .map((h) => ({ n: h.object.name || '?', d: +h.distance.toFixed(2), y: +h.point.y.toFixed(2) }));
  let place = null;
  try { place = raycastPlacementPoint({ clientX: sx, clientY: sy }); } catch (e) { place = 'ERR:' + e.message; }
  return { hits: raw, place };
};
// t2h harness CAM_HOOK_JS fallback: readCam() works even if onBeforeRender host selection fails.
window.__QA_CAMREAD__ = () => {
  const cam = window.__QA_CAM__;
  if (!cam) return null;
  cam.updateMatrixWorld();
  const e = cam.matrixWorld.elements;
  let fx = -e[8], fy = -e[9], fz = -e[10];
  const l = Math.hypot(fx, fy, fz) || 1; fx /= l; fy /= l; fz /= l;
  return {
    pos: cam.position.toArray(),
    yaw: +Math.atan2(fx, -fz).toFixed(5),
    pitch: +Math.asin(THREE.MathUtils.clamp(fy, -1, 1)).toFixed(5),
    fov: +cam.fov.toFixed(2),
  };
};
// World point -> client-pixel projection (headless QA left-click tool workflow)
window.__VIEWER_PROJECT__ = (x, y, z) => {
  const v = new THREE.Vector3(x, y, z).project(camera);
  const r = renderer.domElement.getBoundingClientRect();
  return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
};
const _itemsList = () => furnitureRoot.children.map((it) => {
  const b = footprintBox(it);
  return { room_id:it.userData.room_id,support_id:it.userData.support_id,name: it.name, sku: it.userData.sku, pos: it.position.toArray().map((v) => +v.toFixed(2)),
    rot: Math.round(THREE.MathUtils.radToDeg(it.rotation.y)),
    base: it.userData.baseSize?.toArray().map((v) => +v.toFixed(2)) || null,
    custom: it.userData.custom || null,
    scale: it.scale.toArray().map((v) => +v.toFixed(3)),
    bbox: [b.min.toArray().map((v) => +v.toFixed(2)), b.max.toArray().map((v) => +v.toFixed(2))] };
});
// t2h harness compat: __VIEWER_ITEMS__ must work BOTH called (`__()`) AND indexed (`__[0]`,
// `.length`) — some QA probes treat it as a plain array.
window.__VIEWER_ITEMS__ = new Proxy(_itemsList, {
  apply: (t, thisArg, args) => _itemsList(),
  get: (t, k) => {
    const list = _itemsList();
    if (typeof k === 'string' && /^\d+$/.test(k)) return list[Number(k)];
    if (k === 'length') return list.length;
    const v = list[k];
    return v !== undefined ? v : t[k];
  },
});

// ================================================================ Wave 5 (Job 503) collaboration layer
// Giant North Sundance Calendar wall + spatial Role/Task pins + Custom Photo Prop standees.
// All state persists in localStorage AND inside Export/Import Layout JSON.
const pinsRoot = new THREE.Group();
pinsRoot.name = 'wave5_pins';
scene.add(pinsRoot);

// ---------------------------------------------------------------- Giant North Sundance Calendar
// Wave 12B: Lazy-allocate the 2048x886 CanvasTexture ONLY when the dormant billboard is shown
// (saves ~7 MB GPU VRAM at boot on iPhone/iPad while keeping __VIEWER_CAL__ 100% live).
let calCanvas = null, calTex = null, calMesh = null, calGroup = null;
function ensureCalendarTexture() {
  if (calTex) return;
  calCanvas = document.createElement('canvas');
  calCanvas.width = 2048; calCanvas.height = 886;              // ~22 m : 9.5 m metric ratio
  calTex = new THREE.CanvasTexture(calCanvas);
  calTex.colorSpace = THREE.SRGBColorSpace;
  calTex.anisotropy = isMobilePerf() ? 2 : 8;
  if (calMesh && calMesh.material) {
    calMesh.material.map = calTex;
    calMesh.material.needsUpdate = true;
  }
}
function buildNorthCalendar() {
  const grp = new THREE.Group();
  grp.name = 'north_sundance_calendar';
  const backing = new THREE.Mesh(new THREE.BoxGeometry(0.3, 9.9, 22.4),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, metalness: 0.05 }));
  backing.name = 'calendar_backing';
  grp.add(backing);
  calMesh = new THREE.Mesh(new THREE.PlaneGeometry(22, 9.5),
    new THREE.MeshBasicMaterial({ color: 0x0f172a }));
  calMesh.rotation.y = Math.PI / 2;                              // faces +X toward Pearl St
  calMesh.position.x = 0.17;
  calMesh.name = 'sundance_calendar_face';
  calMesh.userData.calendarBillboard = true;
  grp.add(calMesh);
  grp.position.set(-22.5, 9.5, 2.4);                             // NORTH behind & above alley/NW tower
  // Jero steering: keep the 3D billboard DORMANT/OFF — zero floating calendar in the scene.
  grp.visible = false;
  calGroup = grp;
  scene.add(grp);
  calReady = true;
}
function drawCalendar() {
  if (!calReady || !calGroup || !calGroup.visible) return;       // lazy: zero GPU canvas work while dormant
  ensureCalendarTexture();
  if (!calCanvas) return;
  const g = calCanvas.getContext('2d');
  const W = calCanvas.width, H = calCanvas.height;
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#0f172a'); grad.addColorStop(1, '#1e293b');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#64748b'; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16);
  g.textBaseline = 'middle';
  g.fillStyle = '#f8fafc';
  g.font = 'bold 62px ui-monospace, Menlo, monospace';
  g.fillText('SUNDANCE RUN CALENDAR · IOOF BOULDER LODGE #9 · 1543 PEARL ST', 48, 68);
  g.font = '32px ui-monospace, Menlo, monospace';
  g.fillStyle = '#94a3b8';
  g.fillText('Jan 21–31, 2027 · planning preview · local crew signups only', 48, 128);
  const colW = (W - 96) / 5;
  const start = Math.min(Math.floor(wave5State.activeNight/5)*5, SUNDANCE_NIGHTS.length-5);
  SUNDANCE_NIGHTS.slice(start,start+5).forEach((night, ni) => {
    const x0 = 48 + ni * colW;
    const active = start + ni === wave5State.activeNight;
    g.fillStyle = active ? 'rgba(56,189,248,.16)' : 'rgba(148,163,184,.07)';
    g.fillRect(x0, 168, colW - 14, H - 218);
    if (active) { g.strokeStyle = '#38bdf8'; g.lineWidth = 4; g.strokeRect(x0, 168, colW - 14, H - 218); }
    g.fillStyle = active ? '#7dd3fc' : '#e2e8f0';
    g.font = 'bold 38px ui-monospace, Menlo, monospace';
    g.fillText(night.short + (active ? ' ● ACTIVE' : ''), x0 + 18, 212);
    g.font = '26px ui-monospace, Menlo, monospace';
    g.fillStyle = '#94a3b8';
    g.fillText((night.label.split('·')[1] || night.label).trim(), x0 + 18, 256);
    CREW_ROLES.forEach((role, ri) => {
      const ry = 316 + ri * 98;
      const claimed = countClaims(night.id, role);
      const cap = ROLE_CAPACITY[role];
      const open = Math.max(0, cap - claimed);
      g.fillStyle = ROLE_COLORS[role] || '#38bdf8';
      g.fillRect(x0 + 18, ry - 12, 14, 54);
      g.fillStyle = '#cbd5e1';
      g.font = '25px ui-monospace, Menlo, monospace';
      g.fillText(role.length > 21 ? role.slice(0, 20) + '…' : role, x0 + 44, ry + 2);
      g.fillStyle = open > 0 ? '#7dffb0' : '#ff8fa3';
      g.font = 'bold 30px ui-monospace, Menlo, monospace';
      g.fillText(`${claimed}/${cap}`, x0 + 44, ry + 44);
      g.fillStyle = '#64748b';
      g.font = '21px ui-monospace, Menlo, monospace';
      g.fillText(open > 0 ? `${open} OPEN` : 'FULL', x0 + 158, ry + 44);
    });
  });
  calTex.needsUpdate = true;
}
function openCalDrawer() { $('#caldrawer')?.classList.add('show'); renderCalDrawer(); }
function closeCalDrawer() { $('#caldrawer')?.classList.remove('show'); }
function renderCalDrawer() {
  const el = $('#caldrawer');
  if (!el) return;
  const nightsEl = $('#cal-nights');
  if (nightsEl) {
    nightsEl.innerHTML = '';
    nightsEl.style.flexWrap = 'wrap';
    SUNDANCE_NIGHTS.forEach((n, i) => {
      const b = document.createElement('button');
      b.textContent = n.short;
      b.title = n.label;
      if (i === wave5State.activeNight) b.classList.add('on');
      b.addEventListener('click', () => {
        wave5State.activeNight = i;
        saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
      });
      nightsEl.appendChild(b);
    });
  }
  const sum = $('#cal-summary');
  if (sum) {
    sum.innerHTML = SUNDANCE_NIGHTS.map((n) => {
      const total = CREW_ROLES.reduce((a, r) => a + countClaims(n.id, r), 0);
      const cap = CREW_ROLES.reduce((a, r) => a + ROLE_CAPACITY[r], 0);
      return `<div>${esc(n.label)}: <b>${total}/${cap}</b> claimed</div>`;
    }).join('');
  }
  const list = $('#cal-list');
  if (list) {
    list.innerHTML = '';
    const order = (id) => SUNDANCE_NIGHTS.findIndex((n) => n.id === id);
    const all = [...wave5State.claims].sort((a, b) => order(a.night) - order(b.night));
    for (const c of all) {
      const row = document.createElement('div');
      row.className = 'calrow';
      row.innerHTML = `<span style="color:${ROLE_COLORS[c.role] || '#38bdf8'}">●</span> ${esc(c.name)} · ${esc(c.role)} · ${esc(String(c.night).toUpperCase())}${c.pos ? ' 📍' : ''}`;
      const del = document.createElement('button');
      del.textContent = '✕';
      del.addEventListener('click', () => {
        wave5State.claims = wave5State.claims.filter((x) => x.id !== c.id);
        saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
      });
      row.appendChild(del);
      list.appendChild(row);
    }
  }
}
$('#cal-close')?.addEventListener('click', closeCalDrawer);
$('#cal-signup')?.addEventListener('click', () => {
  const name = $('#cal-name')?.value.trim();
  if (!name) return;
  wave5State.claims.push({
    id: uid(), kind: 'signup', name,
    role: $('#cal-role')?.value || CREW_ROLES[0],
    night: $('#cal-night')?.value || SUNDANCE_NIGHTS[0].id,
    note: $('#cal-note')?.value.trim() || undefined,
  });
  if ($('#cal-name')) $('#cal-name').value = '';
  if ($('#cal-note')) $('#cal-note').value = '';
  saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
});

// ---------------------------------------------------------------- Spatial Role / Task pins
function makeRolePinMesh(rp) {
  const g = new THREE.Group();
  g.position.set(...rp.pos);
  const color = ROLE_COLORS[rp.role] || '#38bdf8';
  const mat = new THREE.MeshStandardMaterial({ color, emissive: new THREE.Color(color), emissiveIntensity: 0.5, transparent: true });
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 20), mat);
  cone.rotation.x = Math.PI; cone.position.y = 0.55;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), mat);
  ball.position.y = 0.86;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
  g.add(cone, ball, ring);
  g.userData.pinKind = 'role'; g.userData.pinId = rp.id;
  g.name = `role_pin_${rp.id}`;
  return g;
}
function makeTaskPinMesh(tp) {
  const g = new THREE.Group();
  g.position.set(...tp.pos);
  const color = tp.status === 'Done' ? '#34d399' : (TASK_PRIORITY_COLORS[tp.priority] || '#fbbf24');
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, transparent: true }));
  pole.position.y = 0.45;
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.05),
    new THREE.MeshStandardMaterial({ color, emissive: new THREE.Color(color), emissiveIntensity: 0.4, transparent: true }));
  flag.position.set(0.21, 0.78, 0);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.28, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
  g.add(pole, flag, ring);
  g.userData.pinKind = 'task'; g.userData.pinId = tp.id;
  g.name = `task_pin_${tp.id}`;
  return g;
}
function rebuildPins() {
  while (pinsRoot.children.length) pinsRoot.remove(pinsRoot.children[0]);
  for (const rp of wave5State.claims) {
    if (rp.kind === 'role' && Array.isArray(rp.pos)) pinsRoot.add(makeRolePinMesh(rp));
  }
  for (const tp of wave5State.taskPins) {
    if (Array.isArray(tp.pos)) pinsRoot.add(makeTaskPinMesh(tp));
  }
  applyNightFilter();
}
function applyNightFilter() {
  const activeId = SUNDANCE_NIGHTS[wave5State.activeNight]?.id;
  for (const pin of pinsRoot.children) {
    const rec = [...wave5State.claims, ...wave5State.taskPins].find((r) => r.id === pin.userData.pinId);
    const dim = !!rec && rec.night !== activeId;
    pin.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) { if (!m) continue; m.transparent = true; m.opacity = dim ? 0.18 : 1.0; }
    });
  }
}
let pinPopTarget = null;
function openPinPopover(ud, cx, cy) {
  const isRole = ud.pinKind === 'role';
  const rec = (isRole ? wave5State.claims : wave5State.taskPins).find((r) => r.id === ud.pinId);
  if (!rec) return;
  pinPopTarget = { kind: ud.pinKind, id: rec.id };
  const pop = $('#pinpop');
  if (!pop) return;
  $('#pinpop-title').textContent = isRole ? `🎭 Role Pin · ${rec.name}` : `📋 Task · ${rec.title}`;
  const nightOpts = SUNDANCE_NIGHTS.map((n) => `<option value="${n.id}"${rec.night === n.id ? ' selected' : ''}>${esc(n.label)}</option>`).join('');
  const body = $('#pinpop-body');
  if (isRole) {
    body.innerHTML = `
      <div class="row"><label class="t">NAME</label><input id="pp-a" value="${esc(rec.name)}" /></div>
      <div class="row"><label class="t">ROLE</label><select id="pp-b">${CREW_ROLES.map((r) => `<option${r === rec.role ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select></div>
      <div class="row"><label class="t">NIGHT</label><select id="pp-c">${nightOpts}</select></div>`;
  } else {
    body.innerHTML = `
      <div class="row"><label class="t">TITLE</label><input id="pp-a" value="${esc(rec.title)}" /></div>
      <div class="row"><label class="t">ASSIGNEE</label><input id="pp-b" value="${esc(rec.assignee || '')}" /></div>
      <div class="row"><label class="t">PRIORITY</label><select id="pp-c">${['High', 'Medium', 'Low'].map((p) => `<option${p === rec.priority ? ' selected' : ''}>${p}</option>`).join('')}</select></div>
      <div class="row"><label class="t">STATUS</label><select id="pp-d">${['Open', 'In Progress', 'Done'].map((s) => `<option${s === rec.status ? ' selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="row"><label class="t">NIGHT</label><select id="pp-e">${nightOpts}</select></div>`;
  }
  const acts = document.createElement('div');
  acts.className = 'row';
  acts.innerHTML = '<button id="pp-save">Save</button><button id="pp-done">Toggle Done</button><button id="pp-del" class="warnbtn">Delete</button><button id="pp-close">Close</button>';
  body.appendChild(acts);
  $('#pp-save').addEventListener('click', () => {
    if (isRole) {
      rec.name = $('#pp-a').value.trim() || rec.name;
      rec.role = $('#pp-b').value;
      rec.night = $('#pp-c').value;
    } else {
      rec.title = $('#pp-a').value.trim() || rec.title;
      rec.assignee = $('#pp-b').value.trim();
      rec.priority = $('#pp-c').value;
      rec.status = $('#pp-d').value;
      rec.night = $('#pp-e').value;
    }
    saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer(); closePinPopover();
  });
  $('#pp-done').addEventListener('click', () => {
    if (!isRole) { rec.status = rec.status === 'Done' ? 'Open' : 'Done'; saveWave5(); rebuildPins(); }
  });
  $('#pp-del').addEventListener('click', () => {
    if (isRole) wave5State.claims = wave5State.claims.filter((r) => r.id !== rec.id);
    else wave5State.taskPins = wave5State.taskPins.filter((r) => r.id !== rec.id);
    saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer(); closePinPopover();
  });
  $('#pp-close').addEventListener('click', closePinPopover);
  pop.style.display = '';
  pop.style.left = `${Math.min(innerWidth - 330, Math.max(320, cx))}px`;
  pop.style.top = `${Math.min(innerHeight - 280, Math.max(10, cy))}px`;
}
function closePinPopover() { const p = $('#pinpop'); if (p) p.style.display = 'none'; pinPopTarget = null; }

// ---------------------------------------------------------------- Role / Task assignment modals
let roleSpotTarget = null, taskSpotTarget = null;
function openRoleModal(spot) {
  roleSpotTarget = spot || null;
  if ($('#role-name')) $('#role-name').value = '';
  if ($('#role-note')) $('#role-note').value = '';
  $('#rolemmodal')?.classList.add('show');
}
function closeRoleModal() { $('#rolemmodal')?.classList.remove('show'); }
function openTaskModal(spot) {
  taskSpotTarget = spot || null;
  if ($('#task-title')) $('#task-title').value = '';
  if ($('#task-assignee')) $('#task-assignee').value = '';
  $('#taskmodal')?.classList.add('show');
}
function closeTaskModal() { $('#taskmodal')?.classList.remove('show'); }
$('#role-cancel')?.addEventListener('click', closeRoleModal);
$('#task-cancel')?.addEventListener('click', closeTaskModal);
$('#role-submit')?.addEventListener('click', () => {
  const claim = {
    id: uid(), kind: 'role',
    name: $('#role-name')?.value.trim() || 'Volunteer',
    role: $('#role-role')?.value || CREW_ROLES[0],
    night: $('#role-night')?.value || SUNDANCE_NIGHTS[0].id,
    note: $('#role-note')?.value.trim() || undefined,
  };
  if (roleSpotTarget) claim.pos = [+roleSpotTarget.x.toFixed(3), +roleSpotTarget.y.toFixed(3), +roleSpotTarget.z.toFixed(3)];
  wave5State.claims.push(claim);
  saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
  closeRoleModal();
});
$('#task-submit')?.addEventListener('click', () => {
  const title = $('#task-title')?.value.trim();
  if (!title) return;
  const task = {
    id: uid(), title,
    assignee: $('#task-assignee')?.value.trim() || '',
    priority: $('#task-priority')?.value || 'Medium',
    status: 'Open',
    night: $('#task-night')?.value || SUNDANCE_NIGHTS[0].id,
    pos: taskSpotTarget ? [+taskSpotTarget.x.toFixed(3), +taskSpotTarget.y.toFixed(3), +taskSpotTarget.z.toFixed(3)] : [0, 0, 0],
  };
  wave5State.taskPins.push(task);
  saveWave5(); rebuildPins();
  closeTaskModal();
});

// ---------------------------------------------------------------- Custom Photo Prop standee
let propSpotTarget = null, propImageDataUrl = null;
function makePropLabelCanvas(name) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 716;                       // ~3 ft : ~4.2 ft board ratio
  const g = cv.getContext('2d');
  g.fillStyle = '#dce3ec'; g.fillRect(0, 0, 512, 716);
  g.strokeStyle = '#64748b'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 696);
  g.fillStyle = '#1e293b';
  g.font = 'bold 52px ui-monospace, Menlo, monospace';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const words = String(name || 'Custom Prop').split(/\s+/);
  let line = '', y = 300;
  for (const w of words) {
    if (g.measureText(line + w).width > 420 && line) { g.fillText(line, 256, y); y += 64; line = w + ' '; } else line += w + ' ';
  }
  g.fillText(line.trim(), 256, y);
  g.font = '30px ui-monospace, Menlo, monospace';
  g.fillStyle = '#64748b';
  g.fillText('CUSTOM PHOTO PROP · 1:1 TRUE SCALE', 256, 620);
  g.textAlign = 'left';
  return cv;
}
async function buildCustomPropStandee(cp) {
  const g = new THREE.Group();
  g.name = 'custom_prop_standee_body';
  const wM = Math.max(0.6, (cp.w_ft || 3) * FT), hM = Math.max(0.8, (cp.h_ft || 5) * FT);
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.72, metalness: 0.02 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(wM * 0.92, 0.22, 0.66), wood);
  base.position.y = 0.11; base.name = 'prop_plinth_base';
  g.add(base);
  for (const s of [-1, 1]) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.07, hM * 0.7, 0.07), wood);
    brace.position.set(s * wM * 0.3, 0.22 + hM * 0.33, -0.26);
    brace.rotation.x = 0.34; brace.name = 'prop_easel_brace';
    g.add(brace);
  }
  // face material: uploaded photo mapped crisply on BOTH front & back, else labeled canvas board
  let faceMat = null;
  if (cp.image_data_url) {
    const t = await loadTexShared(cp.image_data_url);
    if (t) { t.colorSpace = THREE.SRGBColorSpace; faceMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, metalness: 0 }); }
  }
  if (!faceMat) {
    const t = new THREE.CanvasTexture(makePropLabelCanvas(cp.name));
    t.colorSpace = THREE.SRGBColorSpace;
    faceMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 });
  }
  const frame = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.6 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(wM * 0.94, hM, 0.06),
    [frame, frame, frame, frame, faceMat, faceMat]);       // +z front & -z back carry the photo
  board.position.y = 0.22 + hM / 2; board.name = 'prop_photo_board';
  g.add(board);
  return { group: g, wM, hM };
}
async function spawnCustomProp(cp, x, z, y = null) {
  const { group, wM, hM } = await buildCustomPropStandee(cp);
  const item = new THREE.Group();
  item.name = `item_custom_prop_${++itemSeq}`;
  item.userData.sku = 'custom_prop_standee';
  item.userData.custom_prop = { name: cp.name || 'Custom Prop', w_ft: cp.w_ft || 3, h_ft: cp.h_ft || 5, image_data_url: cp.image_data_url || null };
  item.userData.custom = { w_m: wM, h_m: hM };
  item.add(group);
  item.position.set(x, typeof y === 'number' ? y : supportY(item,x,z), z);
  item.userData.baseSize = new THREE.Vector3(wM, 0.22 + hM, 0.66);
  furnitureRoot.add(item);
  refreshStats();
  return item;
}
function openPropModal(spot) {
  propSpotTarget = spot || null;
  propImageDataUrl = null;
  if ($('#prop-name')) $('#prop-name').value = '';
  if ($('#prop-w')) $('#prop-w').value = '3';
  if ($('#prop-h')) $('#prop-h').value = '5';
  const prev = $('#prop-preview');
  if (prev) { prev.style.display = 'none'; prev.src = ''; }
  if ($('#prop-file')) $('#prop-file').value = '';
  $('#propmodal')?.classList.add('show');
}
function closePropModal() { $('#propmodal')?.classList.remove('show'); }
async function readPropFile(file) {
  if (!file || !/^image\/(png|jpeg|jpg|webp)/.test(file.type)) return;
  propImageDataUrl = await new Promise((res) => {
    const r = new FileReader();
    r.onload = () => res(typeof r.result === 'string' ? r.result : null);
    r.onerror = () => res(null);
    r.readAsDataURL(file);
  });
  const prev = $('#prop-preview');
  if (prev && propImageDataUrl) { prev.src = propImageDataUrl; prev.style.display = ''; }
}
$('#prop-file')?.addEventListener('change', (ev) => readPropFile(ev.target.files?.[0]));
const propDropEl = $('#prop-drop');
propDropEl?.addEventListener('dragover', (ev) => { ev.preventDefault(); propDropEl.classList.add('over'); });
propDropEl?.addEventListener('dragleave', () => propDropEl.classList.remove('over'));
propDropEl?.addEventListener('drop', (ev) => { ev.preventDefault(); propDropEl.classList.remove('over'); readPropFile(ev.dataTransfer?.files?.[0]); });
$('#prop-cancel')?.addEventListener('click', closePropModal);
$('#prop-submit')?.addEventListener('click', async () => {
  const cp = {
    name: $('#prop-name')?.value.trim() || 'Custom Prop',
    w_ft: parseFloat($('#prop-w')?.value) || 3,
    h_ft: parseFloat($('#prop-h')?.value) || 5,
    image_data_url: propImageDataUrl,
  };
  let x, z, y = null;
  if (activePin) { x = activePin.x; y = activePin.y; z = activePin.z; }
  else if (propSpotTarget) { x = propSpotTarget.x; y = propSpotTarget.y; z = propSpotTarget.z; }
  else {
    const p = palletForSku('custom_prop_standee');
    const [cx, cz] = palletMid(p);
    x = cx + 3.4; z = cz + 1.4; y = YARD.y;               // no pin → land on Pallet 4
  }
  const item = await spawnCustomProp(cp, x, z, y);
  if (item) {
    select(item);
    startCamFly([x + 4.2, (y ?? 0) + 3.6, z + 5.2], [x, (y ?? 0) + 1.6, z], 54, 0.9);
  }
  if (activePin) cancelPlacementPin();
  closePropModal();
});
$('#btn-prop')?.addEventListener('click', () => {});   // handled by the generic [data-tool] wiring

// ---------------------------------------------------------------- Wave-5 init + debug hooks
buildNorthCalendar();
for (const sel of ['#cal-role', '#role-role']) {
  const el = $(sel);
  if (el) el.innerHTML = CREW_ROLES.map((r) => `<option>${esc(r)}</option>`).join('');
}
for (const sel of ['#cal-night', '#role-night', '#task-night']) {
  const el = $(sel);
  if (el) el.innerHTML = SUNDANCE_NIGHTS.map((n) => `<option value="${n.id}">${esc(n.label)}</option>`).join('');
}
rebuildPins();
renderCalDrawer();
wave5UiReady = true;
drawCalendar();

window.__VIEWER_PALLETS__ = {
  yard_line: YARD_LINE, yard_y: YARD.y,
  apron: null,
  pallets: [],
};
window.__VIEWER_PROPS__ = {
  async create(cp, x, z, y = null) {
    const it = await spawnCustomProp(cp, x, z, y);
    return it ? { name: it.name, sku: it.userData.sku, pos: it.position.toArray(), custom_prop: it.userData.custom_prop } : null;
  },
  exportDoc: () => buildLayoutDoc(),
};
window.__VIEWER_CAL__ = {
  getState: () => JSON.parse(JSON.stringify(wave5State)),
  setActiveNight: (i) => { wave5State.activeNight = i | 0; saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer(); },
  signup: (name, role, night) => {
    wave5State.claims.push({ id: uid(), kind: 'signup', name, role, night });
    saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
  },
  openDrawer: openCalDrawer,
  closeDrawer: closeCalDrawer,
};
window.__VIEWER_PINS__ = {
  addRole: (name, role, night, pos) => {
    const c = { id: uid(), kind: 'role', name, role, night, pos };
    wave5State.claims.push(c);
    saveWave5(); drawCalendar(); rebuildPins(); renderCalDrawer();
    return c.id;
  },
  addTask: (title, assignee, priority, status, night, pos) => {
    const t = { id: uid(), title, assignee, priority, status, night, pos };
    wave5State.taskPins.push(t);
    saveWave5(); rebuildPins();
    return t.id;
  },
  list: () => JSON.parse(JSON.stringify({ claims: wave5State.claims, tasks: wave5State.taskPins })),
};

// ---------------------------------------------------------------- Job 503B Left-Click Spatial Tool Workflow
// RIGHT-CLICK IS 100% PURE THREE.JS ORBITCONTROLS PAN — the #ctxmenu popup + contextmenu
// listener are GONE. Every spatial action is an explicit LEFT-CLICK tool button instead.
const pinBarEl = $('#pinbar');
const pinBarTextEl = $('#pinbar-text');
let activePin = null;      // { x, y, z, returnMode } active pulsing 3D target pin
let toolMode = null;       // 'place_asset' | 'pin_role_task' | null (crosshair mode)
let pinSpot = null;        // spot captured by '+ Pin Role / Task' awaiting chooser modal
let camAnim = null;        // { t, dur, fromPos, toPos, fromTgt, toTgt, fromFov, toFov }

const pinGroup = new THREE.Group();
pinGroup.name = 'placement_target_pin';
pinGroup.visible = false;
const pinOuterRing = new THREE.Mesh(
  new THREE.RingGeometry(0.42, 0.54, 48),
  new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
);
pinOuterRing.rotation.x = -Math.PI / 2;
pinOuterRing.position.y = 0.03;
const pinInnerDisc = new THREE.Mesh(
  new THREE.CircleGeometry(0.16, 32),
  new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false }),
);
pinInnerDisc.rotation.x = -Math.PI / 2;
pinInnerDisc.position.y = 0.035;
const pinBeacon = new THREE.Mesh(
  new THREE.ConeGeometry(0.16, 0.42, 16),
  new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: new THREE.Color(0x06b6d4), emissiveIntensity: 1.1, roughness: 0.25 }),
);
pinBeacon.rotation.x = Math.PI;
pinBeacon.position.y = 0.55;
pinGroup.add(pinOuterRing, pinInnerDisc, pinBeacon);
scene.add(pinGroup);

function startCamFly(toPos, toTgt, toFov = 50, dur = 0.9, onDone = null) {
  camAnim = {
    t: 0, dur, onDone,
    fromPos: camera.position.clone(), toPos: new THREE.Vector3(...toPos),
    fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...toTgt),
    fromFov: camera.fov, toFov,
  };
}
function updateCamFly(dt) {
  if (!camAnim) return;
  camAnim.t += Math.max(0, dt);
  const raw = Math.min(1, camAnim.t / camAnim.dur);
  const f = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
  camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, f);
  controls.target.lerpVectors(camAnim.fromTgt, camAnim.toTgt, f);
  const nf = camAnim.fromFov + (camAnim.toFov - camAnim.fromFov) * f;
  if (Math.abs(camera.fov - nf) > 0.02) { camera.fov = nf; camera.updateProjectionMatrix(); }
  controls.update();
  if (raw >= 1) { const cb = camAnim.onDone; camAnim = null; if (cb) cb(); }
}
function setToolBanner(text) {
  if (!pinBarEl) return;
  if (text) { if (pinBarTextEl) pinBarTextEl.textContent = text; pinBarEl.classList.add('show'); }
  else pinBarEl.classList.remove('show');
}
function stopTool() {
  toolMode = null;
  document.body.style.cursor = '';
}
function startTool(kind) {
  cancelPlacementPin();
  savePrePlacement();   // Wave 12: Escape/cancel restores camera+mode AND removes auto-spawns
  closeRoleModal(); closeTaskModal(); closePropModal();
  $('#pintoolmodal')?.classList.remove('show');
  if (kind === 'place_asset') {
    setNavMode('free');                       // pallet glide-out framing needs free-fly camera
    toolMode = 'place_asset';
    setToolBanner('🎯 Left-click any room floor or stage to drop target pin · Esc to cancel');
  } else if (kind === 'pin_role_task') {
    toolMode = 'pin_role_task';
    setToolBanner('📍 Left-click any spot to drop a Role/Task pin · Esc to cancel');
  } else if (kind === 'prop') {
    stopTool();
    openPropModal(null);
    return;
  }
  document.body.style.cursor = 'crosshair';
  broadcastState();
}
function raycastAnySurface(ev) { return raycastPlacementPoint(ev); }
function handleToolClick(clientX, clientY, shiftKey = false) {
  const ev = { clientX, clientY };
  // ---- Addendum 8 · 3D Tape Measure: A -> B pulls with magnetic corner/edge snapping ----
  if (toolMode === 'tape_measure') {
    const res = tapeRaycast(clientX, clientY, shiftKey);
    if (!res) return false;
    if (!tapeA) {
      tapeA = res.point.clone();
      showTapeIndicator(res);
      setToolBanner('📏 Point A set · Click End Point · SHIFT held = Free Angle · Esc cancels the pull');
    } else {
      lockTapeFromPoints(tapeA, res.point, shiftKey);
      tapeA = null;
      hideTapeIndicator();
      clearLiveTape();
      setToolBanner(TAPE_BANNER_START);
    }
    return true;
  }
  if (toolMode === 'place_asset') {
    if (activePin) {
      // LEFT-CLICK any staged West-Pallet asset -> grounded copy at the pin, glide back, exit
      const hit = pickItem(ev);
      if (hit && isYard(hit)) {
        placeFromYardItem(hit);
        stopTool();
        setToolBanner(null);
        return true;
      }
      return false;
    }
    const pt = raycastPlacementPoint(ev);
    if (pt) {
      activatePlacementPin(pt);
      // Wave 12 undo-redo QA flow: the FIRST canvas click also drops a grounded copy of the
      // selected (or default) SKU at the pin; further yard-SKU clicks keep placing copies.
      const sku = (selected && selected.userData.sku) || DEFAULT_SPAWN_SKU;
      const px = snapOn ? Math.round(pt.x / FT) * FT : pt.x;
      const pz = snapOn ? Math.round(pt.z / FT) * FT : pt.z;
      const placed = spawnItem(sku, px, pz, 0, false, null,
        { custom: selected?.userData.custom, y: pt.y });
      if (placed) select(placed);
      setToolBanner('📦 Target pinned & asset placed — LEFT-CLICK any other West Pallet asset to place it here · Esc to cancel');
      return true;
    }
    return false;
  }
  if (toolMode === 'pin_role_task') {
    const pt = raycastAnySurface(ev);
    if (pt) {
      pinSpot = pt;
      stopTool();
      setToolBanner(null);
      $('#pintoolmodal')?.classList.add('show');
      return true;
    }
    return false;
  }
  return false;
}
function raycastPlacementPoint(ev) {
  const r=renderer.domElement.getBoundingClientRect();
  pointer.set(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1);
  raycaster.setFromCamera(pointer,camera);
  const decks=furnitureRoot.children.filter(it=>it.userData.sku==='big_stage_deck' && !isYard(it) && it!==movingItem);
  const roots=[modelRoot,exteriorRoot,billiardsRoot,skyLoungeRoot,...decks].filter(Boolean);
  const surfaces=supports();
  const hits=raycaster.intersectObjects(roots,true);
  for (const h of hits) {
    if (!chainVisible(h.object)) continue;
    if (/roof|ceiling|skylight/i.test(h.object.name)) return null;
    if (!h.face || h.face.normal.clone().transformDirection(h.object.matrixWorld).y<.99) continue;
    const {x,y,z}=h.point;
    const supported=surfaces.some(s=>s.mesh===h.object && Math.abs(s.y-y)<.001) ||
      decks.some(d=>d.getObjectById(h.object.id) && Math.abs(footprintBox(d).max.y-y)<.001);
    if (!supported) return null;
    const gx=snapOn?Math.round(x/FT)*FT:x, gz=snapOn?Math.round(z/FT)*FT:z;
    const final=supportAt(gx,gz,y,movingItem?.name,surfaces);
    if (!final || final.y< -2 || Math.abs(final.y-y)>.5 || /flight|landing|_steps_/.test(final.support_id)) return null;
    return {x:gx,z:gz,...final};
  }
  return null;
}
function activatePlacementPin(pt, palletIdx = null) {
  if (!pt) return;
  activePin = { x: pt.x, y: pt.y, z: pt.z, returnMode: BUILDING_STATS.mode };
  pinGroup.position.set(pt.x, pt.y, pt.z);
  pinGroup.visible = true;
  if (BUILDING_STATS.mode !== 'floor3') applyMode('floor3');
  setCeiling(true);
  updateCeilingPolicy();
  if (pinBarEl) pinBarEl.classList.add('show');
  if (palletIdx != null && PALLETS[palletIdx]) {
    // Quick-jump pill: glide down & out directly over THAT exact West ground pallet
    const p = PALLETS[palletIdx];
    const [cx, cz] = palletMid(p);
    startCamFly([cx, 13.0, cz + 15.0], [cx, -4.2, cz], 50, 0.9);
  } else {
    // Smoothly fly OUT to cleanly frame ALL 6 rows/pallets of the grounded West Staging field
    startCamFly([6.0, 18.0, 42.0], [6.0, -4.1, 23.5], 50, 0.9);
  }
}
function cancelPlacementPin() {
  activePin = null;
  pinGroup.visible = false;
  if (pinBarEl) pinBarEl.classList.remove('show');
}
function placeFromYardItem(yardItem) {
  if (!activePin || !yardItem) return null;
  const pin = activePin;
  const sku = yardItem.userData.sku;
  const custom = yardItem.userData.custom ? { ...yardItem.userData.custom } : undefined;
  const x = snapOn ? Math.round(pin.x / FT) * FT : pin.x;
  const z = snapOn ? Math.round(pin.z / FT) * FT : pin.z;
  const yOpt = pin.y;
  const placed = spawnItem(sku, x, z, 0, false, null, { custom, y: yOpt });
  cancelPlacementPin();
  if (placed) {
    select(placed);
    refreshStats();
    const py = placed.position.y;
    // Smoothly fly camera BACK to frame the newly placed item cleanly
    startCamFly([x + 5.2, py + 5.2, z + 6.2], [x, py + 0.8, z], 54, 0.95);
  }
  return placed;
}

// Job 503B P0: the renderer 'contextmenu' listener + #ctxmenu popup are DELETED —
// Right-Click + Drag is now 100% pure Three.js OrbitControls PAN with ZERO popups.
$('#pin-cancel')?.addEventListener('click', () => {
  // Wave 12 Addendum 6c/7/8: ONE clean escape hatch — move-mode cancel, tape cancel, or full
  // placement restore (camera + building mode + ceiling state).
  if (movingItem) { cancelMove(); return; }
  if (toolMode === 'tape_measure') { toggleTapeTool(); return; }
  cancelPlacementFull();
});
// '+ Pin Role / Task' chooser modal (opened by the left-click crosshair flow)
$('#pintool-role')?.addEventListener('click', () => {
  $('#pintoolmodal')?.classList.remove('show');
  openRoleModal(pinSpot); pinSpot = null;
});
$('#pintool-task')?.addEventListener('click', () => {
  $('#pintoolmodal')?.classList.remove('show');
  openTaskModal(pinSpot); pinSpot = null;
});
$('#pintool-cancel')?.addEventListener('click', () => {
  $('#pintoolmodal')?.classList.remove('show'); pinSpot = null;
});
// Explicit LEFT-CLICK tool buttons (+ Place Asset / + Pin Role / Task / + Photo Prop)
document.querySelectorAll('[data-tool]').forEach((b) => b.addEventListener('click', () => {
  const t = b.dataset.tool;
  if (t === 'prop') openPropModal(null);
  else startTool(t);
}));

window.__VIEWER_PIN__ = {
  startTool(kind) { startTool(kind); return true; },
  clickWorldPoint(clientX, clientY) {
    const ok = handleToolClick(+clientX, +clientY);
    return { ok, ...this.getState() };
  },
  placeSkuAtPin(sku) {
    const hit = furnitureRoot.children.find((it) => isYard(it) && it.userData?.sku === sku);
    return hit ? Boolean(placeFromYardItem(hit)) : false;
  },
  cancel() { cancelPlacementPin(); stopTool(); setToolBanner(null); },
  getState: () => ({ tool: toolMode, active: Boolean(activePin), pin: activePin, menuOpen: false }),
};

// ---------------------------------------------------------------- Wave 12 Lane B · ALL-ROOM HUMAN-WALKABLE Scroll Walk
// ONE continuous centripetal THREE.CatmullRomCurve3 for camera position AND look-target through
// TRUE real-life circulation of the REAL 1543 Pearl St architecture — EVERY doorway/stair anchor
// below uses t2g's EXACT verified building-frame coordinates (Wave 12 Addendum 4 ground truth):
//   Entry Pad X[-1.12,+1.12] Z[+10.65,+13.16] Y_bldg 0.210 · F1 cased service door dead-center
//   (X=+1.18, Z=+11.85) paired anchors (0.35)<->(2.05) @ Z=11.85 · Grand Flight X=0 Z+10.65(Y0.21)
//   -> +3.85(Y4.30) eye 1.88->5.95 · F2 Landing (0, +2.80) · Balustrades W[-1.21,-1.12] E[+1.12,+1.21]
//   S[+7.685,+7.775] · Billiards West Door X=-2.30 Z=+7.775 paired (6.85)<->(8.65) · Middle Core
//   X[+1.35,+7.46]: Bath A door X=+2.85 Z=+2.50 · Bath B door X=+4.90 Z=+2.50 · East Anteroom
//   X[+5.55,+7.46] N&S doors X=+6.38 · Switchback X[-7.45,-4.45] Z[+1.10,+7.65] Y 4.30->8.15
//   (2A X=-6.75 -> M2 6.18 -> 2B X=-5.20 -> L3 8.15) · Green Room W<->E door X=-3.88 Z=+12.70
//   paired (-4.65)<->(-3.10). mode='full' THROUGHOUT — ZERO roof-cutaway fly-out!
// Row layout: [posX, posY, posZ, tgtX, tgtY, tgtZ, fov]
const wp = (px, py, pz, tx, ty, tz, fov) => [...bldgToViewer(px, py, pz), ...bldgToViewer(tx, ty, tz), fov];
const WALK = [
  // ---- A · SE hero landing -> animated 1543 Pearl St front double doors -> Entry Pad ----
  wp(16.5, 9.7, 30.8,   -1.5, 6.5,  6.0, 58),    //  0  STILL Hero Landing (SE Pearl & 16th St)
  wp( 6.0, 4.6, 24.0,    0.0, 2.8, 13.5, 60),    //  1  glide toward the recessed vestibule
  wp( 0.0, 1.86, 18.5,   0.0, 1.86, 11.85, 66),  //  2  Pearl St sidewalk apron — doors swing open
  wp( 0.0, 1.86, 14.6,   0.0, 1.86, 11.85, 72),  //  3  threshold (proximity doors ±82°)
  wp( 0.0, 1.86, 13.2,   0.0, 1.86, 11.85, 84),  //  4  through OPEN front glass double doors
  wp( 0.0, 1.86, 11.85,  0.0, 1.86, 10.65, 84),  //  5  ENTRY PAD X[-1.12,+1.12] Z[10.65,13.16]
  // ---- B · F1 TWO ZERO-HIT LOOPS (Wave 13A spine walls X=±[1.12,1.24]; cased doors @ Z=+11.85) ----
  wp( 0.00, 1.86, 11.85, -1.18, 1.86, 11.85, 84),//  6  LOOP 1: West spine door centerline (opening Z[11.30,12.40])
  wp(-1.18, 1.86, 11.85, -3.80, 1.86, 11.85, 84),//  7  through door INTO f1_west_retail (dead-straight tangent = zero wobble!)
  wp(-3.80, 1.86, 11.85, -4.80, 1.86,  0.00, 84),//  8  straight NORTH up the OPEN West bay (partition_north_w is GONE!)
  wp(-4.80, 1.86,  0.00, -5.40, 1.86,-19.00, 84),//  9  NW Bridge & NW Tower F1 (t2c exact anchor; inside nw_tower_f1 bbox)
  wp(-5.40, 1.86,-19.00, -5.70, 1.86,-19.80, 84),// 10  tower F1 U-turn deep anchor (smooth 180 via the tangent field!)
  wp(-5.70, 1.86,-19.80, -4.70, 1.86,-19.00, 84),// 11  back East onto the alley bridge centerline (tangent due-North at the U!)
  wp(-4.70, 1.86,-19.00, -5.00, 1.86,-15.60, 84),//  9g PROVEN bridge centerline South (tower_entry_f1 stays West of us!)
  wp(-5.00, 1.86,-15.60, -4.40, 1.86,-13.40, 84),// 10  PROVEN gallery NW-corner re-entry (wall_brick_f1_north clear!)
  wp(-4.40, 1.86,-13.40, -5.30, 1.86,-11.00, 84),// 10b shift WEST into the open West bay (no partition anymore!)
  wp(-5.30, 1.86,-11.00, -4.50, 1.86,  0.00, 84),// 10c West bay South to the retail anchor (matches LOOP-1 outbound lane!)
  wp(-4.50, 1.86,  0.00, -3.80, 1.86, 11.85, 84),// 12  back into the West Retail Bay
  wp(-3.80, 1.86, 11.85,  0.00, 1.86, 11.85, 84),// 13  East through the West spine door (collinear with wp6-7 = zero wobble!)
  wp( 0.00, 1.86, 11.85,  1.18, 1.86, 11.85, 84),// 14  LOOP 2: East spine door centerline (straight continuation!)
  wp( 1.18, 1.86, 11.85,  4.40, 1.86, 11.00, 84),// 15  through door INTO f1_east_retail (t2c exact anchor)
  wp( 4.40, 1.86, 11.00,  4.40, 1.86,  7.10, 84),// 16  North to the Gallery East portal axis X=+4.40
  wp( 4.40, 1.86,  7.10,  4.40, 1.86,  5.10, 84),// 17  THROUGH East portal X[3.60,5.20] @ Z=6.14 (dead-center!)
  wp( 4.40, 1.86,  5.10,  4.40, 1.86, -6.00, 84),// 18  NORTH GALLERY straight up X=+4.40 (inside f1_north_gallery bbox!)
  wp( 4.40, 1.86, -6.00,  4.80, 1.86,-16.80, 84),// 19  NE Annex (t2c exact anchor; inside ne_annex bbox)
  wp( 4.80, 1.86,-16.80,  4.40, 1.86,  5.10, 84),// 20  return SOUTH (same corridor line = identical clearance!)
  wp( 4.40, 1.86,  5.10,  4.40, 1.86,  7.10, 84),// 21  South through the East portal again
  wp( 4.40, 1.86,  7.10,  4.40, 1.86, 11.85, 84),// 22  South up the East retail bay to the door axis
  wp( 4.40, 1.86, 11.85,  1.30, 1.86, 11.85, 84),// 23  West through the East spine door (dead-straight, edges Z[11.60,12.10])
  wp( 1.30, 1.86, 11.85,  0.20, 1.86, 11.10, 84),// 23b PRE-TURN diagonal SW (keeps the curve 0.3+ off the N jamb corner!)
  wp( 0.20, 1.86, 11.10,  0.00, 1.88, 10.65, 84),// 24  settle onto the grand-stair axis X=0
  // ---- C · STRAIGHT ENCLOSED FRONT GRAND FLIGHT X=0 Z+10.65(Y0.21) -> +3.85(Y4.30), eye 1.88->5.95 ----
  wp( 0.00, 1.88, 10.65,  0.00, 2.40,  9.20, 82),// 37  stair foot dead-center X=0 (t2g eye 1.88)
  wp( 0.00, 2.75,  9.20,  0.00, 3.30,  7.80, 82),// 38  climbing straight NORTH (treads rise smoothly)
  wp( 0.00, 3.59,  7.80,  0.00, 4.20,  6.40, 82),// 39  mid-flight (enclosed stair box walls)
  wp( 0.00, 4.42,  6.40,  0.00, 5.10,  5.00, 82),// 40  upper flight
  wp( 0.00, 5.26,  5.00,  0.00, 5.95,  3.85, 82),// 41  final treads under the F2 landing slab
  wp( 0.00, 5.95,  3.85,  0.00, 5.95,  2.80, 84),// 42  arrival onto the SOLID Floor 2 Landing
  wp( 0.00, 5.95,  2.80, -2.30, 5.95,  4.20, 84),// 43  F2 Landing — turn West/South around balustrade
  // ---- D · Floor 2: Billiards -> anteroom -> baths -> Grand Hall -> stage -> corridor ----
  wp(-2.30, 5.95,  4.20, -2.30, 5.95,  6.85, 84),// 44  line up West Billiards Door X=-2.30
  wp(-2.30, 5.95,  6.85, -2.30, 5.95,  7.775, 84),// 45  West Billiards Door OUTSIDE anchor (t2g pair)
  wp(-2.30, 5.95,  7.775, -2.30, 5.95,  8.65, 84),// 46  exact doorway centerline Z=+7.775
  wp(-2.30, 5.95,  8.65, -1.50, 5.95, 11.40, 84),// 47  INSIDE Billiards Lounge anchor
  wp(-1.50, 5.95, 11.40,  4.50, 5.80, 11.80, 84),// 48  tables, pendants, IOOF seal sweep
  wp( 0.10, 5.95, 11.60,  5.50, 5.85, 12.20, 84),// 49  panoramic sweep
  wp( 3.60, 5.95, 10.60,  6.38, 5.95,  8.65, 84),// 50  drift East toward East Billiards Door X=+6.38
  wp( 6.38, 5.95,  8.65,  6.38, 5.95,  7.775, 84),// 51  East Billiards Door INSIDE anchor
  wp( 6.38, 5.95,  7.775, 6.38, 5.95,  7.00, 84),// 52  exact centerline Z=+7.775
  wp( 6.38, 5.95,  7.00,  6.38, 5.95,  5.60, 84),// 53  Tiny East Anteroom (dresser) X[5.55,7.46]
  wp( 6.38, 5.95,  5.60,  6.38, 5.95,  4.00, 84),// 54  anteroom N door centerline X=+6.38
  wp( 6.38, 5.95,  3.20,  6.38, 5.95,  2.55, 84),// 55  Anteroom N doorway approach — centerline X=+6.38 (cut X[5.90,6.85])
  wp( 6.38, 5.95,  2.55,  6.38, 5.95,  1.65, 84),// 56  THROUGH anteroom N doorway into the Cross-Hallway (Z=1.65)
  wp( 6.38, 5.95,  1.65,  4.90, 5.95,  1.65, 84),// 57  strictly OUT in the North Cross-Hallway Z=+1.65 — face West
  wp( 4.90, 5.95,  1.65,  4.90, 5.95,  4.60, 84),// 58  Bath B T-anchor: line up door axis X=+4.90 (cut X[4.425,5.375])
  wp( 4.90, 5.95,  4.60,  4.90, 5.95,  6.40, 84),// 59  DEEP into Bath B bay (Z=4.60 >= 4.2 room-bbox gate; clears WC top 5.25)
  wp( 4.90, 5.95,  1.65,  2.85, 5.95,  1.65, 84),// 60  Bath B peek -> back out to the hallway (T-return)
  wp( 2.85, 5.95,  1.65,  2.85, 5.95,  4.60, 84),// 61  Bath A T-anchor: line up door axis X=+2.85 (cut X[2.375,3.325])
  wp( 2.85, 5.95,  4.60,  2.85, 5.95,  6.40, 84),// 62  DEEP into Bath A bay (Z=4.60 room-bbox gate; clears WC/vanity)
  wp( 2.85, 5.95,  1.65,  3.418, 5.95,  1.65, 84),// 63  Bath A peek -> hallway East along Z=+1.65 to the SE door axis
  wp( 3.418, 5.95, 1.65,  3.418, 5.95,  0.933, 84),// 64 SE Grand Hall Door OUTSIDE anchor
  wp( 3.418, 5.95, 0.933, 3.418, 5.95,  0.10, 84),// 65  exact doorway centerline Z=0.933
  wp( 3.418, 5.95, 0.10,  2.60, 6.00, -1.80, 84),// 66  INSIDE Grand Hall anchor -> glide in
  wp( 2.60, 5.95, -1.80,  1.20, 7.60, -9.00, 84),// 67  entering Grand Hall drift SW
  wp( 1.40, 6.00, -4.20, -0.20, 9.60, -11.6, 84),// 68  HERO SWEEP: stage + cove + pendants
  wp( 1.20, 5.95, -8.00,  1.20, 5.60, -11.6, 84),// 69  approach the 3-riser Stage Steps
  wp( 1.20, 5.95,-10.60,  1.20, 6.40, -12.2, 84),// 70  stage steps foot
  wp( 1.20, 6.40,-11.60,  1.20, 6.20, -6.00, 84),// 71  UP onto Grand Hall Stage Dais (Y_bldg 6.40)
  wp( 1.20, 6.40,-12.40, -0.60, 6.30, -2.00, 84),// 72  dais panorama over the whole hall
  wp( 1.20, 6.40,-11.60,  1.20, 5.95, -10.4, 84),// 73  back DOWN the 3 risers
  wp( 1.20, 5.95,-10.40,  0.20, 5.95, -8.60, 84),// 74  hall floor again
  wp(-2.60, 5.95, -8.60, -3.40, 5.95, -7.60, 84),// 75  sweep West across open Grand Hall floor (clear of West Tier-1 chairs!)
  wp(-3.40, 5.95, -7.60, -3.40, 5.95, -1.60, 84),// 76  North/South aisle clear of West Tier-1 armchairs
  wp(-3.40, 5.95, -1.60, -4.40, 5.95, -0.55, 84),// 77a swing clear North of chamfer_rear_balcony
  wp(-4.40, 5.95, -0.55, -5.20, 5.95, +0.50, 84),// 77b strip-clearing chord (closest approach >0.45m off chamfer!)
  wp(-5.20, 5.95, +0.50, -5.85, 5.95, +0.58, 84),// 78  SW stair-foot DOOR approach dead-center Z=+0.58 (cut Z[+0.05,+1.00])
  wp(-5.85, 5.95, +0.58, -6.42, 5.95, +0.68, 84),// 79  THROUGH the SW stair-foot door into corridor (heading SW so turn bows West!)
  wp(-6.42, 5.95, +0.68, -6.48, 5.95, +0.40, 84),// 80a clear West bow past wc_stair_door_casing (-6.03 -> 0.45m margin!)
  wp(-6.48, 5.95, +0.40, -6.32, 5.95, -0.45, 84),// 80b dead-center between open leaf (-6.02) and stair flight (-6.62) = 0.30m BOTH sides!
  wp(-6.32, 5.95, -0.45, -6.30, 5.95, -2.00, 84),// 80c INTO the locker corridor heading North (lane X=-6.30 mid-gap!)
  wp(-6.30, 5.95, -2.00, -6.30, 5.95, -8.00, 84),// 81  corridor North (mass face -6.62 East-clear 0.32; lockers West <=-7.02)
  wp(-6.30, 5.95, -8.00, -6.30, 5.95,-13.50, 84),// 82  corridor North to the elevator approach (open air all the way!)
  wp(-6.30, 5.95,-13.50, -6.45, 5.95,-13.70, 84),// 83  jog onto the elevator axis X=-6.45
  wp(-6.45, 5.95,-13.70, -6.45, 5.95,-15.40, 84),// 84  North through the cased Elevator doorway (capsule [-6.70,-6.20] = 0.25 margins!)
  wp(-6.45, 5.95,-13.70, -6.45, 5.95,-15.40, 84),// 84  North through the cased Elevator doorway (capsule [-6.70,-6.20] = 0.25 margins!)
  wp(-6.45, 5.95,-15.40, -5.60, 5.95,-16.80, 84),// 85  F2 NW Skybridge (glazed connector)
  wp(-5.60, 5.95,-16.80, -5.20, 5.95,-18.40, 84),// 86  onto NW Elevator Tower F2 (inside nw_tower_f2 bbox!)
  wp(-5.20, 5.95,-18.40, -5.80, 5.95,-19.20, 84),// 87  tower F2 interior sweep
  wp(-5.80, 5.95,-19.20, -5.60, 5.95,-16.80, 84),// 88  back out to the skybridge
  wp(-5.60, 5.95,-16.80, -6.45, 5.95,-15.40, 84),// 89  skybridge return to the elevator axis
  wp(-6.45, 5.95,-15.40, -6.45, 5.95,-13.70, 84),// 90  South through the Elevator doorway (axis X=-6.45, 0.25 margins!)
  wp(-6.45, 5.95,-13.70, -6.30, 5.95,-13.50, 84),// 91  jog East onto the corridor lane X=-6.30 (mid-gap: 0.32 mass / 0.35 partition!)
  wp(-6.30, 5.95,-13.50, -6.30, 5.95, -8.00, 84),// 92  corridor sweep South (lockers West X<=-7.02 / partition East X=-5.95)
  wp(-6.30, 5.95, -8.00, -6.30, 5.95, -5.00, 84),// 93  corridor South mid-lane collinear anchor (kills any residual CR bow!)
  wp(-6.30, 5.95, -5.00, -6.30, 5.95, -2.00, 84),// 93b corridor South past the steep-stair lane (mass West of X=-6.62!)
  wp(-6.30, 5.95, -2.00, -6.30, 5.95, -1.20, 82),// 94  hold lane X=-6.30 DEAD STRAIGHT (dense anchors kill CR bow into the mass!)
  wp(-6.30, 5.95, -1.20, -6.30, 5.95, -0.50, 82),// 94a mid-lane collinear anchor (right rays stay >=0.32 off the mass face!)
  wp(-6.30, 5.95, -0.50, -6.30, 5.95, +0.30, 82),// 94b hold lane DEAD STRAIGHT through leaf+casing bands (0.28/0.27 clearances!)
  wp(-6.30, 5.95, +0.30, -6.30, 5.95, +1.10, 82),// 94c continue past the casing North end (+1.04) before turning
  wp(-6.30, 5.95, +1.10, -6.70, 5.98, +1.00, 82),// 94d NOW turn West (over the low South treads; mass top < eye here!)
  wp(-6.70, 5.98, +1.00, -7.00, 6.00, +0.75, 82),// 94e settle onto the 18-riser STEEP BALCONY STAIR foot dead-center
  wp(-7.00, 6.00, +0.75, -7.00, 6.60, -0.30, 82),// 91  18-riser STEEP BALCONY STAIR foot dead-center (tread 4.30 + eye 1.70; slab underside 8.04!)
  wp(-7.00, 6.60, -0.30, -7.00, 7.30, -1.30, 82),// 92  climbing steep UNDER balc_south_landing_floor (capsule top MUST stay < 8.04!)
  wp(-7.00, 7.30, -1.30, -7.00, 7.90, -2.30, 82),// 93  upper treads — deck stair cut Z[-2.94,-1.35] opens overhead ahead
  wp(-7.00, 7.90, -2.30, -7.00, 8.70, -2.95, 82),// 94  cresting through the deck cut — bottom edge MUST stay > 8.15 deck!
  wp(-7.00, 8.70, -2.95, -6.90, 8.90, -3.30, 84),// 95  ONTO the deck past the cut North edge (rail zone Z>=-2.94 cleared)
  wp(-6.90, 8.90, -3.30, -6.60, 9.80, -3.60, 84),// 96  rise to standing eye on the 30 m² RECESSED BALCONY (FFL 8.15)
  wp(-5.60, 9.80, -4.40, -6.30, 9.80, -3.55, 84),// 95  GRAND HALL AERIAL REVEAL: rim glide South-West along the wrap-shaft (N of the stair hood!)
  wp(-6.30, 9.80, -3.55, -5.35, 9.80, -3.20, 84),// 95b rim South-East — stays North of the hood (zb<=-3.20, hood starts ~-2.9)!
  wp(-5.35, 9.80, -3.20, -5.18, 9.80, -2.75, 84),// 95c creep S past the hood NE corner — X>=-5.35 keeps nx whiskers East of the face (-5.56)!
  wp(-5.18, 9.80, -2.75, -1.00, 6.50, -5.00, 84),// 95d PANORAMA: gaze SE down into the Grand Hall & dais (path turns next)
  wp(-5.23, 9.80, -2.80, -5.35, 9.80, -3.20, 84),// 95e turn — retrace North/West back to the rim (same clean chords both ways)
  wp(-5.35, 9.80, -3.20, -6.30, 9.80, -3.55, 84),// 95f rim return
  wp(-6.30, 9.80, -3.55, -5.60, 9.80, -4.40, 84),// 95g back to the panoramic balcony edge
  wp(-5.60, 9.80, -4.40, -5.20, 9.80, -5.60, 84),// 96  balcony sweep along the hall void (proven)
  // ---- E · Mezzanine/F3: NW corridor -> skybridge -> tower F3 -> back down -> switchback 2A/2B ----
  wp(-5.60, 9.80, -6.80, -6.40, 9.80,-10.50, 84),// 97  F3 NW Corridor northbound
  wp(-6.40, 9.80,-10.50, -6.40, 9.80,-13.40, 84),// 98  corridor toward the F3 skybridge head
  wp(-6.40, 9.80,-13.40, -6.00, 9.80,-15.60, 84),// 99  F3 Skybridge approach
  wp(-6.00, 9.80,-15.60, -5.40, 9.80,-17.00, 84),// 100 onto the glazed F3 connector
  wp(-5.40, 9.80,-17.00, -5.20, 9.80,-18.60, 84),// 101 NW Elevator Tower F3
  wp(-5.20, 9.80,-18.60, -5.80, 9.80,-19.20, 84),// 102 tower F3 interior sweep
  wp(-5.80, 9.80,-19.20, -5.40, 9.80,-17.00, 84),// 103 back out to the skybridge
  wp(-5.40, 9.80,-17.00, -6.00, 9.80,-15.60, 84),// 104 skybridge return
  wp(-6.00, 9.80,-15.60, -6.40, 9.80,-12.50, 84),// 105 re-enter F3 NW corridor
  wp(-6.40, 9.80,-12.50, -6.40, 9.80, -7.00, 84),// 106 corridor southbound
  wp(-6.40, 9.80, -7.00, -6.20, 9.80, -4.20, 84),// 107 back onto the recessed balcony edge
  wp(-6.20, 9.80, -4.20, -6.65, 9.80, -3.90, 82),// 108 line up the steep stair descent at the t2c top anchor
  wp(-6.65, 9.80, -3.90, -7.00, 9.20, -3.55, 82),// 110 DOWN the steep balcony stair — gentle ramp, bottom edge > 8.15!
  wp(-7.00, 9.20, -3.55, -7.00, 8.90, -3.20, 82),// 111 upper treads at the deck-cut North edge (rail zone cleared South)
  wp(-7.00, 8.90, -3.20, -7.00, 8.70, -2.95, 82),// 112 hold Y>=8.70 across the cut edge (bottom 8.45 = 0.30 over deck!)
  wp(-7.00, 8.70, -2.95, -7.00, 7.90, -2.30, 82),// 113 steep descent through the deck cut Z[-2.94,-1.35]
  wp(-7.00, 7.90, -2.30, -7.00, 7.30, -1.30, 82),// 111 under balc_south_landing_floor — capsule top MUST stay < 8.04!
  wp(-7.00, 7.30, -1.30, -7.00, 6.60, -0.30, 82),// 112 lower steep treads
  wp(-7.00, 6.60, -0.30, -7.00, 6.00, +0.75, 82),// 113 last treads to the foot
  wp(-7.00, 6.00, +0.75, -6.50, 5.95, +0.48, 82),// 114 OFF the stair onto the corridor floor at the stair-foot door
  wp(-6.50, 5.95, +0.48, -5.85, 5.95, +0.46, 84),// 113a dead-center approach through SW stair-foot door (cut Z[+0.05,+1.00])
  wp(-5.85, 5.95, +0.46, -5.20, 5.95, +0.42, 84),// 113b clean collinear exit past wc_stair_door_casing (0.53m margin!)
  wp(-5.20, 5.95, +0.42, -4.35, 5.95, -0.50, 84),// 114 Grand Hall SW strip (clear of M2 & chamfer_rear_balcony)
  wp(-4.35, 5.95, -0.50,  3.418, 5.95, -0.60, 84),// 116 across the Grand Hall floor to due North of the SE door axis
  wp( 3.418, 5.95, -0.60,  3.418, 5.95, +0.10, 84),// 117 align dead-center North of the SE Grand Hall Door (X=3.418)
  wp( 3.418, 5.95, +0.10,  3.418, 5.95, +1.65, 84),// 118 out the SE Grand Hall Door — straight South, NO bend (jambs X[2.96,3.88])
  wp( 3.418, 5.95, +1.65,  1.00, 5.95, +1.90, 84),// 117 F2 Landing/hallway — stay EAST of X=-3.90 until Z=+6.85!
  wp( 1.00, 5.95, +1.90, -2.00, 5.95, +4.60, 84),// 118 solid F2 slab West of the stair opening, East of the throat
  wp(-2.00, 5.95, +4.60, -3.00, 5.95, +6.85, 84),// 119 continue South staying East of X=-3.90 (M2 clearance!)
  wp(-3.00, 5.95, +6.85, -6.75, 5.95, +6.85, 82),// 120 turn WEST at Z=+6.85 to the Flight 2A foot (t2c fix 5)
  wp(-6.75, 6.10,  6.40, -6.75, 6.90,  4.60, 82),// 118 climbing Flight 2A (F2 4.30 -> M2 6.18)
  wp(-6.75, 6.90,  4.60, -6.75, 7.60,  3.00, 82),// 119 mid Flight 2A (2.03 m IBC headroom)
  wp(-6.75, 7.65,  2.85, -6.75, 7.65,  2.05, 82),// 120 Flight 2A top -> Mid-Landing M2 (eye 7.65: top 7.90 < deck underside 8.04!)
  wp(-6.75, 7.65,  2.05, -5.20, 7.65,  2.05, 82),// 121 M2 West -> U-turn East (UNDER stair_landing_f3_west slab!)
  wp(-5.20, 7.65,  2.05, -5.20, 8.30,  3.80, 82),// 122 M2 East -> line up Flight 2B (East lane)
  wp(-5.20, 8.30,  2.85, -5.20, 9.00,  4.80, 82),// 123 climbing Flight 2B (M2 -> F3 8.15)
  wp(-5.20, 9.00,  4.50, -5.20, 9.80,  6.60, 82),// 124 mid Flight 2B
  wp(-5.20, 9.80,  6.20, -5.20, 9.80,  6.95, 82),// 125 Flight 2B arrival onto Floor 3 Landing L3
  // ---- Wave 13B Floor 3: Consolidated SW Workshop/Board Room -> 3rd-Floor Bathroom -> Relocated North Kitchen -> NW Sky Lounge Archway! ----
  wp(-5.20, 9.80,  6.95, -3.40, 9.80,  6.95, 84),// 126 L3 -> East across F3 Hallway to Workshop Room double door
  wp(-3.40, 9.80,  6.95, -3.40, 9.80,  7.74, 84),// 127 Workshop Room North double door OUTSIDE anchor X=-3.40
  wp(-3.40, 9.80,  7.74, -3.40, 9.80,  8.95, 84),// 128 straight through 1.60m Workshop double doorway centerline Z=7.74
  wp(-3.40, 9.80,  8.95, -1.60, 9.80,  9.20, 84),// 129 INSIDE 25-30 person SW Workshop / Board Room (North aisle)
  wp(-1.60, 9.80,  9.20, -5.20, 9.45, 13.60, 84),// 130 pan SW across 12-chair Board Table & Pearl St Arches #1/#2
  wp(-5.40, 9.80,  9.20, -1.40, 9.45, 13.40, 84),// 131 sweep across unified open Workshop Room (ZERO middle divider!)
  wp(-3.40, 9.80,  8.95, -3.40, 9.80,  7.74, 84),// 132 return to Workshop double doorway
  wp(-3.40, 9.80,  7.74, -3.40, 9.80,  6.625,84),// 133 exit onto F3 Hallway aligned to 3rd-Floor Bathroom door
  wp(-3.40, 9.80,  6.625,-2.15, 9.80,  6.625,84),// 134 3rd-Floor Bathroom West doorway approach Z=+6.625
  wp(-2.15, 9.80,  6.625,-1.30, 9.80,  6.625,84),// 135 through 0.95m Bathroom doorway centerline X=-2.15
  wp(-1.30, 9.80,  6.625,-0.35, 9.40,  6.625,84),// 136 INSIDE compact 3rd-Floor Bathroom (WC + vanity + mirror)
  wp(-2.15, 9.80,  6.625,-3.05, 9.80,  6.625,84),// 137 exit 3rd-Floor Bathroom back into F3 Hallway
  wp(-3.05, 9.80,  6.625,-3.05, 9.80,  5.25, 84),// 138 turn North toward Relocated Catering Kitchen South door X=-3.05
  wp(-3.05, 9.80,  5.25, -3.05, 9.80,  4.55, 84),// 139 Kitchen South doorway OUTSIDE anchor X=-3.05
  wp(-3.05, 9.80,  4.55, -3.05, 9.80,  3.485,84),// 140 straight through 1.20m Kitchen doorway into Relocated North Kitchen
  wp(-3.05, 9.80,  3.485,-2.20, 9.50,  1.45, 84),// 141 INSIDE Relocated North Kitchen (range, hood, fridge, island against Great Hall South wall!)
  wp(-1.20, 9.80,  3.485, 0.00, 9.80,  3.485,84),// 142 turn East along aligned NW Sky Lounge Archway axis Z=+3.485
  wp( 0.00, 9.80,  3.485, 0.95, 9.80,  3.485,84),// 143 straight through NW Kitchen->Sky Lounge Archway (X=0, Z=+3.485, clear of piano!)
  wp( 0.95, 9.80,  3.485, 2.20, 9.60,  6.00, 84),// 144 NW Sky Lounge arrival — piano North, banquet hall South!
  wp( 1.35, 9.80,  4.65,  3.75, 9.60,  9.50, 84),// 145 clear diagonal aisle into Sky Lounge center
  wp( 3.75, 9.80,  6.80,  3.50, 9.55, 13.80, 84),// 146 F3 SKY LOUNGE & Pearl St Arches #3/#4!
  wp( 3.75, 9.80,  9.50,  5.20, 9.60, 14.00, 82),// 147 Sky Lounge panoramic sweep (mode='full'!)
  // ---- F · REAL ground-floor exit via NW Archway -> Kitchen -> F3 Hallway -> Stairs -> Pearl St -> West Pallets ----
  wp( 3.75, 9.80,  6.80,  1.35, 9.80,  4.65, 82),// 148 leave Sky Lounge northbound
  wp( 1.35, 9.80,  4.65,  0.95, 9.80,  3.485,82),// 149 line up with NW Archway Z=+3.485
  wp( 0.95, 9.80,  3.485, 0.00, 9.80,  3.485,82),// 150 westbound through NW Archway centerline X=0
  wp( 0.00, 9.80,  3.485,-1.20, 9.80,  3.485,82),// 151 back into North Catering Kitchen
  wp(-1.20, 9.80,  3.485,-3.05, 9.80,  3.485,82),// 152 across Kitchen to South doorway X=-3.05
  wp(-3.05, 9.80,  3.485,-3.05, 9.80,  4.55, 82),// 153 straight through Kitchen South doorway
  wp(-3.05, 9.80,  4.55, -3.05, 9.80,  5.45, 82),// 154 back into F3 Hallway
  wp(-3.05, 9.80,  5.45, -3.40, 9.80,  6.95, 82),// 155 F3 Hallway South to L3 alignment
  wp(-3.40, 9.80,  6.95, -5.20, 9.80,  6.95, 82),// 156 L3 westbound to Flight 2B top
  wp(-5.20, 9.80,  6.95, -5.20, 9.00,  4.80, 82),// 155 DOWN Flight 2B (F3 -> M2)
  wp(-5.20, 9.00,  4.80, -5.20, 8.30,  2.85, 82),// 156 mid Flight 2B descent
  wp(-5.20, 8.30,  2.85, -5.20, 7.83,  2.05, 82),// 157 Flight 2B bottom -> M2
  wp(-5.20, 7.83,  2.05, -6.75, 7.83,  2.05, 82),// 158 M2 West -> U-turn onto Flight 2A top
  wp(-6.75, 7.83,  2.05, -6.75, 6.90,  4.60, 82),// 159 DOWN Flight 2A (M2 -> F2)
  wp(-6.75, 6.90,  4.60, -6.75, 6.10,  6.40, 82),// 160 mid Flight 2A descent
  wp(-6.75, 6.10,  6.40, -6.00, 5.95,  7.10, 82),// 161 Flight 2A bottom -> solid F2 landing
  wp(-6.00, 5.95,  7.10, -4.60, 5.95,  6.90, 84),// 162 F2 south landing — head East around throat
  wp(-4.60, 5.95,  6.90, -4.00, 5.95,  5.20, 84),// 163 solid F2 slab northbound
  wp(-4.00, 5.95,  5.20, -2.60, 5.95,  4.00, 84),// 164 toward the front stair head
  wp(-2.60, 5.95,  4.00,  0.00, 5.95,  3.85, 84),// 165 F2 Landing center — front stair dead ahead!
  wp( 0.00, 5.95,  3.85,  0.00, 5.26,  5.00, 82),// 166 STRAIGHT DOWN the wide enclosed front stair
  wp( 0.00, 5.26,  5.00,  0.00, 4.42,  6.40, 82),// 167 descending treads
  wp( 0.00, 4.42,  6.40,  0.00, 3.59,  7.80, 82),// 168 mid descent
  wp( 0.00, 3.59,  7.80,  0.00, 2.75,  9.20, 82),// 169 lower treads
  wp( 0.00, 2.75,  9.20,  0.00, 1.88, 10.65, 82),// 170 final treads
  wp( 0.00, 1.88, 10.65,  0.00, 1.86, 11.85, 84),// 171 stair foot — Entry Pad (doors re-open!)
  wp( 0.00, 1.86, 11.85,  0.00, 1.86, 14.60, 84),// 172 Entry Pad -> animated doors swing wide
  wp( 0.00, 1.86, 13.20,  0.00, 1.86, 16.50, 80),// 173 through the OPEN front double doors
  // ---- Wave 15 Finale: walk out onto Pearl St & pull back cleanly to the iconic 1899 SE Pearl & 16th St corner hero shot! ----
  wp( 0.00, 1.86, 16.50,  4.00, 2.20, 19.50, 66),// 174 OUTSIDE onto 1543 Pearl St sidewalk
  wp( 4.00, 2.20, 19.50,  9.50, 3.80, 23.00, 62),// 175 glide East-South-East along Pearl St
  wp( 9.50, 3.80, 23.00, 14.00, 6.80, 27.50, 58),// 176 rise smoothly framing Pearl & 16th St sandstone piers
  wp(16.50, 9.70, 30.80, -1.50, 6.50,  6.00, 54),// 177 FINAL: iconic 1899 Odd Fellows Club SE Pearl & 16th St corner hero shot!
];
const posCurve = new THREE.CatmullRomCurve3(
  WALK.map((w) => new THREE.Vector3(w[0], w[1], w[2])), false, 'centripetal', 0.5);
const tgtCurve = new THREE.CatmullRomCurve3(
  WALK.map((w) => new THREE.Vector3(w[3], w[4], w[5])), false, 'centripetal', 0.5);
// Fine arc-length table (2000 divisions) so getPointAt(u) maps u -> arc length almost exactly;
// the default 200 divisions let discrete frame steps overshoot the 1.2 m/s cap by ~2%.
posCurve.arcLengthDivisions = 2000;
tgtCurve.arcLengthDivisions = 2000;
const CURVE_LEN = Math.max(posCurve.getLength(), 1);
// Chord-cumulative u per waypoint — smooth FOV interpolation + West-yard reveal trigger.
const WP_U = [0];
{
  let acc = 0;
  for (let i = 1; i < WALK.length; i++) {
    const a = WALK[i - 1], b = WALK[i];
    acc += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    WP_U.push(acc);
  }
}
const WP_LEN = WP_U[WP_U.length - 1] || 1;
// Wave 12 Lane B: West Staging Pallets stay hidden until the camera steps OUT onto Pearl St and
// turns West around the SW corner (waypoint 175), revealing cleanly in mode='full' for the finale.
{
  const yi = WALK.findIndex((w) => Math.abs(w[0] + 7.5) < 0.01 && Math.abs(w[2] - 18.0) < 0.01);
  YARD_REVEAL_U = WP_U[Math.max(0, yi)] / WP_LEN;
}
function sampleFov(t) {
  const x = THREE.MathUtils.clamp(t, 0, 1) * Math.max(WALK.length - 1, 1);
  const i = Math.min(Math.floor(x), WALK.length - 2);
  const f0 = x - i;
  const s = f0 < 0.5 ? 2 * f0 * f0 : 1 - Math.pow(-2 * f0 + 2, 2) / 2;   // smoothstep
  return WALK[i][6] + (WALK[i + 1][6] - WALK[i][6]) * s;
}
// ================================================================ Job 703 · Scroll-Walk Rail (default nav)
const RAIL_DUR = 85;                             // ~80–90 s full Play (hard speed caps still apply)
// railTau, railTauTarget, railPlaying hoisted above applyFurnitureModeVisibility()
// Wave 12 Lane B P2: FULL unlimited 360° horizontal yaw + ±82° vertical pitch look on tour.
let lookYaw = 0, lookPitch = 0;                 // UNLIMITED yaw · pitch clamped ±82° (zero gimbal flip)
let lookEase = null;                            // { t, dur, fromYaw, fromPitch } smooth Reset-Look ease
const _rp = new THREE.Vector3(), _rt = new THREE.Vector3(), _rd = new THREE.Vector3();
const _ra = new THREE.Vector3(), _rb = new THREE.Vector3(), _rr = new THREE.Vector3();
const _RUP = new THREE.Vector3(0, 1, 0);
const PITCH_LIM = THREE.MathUtils.degToRad(75); // ±75° look clamp (t2h QA contract) — below gimbal flip

// Job 703 anti-seasick telemetry (observed maxima for the headless QA gate).
const railTelemetry = { maxTauSpeed: 0, maxWorldSpeed: 0 };
const _railPrevPos = new THREE.Vector3();
let railPrevPosValid = false;
function sampleRailPose() {
  const u = THREE.MathUtils.clamp(railTau, 0, 1);
  const t = posCurve.getUtoTmapping(u);           // R2-P1-1: phase-lock posCurve & tgtCurve (zero drift!)
  posCurve.getPoint(t, _rp);
  tgtCurve.getPoint(t, _rt);
  // Wave 12 Lane B P1: mode='full' THROUGHOUT the ENTIRE all-room tour — ZERO roof-cutaway
  // fly-out, ZERO mid-tour applyMode('floor3') flip! Only a STILL boot guard remains so an
  // explicit ?mode= cutaway request is never clobbered.
  const wantMode = 'full';
  if ((railPlaying || railTau > 0.0005) && wantMode !== BUILDING_STATS.mode) applyMode(wantMode);
  applyFurnitureModeVisibility();
  return sampleFov(t);
}
function applyRailPose() {
  const fov = sampleRailPose();
  updateEntranceDoors(railTau);                      // Wave 10: doors track tau IMMEDIATELY (headless-audit safe)
  camera.position.copy(_rp);
  _rd.subVectors(_rt, _rp);
  if (lookYaw !== 0 || lookPitch !== 0) {
    // Addendum 17a · TRUE gimbal-free 360° in-place rotation: decompose the spline direction
    // into spherical yaw/pitch FIRST, then add the look offsets — never chain axis-angle onto
    // a tilted stair/cove vector (zero roll, zero gimbal lock, pure 360° wraparound).
    const len = _rd.length() || 1;
    const baseYaw = Math.atan2(_rd.x, _rd.z);
    const basePitch = Math.asin(THREE.MathUtils.clamp(_rd.y / len, -0.99, 0.99));
    const finalYaw = baseYaw + lookYaw;                                  // unlimited 360°!
    const finalPitch = THREE.MathUtils.clamp(basePitch + lookPitch, -LOOK_PITCH_LIM, LOOK_PITCH_LIM);
    const cp = Math.cos(finalPitch);
    _rd.set(Math.sin(finalYaw) * cp, Math.sin(finalPitch), Math.cos(finalYaw) * cp).multiplyScalar(len);
  }
  _rt.copy(_rp).add(_rd);
  camera.up.set(0, 1, 0);                        // locked upright — zero roll / zero flip
  camera.lookAt(_rt);
  // Wave 12 P4: the live FOV slider owns the lens once touched (fovManual); otherwise the
  // per-waypoint tour FOV (82–85° rooms / 58° hero) drives it.
  if (!fovManual && Math.abs(camera.fov - fov) > 0.02) { camera.fov = fov; camera.updateProjectionMatrix(); }
  controls.target.copy(_rt);                      // seamless Free-Explore handover target
  // Wave 12B: keep touch Tour Progress Scrubber synced live with railTau
  const scrub = $('#tour-scrub-range');
  if (scrub && document.activeElement !== scrub) scrub.value = String(Math.round(railTau * 1000));
  const pct = $('#tour-scrub-pct');
  if (pct) pct.textContent = Math.round(railTau * 100) + '%';
}
function railUpdate(dt) {
  if (navMode !== 'rail' || camAnim || !(dt > 0)) { railPrevPosValid = false; return; }
  // Job 703 anti-seasick HARD CAP scaled by the Wave-12 Tour Speed multiplier: world camera
  // speed NEVER exceeds 1.2 m/s × tourSpeed and dTau/dt <= 0.055/s × tourSpeed.
  // Addendum 10b: responsive pace — base world travel ~4.0 m/s at 1× (the old 1.2 m/s gate made
  // the 435 m all-room route crawl), still hard-capped & silky-inertial, ZERO wall hits.
  const maxSpeedTau = Math.min(0.055 * tourSpeed, (4.0 * tourSpeed) / CURVE_LEN);
  if (railPlaying) {
    railTauTarget = Math.min(1, railTauTarget + (dt * tourSpeed) / RAIL_DUR);
    if (railTauTarget >= 1) { railPlaying = false; updatePlayBtn(); broadcastState(); }
  }
  let step = (railTauTarget - railTau) * Math.min(1, dt * 5.5);   // silky inertial damping
  const maxStep = maxSpeedTau * dt;
  if (Math.abs(step) > maxStep) step = Math.sign(step) * maxStep;
  const prevTau = railTau;
  const hadPrev = railPrevPosValid;
  _railPrevPos.copy(camera.position);                              // previous frame's rendered pose
  railTau = THREE.MathUtils.clamp(railTau + step, 0, 1);            // NO epsilon snap — pure damped approach
  applyRailPose();
  if (hadPrev) {
    railTelemetry.maxTauSpeed = Math.max(railTelemetry.maxTauSpeed, Math.abs(railTau - prevTau) / dt);
    railTelemetry.maxWorldSpeed = Math.max(railTelemetry.maxWorldSpeed, camera.position.distanceTo(_railPrevPos) / dt);
  }
  railPrevPosValid = true;
}
function updatePlayBtn() {
  const b = $('#rail-play');
  if (!b) return;
  b.textContent = railPlaying ? '⏸ Pause' : '▶ Play';
  b.classList.toggle('live', railPlaying);
}
function railTogglePlay() {
  if (navMode !== 'rail') setNavMode('rail');
  railPlaying = !railPlaying;
  if (railPlaying && railTauTarget >= 0.999) { railTauTarget = 0; railTau = 0; }
  updatePlayBtn();
  broadcastState();
}
function railReset() {
  railPlaying = false;
  railTauTarget = 0; railTau = 0;
  lookYaw = 0; lookPitch = 0;
  applyRailPose();
  updatePlayBtn();
  broadcastState();
}
function setNavMode(m) {
  navMode = m === 'free' ? 'free' : 'rail';
  const free = navMode === 'free';
  controls.enabled = free;
  ghostFly.setEnabled(free && walkPref);          // WASD walk ONLY in Free Explore
  $('#nav-rail')?.classList.toggle('on', !free);
  $('#nav-free')?.classList.toggle('on', free);
  const hint = $('#hintpill');
  if (hint) hint.textContent = 'Middle-drag or Arrows: Look · Right-drag or ▲/▼: Up & Down · Click or WASD: Fly';
  if (!free) { lookYaw = 0; lookPitch = 0; applyRailPose(); }
  else {
    // Wave 12 Addendum 2: FIRST-PERSON handover — park controls.target ~1.5 m along the current
    // 3D gaze vector so dragging looks naturally UP at ceilings/balconies & DOWN at floors/stairs.
    const g = new THREE.Vector3();
    camera.getWorldDirection(g);
    controls.target.copy(camera.position).addScaledVector(g, 1.5);
    controls.update();
  }
  updateResumePill();
  $('#tour-scrubber')?.classList.toggle('hidden', free);
  applyFurnitureModeVisibility();
  broadcastState();
}
// Scroll-wheel rail: smooth eased tau in [0,1] — preventDefault so the page never scrolls.
renderer.domElement.addEventListener('wheel', (ev) => {
  if (navMode !== 'rail') return;                  // Free Explore: pure OrbitControls zoom
  ev.preventDefault();
  // Addendum 10b: ~1.8 m of arc length per 100-unit wheel notch at 1×, scaled by the speed
  // multiplier; extreme flings stay clamped (anti-seasick) and damping keeps it silky.
  const dy = THREE.MathUtils.clamp(ev.deltaY, -60, 60);
  railTauTarget = THREE.MathUtils.clamp(railTauTarget + (dy * (1.8 * tourSpeed)) / (100 * CURVE_LEN), 0, 1);
}, { passive: false });
// Addendum 10a · Free Explore wheel = smooth dolly-along-gaze THROUGH wall collision (the old
// 1.5 m OrbitControls dolly wall is gone: controls.enableZoom = false everywhere).
renderer.domElement.addEventListener('wheel', (ev) => {
  if (navMode !== 'free') return;
  ev.preventDefault();
  const g = new THREE.Vector3();
  camera.getWorldDirection(g);
  const step = (-THREE.MathUtils.clamp(ev.deltaY, -120, 120)) * (1.8 / 100) * (freeSpeed / 7);
  const d = g.multiplyScalar(step);
  const horiz = wallCol && wallCol.enabled
    ? wallCol.resolveMove(new THREE.Vector3(d.x, 0, d.z), 0.016)
    : new THREE.Vector3(d.x, 0, d.z);
  const vert = wallCol ? wallCol.tryVertical(d.y, 0.016) : new THREE.Vector3(0, d.y, 0);
  camera.position.add(horiz).add(vert);
  controls.target.add(horiz).add(vert);
}, { passive: false });
// Left-drag glance cone while in rail mode (zero wild spinning/flipping)
let lookDrag = null;
renderer.domElement.addEventListener('pointerdown', (ev) => {
  if (navMode !== 'rail' || toolMode || ev.button !== 0) return;
  if (pickItem(ev)) return;                        // item interactions win over glancing
  lookDrag = { x: ev.clientX, y: ev.clientY };
});
addEventListener('pointermove', (ev) => {
  if (!lookDrag) return;
  // Wave 12 P2: UNLIMITED 360° yaw drag + ±82° pitch (no more ±25°/±15° glance cone!).
  lookYaw -= (ev.clientX - lookDrag.x) * 0.0032;
  lookPitch = THREE.MathUtils.clamp(lookPitch - (ev.clientY - lookDrag.y) * 0.0026, -LOOK_PITCH_LIM, LOOK_PITCH_LIM);
  lookDrag = { x: ev.clientX, y: ev.clientY };
});
addEventListener('pointerup', () => { lookDrag = null; });

// ---- Wave 12B · Touch-Draggable Tour Progress Scrubber + 2-Finger Touch Walk/Pinch ----
{
  const scrub = $('#tour-scrub-range');
  if (scrub) {
    scrub.addEventListener('input', () => {
      if (navMode !== 'rail') setNavMode('rail');
      railPlaying = false;
      updatePlayBtn();
      const v = THREE.MathUtils.clamp((+scrub.value || 0) / 1000, 0, 1);
      railTauTarget = v;
      railTau = v;
      applyRailPose();
    });
  }
  let twoFingerLastY = null, twoFingerLastDist = null;
  renderer.domElement.addEventListener('touchstart', (ev) => {
    if (ev.touches.length === 2) {
      lookDrag = null;
      const a = ev.touches[0], b = ev.touches[1];
      twoFingerLastY = (a.clientY + b.clientY) * 0.5;
      twoFingerLastDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }
  }, { passive: true });
  renderer.domElement.addEventListener('touchmove', (ev) => {
    if (ev.touches.length !== 2 || twoFingerLastY === null) return;
    ev.preventDefault();
    const a = ev.touches[0], b = ev.touches[1];
    const cy = (a.clientY + b.clientY) * 0.5;
    const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const dy = cy - twoFingerLastY;
    const dd = dist - twoFingerLastDist;
    twoFingerLastY = cy;
    twoFingerLastDist = dist;
    if (navMode === 'rail') {
      // 2-finger vertical swipe scrubs smoothly along the Scroll Walk rail
      railTauTarget = THREE.MathUtils.clamp(railTauTarget - (dy * 0.0012 * tourSpeed), 0, 1);
    } else {
      // 2-finger pinch/swipe glides along 3D camera gaze through wall collision
      const g = new THREE.Vector3();
      camera.getWorldDirection(g);
      const step = (dd * 0.015 - dy * 0.012) * (freeSpeed / 7);
      const d = g.multiplyScalar(step);
      const horiz = wallCol && wallCol.enabled ? wallCol.resolveMove(new THREE.Vector3(d.x, 0, d.z), 0.016) : new THREE.Vector3(d.x, 0, d.z);
      const vert = wallCol ? wallCol.tryVertical(d.y, 0.016) : new THREE.Vector3(0, d.y, 0);
      camera.position.add(horiz).add(vert);
      controls.target.add(horiz).add(vert);
    }
  }, { passive: false });
  renderer.domElement.addEventListener('touchend', (ev) => {
    if (ev.touches.length < 2) { twoFingerLastY = null; twoFingerLastDist = null; }
  }, { passive: true });
}

// ---- Wave 12B · Room-Culled Interior PointLight Manager + Performance Profile API ----
const _plWorldPos = new THREE.Vector3();
let _lastActivePointLights = 0, _lastTotalPointLights = 0;
function cullInteriorPointLights() {
  const candidates = [];
  scene.traverse((o) => {
    if (!o.isPointLight) return;
    // Skip lights whose ancestor group is explicitly hidden
    let p = o.parent;
    while (p) { if (p.visible === false) { o.visible = false; return; } p = p.parent; }
    if (o.intensity <= 0.001) { o.visible = false; return; }
    o.getWorldPosition(_plWorldPos);
    candidates.push({ light: o, d2: _plWorldPos.distanceToSquared(camera.position) });
  });
  _lastTotalPointLights = candidates.length;
  candidates.sort((a, b) => a.d2 - b.d2);
  const limit = maxActivePointLights();
  let active = 0;
  for (let i = 0; i < candidates.length; i++) {
    const keep = i < limit;
    candidates[i].light.visible = keep;
    if (keep) active++;
  }
  _lastActivePointLights = active;
}
function setPerfProfile(p) {
  perfProfile = (p === 'mobile' || p === 'high') ? p : 'auto';
  applyPixelRatio();
  cullInteriorPointLights();
  document.querySelectorAll('[data-perf]').forEach((b) => b.classList.toggle('on', b.dataset.perf === perfProfile));
}
document.querySelectorAll('[data-perf]').forEach((b) => b.addEventListener('click', () => setPerfProfile(b.dataset.perf)));
setPerfProfile(perfProfile);
window.__VIEWER_PERF__ = {
  getProfile: () => perfProfile,
  setProfile: (p) => setPerfProfile(p),
  getRendererMode: () => MODE,
  isMobile: () => isMobilePerf(),
  getPixelRatio: () => +(renderer.getPixelRatio ? renderer.getPixelRatio() : devicePixelRatio).toFixed(3),
  getMaxActiveLights: () => maxActivePointLights(),
  getActiveLightCount: () => _lastActivePointLights,
  getTotalPointLights: () => _lastTotalPointLights,
  getDrawCalls: () => renderer.info?.render?.calls ?? 0,
  getTriangles: () => renderer.info?.render?.triangles ?? 0,
  getExteriorUnculledCount: () => {
    let n = 0;
    exteriorRoot?.traverse((o) => { if (o.isMesh && o.frustumCulled === false) n++; });
    return n;
  },
  calendarTextureAllocated: () => Boolean(calTex),
};

// Quick jumps: cleanly switch to Free Explore & fly (or jump) — keys 1-6 too.
const JUMPS = {
  exterior: () => { applyMode('full'); startCamFly(bldgToViewer(16.5, 9.7, 30.8), bldgToViewer(-1.5, 6.5, 6.0), 50, 1.1); },
  hall: () => { applyMode('floor3'); startCamFly([6.8, 2.2, 3.6], [-6.5, 1.6, -0.5], 62, 1.1); },
  billiards: () => { applyMode('floor2'); startCamFly(bldgToViewer(-6.2, 6.05, 10.0), bldgToViewer(4.5, 5.45, 11.9), 76, 1.1); },
  fl3: () => { applyMode('floor3'); startCamFly(bldgToViewer(-12.5, 15.5, 14.5), bldgToViewer(-2.5, 9.2, 10.5), 55, 1.1); },
  pallets: () => { startCamFly([6.0, 18.0, 42.0], [6.0, -4.1, 23.5], 50, 1.1); },
  topdown: () => { applyMode('floor3'); startCamFly([6.0, 56.0, 15.0], [6.0, -1.0, 15.0], 50, 1.1); },
};
function doJump(key) {
  setNavMode('free');
  JUMPS[key]?.();
}
document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => doJump(b.dataset.jump)));
$('#nav-rail')?.addEventListener('click', () => setNavMode('rail'));
$('#nav-free')?.addEventListener('click', () => setNavMode('free'));
$('#rail-play')?.addEventListener('click', railTogglePlay);
$('#rail-reset')?.addEventListener('click', railReset);

// ================================================================ Wave 12 Lane B · Unified Nav Systems
// ---------------------------------------------------------------- P3 · architectural wall collision
// Real 3D wall/slab/railing collision for Free Explore WASD movement: 0.28 m human capsule,
// horizontal+vertical raycasts against the cached architectural mesh list, smooth wall-sliding,
// and the 2.0-second push-through breakthrough tolerance with HUD progress bar.
const COLLIDER_EXCLUDE_RE = /(glass|pane_|sg_glass|arch_pane|window_pane|light|lamp|pendant|fixture|glow|seal|badge|sign_face|art_face|banner|calendar|pin_|ring|grid|apron|pallet|sidewalk|street_context|zone|curb|trim|finial|dentil|voussoir|sconce)/i;
function getArchColliders() {
  if (colliderCache) return colliderCache;
  const roots = [exteriorRoot, billiardsRoot, skyLoungeRoot, wrapStaircaseRoot, floor2BathsRoot,
    floor3KitchenRoot, westCorridorRoot, f1LobbyRoot, modelRoot].filter(Boolean);
  const list = [];
  for (const r of roots) r.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    if (COLLIDER_EXCLUDE_RE.test(o.name || '')) return;
    list.push(o);
  });
  colliderCache = list;
  return list;
}
// Visibility-aware facade: raycast only meshes whose whole ancestor chain is visible.
function getLiveColliders() {
  const all = getArchColliders();
  const live = [];
  for (const m of all) {
    let o = m, vis = true;
    while (o) { if (o.visible === false) { vis = false; break; } o = o.parent; }
    if (vis) live.push(m);
  }
  return live;
}
wallCol = createWallCollision(camera, controls, { getColliders: getLiveColliders, capsuleRadius: 0.28 });

// ---------------------------------------------------------------- P2/P3 · look rig + elevation input
const lookInput = attachLookInput(renderer.domElement, { getSpeedScale: () => freeSpeed / 7 });
function gazePitchDeg() {
  const g = new THREE.Vector3();
  camera.getWorldDirection(g);
  return +THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(g.y, -1, 1))).toFixed(2);
}
// Per-frame look/elevation pump: middle-drag + arrow deltas -> rail glance offsets (unlimited
// 360° yaw, ±82° pitch) or Free-Explore gaze rotation; vertical deltas move BOTH camera & target
// through collision, seamlessly interrupting Scroll Walk (saving savedRailTau) when triggered.
function applyWave12Look(dt) {
  const ptr = lookInput.consume();
  const arw = lookInput.arrowDelta(dt);
  const dYaw = ptr.yaw + arw.yaw;
  const dPitch = ptr.pitch + arw.pitch;
  if (dYaw || dPitch) {
    if (navMode === 'rail') {
      lookYaw += dYaw;                                   // UNLIMITED 360° yaw
      lookPitch = THREE.MathUtils.clamp(lookPitch + dPitch, -LOOK_PITCH_LIM, LOOK_PITCH_LIM);
    } else {
      rotateFreeGaze(camera, controls, dYaw, dPitch);
    }
  }
  let vert = ptr.vert;
  if (elevHold) vert += elevHold * freeSpeed * dt;
  if (vert) {
    if (navMode === 'rail') interruptToFree(null);       // seamless tour interrupt + ↩ Resume Tour
    const mv = wallCol ? wallCol.tryVertical(vert, dt) : new THREE.Vector3(0, vert, 0);
    if (mv.y) {
      camera.position.y += mv.y;
      controls.target.y += mv.y;
      if (navMode === 'free') controls.update();
    }
  }
  // Smooth Reset-Look ease (double-click empty sky / Reset Look pill).
  if (lookEase) {
    lookEase.t += dt;
    const k = Math.min(1, lookEase.t / lookEase.dur);
    const e = k * k * (3 - 2 * k);
    lookYaw = lookEase.fromYaw * (1 - e);
    lookPitch = lookEase.fromPitch * (1 - e);
    if (k >= 1) lookEase = null;
  }
  // ▲▼ HUD buttons interrupt the tour the instant they are held/clicked.
  if ((elevHold || ptr.vert) && navMode === 'rail') updateResumePill();
}
function resetLook() {
  // Wave 12 QA contract: resetLook() zeroes the glance offsets SYNCHRONOUSLY (no ease lag).
  lookEase = null;
  lookYaw = 0; lookPitch = 0;
  if (navMode === 'rail') applyRailPose();
}
// Double-click EMPTY SKY resets the look; double-click an ITEM enters Active Move Mode (Addendum 7).
renderer.domElement.addEventListener('dblclick', (ev) => {
  if (toolMode || activePin) return;
  const hit = pickItem(ev);
  if (hit) { beginMove(hit); return; }
  resetLook();
});
// ▲ Up / ▼ Down HUD buttons: hold = continuous elevation, single click/tap = ~0.45 m step.
for (const [sel, dir] of [['#btn-up', 1], ['#btn-down', -1]]) {
  const b = $(sel);
  if (!b) continue;
  b.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    b.dataset.held = '1';
    if (navMode === 'rail') interruptToFree(null);
    elevHold = dir;
  });
  const release = () => { if (b.dataset.held === '1') { b.dataset.held = ''; elevHold = 0; } };
  b.addEventListener('pointerup', release);
  b.addEventListener('pointerleave', release);
  b.addEventListener('click', (ev) => {
    // Single clean click/tap = crisp ~0.45 m vertical step (hold already moved continuously).
    if (navMode === 'rail') interruptToFree(null);
    const mv = wallCol ? wallCol.tryVertical(dir * 0.45, 0.016) : new THREE.Vector3(0, dir * 0.45, 0);
    camera.position.y += mv.y;
    controls.target.y += mv.y;
    if (navMode === 'free') controls.update();
  });
}

// ---------------------------------------------------------------- P7 · Click-to-Fly + tour interrupt/resume
function archFlyTargets() {
  const t = [exteriorRoot, modelRoot, billiardsRoot, skyLoungeRoot, wrapStaircaseRoot,
    floor2BathsRoot, floor3KitchenRoot, westCorridorRoot, f1LobbyRoot].filter(Boolean);
  const ctx = scene.getObjectByName('pearl_16th_street_context');
  if (ctx) t.push(ctx);
  const apron = scene.getObjectByName('west_lot_apron');
  if (apron) t.push(apron);
  for (const p of PALLETS) { const m = scene.getObjectByName(`west_pallet_${p.id}`); if (m) t.push(m); }   // Addendum 10c
  return t;
}
// Wave 12 Addendum 10d · glowing 3D transport ring marker on the exact clicked point.
// Addendum 17b · cumulative drag-distance guard: a 360° spin that ends near the start pixel
// must NEVER trigger click-to-fly on release.
let maxDragDist = 0;
renderer.domElement.addEventListener('pointerdown', (ev) => {
  if (ev.button === 0) maxDragDist = 0;
}, true);
addEventListener('pointermove', (ev) => {
  if (!downXY) return;
  maxDragDist = Math.max(maxDragDist, Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]));
});
const transportRing = (() => {
  const grp = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0xf3d9a4, transparent: true, opacity: 0.95, depthTest: false }));
  ring.rotation.x = -Math.PI / 2;
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.10, 0.40, 32),
    new THREE.MeshBasicMaterial({ color: 0xe2c997, transparent: true, opacity: 0.35, depthTest: false, side: THREE.DoubleSide }));
  halo.rotation.x = -Math.PI / 2;
  grp.add(ring, halo);
  grp.renderOrder = 998;
  grp.visible = false;
  scene.add(grp);
  return { grp, ring, halo, fading: false };
})();
function showTransportRing(pt) {
  transportRing.grp.position.copy(pt).add(new THREE.Vector3(0, 0.03, 0));
  transportRing.grp.visible = true;
  transportRing.fading = false;
  transportRing.ring.material.opacity = 0.95;
  transportRing.halo.material.opacity = 0.35;
}
function updateTransportRing(t, dt) {
  if (!transportRing.grp.visible) return;
  if (transportRing.fading) {
    transportRing.ring.material.opacity = Math.max(0, transportRing.ring.material.opacity - dt * 2.2);
    transportRing.halo.material.opacity = Math.max(0, transportRing.halo.material.opacity - dt * 2.2);
    if (transportRing.ring.material.opacity <= 0.01) transportRing.grp.visible = false;
    return;
  }
  const pulse = 1 + 0.10 * Math.sin(t * 6.5);
  transportRing.ring.scale.setScalar(pulse);
  transportRing.halo.rotation.z = t * 1.4;
}
function clickToFly(ptArr, nArr) {
  const pt = new THREE.Vector3(...ptArr);
  const dir = pt.clone().sub(camera.position);
  const dist = dir.length();
  if (dist < 0.3) return;
  dir.normalize();
  const nY = Array.isArray(nArr) ? nArr[1] : 0;
  let dest, tgt;
  if (nY > 0.55) {
    // Addendum 10a · FLOOR click: stand ON the spot at eye height and look naturally FORWARD
    // (never stare straight down at own feet!).
    dest = new THREE.Vector3(pt.x, pt.y + 1.65, pt.z);
    const fwdH = pt.clone().sub(camera.position);
    fwdH.y = 0;
    if (fwdH.lengthSq() < 1e-6) { camera.getWorldDirection(fwdH); fwdH.y = 0; }
    if (fwdH.lengthSq() < 1e-6) fwdH.set(0, 0, -1);
    fwdH.normalize();
    tgt = dest.clone().addScaledVector(fwdH, 1.6);
  } else {
    // Addendum 10b · WALL / upper-floor / balcony click: FULL 3D fly-up preserving altitude
    // (NO forced dest.y = camera.y!), clamped safely >= 0.4 m above any floor beneath dest.
    dest = pt.clone().addScaledVector(dir, -1.35);
    const downRc = new THREE.Raycaster(dest.clone().add(new THREE.Vector3(0, 6, 0)), new THREE.Vector3(0, -1, 0), 0, 14);
    const fh = downRc.intersectObjects(getLiveColliders(), false)[0];
    const floorY = fh ? fh.point.y : 0;
    dest.y = Math.max(dest.y, floorY + 0.4);
    tgt = pt.clone();
  }
  showTransportRing(pt);
  startCamFly(dest.toArray(), tgt.toArray(), camera.fov, THREE.MathUtils.clamp(dist / 7, 0.5, 1.6),
    () => { transportRing.fading = true; });
}
// Addendum 10c · transparent window glass never blocks click-to-transport when solid geometry
// exists behind it; west pallets + ground plane join the fly targets.
// ---------------------------------------------------------------- Item 22 · F = focus-frame
// Frames the SELECTED item (tight) or the whole building (fallback) with a smooth 0.55 s fly.
// Never touches navMode — Free Explore stays Free Explore (verify contract fDoesNotToggleNav).
function focusTarget() {
  let box = null;
  if (selected) { try { const b = new THREE.Box3().setFromObject(selected); if (!b.isEmpty()) box = b; } catch {} }
  if (!box) { try { const b = new THREE.Box3().setFromObject(scene); if (!b.isEmpty()) box = b; } catch {} }
  if (!box) return;
  const center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(0.6, box.getSize(new THREE.Vector3()).length() * 0.5);
  const dir = camera.getWorldDirection(new THREE.Vector3());
  dir.y = 0;
  if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
  dir.normalize();
  const dist = Math.min(60, radius * 1.9 + 1.5);
  const pos = center.clone().addScaledVector(dir, -dist);
  pos.y = center.y + radius * 0.35;
  startCamFly([pos.x, pos.y, pos.z], [center.x, center.y, center.z], camera.fov, 0.55);
}
window.__VIEWER_SELECT__ = { get: () => selected };

const FLY_GLASS_RE = /(storefront_pane|entrance_door_glass|vestibule_splay_glass|f2_win_glass|fe_win_glass|f3_arch_glass|ea_arch_glass|na_arch_glass|sg_glass|arch_pane|window_pane)/i;
function chainVisible(o) { let c = o; while (c) { if (c.visible === false) return false; c = c.parent; } return true; }
function tryClickToFly(ev) {
  if (!downXY || toolMode || activePin || movingItem) return;
  if (Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]) > 5) return;   // drag ≠ clean click
  if (maxDragDist > 5) return;                                    // Addendum 17b: spun back to start ≠ click
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(archFlyTargets(), true);
  let h = null;
  for (const cand of hits) {
    if (!chainVisible(cand.object)) continue;
    if (FLY_GLASS_RE.test(cand.object.name || '')) continue;    // skip glass panes
    h = cand; break;
  }
  if (!h) {
    const fp = new THREE.Vector3();                              // ground-plane fallback
    if (raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), fp)) h = { point: fp, face: null };
  }
  if (!h) return;                                                // empty sky — dblclick resets look instead
  const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld).toArray() : null;
  if (navMode === 'rail') interruptToFree(null);
  clickToFly(h.point.toArray(), n);
}
function railPoseAt(tau) {
  const u = THREE.MathUtils.clamp(tau, 0, 1);
  const t = posCurve.getUtoTmapping(u);
  const p = new THREE.Vector3(), g = new THREE.Vector3();
  posCurve.getPoint(t, p);
  tgtCurve.getPoint(t, g);
  return { pos: p, tgt: g, fov: sampleFov(t) };
}
function interruptToFree(targetPt) {
  if (navMode !== 'rail') {
    if (targetPt) clickToFly(targetPt[0], targetPt[1]);
    return;
  }
  savedRailTau = railTau;
  savedWasPlaying = railPlaying;
  savedRailValid = savedRailTau > 0.001 && savedRailTau < 0.999;
  railPlaying = false;
  updatePlayBtn();
  setNavMode('free');                    // zero-snap handover: target parked 1.5 m along gaze
  if (targetPt) clickToFly(targetPt[0], targetPt[1]);
}
function resumeTour() {
  if (!savedRailValid || !(savedRailTau > 0.001 && savedRailTau < 0.999)) return;
  const pose = railPoseAt(savedRailTau);
  // Wave 12 QA contract: state flips SYNCHRONOUSLY (navMode='rail', tau=saved) while the camera
  // glides back; railUpdate() stays inert during camAnim so there is zero snap.
  navMode = 'rail';
  controls.enabled = false;
  ghostFly.setEnabled(false);
  railTau = railTauTarget = savedRailTau;
  lookYaw = 0; lookPitch = 0; lookEase = null;
  $('#nav-rail')?.classList.add('on');
  $('#nav-free')?.classList.remove('on');
  updateResumePill();
  startCamFly(pose.pos.toArray(), pose.tgt.toArray(), pose.fov, 1.2, () => {
    railPlaying = savedWasPlaying;
    applyRailPose();
    updatePlayBtn();
    applyFurnitureModeVisibility();
    broadcastState();
  });
  broadcastState();
}
function updateResumePill() {
  const b = $('#btn-resume');
  if (!b) return;
  const show = navMode === 'free' && savedRailValid && savedRailTau > 0.001 && savedRailTau < 0.999;
  b.style.display = show ? 'block' : 'none';   // stylesheet default is display:none
}
$('#btn-resume')?.addEventListener('click', resumeTour);

// ---------------------------------------------------------------- P4/P5 · FOV + unified speed controls
function setFov(deg) {
  userFov = THREE.MathUtils.clamp(+deg || 76, 50, 110);
  fovManual = true;
  camera.fov = userFov;
  camera.updateProjectionMatrix();
  syncFovUI();
}
function resetFov() {
  // Wave 12 QA contract: resetFov() restores the per-waypoint tour FOV at the current tau
  // (boot hero = 58°) in BOTH nav modes once the user releases the slider.
  fovManual = false;
  const f = sampleFov(THREE.MathUtils.clamp(railTau, 0, 1));
  camera.fov = f;
  camera.updateProjectionMatrix();
  syncFovUI();
  broadcastState();
}
function syncFovUI() {
  const s = $('#fov-slider'), ro = $('#fov-readout');
  const deg = Math.round(fovManual ? userFov : camera.fov);
  if (s && document.activeElement !== s) s.value = String(deg);
  if (ro) ro.textContent = deg + '°';
}
function setTourSpeed(mult) {
  // Wave 12 QA contract + Addendum 10b: one multiplier (0.25×..10×) drives BOTH modes.
  tourSpeed = THREE.MathUtils.clamp(+mult || 1, 0.25, 10);
  freeSpeed = THREE.MathUtils.clamp(7 * tourSpeed, 0.5, 30);
  ghostFly.setSpeed(freeSpeed);
  syncSpeedUI();
  broadcastState();
}
function setFreeSpeed(s) {
  freeSpeed = THREE.MathUtils.clamp(+s || 7, 0.5, 30);
  ghostFly.setSpeed(freeSpeed);
  syncSpeedUI();
  broadcastState();
}
function syncSpeedUI() {
  const ts = $('#tour-speed-slider'), tro = $('#tour-speed-readout');
  if (ts && document.activeElement !== ts) ts.value = String(tourSpeed);
  if (tro) tro.textContent = tourSpeed.toFixed(2).replace(/\.?0+$/, '') + '×';
  const fs = $('#free-speed-slider'), fro = $('#free-speed-readout');
  if (fs && document.activeElement !== fs) fs.value = String(freeSpeed);
  if (fro) fro.textContent = freeSpeed.toFixed(1) + ' m/s';
  document.querySelectorAll('[data-tourspeed]').forEach((b) => b.classList.toggle('on', Math.abs(+b.dataset.tourspeed - tourSpeed) < 0.01));
  document.querySelectorAll('[data-freespeed]').forEach((b) => b.classList.toggle('on', Math.abs(+b.dataset.freespeed - freeSpeed) < 0.01));
  syncTopSpeedUI();
}
// Addendum 10c · always-visible compact Speed slider on the Top HUD pill bar (master multiplier
// across Scroll Walk & Free Explore, synced with drawer sliders + BroadcastChannel pop-outs).
function syncTopSpeedUI() {
  const s = $('#top-speed-slider'), ro = $('#top-speed-readout');
  if (!s && !ro) return;
  const mult = navMode === 'rail' ? tourSpeed : freeSpeed / 7;
  if (s && document.activeElement !== s) s.value = String(THREE.MathUtils.clamp(mult, 0.25, 10));
  if (ro) ro.textContent = (mult < 1 ? mult.toFixed(2) : mult.toFixed(1)) + '×';
}
$('#top-speed-slider')?.addEventListener('input', (ev) => setSpeed(+ev.target.value));
document.querySelectorAll('[data-tourspeed]').forEach((b) => b.addEventListener('click', () => setTourSpeed(+b.dataset.tourspeed)));
document.querySelectorAll('[data-freespeed]').forEach((b) => b.addEventListener('click', () => setFreeSpeed(+b.dataset.freespeed)));
$('#fov-slider')?.addEventListener('input', (ev) => setFov(+ev.target.value));
$('#fov-reset')?.addEventListener('click', resetFov);
$('#tour-speed-slider')?.addEventListener('input', (ev) => setTourSpeed(+ev.target.value));
$('#free-speed-slider')?.addEventListener('input', (ev) => setFreeSpeed(+ev.target.value));

// ---------------------------------------------------------------- Addendum 6 · 50-step Undo/Redo history
function snapshotState() {
  return JSON.stringify({ layout: buildLayoutDoc(), wave5: wave5State, tapes: serializeTapes() });
}
function pushHistory(label, preJson) {
  if (histRestoring) return;
  histUndo.push({ label: label || 'edit', json: preJson ?? snapshotState() });
  if (histUndo.length > HIST_MAX) histUndo.shift();
  histRedo.length = 0;
  syncHistoryUI();
}
async function restoreSnapshot(json) {
  histRestoring = true;
  try {
    const doc = JSON.parse(json);
    // Wave 12 undo-redo fix: snapshots wrap the layout doc as { layout, wave5, tapes }.
    await applyLayout(doc.layout || doc, 'history');
    rebuildTapes(doc.tapes);            // Addendum 8: locked tapes ride the Undo/Redo stack
  } finally { histRestoring = false; }
  syncHistoryUI();
  broadcastState();
}
// Wave 12 QA debug: exercise one restore step and report counts/errors.
window.__VIEWER_UNDO_DBG__ = async () => {
  const before = furnitureRoot.children.length;
  const json = histUndo.length ? histUndo[histUndo.length - 1].json : null;
  if (!json) return 'NO_SNAPSHOT';
  let diag = null;
  try { const d = JSON.parse(json); diag = { keys: Object.keys(d), itemsLen: (d.items || []).length, firstSku: (d.items || [])[0] ? (d.items[0].sku || 'NOSKU') : null }; } catch (e) { diag = 'PARSE_ERR:' + e.message; }
  try { await restoreSnapshot(json); } catch (e) { return 'ERR:' + e.message; }
  return JSON.stringify({ before, after: furnitureRoot.children.length, depth: histUndo.length, diag });
};
function undo() {
  if (!histUndo.length) return;
  const e = histUndo.pop();
  histRedo.push({ label: e.label, json: snapshotState() });
  restoreSnapshot(e.json);
}
function redo() {
  if (!histRedo.length) return;
  const e = histRedo.pop();
  histUndo.push({ label: e.label, json: snapshotState() });
  restoreSnapshot(e.json);
}
function syncHistoryUI() {
  for (const sel of ['#btn-undo', '#btn-undo2']) {
    const b = $(sel); if (b) { b.disabled = !histUndo.length; b.title = histUndo.length ? `Undo: ${histUndo[histUndo.length - 1].label}` : 'Nothing to undo'; }
  }
  for (const sel of ['#btn-redo', '#btn-redo2']) {
    const b = $(sel); if (b) { b.disabled = !histRedo.length; b.title = histRedo.length ? `Redo: ${histRedo[histRedo.length - 1].label}` : 'Nothing to redo'; }
  }
}
$('#btn-undo')?.addEventListener('click', undo);
$('#btn-redo')?.addEventListener('click', redo);
$('#btn-undo2')?.addEventListener('click', undo);
$('#btn-redo2')?.addEventListener('click', redo);
window.__VIEWER_HISTORY__ = {
  undo, redo,
  canUndo: () => histUndo.length > 0,
  canRedo: () => histRedo.length > 0,
  depth: () => histUndo.length,
};

// ---------------------------------------------------------------- Addendum 6c · effortless cancel out of placing
let prePlacement = null;   // { camPos, camTgt, fov, mode, ceilingHidden, navMode, railTau }
function savePrePlacement() {
  if (prePlacement) return;
  prePlacement = {
    camPos: camera.position.toArray(), camTgt: controls.target.toArray(), fov: camera.fov,
    mode: currentMode, ceilingHidden, navMode, railTau,
    itemNames: new Set(furnitureRoot.children.map((c) => c.name)),
  };
}
function cancelPlacementFull() {
  cancelPlacementPin();
  stopTool();
  setToolBanner(null);
  $('#pintoolmodal')?.classList.remove('show');
  $('#propmodal')?.classList.remove('show');
  const saved = prePlacement;
  prePlacement = null;
  if (!saved) return;
  // Wave 12 undo-redo QA flow: Escape/cancel must REMOVE anything spawned since the
  // pre-placement snapshot (auto-placed asset included) — zero residue.
  if (saved.itemNames) {
    for (const child of [...furnitureRoot.children]) {
      if (!saved.itemNames.has(child.name)) furnitureRoot.remove(child);
    }
  }
  // Smoothly restore the exact pre-placement camera, building mode & ceiling state.
  if (saved.mode !== currentMode) applyMode(saved.mode);
  setCeiling(saved.ceilingHidden);
  updateCeilingPolicy();
  if (saved.navMode === 'rail') {
    navMode = 'rail';
    controls.enabled = false;
    ghostFly.setEnabled(false);
    railTau = railTauTarget = saved.railTau;
    applyRailPose();
    $('#nav-rail')?.classList.add('on');
    $('#nav-free')?.classList.remove('on');
  } else {
    // Instant restore (headless QA reads pose synchronously; glide was cosmetic only).
    camera.position.fromArray(saved.camPos);
    controls.target.fromArray(saved.camTgt);
    if (typeof saved.fov === 'number') { camera.fov = saved.fov; camera.updateProjectionMatrix(); }
    controls.update();
  }
  broadcastState();
}

// ---------------------------------------------------------------- Addendum 7 · double-click Active Move Mode
let movingItem = null;
let movePre = null;        // { x, y, z, rotY, heightOffset, preJson }
function itemByName(nameOrObj) {
  if (nameOrObj && typeof nameOrObj === 'object') return nameOrObj;
  return furnitureRoot.children.find((it) => it.name === nameOrObj || it.userData.id === nameOrObj) || null;
}
function beginMove(nameOrObj) {
  // t2h contract: bare beginMove() grabs the CURRENT selection (QA flow relies on it).
  const it = itemByName(nameOrObj) || selected;
  if (!it || movingItem) return false;
  movingItem = it;
  movePre = {
    x: it.position.x, y: it.position.y, z: it.position.z, rotY: it.rotation.y,
    heightOffset: it.userData.heightOffset || 0, preJson: snapshotState(),
  };
  select(it);
  const meta = metaOf(it.userData.sku);
  setToolBanner(`MOVING: ${meta?.label || it.userData.sku} · Click or Enter: Place · Esc: Cancel · SHIFT: Height · CTRL: Rotate · OPTION: Pan · CMD: Fwd/Back`);
  const pb = $('#pinbar');
  if (pb) pb.classList.add('show');
  return true;
}
function applyModifierDelta(d) {
  if (!movingItem) return false;
  const it = movingItem;
  const { shift, ctrl, alt, meta, dx = 0, dy = 0 } = d || {};
  if (shift) {                                   // HEIGHT ±Y above supportY
    it.userData.heightOffset = (it.userData.heightOffset || 0) - dy * 0.012;
    it.position.y = supportY(it, it.position.x, it.position.z) + it.userData.heightOffset;
  } else if (ctrl) {                             // ROTATE around Y
    it.rotation.y += dx * 0.012;
    const slider = $('#rot-slider');
    if (slider) slider.value = String(Math.round(((THREE.MathUtils.radToDeg(it.rotation.y) % 360) + 360) % 360));
  } else if (alt) {                              // PAN lateral along camera-right
    const r = new THREE.Vector3();
    camera.getWorldDirection(r);
    r.cross(camera.up).normalize();
    it.position.addScaledVector(r, dx * 0.012);
    it.position.y = supportY(it, it.position.x, it.position.z) + (it.userData.heightOffset || 0);
  } else if (meta) {                             // FORWARD/BACK along flattened camera-forward
    const f = new THREE.Vector3();
    camera.getWorldDirection(f);
    f.y = 0;
    if (f.lengthSq() > 1e-6) {
      f.normalize();
      it.position.addScaledVector(f, -dy * 0.012);
      it.position.y = supportY(it, it.position.x, it.position.z) + (it.userData.heightOffset || 0);
    }
  } else {
    const pt=raycastPlacementPoint(d);
    if (pt) it.position.set(pt.x,pt.y+(it.userData.heightOffset||0),pt.z);
  }
  if (selRing) selRing.position.set(it.position.x, it.position.y + 0.03, it.position.z);
  updateInspector();
  refreshStats();
  return true;
}
function commitMove() {
  if (!movingItem || !movePre) return false;
  pushHistory('move ' + (movingItem.name || movingItem.userData.sku), movePre.preJson);
  movingItem = null; movePre = null;
  setToolBanner(null);
  refreshStats();
  return true;
}
function cancelMove() {
  if (!movingItem || !movePre) return false;
  movingItem.position.set(movePre.x, movePre.y, movePre.z);
  movingItem.rotation.y = movePre.rotY;
  movingItem.userData.heightOffset = movePre.heightOffset;
  if (selRing) selRing.position.set(movePre.x, movePre.y + 0.03, movePre.z);
  movingItem = null; movePre = null;             // ZERO Undo clutter on cancel
  refreshStats();
  setToolBanner(null);
  updateInspector();
  return true;
}
// Pointermove glides the moving item with live modifier keys (no drag required).
renderer.domElement.addEventListener('pointermove', (ev) => {
  if (!movingItem) return;
  ev.preventDefault();
  applyModifierDelta({
    shift: ev.shiftKey, ctrl: ev.ctrlKey, alt: ev.altKey, meta: ev.metaKey,
    dx: ev.movementX || 0, dy: ev.movementY || 0, clientX: ev.clientX, clientY: ev.clientY,
  });
});
window.__VIEWER_MOVE__ = {
  beginMove: (n) => beginMove(n),
  applyModifierDelta: (d) => applyModifierDelta(d),
  commitMove: () => commitMove(),
  cancelMove: () => cancelMove(),
  getState: () => ({
    moving: Boolean(movingItem),
    // t2h contract field name:
    movingItem: movingItem ? (movingItem.name || movingItem.userData.sku) : null,
    item: movingItem ? (movingItem.name || movingItem.userData.sku) : null,
    pos: movingItem ? movingItem.position.toArray().map((v) => +v.toFixed(3)) : null,
    rotY: movingItem ? +movingItem.rotation.y.toFixed(4) : null,
    heightOffset: movingItem ? +(movingItem.userData.heightOffset || 0).toFixed(3) : null,
  }),
  getItemHeightOffset: (n) => { const it = itemByName(n); return it ? +(it.userData.heightOffset || 0).toFixed(3) : null; },
};

// ================================================================ Wave 12 Addendum 8 · 3D Tape Measure
// Authentic yellow-and-black contractor tape: cambered steel-yellow blade ribbon with real
// non-stretching imperial graduations (1 ft on blade = exact 0.3048 m in 3D), brushed-steel
// L end-hook at A, black-and-yellow housing at B, floating dual-unit callout + axis-lock badge.
// DEFAULT strictly LEVEL/orthogonal (largest-axis lock); SHIFT unlocks true 3D free-angle diagonals.
const TAPE_BANNER_START = '📏 TAPE MEASURE · Click Start Corner/Edge, then End Point · Strictly LEVEL by default · Hold SHIFT for Free Angle · Esc to Cancel';
let tapeA = null;              // pending start point (Vector3)
let tapeShiftLive = false;     // last-seen Shift state (for getLiveState)
let tapeLiveGroup = null;      // live preview group
let tapeTexBase = null;        // 1-ft graduation texture (cloned per tape for repeat)
const tapeIndicator = { corner: null, edge: null };

function ensureTapesRoot() {
  if (tapesRoot) return tapesRoot;
  tapesRoot = new THREE.Group();
  tapesRoot.name = 'tape_measure_root';
  scene.add(tapesRoot);
  return tapesRoot;
}
function makeTapeTexture() {
  if (tapeTexBase) return tapeTexBase;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#facc15';                       // contractor-yellow steel blade
  g.fillRect(0, 0, 512, 64);
  g.strokeStyle = '#111'; g.fillStyle = '#111';
  for (let i = 0; i <= 12; i++) {                // 12 inch subdivisions across exactly 1 ft
    const x = Math.min(511, Math.max(1, (i / 12) * 512));
    const bold = i % 12 === 0 || i % 3 === 0;    // foot + quarter-foot bold markers
    g.lineWidth = bold ? 5 : 2.5;
    g.beginPath(); g.moveTo(x, 64); g.lineTo(x, bold ? 18 : 36); g.stroke();
  }
  g.font = 'bold 22px system-ui';
  g.fillText('FT', 8, 26);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  tapeTexBase = t;
  return t;
}
function makeTapeLabel(line1, line2) {
  const c = document.createElement('canvas');
  c.width = 640; c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(12,12,16,0.88)';
  const r = 26;
  g.beginPath();
  g.roundRect(4, 4, 632, 152, r);
  g.fill();
  g.strokeStyle = '#facc15'; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#ffffff';
  g.font = 'bold 52px system-ui';
  g.textAlign = 'center';
  g.fillText(line1, 320, 70);
  g.fillStyle = '#facc15';
  g.font = 'bold 40px system-ui';
  g.fillText(line2, 320, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  spr.scale.set(1.9, 0.475, 1);
  spr.renderOrder = 999;
  return spr;
}
function fmtTapeDist(m) {
  const totalIn = m / 0.0254;
  const ft = Math.floor(totalIn + 1e-9);
  const inch = totalIn - ft;
  return `${ft} ft ${inch.toFixed(1)} in (${m.toFixed(2)} m)`;
}
function tapeBadge(axis, free, slopeDeg) {
  if (free) return `FREE ANGLE ${slopeDeg.toFixed(1)}°`;
  if (axis === 'X') return 'LEVEL E-W';
  if (axis === 'Z') return 'LEVEL N-S';
  return 'PLUMB HEIGHT';
}
function lockTapeB(a, bRaw, shift) {
  if (shift) {
    const dh = Math.hypot(bRaw.x - a.x, bRaw.z - a.z);
    const slope = dh > 1e-6 ? THREE.MathUtils.radToDeg(Math.atan2(Math.abs(bRaw.y - a.y), dh)) : 0;
    return { b: bRaw.clone(), axis: null, free: true, slopeDeg: slope };
  }
  const dx = bRaw.x - a.x, dy = bRaw.y - a.y, dz = bRaw.z - a.z;
  const ax = Math.abs(dx), ay = Math.abs(dy), az = Math.abs(dz);
  let b, axis;
  if (ax >= ay && ax >= az) { b = new THREE.Vector3(bRaw.x, a.y, a.z); axis = 'X'; }
  else if (ay >= az)        { b = new THREE.Vector3(a.x, bRaw.y, a.z); axis = 'Y'; }
  else                      { b = new THREE.Vector3(a.x, a.y, bRaw.z); axis = 'Z'; }
  return { b, axis, free: false, slopeDeg: 0 };
}
function buildTapeGroup(a, bRaw, shift, live = false) {
  const lk = lockTapeB(a, bRaw, shift);
  const dir = lk.b.clone().sub(a);
  const len = dir.length();
  if (len < 1e-4) return null;
  const grp = new THREE.Group();
  grp.name = live ? 'tape_live' : 'tape_locked';
  // cambered steel-yellow blade ribbon — 1 ft of texture == exact 0.3048 m of blade
  const tex = makeTapeTexture().clone();
  tex.needsUpdate = true;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(Math.max(1, len / FT), 1);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(len, 0.004, 0.034),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  blade.position.copy(a).addScaledVector(dir, 0.5);
  blade.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.clone().normalize());
  blade.renderOrder = 998;
  grp.add(blade);
  if (!live) {
    // brushed-steel L-shaped end-hook at Point A
    const steel = new THREE.MeshStandardMaterial({ color: 0xb9bec6, metalness: 0.85, roughness: 0.35 });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.075, 0.05), steel);
    plate.position.copy(a).add(new THREE.Vector3(0, 0.02, 0));
    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.05), steel);
    lip.position.copy(a).add(new THREE.Vector3(0, -0.012, 0));
    grp.add(plate, lip);
    // compact black-and-yellow tape-measure housing box at Point B
    const house = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.082, 0.09),
      new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.45, metalness: 0.15 }));
    house.position.copy(lk.b).add(new THREE.Vector3(0, 0.02, 0));
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.03, 0.094),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 }));
    band.position.copy(house.position);
    grp.add(house, band);
  }
  // floating dual-unit dimension callout + axis-lock badge
  const spr = makeTapeLabel(fmtTapeDist(len), tapeBadge(lk.axis, lk.free, lk.slopeDeg));
  spr.position.copy(a).addScaledVector(dir, 0.5).add(new THREE.Vector3(0, 0.3, 0));
  grp.add(spr);
  grp.userData = {
    a: a.toArray(), b: lk.b.toArray(), distM: +len.toFixed(4),
    axis: lk.axis, free: lk.free, slopeDeg: +lk.slopeDeg.toFixed(2),
    // t2h tape contract: component deltas (LEVEL lock ⇒ exactly 2 of 3 strictly 0;
    // SHIFT free-angle ⇒ ≥2 components > 0.1 m).
    deltas: [+(lk.b.x - a.x).toFixed(4), +(lk.b.y - a.y).toFixed(4), +(lk.b.z - a.z).toFixed(4)],
    badge: tapeBadge(lk.axis, lk.free, lk.slopeDeg),
  };
  return grp;
}
// Magnetic snapping: Priority 1 nearest 3D corner/vertex ≤0.28 m · Priority 2 structural edge ≤0.22 m
// · Priority 3 exact surface hit. Local path uses the raycast face's own vertices/edges (fast).
function resolveTapeSnapLocal(hit) {
  const pt = hit.point.clone();
  if (hit.face && hit.object?.geometry) {
    const g = hit.object.geometry;
    const pos = g.attributes.position;
    const idx = [hit.face.a, hit.face.b, hit.face.c];
    const verts = idx.map((i) => new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(hit.object.matrixWorld));
    let bestC = null, bestCd = 0.28;
    for (const v of verts) {
      const d = v.distanceTo(pt);
      if (d < bestCd) { bestCd = d; bestC = v; }
    }
    if (bestC) return { point: bestC, type: 'corner' };
    let bestE = null, bestEd = 0.22;
    for (let i = 0; i < 3; i++) {
      const va = verts[i], vb = verts[(i + 1) % 3];
      const ab = vb.clone().sub(va);
      const t = THREE.MathUtils.clamp(pt.clone().sub(va).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1);
      const cp = va.clone().addScaledVector(ab, t);
      const d = cp.distanceTo(pt);
      if (d < bestEd) { bestEd = d; bestE = cp; }
    }
    if (bestE) return { point: bestE, type: 'edge' };
  }
  return { point: pt, type: 'surface' };
}
// Global path (QA pickPoint): nearest corner within 0.28 m across the cached architectural colliders.
function resolveTapeSnapGlobal(pt) {
  let best = null, bestD = 0.28;
  const v = new THREE.Vector3();
  for (const m of getArchColliders()) {
    const geo = m.geometry;
    if (!geo?.attributes?.position) continue;
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    const c = geo.boundingSphere.center.clone().applyMatrix4(m.matrixWorld);
    if (c.distanceTo(pt) - geo.boundingSphere.radius > bestD) continue;
    const pos = geo.attributes.position;
    const stride = Math.max(1, Math.floor(pos.count / 4096));
    for (let i = 0; i < pos.count; i += stride) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
      const d = v.distanceTo(pt);
      if (d < bestD) { bestD = d; best = v.clone(); }
    }
  }
  return best ? { point: best, type: 'corner' } : { point: pt.clone(), type: 'surface' };
}
function tapeRaycast(clientX, clientY, shift) {
  tapeShiftLive = Boolean(shift);
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const targets = [exteriorRoot, modelRoot, billiardsRoot, skyLoungeRoot, wrapStaircaseRoot,
    floor2BathsRoot, floor3KitchenRoot, westCorridorRoot, f1LobbyRoot, furnitureRoot].filter(Boolean);
  const hits = raycaster.intersectObjects(targets, true);
  if (!hits.length) return null;
  return resolveTapeSnapLocal(hits[0]);
}
function showTapeIndicator(res) {
  ensureIndicatorMeshes();
  tapeIndicator.corner.visible = res.type === 'corner';
  tapeIndicator.edge.visible = res.type === 'edge';
  const p = res.type === 'surface' ? null : res.point;
  if (p) {
    tapeIndicator.corner.position.copy(p);
    tapeIndicator.edge.position.copy(p);
  }
}
function hideTapeIndicator() {
  if (tapeIndicator.corner) tapeIndicator.corner.visible = false;
  if (tapeIndicator.edge) tapeIndicator.edge.visible = false;
}
function ensureIndicatorMeshes() {
  if (tapeIndicator.corner) return;
  tapeIndicator.corner = new THREE.Mesh(new THREE.OctahedronGeometry(0.05),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, depthTest: false }));
  tapeIndicator.edge = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, depthTest: false }));
  tapeIndicator.corner.renderOrder = 999;
  tapeIndicator.edge.renderOrder = 999;
  scene.add(tapeIndicator.corner, tapeIndicator.edge);
  tapeIndicator.corner.visible = tapeIndicator.edge.visible = false;
}
function updateLiveTape(bRaw, shift) {
  ensureTapesRoot();
  clearLiveTape();
  if (!tapeA || !bRaw) return;
  const g = buildTapeGroup(tapeA, bRaw, shift, true);
  if (g) { tapeLiveGroup = g; scene.add(g); }
}
function clearLiveTape() {
  if (tapeLiveGroup) { scene.remove(tapeLiveGroup); tapeLiveGroup = null; }
}
let tapeLastRec = null;       // last locked tape record (deltas/badge for getLiveState)
function lockTapeFromPoints(a, bRaw, shift) {
  ensureTapesRoot();
  pushHistory('tape measure');
  const g = buildTapeGroup(a, bRaw, shift, false);
  if (g) { tapesRoot.add(g); tapeLastRec = g.userData; }
  broadcastState();
  return g ? g.userData : null;
}
function toggleTapeTool() {
  if (toolMode === 'tape_measure') {
    if (tapeA) { tapeA = null; hideTapeIndicator(); clearLiveTape(); setToolBanner(TAPE_BANNER_START); }
    else { stopTool(); setToolBanner(null); }
    broadcastState();
    return;
  }
  savePrePlacement();
  cancelPlacementPin();
  toolMode = 'tape_measure';
  document.body.style.cursor = 'crosshair';
  setToolBanner(TAPE_BANNER_START);
  broadcastState();
}
function clearTapes() {
  if (!tapesRoot || !tapesRoot.children.length) return;
  pushHistory('clear tapes');
  for (const g of [...tapesRoot.children]) tapesRoot.remove(g);
  broadcastState();
}
function serializeTapes() {
  if (!tapesRoot) return [];
  return tapesRoot.children.map((g) => ({ a: g.userData.a, b: g.userData.b }));
}
function rebuildTapes(list) {
  ensureTapesRoot();
  for (const g of [...tapesRoot.children]) tapesRoot.remove(g);
  for (const t of list || []) {
    const g = buildTapeGroup(new THREE.Vector3(...t.a), new THREE.Vector3(...t.b), false, false);
    if (g) tapesRoot.add(g);
  }
}
// Live preview while pulling A -> B (Shift toggles free angle instantly, both ways).
renderer.domElement.addEventListener('pointermove', (ev) => {
  if (toolMode !== 'tape_measure' || !tapeA) return;
  const res = tapeRaycast(ev.clientX, ev.clientY, ev.shiftKey);
  if (!res) return;
  showTapeIndicator(res);
  updateLiveTape(res.point, ev.shiftKey);
});
$('#btn-tape')?.addEventListener('click', toggleTapeTool);
$('#btn-tapes-clear')?.addEventListener('click', clearTapes);
window.__VIEWER_TAPE__ = {
  startTool: () => { if (toolMode !== 'tape_measure') toggleTapeTool(); return toolMode === 'tape_measure'; },
  cancelTool: () => {
    if (tapeA) { tapeA = null; hideTapeIndicator(); clearLiveTape(); setToolBanner(TAPE_BANNER_START); }
    else if (toolMode === 'tape_measure') { stopTool(); setToolBanner(null); }
    broadcastState();
  },
  pickPoint: (w, opts = {}) => {
    const p = Array.isArray(w) ? new THREE.Vector3(...w) : w.clone();
    const snapped = resolveTapeSnapGlobal(p);
    if (!tapeA) {
      tapeA = snapped.point.clone();
      return { phase: 'start', a: tapeA.toArray(), snapType: snapped.type };
    }
    const rec = lockTapeFromPoints(tapeA, snapped.point, Boolean(opts.shift));
    tapeA = null;
    hideTapeIndicator();
    clearLiveTape();
    return { phase: 'end', ...(rec || {}) };
  },
  clearAll: () => clearTapes(),
  getTapes: () => (tapesRoot ? tapesRoot.children.map((g) => ({ ...g.userData })) : []),
  getLiveState: () => {
    const lu = (tapeLiveGroup ? tapeLiveGroup.userData : null) || tapeLastRec;
    const pa = tapeA ? tapeA.toArray() : null;
    const pb = lu ? lu.b : null;
    return {
      // t2h Addendum-8 contract field names:
      toolMode: toolMode === 'tape_measure' ? 'tape_measure' : null,
      toolActive: toolMode === 'tape_measure',
      hasA: Boolean(tapeA),
      pointA: pa,
      pointB: pb,
      points: [pa, pb].filter(Boolean),
      deltas: lu && lu.deltas ? lu.deltas : null,
      badge: lu && lu.badge ? lu.badge : null,
      a: pa,
      shift: tapeShiftLive,
      count: tapesRoot ? tapesRoot.children.length : 0,
      tapes: tapesRoot ? tapesRoot.children.length : 0,
    };
  },
};

// ---------------------------------------------------------------- Job 503B edge drawers + pop-out sync
try { uiSync = new BroadcastChannel('imaginarium-ui-sync'); } catch { uiSync = null; }
function drawerEl(side) { return $('#drawer-' + side); }
function openDrawer(side) {
  const d = drawerEl(side);
  if (!d || poppedSides.has(side)) return;
  d.classList.add('open');
}
function closeDrawer(side) { drawerEl(side)?.classList.remove('open'); }
function toggleDrawer(side) {
  if (drawerEl(side)?.classList.contains('open')) closeDrawer(side); else openDrawer(side);
}
document.querySelectorAll('.railtab[data-drawer]').forEach((b) => b.addEventListener('click', () => toggleDrawer(b.dataset.drawer)));
document.querySelectorAll('[data-col]').forEach((b) => b.addEventListener('click', () => closeDrawer(b.dataset.col)));
document.querySelectorAll('[data-pop]').forEach((b) => b.addEventListener('click', () => {
  const side = b.dataset.pop;
  poppedSides.add(side);
  drawerEl(side)?.classList.add('popped');         // lives in the pop-out window now
  window.open(location.pathname + '?popout=' + side, 'imaginarium_' + side, 'width=340,height=720');
}));
$('#hamburger')?.addEventListener('click', () => {
  const on = document.body.classList.toggle('mnav');
  if (on) setMobileTab('left');                 // default Views — ONLY one drawer shows at a time
});
function setMobileTab(side) {
  for (const s of DRAWER_SIDES) drawerEl(s)?.classList.toggle('mactive', s === side);
  document.querySelectorAll('#mobile-tabs [data-mtab]').forEach((b) => b.classList.toggle('on', b.dataset.mtab === side));
}
document.querySelectorAll('#mobile-tabs [data-mtab]').forEach((b) => b.addEventListener('click', () => setMobileTab(b.dataset.mtab)));
$('#top-toggle')?.addEventListener('click', () => toggleDrawer('top'));
$('#g5badge').addEventListener('click',()=>{
  openDrawer('left');
  if (document.body.classList.contains('mnav')) setMobileTab('left');
  $('#planner-issues').scrollIntoView({block:'center'});
});
$('#bottom-toggle')?.addEventListener('click', () => toggleDrawer('bottom'));

function broadcastState() {
  if (!uiSync) return;
  try {
    uiSync.postMessage({ type: 'state', state: {
      mode: currentMode, mood: currentMood, nav: navMode, playing: railPlaying,
      tau: +railTau.toFixed(3), selected: selected ? selected.name : null,
      g5: window.__VIEWER_G5__?.violations ?? 0,
      // Wave 12 Lane B shared UI state (FOV / speeds / resume / tape / move-mode)
      fov: Math.round(camera.fov), fovManual, tourSpeed, freeSpeed,
      savedRailTau: +savedRailTau.toFixed(4), resumeVisible: Boolean(savedRailValid && navMode === 'free'),
      tapeActive: toolMode === 'tape_measure', moving: Boolean(movingItem),
      canUndo: histUndo.length > 0, canRedo: histRedo.length > 0,
    } });
  } catch { /* channel closed */ }
}
function runRemoteAction(action, value) {
  switch (action) {
    case 'mode': applyMode(value); break;
    case 'preset': applyPreset(+value); break;
    case 'mood': applyMood(+value); break;
    case 'sku': { const it = spawnItem(value, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 0); if (it) select(it); break; }
    case 'jump': doJump(value); break;
    case 'tool': startTool(value); break;
    case 'prop': openPropModal(null); break;
    case 'layout': loadLayoutById(value); break;
    case 'export': exportLayout(); break;
    case 'nav': setNavMode(value); break;
    case 'play': railTogglePlay(); break;
    case 'reset': railReset(); break;
    case 'rotate': rotateSelected(+value); break;
    case 'del': deleteSelected(); break;
    case 'dup': duplicateSelected(); break;
    case 'yard': returnToYard(); break;
    case 'resize': {
      const map = { wm: [0, -1], wp: [0, 1], dm: [1, -1], dp: [1, 1], hm: [2, -1], hp: [2, 1] };
      const m = map[value]; if (m) resizeAxis(m[0], m[1]);
      break;
    }
    case 'rzstep': resizeStepFt = +value || 1; break;
    case 'stage': { const [w, d] = String(value).split('x').map(Number); setStageSize(w, d); break; }
    case 'part': {
      const o = modelRoot?.getObjectByName(String(value?.name || ''));
      if (o) o.visible = !!value.visible;
      break;
    }
    // ---- Wave 12 Lane B pop-out sync actions ----
    case 'fov': setFov(+value); break;
    case 'fovrst': resetFov(); break;
    case 'tourspeed': setTourSpeed(+value); break;
    case 'freespeed': setFreeSpeed(+value); break;
    case 'resume': resumeTour(); break;
    case 'undo': undo(); break;
    case 'redo': redo(); break;
    case 'tape': toggleTapeTool(); break;
    case 'tapclear': clearTapes(); break;
  }
  broadcastState();
}
if (uiSync) {
  uiSync.addEventListener('message', (ev) => {
    const m = ev.data;
    if (!m) return;
    if (m.type === 'action') runRemoteAction(m.action, m.value);
    else if (m.type === 'popout_closed') {
      poppedSides.delete(m.side);                   // re-dock cleanly in the main canvas
      drawerEl(m.side)?.classList.remove('popped');
    }
  });
  setInterval(() => broadcastState(), 800);
}

// ---------------------------------------------------------------- __VIEWER_NAV__ QA/automation surface
window.__VIEWER_NAV__ = {
  getMode: () => navMode,
  setMode: (m) => setNavMode(m),
  getTau: () => railTau,
  setTau: (t) => { railTau = railTauTarget = THREE.MathUtils.clamp(+t || 0, 0, 1); railPrevPosValid = false; applyRailPose(); },
  scrollRail: (d) => { railTauTarget = THREE.MathUtils.clamp(railTauTarget + (+d || 0), 0, 1); },
  getTauTarget: () => railTauTarget,
  getFov: () => camera.fov,
  // Job 703 QA surface: continuous-curve metadata + arc-length path sampler + ceiling policy state.
  getCurveMeta: () => ({
    curveLen: +CURVE_LEN.toFixed(2),
    railDur: +(RAIL_DUR / tourSpeed).toFixed(2),   // Wave 12 P5: proportional tour-speed scaling
    maxTauSpeedCap: +Math.min(0.055, 4.0 / CURVE_LEN).toFixed(5),
    maxTauSpeedObserved: +railTelemetry.maxTauSpeed.toFixed(5),
    maxWorldSpeedObserved: +railTelemetry.maxWorldSpeed.toFixed(4),
    wheelTauPerExtremeFling: +((60 * 1.8) / (100 * CURVE_LEN)).toFixed(5),
  }),
  resetTelemetry: () => { railTelemetry.maxTauSpeed = 0; railTelemetry.maxWorldSpeed = 0; },
  samplePath: (n = 50) => {
    const k = Math.max(2, n | 0);
    const out = [];
    const v = new THREE.Vector3();
    for (let i = 0; i < k; i++) {
      posCurve.getPointAt(i / (k - 1), v);
      out.push([+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4)]);
    }
    return out;
  },
  ceilingState: () => {
    const vis = (name) => { const o = modelRoot?.getObjectByName(name); return o ? o.visible : null; };
    return { mode: currentMode, camKey, cove: vis('ceiling_cove'), flat: vis('ceiling_flat') };
  },
  // Job 809 QA surface: Floor 2 Middle Core visibility per cutaway mode
  // (fountain + 2 bathrooms + tiny East anteroom w/ dresser + West locker corridor + stairs).
  f2CoreState: () => ({
    mode: currentMode,
    baths: floor2BathsRoot ? floor2BathsRoot.visible : null,
    corridor: westCorridorRoot ? westCorridorRoot.visible : null,
    staircase: wrapStaircaseRoot ? wrapStaircaseRoot.visible : null,
  }),
  maxPolarAngle: () => controls.maxPolarAngle,
  hasContextMenu: () => Boolean(document.querySelector('#ctxmenu')),
  getPlaying: () => railPlaying,
  calendarVisible: () => Boolean(calGroup && calGroup.visible),
  // ================= Wave 12 Lane B · exact t2h QA contract surface =================
  setLookOffset: (yawRad, pitchRad) => {
    lookEase = null;
    const y = +yawRad || 0;                                    // UNLIMITED 360° yaw
    const p = THREE.MathUtils.clamp(+pitchRad || 0, -PITCH_LIM, PITCH_LIM);
    lookYaw = y; lookPitch = p;
    if (navMode === 'rail') applyRailPose();
    else {
      // Free Explore: orient the gaze absolutely (yaw 0 = facing -Z, matching the QA probe).
      const dir = new THREE.Vector3(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
      controls.target.copy(camera.position).addScaledVector(dir, 1.5);
      camera.lookAt(controls.target);
      controls.update();
    }
  },
  resetLook: () => resetLook(),
  getLookOffset: () => ({ yaw: +lookYaw.toFixed(5), pitch: +lookPitch.toFixed(5) }),
  getPitchDeg: () => gazePitchDeg(),
  setFov: (deg) => setFov(deg),
  resetFov: () => resetFov(),
  setSpeed: (mult) => setTourSpeed(mult),                     // unified multiplier across both modes
  getSpeed: () => (navMode === 'rail' ? +tourSpeed.toFixed(3) : +(freeSpeed / 7).toFixed(6)),
  tourSpeedScale: () => +tourSpeed.toFixed(4),
  getPolarAngle: () => +controls.getPolarAngle().toFixed(5),
  setCameraPose: (posArr, tgtArr, fov) => {
    if (navMode === 'rail') setNavMode('free');
    camera.position.set(...posArr);
    controls.target.set(...tgtArr);
    if (fov != null) { userFov = THREE.MathUtils.clamp(+fov, 50, 110); fovManual = true; camera.fov = userFov; camera.updateProjectionMatrix(); }
    controls.update();
    broadcastState();
  },
  getCutawayState: () => {
    // Wave 12: compute facade-cut flags LIVE from the current camera (exact inverse of
    // bldgToViewer) so pop-out/QA poses always report the true dynamic cutaway state.
    const xb = 0.888 - camera.position.z, zb = camera.position.x - 7.0;
    return {
    ...(viewCut ? viewCut.getState() : {}),
    cutWest: xb < -3.0, cutEast: xb > 3.0, cutSouth: zb > 4.0, cutNorth: zb < -4.0,
    mode: currentMode,
    westWallsVisible: {
      f1: exteriorRoot?.getObjectByName('wall_brick_f1_west')?.visible ?? null,
      f2: exteriorRoot?.getObjectByName('wall_brick_f2_west')?.visible ?? null,
      f3: exteriorRoot?.getObjectByName('wall_brick_f3_west')?.visible ?? null,
    },
    roomsVisible: {
      shell: Boolean(modelRoot?.visible),
      f1Lobby: Boolean(f1LobbyRoot?.visible),
      billiards: Boolean(billiardsRoot?.visible),
      f2Baths: Boolean(floor2BathsRoot?.visible),
      f3Kitchen: Boolean(floor3KitchenRoot?.visible),
      skyLounge: Boolean(skyLoungeRoot?.visible),
    },
    };
  },
  cutState: null,   // alias assigned below (same object reference)
  getToolState: () => ({
    // t2h contract reads .toolMode AND .activePin (null when idle — not a boolean).
    toolMode: toolMode, tool: toolMode,
    activePin: activePin ? { x: +activePin.x.toFixed(3), y: +activePin.y.toFixed(3), z: +activePin.z.toFixed(3) } : null,
    moving: Boolean(movingItem),
    selected: selected ? (selected.name || selected.userData.sku) : null,
    tapes: tapesRoot ? tapesRoot.children.length : 0,
  }),
  interruptToFree: (targetPt) => interruptToFree(targetPt || null),
  resumeTour: () => resumeTour(),
  getSavedRailTau: () => +savedRailTau.toFixed(5),
  isResumeVisible: () => Boolean(savedRailValid && navMode === 'free' && savedRailTau > 0.001 && savedRailTau < 0.999),
  getCollisionState: () => (wallCol ? wallCol.getCollisionState() : { enabled: false }),
};
window.__VIEWER_NAV__.cutState = window.__VIEWER_NAV__.getCutawayState;
Object.defineProperty(window.__VIEWER_NAV__, 'savedRailTau', { get: () => +savedRailTau.toFixed(5) });

// ================================================================ Wave 15 · Sidebar Props Tab,
// Persistent User Asset Upload (IndexedDB .GLB/.GLTF + Images) & Unified Pointer Drag-to-3D-Target!
let activeRightTab = 'props';
function setRightTab(tab) {
  activeRightTab = (tab === 'inspector' || tab === 'layouts') ? tab : 'props';
  document.querySelectorAll('[data-rtab]').forEach((b) => b.classList.toggle('on', b.dataset.rtab === activeRightTab));
  document.querySelectorAll('.rtab-pane').forEach((p) => p.classList.toggle('on', p.id === `rtab-pane-${activeRightTab}`));
}
document.querySelectorAll('[data-rtab]').forEach((b) => b.addEventListener('click', () => setRightTab(b.dataset.rtab)));
$('#btn-props-top')?.addEventListener('click', () => { openDrawer('right'); setRightTab('props'); });
$('#btn-props-drawer')?.addEventListener('click', () => { openDrawer('right'); setRightTab('props'); });
$('#btn-undo-side')?.addEventListener('click', () => undo());
$('#btn-redo-side')?.addEventListener('click', () => redo());

// ---- IndexedDB persistence for user-uploaded .GLB/.GLTF models & custom image props ----
const UPLOAD_DB_NAME = 'ofc_uploaded_assets_v1';
const UPLOAD_STORE = 'assets';
const uploadedAssets = new Map();     // id -> { id, kind:'glb'|'image', name, w_m, d_m, h_m, thumb, data?, dataUrl? }
const uploadedTemplates = new Map();  // id -> THREE.Group normalized (X/Z centered, Y_min=0)

function openAssetDB() {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null);
    try {
      const req = indexedDB.open(UPLOAD_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(UPLOAD_STORE)) db.createObjectStore(UPLOAD_STORE, { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}
async function dbPutAsset(rec) {
  const db = await openAssetDB();
  if (!db) return;
  await new Promise((res) => {
    const tx = db.transaction(UPLOAD_STORE, 'readwrite');
    tx.objectStore(UPLOAD_STORE).put(rec);
    tx.oncomplete = () => res();
    tx.onerror = () => res();
  });
}
async function dbDeleteAsset(id) {
  const db = await openAssetDB();
  if (!db) return;
  await new Promise((res) => {
    const tx = db.transaction(UPLOAD_STORE, 'readwrite');
    tx.objectStore(UPLOAD_STORE).delete(id);
    tx.oncomplete = () => res();
    tx.onerror = () => res();
  });
}
async function dbLoadAllAssets() {
  const db = await openAssetDB();
  if (!db) return [];
  return await new Promise((res) => {
    const tx = db.transaction(UPLOAD_STORE, 'readonly');
    const req = tx.objectStore(UPLOAD_STORE).getAll();
    req.onsuccess = () => res(Array.isArray(req.result) ? req.result : []);
    req.onerror = () => res([]);
  });
}

function makePropBadgeThumb(icon, title, accent = '#d4a353', sub = '') {
  const cv = document.createElement('canvas');
  cv.width = 240; cv.height = 120;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 240, 120);
  grad.addColorStop(0, '#1e1913'); grad.addColorStop(1, '#120f0c');
  g.fillStyle = grad; g.fillRect(0, 0, 240, 120);
  g.strokeStyle = accent; g.globalAlpha = 0.45; g.lineWidth = 3;
  g.strokeRect(4, 4, 232, 112); g.globalAlpha = 1;
  g.font = '34px system-ui, Apple Color Emoji, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(icon, 120, 48);
  g.fillStyle = '#ece5d8'; g.font = 'bold 14px ui-monospace, Menlo, monospace';
  g.fillText(String(title || '').slice(0, 20), 120, 86);
  if (sub) {
    g.fillStyle = accent; g.font = '11px ui-monospace, Menlo, monospace';
    g.fillText(sub, 120, 105);
  }
  return cv.toDataURL('image/png');
}

function normalizeUploadedGlb(gltfScene) {
  const wrap = new THREE.Group();
  wrap.add(gltfScene);
  wrap.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(gltfScene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  if (Number.isFinite(bb.min.y)) {
    bb.getSize(size);
    bb.getCenter(center);
    gltfScene.position.x -= center.x;
    gltfScene.position.z -= center.z;
    gltfScene.position.y -= bb.min.y;
  } else {
    size.set(1, 1, 1);
  }
  return {
    group: wrap,
    w_m: Math.max(0.15, +(size.z || size.x || 1).toFixed(2)),
    d_m: Math.max(0.15, +(size.x || size.z || 1).toFixed(2)),
    h_m: Math.max(0.15, +(size.y || 1).toFixed(2)),
  };
}

function parseGlbBuffer(arrayBuffer) {
  return new Promise((resolve, reject) => {
    const gl = new GLTFLoader();
    gl.parse(arrayBuffer, '', (gltf) => resolve(gltf), (err) => reject(err));
  });
}

async function registerUploadedAsset(opts) {
  const id = opts.id || ('up_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6));
  const cleanName = String(opts.name || 'Uploaded Asset').replace(/\.[^.]+$/, '');
  if (opts.kind === 'glb') {
    let buf = opts.data;
    if (!buf && opts.base64Glb) {
      const bin = atob(opts.base64Glb);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      buf = u8.buffer;
    }
    const gltf = await parseGlbBuffer(buf.slice(0));
    const norm = normalizeUploadedGlb(gltf.scene);
    uploadedTemplates.set(id, norm.group);
    const w_m = opts.w_m || norm.w_m;
    const d_m = opts.d_m || norm.d_m;
    const h_m = opts.h_m || norm.h_m;
    const thumb = opts.thumb || makePropBadgeThumb('🧊', cleanName, '#38bdf8', `${(w_m / FT).toFixed(1)}×${(d_m / FT).toFixed(1)} ft · GLB`);
    const rec = { id, kind: 'glb', name: cleanName, w_m, d_m, h_m, thumb, data: buf };
    uploadedAssets.set(id, rec);
    if (!opts.skipPersist) await dbPutAsset(rec);
    renderPropsSidebar();
    return rec;
  }
  // Image -> custom standee / photo prop asset
  const dataUrl = opts.dataUrl;
  let w_m = opts.w_m || 1.2;
  const h_m = opts.h_m || 1.4;
  if (!opts.w_m && dataUrl) {
    const aspect = await new Promise((res) => {
      const im = new Image();
      im.onload = () => res((im.naturalWidth || 1) / Math.max(1, im.naturalHeight || 1));
      im.onerror = () => res(1);
      im.src = dataUrl;
    });
    w_m = +THREE.MathUtils.clamp(h_m * aspect, 0.45, 3.6).toFixed(2);
  }
  const rec = { id, kind: 'image', name: cleanName, w_m, d_m: 0.14, h_m, thumb: dataUrl, dataUrl };
  uploadedAssets.set(id, rec);
  if (!opts.skipPersist) await dbPutAsset(rec);
  renderPropsSidebar();
  return rec;
}

async function handleUploadedFiles(fileList) {
  const files = Array.from(fileList || []);
  for (const file of files) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    try {
      if (ext === 'glb' || ext === 'gltf') {
        const buf = await file.arrayBuffer();
        await registerUploadedAsset({ kind: 'glb', name: file.name, data: buf });
      } else if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
        const dataUrl = await new Promise((res, rej) => {
          const fr = new FileReader();
          fr.onload = () => res(fr.result);
          fr.onerror = rej;
          fr.readAsDataURL(file);
        });
        await registerUploadedAsset({ kind: 'image', name: file.name, dataUrl });
      }
    } catch (err) {
      console.warn('[props upload] failed for', file.name, err?.message || err);
    }
  }
}

const PROP_GROUP_META = {
  Resizable:   { cat: 'Stage',       icon: '🎭', accent: '#fbbf24' },
  Sound:       { cat: 'Sound',       icon: '🔊', accent: '#38bdf8' },
  Lights:      { cat: 'Lights',      icon: '💡', accent: '#7dd3fc' },
  Instruments: { cat: 'Instruments', icon: '🎸', accent: '#34d399' },
  Furniture:   { cat: 'Furniture',   icon: '🪑', accent: '#d4a353' },
  Booths:      { cat: 'Booths',      icon: '🎪', accent: '#fb7185' },
  Props:       { cat: 'Booths',      icon: '🎬', accent: '#a78bfa' },
  People:      { cat: 'People',      icon: '🧍', accent: '#2dd4bf' },
};
const _skuThumbCache = new Map();
function thumbForSku(sku, meta) {
  if (_skuThumbCache.has(sku)) return _skuThumbCache.get(sku);
  const gm = PROP_GROUP_META[meta.group] || PROP_GROUP_META.Furniture;
  const wft = ((meta.w_m || (meta.r_m ? meta.r_m * 2 : 1.0)) / FT).toFixed(1);
  const dft = ((meta.d_m || (meta.r_m ? meta.r_m * 2 : 1.0)) / FT).toFixed(1);
  const url = makePropBadgeThumb(gm.icon, meta.label || sku, gm.accent, `${wft}×${dft} ft`);
  _skuThumbCache.set(sku, url);
  return url;
}

let propSearchQuery = '';
let propCategory = 'all';

function renderPropsSidebar() {
  const host = $('#prop-cards');
  if (!host) return;
  const qStr = propSearchQuery.trim().toLowerCase();
  const sections = [];

  // 1) My Uploaded Assets section at top when non-empty
  const ups = [...uploadedAssets.values()].filter((u) => {
    if (propCategory !== 'all' && propCategory !== 'uploaded') return false;
    return !qStr || u.name.toLowerCase().includes(qStr) || u.kind.includes(qStr);
  });
  if (ups.length) {
    sections.push({
      title: `My Uploaded Assets (${ups.length})`,
      cards: ups.map((u) => ({
        kind: 'upload', id: u.id, label: u.name, thumb: u.thumb,
        dims: `${(u.w_m / FT).toFixed(1)}×${(u.d_m / FT).toFixed(1)} ft`,
        badge: u.kind === 'glb' ? '3D GLB' : 'Photo',
      })),
    });
  }

  // 2) Built-in catalog SKUs grouped by category
  if (propCategory !== 'uploaded') {
    const byCat = new Map();
    for (const [sku, meta] of Object.entries(CATALOG)) {
      if (sku === 'custom_prop_standee') continue;
      const gm = PROP_GROUP_META[meta.group] || PROP_GROUP_META.Furniture;
      if (propCategory !== 'all' && gm.cat !== propCategory) continue;
      const lbl = meta.label || sku;
      if (qStr && !lbl.toLowerCase().includes(qStr) && !sku.toLowerCase().includes(qStr) && !gm.cat.toLowerCase().includes(qStr)) continue;
      if (!byCat.has(gm.cat)) byCat.set(gm.cat, []);
      const w_m = meta.w_m || (meta.r_m ? meta.r_m * 2 : 0.8);
      const d_m = meta.d_m || (meta.r_m ? meta.r_m * 2 : 0.8);
      const badge = meta.resizable ? 'Resizable' : (meta.seated ? `${meta.seated} seat` : (meta.standing ? `${meta.standing} stnd` : '1:1'));
      byCat.get(gm.cat).push({
        kind: 'sku', sku, label: lbl, thumb: thumbForSku(sku, meta),
        dims: `${(w_m / FT).toFixed(1)}×${(d_m / FT).toFixed(1)} ft`,
        badge,
      });
    }
    for (const [cat, cards] of byCat.entries()) sections.push({ title: cat, cards });
  }

  host.innerHTML = '';
  if (!sections.length) {
    host.innerHTML = '<div style="color:var(--ink-dim);font-size:11px;padding:12px 2px">No matching props. Try clearing search or upload a .GLB / image above.</div>';
    return;
  }
  for (const sec of sections) {
    const h = document.createElement('div');
    h.className = 'prop-sec';
    h.textContent = sec.title;
    host.appendChild(h);
    const grid = document.createElement('div');
    grid.className = 'prop-grid';
    for (const c of sec.cards) {
      const card = document.createElement('div');
      card.className = 'prop-card';
      if (c.kind === 'sku') card.dataset.propSku = c.sku;
      else card.dataset.uploadId = c.id;
      card.title = `Drag "${c.label}" onto any 3D floor/stage target and release to place`;
      card.innerHTML = `<div class="thumb"><img src="${c.thumb}" alt="${esc(c.label)}" draggable="false" /></div>`
        + `<div class="ptitle">${esc(c.label)}</div>`
        + `<div class="pmeta"><span>${esc(c.dims)}</span><span class="pbadge">${esc(c.badge)}</span></div>`;
      if (c.kind === 'upload') {
        const del = document.createElement('button');
        del.className = 'pdel';
        del.type = 'button';
        del.title = 'Remove uploaded asset';
        del.textContent = '×';
        del.addEventListener('pointerdown', (e) => e.stopPropagation());
        del.addEventListener('click', async (e) => {
          e.stopPropagation();
          uploadedAssets.delete(c.id);
          uploadedTemplates.delete(c.id);
          await dbDeleteAsset(c.id);
          renderPropsSidebar();
        });
        card.appendChild(del);
      }
      card.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0 && ev.pointerType === 'mouse') return;
        ev.preventDefault();
        armPropDrag(c.kind === 'sku' ? { kind: 'sku', sku: c.sku, label: c.label } : { kind: 'upload', id: c.id, label: c.label }, ev.clientX, ev.clientY);
      });
      grid.appendChild(card);
    }
    host.appendChild(grid);
  }
}

// Wire search, category tabs, and upload input / file drop zone
$('#prop-search')?.addEventListener('input', (ev) => { propSearchQuery = ev.target.value || ''; renderPropsSidebar(); });
document.querySelectorAll('[data-pcat]').forEach((b) => b.addEventListener('click', () => {
  propCategory = b.dataset.pcat || 'all';
  document.querySelectorAll('[data-pcat]').forEach((x) => x.classList.toggle('on', x === b));
  renderPropsSidebar();
}));
{
  const zone = $('#prop-upload-zone');
  const inp = $('#prop-upload-input');
  const btn = $('#prop-upload-btn');
  btn?.addEventListener('click', (e) => { e.stopPropagation(); inp?.click(); });
  zone?.addEventListener('click', () => inp?.click());
  inp?.addEventListener('change', async () => {
    if (inp.files?.length) await handleUploadedFiles(inp.files);
    inp.value = '';
  });
  if (zone) {
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('over'));
    zone.addEventListener('drop', async (e) => {
      e.preventDefault(); zone.classList.remove('over');
      if (e.dataTransfer?.files?.length) await handleUploadedFiles(e.dataTransfer.files);
    });
  }
}

// ---- Live 3D Target Position Marker (Reticle + Footprint Box + Translucent 3D Ghost Preview) ----
const dragTargetGroup = new THREE.Group();
dragTargetGroup.name = 'prop_drag_target_marker';
dragTargetGroup.visible = false;
const dragReticleRing = new THREE.Mesh(
  new THREE.RingGeometry(0.42, 0.56, 48),
  new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthTest: false }));
dragReticleRing.rotation.x = -Math.PI / 2;
dragReticleRing.position.y = 0.03;
const dragCrossX = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.045),
  new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthTest: false }));
dragCrossX.rotation.x = -Math.PI / 2; dragCrossX.position.y = 0.035;
const dragCrossZ = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 1.3),
  new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthTest: false }));
dragCrossZ.rotation.x = -Math.PI / 2; dragCrossZ.position.y = 0.035;
const dragFootprintMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
const dragFootprint = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), dragFootprintMat);
dragFootprint.rotation.x = -Math.PI / 2; dragFootprint.position.y = 0.025;
const dragGhostSlot = new THREE.Group();
dragTargetGroup.add(dragReticleRing, dragCrossX, dragCrossZ, dragFootprint, dragGhostSlot);
scene.add(dragTargetGroup);

let propDrag = null;   // { payload, startX, startY, active, validTarget, target:{x,y,z}, w_m, d_m, h_m, adaClear }
const dragBadge = $('#drag-badge');

function dimsForDragPayload(payload) {
  if (payload.kind === 'upload') {
    const u = uploadedAssets.get(payload.id);
    if (u) return { w_m: u.w_m, d_m: u.d_m, h_m: u.h_m };
  }
  const m = metaOf(payload.sku) || {};
  return {
    w_m: m.w_m || (m.r_m ? m.r_m * 2 : 1.0),
    d_m: m.d_m || (m.r_m ? m.r_m * 2 : 1.0),
    h_m: m.h_m || 1.2,
  };
}

function buildDragGhost(payload, dims) {
  while (dragGhostSlot.children.length) dragGhostSlot.remove(dragGhostSlot.children[0]);
  const ghostMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36, depthWrite: false });
  if (payload.kind === 'upload' && uploadedTemplates.has(payload.id)) {
    const clone = uploadedTemplates.get(payload.id).clone(true);
    clone.traverse((o) => { if (o.isMesh) o.material = ghostMat; });
    dragGhostSlot.add(clone);
    return;
  }
  const box = new THREE.Mesh(new THREE.BoxGeometry(dims.d_m, dims.h_m, dims.w_m), ghostMat);
  box.position.y = dims.h_m / 2;
  const wire = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry),
    new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 }));
  wire.position.y = dims.h_m / 2;
  dragGhostSlot.add(box, wire);
}

function raycastWalkableTarget(clientX, clientY) {
  // Reject drops directly over the open right sidebar drawer
  const rd = $('#drawer-right');
  if (rd && rd.classList.contains('open')) {
    const rr = rd.getBoundingClientRect();
    if (clientX >= rr.left && clientX <= rr.right && clientY >= rr.top && clientY <= rr.bottom) return null;
  }
  const r = renderer.domElement.getBoundingClientRect();
  if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) return null;
  return raycastPlacementPoint({clientX,clientY});
}

function checkTargetAdaClear(pt,dims) {
  const w=dims.d_m/2,d=dims.w_m/2;
  const poly=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,z])=>[x+pt.x,z+pt.z]);
  const objects=furnitureRoot.children.filter(it=>!isYard(it) && it.children.length).map(placementObject);
  const result=validatePlacement(supports(),[...objects,{id:'preview',...pt,bottom:pt.y,top:pt.y+dims.h_m,poly}]);
  return !result.issues.some(issue=>issue.id==='preview');
}

function armPropDrag(payload, startX, startY, immediate = false) {
  const dims = dimsForDragPayload(payload);
  propDrag = { payload, startX, startY, active: false, validTarget: false, target: null, ...dims, adaClear: true };
  if (immediate) activatePropDrag(startX, startY);
}

function activatePropDrag(clientX, clientY) {
  if (!propDrag || propDrag.active) return;
  propDrag.active = true;
  // Auto-switch Scroll Walk -> Free Explore WITHOUT moving the camera!
  if (navMode === 'rail') {
    const savedPos = camera.position.clone();
    const savedTgt = controls.target.clone();
    setNavMode('free');
    camera.position.copy(savedPos);
    controls.target.copy(savedTgt);
    controls.update();
  }
  buildDragGhost(propDrag.payload, propDrag);
  dragFootprint.scale.set(propDrag.d_m, propDrag.w_m, 1);
  const rad = Math.max(0.45, Math.max(propDrag.w_m, propDrag.d_m) * 0.55);
  dragReticleRing.scale.setScalar(rad / 0.50);
  if (dragBadge) {
    dragBadge.textContent = `📦 ${propDrag.payload.label} · Release on 3D target to place · Esc to cancel`;
    dragBadge.style.display = 'block';
    dragBadge.style.left = clientX + 'px';
    dragBadge.style.top = clientY + 'px';
  }
  updatePropDragPointer(clientX, clientY);
}

function updatePropDragPointer(clientX, clientY) {
  if (!propDrag) return;
  if (!propDrag.active) {
    if (Math.hypot(clientX - propDrag.startX, clientY - propDrag.startY) < 4) return;
    activatePropDrag(clientX, clientY);
  }
  if (dragBadge) { dragBadge.style.left = clientX + 'px'; dragBadge.style.top = clientY + 'px'; }
  const pt = raycastWalkableTarget(clientX, clientY);
  if (pt) {
    propDrag.validTarget = true;
    propDrag.target = pt;
    propDrag.adaClear = checkTargetAdaClear(pt, propDrag);
    dragTargetGroup.position.set(pt.x, pt.y, pt.z);
    dragTargetGroup.visible = true;
    const col = propDrag.adaClear ? 0x38bdf8 : 0xff2d55;
    dragReticleRing.material.color.setHex(col);
    dragFootprintMat.color.setHex(col);
  } else {
    propDrag.validTarget = false;
    propDrag.adaClear = false;
    propDrag.target = null;
    dragTargetGroup.visible = false;
  }
}

function cancelPropDrag() {
  propDrag = null;
  dragTargetGroup.visible = false;
  if (dragBadge) dragBadge.style.display = 'none';
}

async function spawnUploadedAssetAt(rec, x, y, z) {
  if (rec.kind === 'image') {
    return await spawnCustomProp({ name: rec.name, w_ft:rec.w_m/FT, h_ft:rec.h_m/FT, image_data_url:rec.dataUrl }, x, z, y);
  }
  const tpl = uploadedTemplates.get(rec.id);
  if (!tpl) return null;
  const g = new THREE.Group();
  g.name = `uploaded_${rec.id}_${Date.now().toString(36).slice(-4)}`;
  g.userData = {
    sku: 'custom_prop_standee',
    uploadedId: rec.id,
    uploadedLabel: rec.name,
    inlineAsset:{name:rec.name,kind:'glb',base64Glb:encodeAsset(rec.data)},
    baseSize: new THREE.Vector3(rec.d_m, rec.h_m, rec.w_m),
    unlocked: true,
  };
  g.add(tpl.clone(true));
  g.position.set(x, y, z);
  furnitureRoot.add(g);
  refreshStats();
  return g;
}

async function finishPropDrag(clientX, clientY) {
  if (!propDrag) return null;
  const d = propDrag;
  if (d.active && typeof clientX === 'number' && typeof clientY === 'number') {
    updatePropDragPointer(clientX, clientY);
  }
  const wasValid = d.active && d.validTarget && d.target;
  const target = d.target ? { ...d.target } : null;
  const payload = d.payload;
  cancelPropDrag();
  if (!wasValid || !target) return null;
  pushHistory('place ' + payload.label);
  let made = null;
  if (payload.kind === 'sku') {
    made = spawnItem(payload.sku, target.x, target.z, 0, true, null, { y: target.y });
  } else if (payload.kind === 'upload') {
    const rec = uploadedAssets.get(payload.id);
    if (rec) made = await spawnUploadedAssetAt(rec, target.x, target.y, target.z);
  }
  if (made) {
    select(made);
    refreshStats();
  }
  return made;
}

function updatePropDragReticle(t) {
  if (!dragTargetGroup.visible) return;
  const pulse = 1.0 + 0.10 * Math.sin(t * 6.0);
  dragCrossX.rotation.z = t * 1.4;
  dragCrossZ.rotation.z = t * 1.4;
  dragReticleRing.material.opacity = 0.72 + 0.25 * Math.sin(t * 6.0);
  dragGhostSlot.position.y = 0.02 + 0.015 * Math.sin(t * 4.5);
  dragFootprint.scale.set((propDrag?.d_m || 1) * pulse, (propDrag?.w_m || 1) * pulse, 1);
}

addEventListener('pointermove', (ev) => { if (propDrag) updatePropDragPointer(ev.clientX, ev.clientY); });
addEventListener('pointerup', (ev) => { if (propDrag) finishPropDrag(ev.clientX, ev.clientY); });
addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && propDrag) { ev.preventDefault(); cancelPropDrag(); }
});

// Boot sidebar prop cards + hydrate persisted IndexedDB uploads cleanly
renderPropsSidebar();
await dbLoadAllAssets().then(async (recs) => {
  for (const r of recs) {
    try { await registerUploadedAsset({ ...r, skipPersist: true }); } catch { /* ignore stale record */ }
  }
});

const savedId=new URLSearchParams(location.hash.slice(1)).get('layout');
if (savedId) {
  try {
    // Old Pages bookmarks saved under both / and /index.html.
    const folder = new URL('./', location.href).pathname;
    const saved = localStorage.getItem(snapshotKey(savedId))
      ?? localStorage.getItem('lodge-planner-v2/'+folder+'/'+savedId)
      ?? localStorage.getItem('lodge-planner-v2/'+folder+'index.html/'+savedId);
    if (!saved) throw Error('Snapshot unavailable in this browser');
    await applyLayout(JSON.parse(saved),'saved');
  } catch(e) { warn('Restore failed · '+e.message); }
}
// Keep changes made before returning through Index in this tab only.
const draftPrefix = 'lodge-index/' + new URL('./', location.href).pathname;
const draft = new URLSearchParams(location.hash.slice(1)).get('draft');
if (draft) {
  try {
    const state = JSON.parse(sessionStorage.getItem(draftPrefix+draft));
    if (!state) throw Error('Draft is available only in the original tab');
    await applyLayout(state.layout, 'draft');
    applyMode(state.mode);
    window.__VIEWER_NAV__.setCameraPose(state.eye,state.target,state.fov);
  } catch(e) { warn('Restore failed · '+e.message); }
}
// Resolve deep-linked props only after restoring the layout and initializing the inspector.
const selParam = q.get('select');
if (selParam) {
  const want = SELECT_ALIAS[selParam] || selParam;
  const found = furnitureRoot.children.find((c) => c.name === selParam || c.userData.id === selParam || c.userData.sku === want);
  if (found) select(found); else warn(`select: no item named ${selParam}`);
}

initialLayout = JSON.stringify(buildLayoutDoc());
$('.venue-index').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  try {
    const layout = buildLayoutDoc();
    if (JSON.stringify(layout) === initialLayout) return;
    const id = crypto.randomUUID();
    sessionStorage.setItem(draftPrefix+id,JSON.stringify({
      layout, time:Date.now(), mode:currentMode, eye:camera.position.toArray(),
      target:controls.target.toArray(), fov:camera.fov
    }));
  } catch {
    event.preventDefault();
    warn('Your edits are still here. Export JSON before closing this tab.');
    window.open(event.currentTarget.href, '_blank', 'noopener');
  }
});
if (q.get('tour')==='1' && !savedId && !draft && !railPlaying) railTogglePlay();

window.__VIEWER_PROPS_DND__ = {
  openPropsTab: () => { openDrawer('right'); setRightTab('props'); },
  listSidebarProps: () => ({
    totalCards: document.querySelectorAll('#prop-cards .prop-card').length,
    uploaded: [...uploadedAssets.values()].map((u) => ({ id: u.id, kind: u.kind, name: u.name, w_m: u.w_m, d_m: u.d_m, h_m: u.h_m })),
    outdoorPalletsInScene: [
      scene.getObjectByName('west_lot_apron'),
      ...PALLETS.map((p) => scene.getObjectByName(`west_pallet_${p.id}`)),
    ].filter(Boolean).length,
    yardItemsInScene: furnitureRoot.children.filter((c) => isYard(c)).length,
  }),
  uploadAsset: (opts) => registerUploadedAsset(opts),
  beginDrag: (skuOrUploadId, clientX = innerWidth * 0.5, clientY = innerHeight * 0.5) => {
    const isUp = uploadedAssets.has(skuOrUploadId);
    const payload = isUp
      ? { kind: 'upload', id: skuOrUploadId, label: uploadedAssets.get(skuOrUploadId).name }
      : { kind: 'sku', sku: skuOrUploadId, label: (metaOf(skuOrUploadId)?.label || skuOrUploadId) };
    armPropDrag(payload, clientX, clientY, true);
    return window.__VIEWER_PROPS_DND__.getDragState();
  },
  moveDrag: (clientX, clientY) => {
    updatePropDragPointer(clientX, clientY);
    return window.__VIEWER_PROPS_DND__.getDragState();
  },
  dropDrag: async (clientX, clientY) => {
    const made = await finishPropDrag(clientX, clientY);
    return {
      placed: Boolean(made),
      name: made ? made.name : null,
      pos: made ? made.position.toArray().map((v) => +v.toFixed(3)) : null,
      itemCount: furnitureRoot.children.length,
    };
  },
  cancelDrag: () => { cancelPropDrag(); return window.__VIEWER_PROPS_DND__.getDragState(); },
  getDragState: () => ({
    active: Boolean(propDrag && propDrag.active),
    validTarget: Boolean(propDrag && propDrag.validTarget),
    targetVisible: Boolean(dragTargetGroup.visible),
    target: propDrag?.target || null,
    adaClear: Boolean(propDrag?.adaClear),
  }),
};

// Job 503B: NO auto-play on page load — opens STILL on the hero shot in Scroll-Walk rail mode.
// (?camera= / ?preset= already flipped navMode to 'free' via applyPreset — never overwrite.)
if (navMode === 'rail') applyRailPose();

let frames = 0;
let uiTick = 0;                        // Wave 12: throttled HUD sync counter
let lastT = 0;
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  const dt = Math.min(0.1, t - lastT);
  lastT = t;
  // Addendum 17b: look rig pumps BEFORE railUpdate so left/middle-drag & arrows re-pose the
  // rail INSTANTLY (even paused at tau=0), then the rail advances & applies the pose.
  applyWave12Look(dt);
  railUpdate(dt);
  updatePropDragReticle(t);
  // Wave 12 Lane B: dynamic camera-angle cutaway + throttled UI sync.
  window.__QA_CAM__ = camera;   // t2h CAM_HOOK_JS probe fallback (WebGPU path skips onBeforeRender)
  if (viewCut) viewCut.update(camera, currentMode);
  if (++uiTick % 6 === 0) cullInteriorPointLights();
  if (uiTick % 20 === 0) { syncFovUI(); updateResumePill(); syncTopSpeedUI(); }
  updateTransportRing(t, dt);
  updateCamFly(dt);
  if (pinGroup.visible) {
    const pulse = 1.0 + 0.14 * Math.sin(t * 5.2);
    pinOuterRing.scale.setScalar(pulse);
    pinBeacon.position.y = 0.56 + 0.10 * Math.sin(t * 4.0);
    pinBeacon.rotation.y = t * 1.6;
  }
  if (navMode === 'free') controls.update();
  ghostFly.update(dt);
  // pulse violated door zones crimson
  for (const z of zoneMeshes) {
    if (!adaOn) continue;
    if (z.bad) {
      z.mesh.material.color.setHex(0xdc143c);
      z.mesh.material.opacity = 0.3 + 0.18 * Math.sin(t * 6);
      z.mesh.scale.setScalar(1 + 0.05 * Math.sin(t * 6));
    } else {
      z.mesh.material.color.setHex(0xe6bf77);
      z.mesh.material.opacity = 0.22;
      z.mesh.scale.setScalar(1);
    }
  }
  window.__VIEWER_FRAMES__ = ++frames;
  renderer.render(scene, camera);
  if (frames === 3) {
    window.__VIEWER_READY__ = true;
    document.body.dataset.state = 'live';
    console.info('[viewer] live mode=' + MODE + ' model=' + (loaded || 'none'));
  }
});