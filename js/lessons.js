import { things, icon, COLORS } from './art.js';
const r = (n) => Math.floor(Math.random() * n);
const between = (a, b) => a + r(b - a + 1);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const names = Object.keys(things);
const some = (n, from = names) => shuffle(from).slice(0, n);
const group = (name, n, gone = 0) => `<span class="group n${n > 6 ? 'many' : n}">${Array.from({ length: n }, (_, i) => `<i class="${i >= n - gone ? 'gone' : ''}">${things[name]()}</i>`).join('')}</span>`;
const sign = (k) => `<b class="sign">${icon[k]}</b>`;
const blank = `<b class="blank">${icon.ask}</b>`;
const numeral = (n) => `<span class="num">${n}<small>${'<u></u>'.repeat(n)}</small></span>`;
// Three number answers near the right one
const numbers = (answer, max = 10) => {
  const near = shuffle([answer - 2, answer - 1, answer + 1, answer + 2].filter((n) => n >= 0 && n <= max)).slice(0, 2);
  return [answer, ...near].sort((a, b) => a - b).map((n) => ({ html: numeral(n), right: n === answer, say: 'n_' + n, label: String(n) }));
};
const pics = (right, wrong, draw = (n) => things[n]()) => shuffle([{ html: draw(right), right: true, label: right }, ...wrong.map((n) => ({ html: draw(n), label: n }))]);

// Each game returns { ask: voice clip, scene: html, choices, cheer?: voice clip }. `level` grows from 0 to 3.
const games = {
  add(level) {
    const top = 2 + level; const a = between(1, top), b = between(1, Math.min(top, 5)); const t = some(1)[0];
    return { ask: `add_${a}_${b}`, cheer: `added_${a}_${b}`, choices: numbers(a + b),
      scene: `<div class="sum"><div>${group(t, a)}<em>${a}</em></div>${sign('plus')}<div>${group(t, b)}<em>${b}</em></div>${sign('equals')}${blank}</div>` };
  },
  sub(level) {
    const a = between(2, Math.min(5, 3 + level)), b = between(1, a - 1); const t = some(1)[0];
    return { ask: `sub_${a}_${b}`, cheer: `subbed_${a}_${b}`, choices: numbers(a - b),
      scene: `<div class="sum"><div>${group(t, a, b)}<span class="eq"><em>${a}</em>${sign('minus')}<em>${b}</em></span></div>${sign('equals')}${blank}</div>` };
  },
  count(level) { const n = between(1 + level, 4 + level * 2), t = some(1)[0]; return { ask: 'count_' + t, scene: group(t, n), choices: numbers(n) }; },
  missing(level) {
    const s = between(1, Math.min(7, 2 + level * 2)), hole = between(1, 3);
    return { ask: 'missing', choices: numbers(s + hole), scene: `<div class="train">${[0, 1, 2, 3].map((i) => i === hole ? blank : `<em>${s + i}</em>`).join('')}</div>` };
  },
  next(level) {
    const [a, b, c] = some(3); const unit = level < 1 ? [a, b] : [[a, b], [a, a, b], [a, b, b], [a, b, c]][r(4)];
    const len = unit.length === 2 ? 5 : 5 + r(2); const row = Array.from({ length: len + 1 }, (_, i) => unit[i % unit.length]); const right = row.pop();
    return { ask: 'next', scene: `<div class="train">${row.map((n) => `<i>${things[n]()}</i>`).join('')}${blank}</div>`, choices: pics(right, [a, b, c].filter((n) => n !== right)) };
  },
  odd() { const [a, b] = some(2); return { ask: 'odd', scene: '', choices: shuffle([{ html: things[b](), right: true, label: b }, ...[1, 2, 3].map(() => ({ html: things[a](), label: a }))]) }; },
  shadow() { const [a, b, c] = some(3); return { ask: 'shadow', scene: `<div class="shadow">${things[a]()}</div>`, choices: pics(a, [b, c]) }; },
  size() {
    const big = r(2), t = some(1)[0], sizes = [40, 65, 100];
    return { ask: big ? 'biggest' : 'smallest', scene: '', choices: shuffle(sizes).map((s) => ({ html: `<span style="width:${s}%">${things[t]()}</span>`, right: s === (big ? 100 : 40), label: `${t} ${s}` })) };
  },
  compare(level) {
    const more = r(2), t = some(1)[0], lo = between(1, 2 + level), hi = lo + between(level > 1 ? 1 : 2, 3);
    return { ask: more ? 'more' : 'fewer', scene: '', choices: shuffle([lo, hi]).map((n) => ({ html: group(t, n), right: n === (more ? hi : lo), label: `${n}` })) };
  },
  color() { const [c, ...o] = some(4, Object.keys(COLORS)); return { ask: 'color_' + c, scene: '', choices: pics(c, o, (k) => things.balloon(COLORS[k])) }; },
  sort() {
    const [ask, yes, no] = [['eat', ['apple', 'banana', 'strawberry', 'carrot', 'cookie'], ['ball', 'car', 'hat', 'balloon', 'star']],
      ['animal', ['fish', 'duck', 'cat'], ['ball', 'car', 'hat', 'apple', 'flower', 'cookie']], ['wheels', ['car'], ['fish', 'apple', 'hat', 'flower', 'cat']]][r(3)];
    return { ask, scene: '', choices: pics(some(1, yes)[0], some(2, no)) };
  },
};
export const GAMES = games;
// Five rounds: always adding, one more number game, and three logic games, easiest first.
export function makeLesson(done) {
  const level = Math.min(3, Math.floor(done / 3));
  const math = some(1, done < 2 ? ['count'] : ['count', 'sub', 'missing']);
  const logic = some(3, ['next', 'odd', 'shadow', 'size', 'compare', 'color', 'sort']);
  return [logic[0], math[0], logic[1], 'add', logic[2]].map((g) => ({ game: g, ...games[g](level) }));
}
