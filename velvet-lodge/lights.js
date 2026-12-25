// Room lights: colours, presets and light programs. The baked light of every room is a mix of three lamps: a wall colour
// (crimson), an accent colour (magenta) and amber lamps. The shader splits it back into those three and puts new colours in,
// so nothing has to be baked again. Zone 3 is the Ballroom's glowing bar and stage beams.
import * as THREE from 'three';
const BASE = [[1, .010, .030], [1, .010, .240], [1, .40, .10], [1, .012, .20]], HOME = [[350, .97, 1], [331, .95, 1], [30, .72, 1], [333, .96, 1]];
const ZONES = ['Walls', 'Accents', 'Lamps', 'Bar and beams'], KEY = 'velvet-lodge-lights', IDS = ['hall', 'sky', 'rebekah', 'pool', 'closets'];
export const RELIGHT = `uniform vec4 uL[4]; uniform vec4 uKz; uniform float uMix;
vec3 relight( vec3 c ) { if ( uMix <= 0. ) return c; float a = min( c.r, c.g / .40 ); vec3 q = c - a * vec3( 1., .40, .10 ); float w = q.r, b = max( 0., q.b ), t = smoothstep( .10, .24, b / max( w, 1e-4 ) );
  return mix( c, a * uL[2].rgb + w * mix( uL[0].rgb, uL[1].rgb, t ) + vec3( 0., max( 0., q.g ), max( 0., b - w * mix( .03, .24, t ) ) ), uMix ); }
vec3 reglow( vec3 e, vec4 z, float k ) { return mix( e, mix( e * k, max( e.r, max( e.g, e.b ) ) * z.rgb, z.a ), uMix ); }
`;
// walls, accents, lamps, bar and beams: [hue, strength, brightness]
export const PRESETS = {
  Velvet: null,
  Midnight: [[226, .92, 1.15], [272, .86, 1.1], [30, .72, .7], [205, .95, 1]],
  Ultraviolet: [[276, .92, 1.15], [314, .92, 1.1], [24, .8, .6], [288, .95, 1.1]],
  Emerald: [[152, .93, .95], [178, .92, 1], [36, .76, .9], [140, .95, .9]],
  Sunset: [[16, .96, 1], [336, .92, 1], [30, .8, 1], [24, .95, 1]],
  Peacock: [[188, .92, 1], [306, .9, 1.1], [32, .75, .8], [186, .95, 1]],
  'Rose gold': [[346, .62, .9], [22, .74, .9], [28, .68, 1], [340, .66, .9]],
  Candlelit: [[24, .88, .34], [30, .82, .30], [28, .80, 1], [26, .9, .35]] };
const PARTY = ['Velvet', 'Midnight', 'Sunset', 'Ultraviolet', 'Peacock', 'Emerald'];
const PROGRAMS = { drift: ['Drift', 'Colors wander slowly around the wheel'], swap: ['Swap', 'Walls and accents trade colors'], pulse: ['Pulse', 'Lights breathe with the music'], party: ['Party', 'New colors every few bars, beams on the move'], ember: ['Fireside', 'Low, uneven, like a fire'] };
const lin = new THREE.Color(), lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
function rgb([h, s, v], i) {            // green and white look far brighter than crimson at the same power, so each colour is levelled by eye
  const f = n => { const k = (n + h / 60) % 6; return 1 - s * Math.max(0, Math.min(k, 4 - k, 1)); }; lin.setRGB(f(5), f(3), f(1), THREE.SRGBColorSpace); const c = [lin.r, lin.g, lin.b], k = v * Math.min(1.5, (lum(BASE[i]) / lum(c)) ** .55); return c.map(x => x * k);
}
const css = ([h, s, v], dim = 1) => { const f = n => { const k = (n + h / 60) % 6; return Math.round(255 * dim * (1 - s * Math.max(0, Math.min(k, 4 - k, 1)))); }; return `rgb(${f(5)},${f(3)},${f(1)})`; };
const noise = t => .5 + .22 * Math.sin(t * 1.7) + .16 * Math.sin(t * 3.1 + 1.3) + .12 * Math.sin(t * 5.3 + 4.1);

export function lighting({ S, PLACES, music, toast, changed }) {
  const rooms = Object.fromEntries(IDS.map(id => [id, { z: [null, null, null, null], prog: null, speed: 1, ball: true, beams: true, cur: BASE.map((c, i) => [...c, 0, 1]), u: { uL: { value: BASE.map(c => new THREE.Vector4(...c, 0)) }, uKz: { value: new THREE.Vector4(1, 1, 1, 1) }, uMix: { value: 0 } } }]));
  try { const old = JSON.parse(localStorage.getItem(KEY)) || {}; for (const id of IDS) { const o = old[id], r = rooms[id]; if (!o) continue; const ok = z => Array.isArray(z) && z.length === 3 && z.every(Number.isFinite); r.z = r.z.map((_, i) => ok(o.z?.[i]) ? o.z[i] : null); r.prog = PROGRAMS[o.prog] ? o.prog : null; r.speed = Math.max(.5, Math.min(2, +o.speed || 1)); r.ball = o.ball !== false; r.beams = o.beams !== false; } } catch {}
  let saver = 0; const save = () => { clearTimeout(saver); saver = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(IDS.map(id => { const { z, prog, speed, ball, beams } = rooms[id]; return [id, { z, prog, speed, ball, beams }]; })))); } catch {} }, 250); };
  const street = () => !S.place || PLACES[S.place].room === 'out', here = () => street() ? IDS : [PLACES[S.place].room],      // from the street and the hallways, all rooms at once
    custom = id => !!rooms[id] && rooms[id].z.some(Boolean);
  const near = (z, w) => w ? z.every((a, i) => a && w[i] && a.every((x, k) => Math.abs(x - w[i][k]) < .01)) : z.every(a => !a);

  // ---------------------------------------------------------------- every frame
  let clock = 0;
  function tick(dt) {
    clock += dt; const e = 1 - Math.exp(-dt * 4.5);
    for (const id of IDS) {
      const r = rooms[id], P = r.prog, tau = (music.on ? music.beat() : clock * 112 / 60 * (P === 'party' ? 1 : .68)) * r.speed; let z = r.z.map((q, i) => q || HOME[i]), own = r.z.map(q => q ? 1 : 0), k = [1, 1, 1, 1];
      if (P === 'drift') { const a = tau * 3.75; z = z.map((q, i) => i === 2 ? q : [(q[0] + a) % 360, Math.max(.8, q[1]), q[2]]); own = [1, 1, own[2], 1]; }
      if (P === 'swap') { const m = Math.sin(tau * Math.PI / 4) > 0; if (m) z = [z[1], z[0], z[2], z[0]]; own = [1, 1, own[2], 1]; }
      if (P === 'pulse') { const c = .5 + .5 * Math.cos(tau * Math.PI); k = [.55 + .55 * c, 1.1 - .55 * c, 1, .6 + .5 * c]; }
      if (P === 'party') { const n = Math.floor(tau / 8), w = PRESETS[PARTY[(n % PARTY.length + PARTY.length) % PARTY.length]]; z = (w || HOME).map((q, i) => i === 2 ? z[2] : q); own = [1, 1, own[2], 1]; const c = .5 + .5 * Math.cos(tau * Math.PI); k = [.75 + .35 * c, 1.1 - .35 * c, 1, .7 + .45 * c]; }
      if (P === 'ember') { const s = clock * r.speed; k = [0, 1, 2, 3].map(i => .45 + .65 * noise(s * (i === 2 ? 1.6 : 1) + i * 2.4)); }
      let far = 0; r.cur.forEach((c, i) => { const t = own[i] ? rgb(z[i], i) : BASE[i]; for (let j = 0; j < 3; j++) c[j] += (t[j] * k[i] - c[j]) * e; c[3] += (own[i] - c[3]) * e; c[4] += (k[i] - c[4]) * e; far += Math.abs(c[3]) + Math.abs(c[4] - 1); r.u.uL.value[i].set(c[0], c[1], c[2], c[3]); }); r.u.uKz.value.set(...r.cur.map(c => c[4]));
      const on = P || own.some(Boolean); r.u.uMix.value += ((on || far > .02 ? 1 : 0) - r.u.uMix.value) * e; if (!on && r.u.uMix.value < .004) r.u.uMix.value = 0;
    }
  }
  // colours for the stage beams, or null for the ones they were designed with
  const beam = i => { const r = rooms.hall, m = r.u.uMix.value; if (m <= 0) return null; const a = r.cur[[3, 1, 3, 0][i]]; return [a, m * Math.max(r.cur[3][3], r.cur[1][3], r.cur[0][3]), r.cur[3][4]]; };

  // ---------------------------------------------------------------- the widget
  const $ = s => document.querySelector(s), wheel = $('#wheel'), g = wheel.getContext('2d'), range = $('#dim'), speed = $('#speed'), zonesBox = $('#zones'); let zone = 0;
  const first = () => rooms[here()[0]], bar = () => street() || PLACES[S.place]?.room === 'hall', val = () => first().z[zone] || HOME[zone];
  const disc = document.createElement('canvas'); { const n = disc.width = disc.height = wheel.width, c = disc.getContext('2d'), im = c.createImageData(n, n), R = n / 2 - 4; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x + .5 - n / 2, dy = y + .5 - n / 2, d = Math.hypot(dx, dy), h = (Math.atan2(dy, dx) * 180 / Math.PI + 450) % 360, s = Math.min(1, d / R), f = q => { const k = (q + h / 60) % 6; return 255 * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))); }, o = (y * n + x) * 4; im.data[o] = f(5); im.data[o + 1] = f(3); im.data[o + 2] = f(1); im.data[o + 3] = 255 * Math.max(0, Math.min(1, R - d + .5)); } c.putImageData(im, 0, 0); }
  const at = (h, s) => { const n = wheel.width, R = (n / 2 - 4) * s, a = (h - 90) * Math.PI / 180; return [n / 2 + Math.cos(a) * R, n / 2 + Math.sin(a) * R]; };
  function paint() {
    const n = wheel.width, r = first(); g.clearRect(0, 0, n, n); g.drawImage(disc, 0, 0); g.strokeStyle = '#d9a65a'; g.lineWidth = 4; g.beginPath(); g.arc(n / 2, n / 2, n / 2 - 3, 0, 7); g.stroke();
    ZONES.forEach((_, i) => { if (i === zone || i === 3 && !bar()) return; const q = r.z[i] || HOME[i], [x, y] = at(q[0], q[1]); g.beginPath(); g.arc(x, y, 8, 0, 7); g.fillStyle = css(q); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(24,6,8,.85)'; g.stroke(); });
    const q = val(), [x, y] = at(q[0], q[1]); g.beginPath(); g.arc(x, y, 17, 0, 7); g.fillStyle = css(q); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1b0808'; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#fff3d8'; g.stroke();
    wheel.setAttribute('aria-valuenow', Math.round(q[0])); wheel.setAttribute('aria-valuetext', `${ZONES[zone]}: hue ${Math.round(q[0])} degrees, strength ${Math.round(q[1] * 100)}%`);
  }
  function sync() {                      // everything in the widget follows the room you are in
    if (!S.place) return; const r = first(), out = street(); if (zone === 3 && !bar()) zone = 0; for (const e of document.querySelectorAll('.whose')) e.textContent = out ? 'All rooms' : PLACES[S.place].label;
    [...zonesBox.children].forEach((b, i) => { b.hidden = i === 3 && !bar(); b.setAttribute('aria-checked', i === zone); b.tabIndex = i === zone ? 0 : -1; b.style.setProperty('--c', css(r.z[i] || HOME[i])); }); range.value = Math.round(val()[2] * 100); $('#dimout').textContent = range.value + '%';
    for (const b of $('#presets').children) b.setAttribute('aria-pressed', here().every(id => near(rooms[id].z, PRESETS[b.dataset.p]))); for (const b of $('#programs').children) b.setAttribute('aria-pressed', here().every(id => rooms[id].prog === b.dataset.g)); $('#pace').hidden = !r.prog; speed.value = r.speed * 100;
    $('#rig').hidden = !bar(); $('#rig [data-k=ball]').setAttribute('aria-pressed', rooms.hall.ball); $('#rig [data-k=beams]').setAttribute('aria-pressed', rooms.hall.beams); $('#every').hidden = out; paint();
  }
  const edit = f => { for (const id of here()) f(rooms[id], id); save(); sync(); changed(here()); };
  const set = (h, s, v) => edit(r => { r.z[zone] = [(h % 360 + 360) % 360, Math.max(0, Math.min(1, s)), v ?? (r.z[zone] || HOME[zone])[2]]; });
  const btn = (t, f, at = {}) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = f; for (const k in at) b.setAttribute(k, at[k]); return b; };
  ZONES.forEach((t, i) => zonesBox.append(btn(t, () => { zone = i; sync(); }, { role: 'radio' })));
  zonesBox.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = bar() ? 4 : 3; zone = (zone + d + n) % n; sync(); zonesBox.children[zone].focus(); });
  for (const p in PRESETS) { const w = PRESETS[p] || HOME, b = btn(p, () => { edit(r => { r.z = PRESETS[p] ? PRESETS[p].map(q => [...q]) : [null, null, null, null]; if (r.prog === 'party') r.prog = null; }); toast(p); }, { 'data-p': p }); b.style.setProperty('--a', css(w[0], Math.min(1, .35 + .65 * w[0][2]))); b.style.setProperty('--b', css(w[1], Math.min(1, .35 + .65 * w[1][2]))); $('#presets').append(b); }
  for (const k in PROGRAMS) $('#programs').append(btn(PROGRAMS[k][0], () => { const on = !here().every(id => rooms[id].prog === k); edit(r => r.prog = on ? k : null); toast(on ? PROGRAMS[k][0] + ' on' : PROGRAMS[k][0] + ' off'); }, { 'data-g': k, title: PROGRAMS[k][1] }));
  let held = false; const pick = e => { const b = wheel.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2; set(Math.atan2(y, x) * 180 / Math.PI + 90, Math.hypot(x, y) / (b.width / 2 - 2)); };
  wheel.addEventListener('pointerdown', e => { held = true; try { wheel.setPointerCapture(e.pointerId); } catch {} pick(e); }); wheel.addEventListener('pointermove', e => held && pick(e)); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) wheel.addEventListener(t, () => held = false);
  wheel.addEventListener('keydown', e => { const q = val(), d = { ArrowRight: [5, 0], ArrowLeft: [-5, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05] }[e.key]; if (d) { e.preventDefault(); set(q[0] + d[0], q[1] + d[1]); } });
  range.addEventListener('input', () => { const q = val(); set(q[0], q[1], range.value / 100); }); speed.addEventListener('input', () => edit(r => r.speed = speed.value / 100));
  $('#rig').addEventListener('click', e => { const k = e.target.closest('button')?.dataset.k; if (k) { rooms.hall[k] = !rooms.hall[k]; save(); sync(); } });
  $('#every').onclick = () => { const r = first(); for (const id of IDS) if (rooms[id] !== r) Object.assign(rooms[id], { z: r.z.map(q => q && [...q]), prog: r.prog, speed: r.speed }); save(); changed(IDS); toast('Every room matches the ' + PLACES[S.place].label); };
  $('#asbuilt').onclick = () => { edit(r => { r.z = [null, null, null, null]; r.prog = null; r.speed = 1; }); toast('Back to the original lights'); };
  $('#corner').addEventListener('keydown', e => { if (/^Arrow|^(Home|End|Page)/.test(e.key) && /INPUT|CANVAS/.test(e.target.tagName) || /^Arrow/.test(e.key) && e.target.closest('#zones,.tabs')) e.stopPropagation(); });
  // An event brings its own light. What you had before comes back when the room goes back.
  let before = null; const mood = (preset, prog) => { const r = rooms.hall; if (preset === undefined) { Object.assign(r, before || { z: [null, null, null, null], prog: null, speed: 1 }); before = null; } else { before ??= { z: r.z.map(q => q && [...q]), prog: r.prog, speed: r.speed }; r.z = PRESETS[preset] ? PRESETS[preset].map(q => [...q]) : [null, null, null, null]; r.prog = prog || null; r.speed = 1; } save(); sync(); changed(['hall']); };
  return { mood, u: id => rooms[id]?.u, rooms, tick, beam, sync, custom, get moving() { const r = rooms[S.room?.id]; return street() ? IDS.some(id => rooms[id].prog) : !!r?.prog; } };
}
