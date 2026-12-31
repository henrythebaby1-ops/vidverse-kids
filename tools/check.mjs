// node tools/check.mjs : every game must have exactly one right answer, no twin choices, and a voice clip for each line.
import fs from 'node:fs'; import P from './phrases.mjs'; import { GAMES, LEVELS, makeQuestion } from '../js/lessons.js';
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
const played = new Set(); for (let i = 0; i < 5000; i++) played.add(makeQuestion(i % 12 - 2).game);
for (const g in GAMES) if (!played.has(g)) bad.add('never asked: ' + g);
const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
for (const [, k] of app.matchAll(/(?:say|askToLearn)\((?:v, )?'([a-z_0-9]+)'\)/g)) if (!P[k]) bad.add('app: no phrase ' + k);
const missing = Object.keys(P).filter((k) => { try { return fs.statSync(new URL(`../audio/${k}.m4a`, import.meta.url)).size < 2000; } catch { return true; } });
console.log('problems:', [...bad]); console.log('missing clips:', missing.length, missing.slice(0, 5));
process.exit(bad.size || missing.length ? 1 : 0);
