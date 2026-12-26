// The people in the rooms: guests, bartender and band. They load apart from the room, carry their own light and soft
// contact shadow, and show or hide together. Nothing of them is in the room's own light, floor plan or walking map.
import * as THREE from 'three';
import { file } from './files.js';
import { party } from './party.js';
import { players } from './players.js';
const ROOMS = ['hall', 'sky'];           // rooms that have a <room>_people.glb and .json (written by bake_people.py)
const LIFT = 1.3, FILL = [.016, .009, .008];      // people a touch brighter than the bake, so dark faces still read in the dim rooms
const KEY = 'velvet-lodge-people', TABLE = /^(bar|highboy|drum|coffee|cardtable|tsec)$/;

export function crowd({ gl, sure, material, refresh, music }) {
  const fest = party({ gl, sure, material, music }), stage = players(music);
  const undo = (g, data) => { const c = g.attributes.color, q = new Float32Array(c.count * 3); for (let i = 0; i < c.count; i++) for (let k = 0; k < 3; k++) { const v = c.getComponent(i, k); q[i * 3 + k] = (data.enc === 'sqrt' ? v * v : v) * LIFT + FILL[k] / data.vrange; } g.setAttribute('color', new THREE.BufferAttribute(q, 3)); return g; };
  const ask = new URLSearchParams(location.search).get('people'); let kept = null; try { kept = sessionStorage.getItem(KEY); } catch {}
  let on = ask !== null ? !/^(0|no|off|false)$/.test(ask) : kept !== '0'; const rooms = new Set();

  async function join(room) {            // called once per loaded room; also when people are first switched on
    rooms.add(room); if (!ROOMS.includes(room.id) || !on) return; room.folk ??= load(room); room.people = await room.folk.catch(e => { console.warn('The people did not load', e); room.folk = null; return null; }); if (room.people) refresh(room);
  }
  async function load(room) {
    const id = room.id, [data, g] = await Promise.all([sure(async () => { const a = await fetch(`./assets/${id}_people.json`); if (!a.ok) throw new Error(a.status); return a.json(); }), sure(() => gl.loadAsync(file(`${id}_people.glb`)))]);
    const meta = { ...room.meta, vrange: data.vrange, specs: { ...room.meta.specs, ...data.specs, people_all: { color: [1, 1, 1], rough: .5 } } }, mats = {}, dec = g => undo(g, data), special = n => data.specs[n]?.trans || data.specs[n]?.metal >= 1;
    const get = n => mats[n] ??= material(n, 'V', meta, room.env, id, room).then(m => { if (n === 'people_all') tinted(m, id); return m; });
    const shade = shadow(room), made = {}; g.scene.updateMatrixWorld(true);
    for (const top of [...g.scene.children]) {
      const [, what, who] = top.name.match(/_(who|shade)_(\w+)$/) || []; if (!who) continue; const meshes = []; top.traverse(o => o.isMesh && meshes.push(o)); const G = made[who] ??= new THREE.Group();
      if (what === 'shade') { for (const o of meshes) { const m = new THREE.Mesh(o.geometry, shade); m.renderOrder = 1; G.add(m); } continue; }
      const name = o => o.material.name.replace(/\.\d+$/, ''), cloth = meshes.filter(o => !special(name(o)));
      const one = data.band?.[who] && stage.make(who, data.band[who]); if (one) {      // the band moves, so its bodies get joints
        const say = L => L.map(o => [name(o), o.geometry.attributes.position.count]); one.add(join1(cloth.map(o => [dec(o.geometry), data.specs[name(o)] || { color: [.3, .2, .2], rough: .6 }])), say(cloth), await get('people_all'), 0);
        for (const o of meshes) if (special(name(o))) { const g = dec(o.geometry), a = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) { const s = g.attributes[k], b = new Float32Array(s.count * 3); for (let i = 0; i < s.count; i++) { b[i * 3] = s.getX(i); b[i * 3 + 1] = s.getY(i); b[i * 3 + 2] = s.getZ(i); } a.setAttribute(k, new THREE.BufferAttribute(b, 3)); } a.setAttribute('color', g.attributes.color); a.setIndex(g.index); one.add(a, say([o]), await get(name(o)), 0); }
        G.add(one.root); continue;
      }
      G.add(new THREE.Mesh(join1(cloth.map(o => [dec(o.geometry), data.specs[name(o)] || { color: [.3, .2, .2], rough: .6 }])), await get('people_all')));
      for (const o of meshes) if (special(name(o))) { const m = new THREE.Mesh(dec(o.geometry), await get(name(o))); if (m.material.transparent) m.renderOrder = 2; G.add(m); }
    }
    return data.people.filter(p => made[p.id]).map(p => {
      let seat = -1; if (p.kind) { let bd = .7; room.src.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (q.kind === p.kind && d < bd) { bd = d; seat = i; } }); }
      const off = new THREE.Group(), g = new THREE.Group(), q = room.src[seat]; off.add(made[p.id]); g.add(off); if (q) off.position.set(-q.x, -q.z, q.y); g.visible = false; if (p.kind && !q) console.warn('No seat for', p.id, p.kind); return { ...p, seat, g };
    });
  }
  // One mesh per person: cloth, skin and hair share a material, the colour and gloss travel with each point.
  function join1(list) {
    let n = 0, k = 0; for (const [g] of list) { n += g.attributes.position.count; k += g.index.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), T = new Float32Array(n * 4), I = new Uint32Array(k); let b = 0, j = 0;
    for (const [g, s] of list) { const p = g.attributes.position, r = g.attributes.normal, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const q = b + i; P.set([p.getX(i), p.getY(i), p.getZ(i)], q * 3); N.set([r.getX(i), r.getY(i), r.getZ(i)], q * 3); C.set([c.getX(i), c.getY(i), c.getZ(i)], q * 3); T.set([...s.color, s.rough ?? .6], q * 4); } for (let i = 0; i < g.index.count; i++) I[j++] = g.index.getX(i) + b; b += p.count; }
    const o = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', P, 3], ['normal', N, 3], ['color', C, 3], ['tint', T, 4]]) o.setAttribute(k, new THREE.BufferAttribute(a, s)); o.setIndex(new THREE.BufferAttribute(I, 1)); return o;
  }
  function tinted(m, id) {
    const f = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { f(sh, r); sh.vertexShader = 'attribute vec4 tint; varying vec4 vTint;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = tint;'); sh.fragmentShader = 'varying vec4 vTint;\n' + sh.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.rgb *= vTint.rgb;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vTint.a;'); };
    m.customProgramCacheKey = () => id + ',V,people';
  }
  const shadow = room => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -4, uniforms: { uCam: room.cut.uCam, uPl: room.cut.uPl, uN: room.cut.uN, uTop: room.cut.uTop }, vertexColors: true,
    vertexShader: 'uniform mat4 uCam; varying vec3 w; varying float a; void main() { vec4 v = modelViewMatrix * vec4( position, 1. ); w = ( uCam * v ).xyz; a = color.r; gl_Position = projectionMatrix * v; }',
    fragmentShader: 'uniform vec4 uPl[8]; uniform int uN; uniform float uTop; varying vec3 w; varying float a; void main() { if ( w.y > uTop ) discard; for ( int i = 0; i < 8; i ++ ) { if ( i >= uN ) break; if ( w.y > uPl[ i ].w && dot( w.xz, uPl[ i ].xy ) > uPl[ i ].z ) discard; } gl_FragColor = vec4( 0., 0., 0., a ); }' });

  // ------------------------------------------------ after every change of furniture: who can stay, where, and what the walker must go round
  const turn = (x, y, r) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
  function covers(it, x, y) { const p = it.p, f = p.cellSet ??= new Set(Array.from({ length: p.fp.length / 2 }, (_, i) => p.fp[i * 2] * 1000 + p.fp[i * 2 + 1])), [a, b] = turn(x - it.x, y - it.y, -it.r), i = Math.round(a / .05), j = Math.round(b / .05); for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) if (f.has((i + u) * 1000 + j + v)) return true; return false; }
  function table(items, x, y, own) { let b = null, bd = 1.9; for (const it of items) if (it !== own && TABLE.test(it.p.kind)) { const d = Math.max(0, Math.hypot(it.x - x, it.y - y) - (it.p.kind === 'bar' ? 1.2 : 0)); if (d < bd) { bd = d; b = it; } } return b && Math.atan2(b.y - y, b.x - x); }
  // A pillow gives way to whoever sits down on it.
  function pillows(room) { room.group.traverse(o => { const near = o.userData.near; if (near) o.visible = !room.people?.some(p => p.here && near.split(' ').includes(p.id) && !(o.parent?.parent?.userData.it?.copy)); }); }
  function settle(room, isHome) { guests(room, isHome); if (room.id === 'hall') pillows(room); if (room.id === 'hall') { fest.settle(room, room.event, on); if (room.event && on) fest.bring(room, (parts, data) => join1(parts.map(([g, s]) => [undo(g, data), s])), tinted).then(() => fest.settle(room, room.event, on)).catch(e => console.warn('The party guests did not load', e)); } }
  function guests(room, isHome) {
    if (!room.people) return; const seen = [], homes = room.src.map((p, s) => ({ s, p, x: p.x, y: p.y, r: 0 }));
    for (const p of [...room.people].sort((a, b) => (a.kind ? 1 : 0) - (b.kind ? 1 : 0) || (a.stand ? 1 : 0) - (b.stand ? 1 : 0))) {      // fixed places first, then seats, then people standing at a table
      const it = p.kind ? room.items.find(i => i.s === p.seat && !i.copy) : null, still = !it || isHome(it), q = room.src[p.seat]; let ok = on && (!p.kind || !!it), th = 0;
      if (it) { if (p.spin && !still) { const a = table(room.items, it.x, it.y, it), b = table(homes, q.x, q.y, homes[p.seat]); if (a !== null && b !== null) th = a - b - it.r; } p.g.rotation.y = th; it.g.add(p.g); } else if (!p.kind) room.group.add(p.g);
      const at = (x, y) => { if (!it) return [x, y]; const [a, b] = turn(x - q.x, y - q.y, it.r + th); return [it.x + a, it.y + b]; }, c = at(p.px, p.py), pts = p.feet.map(f => at(...f));
      if (p.stand) for (let a = 0; a < 6.28; a += .785) pts.push([c[0] + .17 * Math.cos(a), c[1] + .17 * Math.sin(a)]);
      if (ok) for (const o of room.items) if (o !== it && o.p.level === p.level && !(still && isHome(o)) && pts.some(f => covers(o, ...f))) { ok = false; break; }
      if (ok && !still) { const n = room.nav[p.level], s = room.base[p.level].s; ok = !pts.some(([x, y]) => { const i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return i < 0 || j < 0 || i >= n.nx || j >= n.ny || s[i * n.ny + j]; }); }
      if (ok) for (const o of seen) if (o.level === p.level && !(o.still && still) && [c, ...pts].some(f => Math.hypot(f[0] - o.c[0], f[1] - o.c[1]) < .36)) { ok = false; break; }
      p.g.visible = p.here = ok; if (!ok) continue; seen.push({ level: p.level, c, still });
      if (p.stand && !p.behind) { const n = room.nav[p.level]; for (const [grid, r] of [[n.b, .50], [n.c, .40]]) { const k = Math.ceil(r / n.cell), I = Math.floor((c[0] - n.x0) / n.cell), J = Math.floor((c[1] - n.y0) / n.cell); for (let a = -k; a <= k; a++) for (let b = -k; b <= k; b++) if (Math.hypot(a, b) * n.cell <= r && I + a >= 0 && J + b >= 0 && I + a < n.nx && J + b < n.ny) grid[(I + a) * n.ny + J + b] = 1; } }
    }
  }
  async function toggle(v = !on) { on = v; try { sessionStorage.setItem(KEY, on ? '1' : '0'); } catch {} for (const r of rooms) if (r.people) refresh(r); if (on) await Promise.all([...rooms].filter(r => !r.people).map(join)); return on; }
  // For the drawn floor plan: everybody out of the picture while f runs.
  function without(f) { const all = [...rooms].flatMap(r => r.people || []); for (const p of all) p.g.visible = false; for (const c of fest.list) c.body.visible = false; try { return f(); } finally { for (const p of all) p.g.visible = !!p.here; for (const c of fest.list) c.body.visible = true; } }
  return { fest, stage, rentals: room => fest.rentals(room, undo), join, settle, toggle, without, get on() { return on; } };
}
