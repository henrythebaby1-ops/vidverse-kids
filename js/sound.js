// Kokoro voice clips plus tiny synthesised sound effects.
let token = 0;
const voice = globalThis.Audio ? new Audio() : null;   // no Audio when the tools load this file
let ctx;
export function say(key) {               // resolves when the clip ends, or when another one replaces it
  const mine = ++token; voice.pause();
  return new Promise((done) => {
    const end = () => { clearInterval(poll); clearTimeout(limit); done(mine === token); };
    const poll = setInterval(() => { if (mine !== token) end(); }, 100);
    const limit = setTimeout(end, 9000);
    voice.onended = end; voice.onerror = end;
    voice.src = `audio/${key}.m4a`; voice.play().catch(end);
  });
}
export function hush() { token++; voice.pause(); }
export const audio = () => ctx;
export function wake() { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); }
function tone(freq, at, len, type = 'sine', vol = 0.16, to = freq) {
  if (!ctx) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02);
}
export const fx = {
  pop: () => tone(420, 0, 0.11, 'sine', 0.2, 820),
  yes: () => [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle')),
  tick: () => tone(880, 0, 0.07, 'square', 0.05),
  no: () => { tone(300, 0, 0.18, 'sine', 0.16, 240); tone(240, 0.16, 0.22, 'sine', 0.16, 190); },
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.38, 'triangle')),
};
