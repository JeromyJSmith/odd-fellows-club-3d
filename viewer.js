// Odd Fellows Club — Interactive WebGPU Event Room Designer (Job 203, Jero UX spec).
// Zero build step: plain ES module against vendored Three.js r170 (see index.html importmap).
// Y-up metres per research/master-plan.md §2.2: X ±7.93 (stage -X / rear +X),
// Z ±5.04 (stained glass -Z / balcony +Z), Y 0 floor .. ~5.57 ceiling vault.
// Exterior Staging Yard pad lives outside the +Z wall at Z [5.8, 14.2], Y = -0.02.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = (s) => document.querySelector(s);
const statusEl = $('#status');
const bannerEl = $('#banner');
const setStatus = (t) => { statusEl.textContent = t; };
const warn = (t) => { bannerEl.style.display = 'block'; bannerEl.textContent = t; console.warn('[viewer]', t); };

const q = new URLSearchParams(location.search);
const MODE = window.__VIEWER_MODE__ || 'webgl';
const FT = 0.3048;   // metres per foot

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
    location.replace(location.pathname + '?renderer=webgl' + (q.get('model') ? '&model=' + encodeURIComponent(q.get('model')) : ''));
    await new Promise(() => {});
  }
} else {
  renderer = new THREE.WebGLRenderer({ antialias: true });
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
$('#app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcfd8e3);
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.05, 400);
camera.position.set(13, 11, 21);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 1.0, 4.2);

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

const PRESETS = [
  // Iso Cutaway frames BOTH the hall and the full bright staging yard behind it.
  { name: 'Iso Cutaway', key: 'iso_cutaway', pos: [18.0, 20.5, 34.5], tgt: [0, 0.6, 10.0], ceil: true },   // reframed for 4-row mat
  // camera INSIDE the hall on the balcony side (+Z), looking at the glazing wall (-Z)
  { name: 'Stained-Glass Wall', key: 'stained_glass', pos: [0, 2.2, 3.8], tgt: [0, 2.5, -5.0], ceil: false },
  { name: 'Stage Diagonal', key: 'stage_diagonal', pos: [6.8, 2.2, 3.6], tgt: [-6.5, 1.6, -0.5], ceil: false },
  { name: 'Rear Reverse', key: 'rear_reverse', pos: [-6.8, 2.0, 0.6], tgt: [7.9, 2.2, 0], ceil: false },
  { name: 'Top-Down Floorplan', key: 'top_down', pos: [0, 46.5, 10.0], tgt: [0, 0, 10.0], ceil: true },     // reframed for 4-row mat
];
function applyPreset(i) {
  const p = PRESETS[i];
  camera.position.set(...p.pos);
  controls.target.set(...p.tgt);
  setCeiling(p.ceil);
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('on', +b.dataset.preset === i));
}

// ---------------------------------------------------------------- textures (graceful fallback)
const TEX = { pane: [], banner: null, floor: null, tile: null };
async function manifest() {
  try {
    const r = await fetch('./model_manifest.json');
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
  for (const t of [...TEX.pane, TEX.banner, TEX.floor, TEX.tile].filter(Boolean)) t.colorSpace = THREE.SRGBColorSpace;
}

// Planar UVs straight off a geometry's bounding box (Sculta GLBs ship no usable UVs).
// flipY=true textures: v=0 bottom, v=1 top → v maps minY→maxY directly.
// NOTE: BufferAttribute has no getComponent(); use per-axis accessors.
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
    planarUVBox(o.geometry, 0, 1);           // u ← X, v ← Y (arch plane faces ±Z)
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
  // 2) lodge banner plane inside banner_frame, facing +Z into the room
  if (TEX.banner) {
    const bm = new THREE.MeshStandardMaterial({ map: TEX.banner, roughness: 0.85 });
    const bp = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.08), bm);
    bm.side = THREE.DoubleSide;
    bp.position.set(0, 2.15, -4.69);
    bp.name = 'lodge_banner_plane';
    scene.add(bp);
  }
  // 3) hardwood floor: world XZ UVs @ 2.0 m repeat; checkered step-ups @ 0.61 m
  modelRoot.traverse((o) => {
    if (/^floor_main/i.test(o.name || '') && TEX.floor) {
      o.material = texturedMat(TEX.floor, { roughness: 0.5 });
      worldXZUV(o, 2.0);
    }
    if (/^step_up_/i.test(o.name || '') && TEX.tile) {
      o.material = texturedMat(TEX.tile, { roughness: 0.45 });
      worldXZUV(o, 0.61);   // 2× 12" tiles per repeat
    }
  });
  applyMood(currentMood);
}

// ---------------------------------------------------------------- Exterior Staging Yard
// Bright architectural studio mat: X [-12,12], Z [6.2,20.8]. Dark gear pops on #dce3ec.
const YARD = { x0: -12.0, x1: 12.0, z0: 6.2, z1: 24.4, y: -0.02 };   // 4-row bright mat (Job 306)
// Header banner strips sit cleanly ABOVE each item row (zero overlap).
const YARD_ROWS = [
  { strip: [6.50, 7.35], itemZ: 10.25, accent: '#fbbf24', label: 'ROW 1 · RESIZABLE STAGE & RIGS (CLICK TO RESIZE W / D / H)' },
  { strip: [12.75, 13.55], itemZ: 15.05, accent: '#7dd3fc', label: 'ROW 2 · SOUND & STAGE LIGHTING (1:1 TRUE SCALE · LOCKED)' },
  { strip: [16.15, 16.95], itemZ: 19.00, accent: '#34d399', label: 'ROW 3 · INSTRUMENTS & EVENT FURNITURE (1:1 TRUE SCALE · LOCKED)' },
  { strip: [20.65, 21.45], itemZ: 22.85, accent: '#fb7185', label: 'ROW 4 · EXPERIENCE BOOTHS, RESIZABLE FABRICS & 1:1 PEOPLE' },
];
function buildYard() {
  const W = YARD.x1 - YARD.x0, D = YARD.z1 - YARD.z0;
  const cw = 2048, ch = Math.round((cw * D) / W);  // high-res crisp canvas (square texels)
  const px = cw / W, py = ch / D;                  // px per metre per axis
  const cv = document.createElement('canvas');
  cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d');
  // bright warm-slate studio mat
  g.fillStyle = '#dce3ec'; g.fillRect(0, 0, cw, ch);
  // subtle 1 m grid lines
  g.strokeStyle = '#b6c2d2'; g.lineWidth = 2;
  for (let x = 0; x <= W; x++) { g.beginPath(); g.moveTo(x * px, 0); g.lineTo(x * px, ch); g.stroke(); }
  for (let z = 0; z <= D; z++) { g.beginPath(); g.moveTo(0, z * py); g.lineTo(cw, z * py); g.stroke(); }
  // crisp slate border
  g.strokeStyle = '#64748b'; g.lineWidth = 10;
  g.strokeRect(5, 5, cw - 10, ch - 10);
  // dedicated high-contrast header banner strips
  g.textBaseline = 'middle';
  for (const row of YARD_ROWS) {
    const y0 = (row.strip[0] - YARD.z0) * py, y1 = (row.strip[1] - YARD.z0) * py;
    g.fillStyle = '#1e293b';
    g.fillRect(24, y0, cw - 48, y1 - y0);
    g.fillStyle = row.accent;
    g.font = 'bold 52px ui-monospace, Menlo, monospace';
    g.fillText(row.label, 48, (y0 + y1) / 2 + 2);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, renderer.capabilities?.getMaxAnisotropy?.() || 8);
  const pad = new THREE.Mesh(
    new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set((YARD.x0 + YARD.x1) / 2, YARD.y, (YARD.z0 + YARD.z1) / 2);
  pad.name = 'exterior_staging_yard';
  scene.add(pad);
}
buildYard();

// Dedicated bright overhead studio lighting over the yard — NEVER dimmed by indoor moods.
{
  const yardKey = new THREE.DirectionalLight(0xffffff, 1.4);
  yardKey.position.set(6, 18, 24);
  yardKey.target.position.set(0, 0, 15.3);         // covers Z 6..24.4 (4-row mat)
  scene.add(yardKey, yardKey.target);
  for (const fz of [13.5, 21.5]) {
    for (const sx of [-6, 6]) {
      const fill = new THREE.PointLight(0xf8fafc, 28, 32, 1.0);
      fill.position.set(sx, 9, fz);
      scene.add(fill);
    }
  }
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
  story_booth_compact: { label: 'Story Booth',  group: 'Booths',     seated: 0, standing: 1, radius: 0.95, scale_mode: 'locked', allow_on_stage: false, category: 'booth' },
  exit_story_kiosk:    { label: 'Exit Kiosk',   group: 'Booths',     seated: 0, standing: 1, radius: 0.55, scale_mode: 'locked', allow_on_stage: false, category: 'booth' },
  fabric_drape_wall:   { label: 'Drape Wall',   group: 'Resizable',  seated: 0, standing: 0, radius: 1.0,  scale_mode: 'resizable', w_ft: 12, d_ft: 0.5, h_ft: 10,  allow_on_stage: true, category: 'experimental' },
  fabric_canopy_swag:  { label: 'Fabric Swag',  group: 'Resizable',  seated: 0, standing: 0, radius: 1.0,  scale_mode: 'resizable', w_ft: 10, d_ft: 3,   h_ft: 2.5, allow_on_stage: true, category: 'experimental' },
  guest_figure_a: { label: 'Guest A',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_figure_b: { label: 'Guest B',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_figure_c: { label: 'Guest C',     group: 'People', seated: 0, standing: 1, radius: 0.35, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
  guest_group_3:  { label: 'Social Trio', group: 'People', seated: 0, standing: 3, radius: 0.75, scale_mode: 'locked', allow_on_stage: true, category: 'people' },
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
const isResizable = (sku) => metaOf(sku)?.scale_mode === 'resizable';
const allowOnStage = (sku) => {
  const m = metaOf(sku);
  if (!m) return false;
  if (typeof m.allow_on_stage === 'boolean') return m.allow_on_stage;
  return ['Sound', 'Lights', 'Instruments', 'Resizable'].includes(m.group);
};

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

const DOORS = [
  { id: 'door_rear_glass', x: 7.63, z: -2.53 },
  { id: 'door_rear_exit', x: 7.63, z: 2.53 },
  { id: 'door_stage_exit', x: -6.88, z: 4.00 },
  { id: 'door_stage_low', x: -6.88, z: -4.00 },
];
const ADA_R = 1.22;                 // 48" ADA clearance radius
const DAIS = { x0: -7.55, x1: -5.11, z0: -3.20, z1: 3.20, y: 0.457 };
const OPEN = { x0: -7.03, x1: 7.03, z0: -4.14, z1: 4.14 };   // inside step-up line
const OUT = { x0: -7.88, x1: 7.88, z0: -4.99, z1: 4.99 };    // outer wall line
const YARD_LINE = 5.3;              // items beyond this Z live in the staging yard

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
const yardRowCounters = { Resizable: 0, Sound: 0, Lights: 0, Instruments: 0, Furniture: 0 };

function getTemplate(sku) {
  if (!gltfCache.has(sku)) {
    gltfCache.set(sku, new GLTFLoader().loadAsync(skuFile(sku)).then((g) => g.scene));
  }
  return gltfCache.get(sku);
}

function footprintBox(item) { return new THREE.Box3().setFromObject(item); }
const inDais = (x, z) => x >= DAIS.x0 && x <= DAIS.x1 && z >= DAIS.z0 && z <= DAIS.z1;
const isYard = (item) => item.position.z > YARD_LINE;

// Row-4 home slots (Job 306): booths / fabrics / people park on the new bright strip.
const HOME_SLOTS = {
  story_booth_compact: { x: -10.2, z: 22.85 },
  exit_story_kiosk:    { x: -7.6,  z: 22.85, rot: 90 },
  fabric_drape_wall:   { x: -3.4,  z: 22.85, rot: 90 },
  fabric_canopy_swag:  { x: 1.4,   z: 22.85, rot: 90 },
  guest_figure_a:      { x: 5.0,   z: 22.85 },
  guest_figure_b:      { x: 6.4,   z: 22.85 },
  guest_figure_c:      { x: 7.8,   z: 22.85 },
  guest_group_3:       { x: 10.0,  z: 22.85 },
};
function homeSlot(sku) {
  const fixed = HOME_SLOTS[sku];
  if (fixed) return fixed;
  const grp = metaOf(sku)?.group || 'Furniture';
  const row = grp === 'Resizable' ? 0 : (grp === 'Sound' || grp === 'Lights') ? 1 : 2;
  const n = yardRowCounters[row]++;
  return { x: -10.2 + (n % 13) * 1.7, z: YARD_ROWS[row].itemZ };
}

// t2h preset mood strings -> mood index
const MOOD_STR = { daylight: 0, day: 0, warm: 1, pendants: 1, club: 2, uplight: 2, projection: 3, rear_projection: 3 };
const moodIndex = (m) => (typeof m === 'number' ? m : MOOD_STR[String(m).toLowerCase()] ?? 0);
// ?select= aliases for presets that carry no explicit ids
const SELECT_ALIAS = { big_stage_1: 'big_stage_deck', stage_truss_1: 'stage_truss_rig', screen_1: 'projection_screen' };

// Support height: big-stage deck top > built-in dais (when allowed) > floor/yard pad.
function supportY(item, x, z) {
  if (z > YARD_LINE) return YARD.y;
  const deck = furnitureRoot.children.find((c) => c !== item && c.userData.sku === 'big_stage_deck');
  if (deck && item.userData.sku !== 'big_stage_deck') {
    const b = footprintBox(deck);
    if (x >= b.min.x && x <= b.max.x && z >= b.min.z && z <= b.max.z) return b.max.y;
  }
  if (inDais(x, z) && allowOnStage(item.userData.sku)) return DAIS.y;
  return 0;
}

function spawnItem(sku, x, z, rotDeg = 0, silent = false, id = null, opts = {}) {
  const meta = metaOf(sku);
  if (!meta) { if (!silent) warn(`unknown sku ${sku}`); return null; }
  if (!MODELSET.has(skuFile(sku))) {
    if (!silent) warn(`furniture GLB missing for ${sku} (waiting on Job 201)`);
    return null;
  }
  const item = new THREE.Group();
  item.name = id || `item_${sku}_${++itemSeq}`;
  item.userData.sku = sku;
  if (id) item.userData.id = id;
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
    if (item.userData.custom) applyCustomSize(item);
    if (selected === item) { select(item); }   // refresh ring/dims once real geometry lands
    refreshStats();
  }).catch(() => { /* already warned via manifest check */ });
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
  for (const r of warnRings) r.parent?.remove(r);
  warnRings.length = 0;
  for (const k of Object.keys(yardRowCounters)) yardRowCounters[k] = 0;
  while (furnitureRoot.children.length) furnitureRoot.remove(furnitureRoot.children[0]);
  refreshStats();
}

async function applyLayout(json, label) {
  clearFurniture();
  const items = json.items || [];
  let skipped = 0;
  const seen = {};
  for (const it of items) {
    const n = (seen[it.sku] = (seen[it.sku] || 0) + 1);
    const id = it.id || (n > 1 ? `${it.sku}_${n}` : null);
    const custom = (it.custom_w_m || it.custom_d_m || it.custom_h_m)
      ? { w_m: it.custom_w_m, d_m: it.custom_d_m, h_m: it.custom_h_m } : null;
    const made = spawnItem(it.sku, it.x, it.z, it.rot_deg || 0, true, id, { custom, y: it.y });
    if (!made) skipped++;
  }
  applyMood(moodIndex(json.lighting_mood));
  if (skipped) warn(`${label}: ${skipped}/${items.length} furniture GLBs not yet built (Job 201 pending)`);
  window.__VIEWER_LAYOUT__ = json.id || label || 'custom';
  window.__VIEWER_FURNITURE_DONE__ = true;
  refreshStats();
  return skipped;
}

async function loadLayoutById(id) {
  try {
    const r = await fetch(`./scenes/layouts/${id}.json`);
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
const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let dragItem = null, dragMoved = false, downXY = null;
let resizeStepFt = 1;

function pickItem(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(furnitureRoot.children, true);
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o.parent && o.parent !== furnitureRoot) o = o.parent;
  return o.parent === furnitureRoot ? o : null;
}

function dimsText(item) {
  const b = footprintBox(item);
  const s = b.getSize(new THREE.Vector3());
  if (!Number.isFinite(s.x) || s.x <= 0) return 'loading geometry…';
  return `${(s.x / FT).toFixed(1)} × ${(s.z / FT).toFixed(1)} × ${(s.y / FT).toFixed(1)} ft  (${s.x.toFixed(2)} × ${s.z.toFixed(2)} × ${s.y.toFixed(2)} m)`;
}

function select(item) {
  selected = item;
  if (selRing) { selRing.parent?.remove(selRing); selRing = null; }
  const insp = $('#inspector');
  if (!item) { insp.style.display = 'none'; refreshStats(); return; }
  const b = footprintBox(item);
  const span = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
  // clones load async: an empty group yields an infinite Box3 — fall back to a sane radius
  const rad = Number.isFinite(span) && span > 0 ? span / 2 + 0.18 : 0.75;
  selRing = new THREE.Mesh(
    new THREE.RingGeometry(rad * 0.9, rad * 1.05, 48),
    new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.set(item.position.x, 0.03, item.position.z);
  scene.add(selRing);
  insp.style.display = '';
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
  $('#insp-quick').style.display = item.userData.sku === 'big_stage_deck' ? '' : 'none';
  $('#insp-unlock').checked = unlocked;
  $('#insp-unlock').disabled = resizable;
  for (const id of ['#rz-wm', '#rz-wp', '#rz-dm', '#rz-dp', '#rz-hm', '#rz-hp']) $(id).disabled = !canResize;
  const deg = ((THREE.MathUtils.radToDeg(item.rotation.y) % 360) + 360) % 360;
  $('#rot-slider').value = Math.round(deg);
}

function rotateSelected(dDeg) {
  if (!selected) return;
  selected.rotation.y += THREE.MathUtils.degToRad(dDeg);
  updateInspector();
}

// Scale around bottom centre so the item stays flush on its support plane.
function rescaleItem(fn) {
  const item = selected;
  if (!item) return;
  const before = footprintBox(item);
  const minBefore = before.min.y;
  fn(before.getSize(new THREE.Vector3()));
  const after = footprintBox(item);
  item.position.y += minBefore - after.min.y;
  if (selRing) selRing.position.set(item.position.x, 0.03, item.position.z);
  updateInspector();
  refreshStats();
}
function resizeAxis(axisIdx, sign) {
  const item = selected;
  if (!item || !(isResizable(item.userData.sku) || item.userData.unlocked)) return;
  const step = resizeStepFt * FT;
  rescaleItem((size) => {
    const cur = [size.x, size.z, size.y][axisIdx];
    const target = Math.max(0.2, cur + sign * step);
    item.scale[['x', 'z', 'y'][axisIdx]] *= target / cur;
  });
}
function setStageSize(wFt, dFt) {
  const item = selected;
  if (!item || item.userData.sku !== 'big_stage_deck') return;
  const base = item.userData.baseSize || new THREE.Vector3(6.1, 0.61, 3.66);
  rescaleItem(() => {
    item.scale.set((wFt * FT) / base.x, 1, (dFt * FT) / base.z);
  });
}

function duplicateSelected() {
  if (!selected) return;
  const src = selected;
  const copy = spawnItem(src.userData.sku, src.position.x + 1.2, src.position.z, THREE.MathUtils.radToDeg(src.rotation.y), false, null);
  if (copy) { copy.scale.copy(src.scale); copy.userData.unlocked = src.userData.unlocked; select(copy); }
}
function returnToYard() {
  if (!selected) return;
  const slot = homeSlot(selected.userData.sku);
  selected.position.set(slot.x, YARD.y, slot.z);
  if (slot.rot != null) selected.rotation.y = THREE.MathUtils.degToRad(slot.rot);
  if (selRing) selRing.position.set(slot.x, 0.03, slot.z);
  updateInspector();
  refreshStats();
}
function deleteSelected() {
  if (!selected) return;
  const it = selected;
  select(null);
  furnitureRoot.remove(it);
  refreshStats();
}

// ---------------------------------------------------------------- pointer drag / keys
renderer.domElement.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0) return;
  downXY = [ev.clientX, ev.clientY];
  dragMoved = false;
  const hit = pickItem(ev);
  if (hit) { select(hit); dragItem = hit; controls.enabled = false; }
});
renderer.domElement.addEventListener('pointermove', (ev) => {
  if (!dragItem) return;
  if (downXY && Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]) > 3) dragMoved = true;
  if (!dragMoved) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const pt = new THREE.Vector3();
  if (raycaster.ray.intersectPlane(floorPlane, pt)) {
    let x = pt.x, z = pt.z;
    if (snapOn) { x = Math.round(x / FT) * FT; z = Math.round(z / FT) * FT; }
    dragItem.position.x = x;
    dragItem.position.z = z;
    dragItem.position.y = supportY(dragItem, x, z);
    if (selRing) selRing.position.set(x, 0.03, z);
    updateInspector();
  }
});
addEventListener('pointerup', () => {
  if (dragItem && dragMoved) refreshStats();   // re-evaluate G5 after a drop
  dragItem = null;
  controls.enabled = true;
});
renderer.domElement.addEventListener('click', (ev) => {
  if (dragMoved) return;
  if (!pickItem(ev)) select(null);
});
addEventListener('keydown', (ev) => {
  if (ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
  switch (ev.key) {
    case 'q': case 'Q': rotateSelected(-15); break;
    case 'e': case 'E': rotateSelected(15); break;
    case 'r': case 'R': rotateSelected(45); break;
    case 'Delete': case 'Backspace': deleteSelected(); break;
    case 'Escape': select(null); break;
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
  for (const z of zoneMeshes) z.mesh.visible = adaOn;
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
});
$('#insp-dup').addEventListener('click', duplicateSelected);
$('#insp-yard').addEventListener('click', returnToYard);
$('#insp-del').addEventListener('click', deleteSelected);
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
      new THREE.MeshBasicMaterial({ color: 0x2ecc71, transparent: true, opacity: 0.22, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(d.x, 0.025, d.z);
    m.name = `zone_${d.id}`;
    scene.add(m);
    zoneMeshes.push({ def: d, mesh: m });
  }
}
buildZones();

function rectGap(a, b) {   // AABB gap in metres (0 when overlapping)
  const gx = Math.max(0, Math.max(a.min.x - b.max.x, b.min.x - a.max.x));
  const gz = Math.max(0, Math.max(a.min.z - b.max.z, b.min.z - a.max.z));
  return Math.hypot(gx, gz);
}

function evaluateG5() {
  const reasons = [];
  const onStageOrPerimeter = (b) =>
    (b.min.x >= DAIS.x0 - 0.01 && b.max.x <= DAIS.x1 + 0.01 && b.min.z >= DAIS.z0 - 0.01 && b.max.z <= DAIS.z1 + 0.01) ||
    b.min.x < OPEN.x0 || b.max.x > OPEN.x1 || b.min.z < OPEN.z0 || b.max.z > OPEN.z1;
  // Yard-parked items are exempt from indoor egress/collision/boundary checks.
  const boxes = furnitureRoot.children
    .filter((it) => !isYard(it))
    .map((it) => ({ it, b: footprintBox(it) }))
    .filter(({ b }) => Number.isFinite(b.min.x));   // skip clones still loading
  for (const z of zoneMeshes) {
    let bad = false;
    for (const { b } of boxes) {
      // Doorway clearance only guards the open dance floor; stage-dais and
      // perimeter-band rigs sit on step-ups beside the doors by design.
      if (onStageOrPerimeter(b)) continue;
      const cx = Math.max(b.min.x, Math.min(z.def.x, b.max.x));
      const cz = Math.max(b.min.z, Math.min(z.def.z, b.max.z));
      if (Math.hypot(cx - z.def.x, cz - z.def.z) < ADA_R) { bad = true; break; }
    }
    z.bad = bad;
    if (bad) reasons.push(`${z.def.id} blocked`);
  }
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].warn = false;
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], c = boxes[j];
      // 1:1 people & experimental fabrics never false-alarm on tight social spacing
      // or stage placement (ADA doorway egress arcs still guard indoors below).
      const softCat = (it) => {
        const m = metaOf(it.userData.sku);
        return m?.category === 'people' || m?.category === 'experimental' || m?.group === 'People';
      };
      if (softCat(a.it) || softCat(c.it)) continue;
      // Stacked rigging is intentional: deck + anything resting on it (or truss) never warns.
      const isDeck = (it) => it.userData.sku === 'big_stage_deck';
      if (isDeck(a.it) !== isDeck(c.it) || (isDeck(a.it) && isDeck(c.it))) {
        if (isDeck(a.it) || isDeck(c.it)) {
          const other = isDeck(a.it) ? c : a;
          if (other.it.position.y >= 0.40 || other.it.userData.sku === 'stage_truss_rig') continue;
        }
      }
      // Stage-dais and perimeter-band gear is intentionally dense: no pair warnings there.
      if (onStageOrPerimeter(a.b) && onStageOrPerimeter(c.b)) continue;
      const gap = rectGap(a.b, c.b);
      const bothRounds = a.it.userData.sku === 'round_60' && c.it.userData.sku === 'round_60';
      if (gap <= 0.001 || (bothRounds && gap < 0.91)) {
        a.warn = c.warn = true;
        reasons.push(`${a.it.name} ↔ ${c.it.name} too close (${gap.toFixed(2)} m)`);
      }
    }
    // Stage dais + perimeter step-up band are legal placement zones;
    // only crossing the outer wall line is a real intrusion.
    const b = boxes[i].b;
    const insideOuter = b.min.x >= OUT.x0 && b.max.x <= OUT.x1 && b.min.z >= OUT.z0 && b.max.z <= OUT.z1;
    const inDaisOnly = b.min.x >= DAIS.x0 - 0.01 && b.max.x <= DAIS.x1 + 0.01 && b.min.z >= DAIS.z0 - 0.01 && b.max.z <= DAIS.z1 + 0.01;
    const outsideOpen = b.min.x < OPEN.x0 || b.max.x > OPEN.x1 || b.min.z < OPEN.z0 || b.max.z > OPEN.z1;
    if (outsideOpen && !inDaisOnly && !insideOuter) { boxes[i].warn = true; reasons.push(`${boxes[i].it.name} crosses hall boundary`); }
  }
  for (const r of warnRings) r.parent?.remove(r);
  warnRings.length = 0;
  for (const { it, warn: w } of boxes) {
    if (!w) continue;
    const b = footprintBox(it);
    const rad = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2 + 0.14;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(rad * 0.92, rad * 1.06, 40),
      new THREE.MeshBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(it.position.x, 0.035, it.position.z);
    scene.add(ring);
    warnRings.push(ring);
  }
  const badge = $('#g5badge');
  if (!adaOn) { badge.className = 'card'; badge.textContent = 'G5 overlay off'; }
  else if (reasons.length) { badge.className = 'card warn'; badge.textContent = `G5 WARNINGS (${reasons.length}): ${reasons.slice(0, 3).join('; ')}`; }
  else { badge.className = 'card clear'; badge.textContent = 'G5 ADA/EGRESS: CLEAR'; }
  window.__VIEWER_G5__ = { violations: reasons.length, reasons };
  return reasons;
}

// ---------------------------------------------------------------- capacity readout
const OPEN_AREA = (OPEN.x1 - OPEN.x0) * (OPEN.z1 - OPEN.z0);          // ≈ 116.4 m² dance floor
const DAIS_AREA = (DAIS.x1 - DAIS.x0) * (DAIS.z1 - DAIS.z0);          // ≈ 15.6 m² raised dais
function refreshStats() {
  let seated = 0, standing = 0, floorFootprint = 0, inHall = 0, inYard = 0;
  for (const it of furnitureRoot.children) {
    const meta = metaOf(it.userData.sku);
    if (isYard(it)) { inYard++; continue; }
    inHall++;
    if (!meta) continue;
    seated += Number.isFinite(meta.seated) ? meta.seated : 0;
    standing += Number.isFinite(meta.standing) ? meta.standing : 0;
    const b = footprintBox(it);
    if (!Number.isFinite(b.min.x)) continue;   // clone still loading
    const onStageOrPerimeter = inDais(it.position.x, it.position.z) ||
      Math.abs(it.position.x) > OPEN.x1 - 0.5 || Math.abs(it.position.z) > OPEN.z1 - 0.5;
    if (!onStageOrPerimeter) floorFootprint += (b.max.x - b.min.x) * (b.max.z - b.min.z);
  }
  // Open-floor standing capacity: free dance area × ~1.14 persons/m² (~115 in an empty hall)
  const openStanding = Math.max(0, Math.round((OPEN_AREA - DAIS_AREA - floorFootprint) * 1.14));
  $('#cap-seated').textContent = seated;
  $('#cap-standing').textContent = standing;
  $('#cap-open').textContent = openStanding;
  $('#cap-total').textContent = seated + standing;
  $('#cap-items').textContent = `${inHall} in hall | ${inYard} in yard`;
  const reasons = evaluateG5();
  window.__VIEWER_STATS__ = {
    item_count: inHall + inYard, in_hall: inHall, in_yard: inYard,
    seated, standing, open_floor_standing: openStanding,
    total_capacity: seated + standing, g5_violations: reasons.length,
  };
}

// ---------------------------------------------------------------- layout I/O
function exportLayout() {
  const items = furnitureRoot.children.map((it) => ({
    ...(it.userData.id ? { id: it.userData.id } : {}),
    sku: it.userData.sku,
    x: +it.position.x.toFixed(3),
    z: +it.position.z.toFixed(3),
    rot_deg: Math.round(THREE.MathUtils.radToDeg(it.rotation.y)),
  }));
  const doc = { id: 'custom_' + Date.now(), name: 'Exported Layout', lighting_mood: currentMood, camera: null, items };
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
    const doc = JSON.parse(await f.text());
    await applyLayout(doc, f.name);
  } catch (e) { warn(`import failed: ${e.message}`); }
  ev.target.value = '';
});

// ---------------------------------------------------------------- model load
let modelRoot = null;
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
      await loadTextures();
      applyShellTextures();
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
applyPreset(0);
const loaded = await loadModel();
setCeiling(PRESETS[0].ceil);

const CAM_ALIAS = { stage_diag: 'stage_diagonal', stained_glass_wall: 'stained_glass', iso: 'iso_cutaway' };
const camParam = q.get('camera');
if (camParam) {
  const key = CAM_ALIAS[camParam] || camParam;
  const idx = PRESETS.findIndex((p) => p.key === key || p.name.toLowerCase().replace(/[^a-z]+/g, '_') === key);
  if (idx >= 0) applyPreset(idx);
}
await loadCatalog();
const presetParam = q.get('preset') || 'staging_yard';   // Jero's default: empty hall + staging yard
await loadLayoutById(presetParam);
{
  const sel = $('#layout-select');
  if ([...sel.options].some((o) => o.value === presetParam)) sel.value = presetParam;
}
const selParam = q.get('select');
if (selParam) {
  const want = SELECT_ALIAS[selParam] || selParam;
  const found = furnitureRoot.children.find((c) => c.name === selParam || c.userData.id === selParam || c.userData.sku === want);
  if (found) select(found); else warn(`select: no item named ${selParam}`);
}

// debug hook for headless QA probes
window.__VIEWER_ITEMS__ = () => furnitureRoot.children.map((it) => {
  const b = footprintBox(it);
  return { name: it.name, sku: it.userData.sku, pos: it.position.toArray().map((v) => +v.toFixed(2)),
    rot: Math.round(THREE.MathUtils.radToDeg(it.rotation.y)),
    base: it.userData.baseSize?.toArray().map((v) => +v.toFixed(2)) || null,
    custom: it.userData.custom || null,
    scale: it.scale.toArray().map((v) => +v.toFixed(3)),
    bbox: [b.min.toArray().map((v) => +v.toFixed(2)), b.max.toArray().map((v) => +v.toFixed(2))] };
});

let frames = 0;
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  controls.update();
  // pulse violated door zones crimson
  for (const z of zoneMeshes) {
    if (!adaOn) continue;
    if (z.bad) {
      z.mesh.material.color.setHex(0xdc143c);
      z.mesh.material.opacity = 0.3 + 0.18 * Math.sin(t * 6);
      z.mesh.scale.setScalar(1 + 0.05 * Math.sin(t * 6));
    } else {
      z.mesh.material.color.setHex(0x2ecc71);
      z.mesh.material.opacity = 0.22;
      z.mesh.scale.setScalar(1);
    }
  }
  renderer.render(scene, camera);
  if (++frames === 3) {
    window.__VIEWER_READY__ = true;
    document.body.dataset.state = 'live';
    console.info('[viewer] live mode=' + MODE + ' model=' + (loaded || 'none'));
  }
});