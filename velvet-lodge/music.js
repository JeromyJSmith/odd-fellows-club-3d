// A quiet house band, made in the browser: electric piano, upright bass and brushes. Nothing is downloaded.
// It plays from the stage of the room you are in, louder as you come closer and muffled from outside.
const BPM = 76, BEAT = 60 / BPM, hz = m => 440 * 2 ** ((m - 69) / 12);
// two bars each: root for the bass, then the piano voicing
const TUNE = [[41, [56, 60, 63, 67]], [46, [56, 60, 62, 67]], [39, [55, 58, 62, 65]], [44, [55, 60, 63, 67]], [38, [56, 60, 65, 68]], [43, [53, 59, 63, 68]], [36, [55, 58, 62, 63]], [36, [52, 58, 61, 63]]];
const SOLO = [60, 63, 65, 67, 70, 72, 75];
export function band() {
  let ac, out, tone, pan, wet, noise, on = false, next = 0, step = 0, timer = 0;
  function start() {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0; tone = ac.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 5200; pan = ac.createStereoPanner(); const limit = ac.createDynamicsCompressor();
    tone.connect(pan).connect(out).connect(limit).connect(ac.destination);
    const len = ac.sampleRate * 1.7, ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    const room = ac.createConvolver(), back = ac.createGain(); room.buffer = ir; back.gain.value = .22; wet = ac.createGain(); wet.gain.value = .8; wet.connect(room).connect(back).connect(tone); wet.connect(tone);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  }
  function note(type, f, t, len, v, attack = .006, cut = 0) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(.0004, t + len); let last = o;
    if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; last = o.connect(q); } last.connect(g).connect(wet); o.start(t); o.stop(t + len + .05);
  }
  const keys = (m, t, len, v) => { note('sine', hz(m), t, len, v, .008); note('sine', hz(m) * 2.003, t, len * .45, v * .22, .004); note('triangle', hz(m) * .999, t, len * .8, v * .18, .01, 1400); };
  const bass = (m, t, len, v) => { note('triangle', hz(m), t, len, v, .012, 420); note('sine', hz(m), t, len, v * .7, .01); };
  function brush(t, len, v, f) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = .7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + len); s.connect(b).connect(g).connect(wet); s.start(t, Math.random() * .4); s.stop(t + len + .02); }
  function plan() {                    // schedules a little ahead, so a slow frame never drops a beat
    if (next < ac.currentTime) next = ac.currentTime + .08;
    while (next < ac.currentTime + .7) {
      const beat = step % 8, [root, v] = TUNE[(step >> 3) % TUNE.length], after = TUNE[((step >> 3) + 1) % TUNE.length][0], t = next, late = BEAT * .64, r = Math.random;
      bass(beat === 7 ? after + (r() < .5 ? 1 : -1) : root + [0, 7, 12, 7, 0, 3, 7, 0][beat], t, BEAT * .95, .20);
      if (beat === 0 || beat === 5 || beat === 3 && r() < .4) v.forEach((m, i) => keys(m, t + i * .012 + (beat ? late : 0), BEAT * (beat ? 1.4 : 3.2), .045));
      if ((step >> 5) % 2 && r() < .42) keys(SOLO[r() * SOLO.length | 0] + 12, t + (r() < .5 ? 0 : late), BEAT * 1.5, .05);
      brush(t, .22, beat % 2 ? .055 : .028, beat % 2 ? 2600 : 3800); brush(t + late, .10, .022, 6500); if (beat % 4 === 0) note('sine', 52, t, .22, .13, .004);
      next += BEAT; step++;
    }
  }
  return {
    get on() { return on; },
    beat() { return step - (next - ac.currentTime) / BEAT; },      // which beat is sounding now, for the light programs
    toggle() { if (!ac) start(); on = !on; if (on) { ac.resume(); plan(); timer ||= setInterval(plan, 180); } else { clearInterval(timer); timer = 0; } out.gain.setTargetAtTime(0, ac.currentTime, .2); return on; },
    // d: metres to the band, side: -1 left to 1 right, shut: true when walls are between
    hear(d, side, shut) { if (!ac) return; const t = ac.currentTime; out.gain.setTargetAtTime(on ? (shut ? .28 : .95) / (1 + d * .085) : 0, t, .25); tone.frequency.setTargetAtTime(shut ? 420 : 5200, t, .25); pan.pan.setTargetAtTime(side * .55, t, .15); }
  };
}
