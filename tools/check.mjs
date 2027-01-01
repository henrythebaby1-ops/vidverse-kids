// node tools/check.mjs : every game must have exactly one right answer, no twin choices, and a voice clip for each line.
import fs from 'node:fs'; import { LESSONS } from '../js/teach.js'; import P from '../js/phrases.js'; import { SONGS, readSong } from '../js/music.js'; import { lanes, songPics } from '../js/piano.js'; import { planDay } from '../js/day.js'; import { PICTURES } from '../js/paint.js'; import { GAMES, LEVELS, makeQuestion } from '../js/lessons.js';
const bad = new Set();
for (const [g, make] of Object.entries(GAMES)) for (let lv = 0; lv < LEVELS; lv++) for (let i = 0; i < 3000; i++) {
  const q = make(lv), right = q.choices.filter((c) => c.right);
  if (right.length !== 1) bad.add(`${g}: ${right.length} right answers`);
  if (g !== 'odd' && new Set(q.choices.map((c) => c.html)).size !== q.choices.length) bad.add(`${g}: twin choices`);
  if (q.ask === 'odd' && q.choices.filter((c) => c.html === right[0].html).length !== 1) bad.add('odd: not odd');
  if (q.choices.length < 2) bad.add(`${g}: too few choices`);
  for (const k of [q.ask, q.cheer, ...q.choices.map((c) => c.say)]) if (k && !P[k]) bad.add(`${g}: no phrase ${k}`);
  const m = /^(add|sub)_(\d+)_(\d+)$/.exec(q.ask);
  if (m && Number(right[0].label) !== (m[1] === 'add' ? +m[2] + +m[3] : m[2] - m[3])) bad.add(`${g}: wrong sum`);
}
for (const g in GAMES) {
  if (!P['hint_' + g]) bad.add('no hint: ' + g);
  if (!LESSONS[g]) { bad.add('no lesson: ' + g); continue; }
  for (let i = 0; i < 300; i++) {
    let html = '';
    for (const s of LESSONS[g](GAMES[g](i % LEVELS).ask)) {
      html = s.html || html; if (!P[s.say]) bad.add(`lesson ${g}: no phrase ${s.say}`);
      if (/undefined|NaN/.test(html)) bad.add(`lesson ${g}: broken picture`);
      for (const k of [...(s.lit || []), ...(s.out || [])]) if (!html.includes(`data-k="${k}"`)) bad.add(`lesson ${g}: no part ${k}`);
    }
  }
}
// A child who gets everything right: how soon does a question come back?
{ const known = {}; let skill = 1, n = 0, repeats = 0, first = 0;
  for (; n < 1500; n++) { const q = makeQuestion(skill, '', '', known); if (known[q.id]) { repeats++; first ||= n; } known[q.id] = n + 1; if (n % 5 === 4) skill = Math.min(LEVELS - 1, skill + 1); }
  console.log(`first repeat after ${first || n} right answers, ${repeats} repeats in ${n}`); if (first && first < 300) bad.add('repeats too soon'); }
const played = new Set(); for (let i = 0; i < 5000; i++) played.add(makeQuestion(i % 12 - 2).game);
for (const g in GAMES) if (!played.has(g)) bad.add('never asked: ' + g);
for (const f of ['app', 'piano', 'paint']) {
  const code = fs.readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8');
  for (const [, k] of code.matchAll(/'((?:g|t|day|song|paint|start|wrong|time|rush|w)_[a-z0-9_]+)'/g)) if (!P[k] && !/^(w_)$/.test(k)) bad.add(`${f}: no phrase ${k}`);
}
for (const k in SONGS) {
  const s = readSong(k), l = lanes(s.notes);
  if (Math.abs(s.length - s.chordLength) > 0.01) bad.add(`${k}: melody ${s.length} beats, chords ${s.chordLength}`);
  if (s.notes.some((n) => !(n.midi > 50 && n.midi < 90))) bad.add(k + ': odd note');
  if (l.some((x) => !(x >= 0 && x < 4)) || new Set(l).size < 4) bad.add(k + ': lanes ' + [...new Set(l)]);
  if (l.some((x, i) => i && x === l[i - 1] && s.notes[i].midi !== s.notes[i - 1].midi)) bad.add(k + ': different notes in one lane');
  if (!songPics[k]) bad.add(k + ': no picture');
}
for (const k in PICTURES) for (const p of PICTURES[k].parts) if (Array.isArray(p) && (p.length !== 4 || /NaN|undefined/.test(p[1]))) bad.add(k + ': bad part');
for (let n = 20000; n < 20400; n++) {
  const a = planDay(n), b = planDay(n + 1), ids = a.videos.map((v) => v.id);
  if (new Set(a.worlds).size !== 3 || a.worlds.some((w) => b.worlds.includes(w))) bad.add('day ' + n + ': video types repeat');
  if (new Set(ids).size !== ids.length || ids.length !== a.worlds.reduce((t, w) => t + w.videos.length, 0)) bad.add('day ' + n + ': videos');
  if (new Set([...a.tasks, ...a.games].map((g) => g.to)).size !== 9 || a.games.every((g) => b.games.some((h) => h.to === g.to))) bad.add('day ' + n + ': games');
  if (a.tasks.some((t, i) => !t.key || t.key === b.tasks[i].key)) bad.add('day ' + n + ': tasks');
}
const missing = Object.keys(P).filter((k) => { try { return fs.statSync(new URL(`../audio/${k}.m4a`, import.meta.url)).size < 2000; } catch { return true; } });
console.log('problems:', [...bad]); console.log('missing clips:', missing.length, missing.slice(0, 5));
process.exit(bad.size || missing.length ? 1 : 0);
