// The way through the building: hallways, stairs and the floor just past every door, so that walking never needs a cut.
// Data: assets/building.json, written by nav_web.py from the assembled building.
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), i16 = s => new Int16Array(bytes(s).buffer), NAMES = { low: 'halls', high: 'upper' };
const unrun = ([n, v], len, T) => { const N = new Uint32Array(bytes(n).buffer), V = i16(v), o = new T(len); let k = 0; N.forEach((c, i) => { o.fill(V[i], k, k + c); k += c; }); return o; };
export const PAD = 30;                     // cells added round a room's own floor map, room enough for the floor past its doors
let data = null;
export function building(sure) {
  return data ??= sure(async () => { const a = await fetch('./assets/building.json'); if (!a.ok) throw new Error(a.status); return a.json(); }).then(B => ({ ...B, to: B.to.map(t => NAMES[t] || t), doors: B.doors.map(([a, b, x, y, z]) => ({ a: NAMES[a] || a, b: NAMES[b] || b, x, y, z })) }))
    .catch(e => { console.warn('Doorways unavailable, rooms stay separate', e); data = null; return null; });
}
export const hallMaps = B => Object.fromEntries(Object.entries(B.maps).map(([k, m]) => { const n = m.nx * m.ny; return [k, { ...m, name: k, b: unrun(m.b, n, Uint8Array), c: unrun(m.c, n, Uint8Array), h: unrun(m.h, n, Int16Array), g: unrun(m.g, n, Uint8Array) }]; }));
// A room's floor map with the floor past its doors added. g: which place takes over there (an index into B.to).
export function past(n, list, pad = PAD) {
  const nx = n.nx + 2 * pad, ny = n.ny + 2 * pad, N = nx * ny, o = { ...n, nx, ny, x0: n.x0 - pad * n.cell, y0: n.y0 - pad * n.cell, b: new Uint8Array(N).fill(1), c: new Uint8Array(N).fill(1), s: new Uint8Array(N).fill(1), h: new Int16Array(N), g: new Uint8Array(N) };
  for (let i = 0; i < n.nx; i++) { const k = i * n.ny, q = (i + pad) * ny + pad; for (const a of 'bcsh') o[a].set(n[a].subarray(k, k + n.ny), q); }
  const own = (i, j) => i >= 0 && j >= 0 && i < n.nx && j < n.ny && !n.b[i * n.ny + j], v = i16(list);      // the room's own heights stay, right up to the doorway
  for (let e = 0; e < v.length; e += 4) { const i = v[e] + pad, j = v[e + 1] + pad; if (i < 0 || j < 0 || i >= nx || j >= ny) continue; const k = i * ny + j; if (!v[e + 3] && own(i - pad, j - pad)) continue; o.b[k] = 0; o.h[k] = v[e + 2]; o.g[k] = v[e + 3]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ( i + a >= 0 && j + b >= 0 && i + a < nx && j + b < ny) o.c[(i + a) * ny + j + b] = 0; }
  return o;
}
// The parts of a hallway floor map that connect on foot (from 1), so that a small room with no way to the stairs counts as a place of its own.
export function parts(n) {
  if (n.part) return n.part; const P = n.part = new Uint8Array(n.b.length); let c = 0;
  for (let s = 0; s < P.length; s++) { if (n.b[s] || P[s] || n.g?.[s]) continue; const Q = [s]; P[s] = ++c; while (Q.length) { const k = Q.pop(), j = k % n.ny; for (const m of [k - n.ny, k + n.ny, j ? k - 1 : -1, j < n.ny - 1 ? k + 1 : -1]) if (m >= 0 && m < P.length && !P[m] && !n.b[m] && Math.abs(n.h[m] - n.h[k]) <= 60) { P[m] = c; if (!n.g?.[m]) Q.push(m); } } if (c > 250) break; }
  return P;
}
// Doorways between a start and every other area: how many each area is from the goal
export function hops(links, goal) { const d = { [goal]: 0 }, Q = [goal]; while (Q.length) { const a = Q.shift(); for (const b of links[a] || []) if (!(b in d)) { d[b] = d[a] + 1; Q.push(b); } } return d; }
