import { things, icon, COLORS } from './art.js';
const r = (n) => Math.floor(Math.random() * n);
const between = (a, b) => a + r(b - a + 1);
const pick = (a) => a[r(a.length)];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const names = Object.keys(things);
const some = (n, from = names) => shuffle(from).slice(0, n);
const group = (name, n, gone = 0) => `<span class="group n${n > 6 ? 'many' : n}">${Array.from({ length: n }, (_, i) => `<i class="${i >= n - gone ? 'gone' : ''}">${things[name]()}</i>`).join('')}</span>`;
const sign = (k) => `<b class="sign">${icon[k]}</b>`;
const blank = `<b class="blank">${icon.ask}</b>`;
const numeral = (n) => `<span class="num">${n}<small>${'<u></u>'.repeat(n)}</small></span>`;
// Number answers right next to the correct one
const numbers = (answer, level) => {
  const near = shuffle([answer - 2, answer - 1, answer + 1, answer + 2].filter((n) => n >= 0 && n <= 20)).slice(0, level > 1 ? 3 : 2);
  return [answer, ...near].sort((a, b) => a - b).map((n) => ({ html: numeral(n), right: n === answer, say: 'n_' + n, label: String(n) }));
};
const pics = (right, wrong, draw = (n) => things[n]()) => shuffle([{ html: draw(right), right: true, label: right }, ...wrong.map((n) => ({ html: draw(n), label: n }))]);
const FOOD = ['apple', 'banana', 'strawberry', 'carrot', 'cookie'], PETS = ['fish', 'duck', 'cat'], TOYS = ['ball', 'balloon', 'hat', 'car'];

// Each game returns { ask: voice clip, scene: html, choices, cheer?: voice clip }. `level` grows from 0 to 5.
const games = {
  add(level) {
    const sum = between([2, 4, 5, 7, 8, 10][level], [5, 7, 10, 10, 12, 15][level]);
    const a = between(Math.max(1, sum - 9), Math.min(9, sum - 1)), b = sum - a, t = some(1)[0];
    return { ask: `add_${a}_${b}`, cheer: `added_${a}_${b}`, choices: numbers(sum, level),
      scene: `<div class="sum"><div>${group(t, a)}<em>${a}</em></div>${sign('plus')}<div>${group(t, b)}<em>${b}</em></div>${sign('equals')}${blank}</div>` };
  },
  sub(level) {
    const a = between([2, 3, 4, 5, 6, 7][level], [4, 5, 7, 8, 10, 10][level]), b = between(1, a - 1), t = some(1)[0];
    return { ask: `sub_${a}_${b}`, cheer: `subbed_${a}_${b}`, choices: numbers(a - b, level),
      scene: `<div class="sum one"><div>${group(t, a, b)}<span class="eq"><em>${a}</em>${sign('minus')}<em>${b}</em></span></div>${sign('equals')}${blank}</div>` };
  },
  count(level) { const n = between(2 + level * 2, 5 + level * 2), t = some(1)[0]; return { ask: 'count_' + t, scene: group(t, n), choices: numbers(n, level) }; },
  // Counting on, then by twos, then backwards
  missing(level) {
    const by = level > 2 ? pick([1, 2, -1]) : level > 1 ? pick([1, 2]) : 1, hole = r(4);
    const s = by < 0 ? between(4, 12) : between(1, by === 2 ? 8 : 4 + level * 2);
    return { ask: 'missing', choices: numbers(s + hole * by, level), scene: `<div class="train">${[0, 1, 2, 3].map((i) => i === hole ? blank : `<em>${s + i * by}</em>`).join('')}</div>` };
  },
  next(level) {
    const [a, b, c, d] = some(4);
    const unit = pick([[[a, b]], [[a, b], [a, a, b]], [[a, a, b], [a, b, b], [a, b, c]], [[a, b, c], [a, a, b, b], [a, b, b]], [[a, b, a, c], [a, a, b, b], [a, b, c]], [[a, b, a, c], [a, b, c, b], [a, a, b, c]]][level]);
    const len = unit.length === 2 ? 5 : unit.length === 3 ? 5 + r(3) : 6 + r(3); const row = Array.from({ length: len + 1 }, (_, i) => unit[i % unit.length]); const right = row.pop();
    return { ask: 'next', scene: `<div class="train">${row.map((n) => `<i>${things[n]()}</i>`).join('')}${blank}</div>`, choices: pics(right, [a, b, c, d].filter((n) => n !== right).slice(0, level > 1 ? 3 : 2)) };
  },
  // First the one that looks different, later the one that does not belong
  odd(level) {
    if (level < 2) { const [a, b] = some(2); return { ask: 'odd', scene: '', choices: shuffle([{ html: things[b](), right: true, label: b }, ...[1, 2, 3].map(() => ({ html: things[a](), label: a }))]) }; }
    const [home, away] = some(2, [FOOD, PETS, TOYS]);
    return { ask: 'belong', scene: '', choices: pics(some(1, away)[0], some(3, home)) };
  },
  shadow(level) {
    const [a, ...o] = some(level > 1 ? 4 : 3), turn = level > 2 ? pick([90, 180, 270]) : 0;
    return { ask: 'shadow', scene: `<div class="shadow" style="transform:rotate(${turn}deg)">${things[a]()}</div>`, choices: pics(a, o) };
  },
  size(level) {
    const big = r(2), sizes = level > 1 ? [46, 62, 80, 100] : [40, 65, 100], t = some(1)[0];
    return { ask: big ? 'biggest' : 'smallest', scene: '', choices: shuffle(sizes).map((s) => ({ html: `<span style="width:${s}%">${things[t]()}</span>`, right: s === (big ? 100 : sizes[0]), label: `${s}` })) };
  },
  compare(level) {
    const more = r(2), [t, u] = some(2), lo = between(1 + level, 3 + level), hi = lo + (level > 1 ? 1 : 2);
    return { ask: more ? 'more' : 'fewer', scene: '', choices: shuffle([[lo, t], [hi, level > 1 ? u : t]]).map(([n, k]) => ({ html: group(k, n), right: n === (more ? hi : lo), label: `${n}` })) };
  },
  color(level) { const [c, ...o] = some(4, Object.keys(COLORS)); return { ask: 'color_' + c, scene: '', choices: pics(c, o, (k) => things.balloon(COLORS[k])) }; },
  sort(level) {
    const [ask, yes, no] = [['eat', ['apple', 'banana', 'strawberry', 'carrot', 'cookie'], ['ball', 'car', 'hat', 'balloon', 'star']],
      ['animal', ['fish', 'duck', 'cat'], ['ball', 'car', 'hat', 'apple', 'flower', 'cookie']], ['wheels', ['car'], ['fish', 'apple', 'hat', 'flower', 'cat']]][r(3)];
    return { ask, scene: '', choices: pics(some(1, yes)[0], some(level > 1 ? 3 : 2, no)) };
  },
};
export const GAMES = games;
// Five rounds: adding, two more number games and two logic games. A step harder every second lesson.
export const LEVELS = 6;
// `streak` counts challenge rounds in a row, and each one adds a level.
export function makeLesson(done, streak = 0) {
  const level = Math.min(LEVELS - 1, 1 + Math.floor(done / 2) + streak);
  const math = some(2, ['count', 'sub', 'missing']);
  const logic = some(2, ['next', 'next', 'odd', 'shadow', 'size', 'compare', ...(level < 3 ? ['color', 'sort'] : [])]);
  if (logic[0] === logic[1]) logic[1] = 'odd';
  return [logic[0], math[0], 'add', logic[1], math[1]].map((g) => ({ game: g, ...games[g](level) }));
}
