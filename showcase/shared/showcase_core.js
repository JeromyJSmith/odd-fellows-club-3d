// ============================================================================
// IMAGINARIUM · 1543 Pearl St — Showcase Core (shared engine for all styles)
// ES module. Imports 'three' via the page importmap (-> ./vendor/three.module.js)
// and GLTFLoader from ../vendor/jsm/loaders/GLTFLoader.js.
// LICENSE FIREWALL: sculta is ONLY ever used as an external CLI at build time;
// nothing here bundles or shells out to ./bin/sculta. fold-line-source untouched.
// ============================================================================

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

/** 2D sculta-drawn blueprint SVG URL, e.g. blueprintUrl('grand_hall_blueprint.svg') */
export function blueprintUrl(name) {
  return new URL('../blueprints/' + String(name).replace(/^\.\//, ''), import.meta.url).href;
}

/** Interactive Designer (scenes/viewer/index.html locally, ../index.html on hosted dist-pages). */
export function designerUrl() {
  return IS_HOSTED
    ? new URL('../../index.html', import.meta.url).href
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

// Glossy sky-blue glazing shared by every glass surface.
function makeGlassMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x9fc8e8, metalness: 0.1, roughness: 0.08,
    transmission: 0.55, thickness: 0.05, transparent: true, opacity: 0.85,
    envMapIntensity: 1.2, side: THREE.DoubleSide,
  });
}

// Name-pattern -> material recipe for the photo-forensic pass.
const MAT_RULES = [
  { re: /pediment.*plaque|iof_plaque/i, kind: 'plaque' },
  { re: /crest/i, kind: 'crest' },
  { re: /cornice|frieze|dentil/i, kind: 'cornice' },
  { re: /blade_sign_panel/i, kind: 'bladeSign' },
  { re: /fascia|sign_strip/i, kind: 'fascia' },
  { re: /brick|parapet|pier|pilaster|annex_ne_brick|belt_course|water_table|stone_/i, kind: 'brick' },
  { re: /stained|sg_glass/i, kind: 'stained' },
  { re: /checker/i, kind: 'checker' },
  { re: /floor|hardwood|oak|walnut/i, kind: 'hardwood' },
  { re: /glass|window|pane|glazing|transom/i, kind: 'glass' },
];

let _stainedIdx = 0;
function recipeMaterial(kind) {
  switch (kind) {
    case 'brick':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.brick.map), bumpMap: loadTex(TEX.brick.bump, { srgb: false }),
        bumpScale: 0.6, roughness: 0.92, metalness: 0.0,
      });
    case 'plaque':
    case 'crest':
    case 'cornice':
    case 'fascia':
    case 'bladeSign': {
      const t = TEX[kind === 'bladeSign' ? 'bladeSign' : kind];
      return new THREE.MeshStandardMaterial({
        map: loadTex(t.map),
        bumpMap: t.bump ? loadTex(t.bump, { srgb: false }) : null,
        bumpScale: t.bump ? 0.4 : 0, roughness: 0.7, metalness: 0.05,
      });
    }
    case 'stained': {
      const name = TEX.stained[_stainedIdx++ % TEX.stained.length];
      return new THREE.MeshStandardMaterial({
        map: loadTex(name), emissive: 0x223344, emissiveIntensity: 0.25,
        emissiveMap: loadTex(name), roughness: 0.4, side: THREE.DoubleSide,
      });
    }
    case 'checker':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.checker, { repeat: [4, 4] }), roughness: 0.35, metalness: 0.05,
      });
    case 'hardwood':
      return new THREE.MeshStandardMaterial({
        map: loadTex(TEX.hardwood, { repeat: [6, 6] }), roughness: 0.45, metalness: 0.0,
      });
    case 'glass':
      return makeGlassMaterial();
    default:
      return null;
  }
}

// ----------------------------------------------------------------------------
// Building assembly
// ----------------------------------------------------------------------------

const NESTED = [
  // [key, rel path under project root, position, rotY]
  ['billiards', 'models/billiards/billiards_room.glb', [0, 4.30, 11.355], 0],
  ['skyLounge', 'models/sky_lounge/sky_lounge.glb', [0, 8.15, 8.185], 0],
  ['shell', 'models/main_lodge_hall/shell.glb', [2.435, 4.30, -7.00], -Math.PI / 2],
  ['staircase', 'models/interiors/wrap_staircase.glb', [0, 0, 0], 0],
  ['baths', 'models/interiors/floor2_west_bathrooms.glb', [0, 0, 0], 0],
  ['kitchen', 'models/interiors/floor3_west_kitchen_rooms.glb', [0, 0, 0], 0],
];

// Inner-pane duplicates already glazed by the exterior shell — hidden by default.
const DEFAULT_HIDE_INNER_PANES = [/^chamfer_(rear|stage)_glass$/i, /^borrowed_window_glass$/i];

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
  for (const [, rel] of NESTED) jobs.push(loader.loadAsync(modelUrl(rel)));
  const results = await Promise.all(jobs);

  const exterior = results[0].scene;
  exterior.name = 'exterior';
  root.add(exterior);

  const parts = {};
  NESTED.forEach(([key, , pos, rotY], i) => {
    const g = results[i + 1].scene;
    g.name = key;
    g.position.fromArray(pos);
    g.rotation.y = rotY;
    root.add(g);
    parts[key] = g;
  });

  // --- recentre: building footprint centered on origin, sidewalk at Y=0 ------
  const box = new THREE.Box3().setFromObject(root);
  const center = box.getCenter(new THREE.Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= box.min.y; // sidewalk plane -> Y=0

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
  const applyForensics = (obj, isExterior) => {
    obj.traverse((n) => {
      if (!n.isMesh) return;
      const nm = n.name || (n.material && n.material.name) || '';
      if (!isExterior && hideRe.some((re) => re.test(nm))) { n.visible = false; return; }
      if (opts.textures === false || !n.material) return;
      const srcName = n.material.name || nm;
      for (const rule of MAT_RULES) {
        if (rule.re.test(srcName)) {
          const mat = recipeMaterial(rule.kind);
          if (mat) {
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
  ['flat-to-3d', 'Flat-to-3D', 'flat-to-3d/'],
  ['ferrow', 'Ferrow', 'ferrow/'],
  ['aerix', 'AERIX', 'aerix/'],
  ['kelingking', 'Kelingking', 'kelingking/'],
  ['veloce', 'Veloce', 'veloce/'],
  ['lintel', 'Lintel', 'lintel/'],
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
    'display:flex', 'gap:2px', 'align-items:center',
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