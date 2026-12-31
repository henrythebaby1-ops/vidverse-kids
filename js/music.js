// Well-known tunes, all long out of copyright, arranged here for a right-hand melody and left-hand chords.
// notes: "pitch:beats" (one beat if left out). chords: "name:beats". Both sides must add up to the same length.
import { audio } from './sound.js';
const twinkleA = 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 ', twinkleB = 'G4 G4 F4 F4 E4 E4 D4:2 ';
const odeA = 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 ';
const jingleA = 'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 ';
const elise = 'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 ';
export const SONGS = {
  twinkle: { name: 'Twinkle twinkle little star', bpm: 96, notes: twinkleA + twinkleB + twinkleB + twinkleA,
    chords: 'C:4 F:2 C:2 F:2 C:2 G:2 C:2 C:2 F:2 C:2 G:2 C:2 F:2 C:2 G:2 C:4 F:2 C:2 F:2 C:2 G:2 C:2' },
  mary: { name: 'Mary had a little lamb', bpm: 104, notes: 'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4',
    chords: 'C:8 G:4 C:12 G:4 C:4' },
  ode: { name: 'Ode to joy', bpm: 112, notes: odeA + 'E4:1.5 D4:.5 D4:2 ' + odeA + 'D4:1.5 C4:.5 C4:2 D4 D4 E4 C4 D4 E4:.5 F4:.5 E4 C4 D4 E4:.5 F4:.5 E4 D4 C4 D4 G3:2 ' + odeA + 'D4:1.5 C4:.5 C4:2',
    chords: 'C:4 G:4 C:4 G:4 C:4 G:4 C:4 G:2 C:2 G:4 G:4 G:4 Am:2 G:2 C:4 G:4 C:4 G:2 C:2' },
  bells: { name: 'Are you sleeping, brother John?', bpm: 108, notes: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2',
    chords: 'C:4 C:4 C:4 C:4 C:4 C:4 G:2 C:2 G:2 C:2' },
  boat: { name: 'Row, row, row your boat', bpm: 150, notes: 'C4:1.5 C4:1.5 C4 D4:.5 E4:1.5 E4 D4:.5 E4 F4:.5 G4:3 C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 G4 F4:.5 E4 D4:.5 C4:3',
    chords: 'C:6 C:6 C:6 G:3 C:3', slow: 0.6 },
  bridge: { name: 'London Bridge', bpm: 112, notes: 'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3',
    chords: 'C:8 G:4 C:4 C:8 G:4 C:4' },
  farm: { name: 'Old MacDonald', bpm: 116, notes: 'C4 C4 C4 G3 A3 A3 G3:2 E4 E4 D4 D4 C4:3 G3 C4 C4 C4 G3 A3 A3 G3:2 E4 E4 D4 D4 C4:4',
    chords: 'C:4 F:2 C:2 C:2 G:2 C:4 C:4 F:2 C:2 C:2 G:2 C:4' },
  jingle: { name: 'Jingle bells', bpm: 120, notes: jingleA + 'E4 D4 D4 E4 D4:2 G4:2 ' + jingleA + 'G4 G4 F4 D4 C4:4',
    chords: 'C:16 F:4 C:4 G:8 C:16 F:4 C:4 G:4 C:4' },
  birthday: { name: 'Happy birthday', bpm: 108, notes: 'G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4 F5:.75 F5:.25 E5 C5 D5 C5:3',
    chords: 'C:4 G:3 G:3 C:3 C:3 F:3 C:2 G:1 C:3' },
  elise: { name: 'For Elise, by Beethoven', bpm: 92, notes: elise + 'E4:.5 G#4:.5 B4:.5 C5:1.5 E4:.5 ' + elise + 'E4:.5 C5:.5 B4:.5 A4:3',
    chords: 'Am:4 Am:3 E:3 Am:2 Am:4 Am:3 E:3 Am:3' },
};
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (p) => STEP[p[0]] + (p[1] === '#' ? 1 : 0) + 12 * (Number(p.at(-1)) + 1);
const CHORD = { C: [36, 52, 55, 60], F: [41, 53, 57, 60], G: [43, 50, 55, 59], Am: [45, 52, 57, 60], E: [40, 52, 56, 59] };
export function readSong(key) {
  const read = (s) => { let at = 0; return s.trim().split(/\s+/).map((x) => { const [name, len = 1] = x.split(':'), one = { name, at, len: Number(len) }; at += one.len; return one; }); };
  const song = SONGS[key], notes = read(song.notes), chords = read(song.chords), end = (l) => l.at(-1).at + l.at(-1).len;
  for (const n of notes) { n.midi = midi(n.name); n.chord = CHORD[chords.find((c) => c.at >= n.at - 0.01 && c.at < n.at + n.len - 0.01)?.name]; }
  return { ...song, notes, length: end(notes), chordLength: end(chords) };
}

/* ---------- a piano, worked out from how real strings ring: many overtones, each fading at its own speed ---------- */
const cache = new Map(); let room;
function string(ctx, m) {
  if (cache.has(m)) return cache.get(m);
  const rate = ctx.sampleRate, f = 440 * 2 ** ((m - 69) / 12), secs = Math.min(3.2, 2.4 * 2 ** ((66 - m) / 26)), n = Math.floor(rate * secs), out = new Float32Array(n);
  const stiff = 0.0003 * 2 ** ((m - 60) / 14), bright = Math.min(1, 2 ** ((62 - m) / 30));
  for (let k = 1; k <= 12; k++) {
    const fk = f * k * Math.sqrt(1 + stiff * k * k); if (fk > rate * 0.42) break;
    const amp = bright ** (k - 1) * Math.abs(Math.sin(Math.PI * k / 8.3)) / k ** 1.15, fast = (2.2 + k * 1.1) * 2 ** ((m - 60) / 22);
    for (const [cents, share] of [[-0.6, 0.5], [0.7, 0.5]]) {
      const step = 2 * Math.PI * fk * 2 ** (cents / 1200) / rate;
      for (let i = 0; i < n; i++) { const t = i / rate; out[i] += Math.sin(step * i + k) * amp * share * (0.75 * Math.exp(-fast * t) + 0.25 * Math.exp(-fast * 0.28 * t)); }
    }
  }
  let soft = 0, top = 0;                              // the soft knock of the hammer, then smooth ends
  for (let i = 0; i < rate * 0.03; i++) { soft += (Math.random() * 2 - 1 - soft) * 0.12; out[i] += soft * 0.5 * Math.exp(-i / (rate * 0.007)); }
  for (let i = 0; i < n; i++) { out[i] *= Math.min(1, i / (rate * 0.002)) * Math.min(1, (n - i) / (rate * 0.15)); top = Math.max(top, Math.abs(out[i])); }
  for (let i = 0; i < n; i++) out[i] /= top;
  const buf = ctx.createBuffer(1, n, rate); buf.copyToChannel(out, 0); cache.set(m, buf); return buf;
}
function hall(ctx) {
  if (room) return room;
  const len = Math.floor(ctx.sampleRate * 1.3), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let s = 0; for (let i = 0; i < len; i++) { s += (Math.random() * 2 - 1 - s) * 0.35; d[i] = s * (1 - i / len) ** 3; } }
  room = ctx.createGain(); const wet = ctx.createGain(), conv = ctx.createConvolver(), glue = ctx.createDynamicsCompressor();
  conv.buffer = ir; wet.gain.value = 0.22; room.connect(glue); room.connect(conv).connect(wet).connect(glue); glue.connect(ctx.destination);
  return room;
}
export function strike(m, vol = 0.5, delay = 0) {
  const ctx = audio(); if (!ctx) return;
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = string(ctx, m); g.gain.value = vol;
  s.connect(g).connect(hall(ctx)); s.start(ctx.currentTime + delay);
}
// Work the notes out ahead of time, a few at a time, so the first tap is instant.
export async function tune(song) {
  const ctx = audio(); if (!ctx) return;
  for (const m of new Set(song.notes.flatMap((n) => [n.midi, ...(n.chord || [])]))) { string(ctx, m); await new Promise((r) => setTimeout(r)); }
}
