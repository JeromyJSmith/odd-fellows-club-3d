// ============================================================================
// IMAGINARIUM · 1543 Pearl St — Showcase Core (shared engine for all styles)
// ES module. Imports 'three' via the page importmap (-> ./vendor/three.module.js)
// and GLTFLoader from ../vendor/jsm/loaders/GLTFLoader.js.
// LICENSE FIREWALL: sculta is ONLY ever used as an external CLI at build time;
// nothing here bundles or shells out to ./bin/sculta. fold-line-source untouched.
// ============================================================================

import { SHELL_POS, SHELL_ROT_Y, registration, identify } from '../../registration.js';
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/jsm/loaders/GLTFLoader.js';

// ----------------------------------------------------------------------------
// Path resolution — subpath-safe, ZERO 404s.
// Local dev  : page at /scenes/showcase/...        -> root '../../../', tex '../../viewer/textures/'
// Hosted     : page at /odd-fellows-club-3d/showcase/... (dist-pages)
//              -> root '../../', tex '../../textures/'
// All URLs resolve against import.meta.url so they work at ANY mount point.
// ----------------------------------------------------------------------------

const IS_HOSTED = (() => {
  const p = typeof location !== 'undefined' ? location.pathname : '';
  return !p.includes('/scenes/' + 'showcase');
})();

export function resolveBase() {
  if (IS_HOSTED) {
    return {
      hosted: true,
      root: new URL('../../', import.meta.url).href,          // dist-pages site root
      tex: new URL('../../textures/', import.meta.url).href,  // dist textures dir
    };
  }
  return {
    hosted: false,
    root: new URL('../../../', import.meta.url).href,          // project root
    tex: new URL('../../viewer/textures/', import.meta.url).href, // scenes/viewer/textures/
  };
}

/** Project-root-relative asset URL, e.g. modelUrl('models/exterior/odd_fellows_exterior.glb') */
export function modelUrl(rel) {
  return resolveBase().root + String(rel).replace(/^\.\//, '');
}

/** Photo-forensic texture URL by filename, e.g. texUrl('ext_brick_albedo.png') */
export function texUrl(name) {
  return resolveBase().tex + String(name).replace(/^\.\//, '');
}

/** Curated real Odd Fellows venue photograph URL (scenes/showcase/photos/*.jpg).
 *  Works locally (/scenes/showcase/photos/) AND hosted (/odd-fellows-club-3d/showcase/photos/)
 *  because build_gh_pages.py copytrees the whole scenes/showcase/ tree. */
export function photoUrl(name) {
  return new URL('../photos/' + String(name).replace(/^\.\//, ''), import.meta.url).href;
}

/** 2D sculta-drawn blueprint SVG URL, e.g. blueprintUrl('grand_hall_blueprint.svg') */
export function blueprintUrl(name) {
  return new URL('../blueprints/' + String(name).replace(/^\.\//, ''), import.meta.url).href;
}

/** Interactive Designer (scenes/viewer/index.html locally, ../designer.html on hosted dist-pages). */
export function designerUrl() {
  return IS_HOSTED
    ? new URL('../../designer.html', import.meta.url).href
    : new URL('../../viewer/index.html', import.meta.url).href;
}

// ----------------------------------------------------------------------------
// Texture library — real photo-forensic PBR maps baked by t2d/t2h.
// (Names mirror scenes/viewer/textures/ exactly; the job brief's
//  "ext_brick_red.jpg" corresponds to ext_brick_albedo.png on disk.)
// ----------------------------------------------------------------------------

const TEX = {
  brick: { map: 'ext_brick_albedo.png', bump: 'ext_brick_bump.png' },
  plaque: { map: 'ext_pediment_plaque.png', bump: 'ext_pediment_plaque_bump.png' },
  crest: { map: 'ext_pediment_crest.png', bump: 'ext_pediment_crest_bump.png' },
  cornice: { map: 'ext_cornice_frieze.png', bump: 'ext_cornice_bump.png' },
  fascia: { map: 'ext_storefront_fascia.png', bump: 'ext_storefront_fascia_bump.png' },
  bladeSign: { map: 'ext_blade_sign.png' },
  stained: ['stained_glass_1.png', 'stained_glass_2.png', 'stained_glass_3.png', 'stained_glass_4.png'],
  hardwood: 'hardwood_floor.png',
  checker: 'checkered_tile.png',
  wainscot: 'wainscot_wood.png',
};

const _texCache = new Map();
function loadTex(name, { srgb = true, repeat = null } = {}) {
  const key = name + (repeat ? `@${repeat}` : '');
  if (_texCache.has(key)) return _texCache.get(key);
  const t = new THREE.TextureLoader().load(texUrl(name));
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  _texCache.set(key, t);
  return t;
}

// Wave 9 P1-3: Realistic architectural glazing (ZERO neon-blue emissive foil!)
function makeGlassMaterial(isGround = false) {
  return new THREE.MeshStandardMaterial({
    color: isGround ? 0x16202a : 0x3b4d5e,
    emissive: 0x000000, emissiveIntensity: 0.0,
    metalness: isGround ? 0.22 : 0.15,
    roughness: 0.06,
    transparent: true,
    opacity: isGround ? 0.56 : 0.34,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// Name-pattern -> material recipe for the photo-forensic pass.
const MAT_RULES = [
  // The photographed lettering belongs only to the recessed tablet.
  { re: /^iof_plaque$/i, kind: 'plaque' },
  { re: /^(iof_plaque_frame|pediment_finial_|pediment_dentil_)/i, kind: 'terracotta' },
  { re: /^pediment_baroque_crest$/i, kind: 'crest' },
  { re: /cornice|frieze|dentil/i, kind: 'cornice' },
  { re: /blade_sign_panel/i, kind: 'bladeSign' },
  { re: /se_corner_fascia_return|ne_bay_fascia/i, kind: 'creamFascia' },
  { re: /storefront_fascia|sign_strip/i, kind: 'fascia' },
  { re: /voussoir|oculus_key|belt_course|water_table|sill_band|lintel_band|plaque_frame|finial/i, kind: 'sandstone' },
  // Wave 12 Addendum 9: stone piers/pilasters/storefront curbs get the SAME light sandstone recipe
  // (must precede the broad `stone_|pilaster` brick rule below).
  { re: /stone_pilaster_|stone_pier_|storefront_curb_|se_bay_curb/i, kind: 'sandstone' },
  { re: /brick|parapet|pier|pilaster|annex_ne_brick|oculus_frame|stone_/i, kind: 'brick' },
  { re: /stained|sg_glass/i, kind: 'stained' },
  { re: /^step_up_gold_trim_/i, kind: 'goldTrim' },
  { re: /^step_up_top_|checker/i, kind: 'checker' },
  { re: /^step_up_riser_/i, kind: 'stepRiser' },
  { re: /^(balcony_gallery|balc_south_landing_floor)$/, kind: 'galleryWood' },
  { re: /^wainscot_/i, kind: 'wainscot' },
  { re: /floor_main/i, kind: 'grandHallFloor' },
  { re: /floor|hardwood|oak/i, kind: 'hardwood' },
  { re: /storefront_pane|storefront_return|vestibule_splay_glass|vestibule_splay_transom|entrance_door_glass|entrance_transom|f1e_win_glass|oculus_glass|annex_ne_window/i, kind: 'glassGround' },
  { re: /glass|window|pane|glazing|transom/i, kind: 'glass' },
];

function recipeMaterial(kind, stainedName = null) {
  switch (kind) {
    case 'brick':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.brick.map), bumpMap: loadTex(TEX.brick.bump, { srgb: false }),
        bumpScale: 0.035, roughness: 0.86, metalness: 0.02,
      });
    case 'terracotta':
      return new THREE.MeshStandardMaterial({
        map: loadTex('ext_sandstone_albedo.png'), color: 0xb88279, roughness: 0.85,
      });
    case 'sandstone':
      // Wave 12 Addendum 9 · LIGHT CHISELED COLORADO SANDSTONE PBR fix: bright warm buff-peach /
      // pale salmon-tan 0xf4e4d6 (clearly lighter & brighter than the red brick!), ext_stone_pilaster.png
      // albedo + deep pitch-face ext_stone_pilaster_bump.png @ 0.085, roughness 0.84, metalness 0.02.
      return new THREE.MeshStandardMaterial({
        map: loadTex('ext_stone_pilaster.png'), bumpMap: loadTex('ext_stone_pilaster_bump.png', { srgb: false }),
        color: 0xf4e4d6, bumpScale: 0.085, roughness: 0.84, metalness: 0.02,
      });
    case 'cornice':
      // Jero Addendum #1: matte warm-cream painted tin/stone cornice (ZERO glossy/chrome look!)
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.cornice.map), bumpMap: loadTex(TEX.cornice.bump, { srgb: false }),
        color: 0xf4eee0, bumpScale: 0.04, roughness: 0.78, metalness: 0.04,
      });
    case 'creamFascia':
      return new THREE.MeshStandardMaterial({
        color: 0xd6ceb9, roughness: 0.64, metalness: 0.03,
      });
    case 'plaque':
    case 'crest':
    case 'fascia':
    case 'bladeSign': {
      const t = TEX[kind === 'bladeSign' ? 'bladeSign' : kind];
      return new THREE.MeshStandardMaterial({
        map: loadTex(t.map),
        bumpMap: t.bump ? loadTex(t.bump, { srgb: false }) : null,
        bumpScale: t.bump ? 0.04 : 0, roughness: 0.72, metalness: 0.04,
      });
    }
    case 'stained': {
      const name = stainedName || TEX.stained[0];
      return new THREE.MeshStandardMaterial({
        map: loadTex(name), emissive: 0xffffff, emissiveIntensity: 0.72,
        emissiveMap: loadTex(name), roughness: 0.35, side: THREE.DoubleSide,
      });
    }
    case 'goldTrim':
      return new THREE.MeshStandardMaterial({
        color: 0xd4ab3d, roughness: 0.26, metalness: 0.88,
      });
    case 'checker':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.checker, { repeat: [1, 1] }), roughness: 0.56, metalness: 0.03,
      });
    case 'stepRiser':
      return new THREE.MeshStandardMaterial({
        color: 0x3b2313, roughness: 0.42, metalness: 0.04,
      });
    case 'galleryWood':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.hardwood, { repeat: [1, 1] }), color: 0x795342, roughness: 0.49,
      });
    case 'wainscot':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.wainscot, { repeat: [1, 1] }), roughness: 0.36, metalness: 0.04,
      });
    case 'grandHallFloor':
      // Jero Addendum #3: warmer honey-amber oak floor matching 81880413
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.hardwood, { repeat: [6, 6] }), color: 0xd8a26a, roughness: 0.48, metalness: 0.02,
      });
    case 'hardwood':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.hardwood, { repeat: [6, 6] }), roughness: 0.44, metalness: 0.02,
      });
    case 'glassGround':
      return makeGlassMaterial(true);
    case 'glass':
      return makeGlassMaterial(false);
    default:
      return null;
  }
}

// ----------------------------------------------------------------------------
// Building assembly
// ----------------------------------------------------------------------------

const NESTED = [
  // [key, rel path under project root, position, rotY]
  ['billiards', registration.models.billiards.glb, registration.models.billiards.pos, 0],
  ['skyLounge', registration.models.sky_lounge.glb, registration.models.sky_lounge.pos, 0],
  ['shell', registration.models.shell.glb, SHELL_POS, SHELL_ROT_Y],
  ['staircase', 'models/interiors/wrap_staircase.glb', [0, 0, 0], 0],
  ['baths', 'models/interiors/floor2_west_bathrooms.glb', [0, 0, 0], 0],
  ['kitchen', 'models/interiors/floor3_west_kitchen_rooms.glb', [0, 0, 0], 0],
  ['westCorridor', 'models/interiors/west_locker_corridor.glb', [0, 0, 0], 0],
  ['f1Lobby', 'models/interiors/floor1_entry_lobby.glb', [0, 0, 0], 0],
];

// Wave 9 P0-8: NEVER hide chamfer_(rear|stage)_glass — those are SOLID plaster corner walls!
const DEFAULT_HIDE_INNER_PANES = [
  /^borrowed_window_glass$/i,
  /^(window_pane_glass_[1-4]|window_pane_stage_[1-2]|arch_pane_(pearl|east)_\d+|window_pane_(pearl|east)_\d+)$/,
];

// ----------------------------------------------------------------------------
// Job 801 photo-forensic UV toolkit — Sculta GLBs ship NO uv attribute, so every
// mapped surface gets razor-sharp metric UVs instead of a flat 1-pixel smear.
// (Ported from scenes/viewer/viewer.js + building_shared.js, de-indexed first.)
// ----------------------------------------------------------------------------

/** Per-triangle normal-dominant box projection in metres/tileU — brick, stone, steps. */
export function boxProjectUV(mesh, tileU, tileV = tileU) {
  let g = mesh.geometry;
  if (!g?.attributes?.position) return;
  if (g.index) g = mesh.geometry = g.toNonIndexed();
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
      if (nx >= ny && nx >= nz) { u = pos.getZ(k) / tileU; v = pos.getY(k) / tileV; }
      else if (ny >= nz) { u = pos.getX(k) / tileU; v = pos.getZ(k) / tileV; }
      else { u = pos.getX(k) / tileU; v = pos.getY(k) / tileV; }
      uv[k * 2] = u; uv[k * 2 + 1] = v;
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

/** Explicit-axis planar UVs across the geometry bbox (de-indexed first). */
export function planarUVBox(mesh, axisU, axisV) {
  let g = mesh.geometry;
  if (!g?.attributes?.position) return;
  if (g.index) g = mesh.geometry = g.toNonIndexed();
  g.computeBoundingBox();
  const bb = g.boundingBox;
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const gu = axisU === 0 ? 'getX' : axisU === 1 ? 'getY' : 'getZ';
  const gv = axisV === 0 ? 'getX' : axisV === 1 ? 'getY' : 'getZ';
  const su = Math.max(bb.max.getComponent(axisU) - bb.min.getComponent(axisU), 1e-6);
  const sv = Math.max(bb.max.getComponent(axisV) - bb.min.getComponent(axisV), 1e-6);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos[gu](i) - bb.min.getComponent(axisU)) / su;
    uv[i * 2 + 1] = (pos[gv](i) - bb.min.getComponent(axisV)) / sv;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// In ext_04 the carved scrolls span ~208 px above the 192 px tablet,
// not the entire coping. Register the existing relief against the tablet
// while keeping both ends of the coping and its seating height fixed.
// These are photo proportions for the showcase, not surveyed heights.
function fitPearlCrest(mesh) {
  planarUVBox(mesh, 0, 1);
  const g=mesh.geometry, {position,uv}=g.attributes;
  const span=2.68*208/192, rise=.88*110/60;
  const sill=14.925, apex=14.88+rise;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i), y=position.getY(i);
    const u=THREE.MathUtils.clamp(.5+x/4.8,0,1);
    const h=y<=sill ? y : sill+(y-sill)*(apex-sill)/(15.65-sill);
    if(Math.abs(x)<2.7)position.setX(i,(u-.5)*span);
    position.setY(i,h);
    uv.setXY(i,u,THREE.MathUtils.clamp((h-14.88)/rise,0,1));
  }
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  mesh.userData.proportionSource='Photo estimate · ext_04 · tablet and scrolls';
}

/** Auto planar UVs on the two weakest bbox axes. */
export function autoPlanarUV(mesh) {
  const g = mesh.geometry;
  if (!g?.boundingBox) g?.computeBoundingBox();
  const bb = g.boundingBox;
  const sx = bb.max.x - bb.min.x, sy = bb.max.y - bb.min.y, sz = bb.max.z - bb.min.z;
  const dims = [[sx, 0], [sy, 1], [sz, 2]].sort((a, b) => a[0] - b[0]);
  planarUVBox(mesh, dims[1][1], dims[2][1]);
}

/** World-space XZ planar UVs with metric repeat (floors, checkered step-ups). */
export function worldXZUV(object, tileM) {
  object.updateWorldMatrix(true, true);
  object.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    let g = o.geometry;
    if (g.index) g = o.geometry = g.toNonIndexed();
    const pos = g.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    const m = new THREE.Matrix4().copy(o.matrixWorld);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m);
      uv[i * 2] = v.x / tileM; uv[i * 2 + 1] = v.z / tileM;
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  });
}

/** Crisp IMAGINARIUM gold-on-espresso storefront fascia plaque (canvas, viewer.js style). */
export function makeFasciaPlaqueTexture() {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 128;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#2b1c10'); grad.addColorStop(0.5, '#1d1309'); grad.addColorStop(1, '#2b1c10');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 128);
  g.strokeStyle = 'rgba(230,198,92,.55)'; g.lineWidth = 3;
  g.strokeRect(10, 10, 1004, 108);
  g.fillStyle = '#e6c65c';
  g.font = '600 58px Georgia, serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const txt = 'I M A G I N A R I U M';
  g.fillText(txt, 512, 56);
  g.font = '500 20px ui-monospace, monospace';
  g.fillStyle = 'rgba(230,198,92,.78)';
  g.fillText('ODD FELLOWS HALL · IOOF BOULDER LODGE #9 · 1899', 512, 100);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * Loads the full Odd Fellows building into one origin-centered root group.
 * Y=0 sidewalk · footprint X[-7.93,+7.93] Z[-15.405,+15.405] H=15.65 m.
 * Returns { root, exterior, shell, billiards, skyLounge, staircase, baths, kitchen,
 *           groups:{f1,f2,f3,roof}, setExplode, setSectionY, setWireframe,
 *           setColorMix, setMood }.
 */
export async function loadImaginariumBuilding(scene, opts = {}) {
  const loader = new GLTFLoader();
  const root = new THREE.Group();
  root.name = 'imaginarium_root';

  // --- lights owned by the building (mood-switchable) -----------------------
  const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x9c8872, 1.2);
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.2);
  sun.position.set(20, 24, 28);
  sun.castShadow = opts.shadows !== false;
  if (sun.castShadow) {
    sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera;
    c.left = c.bottom = -24; c.right = c.top = 24; c.far = 90;
  }
  root.add(hemi, sun, sun.target);

  // --- parallel loads --------------------------------------------------------
  const jobs = [loader.loadAsync(modelUrl('models/exterior/odd_fellows_exterior.glb'))];
  // Graceful skip: a not-yet-shipped nested GLB (e.g. t2g Job 804 west_locker_corridor)
  // resolves to null instead of rejecting the whole scene.
  for (const [, rel] of NESTED) jobs.push(loader.loadAsync(modelUrl(rel)).catch(error => {
    if (opts.requireComplete) throw error;
    return null;
  }));
  const results = await Promise.all(jobs);

  const exterior = results[0].scene;
  identify(exterior, registration.models.exterior.glb);
  exterior.name = 'exterior';
  root.add(exterior);

  const parts = {};
  NESTED.forEach(([key, , pos, rotY], i) => {
    const gltf = results[i + 1];
    if (!gltf) return;                              // pending t2g asset — skip cleanly
    const g = gltf.scene;
    identify(g, NESTED[i][1]);
    g.name = key;
    g.position.fromArray(pos);
    g.rotation.y = rotY;
    root.add(g);
    parts[key] = g;
  });

  // Job 806: smooth sweeping plaster cove — preserve smooth normals, never flat facets.
  const coveNode = parts.shell?.getObjectByName('ceiling_cove');
  if (coveNode && !coveNode.userData.smoothed) {
    coveNode.userData.smoothed = true;
    coveNode.traverse((o) => {
      if (!o.isMesh) return;
      if (o.geometry && !o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m) { m.flatShading = false; m.needsUpdate = true; }
    });
  }

  // --- Wave 9 P0-8: center strictly on main 1899 structural footprint X[-7.93,+7.93], Z[-15.405,+15.405], Y=0 sidewalk!
  // (NEVER shift -3.36 m in Z because of the North alley NW elevator tower!)
  root.position.set(0, 0, 0);

  // --- clipping (section cut) --------------------------------------------------
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e6);
  const clipPlanes = [clipPlane];
  if (opts.renderer) {
    opts.renderer.localClippingEnabled = true;
    scene.traverse((o) => { if (o.isMesh && o.material) o.material.clippingPlanes = clipPlanes; });
  }

  // --- photo-forensic PBR pass + duplicate-pane hiding -----------------------
  const hideRe = opts.hideInnerPanes === false ? [] : DEFAULT_HIDE_INNER_PANES;
  const texturedMats = [];
  const sgCollected = [];
  const applyForensics = (obj, isExterior) => {
    obj.traverse((n) => {
      if (!n.isMesh) return;
      const nm = n.name || (n.material && n.material.name) || '';
      if (!isExterior && hideRe.some((re) => re.test(nm))) { n.visible = false; return; }
      if (opts.textures === false || !n.material) return;
      const srcName = n.material.name || nm;
      if (/^wall_.*band_|_band_wall/i.test(nm) && /billiards/i.test(obj.name || '')) {
        n.material = new THREE.MeshStandardMaterial({ color: 0x521d1d, roughness: 0.78, metalness: 0.02 });
        n.material.name = nm + '_oxblood';
        if (opts.renderer) n.material.clippingPlanes = clipPlanes;
        return;
      }
      if (/sage_band/i.test(nm)) {
        n.material = new THREE.MeshStandardMaterial({ color: 0x56634b, roughness: 0.82, metalness: 0.02 });
        n.material.name = nm + '_sage';
        if (opts.renderer) n.material.clippingPlanes = clipPlanes;
        return;
      }
      if (/^banner_frame$/i.test(nm)) {
        n.material = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.52, metalness: 0.04 });
        if (opts.renderer) n.material.clippingPlanes = clipPlanes;
        return;
      }
      if (isExterior && /^sg_glass_\d+$/i.test(nm)) {
        sgCollected.push(n);
        return;
      }
      for (const rule of MAT_RULES) {
        if (rule.re.test(nm) || rule.re.test(srcName)) {
          if (rule.kind === 'brick') boxProjectUV(n, 2.4, 2.4);
          else if (rule.kind === 'sandstone' || rule.kind === 'terracotta') boxProjectUV(n, 1.2, 1.2);
          else if (rule.kind === 'cornice') {
            // Wave 9 P0-8: vertical-dominant cornice UV matching viewer.js (ZERO top-down black/chrome smear!)
            let g = n.geometry;
            if (g.index) g = n.geometry = g.toNonIndexed();
            const pos = g.attributes.position;
            const uv = new Float32Array(pos.count * 2);
            const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
            const ab = new THREE.Vector3(), ac = new THREE.Vector3(), nv = new THREE.Vector3();
            for (let t = 0; t + 2 < pos.count; t += 3) {
              a.fromBufferAttribute(pos, t); b.fromBufferAttribute(pos, t + 1); c.fromBufferAttribute(pos, t + 2);
              ab.subVectors(b, a); ac.subVectors(c, a); nv.crossVectors(ab, ac).normalize();
              const ax = Math.abs(nv.x), az = Math.abs(nv.z);
              for (let k = t; k < t + 3; k++) {
                const uCoord = ax >= az ? pos.getZ(k) : pos.getX(k);
                uv[k * 2] = uCoord / 2.4;
                uv[k * 2 + 1] = THREE.MathUtils.clamp((pos.getY(k) - 12.40) / 1.25, 0, 1);
              }
            }
            g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
          } else if (rule.kind === 'fascia') {
            boxProjectUV(n, 2.4, 1.25);
          } else if (rule.kind === 'plaque') {
            planarUVBox(n, 0, 1);
          } else if (rule.kind === 'crest') {
            fitPearlCrest(n);
          } else if (rule.kind === 'bladeSign') {
            autoPlanarUV(n);
          } else if (rule.kind === 'checker') worldXZUV(n, 1.76);
          else if (rule.kind === 'galleryWood') boxProjectUV(n, 2.2, 2.2);
          else if (rule.kind === 'wainscot') boxProjectUV(n, 1.2, 1.0);
          else if ((rule.kind === 'hardwood' || rule.kind === 'grandHallFloor') && /floor_main|floor_oak|hardwood/i.test(nm)) worldXZUV(n, 2.0);
          const mat = recipeMaterial(rule.kind);
          if (mat) {
            if (rule.kind === 'hardwood' && /floor_oak/i.test(nm)) mat.color = new THREE.Color(0xf0cfa0);
            mat.name = srcName + '_forensic';
            if (opts.renderer) mat.clippingPlanes = clipPlanes;
            n.material = mat;
            texturedMats.push(mat);
          }
          break;
        }
      }
    });
  };
  applyForensics(exterior, true);
  for (const key of Object.keys(parts)) applyForensics(parts[key], false);

  // Wave 9 P0-7: Map exterior stained glass STRICTLY by world Z order (North -11.55 -> 1 Eye ... South -2.45 -> 4 Palm)
  sgCollected.sort((a, b) => {
    a.geometry.computeBoundingBox(); b.geometry.computeBoundingBox();
    return ((a.geometry.boundingBox.min.z + a.geometry.boundingBox.max.z) * 0.5)
         - ((b.geometry.boundingBox.min.z + b.geometry.boundingBox.max.z) * 0.5);
  });
  sgCollected.forEach((sg, i) => {
    planarUVBox(sg, 2, 1);
    const mat = recipeMaterial('stained', TEX.stained[i % TEX.stained.length]);
    if (opts.renderer) mat.clippingPlanes = clipPlanes;
    sg.material = mat;
    texturedMats.push(mat);
  });

  // Warm recessed balcony alcove lights in Grand Hall (3 open bays)
  if (parts.shell) {
    for (const bx of [-3.6, 0.0, 3.6]) {
      const pl = new THREE.PointLight(0xffdca8, 12, 10, 1.6);
      pl.position.set(bx, 5.45, 7.15);
      parts.shell.add(pl);
    }
  }
  // Billiards flush IOOF window seal + Champs plaque
  if (parts.billiards) {
    const pane2 = parts.billiards.getObjectByName('window_pane_pearl_2');
    if (pane2) {
      pane2.geometry.computeBoundingBox();
      const c = pane2.geometry.boundingBox.getCenter(new THREE.Vector3());
      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 0.64),
        new THREE.MeshBasicMaterial({ map: loadTex('billiards_ioof_seal.png'), transparent: true, side: THREE.DoubleSide, depthWrite: false })
      );
      badge.position.set(c.x - 0.65, c.y - 0.55, c.z - 0.07);
      parts.billiards.add(badge);
    }
    const plaque = parts.billiards.getObjectByName('champs_plaque');
    if (plaque) {
      plaque.geometry.computeBoundingBox();
      const pb = plaque.geometry.boundingBox;
      const pc = pb.getCenter(new THREE.Vector3());
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.23), new THREE.MeshBasicMaterial({ map: loadTex('billiards_champs_sign.png') }));
      sign.position.set(pc.x, pc.y, pb.max.z + 0.008);
      parts.billiards.add(sign);
    }
  }
  // Sky Lounge flush mountain painting & Odd Fellows poster
  if (parts.skyLounge) {
    for (const [objName, texName] of [['painting_mountain', 'sky_lounge_mountain_art.png'], ['odd_fellows_poster', 'sky_lounge_poster.png']]) {
      const obj = parts.skyLounge.getObjectByName(objName);
      if (!obj) continue;
      obj.geometry.computeBoundingBox();
      const bb = obj.geometry.boundingBox;
      const c = bb.getCenter(new THREE.Vector3());
      const art = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z), bb.max.y - bb.min.y),
        new THREE.MeshBasicMaterial({ map: loadTex(texName), side: THREE.DoubleSide })
      );
      art.position.set(c.x, c.y, bb.max.z + 0.008);
      parts.skyLounge.add(art);
    }
  }

  // --- floor groups for explode / section ------------------------------------
  const groups = { f1: null, f2: null, f3: null, roof: null };
  exterior.traverse((n) => {
    if (!n.parent || n.parent !== exterior) return; // top-level children only
    const nm = (n.name || '').toLowerCase();
    if (nm.includes('floor1')) groups.f1 = n;
    else if (nm.includes('floor2')) groups.f2 = n;
    else if (nm.includes('floor3')) groups.f3 = n;
    else if (nm.includes('roof')) groups.roof = n;
  });
  const baseY = new Map();
  for (const g of Object.values(groups)) if (g) baseY.set(g, g.position.y);

  // --- mood presets ------------------------------------------------------------
  const MOODS = {
    day: { bg: 0xcce6ff, fog: 0xd8ecff, hemi: [0xcfe4ff, 0x9c8872, 1.25], sun: [0xfff2dc, 2.3] },
    dusk: { bg: 0x2e253e, fog: 0x3f324d, hemi: [0xb49cd0, 0x6b4e3d, 0.95], sun: [0xffad6e, 2.2] },
    night: { bg: 0x0d1426, fog: 0x131d32, hemi: [0x4f648d, 0x222836, 0.55], sun: [0xa6c4ff, 0.9] },
    studio: { bg: 0xf4f2ec, fog: 0xf4f2ec, hemi: [0xffffff, 0xe2ddd4, 1.25], sun: [0xfffbf4, 1.85] },
  };

  const api = {
    root, exterior,
    shell: parts.shell, billiards: parts.billiards, skyLounge: parts.skyLounge,
    staircase: parts.staircase, baths: parts.baths, kitchen: parts.kitchen,
    groups, lights: { hemi, sun }, clipPlane,

    /** Exploded axonometric: t in [0,1] lifts f2/f3/roof apart. */
    setExplode(t) {
      const k = THREE.MathUtils.clamp(t, 0, 1);
      const lift = { f2: 3.2, f3: 6.4, roof: 9.6 };
      for (const [key, g] of Object.entries(groups)) {
        if (!g || key === 'f1') continue;
        g.position.y = baseY.get(g) + lift[key] * k;
      }
    },

    /** Horizontal section cut at world Y (large value = no cut). */
    setSectionY(y) {
      clipPlane.constant = y > 1e5 ? 1e6 : y + root.position.y;
    },

    setWireframe(on) {
      root.traverse((n) => {
        if (n.isMesh && n.material) {
          const mats = Array.isArray(n.material) ? n.material : [n.material];
          mats.forEach((m) => { m.wireframe = !!on; });
        }
      });
    },

    /** Cross-fade brick toward a warm terracotta accent, t in [0,1]. */
    setColorMix(t) {
      const k = THREE.MathUtils.clamp(t, 0, 1);
      const accent = new THREE.Color(0xc96f4a);
      for (const m of texturedMats) {
        if (/brick/i.test(m.name)) m.color.copy(new THREE.Color(0xffffff).lerp(accent, k));
      }
    },

    setMood(name) {
      const m = MOODS[name] || MOODS.day;
      scene.background = new THREE.Color(m.bg);
      scene.fog = new THREE.Fog(m.fog, 40, 140);
      hemi.color.setHex(m.hemi[0]); hemi.groundColor.setHex(m.hemi[1]); hemi.intensity = m.hemi[2];
      sun.color.setHex(m.sun[0]); sun.intensity = m.sun[1];
    },
  };

  // --- Job 801: crisp IMAGINARIUM gold-on-espresso fascia plaque over the Pearl St storefront ---
  try {
    const fasciaPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(9.2, 1.15),
      new THREE.MeshStandardMaterial({ map: makeFasciaPlaqueTexture(), roughness: 0.55, metalness: 0.15 })
    );
    fasciaPlate.name = 'imaginarium_fascia_plaque';
    // Pearl St front faces +Z in the recentred showcase frame; sit it proud of the fascia band.
    fasciaPlate.position.set(0, 3.72, 15.47);
    root.add(fasciaPlate);
  } catch { /* canvas unavailable — graceful skip */ }

  // --- Job 801: flush lodge_banner.png artwork inside the Grand Hall banner_frame ---
  try {
    const frameNode = root.getObjectByName('banner_frame') || root.getObjectByName('banner');
    if (frameNode) {
      const bb = new THREE.Box3().setFromObject(frameNode);
      const size = bb.getSize(new THREE.Vector3());
      const ctr = bb.getCenter(new THREE.Vector3());
      const horiz = Math.max(size.x, size.z);
      const art = new THREE.Mesh(
        new THREE.PlaneGeometry(horiz > 0.4 ? horiz * 0.92 : 1.6, size.y > 0.4 ? size.y * 0.92 : 1.1),
        new THREE.MeshBasicMaterial({ map: loadTex('lodge_banner.png'), toneMapped: false })
      );
      art.name = 'lodge_banner_art';
      // face the building centre along the thinnest bbox axis
      const thin = size.x <= size.y && size.x <= size.z ? 'x' : size.y <= size.z ? 'y' : 'z';
      if (thin === 'z') art.rotation.y = ctr.z > 0 ? 0 : Math.PI;
      else if (thin === 'x') art.rotation.y = ctr.x > 0 ? Math.PI / 2 : -Math.PI / 2;
      art.position.copy(ctr);
      // Job 806: flush 8 mm proud of the frame face (viewer parity), dynamically fitted.
      if (thin === 'z') art.position.z += 0.008 * (ctr.z > 0 ? 1 : -1);
      if (thin === 'x') art.position.x += 0.008 * (ctr.x > 0 ? 1 : -1);
      root.add(art);
    }
  } catch { /* banner optional */ }

  api.setMood(opts.mood || 'day');
  scene.add(root);
  return api;
}

// ----------------------------------------------------------------------------
// Style switcher pill — Hub | Flat-to-3D | Ferrow | AERIX | Kelingking | Veloce
// | Lintel | ← Designer. Subpath-safe: anchors off the 'showcase' segment so it
// works at /scenes/showcase/..., /odd-fellows-club-3d/showcase/..., anywhere.
// ----------------------------------------------------------------------------

const STYLES = [
  ['hub', 'Hub', 'index.html'],
  ['flat-to-3d', '7 studies', 'flat-to-3d/?study=01'],
  ['ferrow', 'Ferrow', 'ferrow/'],
  ['aerix', 'AERIX', 'aerix/'],
  ['kelingking', 'Kelingking', 'kelingking/'],
  ['veloce', 'Veloce', 'veloce/'],
  ['lintel', 'Plan walk', 'lintel/'],
];

export function mountStyleSwitcher(activeKey = 'hub') {
  if (typeof document === 'undefined' || document.getElementById('sc-showcase-switcher')) return;

  const path = location.pathname;
  const idx = path.indexOf('showcase');
  const prefix = idx >= 0 ? path.slice(0, idx + 'showcase'.length) : path.replace(/\/[^/]*$/, '');

  const pill = document.createElement('nav');
  pill.id = 'sc-showcase-switcher';
  pill.setAttribute('aria-label', 'Showcase style switcher');
  pill.style.cssText = [
    'position:fixed', activeKey === 'hub' ? 'top:14px' : 'bottom:12px', 'left:50%', 'transform:translateX(-50%)', 'z-index:9999',
    'display:flex', 'gap:2px', 'align-items:center', 'max-width:calc(100vw - 24px)', 'overflow:auto', 'scrollbar-width:none',
    'padding:4px', 'border-radius:999px',
    'background:rgba(12,14,20,.72)', 'backdrop-filter:blur(14px) saturate(1.4)',
    '-webkit-backdrop-filter:blur(14px) saturate(1.4)',
    'border:1px solid rgba(255,255,255,.14)', 'box-shadow:0 8px 28px rgba(0,0,0,.35)',
    'font:500 12px/1 ui-sans-serif,system-ui,-apple-system,sans-serif',
  ].join(';');

  const link = (href, label, active) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    a.style.cssText = [
      'padding:7px 12px', 'border-radius:999px', 'text-decoration:none',
      'white-space:nowrap', 'transition:background .15s,color .15s',
      active ? 'color:#0b0d12;background:#e8ecf4' : 'color:#c8cfdd;background:transparent',
    ].join(';');
    a.onmouseenter = () => { if (!active) a.style.background = 'rgba(255,255,255,.10)'; };
    a.onmouseleave = () => { if (!active) a.style.background = 'transparent'; };
    return a;
  };

  for (const [key, label, target] of STYLES) {
    pill.appendChild(link(prefix + '/' + target, label, key === activeKey));
  }
  pill.appendChild(link(designerUrl(), '← Designer', false));
  const home = link(resolveBase().root + 'index.html', 'Index', false);
  home.className = 'venue-index';
  home.setAttribute('aria-label', 'Return to index');
  pill.prepend(home);
  document.body.appendChild(pill);
}

// ----------------------------------------------------------------------------
// Lenis + GSAP smooth-scroll bootstrap with graceful fallback.
// ----------------------------------------------------------------------------

export function initLenisGsap() {
  const out = { lenis: null, gsap: window.gsap || null, ScrollTrigger: window.ScrollTrigger || null };
  try {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (gsap && ST) { gsap.registerPlugin(ST); out.gsap = gsap; out.ScrollTrigger = ST; }
    if (window.Lenis) {
      out.lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
      if (gsap) {
        out.lenis.on('scroll', () => ST && ST.update());
        gsap.ticker.add((time) => out.lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { out.lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }
  } catch (e) {
    console.warn('[showcase_core] Lenis/GSAP unavailable, falling back to native scroll:', e?.message);
  }
  return out;
}
