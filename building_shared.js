// building_shared.js — Wave 4 Job 402: shared unified 3-story building logic used by
// BOTH scenes/viewer/map.js (MapLibre custom layer) and scenes/viewer/viewer.js
// (interactive designer). ZERO Blender, subpath-safe relative URLs, GitHub Pages safe.
//
// Finished levels are provisional. F2 contains the double-height hall.
import { registration, identify } from './registration.js';
export { UNIFIED_INVERSE } from './registration.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const EXTERIOR_REL = 'models/exterior/odd_fellows_exterior.glb';
export const SHELL_REL = 'models/main_lodge_hall/shell.glb';
export const BILLIARDS_REL = 'models/billiards/billiards_room.glb';
export const BILLIARDS_NEST = registration.models.billiards;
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
// Wave 12 Addendum 5: 'floor3' is now the ALL-FLOOR CUTAWAY — ALL 3 FLOORS stay visible
// simultaneously (NEVER hide Floor 2 Billiards or f2Baths during Cutaway!). Floor 2 keeps
// its classic single-floor slice; X-Ray keeps ALL rooms + staircase SOLID in translucent brick.
export function roomsVis(mode) {
  return {
    shell: true,                      // Wave 9 P0-5: Grand Hall sits on Floor 2 — ALWAYS visible in floor2 too!
    billiards: true,                  // Wave 12 A5: All-Floor Cutaway keeps F2 Billiards SOLID
    skyLounge: mode !== 'floor2',
    f3Kitchen: mode !== 'floor2',
    f2Baths: true,                    // Wave 12 A5: All-Floor Cutaway keeps f2Baths SOLID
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
export const SKY_LOUNGE_NEST = registration.models.sky_lounge;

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
// Wave 12 Addendum 2/3: FULL up/down pitch orbit — users can look UP at ceilings/balconies
// and DOWN at floors/stairs. camera.up stays locked (0,1,0) so the view NEVER rolls/flips.
export const CALM_CONTROLS = {
  minPolarAngle: 0.08,
  maxPolarAngle: Math.PI - 0.08,           // ~3.06 rad — full ±~85° vertical freedom, zero roll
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
    // Item 22 (PlayCanvas parity): Q/E are ALWAYS vertical fly keys — selection never steals them.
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
      // Wave 12 Addendum 3: Arrow keys are PURE LOOK (no translation!) — they drive the
      // shared look rig in viewer.js/billiards.js. WASD + Space/C/PageUp/PageDown translate.
      if (keys.has('KeyW')) delta.add(fwd);
      if (keys.has('KeyS')) delta.sub(fwd);
      if (keys.has('KeyA')) delta.sub(right);
      if (keys.has('KeyD')) delta.add(right);
      if (keys.has('Space') || keys.has('PageUp')) delta.y += 1;
      if (keys.has('KeyC') || keys.has('PageDown')) delta.y -= 1;
      if (keys.has('KeyQ')) delta.y -= 1;   // Item 22: descend (works bare AND with a selection)
      if (keys.has('KeyE')) delta.y += 1;   // Item 22: ascend
      if (delta.lengthSq() === 0) return;
      // Item 22: Shift = 2.5x boost, Alt/Option = 0.35x precision crawl (both tracked live).
      const boost = (keys.has('ShiftLeft') || keys.has('ShiftRight')) ? 2.5
        : (keys.has('AltLeft') || keys.has('AltRight')) ? 0.35 : 1;
      delta.normalize().multiplyScalar(state.speed * boost * dt);
      // Wave 12 Lane B P3: real 3D architectural wall/slab/railing collision (0.28 m human
      // capsule, smooth wall-sliding, 2.0 s push-through tolerance) when a resolver is wired.
      const moved = opts.resolveMove ? opts.resolveMove(delta, dt) : delta;
      camera.position.add(moved);           // move BOTH so you never snap back or get trapped
      controls.target.add(moved);
    },
  };
}

// ---------------------------------------------------------------- Wave 12 Lane B · Look rig
// Latch the button, axes and depth once. Crossing the building silhouette mid-drag
// must never change the scale, switch tools or spin the camera.
export function attachCameraMouse(canvas, camera, controls, {targets, acceptHit, canStart, onStart, resolveMove, maxRangeAt}) {
  let gesture = null;
  canvas.addEventListener('auxclick', ev => { if (ev.button === 1) ev.preventDefault(); });
  canvas.addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'mouse' || ev.button > 2 || gesture || (canStart && !canStart())) return;
    ev.stopImmediatePropagation(); // OrbitControls still handles touch and pen.
    if (ev.button !== 0) ev.preventDefault();
    const mode = ev.button === 2 ? 'look' : ev.button === 1 || ev.shiftKey ? 'screen'
      : ev.altKey ? 'orbit' : 'ground';
    gesture = {id:ev.pointerId, mode, x:ev.clientX, y:ev.clientY, started:false};
    canvas.setPointerCapture(ev.pointerId);
  }, true);

  function beginGesture(g) {
    onStart();
    g.started = true;
    g.cursor = canvas.style.cursor;
    canvas.style.cursor = g.mode === 'look' ? 'crosshair' : 'grabbing';
    if (g.mode === 'look') return;
    const rect = canvas.getBoundingClientRect();
    const pick = new THREE.Raycaster();
    pick.setFromCamera(new THREE.Vector2(2*(g.x-rect.left)/rect.width-1, 1-2*(g.y-rect.top)/rect.height), camera);
    const hit = pick.intersectObjects(targets(), true)
      .find(h => h.object.visible && (!acceptHit || acceptHit(h.object)));
    const gaze = camera.getWorldDirection(new THREE.Vector3());
    const depth = hit ? hit.point.clone().sub(camera.position).dot(gaze) : camera.position.distanceTo(controls.target);
    const maxR = maxRangeAt ? maxRangeAt(camera.position) : 80;
    const range = THREE.MathUtils.clamp(depth, .35, maxR);
    if (g.mode === 'orbit') {
      controls.target.copy(camera.position).addScaledVector(gaze, range);
      return;
    }
    g.scale = 2 * range * Math.tan(THREE.MathUtils.degToRad(camera.fov/2)) / rect.height;
    g.right = new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
    g.up = g.mode === 'screen' ? new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion)
      : gaze.setY(0).normalize();
  }

  canvas.addEventListener('pointermove', ev => {
    const g = gesture;
    if (g?.id !== ev.pointerId) return;
    const dx = ev.clientX-g.x, dy = ev.clientY-g.y;
    if (!g.started) {
      if (Math.hypot(dx,dy) <= 3) return;
      beginGesture(g);
    }
    g.x = ev.clientX;
    g.y = ev.clientY;
    if (g.mode === 'look') {
      rotateFreeGaze(camera, controls, -dx*.0032, -dy*.0026);
    } else if (g.mode === 'orbit') {
      const offset = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      offset.theta -= dx*.006;
      offset.phi = THREE.MathUtils.clamp(offset.phi-dy*.006, controls.minPolarAngle, controls.maxPolarAngle);
      const desired = new THREE.Vector3().setFromSpherical(offset).add(controls.target);
      const rawStep = desired.sub(camera.position);
      const moved = resolveMove ? resolveMove(rawStep, 0.016) : rawStep;
      camera.position.add(moved);
      controls.update();
    } else {
      const rawDelta = g.right.clone().multiplyScalar(-dx*g.scale).addScaledVector(g.up, dy*g.scale);
      const moved = resolveMove ? resolveMove(rawDelta, 0.016) : rawDelta;
      camera.position.add(moved);
      controls.target.add(moved);
      controls.update();
    }
  });
  function endGesture(ev) {
    if (!gesture || (ev.pointerId != null && gesture.id !== ev.pointerId)) return;
    const {id, cursor} = gesture;
    gesture = null;
    if (cursor != null) canvas.style.cursor = cursor;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }
  for (const event of ['pointercancel','pointerup','lostpointercapture']) canvas.addEventListener(event,endGesture);
  addEventListener('blur',endGesture);
}

export const LOOK_PITCH_LIM = THREE.MathUtils.degToRad(82);   // safely below gimbal flip
const _lrDir = new THREE.Vector3(), _lrAxis = new THREE.Vector3();
export function attachLookInput() {
  const st = { keys: new Set() };
  const isTyping = () => {
    const a = document.activeElement;
    return !!a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName);
  };
  const ARROWS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  // Item 22: Numpad 8/2/4/6 mirror the arrow look keys — PURE LOOK, ZERO displacement.
  const NUMPAD_LOOK = { Numpad8: 'ArrowUp', Numpad2: 'ArrowDown', Numpad4: 'ArrowLeft', Numpad6: 'ArrowRight' };
  const lookCode = (code) => (ARROWS.includes(code) ? code : NUMPAD_LOOK[code] || null);
  addEventListener('keydown', (e) => {
    if (isTyping()) return;
    const mapped = lookCode(e.code);
    if (!mapped) return;
    e.preventDefault();
    st.keys.add(mapped);
  });
  addEventListener('keyup', (e) => { const m = lookCode(e.code); if (m) st.keys.delete(m); });
  addEventListener('blur', () => st.keys.clear());
  return {
    // Held-arrow continuous look: ~2.0 rad/s yaw, ~1.4 rad/s pitch.
    arrowDelta(dt) {
      let yaw = 0, pitch = 0;
      if (st.keys.has('ArrowLeft')) yaw += 2.0 * dt;
      if (st.keys.has('ArrowRight')) yaw -= 2.0 * dt;
      if (st.keys.has('ArrowUp')) pitch += 1.4 * dt;
      if (st.keys.has('ArrowDown')) pitch -= 1.4 * dt;
      return { yaw, pitch };
    },
    clear() { st.keys.clear(); },
  };
}
// Rotate the Free-Explore gaze (controls.target orbits camera.position) by dYaw/dPitch with
// the ±82° pitch clamp — zero roll, camera.up stays (0,1,0).
export function rotateFreeGaze(camera, controls, dYaw, dPitch) {
  if (!dYaw && !dPitch) return;
  const dir = _lrDir;
  camera.getWorldDirection(dir);
  const dist = Math.max(0.5, camera.position.distanceTo(controls.target));
  if (dYaw) dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), dYaw);
  if (dPitch) {
    const pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1));
    const next = THREE.MathUtils.clamp(pitch + dPitch, -LOOK_PITCH_LIM, LOOK_PITCH_LIM);
    if (next !== pitch) {
      const h = new THREE.Vector3(dir.x, 0, dir.z);
      if (h.lengthSq() < 1e-8) h.set(0, 0, 1);
      h.normalize();
      _lrAxis.crossVectors(h, new THREE.Vector3(0, 1, 0)).normalize();
      dir.applyAxisAngle(_lrAxis, next - pitch);
    }
  }
  controls.target.copy(camera.position).addScaledVector(dir, dist);
  controls.update();
}

// ---------------------------------------------------------------- Wave 12 Lane B · Wall collision
// Real 3D architectural wall/slab/railing collision for Free Explore WASD/Arrow movement:
// 0.28 m human capsule, horizontal + vertical raycasts against opts.getColliders() meshes,
// smooth wall-sliding, and a 2.0-second push-through breakthrough tolerance with a subtle
// HUD progress bar ('Hold to pass through wall...' 0..100%). At 2.0 s phasing engages until
// the capsule clears into open space on the other side, then collision auto re-arms.
export function createWallCollision(camera, controls, opts = {}) {
  const R = opts.capsuleRadius ?? 0.32;
  const ALLOW_BREAKTHROUGH = Boolean(opts.allowBreakthrough);
  const BREAKTHROUGH_S = 2.0;
  const rc = new THREE.Raycaster();
  let enabled = opts.enabled !== false;
  let phasing = false, blockedT = 0, vBlockedT = 0;
  let colliding = false;
  let lastHit = null;
  // Subtle floating HUD progress bar (only used when allowBreakthrough is explicitly enabled).
  const hud = document.createElement('div');
  hud.id = 'ofc-breakthrough-hud';
  hud.style.cssText = 'position:fixed;left:50%;bottom:74px;transform:translateX(-50%);z-index:29;' +
    'display:none;flex-direction:column;gap:4px;align-items:center;background:rgba(18,16,15,.88);' +
    'border:1px solid rgba(235,215,180,.25);border-radius:10px;padding:7px 14px;color:#ece5d8;' +
    'font:11px ui-monospace,Menlo,monospace;backdrop-filter:blur(10px);pointer-events:none;min-width:210px;';
  const hudLabel = document.createElement('span');
  hudLabel.textContent = 'Hold to pass through wall...';
  const hudTrack = document.createElement('div');
  hudTrack.style.cssText = 'width:100%;height:5px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;';
  const hudFill = document.createElement('div');
  hudFill.style.cssText = 'width:0%;height:100%;border-radius:99px;background:linear-gradient(90deg,#d4a353,#f3d9a4);transition:width .08s linear;';
  hudTrack.appendChild(hudFill);
  hud.append(hudLabel, hudTrack);
  (opts.hudParent || document.body).appendChild(hud);
  const showHud = (pct, label) => {
    if (!ALLOW_BREAKTHROUGH) return;
    hud.style.display = 'flex';
    hudLabel.textContent = label;
    hudFill.style.width = Math.round(pct * 100) + '%';
  };
  const hideHud = () => { hud.style.display = 'none'; };
  const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _n = new THREE.Vector3(), _t = new THREE.Vector3();
  const _side = new THREE.Vector3(), _upY = new THREE.Vector3(0, 1, 0);
  function cast(origin, dir, far) {
    const list = opts.getColliders ? opts.getColliders() : null;
    if (!list || !list.length || !(far > 0)) return null;
    rc.set(origin, dir);
    rc.near = 0; rc.far = far;
    const hits = rc.intersectObjects(list, false);
    for (const h of hits) if (h.distance > 0.001) return h;
    return null;
  }
  // Cast center + ±38° shoulder whiskers so diagonal approaches never poke camera.near through a wall.
  function castHorizontalCapsule(origin, dir, moveLen) {
    let best = cast(origin, dir, moveLen + R + 0.03);
    for (const ang of [-0.66, 0.66]) {
      _side.copy(dir).applyAxisAngle(_upY, ang);
      const h = cast(origin, _side, moveLen * Math.cos(ang) + R + 0.02);
      if (h && (!best || h.distance < best.distance)) best = h;
    }
    return best;
  }
  function worldNormal(hit, fallback) {
    _n.copy(hit.face
      ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
      : fallback);
    if (_n.lengthSq() < 1e-8) _n.copy(fallback);
    _n.normalize();
    return _n;
  }
  function resolveStep(pos, delta, dt) {
    const move = delta.clone();
    // ---- horizontal component (wall slide) ----
    const hx = move.x, hz = move.z;
    const hl = Math.hypot(hx, hz);
    if (hl > 1e-6) {
      _d.set(hx / hl, 0, hz / hl);
      _o.copy(pos);
      const hit = castHorizontalCapsule(_o, _d, hl);
      if (hit) {
        colliding = true;
        lastHit = { name: hit.object.name || '?', dist: +hit.distance.toFixed(3) };
        const n = worldNormal(hit, _t.copy(_d).negate()).clone();
        n.y = 0;
        if (n.lengthSq() < 1e-6) n.copy(_d).negate(); else n.normalize();
        if (n.dot(_d) > 0) n.negate();
        const allowed = Math.max(0, Math.min(hl, hit.distance - R - 0.025));
        // Project blocked remainder onto wall tangent for smooth wall-sliding
        const rem = hl - allowed;
        let tx = 0, tz = 0;
        if (rem > 1e-5) {
          const dotN = _d.x * n.x + _d.z * n.z;
          _t.set(_d.x - dotN * n.x, 0, _d.z - dotN * n.z);
          const tl = _t.length();
          if (tl > 1e-5) {
            _t.multiplyScalar(1 / tl);
            const tLen = rem * tl;
            const h2 = castHorizontalCapsule(_o, _t, tLen);
            const tAllowed = h2 ? Math.max(0, Math.min(tLen, h2.distance - R - 0.025)) : tLen;
            tx = _t.x * tAllowed; tz = _t.z * tAllowed;
          }
        }
        move.x = _d.x * allowed + tx;
        move.z = _d.z * allowed + tz;
        if (ALLOW_BREAKTHROUGH) {
          const travel = Math.hypot(move.x, move.z);
          blockedT = travel < 0.25 * hl ? blockedT + dt : Math.max(0, blockedT - dt * 1.5);
          if (blockedT >= BREAKTHROUGH_S) {
            phasing = true; blockedT = 0;
            showHud(1, 'Phasing through wall…');
            setTimeout(hideHud, 450);
          } else if (blockedT > 0.12) {
            showHud(blockedT / BREAKTHROUGH_S, 'Hold to pass through wall...');
          } else if (!phasing) hideHud();
        }
      } else if (ALLOW_BREAKTHROUGH) {
        blockedT = Math.max(0, blockedT - dt * 1.5);
        if (!phasing) hideHud();
      }
    }
    // ---- vertical component (slab/ceiling/floor clamp) ----
    if (Math.abs(move.y) > 1e-6) {
      const up = move.y > 0;
      _d.set(0, up ? 1 : -1, 0);
      const far = Math.abs(move.y) + R + 0.04;
      _o.set(pos.x + move.x, pos.y, pos.z + move.z);
      const hit = cast(_o, _d, far);
      if (hit) {
        colliding = true;
        const clamped = Math.max(0, Math.min(Math.abs(move.y), hit.distance - R - 0.04));
        move.y = (up ? 1 : -1) * clamped;
        if (ALLOW_BREAKTHROUGH) {
          vBlockedT += dt;
          if (vBlockedT >= BREAKTHROUGH_S) { phasing = true; vBlockedT = 0; blockedT = 0; }
        }
      } else if (ALLOW_BREAKTHROUGH) vBlockedT = Math.max(0, vBlockedT - dt * 1.5);
    }
    // ---- room-scope boundary guard (prevents entering excluded ground-floor shops / back rooms) ----
    if (opts.isAllowedPos) {
      const cand = new THREE.Vector3(pos.x + move.x, pos.y + move.y, pos.z + move.z);
      if (!opts.isAllowedPos(cand, pos)) {
        const candX = new THREE.Vector3(pos.x + move.x, pos.y, pos.z);
        const candZ = new THREE.Vector3(pos.x, pos.y, pos.z + move.z);
        const candY = new THREE.Vector3(pos.x, pos.y + move.y, pos.z);
        move.x = opts.isAllowedPos(candX, pos) ? move.x : 0;
        move.z = opts.isAllowedPos(candZ, pos) ? move.z : 0;
        const afterXZ = new THREE.Vector3(pos.x + move.x, pos.y, pos.z + move.z);
        if (!opts.isAllowedPos(afterXZ, pos)) { move.x = 0; move.z = 0; }
        move.y = opts.isAllowedPos(new THREE.Vector3(pos.x + move.x, pos.y + move.y, pos.z + move.z), pos)
          ? move.y : (opts.isAllowedPos(candY, pos) ? move.y : 0);
        colliding = true;
      }
    }
    return move;
  }
  // Resolve horizontal+vertical movement delta against architecture with substep anti-tunneling.
  function resolveMove(delta, dt = 0.016) {
    if (!enabled) return delta;
    const dl = delta.length();
    if (dl < 1e-7) return delta;
    if (ALLOW_BREAKTHROUGH && phasing) {
      _d.copy(delta).normalize();
      const clear = cast(camera.position, _d, R + 0.10);
      if (!clear) { phasing = false; blockedT = 0; vBlockedT = 0; hideHud(); }
      return delta;
    }
    colliding = false;
    const steps = Math.min(24, Math.max(1, Math.ceil(dl / 0.14)));
    const stepDelta = delta.clone().multiplyScalar(1 / steps);
    const cur = camera.position.clone();
    const total = new THREE.Vector3();
    for (let i = 0; i < steps; i++) {
      const got = resolveStep(cur, stepDelta, dt / steps);
      cur.add(got);
      total.add(got);
      if (got.lengthSq() < 1e-10) break;
    }
    return total;
  }
  // Pure vertical elevation move (right-drag / ▲▼ buttons) with the same tolerance.
  function tryVertical(dy, dt = 0.016) {
    return resolveMove(new THREE.Vector3(0, dy, 0), dt);
  }
  return {
    get enabled() { return enabled; },
    setEnabled(v) { enabled = !!v; if (!enabled) { phasing = false; blockedT = 0; vBlockedT = 0; hideHud(); } },
    resolveMove, tryVertical,
    getCollisionState: () => ({
      enabled, phasing, colliding,
      lastHit: lastHit || null,
      capsuleRadius: R,
      breakthroughProgress: +Math.min(1, Math.max(blockedT, vBlockedT) / BREAKTHROUGH_S).toFixed(3),
      breakthroughSeconds: BREAKTHROUGH_S,
    }),
    dispose() { hideHud(); hud.remove(); },
  };
}

// ---------------------------------------------------------------- Wave 12 Addendum 5 · Dynamic view-angle cutaway
// In 'floor3' All-Floor Cutaway ONLY, the camera-facing facade(s) cut away while the opposite
// back walls stay SOLID to frame all 3 stacked floors. Buckets are classified ONCE after the
// GLBs load (name regex + building-frame bbox face check); only the 4-bit cut mask mutates
// .visible (zero GC, <0.05 ms/frame). 'full' mode NEVER cuts anything.
const CUT_EXCLUDE_RE = /^(window_pane_glass_[1-4]|window_pane_stage_[1-2]|arch_pane_(pearl|east)_\d+|window_pane_(pearl|east)_\d+)$/;
// Keep the outboard lift tower intact. Its brick nodes include the decks supporting the landings.
const CUT_BUCKETS = {
  west: [/^wall_brick_f\d_west$/, /^kr_wall_west/, /^wall_west/, /^stairwell_lining_west/, /^wc_wall_west/, /^parapet_w/, /^cornice_w/, /^sl_wall_west/, /^mc_wall_west/],
  east: [/^wall_brick_f\d_east$/, /^sg_/, /^fe_/, /^f3_arch_east_/, /^ea_arch_/, /^wall_glass/, /^wall_east/, /^sl_wall_east/, /^mc_wall_east/],
  south: [/^wall_brick_f\d_south$/, /^storefront_/, /^f2_win_/, /^f3_arch_pearl_/, /^wall_south/, /^kr_wall_south/, /^sl_wall_south/, /^se_bay_curb$/],
  north: [/^wall_brick_f\d_north$/, /^na_/, /^wall_stage/, /^wall_north_outer/, /^annex_ne_brick$/],
};
export function makeViewAngleCutaway(roots) {
  const buckets = { west: [], east: [], south: [], north: [] };
  let classified = false;
  const bb = new THREE.Box3(), ctr = new THREE.Vector3();
  function classify() {
    if (classified) return;
    classified = true;
    for (const root of roots) {
      if (!root) continue;
      root.updateWorldMatrix(true, true);          // fresh matrices before bbox face checks
      root.traverse((o) => {
        if (!o.isMesh) return;
        const n = o.name || '';
        if (!n || CUT_EXCLUDE_RE.test(n)) return;
        // Building-frame centre (roots sit at identity inside exteriorRoot / scene):
        // West = most-negative X, East = most-positive X, South = most-positive Z, North = negative Z.
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        bb.copy(o.geometry.boundingBox);
        // local bbox is in the mesh's parent frame; use world matrix relative to root frame
        o.updateWorldMatrix(true, false);
        bb.applyMatrix4(o.matrixWorld);
        bb.getCenter(ctr);
        // World (viewer) -> Building frame, exact inverse of bldgToViewer:
        //   xb = 0.888 - z_world   ·   zb = x_world - 7.0
        const xb = 0.888 - ctr.z, zb = ctr.x - 7.0;
        for (const [side, res] of Object.entries(CUT_BUCKETS)) {
          if (!res.some((re) => re.test(n))) continue;
          // Face-check gate: only bucket meshes that actually lie on that facade band.
          let ok = false;
          if (side === 'west') ok = xb < -3.0;
          else if (side === 'east') ok = xb > 3.0;
          else if (side === 'south') ok = zb > 4.0;
          else ok = zb < -4.0;
          if (ok) buckets[side].push(o);
        }
      });
    }
  }
  let lastMask = -1, lastMode = null;
  const state = { mode: null, cutWest: false, cutEast: false, cutSouth: false, cutNorth: false };
  function update(camera, mode) {
    classify();
    state.mode = mode;
    // Building-frame camera position (exact inverse of bldgToViewer):
    const xb = 0.888 - camera.position.z;
    const zb = camera.position.x - 7.0;
    const cutW = xb < -3.0, cutE = xb > 3.0, cutS = zb > 4.0, cutN = zb < -4.0;
    state.cutWest = cutW; state.cutEast = cutE; state.cutSouth = cutS; state.cutNorth = cutN;
    const active = mode === 'floor3';
    const mask = active ? (cutW ? 1 : 0) | (cutE ? 2 : 0) | (cutS ? 4 : 0) | (cutN ? 8 : 0) : 0;
    if (mask === lastMask && mode === lastMode) return;   // zero-GC fast path
    lastMask = mask; lastMode = mode;
    const apply = (side, hide) => { for (const m of buckets[side]) m.visible = !hide; };
    apply('west', active && cutW);
    apply('east', active && cutE);
    apply('south', active && cutS);
    apply('north', active && cutN);
  }
  return {
    update,
    getState: () => ({ ...state }),
    bucketCounts: () => ({ west: buckets.west.length, east: buckets.east.length, south: buckets.south.length, north: buckets.north.length }),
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
  try {
    const gltf = await new GLTFLoader().parseAsync(hit.buf, '');
    identify(gltf.scene, rel);
    return gltf;
  } catch { return null; }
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
// Wave 12 Addendum 5: the hardcoded westCut boolean is DELETED — in 'full' mode (hero landing,
// ENTIRE Scroll Walk tour, West Ground Pallets finale/preset!) ALL FOUR exterior brick walls,
// parapet, cornice & roof stay 100% SOLID. Camera-angle facade cuts happen ONLY in the
// 'floor3' All-Floor Cutaway via makeViewAngleCutaway() below.
export function setExteriorGroups(exteriorScene, vis) {
  if (!exteriorScene) return;
  const set = (name, v) => { const n = exteriorScene.getObjectByName(name); if (n) n.visible = v; };
  set('floor1_exterior', vis.f1);
  set('floor2_exterior', vis.f2);
  set('floor3_exterior', vis.f3);
  set('roof', vis.roof);
  set('chimney_north', vis.roof);
  // Wave 12 A5: NEVER rip off wall_brick_f*_west / parapet — every facade stays solid.
  set('wall_brick_f3_west', true);
  set('wall_brick_f2_west', true);
  set('brick_parapet_pediment', true);
  // Hide double-height F2+F3 spanning elements cleanly when Floor 3 is sliced off (Floor 2 Cutaway)
  exteriorScene.traverse((o) => {
    if (/^(sg_|na_arch_|brick_divider_pier$|ne_corner_trim$)/.test(o.name || '')) {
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