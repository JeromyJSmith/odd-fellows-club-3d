// building_shared.js — Wave 4 Job 402: shared unified 3-story building logic used by
// BOTH scenes/viewer/map.js (MapLibre custom layer) and scenes/viewer/viewer.js
// (interactive designer). ZERO Blender, subpath-safe relative URLs, GitHub Pages safe.
//
// Real-world floor stack (Building Frame = odd_fellows_exterior.glb at origin, glTF Y-up m):
//   F1 Y 0..4.20   group "floor1_exterior"  (storefront + lodge entry + slate ground slab)
//   F2 Y 4.20..8.05 group "floor2_exterior" + nested billiards_room.glb @ [0,4.25,11.355] s[1,1,1] (TRUE 1:1)
//   F3 Y 8.05..13.95 group "floor3_exterior" + nested main_lodge_hall/shell.glb @ [2.42,8.05,-7.00] rotY -π/2
// Single source of truth: research/calibration/unified_building_1to1.json (Wave 4 Recovery Step 4).
//   Roof Y>=13.70  group "roof"             (hipped north + flat skylight south)

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const EXTERIOR_REL = 'models/exterior/odd_fellows_exterior.glb';
export const SHELL_REL = 'models/main_lodge_hall/shell.glb';
export const BILLIARDS_REL = 'models/billiards/billiards_room.glb';
export const BILLIARDS_NEST = { pos: [0.0, 4.30, 11.355], scale: [1.0, 1.0, 1.0], rotY: 0 };
// Floor 3 South Upper Pool/Dining Room slot (GLB pending t2g per unified_building_1to1.json
// "dining_south": null — recorded here + in calibration for future alignment runs).
export const BILLIARDS_UPPER_NEST = { pos: [0.0, 8.15, 11.355], scale: [1.0, 1.0, 1.0], rotY: 0 };
// Designer-frame inverse transform: maps Building-frame SHELL_POS (0.888, 4.30, -7.00) → Shell (0,0,0)
// with 0.000 m error (exact inverse of SHELL_POS=[0.888,4.30,-7.00], SHELL_ROT_Y=-π/2).
// Job 806 Wave 8B: W=13.18 m widened Grand Hall + West locker corridor re-seated the shell;
// SHELL_POS.x 2.435 -> 0.888 keeps the East stained-glass wall flush-mating the brick inner face.
export const UNIFIED_INVERSE = { pos: [7.0, -4.3, 0.888], rotY: Math.PI / 2 };

// ---------------------------------------------------------------- Wave 5 interiors (Job 503)
// Nested inside exteriorRoot at [0,0,0] rotY=0 scale=[1,1,1]; skipped gracefully while t2g builds.
export const WRAP_STAIRCASE_REL = 'models/interiors/wrap_staircase.glb';
export const FLOOR2_BATHS_REL = 'models/interiors/floor2_west_bathrooms.glb';
export const FLOOR3_KITCHEN_REL = 'models/interiors/floor3_west_kitchen_rooms.glb';
// Job 806 Wave 8B: floor-to-ceiling antique wooden lockers + ~1.07 m West corridor
// (X = -7.02 → -5.95) running South→North to the NW Elevator Tower door.
export const WEST_LOCKER_CORRIDOR_REL = 'models/interiors/west_locker_corridor.glb';
export const FLOOR1_LOBBY_REL = 'models/interiors/floor1_entry_lobby.glb';

export const MODES = ['full', 'floor3', 'floor2', 'xray'];

// Exterior floor-group visibility per cutaway mode.
export function exteriorVis(mode) {
  switch (mode) {
    case 'floor3': return { f1: true, f2: true, f3: true, roof: false };
    case 'floor2': return { f1: true, f2: true, f3: false, roof: false };
    case 'xray':   return { f1: true, f2: true, f3: true, roof: true };
    default:       return { f1: true, f2: true, f3: true, roof: true };   // full
  }
}
// Nested-room visibility + ceiling policy + x-ray per mode.
// Job 503: Floor 3 cutaway shows Grand Hall + Sky Lounge + F3 West Kitchen/Rooms + Wrap Staircase
// (hides F2 Billiards & F2 Bathrooms); Floor 2 shows Billiards + F2 Baths + Wrap Staircase;
// X-Ray keeps ALL rooms + staircase SOLID inside translucent brick.
export function roomsVis(mode) {
  return {
    shell: true,                      // Wave 9 P0-5: Grand Hall sits on Floor 2 — ALWAYS visible in floor2 too!
    billiards: mode !== 'floor3',
    skyLounge: mode !== 'floor2',
    f3Kitchen: mode !== 'floor2',
    f2Baths: mode === 'floor2' || mode === 'xray' || mode === 'full',
    // Job 806: West locker corridor reads in EVERY cutaway (full/floor2/floor3/xray).
    westCorridor: ['full', 'floor2', 'floor3', 'xray'].includes(mode),
    f1Lobby: ['full', 'floor2', 'floor3', 'xray'].includes(mode),
    staircase: true,
    hideCeilings: mode !== 'full',
    xray: mode === 'xray',
  };
}

// Duplicate inner glazing kill-list (Job 503 P0): when nested inside exteriorRoot the SINGLE
// exterior sg_glass_1..4 / na_arch_glass_1..2 / sky-blue facade glass serves BOTH sides —
// hide these duplicate inner panes so ZERO doubled windows exist in the 0.45 m masonry wall.
export const DUP_GLAZING_SHELL_RE = /^(window_pane_glass_[1-4]|window_pane_stage_[1-2])$/;
export const DUP_GLAZING_ROOM_RE = /^(arch_pane_(pearl|east)_\d+|window_pane_(pearl|east)_\d+)$/;
export function hideDuplicateGlazing(root, re = DUP_GLAZING_ROOM_RE) {
  if (!root) return 0;
  let n = 0;
  root.traverse((o) => { if (re.test(o.name || '')) { o.visible = false; n++; } });
  return n;
}

// ---------------------------------------------------------------- Sky Lounge (F3 South)
export const SKY_LOUNGE_REL = 'models/sky_lounge/sky_lounge.glb';
export const SKY_LOUNGE_NEST = { pos: [0.0, 8.15, 8.185], scale: [1.0, 1.0, 1.0], rotY: 0 };

// Warm sunlit finishes for the real Floor-3 South Sky Lounge (honey-oak floor, clear arch
// glass, flush wall art, warm interior glow, ceiling-cutaway helper).
export async function applySkyLoungeFinishes(roomRoot, manifest) {
  const api = { setCeilingHidden() {} };
  if (!roomRoot) return api;
  const floor = roomRoot.getObjectByName('floor_oak');
  if (floor && hasTex(manifest, 'hardwood_floor.png')) {
    const tex = await loadTex(texURL('hardwood_floor.png'));
    if (tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      floor.material = new THREE.MeshStandardMaterial({ map: tex, color: 0xf5d4a6, roughness: 0.32, metalness: 0.04 });
      worldXZUV(floor, 2.2);
    }
  }
  roomRoot.traverse((o) => {
    if (!o.isMesh || !/^arch_pane_(pearl_[1-4]|east_[1-4])$/.test(o.name || '')) return;
    o.material = new THREE.MeshStandardMaterial({
      color: 0xe6f4ff, transparent: true, opacity: 0.14, roughness: 0.08, metalness: 0.05, depthWrite: false,
    });
  });
  // Flush real cropped artwork on the +X room-facing face of each piece.
  const flushArt = async (objName, texName) => {
    const obj = roomRoot.getObjectByName(objName);
    if (!obj) return;
    const tex = await loadTex(texURL(texName));
    if (!tex) return;
    tex.colorSpace = THREE.SRGBColorSpace;
    const bb = localBoxOf(obj);
    const c = bb.getCenter(new THREE.Vector3());
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(bb.max.z - bb.min.z, bb.max.y - bb.min.y),
      new THREE.MeshBasicMaterial({ map: tex }));
    mesh.name = `${objName}_art_face`;
    mesh.position.set(bb.max.x + 0.008, c.y, c.z);
    mesh.rotation.y = Math.PI / 2;                    // faces +X into the room
    roomRoot.add(mesh);
  };
  await flushArt('painting_mountain', 'sky_lounge_mountain_art.png');
  await flushArt('odd_fellows_poster', 'sky_lounge_poster.png');
  // warm sunlit interior glow so the lounge shines through the 4 Pearl + 4 East arches
  for (const [x, y, z] of [[-3.5, 3.2, 2.5], [3.5, 3.2, 2.5], [0, 3.2, -2.5]]) {
    const pl = new THREE.PointLight(0xfff0d4, 12, 16, 1.4);   // Wave 10 Lane B: calmed — zero glare hotspots
    pl.position.set(x, y, z);
    roomRoot.add(pl);
  }
  api.setCeilingHidden = (hide) => {
    roomRoot.traverse((o) => {
      if (/^(ceiling|ceiling_slab|ceiling_beam_|ceiling_pendant_)/i.test(o.name || '')) o.visible = !hide;
    });
  };
  return api;
}

// ---------------------------------------------------------------- ghost-fly navigation
// Job 503B P0: CALM human-proof navigation. Hard polar clamp (never dives below the floor or
// flips upside down), damped orbit, and the aggressive uncapped scroll-through-walls wheel
// teleport listener is GONE — wheel belongs to OrbitControls zoom / the rail walkthrough only.
// WASD/Arrow + Space/C walk-through-walls stays active ONLY while enabled (navMode === 'free').
export const CALM_CONTROLS = {
  minPolarAngle: 0.15,
  maxPolarAngle: Math.PI * 0.485,          // <= 1.55 rad — NEVER below floor / never flips
  enableDamping: true,
  dampingFactor: 0.08,
  rotateSpeed: 0.55,
  panSpeed: 0.7,
  zoomSpeed: 0.7,
  minDistance: 0.35,
  maxDistance: 120,
};
export function applyCalmControls(controls, camera) {
  if (!controls) return;
  Object.assign(controls, CALM_CONTROLS);
  controls.screenSpacePanning = true;
  if (camera) camera.up.set(0, 1, 0);       // upright world — zero roll, zero flip
}
export function attachGhostFly(camera, controls, domElement, opts = {}) {
  const state = { on: !!opts.defaultOn, speed: 7, alwaysOn: false };
  camera.near = 0.03;
  camera.updateProjectionMatrix();
  applyCalmControls(controls, camera);
  const keys = new Set();
  const fwd = new THREE.Vector3(), right = new THREE.Vector3(), delta = new THREE.Vector3();
  const isTyping = () => {
    const a = document.activeElement;
    return !!a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName);
  };
  const trackable = (e) => ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyC', 'KeyQ', 'KeyE', 'Space',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(e.code);
  addEventListener('keydown', (e) => {
    if (isTyping() || !trackable(e)) return;
    if ((e.code === 'KeyQ' || e.code === 'KeyE') && opts.isItemSelected?.()) return;  // keep Q/E/R rotating furniture
    keys.add(e.code);
    if (e.code.startsWith('Arrow') || e.code === 'Space' || e.code.startsWith('Page')) e.preventDefault();
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  // Job 503B P0: the uncapped scroll-through-walls wheel teleport listener was REMOVED.
  // Wheel input now belongs exclusively to OrbitControls zoom (Free Explore) or the
  // curated scroll-along-path rail (Scroll Walk) in viewer.js.
  return {
    get enabled() { return state.on; },
    get speed() { return state.speed; },
    setEnabled(v) { state.on = v; if (!v) keys.clear(); },
    setSpeed(s) { state.speed = s; },
    setAlwaysOn(v) { state.alwaysOn = v; },
    update(dt) {
      if (!state.on || keys.size === 0) return;
      camera.getWorldDirection(fwd);
      right.crossVectors(fwd, camera.up).normalize();
      delta.set(0, 0, 0);
      if (keys.has('KeyW') || keys.has('ArrowUp')) delta.add(fwd);
      if (keys.has('KeyS') || keys.has('ArrowDown')) delta.sub(fwd);
      if (keys.has('KeyA') || keys.has('ArrowLeft')) delta.sub(right);
      if (keys.has('KeyD') || keys.has('ArrowRight')) delta.add(right);
      if (keys.has('Space') || keys.has('PageUp')) delta.y += 1;
      if (keys.has('KeyC') || keys.has('PageDown')) delta.y -= 1;
      if (keys.has('KeyQ') && !opts.isItemSelected?.()) delta.y -= 1;
      if (keys.has('KeyE') && !opts.isItemSelected?.()) delta.y += 1;
      if (delta.lengthSq() === 0) return;
      const boost = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 2.5 : 1;
      delta.normalize().multiplyScalar(state.speed * boost * dt);
      camera.position.add(delta);          // move BOTH so you never snap back or get trapped
      controls.target.add(delta);
    },
  };
}

// ---------------------------------------------------------------- subpath-safe resolver
export function rootBaseFromLocation(loc = location) {
  const marker = '/scenes/' + 'viewer/';
  const i = loc.pathname.indexOf(marker);
  if (i >= 0) return loc.origin + loc.pathname.slice(0, i) + '/';
  const dir = loc.pathname.endsWith('/') ? loc.pathname : loc.pathname.slice(0, loc.pathname.lastIndexOf('/') + 1);
  return loc.origin + dir;
}
export async function loadManifest() {
  try {
    const r = await fetch(new URL('./model_manifest.json', import.meta.url), { cache: 'no-cache' });
    if (r.ok) return await r.json();
  } catch { /* graceful */ }
  return null;
}
export async function resolveAsset(rootRelPath, manifest) {
  const rel = String(rootRelPath || '').replace(/^\/+/, '');
  const cands = [];
  const push = (u) => { if (u && !cands.includes(u)) cands.push(u); };
  // 1) Manifest-first: guarantees ZERO 404s on BOTH GitHub Pages subpaths (./models/...) AND local dev (/models/...)
  if (manifest?.models) {
    const hit = manifest.models.find((m) => m.endsWith('/' + rel) || m === './' + rel || m === rel);
    if (hit) {
      push(hit.startsWith('./') || hit.startsWith('../')
        ? new URL(hit, import.meta.url).href
        : new URL(hit, location.origin).href);
    }
  }
  // 2) Subpath-safe sibling fallback (works under /odd-fellows-club-3d/ or any hosted subpath)
  push(new URL('./' + rel, import.meta.url).href);
  // 3) Local dev repo-root fallback (/scenes/viewer/ -> ../../models/...)
  if (location.pathname.includes('/scenes/' + 'viewer/')) {
    push(new URL('../../' + rel, import.meta.url).href);
  }
  for (const u of cands) {
    try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) return { url: u, buf: await r.arrayBuffer() }; } catch {}
  }
  return null;
}
export async function loadGLB(rel, manifest) {
  const hit = await resolveAsset(rel, manifest);
  if (!hit) return null;
  try { return await new GLTFLoader().parseAsync(hit.buf, ''); } catch { return null; }
}

// ---------------------------------------------------------------- textures + UV helpers
export function hasTex(manifest, name) {
  if (!manifest?.textures) return true;
  return manifest.textures.some((t) => t.endsWith('./textures/' + name));
}
export function loadTex(url) {
  return new Promise((res) => {
    new THREE.TextureLoader().load(url, (t) => res(t), undefined, () => res(null));
  });
}
export function texURL(name) { return new URL('./textures/' + name, import.meta.url).href; }
// World-space XZ planar UVs with metric repeat (Sculta GLBs ship no usable UVs).
export function worldXZUV(object, tileM) {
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
// Planar UVs straight off a geometry bounding box (bb.min/max.getComponent per axis).
const AX_GET = [(i, p) => p.getX(i), (i, p) => p.getY(i), (i, p) => p.getZ(i)];
export function planarUVBox(geometry, axisU, axisV) {
  geometry.computeBoundingBox();
  const bb = geometry.boundingBox;
  const pos = geometry.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const gu = AX_GET[axisU], gv = AX_GET[axisV];
  const bMinU = bb.min.getComponent(axisU), bMaxU = bb.max.getComponent(axisU);
  const bMinV = bb.min.getComponent(axisV), bMaxV = bb.max.getComponent(axisV);
  const su = bMaxU - bMinU || 1, sv = bMaxV - bMinV || 1;
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (gu(i, pos) - bMinU) / su;
    uv[i * 2 + 1] = (gv(i, pos) - bMinV) / sv;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// Local-space bbox of a mesh (geometry bbox transformed by its own matrix) — nested-room
// placement helper so parent transforms never double-apply.
export function localBoxOf(obj) {
  obj.updateMatrix();
  if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
  const bb = obj.geometry.boundingBox.clone();
  return bb.applyMatrix4(obj.matrix);
}

// ---------------------------------------------------------------- billiards finishes
// Sun-drenched lounge finishes + warm interior glow + ceiling-cutaway helper.
export async function applyBilliardsFinishes(roomRoot, manifest, opts = {}) {
  const withSeal = opts.withSeal !== false;
  const api = { setCeilingHidden() {}, glow() {} };
  if (!roomRoot) return api;
  const floor = roomRoot.getObjectByName('floor_oak');
  if (floor && hasTex(manifest, 'hardwood_floor.png')) {
    const tex = await loadTex(texURL('hardwood_floor.png'));
    if (tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      // Job 503B wave-5 polish: warm honey-oak floor (0xe6c8a0) per photo audit row 2.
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
      for (const m of mats) if (m && m.color) { m.color.set(0x521d1d); m.roughness = 0.72; }   // deep oxblood burgundy
    } else if (/^sage_band_(east|west|north|south)_[12]$/i.test(n)) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m && m.color) { m.color.set(0x56634b); m.roughness = 0.78; }   // muted olive-sage
    }
  });
  roomRoot.traverse((o) => {
    if (!o.isMesh || !/^window_pane_(pearl_[1-4]|east_[1-2])$/.test(o.name || '')) return;
    o.material = new THREE.MeshStandardMaterial({
      color: 0xe6f4ff, transparent: true, opacity: 0.14, roughness: 0.08, metalness: 0.05, depthWrite: false,
    });
  });
  // Local-space placement (roomRoot frame) so nested transforms never double-apply.
  const localBox = localBoxOf;
  const pane2 = roomRoot.getObjectByName('window_pane_pearl_2');
  if (withSeal && pane2 && hasTex(manifest, 'billiards_ioof_seal.png')) {
    const seal = await loadTex(texURL('billiards_ioof_seal.png'));
    if (seal) {
      seal.colorSpace = THREE.SRGBColorSpace;
      const c = localBox(pane2).getCenter(new THREE.Vector3());
      const badge = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.64),
        new THREE.MeshBasicMaterial({ map: seal, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      badge.name = 'ioof_seal_badge';
      badge.position.set(c.x - 0.65, c.y - 0.55, c.z - 0.07);   // lower-right pane
      roomRoot.add(badge);
    }
  }
  const plaque = roomRoot.getObjectByName('champs_plaque');
  if (plaque && hasTex(manifest, 'billiards_champs_sign.png')) {
    const ctex = await loadTex(texURL('billiards_champs_sign.png'));
    if (ctex) {
      ctex.colorSpace = THREE.SRGBColorSpace;
      const pb = localBox(plaque);
      const pc = pb.getCenter(new THREE.Vector3());
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.23), new THREE.MeshBasicMaterial({ map: ctex }));
      sign.name = 'champs_sign_face';
      sign.position.set(pc.x, pc.y, pb.max.z + 0.008);          // flush on the +Z face
      roomRoot.add(sign);
    }
  }
  const glow = (k) => {
    roomRoot.traverse((o) => {
      if (!/^lamp_glow_/i.test(o.name || '') || !o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m) { m.emissive = new THREE.Color(0xfff6e5); m.emissiveIntensity = k; }
    });
  };
  glow(0.7);
  // warm interior sun-glow so the exposed 2nd floor reads warm in cutaways/x-ray
  const pl = new THREE.PointLight(0xfff1d2, 12, 16, 1.5);   // Wave 10 Lane B: calmed — zero glare hotspots
  pl.position.set(0, 2.4, 0);
  roomRoot.add(pl);
  api.glow = glow;
  api.setCeilingHidden = (hide) => {
    roomRoot.traverse((o) => {
      if (/^(ceiling|fixtures|light_track_|pendant_|beam_soffit|ceiling_slab|lamp_glow_)/i.test(o.name || '')) o.visible = !hide;
    });
  };
  return api;
}

// Same ceiling-cutaway helper for the Wave-1 Main Lodge Hall shell.
export function makeShellCeilingToggle(shellRoot) {
  return (hide) => {
    shellRoot?.traverse((o) => {
      if (/^(ceiling|fixture)/i.test(o.name || '')) o.visible = !hide;
    });
  };
}

// ---------------------------------------------------------------- exterior group control
export function setExteriorGroups(exteriorScene, vis, westCut = true) {
  if (!exteriorScene) return;
  const set = (name, v) => { const n = exteriorScene.getObjectByName(name); if (n) n.visible = v; };
  set('floor1_exterior', vis.f1);
  set('floor2_exterior', vis.f2);
  set('floor3_exterior', vis.f3);
  set('roof', vis.roof);
  // West cutaway removes BOTH west brick walls + pediment so ZERO brick crosses Row 1
  // of the 4-Row Exterior Staging Yard at Y_shell=0.
  set('wall_brick_f3_west', westCut);
  set('wall_brick_f2_west', westCut);
  set('brick_parapet_pediment', westCut);
  // Hide double-height F2+F3 spanning elements cleanly when Floor 3 is sliced off (Floor 2 Cutaway)
  exteriorScene.traverse((o) => {
    if (/^(sg_|na_arch_|brick_divider_pier$|ne_corner_trim$|tower_bridge_f2$)/.test(o.name || '')) {
      o.visible = vis.f3;
    }
  });
}

// ---------------------------------------------------------------- X-ray ghost controller
// Translucent ghost-brick over ALL exterior meshes (cached clones keeping original
// colors so the 1899 silhouette + IO 1899 OF pediment still read). Nested rooms are
// skipped via userData.nestedRoom markers; originals restored cleanly on set(false).
export function makeXRayController(exteriorScene) {
  const orig = new Map();
  const ghosts = new Map();
  let on = false;
  const isNested = (o) => {
    // Continuous walkable floor plates stay SOLID in X-Ray (all 3 rooms rest on real decks).
    if (/^floor(1_ground|2_base|3_south|3_deck)_(slab|deck)$/.test(o.name || '')) return true;
    let p = o; while (p) { if (p.userData?.nestedRoom) return true; p = p.parent; } return false;
  };
  return {
    get active() { return on; },
    set(v) {
      if (!exteriorScene || v === on) return;
      on = v;
      exteriorScene.traverse((o) => {
        if (!o.isMesh || isNested(o)) return;
        if (v) {
          if (!orig.has(o)) orig.set(o, o.material);
          const src = Array.isArray(o.material) ? o.material[0] : o.material;
          if (src && !ghosts.has(src)) {
            const gm = src.clone();
            gm.transparent = true;
            gm.opacity = 0.22;
            gm.depthWrite = false;
            ghosts.set(src, gm);
          }
          o.material = ghosts.get(src) || o.material;
        } else if (orig.has(o)) {
          o.material = orig.get(o);
        }
      });
    },
  };
}

// ---------------------------------------------------------------- Guided Camera Tour
// Choreographed multi-stop camera tour with cubic ease-in-out interpolation across
// camera.position + controls.target, automatic building-mode transitions, and instant
// zero-friction user takeover on any canvas pointer/wheel/WASD interaction.
export function createGuidedTour(camera, controls, domElement, stops, opts = {}) {
  const onEnterStop = opts.onEnterStop || (() => {});
  const onStateChange = opts.onStateChange || (() => {});
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let state = 'idle'; // 'idle' | 'playing' | 'paused' | 'done'
  let stopIdx = 0;
  let elapsed = 0;
  let enteredIdx = -1;
  const totalDur = stops.reduce((acc, s) => acc + (s.duration || 7), 0) || 1;
  const vFromPos = new THREE.Vector3(), vToPos = new THREE.Vector3();
  const vFromTgt = new THREE.Vector3(), vToTgt = new THREE.Vector3();

  const emit = () => {
    const s = stops[stopIdx] || stops[0];
    const dur = s?.duration || 7;
    const prevDur = stops.slice(0, stopIdx).reduce((a, x) => a + (x.duration || 7), 0);
    onStateChange({
      state,
      running: state === 'playing',
      stopIndex: stopIdx,
      total: stops.length,
      stop: s,
      progress: Math.min(1, Math.max(0, elapsed / dur)),
      overallProgress: Math.min(1, Math.max(0, (prevDur + elapsed) / totalDur)),
    });
  };

  const applyStopPose = (idx, rawFrac) => {
    const s = stops[idx];
    if (!s) return;
    if (enteredIdx !== idx) {
      enteredIdx = idx;
      onEnterStop(s, idx);
    }
    const clamped = Math.min(1, Math.max(0, rawFrac));
    const keys = Array.isArray(s.keys) && s.keys.length >= 2
      ? s.keys
      : [{ pos: s.fromPos, tgt: s.fromTgt, fov: s.fov ?? 50 }, { pos: s.toPos, tgt: s.toTgt, fov: s.toFov ?? s.fov ?? 50 }];
    const segs = keys.length - 1;
    const scaled = clamped * segs;
    const segIdx = Math.min(segs - 1, Math.floor(scaled));
    const localF = easeInOutCubic(Math.min(1, Math.max(0, scaled - segIdx)));
    const a = keys[segIdx], b = keys[segIdx + 1];
    vFromPos.set(...a.pos); vToPos.set(...b.pos);
    vFromTgt.set(...a.tgt); vToTgt.set(...b.tgt);
    camera.position.lerpVectors(vFromPos, vToPos, localF);
    controls.target.lerpVectors(vFromTgt, vToTgt, localF);
    const fovA = a.fov ?? s.fov ?? 50;
    const fovB = b.fov ?? s.fov ?? 50;
    const nextFov = fovA + (fovB - fovA) * localF;
    if (Math.abs(camera.fov - nextFov) > 0.02) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    controls.update();
  };

  const stop = (reason = 'user') => {
    if (state === 'idle' || state === 'done') return;
    state = reason === 'done' ? 'done' : 'paused';
    emit();
  };

  const start = () => {
    if (state === 'done' || state === 'idle') {
      stopIdx = 0; elapsed = 0; enteredIdx = -1;
    }
    state = 'playing';
    applyStopPose(stopIdx, elapsed / (stops[stopIdx]?.duration || 7));
    emit();
  };

  const pause = () => {
    if (state !== 'playing') return;
    state = 'paused';
    emit();
  };

  const restart = () => {
    stopIdx = 0; elapsed = 0; enteredIdx = -1;
    state = 'playing';
    applyStopPose(0, 0);
    emit();
  };

  const next = () => {
    if (stopIdx + 1 < stops.length) {
      stopIdx++; elapsed = 0; enteredIdx = -1;
      state = 'playing';
      applyStopPose(stopIdx, 0);
      emit();
    } else {
      applyStopPose(stops.length - 1, 1);
      state = 'done';
      emit();
    }
  };

  const jumpToStop = (idx, frac = 0.65, keepPlaying = false) => {
    const clamped = Math.max(0, Math.min(stops.length - 1, idx | 0));
    stopIdx = clamped;
    const dur = stops[clamped]?.duration || 7;
    elapsed = Math.min(1, Math.max(0, frac)) * dur;
    enteredIdx = -1;
    state = keepPlaying ? 'playing' : 'paused';
    applyStopPose(clamped, frac);
    emit();
  };

  // Instant takeover on any user canvas or keyboard movement interaction
  const cancelIfPlaying = () => { if (state === 'playing') stop('user'); };
  domElement.addEventListener('pointerdown', cancelIfPlaying, { passive: true });
  domElement.addEventListener('wheel', cancelIfPlaying, { passive: true });
  window.addEventListener('keydown', (ev) => {
    if (state !== 'playing') return;
    const tag = (ev.target?.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (/^(KeyW|KeyA|KeyS|KeyD|KeyQ|KeyE|KeyC|Space|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|PageUp|PageDown|Escape)$/.test(ev.code)) {
      stop('user');
    }
  });

  const update = (dt) => {
    if (state !== 'playing') return;
    const s = stops[stopIdx];
    if (!s) { state = 'done'; emit(); return; }
    const dur = s.duration || 7;
    elapsed += Math.max(0, dt);
    if (elapsed >= dur) {
      if (stopIdx + 1 < stops.length) {
        stopIdx++;
        elapsed = 0;
        enteredIdx = -1;
        applyStopPose(stopIdx, 0);
        emit();
        return;
      }
      applyStopPose(stopIdx, 1);
      elapsed = dur;
      state = 'done';
      emit();
      return;
    }
    applyStopPose(stopIdx, elapsed / dur);
    emit();
  };

  return {
    start, pause, restart, next, stop, jumpToStop, update,
    getState: () => ({
      state,
      running: state === 'playing',
      stopIndex: stopIdx,
      total: stops.length,
      title: stops[stopIdx]?.title || '',
      mode: stops[stopIdx]?.mode || '',
    }),
  };
}