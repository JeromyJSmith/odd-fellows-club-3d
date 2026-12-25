// The house band plays. Each musician was shaped once, holding the instrument; here that body gets joints and moves from that pose.
// Hands follow the tune in music.js: drum strokes, plucks, chord changes and stabs fall on the notes you hear. With the music off they play on quietly by the clock.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, wave = t => Math.sin(t * PI), hop = t => Math.abs(Math.sin(t * PI));
const SIDES = [['R', 1], ['L', -1]], BONES = ['hips', 'chest', 'neck', 'head', 'jaw', ...['R', 'L'].flatMap(k => ['arm', 'fore', 'hand', 'thigh', 'shin', 'foot'].map(n => n + k))], ID = Object.fromEntries(BONES.map((n, i) => [n, i]));
const HEAD = /^(hair|eye|iris|lip)/, AXE = /^(guitar|chrome|guard|maple|rosewood|strap|gear)/, LEG = /^(denim|trouser)/, SHOE = /^(shoe|sole)/;

// ------------------------------------------------ joints for one finished body. names: [material, number of points] in the order they were joined
function rig(geo, names, f, who) {
  const P = geo.attributes.position, N = geo.attributes.normal, n = P.count, I = new Uint8Array(n * 4), W = new Float32Array(n * 4), w = new Float32Array(BONES.length), J = Object.fromEntries(Object.entries(f.J).map(([k, v]) => [k, V(...v)])), s = f.s, p = V(), q = V(), c = Math.cos(f.turn), d = Math.sin(f.turn);
  const seg = (a, b) => { const u = b.clone().sub(a), l = u.length(); u.normalize(); return x => q.copy(x).sub(a).addScaledVector(u, -clamp(q.dot(u), 0, l)).length(); }, dirs = (a, b) => b.clone().sub(a).normalize();
  const L = SIDES.map(([k]) => { const S = J['arm' + k], E = J['fore' + k], H = J['hand' + k], T = J['tip' + k], A = J['thigh' + k], K = J['shin' + k], F = J['foot' + k]; return { k, S, E, H, A, K, u: dirs(S, E), v: dirs(E, H), a: dirs(A, K), m: dirs(S, E).add(dirs(E, H)).normalize(), km: dirs(A, K).add(dirs(K, F)).normalize(), up: seg(S, E), fo: seg(E, H), ha: seg(H, T), th: seg(A, K), sh: seg(K, F), F }; }), nk = seg(J.neck, J.head), [HC, HM, hs] = f.face;
  const face = () => { const a = p.x - HC[0], b = p.y - HC[1], e = p.z - HC[2], y = (a * HM[0][1] + b * HM[1][1] + e * HM[2][1]) / hs, z = (a * HM[0][2] + b * HM[1][2] + e * HM[2][2]) / hs; return sm(-.050, -.062, z) * sm(.010, .050, y) * sm(-.150, -.118, z); };
  const near = (F, x) => F(L[0]) < F(L[1]) ? L[0] : L[1], top = h => { const z = sm(.0, .30, (p.z - J.hips.z) / s); w[ID.chest] += h * z; w[ID.hips] += h * (1 - z); }, skull = h => { const z = sm(J.neck.z - .01, J.head.z + .01, p.z), low = sm(J.neck.z - .075, J.neck.z + .005, p.z), j = who === 'singer' ? face() : 0; w[ID.head] += h * z * (1 - j); w[ID.jaw] += h * z * j; w[ID.neck] += h * (1 - z) * low; w[ID.chest] += h * (1 - z) * (1 - low); };
  const arm = (A, h) => { const fo = sm(-.035, .035, q.copy(p).sub(A.E).dot(A.m)), a = A.fo(p), b = A.ha(p), ha = Math.max(sm(-.012, .012, a - b), sm(.004, .03, q.copy(p).sub(A.H).dot(A.v))) * (b < .13 ? 1 : 0); w[ID['arm' + A.k]] += h * (1 - fo) * (1 - ha); w[ID['fore' + A.k]] += h * fo * (1 - ha); w[ID['hand' + A.k]] += h * ha; };
  let part = 0, end = names[0][1];
  for (let i = 0; i < n; i++) {
    while (i >= end) end += names[++part][1]; const m = names[part][0]; w.fill(0);
    let X = P.getX(i) - f.x, Yy = -P.getZ(i) - f.y; p.set(X * c + Yy * d, -X * d + Yy * c, P.getY(i) - f.z); P.setXYZ(i, p.x, p.y, p.z); X = N.getX(i); Yy = -N.getZ(i); N.setXYZ(i, X * c + Yy * d, -X * d + Yy * c, N.getY(i));
    if (HEAD.test(m) || who === 'keys' && /^gear/.test(m)) skull(1);
    else if (/^stick/.test(m)) w[ID[p.x > .17 ? 'handR' : 'handL']] = 1;
    else if (AXE.test(m)) w[ID.chest] = 1;
    else if (SHOE.test(m)) w[ID['foot' + near(A => A.F.distanceTo(p)).k]] = 1;
    else if (LEG.test(m)) { const A = near(A => Math.min(A.th(p), A.sh(p))), t = q.copy(p).sub(A.A).dot(A.a), th = sm(-.05, .10, t), kn = sm(-.05, .05, q.copy(p).sub(A.K).dot(A.km)), o = A === L[0] ? L[1] : L[0], mid = .5 * sm(.03, 0, Math.abs(Math.min(A.th(p), A.sh(p)) - Math.min(o.th(p), o.sh(p)))) * (1 - kn); w[ID.hips] += 1 - th; w[ID['thigh' + A.k]] += th * (1 - kn) * (1 - mid); w[ID['thigh' + o.k]] += th * (1 - kn) * mid; w[ID['shin' + A.k]] += th * kn; }
    else if (/^skin/.test(m)) { const A = near(A => Math.min(A.up(p), A.fo(p), A.ha(p))); if (Math.min(A.up(p), A.fo(p), A.ha(p)) < nk(p) && p.distanceTo(J.head) > .15 * s) arm(A, 1); else skull(1); }
    else { let left = 1; const A = near(A => Math.min(A.up(p), A.fo(p))), a = A.up(p), b = A.fo(p), t = q.copy(p).sub(A.S).dot(A.u), h = m.startsWith('vest') ? 0 : b < a ? sm(.100, .066, b) : sm(-.03, .07, t) * sm(.105, .070, a); if (h > 0) { arm(A, h); left -= h; } top(left); }
    let sum = 0; for (let k = 0; k < 4; k++) { let b = 0; for (let j = 1; j < w.length; j++) if (w[j] > w[b]) b = j; I[i * 4 + k] = b; W[i * 4 + k] = w[b]; sum += w[b]; w[b] = 0; } for (let k = 0; k < 4; k++) W[i * 4 + k] /= sum || 1;
  }
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); geo.boundingSphere = new THREE.Sphere(V(0, .1, .95), 1.4); geo.boundingBox = null;
}

// ------------------------------------------------ what is played, in beats
const after = (t, hits, c) => { let a = c, b = c; t = ((t % c) + c) % c; for (const h of hits) { a = Math.min(a, (t - h + c) % c); b = Math.min(b, (h - t + c) % c || c); } return [a, b]; };
// how high a hand is over what it plays: 0 on the note, up in between, higher before a stroke that comes after a pause
const lift = (t, hits, c) => { const [a, b] = after(t, hits, c); return a + b <= .8 ? Math.sin(PI * clamp(a / (a + b))) * .55 : sm(0, .2, b) * (.28 * sm(0, .15, a) + .72 * sm(1.0, .35, b)); }, hit = (t, hits, c, len = .35) => { const a = after(t, hits, c)[0]; return a < len ? (1 - a / len) ** 2 : 0; };
const SCORE = {
  lounge: { ride: [[0, 1, 1.64, 2, 3, 3.64], 4], snare: [[1, 3], 4], kick: [[0], 4], bass: [[0], 1], strum: [[0, 1, 1.64, 3], 4], right: [[0, 2.64, 3.64, 5.64, 7], 8], left: [[0, 5.64], 8] },
  dance: { ride: [[0, .5], 1], snare: [[1], 2], kick: [[0], 1], bass: [[0, .5], 1], strum: [[0, .5], 1], right: [[.5, 1.75, 2.5], 4], left: [[0, 2], 4] } };
const SHAPE = [0, .055, -.030, .025, .070, -.015, .040, -.040], shift = (t, every, k = 0) => { const n = Math.floor(t / every), x = i => SHAPE[(((i * 3 + k) % 8) + 8) % 8]; return x(n) + (x(n + 1) - x(n)) * sm(every - .45, every - .05, t - n * every); };

// ------------------------------------------------ the body, moved from the pose it was shaped in
const eu = new THREE.Euler(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), a1 = V(), a2 = V(), a3 = V(), turnTo = (rest, dir, base, out) => { a3.copy(rest).applyQuaternion(base); return out.setFromUnitVectors(a3, dir).multiply(base); };
const spin = (out, x, y, z, base) => { out.setFromEuler(eu.set(x, y, z, 'ZYX')); return base ? out.premultiply(base) : out; };
function bend(A, T, l1, l2, pole, out) { a1.copy(T).sub(A); let d = a1.length(); const m = (l1 + l2) * .999; if (d > m) d = m; a1.normalize(); const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1); a2.copy(pole).addScaledVector(a1, -pole.dot(a1)).normalize(); return out.copy(A).addScaledVector(a1, l1 * c).addScaledVector(a2, l1 * Math.sqrt(1 - c * c)); }
class Player {
  constructor(who, f) {
    this.who = who; this.f = f; const J = this.J = Object.fromEntries(Object.entries(f.J).map(([k, v]) => [k, V(...v)])); J.jaw = J.head.clone(); this.bones = BONES.map(n => { const b = new THREE.Bone(); b.position.copy(J[n]); return b; }); this.skeleton = new THREE.Skeleton(this.bones, BONES.map(n => new THREE.Matrix4().makeTranslation(-J[n].x, -J[n].y, -J[n].z)));
    this.root = new THREE.Group(); this.root.rotation.x = -PI / 2; this.body = new THREE.Group(); this.body.position.set(f.x, f.y, f.z); this.body.rotation.z = f.turn; this.body.add(...this.bones); this.root.add(this.body); this.B = Object.fromEntries(BONES.map((n, i) => [n, this.bones[i]])); this.off = {}; this.t = V(); this.p = V(); this.e = V(); this.R = [];
    for (const [k] of SIDES) for (const [a, b, c] of [['arm', 'fore', 'hand'], ['thigh', 'shin', 'foot']]) { const A = J[a + k], E = J[b + k], T = J[c + k], u = T.clone().sub(A).normalize(), pole = E.clone().sub(A); pole.addScaledVector(u, -pole.dot(u)); if (pole.length() < .004) pole.set(0, a === 'arm' ? -1 : 1, 0); this.R.push({ k, a, b, c, l1: A.distanceTo(E), l2: E.distanceTo(T), d1: E.clone().sub(A).normalize(), d2: T.clone().sub(E).normalize(), pole: pole.normalize() }); }
    if (f.neckway) { this.along = V(...f.neckway); this.across = V(...f.across); }
  }
  add(geo, names, mat, order) { rig(geo, names, this.f, this.who); const m = new THREE.SkinnedMesh(geo, mat); m.renderOrder = order; m.bind(this.skeleton, new THREE.Matrix4()); m.boundingSphere = geo.boundingSphere; this.body.add(m); }
  play(t, S, dance, k) {
    const { B, J, who } = this, seated = who === 'drummer', P = (n, base, ref) => B[n].position.copy(J[n]).sub(J[ref]).applyQuaternion(base).add(B[ref].position), g = dance ? 1.35 : 1, u = t + k * .02, sway = wave(u / 2 + k * .5) * g, slow = wave(u / 8 + k * .7), M = {};
    // trunk
    B.hips.position.copy(J.hips); if (!seated) { B.hips.position.x += .014 * sway; B.hips.position.z -= .012 + .011 * g * hop(u); } spin(B.hips.quaternion, 0, seated ? 0 : .022 * sway, seated ? 0 : .035 * sway);
    P('chest', B.hips.quaternion, 'hips'); spin(B.chest.quaternion, -.018 * hop(u) * g - (who === 'keys' ? .035 * slow : 0), -.026 * sway - (seated ? .02 * sway : 0), -.045 * sway + (seated ? .05 * slow : 0), B.hips.quaternion);
    P('neck', B.chest.quaternion, 'chest'); const nod = (dance ? .085 : .055) * (1 - hop(u)); spin(B.neck.quaternion, -nod * .5, .02 * sway, .05 * slow, B.chest.quaternion); P('head', B.neck.quaternion, 'neck'); spin(B.head.quaternion, -nod, -.03 * sway + (who === 'singer' ? .05 * slow : 0), (who === 'singer' ? .10 : .13) * slow * (seated ? 1.4 : 1), B.neck.quaternion);
    B.jaw.position.copy(B.head.position); const sing = who === 'singer' ? sm(.1, .3, wave(t / 6) + .55) * (.5 + .5 * Math.sin(t * 5.1 + 2 * Math.sin(t * 1.3))) : 0; spin(B.jaw.quaternion, who === 'singer' ? .10 - .17 * sing : 0, 0, 0, B.head.quaternion);
    // hands: with the instrument that hangs from the shoulder, or on one that stands on the floor
    const T = {}, Q = { R: B.handR.quaternion, L: B.handL.quaternion }, body = (n, o) => T[n].copy(J['hand' + n]).add(o || a1.set(0, 0, 0)).sub(J.chest).applyQuaternion(B.chest.quaternion).add(B.chest.position); T.R = this.tR ??= V(); T.L = this.tL ??= V(); let kick = 0, tap = 0;
    if (who === 'guitarist') { const down = dance ? Math.cos(2 * PI * t) * .034 : (lift(t, ...S.strum) - .25) * .055; body('R', a1.copy(this.across).multiplyScalar(down)); spin(Q.R, 0, down * 2.2, 0, B.chest.quaternion); body('L', a1.copy(this.along).multiplyScalar(shift(t, 8))); spin(Q.L, .03 * hit(t, ...S.strum), 0, 0, B.chest.quaternion); tap = 1; }
    else if (who === 'bassist') { const pl = hit(t, ...S.bass, .3); body('R', a1.copy(this.across).multiplyScalar(.012 * pl - .004)); spin(Q.R, .10 * pl, 0, .05 * pl, B.chest.quaternion); body('L', a1.copy(this.along).multiplyScalar(shift(t, 2, 1) * .9)); spin(Q.L, 0, 0, 0, B.chest.quaternion); tap = 1; }
    else if (who === 'keys') for (const [n, sd] of SIDES) { const H = n === 'R' ? S.right : S.left, up = lift(t, ...H); T[n].copy(J['hand' + n]); T[n].x += n === 'R' ? shift(t, dance ? 4 : 2, 2) * 1.5 + .03 : shift(t, 8, 5) - .03; T[n].z += .050 * up; T[n].y -= .012 * up; spin(Q[n], -.20 * up, 0, 0); }
    else if (who === 'drummer') { for (const [n] of SIDES) { const up = lift(t, ...(n === 'R' ? S.ride : S.snare)), r = n === 'R'; T[n].copy(J['hand' + n]); T[n].z += (r ? .035 : .085) * up; T[n].y -= .02 * up; Q[n].setFromAxisAngle(this['ax' + n] ??= J['tip' + n].clone().sub(J['hand' + n]).setZ(0).normalize().cross(Z), (r ? .42 : .62) * up); } kick = lift(t, ...S.kick); }
    else { T.R.copy(J.handR); Q.R.identity(); const w1 = wave(t / 6 + .2), w2 = wave(t / 4 + .6), hi = sm(-.2, .9, w1); T.L.copy(J.handL).add(a1.set(-.03 * w2, .05 * hi, -.10 + .24 * hi + .02 * sway)); spin(Q.L, .30 * hi, .20 * w2, .15 * w2); }
    for (const [n] of SIDES) { P('arm' + n, B.chest.quaternion, 'chest'); P('thigh' + n, B.hips.quaternion, 'hips'); }
    for (const r of this.R) {
      const arm = r.a === 'arm', A = B[r.a + r.k], E = B[r.b + r.k], H = B[r.c + r.k], base = arm ? B.chest.quaternion : B.hips.quaternion; let to;
      if (arm) to = T[r.k]; else { to = this.t.copy(J['foot' + r.k]); const raise = seated && r.k === 'R' ? kick : 0; to.z += .022 * raise; spin(H.quaternion, seated ? .20 * raise : tap && r.k === (who === 'bassist' ? 'L' : 'R') ? .16 * Math.max(0, wave(2 * t - .5)) : 0, 0, 0); }
      bend(A.position, to, r.l1, r.l2, this.p.copy(r.pole).applyQuaternion(base), E.position); turnTo(r.d1, this.e.copy(E.position).sub(A.position).normalize(), base, A.quaternion); turnTo(r.d2, this.e.copy(to).sub(E.position).normalize(), A.quaternion, E.quaternion); H.position.copy(E.position).addScaledVector(this.e, r.l2); if (!arm && !seated) H.position.copy(to);
    }
  }
}
const Z = V(0, 0, 1);
export function players(music) {
  const all = [], still = matchMedia('(prefers-reduced-motion:reduce)').matches; let clock = 0;
  return { all, make(who, f) { const p = new Player(who, f); all.push(p); return p; }, SCORE, tick(dt) { if (still && !music.on || !all.length) return;      // someone who asks their computer for less motion sees them move once they start the music
    const dance = music.style === 'dance'; clock += dt * (dance ? 112 : 76) / 60; const t = music.on ? music.beat() : clock; all.forEach((p, i) => p.play(t, SCORE[dance ? 'dance' : 'lounge'], dance, i)); } };
}
