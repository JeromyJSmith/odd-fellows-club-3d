// Movable furniture: pieces, collision, selection, measuring, saved layouts.
// Room metres: x, y, z up. three.js: x, z, -y.
import * as THREE from 'three';
import { file } from './files.js';
const $ = s => document.querySelector(s), D = Math.PI / 180;
export const feet = m => { const i = Math.round(m / .0254); return `${Math.floor(i / 12)}\u2032 ${i % 12}\u2033`; };
const FABRICS = { velvet_blue: 'Blue velvet', velvet_wine: 'Wine velvet', velvet_green: 'Green velvet', velvet_olive: 'Olive velvet', velvet_rust: 'Rust velvet', velvet_red: 'Red velvet', velvet_blush: 'Blush velvet', velvet_rose: 'Rose velvet', leather_tan: 'Tan leather', leather_black: 'Black leather' };
const SWATCH = { velvet_blue: '#2746a8', velvet_wine: '#7d1530', velvet_green: '#1f5b3c', velvet_olive: '#767033', velvet_rust: '#b4582a', velvet_red: '#96181b', velvet_blush: '#b5655c', velvet_rose: '#8c3038', leather_tan: '#a5673c', leather_black: '#1f1b1a' };
// Starting ideas. Each entry: kind, which one (0-based), x, y, turn in degrees. Extra numbers past the last piece are copies.
const side = s => [['sofa', s > 0 ? 0 : 3, -.55, s * 4.19, 180], ['lamp', s > 0 ? 0 : 3, -1.74, s * 4.22, 0], ['highboy', s > 0 ? 6 : 7, 1.2, s * 3.9, 0]];
// Ballroom base. Sofas, lamps, coffee tables and the bar stay put; the other uses only move light pieces.
const EVERYDAY = [...side(1), ...side(-1), ['coffee', 0, -1.75, 2.9, 0], ['coffee', 1, -1.75, -2.9, 0], ['ottoman', 0, -2.35, 1.95, 0], ['ottoman', 1, -1.15, 1.95, 0], ['ottoman', 2, -2.35, -1.95, 0], ['ottoman', 3, -1.15, -1.95, 0]];
const TUCK = [['ottoman', 0, -2.95, 3.2, 0], ['ottoman', 1, -.55, 3.2, 0], ['ottoman', 2, -2.95, -3.2, 0], ['ottoman', 3, -.55, -3.2, 0]];
const IDEAS = {
  pool: {'Pool night': {note: 'The velvet comes off and the three real tables are ready to play. The stools move to the walls, so there is room to swing a cue.', drop: ['velvet'], set: [['stool', 2, -4.48, 2.9, 0], ['stool', 1, -3.28, 3, 0], ['stool', 4, -1.44, 2.9, 0], ['stool', 6, -0.92, 3, 0], ['stool', 3, -0.4, 3, 0], ['stool', 5, 0.12, 3, 0], ['stool', 8, 2.96, 3, 0], ['stool', 10, 4.12, 3, 0], ['stool', 0, -4.28, -3, 0], ['stool', 7, -2.88, -3, 0], ['stool', 9, -0.8, -3, 0], ['stool', 11, 0.6, -3, 0], ['stool', 12, 2.76, -3, 0]]}},
  closets: {},
  hall: {
    'Everyday': { note: 'The base setup. Sofas line both walls around a coffee table and two ottomans, with the middle open.', set: EVERYDAY },
    'Cocktail party': { from: 'Everyday', crowd: 'mingle', tag: 'cocktails', note: 'Four standing tables come out onto the floor and the ottomans tuck in by the sofas. Guests stand and talk with a drink.', set: [...EVERYDAY, ...TUCK, ...[[-3.4, 1.3], [-3.4, -1.3], [-1.4, 1.2], [-1.4, -1.2]].map(([x, y], i) => ['highboy', 8 + i, x, y, 0])] },
    'Dance party': { from: 'Everyday', crowd: 'dance', tag: 'dance', note: 'The ottomans tuck in by the sofas to open up the floor, about 15 by 15 feet in front of the stage.', set: [...EVERYDAY, ...TUCK] },
    'Show night': { from: 'Everyday', crowd: 'show', tag: 'show', note: 'About 24 seats: ottomans in front, six high tables with three stools each behind, and an aisle down the middle to the stage.', set: [...EVERYDAY, ...[1, -1].flatMap((s, j) => [
      ['ottoman', j * 2, -3.75, s * .8, 0], ['ottoman', j * 2 + 1, -3.75, s * 1.5, 0], ['coffee', j, -3.2, s * 2.95, 0], ['highboy', 8 + j, -1.85, s * 1.25, 0], ['highboy', 10 + j, -1.85, s * 2.9, 0],
      ...[[-1.85, 1.25, 50, [0, 1, 4]], [-1.85, 2.9, 48, [6, 7, 8]], [1.2, 3.9, 48, [9, 10, 11]]].flatMap(([x, y, a, n]) => [-a, 0, a].map((q, k) => ['stool', n[k] < 6 ? [n, [2, 3, 5]][j][k] : n[k] + j * 6, x + .69 * Math.cos(q * D), s * (y + .69 * Math.sin(q * D)), 0]))])] },
    Dinner: { crowd: 'dine', tag: 'dinner', rent: true, drop: ['coffee', 'ottoman', 'highboy0', 'highboy1'], note: 'Six round tables of six, 36 seats. The tables and chairs are rented and brought in. Coffee tables, ottomans and two standing tables go into storage.', set: [...EVERYDAY.filter(v => !/coffee|ottoman/.test(v[0])), ...[[-3.4, 1.9, 30], [-3.4, -1.9, -30], [-1.45, 2.2, 15], [-1.45, -2.2, -15], [4.6, 1.9, 15], [4.6, -1.9, -15]].flatMap(([x, y, o], t) => [['etable', t, x, y, 0], ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * 60 + o; return ['echair', t * 6 + i, x + .95 * Math.cos(a * D), y + .95 * Math.sin(a * D), a + 90]; })])] },
    Ceremony: { crowd: 'watch', tag: 'ceremony', rent: true, drop: ['coffee', 'ottoman'], note: 'Forty rented chairs in four rows facing the stage, with an aisle down the middle. For a wedding, a talk or a lodge meeting.', set: [...EVERYDAY.filter(v => !/coffee|ottoman/.test(v[0])), ...[-3.75, -2.9, -2.05, -1.2].flatMap((x, r) => [1, -1].flatMap((s, j) => [0, 1, 2, 3, 4].map(i => ['echair', r * 10 + j * 5 + i, x, s * (.8 + i * .55), 90])))] },
  },
  sky: {
    'Open middle': { note: 'Tables and poufs move to the seating, so there is a clear path from the windows to the plant wall.', set: [['drum', 0, 5.15, -2.35, 0], ['drum', 1, 1.95, -.55, 0], ['drum', 2, 5.15, 2.05, 0],
      ['pouf', 0, 5.2, -3.35, 0], ['pouf', 1, 5.2, -1.35, 0], ['pouf', 2, 1.85, -1.55, 0], ['pouf', 3, 1.85, -3.65, 0], ['pouf', 4, 1.85, .45, 0], ['pouf', 5, 1.85, -2.6, 0], ['pouf', 6, 5.2, 3.05, 0], ['pouf', 7, 5.2, 1.05, 0], ['pouf', 8, 5.2, -.15, 0]] },
  },
  rebekah: {'Open floor': {note: 'One sofa stands along the east wall and one under the windows, so most of the big rug is free for dancing or a small show.', set: [['sofa', 0, 3.05, -0.55, -90], ['sofa', 1, 0.55, -2.65, 0], ['coffee', 0, 2, -0.55, 90], ['lamp', 0, 3.2, 1, 0], ['lamp', 1, 1.95, -2.8, 0]]}},
};
const store = { get: k => { try { return JSON.parse(localStorage.getItem('velvet-lodge-' + k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('velvet-lodge-' + k, JSON.stringify(v)); return true; } catch { return false; } } };

export function layouts({ scene, cam, canvas, S, rooms, material, tex, toast, onChange, onName = () => {} }) {
  const over = new THREE.Group(); over.visible = false; scene.add(over);
  const flat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthTest: false, side: THREE.DoubleSide, toneMapped: false });
  const BRASS = new THREE.Color(3.2, 1.9, .6), RED = new THREE.Color(4, .25, .15), frame = new THREE.Mesh(new THREE.BufferGeometry(), flat(BRASS)); frame.renderOrder = 20; frame.material.depthTest = true; over.add(frame);
  const rulers = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), flat(BRASS)); m.renderOrder = 21; over.add(m); const e = document.createElement('output'); $('#gaps').append(e); return { m, e }; });
  let own = null; const now0 = () => own || R;
  let R = null, sel = null, hist = [], drag = null, name = 'As designed';
  const lv = p => R.nav[p.level], K = p => R.base[p.level];

  // ------------------------------------------------ room setup
  function attach(room, group) {      // called once per loaded room
    if (R) R.lname = name; name = 'As designed'; hist = [];
    const src = room.meta.pieces.map(p => ({ ...p, meshes: [] }));
    const found = []; group.traverse(o => { if (o.isMesh) { const m = (o.name + ' ' + o.parent.name).match(/_[BV]_p(\d+)/); if (m) found.push([+m[1], o]); } });
    for (const [i, o] of found) { o.userData.V = /_V_p/.test(o.name + o.parent.name); src[i].meshes.push(o); }
    for (const [, o] of found) o.removeFromParent();
    const count = {}; src.forEach(p => { p.n = count[p.kind] = (count[p.kind] ?? -1) + 1; });
    const n = room.nav.main, reach = {}; for (const k in room.nav) { const g = room.nav[k]; reach[k] = { b: g.b.slice(), c: g.c.slice(), s: flood(g, k) }; }
    Object.assign(room, { src, base: reach, items: [], holder: new THREE.Group() }); group.add(room.holder);
    // light mask: 1 = furnished light, 0 = light with the furniture taken away. Red: main floor, green: gallery.
    const c = .1, x0 = n.x0 - .5, y0 = -8.6, w = Math.ceil((n.nx * n.cell + 1) / c), h = Math.ceil((n.y0 + n.ny * n.cell + .5 - y0) / c), d = new Uint8Array(w * h * 4).fill(255);
    room.mask = { c, x0, y0, w, h, d, t: new THREE.DataTexture(d, w, h) }; room.mask.t.minFilter = room.mask.t.magFilter = THREE.LinearFilter; room.mask.t.needsUpdate = true;
    room.uMask.value = room.mask.t; room.uBox.value.set(x0, y0, w * c, h * c);
    R = room; put(home());
  }
  // Floor that furniture can stand on: connected to where visitors walk.
  function flood(g, level) {
    const out = new Uint8Array(g.s.length).fill(1), q = []; let best = -1, bd = 1e9; const cx = level === 'gallery' ? 0 : g.x0 + g.nx * g.cell / 2, cy = level === 'gallery' ? -7.3 : 0;
    for (let i = 0; i < g.nx; i++) for (let j = 0; j < g.ny; j++) { const k = i * g.ny + j; if (g.s[k]) continue; const d = Math.hypot(g.x0 + i * g.cell - cx, g.y0 + j * g.cell - cy); if (d < bd) { bd = d; best = k; } }
    q.push(best); out[best] = 0; while (q.length) { const k = q.pop(), i = Math.floor(k / g.ny), j = k % g.ny; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + a, J = j + b, m = I * g.ny + J; if (I < 0 || J < 0 || I >= g.nx || J >= g.ny || !out[m] || g.s[m] || Math.abs(g.h[m] - g.h[k]) > 52) continue; out[m] = 0; q.push(m); } }
    return out;
  }
  const home = () => R.src.map((p, s) => ({ s, x: p.x, y: p.y, r: 0 })).filter(i => !R.src[i.s].stored);
  // Rented tables and chairs are fetched the first time an event asks for them. Their numbers come after the room's own pieces.
  const rent = room => room.rent ??= room.crowd.rentals(room).then(L => { for (const p of L) room.src.push({ ...p, n: 0 }); }).catch(e => { room.rent = null; throw e; });
  const isHome = it => { const p = R.src[it.s]; return !it.copy && !p.stored && Math.abs(it.x - p.x) < .004 && Math.abs(it.y - p.y) < .004 && Math.abs(Math.sin(it.r / 2)) < .004; };
  const key = () => R.id === 'rebekah' ? 'rebekah2' : R.id;      // the room was refurnished: older saved layouts no longer fit
  const pack = () => R.items.map(i => [i.s, +i.x.toFixed(3), +i.y.toFixed(3), Math.round(i.r / D * 10) / 10, ...(i.c ? [i.c] : [])]);
  const unpack = a => Array.isArray(a) ? a.filter(v => Array.isArray(v) && R.src[v[0]] && [v[1], v[2], v[3]].every(Number.isFinite)).slice(0, 300).map(v => ({ s: v[0], x: v[1], y: v[2], r: v[3] * D, c: FABRICS[v[4]] ? v[4] : undefined })) : home();
  const pristine = () => R.items.length === R.src.filter(p => !p.stored).length && R.items.every(i => isHome(i) && !i.c);

  // ------------------------------------------------ building pieces
  function build(it) {
    const p = R.src[it.s], g = new THREE.Group(), inner = new THREE.Group(); inner.position.set(-p.x, -p.z, p.y); g.add(inner);
    for (const o of p.meshes) { const m = new THREE.Mesh(o.geometry, o.material); m.renderOrder = o.renderOrder; m.userData = o.userData; inner.add(m); }
    it.g = g; it.p = p; g.userData.it = it; R.holder.add(g);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), shadow(p)); sh.scale.set(p.w + 1.2, 1, p.d + 1.2); sh.position.y = .024; sh.renderOrder = 1; it.sh = sh; g.add(sh);
    if (/lamp|mtable/.test(p.kind)) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2), glow()); gl.position.y = .026; gl.renderOrder = 1; it.gl = gl; g.add(gl); }
    if (it.c) paint(it, it.c); pose(it);
  }
  const soft = (w, h, f) => { const d = new Uint8Array(w * h * 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { d[(j * w + i) * 4] = d[(j * w + i) * 4 + 1] = d[(j * w + i) * 4 + 2] = 255; d[(j * w + i) * 4 + 3] = 255 * f(i, j); } const t = new THREE.DataTexture(d, w, h); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  function shadow(p) {                // soft contact shadow from the real footprint
    if (p.shade) return p.shade; const n = 64, W = p.w + 1.2, H = p.d + 1.2; let a = new Float32Array(n * n);
    for (let k = 0; k < p.fp.length; k += 2) { const i = Math.round((p.fp[k] * .05 / W + .5) * n - .5), j = Math.round((.5 + p.fp[k + 1] * .05 / H) * n - .5), rx = Math.ceil(.03 / W * n), ry = Math.ceil(.03 / H * n); for (let u = -rx; u <= rx; u++) for (let v = -ry; v <= ry; v++) if (i + u >= 0 && j + v >= 0 && i + u < n && j + v < n) a[(j + v) * n + i + u] = 1; }
    const blur = (rx, ry) => { for (const [r, sx, sy] of [[rx, 1, 0], [ry, 0, 1]]) { const b = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let s = 0; for (let k = -r; k <= r; k++) { const I = i + k * sx, J = j + k * sy; if (I >= 0 && J >= 0 && I < n && J < n) s += a[J * n + I]; } b[j * n + i] = s / (2 * r + 1); } a = b; } };
    for (let k = 0; k < 3; k++) blur(Math.max(1, Math.round(.10 / W * n)), Math.max(1, Math.round(.10 / H * n)));
    return p.shade = new THREE.MeshBasicMaterial({ color: 0, map: soft(n, n, (i, j) => Math.min(1, a[j * n + i] * 1.1) * .78), transparent: true, depthWrite: false });
  }
  let glowM; const glow = () => glowM ??= new THREE.MeshBasicMaterial({ color: new THREE.Color(.34, .13, .035), map: soft(64, 64, (i, j) => { const r = Math.hypot(i - 31.5, j - 31.5) / 32; return r < 1 ? (1 - r) ** 2 : 0; }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  async function paint(it, c) {
    const id = R.id, room = R; it.c = c;
    for (const m of it.g.children[0].children) if (it.p.fab.includes(m.material.name) || m.userData.fab) { m.userData = { ...m.userData, fab: true }; const gr = m.userData.V ? 'V' : 'B'; const k = gr + c; room.mats[k] ??= material(c, gr, room.meta, room.env, id, room); const mt = await room.mats[k]; if (it.c === c) m.material = mt; }
  }
  const ground = (p, x, y) => { const n = lv(p), i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return i < 0 || j < 0 || i >= n.nx || j >= n.ny ? 0 : n.h[i * n.ny + j] * .005; };
  function pose(it) {
    const p = it.p, still = isHome(it), z = still ? p.z : lv(p).z + ground(p, it.x, it.y); it.g.position.set(it.x, z, -it.y); it.g.rotation.y = it.r; it.sh.visible = !still; if (it.gl) it.gl.visible = !still; it.z = z;
  }
  function put(list) { for (const i of R.items) i.g.removeFromParent(); const seen = new Set(); R.items = list.map(i => { const c = seen.has(i.s); seen.add(i.s); return { ...i, copy: c }; }); R.items.forEach(build); sel = null; over.visible = false; settle(); }

  // ------------------------------------------------ floor occupancy
  const cells = (it, list, f) => { const n = lv(it.p), c = Math.cos(it.r), s = Math.sin(it.r); for (let k = 0; k < list.length; k += 2) { const a = list[k] * .05, b = list[k + 1] * .05, i = Math.floor((it.x + a * c - b * s - n.x0) / n.cell), j = Math.floor((it.y + a * s + b * c - n.y0) / n.cell); f(i < 0 || j < 0 || i >= n.nx || j >= n.ny ? -1 : i * n.ny + j, i, j); } };
  const disc = r => { const o = [], k = Math.round(r / .05); for (let a = -k; a <= k; a++) for (let b = -k; b <= k; b++) if (a * a + b * b <= k * k) o.push([a, b]); return o; }, BODY = disc(.22), LENS = disc(.12);
  function settle() {                 // rebuild walking grid, light mask and shadows after any change
    for (const l in R.nav) { const n = R.nav[l], b = R.base[l]; n.b.set(b.b); n.c.set(b.c); }
    for (const it of R.items) { const n = lv(it.p); for (const [list, grid, br] of [[it.p.fp, n.b, BODY], [it.p.cp, n.c, LENS]]) { const seen = new Set(); cells(it, list, (k, i, j) => { if (k < 0 || seen.has(k)) return; seen.add(k); for (const [a, b] of br) { const I = i + a, J = j + b; if (I >= 0 && J >= 0 && I < n.nx && J < n.ny) grid[I * n.ny + J] = 1; } }); } }
    R.event = IDEAS[R.id]?.[(R === now0() ? name : R.lname || '').replace(' (edited)', '')]?.crowd || null; R.crowd?.settle(R, isHome);           // the people follow their seats, and the walker goes round them
    const m = R.mask, moved = [], kept = new Set(R.items.filter(isHome).map(i => i.s)); R.src.forEach((p, s) => { if (!kept.has(s) && !p.stored) moved.push(p); });
    m.d.fill(255); for (const p of moved) { const ch = p.level === 'gallery' ? 1 : 0, core = /lamp|mtable/.test(p.kind) ? .9 : .30, fade = /lamp|mtable/.test(p.kind) ? 1 : .45; for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) { const dx = Math.max(0, Math.abs(m.x0 + (i + .5) * m.c - p.x) - p.w / 2), dy = Math.max(0, Math.abs(m.y0 + (j + .5) * m.c - p.y) - p.d / 2), t = Math.min(1, Math.max(0, (Math.hypot(dx, dy) - core) / fade)), k = (j * m.w + i) * 4 + ch; m.d[k] = Math.min(m.d[k], 255 * t * t * (3 - 2 * t)); } }
    m.t.needsUpdate = true; if (moved.length) emptyLight(R); onChange(R);
  }
  function emptyLight(room) { room.lm0 ??= tex(file(`${room.id}_lm_A0.jpg`), true, 1, 1).then(t => { room.uLM0.value = t; room.uHas0.value = 1; }).catch(() => console.warn('Unfurnished light layer unavailable')); }
  function others(it) { const n = lv(it.p), o = K(it.p).s.slice(); for (const x of R.items) if (x !== it && x.p.level === it.p.level) cells(x, x.p.fp, k => { if (k >= 0) o[k] = 1; }); return { o, n }; }
  function blocked(it, G, x = it.x, y = it.y, r = it.r) { const z = ground(it.p, x, y) / .005; let c = 0; cells({ p: it.p, x, y, r }, it.p.fp, k => { if (k < 0 || G.o[k] || Math.abs(G.n.h[k] - z) > 14) c++; }); return c; }

  // ------------------------------------------------ selection and measuring
  function select(it) { sel = it; over.visible = !!it; if (it) { const p = it.p, w = p.w / 2 + .07, d = p.d / 2 + .07, t = .035, s = new THREE.Shape([[-w, -d], [w, -d], [w, d], [-w, d]].map(v => new THREE.Vector2(...v))); s.holes.push(new THREE.Path([[-w + t, -d + t], [-w + t, d - t], [w - t, d - t], [w - t, -d + t]].map(v => new THREE.Vector2(...v)))); frame.geometry.dispose(); frame.geometry = new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2); measure(); } panel(); }
  let gaps = [];
  function measure(bad) {
    if (!sel) return; const it = sel, { o, n } = drag?.G || others(it), y3 = it.z + .04; frame.position.set(it.x, y3, -it.y); frame.rotation.y = it.r; frame.material.color.copy(bad ? RED : BRASS);
    const ext = [new Map(), new Map(), new Map(), new Map()]; cells(it, it.p.fp, (k, i, j) => { if (k < 0) return; const e = (m, key, v, s) => { if (!m.has(key) || s * v > s * m.get(key)) m.set(key, v); }; e(ext[0], j, i, 1); e(ext[1], j, i, -1); e(ext[2], i, j, 1); e(ext[3], i, j, -1); });
    gaps = rulers.map((u, q) => { let best = 80, at = null; for (const [line, edge] of ext[q]) for (let s = 1; s < best; s++) { const i = q < 2 ? edge + (q ? -s : s) : line, j = q < 2 ? line : edge + (q === 3 ? -s : s), k = i * n.ny + j; if (i < 0 || j < 0 || i >= n.nx || j >= n.ny || o[k]) { best = s; at = [line, edge]; break; } }
      const gap = (best - 1) * n.cell, on = at && gap > .12; u.m.visible = on; u.on = on; if (!on) return null;
      const mid = at[1] + .5 + (q % 2 ? -best / 2 : best / 2), X = n.x0 + (q < 2 ? mid : at[0] + .5) * n.cell, Y = n.y0 + (q < 2 ? at[0] + .5 : mid) * n.cell, tight = gap < .914; u.m.position.set(X, y3, -Y); u.m.scale.set(q < 2 ? gap : .03, 1, q < 2 ? .03 : gap); u.m.material.color.copy(tight ? RED : BRASS); u.at = u.m.position.clone(); u.e.textContent = feet(gap); u.e.className = tight ? 'tight' : ''; return gap; });
    const real = gaps.filter(g => g), min = Math.min(...real), e = $('#gapnote'); if (e) { e.textContent = !real.length ? 'Nothing within 13 feet.' : min < .914 ? `Tightest gap ${feet(min)}. Under 3 feet is a squeeze.` : `Tightest gap ${feet(min)}.`; e.className = min < .914 ? 'tight' : ''; }
  }
  const V = new THREE.Vector3();
  function draw() { for (const u of rulers) { let on = S.arrange && sel && u.on; if (on) { V.copy(u.at).project(cam); on = V.z < 1 && Math.abs(V.x) < 1 && Math.abs(V.y) < 1; if (on) u.e.style.transform = `translate(${((V.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - V.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-50%)`; } u.e.hidden = !on; } }

  // ------------------------------------------------ changes
  const mark = () => { hist.push([name, pack()]); if (hist.length > 60) hist.shift(); };
  const saveNow = () => { const o = store.get('now') || {}; o[key()] = pristine() ? null : { name, set: pack() }; store.set('now', o); };
  const done = () => { settle(); saveNow(); measure(); panel(); };
  const edited = () => { if (!name.endsWith('(edited)')) name += ' (edited)'; };
  function turn(deg) {                // shifts the piece up to 0.6 m if it needs space to turn
    if (!sel) return; const G = others(sel), r = sel.r + deg * D, now = blocked(sel, G); let at = null;
    for (let d = 0; d <= .6 && !at; d += .05) for (let a = 0; a < 6.28; a += d ? .39 : 7) { const x = sel.x + d * Math.cos(a), y = sel.y + d * Math.sin(a); if (blocked(sel, G, x, y, r) <= now) { at = [x, y]; break; } }
    if (!at) return toast('No room to turn it here'); mark(); edited(); [sel.x, sel.y] = at; sel.r = r; pose(sel); done();
  }
  function nudge(dx, dy) { if (!sel) return; const G = others(sel); if (blocked(sel, G, sel.x + dx, sel.y + dy) > blocked(sel, G)) return; mark(); edited(); sel.x += dx; sel.y += dy; pose(sel); done(); }
  function remove() { if (!sel) return; mark(); edited(); sel.g.removeFromParent(); R.items.splice(R.items.indexOf(sel), 1); select(null); done(); }
  function add(s, from, c) {
    const p = R.src[s], it = { s, x: from.x, y: from.y, r: from.r || 0, c, copy: R.items.some(i => i.s === s) }; it.p = p; const G = others(it); let spot = null;
    for (let r = 0; r < 9 && !spot; r += .15) for (let a = 0; a < 6.28; a += r ? Math.min(.8, .3 / r) : 7) { const x = from.x + r * Math.cos(a), y = from.y + r * Math.sin(a); if (!blocked(it, G, x, y)) { spot = [x, y]; break; } }
    if (!spot) return toast('No free floor for another one'); mark(); edited(); [it.x, it.y] = spot; R.items.push(it); build(it); select(it); done();
  }
  function idea(k) { const I = IDEAS[R.id][k], L = home().filter(i => { const p = R.src[i.s]; return p.level !== 'main' || !I.drop?.some(d => d === p.kind || d === p.kind + p.n); }), by = (kind, n) => { const s = R.src.findIndex(p => p.kind === kind && p.n === n); return s; };
    for (const [kind, n, x, y, r] of I.set) { const s = by(kind, n); const it = s >= 0 && L.find(i => i.s === s); if (it) Object.assign(it, { x, y, r: r * D }); else L.push({ s: by(kind, n % (R.src.filter(p => p.kind === kind).length)), x, y, r: r * D }); } return L; }
  function moves(k) {                 // what has to be carried to get from the base to layout k
    const from = IDEAS[R.id][k]?.from; if (!from) return ''; const A = idea(from), B = idea(k), kinds = [...new Set(B.map(b => R.src[b.s].kind))], carry = [], extra = []; let total = 0;
    const same = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < .02 && Math.abs(Math.sin((a.r - b.r) / 2)) < .01, say = (c, l) => `${c} ${l.toLowerCase()}${c > 1 ? 's' : ''}`;
    for (const kind of kinds) { const of = L => L.filter(i => R.src[i.s].kind === kind), a = of(A), b = of(B), l = R.src.find(p => p.kind === kind).label, more = Math.max(0, b.length - a.length), n = b.filter(q => !a.some(w => same(w, q))).length - more; if (n > 0) { carry.push(say(n, l)); total += n; } if (more) extra.push(say(more, l)); }
    return `${total} pieces to move from ${from}: ${carry.join(', ')}.${extra.length ? ` From storage: ${extra.join(', ')}.` : ''}`;
  }
  function load(k, list) { mark(); name = k; put(list); saveNow(); panel(); onName(R, k); }
  async function choose(k) { const room = R; if (IDEAS[room.id][k]?.rent) { try { await rent(room); } catch { return toast('The rental tables did not load. Try again'); } if (R !== room) return; } load(k, k === 'As designed' ? home() : idea(k)); }
  function undo() { const h = hist.pop(); if (!h) return; name = h[0]; put(unpack(h[1])); saveNow(); select(null); }

  // ------------------------------------------------ pointer: returns true when it takes the gesture
  const ray = new THREE.Raycaster(), P2 = new THREE.Vector2(), box = new THREE.Box3(), hitP = new THREE.Vector3(), plane = new THREE.Plane(), inv = new THREE.Matrix4(), rr = new THREE.Ray();
  const aim = e => { P2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(P2, cam); };
  function pick(e) { aim(e); let b = null, bd = 1e9; for (const it of R.items) { if (S.level !== it.p.level) continue; it.g.updateMatrixWorld(); inv.copy(it.g.matrixWorld).invert(); rr.copy(ray.ray).applyMatrix4(inv); const p = it.p; box.min.set(-p.w / 2 - .04, 0, -p.d / 2 - .04); box.max.set(p.w / 2 + .04, p.h, p.d / 2 + .04); if (rr.intersectBox(box, hitP)) { const d = hitP.distanceTo(rr.origin); if (d < bd) { bd = d; b = it; } } } return b; }
  function down(e) { const it = pick(e); if (!it) return false; if (it !== sel) select(it); plane.set(new THREE.Vector3(0, 1, 0), -it.z); if (!ray.ray.intersectPlane(plane, hitP)) return true; drag = { it, ox: it.x - hitP.x, oy: it.y + hitP.z, G: others(it), from: [name, pack()], moved: false }; return true; }
  function move(e) {
    if (!drag) return; aim(e); if (!ray.ray.intersectPlane(plane, hitP)) return; const { it, G } = drag, x = hitP.x + drag.ox, y = -hitP.z + drag.oy, now = blocked(it, G), ok = (a, b) => blocked(it, G, a, b) <= now; let hit = false;
    const to = ok(x, y) ? [x, y] : slide(it, G, x, y, now); if (to[0] !== x || to[1] !== y) hit = true; if (Math.hypot(to[0] - it.x, to[1] - it.y) > .002) { drag.moved = true; [it.x, it.y] = to; pose(it); if (isHome(it)) it.sh.visible = true; } measure(hit);
  }
  function slide(it, G, x, y, now) { let a = it.x, b = it.y; const n = Math.max(1, Math.ceil(Math.hypot(x - a, y - b) / .04)), dx = (x - a) / n, dy = (y - b) / n; for (let i = 0; i < Math.min(n, 60); i++) { if (blocked(it, G, a + dx, b + dy) <= now) { a += dx; b += dy; } else if (dx && blocked(it, G, a + dx, b) <= now) a += dx; else if (dy && blocked(it, G, a, b + dy) <= now) b += dy; else break; } return [a, b]; }
  function up() { if (!drag) return; const d = drag; drag = null; if (d.moved) { hist.push(d.from); edited(); done(); } else measure(); }

  // ------------------------------------------------ panel
  const btn = (t, f, o = {}) => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { f(); b.isConnected && b.blur(); }; for (const k in o) k === 'class' ? b.className = o[k] : b.setAttribute(k, o[k]); return b; };
  const el = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k); return e; };
  function panel() {
    const box = $('#arrange'); if (!R || !S.arrange) return; const kinds = []; R.src.forEach((p, s) => { if (p.level === S.level && !kinds.some(k => k.kind === p.kind)) kinds.push({ kind: p.kind, label: p.label, s }); });
    const mine = (store.get('saved') || {})[key()] || {}, names = ['As designed', ...(S.level === 'main' ? Object.keys(IDEAS[R.id]) : [])], base = name.replace(' (edited)', '');
    const out = [];
    if (sel) { const p = sel.p, L = [el('h3', '', p.label), el('p', '', Object.assign(el('span'), { id: 'gapnote' })), el('div', 'row', btn('Turn left', () => turn(15)), btn('Turn right', () => turn(-15)), btn('Copy', () => add(sel.s, sel, sel.c)), btn('Remove', remove))];
      if (p.fab.length) { const cur = sel.c || p.fab[0]; L.push(el('div', 'swatches', ...Object.keys(FABRICS).filter(k => R.meta.specs[k]).map(k => { const b = btn('', () => { mark(); edited(); paint(sel, k); saveNow(); panel(); }, { 'aria-label': FABRICS[k], title: FABRICS[k], 'aria-pressed': k === cur }); b.style.setProperty('--c', SWATCH[k]); return b; }))); }
      out.push(el('section', 'picked', ...L));
    } else out.push(el('section', 'picked', el('h3', '', 'Move the furniture'), el('p', '', 'Drag any piece. Drag empty space to look around.')));
    const note = IDEAS[R.id][base]?.note;
    out.push(el('section', '', el('h3', '', 'Layouts'), el('div', 'row', ...names.map(k => btn(k, () => choose(k), { 'aria-pressed': name === k })), ...Object.keys(mine).map(k => btn(k, () => load(k, unpack(mine[k])), { 'aria-pressed': name === k }))), ...(note ? [el('p', '', note)] : []), ...(moves(base) ? [el('p', '', moves(base))] : []),
      el('div', 'row', btn('Undo', undo, hist.length ? {} : { disabled: '' }), btn('Save layout', save, pristine() ? { disabled: '' } : {}), btn('Copy link', share), ...(mine[base] ? [btn('Delete saved', () => { const a = store.get('saved'); delete a[key()][base]; store.set('saved', a); if (name === base) name += ' (edited)'; toast('Saved layout deleted'); panel(); })] : []))));
    out.push(el('section', '', el('h3', '', 'Add a piece'), el('div', 'row', ...kinds.map(k => btn(k.label, () => { const f = R.src.findIndex((p, s) => p.kind === k.kind && !R.items.some(i => i.s === s)); add(f >= 0 ? f : k.s, S.spot()); })))));
    const top = box.scrollTop; $('#arrange .in').replaceChildren(...out); box.scrollTop = top; measure();
  }
  function save() { const d = $('#save'), f = $('#savename'); f.value = name.replace(' (edited)', '').replace(/^As designed$/, '') || 'My layout'; if (IDEAS[R.id][f.value]) f.value = 'My ' + f.value.toLowerCase(); d.showModal(); f.select(); }
  $('#save form').addEventListener('submit', e => { e.preventDefault(); const k = $('#savename').value.trim().slice(0, 40); if (!k) return; if (k === 'As designed' || IDEAS[R.id][k]) { $('#saveerr').textContent = 'That name is taken by a built-in layout. Try another.'; return; } $('#saveerr').textContent = ''; const a = store.get('saved') || {}; (a[key()] ??= {})[k] = pack(); const ok = store.set('saved', a); $('#save').close(); if (ok) { name = k; saveNow(); } toast(ok ? 'Layout saved in this browser' : 'This browser blocked saving. Use Copy link instead'); panel(); });
  async function share() { const u = new URL(location.href); u.search = `?room=${S.place}&view=overview`; u.hash = 'layout=' + btoa(JSON.stringify([key(), name.replace(' (edited)', ''), pack()].map(x => typeof x === 'string' ? encodeURIComponent(x) : x))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); try { await navigator.clipboard.writeText(u.href); toast('Link copied'); } catch { prompt('Copy this link', u.href); } }
  function late(n, set) { const room = R, on = () => { const now = R, was = name; R = room; name = n; put(unpack(set)); if (now !== room) { room.lname = n; R = now; name = was; } }; if (Array.isArray(set) && set.some(v => v?.[0] >= room.src.length)) rent(room).then(on).catch(() => console.warn('The rental tables did not load')); else on(); }
  function restore() {                // a shared link wins over the last session
    try { const m = location.hash.match(/layout=([\w-]+)/); if (m) { const [id, n, set] = JSON.parse(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))); if (id === key()) { late(decodeURIComponent(n), set); return; } } } catch { console.warn('The layout link could not be read'); }
    const s = store.get('now')?.[key()]; if (s) late(s.name === 'Dance floor' ? 'Dance party' : s.name, s.set);
  }
  return { choose, events: id => IDEAS[id] || {}, get name() { return name; }, attach, restore, refresh(room) { const now = R; own = now; R = room; settle(); R = now; own = null; }, enter(room) { if (R === room) return; select(null); if (R) R.lname = name; R = room; hist = []; name = room.lname || 'As designed'; }, leave() { if (R) R.lname = name; }, open() { select(null); panel(); }, close() { select(null); }, panel, down, move, up, draw, turn, nudge, remove, undo, deselect: () => { if (!sel) return false; select(null); return true; }, get dragging() { return !!drag; }, get selected() { return sel; }, pristine, items: () => R.items, blocked: it => blocked(it, others(it)), load: choose, ideas: () => Object.keys(IDEAS[R.id]), moves, select, add };
}
