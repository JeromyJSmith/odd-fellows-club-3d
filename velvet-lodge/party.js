// The party: sixteen guests with loose arms and legs, who dance, mingle, dine or watch, depending on the event.
// Nothing here is a recording. Every pose is worked out from the beat, so they stay with the music at any speed.
// Files are only fetched when an event needs them.
import * as THREE from 'three';
import { file, LITE } from './files.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const TREE = [['hips', null], ['spine', 'hips'], ['chest', 'spine'], ['neck', 'chest'], ['head', 'neck'], ...['R', 'L'].flatMap(k => [['clav' + k, 'chest'], ['arm' + k, 'clav' + k], ['fore' + k, 'arm' + k], ['hand' + k, 'fore' + k], ['thigh' + k, 'hips'], ['shin' + k, 'thigh' + k], ['foot' + k, 'shin' + k]])];
const ID = Object.fromEntries(TREE.map(([n], i) => [n, i])), SIDES = [['R', 1], ['L', -1]];
const X = V(1), Y = V(0, 1), Z = V(0, 0, 1);

// ------------------------------------------------ which bones carry which point
const nx = V(), near = (p, A) => { const d = (a, u, l) => nx.copy(p).sub(a).addScaledVector(u, -clamp(nx.dot(u), 0, l)).length(); return Math.min(d(A.a, A.u, A.e.distanceTo(A.a)), d(A.e, A.v, .46)); };      // how far a point is from the arm
function rig(geo, f) {
  const P = geo.attributes.position, n = P.count, I = new Uint8Array(n * 4), W = new Float32Array(n * 4), J = f.J, s = f.s, p = V(), q = V(), arm = SIDES.map(([k]) => { const a = V(...J['arm' + k]), e = V(...J['fore' + k]), w = V(...J['hand' + k]); return { k, a, e, w, u: e.clone().sub(a).normalize(), v: w.clone().sub(e).normalize() }; }), hip = J.hips[2];
  for (const A of arm) A.m = A.u.clone().add(A.v).normalize();
  const w = new Float32Array(TREE.length);
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(P, i); w.fill(0); let left = 1;
    for (const A of arm) {
      q.copy(p).sub(A.a); const t = q.dot(A.u); if (t < -.06) continue; const d = q.addScaledVector(A.u, -t).length(), a = sm(-.035 * s, .055 * s, t) * (t > .22 * s ? sm(.20 * s, .15 * s, near(p, A)) : sm(.125 * s, .085 * s, d)); if (a <= 0) continue;
      const fo = sm(-.045, .045, q.copy(p).sub(A.e).dot(A.m)), ha = sm(-.022, .014, q.copy(p).sub(A.w).dot(A.v)); w[ID['arm' + A.k]] = a * (1 - fo); w[ID['fore' + A.k]] = a * fo * (1 - ha); w[ID['hand' + A.k]] = a * fo * ha; left = 1 - a; break;
    }
    if (left > 0) {
      const z = (p.z - hip) / s, hz = z + .95 * clamp(p.y / s - .02, 0, .1), h = sm(.600, .665, hz), c = sm(.565, .505, z);
      if (z > .44) { const side = p.x > 0 ? 'R' : 'L', cl = c * sm(.06, .15, Math.abs(p.x) / s) * .7; w[ID.head] += left * h * (1 - c); w[ID.neck] += left * (1 - h) * (1 - c); w[ID['clav' + side]] += left * cl; w[ID.chest] += left * (c - cl); }
      else if (z > .02) { const ch = sm(.20, .36, z), hp = sm(.17, .05, z); w[ID.chest] += left * ch; w[ID.hips] += left * hp; w[ID.spine] += left * Math.max(0, 1 - ch - hp); }
      else {
        const th = sm(.02, -.13, z), r = f.skirt && z > -.44 ? sm(-.075 * s, .075 * s, p.x) : sm(-.02 * s, .02 * s, p.x); w[ID.hips] += left * (1 - th);
        for (const [k, sh] of [['R', r], ['L', 1 - r]]) { const kn = sm(.055, -.055, p.z - J['shin' + k][2]), an = sm(.035, -.015, p.z - J['foot' + k][2] - (f.pump ? .01 : 0)), v = left * th * sh; w[ID['thigh' + k]] += v * (1 - kn); w[ID['shin' + k]] += v * kn * (1 - an); w[ID['foot' + k]] += v * kn * an; }
      }
    }
    let sum = 0; for (let k = 0; k < 4; k++) { let b = 0; for (let j = 1; j < w.length; j++) if (w[j] > w[b]) b = j; I[i * 4 + k] = b; W[i * 4 + k] = w[b]; sum += w[b]; w[b] = 0; } for (let k = 0; k < 4; k++) W[i * 4 + k] /= sum || 1;
  }
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4));
}
// They were lit standing still beside candles. Now they move about, so a hot spot from one flame is pressed down.
function calm(c) { const n = c.count, A = c.array, m = new Float32Array(n); for (let i = 0; i < n; i++) m[i] = Math.max(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]); const k = Float32Array.from(m).sort()[Math.floor(n * .4)] * 1.4; for (let i = 0; i < n; i++) if (m[i] > k) { const q = k * (1 + .16 * Math.log(m[i] / k)) / m[i]; for (let j = 0; j < 3; j++) A[i * 3 + j] *= q; } for (let i = 0; i < n; i++) { const r = A[i * 3]; A[i * 3 + 1] = Math.min(A[i * 3 + 1], r * .45); } }      // no lamp in this room is greener than amber
function skeleton(f) {
  const B = {}; for (const [n, p] of TREE) { const b = B[n] = new THREE.Bone(); b.name = n; b.position.set(...f.J[n]); if (p) { b.position.sub(V(...f.J[p])); B[p].add(b); } }
  return { B, sk: new THREE.Skeleton(TREE.map(([n]) => B[n]), TREE.map(([n]) => new THREE.Matrix4().makeTranslation(-f.J[n][0], -f.J[n][1], -f.J[n][2]))) };
}

// ------------------------------------------------ poses, as numbers that can be mixed. Lengths are for a body 1.78 m tall
// x y z: hips from standing. yaw roll lean: hips. cy cr cl: chest on top of that. hy hn ht: head. hands: from the hips' floor point, height above the hips. feet: x, y, lift, toes
const BASE = { x: 0, y: 0, z: -.02, yaw: 0, roll: 0, lean: 0, cy: 0, cr: 0, cl: 0, hy: 0, hn: 0, ht: 0, rx: .24, ry: .06, rz: -.06, lx: -.24, ly: .06, lz: -.06, rf: 0, lf: 0, ax: .11, ay: .02, az: 0, at: .16, bx: -.11, by: -.02, bz: 0, bt: .16 };
const wave = (t, p = 0) => Math.sin((t + p) * PI), hop = t => Math.abs(Math.sin(t * PI)), ease = x => { const t = clamp(x); return t * t * (3 - 2 * t); };
const MOVES = {
  // side, together, side, together, with swinging elbows
  step(t, a) { const c = ((t % 4) + 4) % 4, w = .20 * a, r = c < 1 ? ease(c * 1.25) : c < 3 ? (c < 2 ? 1 : 1 - ease((c - 2) * 1.25)) : 0, l = c < 1 ? 0 : c < 2 ? ease((c - 1) * 1.25) : c < 3 ? 1 : 1 - ease((c - 3) * 1.25), up = x => .055 * Math.sin(PI * clamp((x % 1) * 1.25)), s = wave(t / 2);
    return { x: w * (r + l) / 2 - w / 2, z: -.045 - .035 * hop(t + .5), yaw: .10 * s, roll: .07 * wave(t), cy: -.22 * s, cr: -.05 * wave(t), hn: -.05 + .06 * hop(t), hy: .12 * s, ax: .10 + w * r - w / 2, bx: -.10 + w * l - w / 2, az: c < 1 || c >= 2 && c < 3 ? up(c) : 0, bz: c >= 1 && c < 2 || c >= 3 ? up(c) : 0, rx: .25, ry: .25 + .10 * s, rz: .20 + .07 * hop(t), lx: -.25, ly: .25 - .10 * s, lz: .20 + .07 * hop(t + .5), rf: 1, lf: 1 }; },
  // feet stay, knees bounce, one fist pumps
  pump(t, a) { const s = wave(t / 2), up = Math.floor(t / 8) % 2, h = hop(t), R = up ? .30 : .74 + .10 * h, L = up ? .74 + .10 * h : .24; return { x: .05 * s * a, z: -.05 - .055 * h * a, roll: .06 * s, yaw: .12 * wave(t / 2, .5), cy: -.12 * s, cl: .06 + .04 * h, hn: .10 * h - .06, ax: .15, bx: -.15, ay: .05, by: -.05, rx: up ? .25 : .20, ry: up ? .26 : .12, rz: R, lx: up ? -.20 : -.25, ly: up ? .12 : .26, lz: L, rf: 1, lf: 1 }; },
  // hips turn one way, shoulders the other
  twist(t, a) { const s = wave(t), q = wave(t, .5); return { z: -.085 - .02 * Math.abs(q), yaw: .42 * s * a, cy: -.62 * s * a, roll: .05 * q, lean: .05, hn: .02, ax: .12, bx: -.12, at: .16 - .42 * s * a, bt: .16 + .42 * s * a, rx: .30, ry: .20 - .13 * s, rz: .16 + .05 * q, lx: -.30, ly: .20 + .13 * s, lz: .16 - .05 * q, rf: 1, lf: 1 }; },
  // both hands high, swaying
  high(t, a) { const s = wave(t / 2), h = hop(t); return { x: .09 * s * a, z: -.03 - .045 * h, roll: .09 * s * a, cr: .07 * s, hn: -.14, ht: .06 * s, ax: .13, bx: -.13, az: .03 * Math.max(0, -s), bz: .03 * Math.max(0, s), rx: .24 + .13 * s, ry: .10, rz: .86 + .05 * h, lx: -.24 + .13 * s, ly: .10, lz: .86 + .05 * h, rf: 1, lf: 1 }; },
  // slow roll of the hips, hands floating
  sway(t, a) { const s = wave(t / 2), c = wave(t / 2, .5); return { x: .065 * s * a, y: .02 * c, z: -.045 - .02 * Math.abs(s), roll: .13 * s * a, yaw: .12 * c, cr: -.12 * s, cy: -.10 * c, ht: .07 * s, hn: .02, ax: .11, bx: -.12, az: .02 * Math.max(0, -s), bz: .02 * Math.max(0, s), rx: .30 + .05 * c, ry: .20 + .06 * s, rz: .30 + .13 * c, lx: -.30 + .05 * c, ly: .20 - .06 * s, lz: .30 - .13 * c, rf: 1, lf: 1 }; },
  lead(t) { const s = wave(t / 4); return { x: .06 * s, z: -.03 - .012 * hop(t / 2), roll: .05 * s, cr: -.03 * s, hn: .08, ax: .12, bx: -.12, az: .02 * Math.max(0, -s), bz: .02 * Math.max(0, s), rx: .15, ry: .30, rz: .16, lx: -.15, ly: .30, lz: .16, rf: 1, lf: 1 }; },
  follow(t) { const s = wave(t / 4); return { x: -.06 * s, z: -.03 - .012 * hop(t / 2), roll: -.05 * s, cr: .03 * s, hn: -.02, ht: .10, ax: .09, bx: -.09, az: .02 * Math.max(0, s), bz: .02 * Math.max(0, -s), rx: .13, ry: .30, rz: .50, lx: -.13, ly: .30, lz: .50, rf: 1, lf: 1 }; },
  // standing with a drink. t in seconds here
  mingle(t, a) { const s = Math.sin(t * .55), u = Math.sin(t * .31 + 1), sip = sm(.93, .985, Math.sin(t * .37 + a * 5)), g = Math.max(0, Math.sin(t * .8 + a * 3)) * Math.max(0, u); return { x: .025 * s, z: -.012, roll: .035 * s, yaw: .05 * u, cy: .08 * u, cr: -.03 * s, hy: .30 * Math.sin(t * .43 + a), hn: .03 - .16 * sip, ax: .11, bx: -.11, ay: .05, by: -.03, rx: .15 - .10 * sip, ry: .29 - .07 * sip, rz: .27 + .29 * sip, lx: -.25, ly: .05 + .22 * g, lz: -.07 + .30 * g, rf: 1, lf: g }; } };
MOVES.toe = MOVES.step;
// seated: z is the height of the seat; hands rest on the thighs, now and then they talk or clap
function sit(t, a, S, s) {
  const g = Math.max(0, Math.sin(t * .5 + a * 7)) ** 3 * (S.quiet ? .3 : 1), u = Math.sin(t * .33 + a * 3), d = S.table; return { ...BASE, seat: S.z, y: 0, lean: 0, cl: d ? .10 + .03 * u : -.04 + .02 * u, cy: .06 * u, hy: S.watch ? .10 * u : .42 * Math.sin(t * .41 + a * 5), hn: d ? .06 : 0, ht: .04 * u, ax: .10, bx: -.10, ay: .40, by: .37, az: S.feet || 0, bz: S.feet || 0, at: .12, bt: .12, rx: .13 + .06 * g, ry: d ? .43 : .27 + .06 * g, rz: (d ? .235 : .155) + .17 * g, lx: -.13, ly: d ? .42 : .25, lz: d ? .235 : .155, rf: 1, lf: 1, knee: 1 };
}

// ------------------------------------------------ one frame of one body
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), a1 = V(), a2 = V(), a3 = V(), a4 = V(), eu = new THREE.Euler(), turnTo = (rest, dir, base, out) => { a4.copy(rest).applyQuaternion(base); return out.setFromUnitVectors(a4, dir).multiply(base); };
function bend(A, T, l1, l2, pole, out) {      // elbow or knee between A and T; T is pulled in when out of reach
  a1.copy(T).sub(A); let d = a1.length(); const m = (l1 + l2) * .998; if (d > m) { T.copy(A).addScaledVector(a1, m / d); d = m; } a1.normalize(); const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1); a2.copy(pole).addScaledVector(a1, -pole.dot(a1)).normalize(); return out.copy(A).addScaledVector(a1, l1 * c).addScaledVector(a2, l1 * Math.sqrt(1 - c * c));
}
function pose(b, m) {
  const { f, B, R } = b, s = f.s, J = R.J, Q = b.Q, rot = (n, y, r, l, p) => { Q[n].setFromEuler(eu.set(-l, r, y, 'ZYX')); if (p) Q[n].premultiply(Q[p]); }, set = (n, p) => { B[n].quaternion.copy(q3.copy(Q[p]).invert().multiply(Q[n])); };
  const hz = m.seat ? m.seat + .085 * s : J.hips.z + m.z * s; b.at.set(m.x * s, m.y * s, hz); 
  rot('hips', m.yaw, m.roll, m.lean); rot('spine', m.cy * .4, m.cr * .4, m.cl * .5, 'hips'); rot('chest', m.cy * .6, m.cr * .6, m.cl * .5, 'spine'); q1.setFromEuler(eu.set(-m.cl * .5 - m.lean * .5, -(m.roll + m.cr) * .6, -(m.yaw + m.cy) * .75, 'ZYX')); rot('neck', m.hy * .35, m.ht * .4, m.hn * .4, 'chest'); Q.neck.multiply(q1); rot('head', m.hy * .65, m.ht * .6, m.hn * .6, 'neck');
  // the legs must reach the floor: sink the hips until both do
  if (!m.seat) for (let i = 0; i < 2; i++) for (const [k, sd] of SIDES) { const r = k === 'R'; a1.copy(R.off['thigh' + k]).applyQuaternion(Q.hips).add(b.at); const dx = (r ? m.ax : m.bx) * s - a1.x, dy = (r ? m.ay : m.by) * s - a1.y, L = (R.len['thigh' + k] + R.len['shin' + k]) * .996, h = Math.sqrt(Math.max(.01, L * L - dx * dx - dy * dy)) + J['foot' + k].z + (r ? m.az : m.bz) * s; if (a1.z > h) b.at.z -= a1.z - h; }
  B.hips.position.copy(b.at); B.hips.quaternion.copy(Q.hips); set('spine', 'hips'); set('chest', 'spine'); set('neck', 'chest'); set('head', 'neck');
  const chest = b.p.chest.copy(R.off.spine).applyQuaternion(Q.hips).add(b.at).add(a1.copy(R.off.chest).applyQuaternion(Q.spine));
  for (const [k, sd] of SIDES) {
    const r = k === 'R', T = a3.set(r ? m.rx : m.lx, r ? m.ry : m.ly, r ? m.rz : m.lz).multiplyScalar(s); if (!m.seat) T.applyAxisAngle(Z, (m.yaw + m.cy) * .6); T.x += b.at.x; T.y += b.at.y; T.z += hz;
    const lift = clamp((T.z - hz - .45 * s) / (.45 * s)); q1.setFromAxisAngle(Y, -sd * .42 * lift); Q['clav' + k].copy(Q.chest).multiply(q1);
    const S = a1.copy(R.off['arm' + k]).applyQuaternion(Q['clav' + k]).add(b.s1.copy(R.off['clav' + k]).applyQuaternion(Q.chest)).add(chest), sh = b.p['a' + k].copy(S), E = b.p.e, W = b.p.w.copy(T), raise = lift; b.pole.set(sd * (.55 + .5 * raise), -.55 + .55 * raise, -.8 + .2 * raise).applyQuaternion(Q.chest); bend(sh, W, R.len['arm' + k], R.len['fore' + k], b.pole, E);
    turnTo(R.dir['arm' + k], b.d.copy(E).sub(sh).normalize(), Q['clav' + k], Q['arm' + k]); turnTo(R.dir['fore' + k], b.d.copy(W).sub(E).normalize(), Q['arm' + k], Q['fore' + k]); const fl = r ? m.rf : m.lf; if (fl) { q1.setFromAxisAngle(R.dir['fore' + k], -sd * fl * (.9 - 1.1 * lift)); Q['fore' + k].multiply(q1); }
    Q['hand' + k].copy(Q['fore' + k]); set('clav' + k, 'chest'); set('arm' + k, 'clav' + k); set('fore' + k, 'arm' + k); set('hand' + k, 'fore' + k);
    const H = sh.copy(R.off['thigh' + k]).applyQuaternion(Q.hips).add(b.at), F = W.set((r ? m.ax : m.bx) * s, (r ? m.ay : m.by) * s, J['foot' + k].z + (r ? m.az : m.bz) * s); if (m.seat) { F.x += b.at.x; F.y += b.at.y; }
    b.pole.set(sd * (f.sex === 'f' ? .06 : .16), 1, m.seat ? .6 : 0); if (!m.seat) b.pole.applyQuaternion(Q.hips); bend(H, F, R.len['thigh' + k], R.len['shin' + k], b.pole, E); turnTo(R.dir['thigh' + k], b.d.copy(E).sub(H).normalize(), Q.hips, Q['thigh' + k]); turnTo(R.dir['shin' + k], b.d.copy(F).sub(E).normalize(), Q['thigh' + k], Q['shin' + k]);
    const lf = r ? m.az : m.bz; Q['foot' + k].setFromEuler(eu.set(m.seat ? 0 : -clamp(lf * 5, 0, .5), 0, -sd * ((r ? m.at : m.bt) - .16), 'ZYX')); set('thigh' + k, 'hips'); set('shin' + k, 'thigh' + k); set('foot' + k, 'shin' + k);
  }
}

// ------------------------------------------------ who is where at each event: x, y, heading in degrees (0 looks to +y), move or partner
const DANCE = [[-3.9, 1.9, 'step'], [-3.75, .75, 'pump'], [-3.95, -.55, 'high'], [-3.7, -1.75, 'step'], [-2.75, 2.5, 'sway'], [-2.7, -2.6, 'twist'], [-1.75, 1.85, 'pump'], [-1.55, -1.75, 'sway'], [-2.6, .15, 'twist'], [-1.3, .55, 'step']];
const PAIRS = [[-2.75, 1.3, 40], [-2.5, -1.15, 115], [-.95, -.6, 80]];
const GROUPS = [[-3.4, 1.3, 3], [-1.4, -1.2, 3], [-1.4, 1.2, 3], [-3.4, -1.3, 2], [4.35, .7, 2, .46], [4.5, -.95, 3, .5]];

export function party({ gl, sure, material, music }) {
  let load = null, crew = null, room = null, kind = null, list = [], clock = 0; const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const soft = () => { const n = 64, d = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = Math.hypot(i - 31.5, j - 31.5) / 32; d[(j * n + i) * 4 + 3] = r < 1 ? 185 * (1 - r) ** 1.4 : 0; } const t = new THREE.DataTexture(d, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return new THREE.MeshBasicMaterial({ color: 0, map: t, transparent: true, depthWrite: false }); };
  async function bring(R, join1, tinted) {
    const [data, g] = await Promise.all([facts(), sure(() => gl.loadAsync(file('hall_party.glb')))]); g.scene.updateMatrixWorld(true);
    const meta = { ...R.meta, vrange: data.vrange, specs: { ...R.meta.specs, ...data.specs, people_all: { color: [1, 1, 1], rough: .5 } } }, mat = await material('people_all', 'V', meta, R.env, 'hall', R); tinted(mat, 'hall'); const shade = soft(), disc = new THREE.PlaneGeometry(1, 1); room = R;
    const glassGeo = new THREE.LatheGeometry([[0, 0], [.034, 0], [.034, .003], [.004, .010], [.0036, .100], [.014, .108], [.042, .126], [.050, .150]].map(p => new THREE.Vector2(...p)), 14).rotateX(PI / 2), glassMat = new THREE.MeshBasicMaterial({ color: 0x8a5a24, transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false });
    crew = []; for (const f of data.people) {
      const top = g.scene.children.find(o => o.name === 'party_who_' + f.id); if (!top) continue; const parts = []; top.traverse(o => { if (!o.isMesh) return; const G = o.geometry; for (const n of ['position', 'normal']) { const a = G.attributes[n], b = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { b[i * 3] = a.getX(i); b[i * 3 + 1] = -a.getZ(i); b[i * 3 + 2] = a.getY(i); } G.setAttribute(n, new THREE.BufferAttribute(b, 3)); } parts.push([G, data.specs[o.material.name.replace(/\.\d+$/, '')] || { color: [.3, .2, .2], rough: .6 }]); });
      const geo = join1(parts, data); calm(geo.attributes.color); rig(geo, f); const { B, sk } = skeleton(f), mesh = new THREE.SkinnedMesh(geo, mat), body = new THREE.Group(), flat = new THREE.Mesh(disc, shade), glass = new THREE.Mesh(glassGeo, glassMat); mesh.add(B.hips); mesh.bind(sk, new THREE.Matrix4()); mesh.boundingSphere = new THREE.Sphere(V(0, 0, .95), 1.35); flat.scale.set(.95, .8, 1); flat.position.z = .012; flat.renderOrder = 1; glass.renderOrder = 2;
      const J = {}, off = {}, len = {}, dir = {}, next = { armR: 'foreR', foreR: 'handR', armL: 'foreL', foreL: 'handL', thighR: 'shinR', shinR: 'footR', thighL: 'shinL', shinL: 'footL' }; for (const [n, p] of TREE) { J[n] = V(...f.J[n]); off[n] = J[n].clone(); if (p) off[n].sub(V(...f.J[p])); } for (const n in next) { dir[n] = J[next[n]].clone().sub(J[n]); len[n] = dir[n].length(); dir[n].normalize(); }
      const palm = dir.foreR.clone().multiplyScalar(.085 * f.s); glass.position.copy(palm).add(V(-.035, .0, -.06)); B.handR.add(glass); body.add(mesh, flat); body.visible = false; const hold = new THREE.Group(); hold.rotation.x = -PI / 2; hold.add(body); R.group.add(hold);
      crew.push({ f, B, mesh, body, flat, glass, R: { J, off, len, dir }, Q: Object.fromEntries(TREE.map(([n]) => [n, new THREE.Quaternion()])), at: V(), p: { chest: V(), e: V(), w: V(), aR: V(), aL: V() }, s1: V(), d: V(), pole: V(), k: crew.length, dx: 0, dy: 0, now: { ...BASE }, seen: false });
    }
    return crew;
  }
  // rental tables and chairs, as pieces the furniture mode can move
  async function rentals(R, undo) {
    const [data, g] = await Promise.all([facts(), sure(() => gl.loadAsync(file('hall_rentals.glb')))]), meta = { ...R.meta, vrange: data.vrange, specs: { ...data.specs, ...R.meta.specs } }, mats = {}, out = data.pieces.map(p => ({ ...p, meshes: [] })); g.scene.updateMatrixWorld(true);
    for (const p of out) { const top = g.scene.children.find(o => o.name === 'rental_' + p.kind), L = []; top?.traverse(o => o.isMesh && L.push(o)); for (const o of L) { const n = o.material.name.replace(/\.\d+$/, ''); undo(o.geometry, data); o.material = await (mats[n] ??= material(n, 'V', meta, R.env, 'hall', R)); o.userData.V = true; p.meshes.push(o); } }
    return out;
  }
  let fact = null; const facts = () => fact ??= sure(async () => { const a = await fetch('./assets/hall_party.json'); if (!a.ok) throw new Error(a.status); return a.json(); }).catch(e => { fact = null; throw e; });
  const free = (R, x, y) => { const n = R.nav.main, i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return i >= 0 && j >= 0 && i < n.nx && j < n.ny && !n.b[i * n.ny + j]; };
  // after every change of furniture or event
  function settle(R, want, on) {
    if (R.id !== 'hall') return; kind = want; if (!crew) return; for (const c of crew) { c.body.visible = false; c.go = null; } list = []; if (!want || !on) return;
    const floor = (x, y) => R.nav.main.z + (() => { const n = R.nav.main, i = Math.floor((x - n.x0) / n.cell), j = Math.floor((y - n.y0) / n.cell); return (n.h[i * n.ny + j] || 0) * .005; })(), pool = [...crew], men = () => pool.findIndex(c => c.f.sex === 'm'), women = () => pool.findIndex(c => c.f.sex === 'f');
    const put = (i, go) => { const c = pool.splice(i, 1)[0]; if (!c) return; c.go = { ...go, z: floor(go.x, go.y) }; c.body.visible = true; list.push(c); }, max = LITE ? 11 : 16;
    if (want === 'dance') { for (const [x, y, h] of PAIRS) { if (list.length + 2 > max || !free(R, x, y)) continue; const a = h * PI / 180, d = .235; put(men(), { x: x - Math.sin(a) * -d, y: y - Math.cos(a) * d, h: a, move: 'lead', pair: [x, y] }); put(women(), { x: x + Math.sin(a) * -d, y: y + Math.cos(a) * d, h: a + PI, move: 'follow', pair: [x, y] }); } for (const [x, y, move] of DANCE) if (list.length < max && free(R, x, y)) { const to = list.length % 3 ? Math.atan2(-(-2.5 - x), 0 - y) : PI / 2; put(0, { x, y, h: to + ((list.length * 37) % 11 - 5) * .07, move }); } }
    if (want === 'mingle') for (const [x, y, n, r = .66] of GROUPS) for (let i = 0; i < n && list.length < max; i++) { const a = i / n * 2 * PI + x + y, u = x + r * Math.cos(a), v = y + r * Math.sin(a); if (free(R, u, v)) put(0, { x: u, y: v, h: a + PI / 2, move: 'mingle', glass: true }); }
    const seats = (k, S) => { const L = R.items.filter(i => i.p.kind === k && !(k === 'stool' && R.people?.some(p => p.here && p.kind === 'stool' && p.seat === i.s && !i.copy))), step = Math.max(1, L.length / (max - list.length)); for (let q = 0; q < L.length && list.length < max; q += step) { const it = L[Math.floor(q)]; put(0, { x: it.x + Math.sin(it.r) * -.02, y: it.y + Math.cos(it.r) * .02, h: S.face ? S.face(it) : it.r, sit: S }); } };
    if (want === 'dine') seats('echair', { z: .482, table: true }); if (want === 'watch') seats('echair', { z: .482, watch: true, quiet: true }); if (want === 'show') seats('stool', { z: .782, feet: .235, watch: true, quiet: true, face: () => PI / 2 });
  }
  const mix = (a, b, t) => { const o = {}; for (const k in BASE) o[k] = (a[k] ?? BASE[k]) + ((b[k] ?? BASE[k]) - (a[k] ?? BASE[k])) * t; return o; };
  function tick(dt, guest) {              // guest: where the visitor stands, in room metres, or null
    if (!list.length) return; if (!still || music.on) clock += dt; const beat = music.on ? music.beat() : clock * 112 / 60;
    for (const c of list) {
      const G = c.go, a = (c.k * .618) % 1; let m, h = G.h, x = G.x, y = G.y;
      if (G.sit) m = sit(clock + a * 40, a, G.sit, c.f.s); else if (G.move === 'mingle') m = { ...BASE, ...MOVES.mingle(clock + a * 40, a) };
      else if (G.pair) { m = { ...BASE, ...MOVES[G.move](beat) }; const w = beat * .055 + a * 0, dx = x - G.pair[0], dy = y - G.pair[1]; h += w; x = G.pair[0] + dx * Math.cos(w) - dy * Math.sin(w); y = G.pair[1] + dx * Math.sin(w) + dy * Math.cos(w); }
      else { const D = ['step', 'pump', 'sway', 'twist', 'high'], first = D.indexOf(G.move), t = beat + (c.k % 4) * .03, n = Math.floor((t + c.k * 5) / 16), into = clamp(((t + c.k * 5) - n * 16) / 1.5), of = q => ({ ...BASE, ...MOVES[D[((first + q * (1 + c.k % 3)) % 5 + 5) % 5]](t, .8 + .4 * a) }); m = into < 1 ? mix(of(n - 1), of(n), ease(into)) : of(n); h += .35 * Math.sin(beat * PI / 16 + c.k); }
      // people make way when you come through
      let px = 0, py = 0; if (guest && !G.sit) { const dx = x - guest[0], dy = y - guest[1], d = Math.hypot(dx, dy) || .01, k = Math.max(0, .85 - d); px = dx / d * k; py = dy / d * k; } const e = 1 - Math.exp(-dt * 5); c.dx += (px - c.dx) * e; c.dy += (py - c.dy) * e;
      c.body.position.set(x + c.dx, y + c.dy, G.z); c.body.rotation.z = h; c.flat.visible = !G.sit; c.glass.visible = !!G.glass; pose(c, m); c.flat.position.x = c.at.x; c.flat.position.y = c.at.y; if (G.glass) c.glass.quaternion.copy(c.Q.handR).invert();
    }
  }
  return { facts, rentals, bring: (...a) => load ??= bring(...a).catch(e => { load = null; throw e; }), settle, tick, get on() { return list.length > 0; }, get kind() { return kind; }, get list() { return list; }, bodies: () => list.map(c => c.mesh) };
}
