import { things, signs, shapes, clockFace, table, icon, COLORS } from './art.js';
const r = (n) => Math.floor(Math.random() * n);
const between = (a, b) => a + r(b - a + 1);
const pick = (a) => a[r(a.length)];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const names = Object.keys(things);
const some = (n, from = names) => shuffle(from).slice(0, n);
const group = (name, n, gone = 0) => `<span class="group n${n > 6 ? 'many' : n}">${Array.from({ length: n }, (_, i) => `<i class="${i >= n - gone ? 'gone' : ''}">${things[name]()}</i>`).join('')}</span>`;
const sign = (k) => `<b class="sign">${icon[k]}</b>`;
const blank = `<b class="blank">${icon.ask}</b>`;
const numeral = (n, dots) => `<span class="num">${n}${dots ? `<small>${'<u></u>'.repeat(n)}</small>` : ''}</span>`;
// Number answers right next to the correct one
const numbers = (answer, level) => {
  const near = shuffle([answer - 2, answer - 1, answer + 1, answer + 2].filter((n) => n >= 0 && n <= 20)).slice(0, level > 1 ? 3 : 2);
  return [answer, ...near].sort((a, b) => a - b).map((n) => ({ html: numeral(n, level < 3), right: n === answer, say: 'n_' + n, label: String(n) }));
};
const pics = (right, wrong, draw = (n) => things[n]()) => shuffle([{ html: draw(right), right: true, label: right }, ...wrong.map((n) => ({ html: draw(n), label: n }))]);
const FOOD = ['apple', 'banana', 'strawberry', 'carrot', 'cookie'], PETS = ['fish', 'duck', 'cat', 'dog', 'frog', 'mouse', 'bee'], TOYS = ['ball', 'balloon', 'hat', 'car', 'key', 'spoon', 'house', 'boat'];
export const RHYMES = [['cat', 'hat'], ['star', 'car'], ['tree', 'bee', 'key'], ['moon', 'spoon'], ['house', 'mouse'], ['dog', 'frog']];
export const OPPOSITES = [['happy', 'sad'], ['up', 'down'], ['full', 'empty'], ['hot', 'cold'], ['day', 'night']];
// Riddles, and pictures that could also fit so must not be offered with them
export const RIDDLES = { bee: ['flower'], key: [], spoon: [], moon: ['star', 'sun'], sun: ['star', 'moon'], boat: ['duck', 'fish', 'car'], house: ['mouse'], frog: [], duck: [], dog: [], cat: [], car: ['boat'], hat: [], carrot: ['apple'], tree: ['flower'], fish: ['boat', 'duck', 'frog'] };
export const IS_ARE = ['fish', 'duck', 'cat', 'dog', 'frog', 'bee', 'car', 'boat'];
export const LETTERS = [...new Set(names.map((n) => n[0]))];
export const PLACED = ['cat', 'ball', 'duck', 'mouse'];

// Each game returns { ask: voice clip, scene: html, choices, cheer?: voice clip }. `level` grows from 0 to 7.
const games = {
  add(level) {
    const sum = between([2, 4, 5, 7, 8, 10, 12, 14][level], [5, 7, 10, 10, 12, 15, 18, 20][level]);
    const a = between(Math.max(1, sum - 9), Math.min(11, sum - 1)), b = sum - a, t = some(1)[0];
    return { ask: `add_${a}_${b}`, cheer: `added_${a}_${b}`, choices: numbers(sum, level),
      scene: `<div class="sum"><div>${group(t, a)}<em>${a}</em></div>${sign('plus')}<div>${group(t, b)}<em>${b}</em></div>${sign('equals')}${blank}</div>` };
  },
  sub(level) {
    const a = between([2, 3, 4, 5, 6, 7, 9, 11][level], [4, 5, 7, 8, 10, 10, 12, 15][level]), b = between(level > 3 ? 2 : 1, Math.min(9, a - 1)), t = some(1)[0];
    return { ask: `sub_${a}_${b}`, cheer: `subbed_${a}_${b}`, choices: numbers(a - b, level),
      scene: `<div class="sum one"><div>${group(t, a, b)}<span class="eq"><em>${a}</em>${sign('minus')}<em>${b}</em></span></div>${sign('equals')}${blank}</div>` };
  },
  count(level) { const n = between(2 + level * 2, 5 + level * 2), t = some(1)[0]; return { ask: 'count_' + t, scene: group(t, n), choices: numbers(n, level) }; },
  // Counting on, then by twos, then backwards, then by threes and fives
  missing(level) {
    const by = level > 6 ? pick([2, 3, 5, -1, -2, -3]) : level > 4 ? pick([2, 3, -1, -2]) : level > 2 ? pick([1, 2, -1]) : level > 1 ? pick([1, 2]) : 1, hole = r(4);
    const s = by < 0 ? between(-3 * by + 1, Math.min(20, 8 + level * 2)) : between(1, Math.min(20 - 3 * by, 4 + level * 2));
    return { ask: 'missing', choices: numbers(s + hole * by, level), scene: `<div class="train">${[0, 1, 2, 3].map((i) => i === hole ? blank : `<em>${s + i * by}</em>`).join('')}</div>` };
  },
  next(level) {
    const [a, b, c, d] = some(4);
    const unit = pick([[[a, b]], [[a, b], [a, a, b]], [[a, a, b], [a, b, b], [a, b, c]], [[a, b, c], [a, a, b, b], [a, b, b]], [[a, b, a, c], [a, a, b, b], [a, b, c]], [[a, b, a, c], [a, b, c, b], [a, a, b, c]], [[a, b, c, d], [a, b, b, c], [a, a, b, c]], [[a, b, c, d], [a, b, b, c], [a, b, a, c], [a, b, c, c]]][level]);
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
    const [a, ...o] = some(level > 1 ? 4 : 3, names.filter((n) => !['cookie', 'moon'].includes(n))), turn = level > 2 ? pick([90, 180, 270]) : 0;
    return { ask: 'shadow', scene: `<div class="shadow" style="transform:rotate(${turn}deg)">${things[a]()}</div>`, choices: pics(a, o) };
  },
  size(level) {
    const big = r(2), sizes = level > 4 ? [67, 78, 89, 100] : level > 1 ? [46, 62, 80, 100] : [40, 65, 100], t = some(1)[0];
    return { ask: big ? 'biggest' : 'smallest', scene: '', choices: shuffle(sizes).map((s) => ({ html: `<span style="width:${s}%">${things[t]()}</span>`, right: s === (big ? 100 : sizes[0]), label: `${s}` })) };
  },
  compare(level) {
    const more = r(2), [t, u] = some(2), lo = between(Math.min(5, 1 + level), Math.min(8, 3 + level)), hi = lo + (level > 1 ? 1 : 2);
    return { ask: more ? 'more' : 'fewer', scene: '', choices: shuffle([[lo, t], [hi, level > 1 ? u : t]]).map(([n, k]) => ({ html: group(k, n), right: n === (more ? hi : lo), label: `${n}` })) };
  },
  color(level) { const [c, ...o] = some(4, Object.keys(COLORS)); return { ask: 'color_' + c, scene: '', choices: pics(c, o, (k) => things.balloon(COLORS[k])) }; },
  sort(level) {
    const [ask, yes, no] = [['eat', ['apple', 'banana', 'strawberry', 'carrot', 'cookie'], ['ball', 'car', 'hat', 'balloon', 'star']],
      ['animal', ['fish', 'duck', 'cat'], ['ball', 'car', 'hat', 'apple', 'flower', 'cookie']], ['wheels', ['car'], ['fish', 'apple', 'hat', 'flower', 'cat']]][r(3)];
    return { ask, scene: '', choices: pics(some(1, yes)[0], some(level > 1 ? 3 : 2, no)) };
  },

  /* ----- words ----- */
  // Hear a word and find it; later, a riddle
  name(level) {
    const riddle = level > 3, a = pick(riddle ? Object.keys(RIDDLES) : names), n = level > 1 ? 3 : 2;
    return { ask: (riddle ? 'riddle_' : 'find_') + a, scene: '', choices: pics(a, some(n, names.filter((x) => x !== a && !(riddle && RIDDLES[a].includes(x))))) };
  },
  // One duck or ducks; later only "is" and "are" tell them apart
  plural(level) {
    const verbs = level > 3, [a, b] = verbs ? some(2, IS_ARE) : some(2, names.filter((n) => n !== 'fish')), many = r(2), n = between(2, 4);
    const all = [[a, 1], [a, n], [b, 1], [b, n]].map(([t, k]) => ({ html: group(t, k), right: t === a && (k > 1) === !!many, label: `${k} ${t}` }));
    return { ask: (verbs ? ['is_', 'are_'] : ['one_', 'many_'])[many] + a, scene: '', choices: shuffle(level > 1 ? all : all.slice(0, 2)) };
  },
  rhyme(level) {
    const set = pick(RHYMES), [a, b] = some(2, set), others = names.filter((n) => !set.includes(n));
    return { ask: 'rhyme_' + a, scene: `<div class="shadow plain">${things[a]()}</div>`, choices: pics(b, some(level > 2 ? 3 : 2, others)) };
  },
  opposite(level) {
    const pair = pick(OPPOSITES), [a, b] = shuffle(pair), others = some(level > 2 ? 3 : 2, OPPOSITES.filter((p) => p !== pair)).map((p) => pick(p));
    return { ask: 'opp_' + a, scene: `<div class="shadow plain">${signs[a]()}</div>`, choices: pics(b, others, (k) => signs[k]()) };
  },
  where() { const t = pick(PLACED), w = ['on', 'under', 'next'], a = pick(w); return { ask: `${a}_${t}`, scene: '', choices: pics(a, w.filter((x) => x !== a), (k) => table(t, k)) }; },
  not() { const [ask, no, yes] = pick([['not_animal', PETS, [...FOOD, ...TOYS]], ['not_food', FOOD, [...PETS.filter((p) => p !== 'fish'), ...TOYS]]]); return { ask, scene: '', choices: pics(pick(yes), some(3, no)) }; },
  letter(level) {
    const l = pick(LETTERS), a = pick(names.filter((n) => n[0] === l));
    return { ask: 'letter_' + l, scene: `<div class="train"><em>${l.toUpperCase()}</em></div>`, choices: pics(a, some(level > 2 ? 3 : 2, names.filter((n) => n[0] !== l))) };
  },

  /* ----- more challenges ----- */
  // Three numbers added together
  add3(level) {
    const top = 2 + Math.floor(level / 2), n = [between(1, top), between(1, top), between(1, top)];
    return { ask: 'altogether', scene: `<div class="sum">${n.map((x) => `<em>${x}</em>`).join(sign('plus'))}${sign('equals')}${blank}</div>`, choices: numbers(n[0] + n[1] + n[2], level) };
  },
  bignumber(level) {
    const big = r(2), from = between(0, Math.min(14, level * 2)), n = some(level > 1 ? 4 : 3, Array.from({ length: 7 }, (_, i) => from + i)), goal = big ? Math.max(...n) : Math.min(...n);
    return { ask: big ? 'num_big' : 'num_small', scene: '', choices: n.map((x) => ({ html: numeral(x, false), right: x === goal, say: 'n_' + x, label: String(x) })) };
  },
  // Hear a number and find it
  numeral(level) {
    const a = between(1 + level, Math.min(20, 6 + level * 2)), near = shuffle([a - 3, a - 2, a - 1, a + 1, a + 2, a + 3, a > 10 ? a - 10 : a + 10].filter((n) => n > 0 && n <= 20)).slice(0, level > 1 ? 3 : 2);
    return { ask: 'see_' + a, scene: '', choices: shuffle([a, ...near]).map((n) => ({ html: numeral(n, false), right: n === a, label: String(n) })) };
  },
  time(level) { const [a, ...o] = some(level > 3 ? 4 : 3, Array.from({ length: 12 }, (_, i) => i + 1)); return { ask: 'time_' + a, scene: '', choices: pics(a, o, clockFace) }; },
  shape(level) { const [a, ...o] = some(level > 1 ? 4 : 3, Object.keys(shapes)); return { ask: 'shape_' + a, scene: '', choices: pics(a, o, (k) => shapes[k]()) }; },
  sides(level) {
    const SIDES = { 3: ['triangle'], 4: ['square', 'rectangle', 'diamond'], 5: ['pentagon'], 6: ['hexagon'] }, n = pick(level > 3 ? [3, 4, 5, 6] : [3, 4]);
    return { ask: 'sides_' + n, scene: '', choices: pics(pick(SIDES[n]), some(3, ['circle', 'oval', 'heart', ...Object.keys(SIDES).filter((k) => k !== String(n)).map((k) => pick(SIDES[k]))]), (k) => shapes[k]()) };
  },
  // Look carefully: one of the pictures goes away
  memory(level) {
    const n = level > 4 ? 5 : level > 1 ? 4 : 3, all = some(n + 3), row = all.slice(0, n), gone = pick(row);
    return { ask: 'memory', scene: `<div class="train">${row.map((k) => `<i class="${k === gone ? 'vanish' : ''}">${things[k]()}</i>`).join('')}</div>`, choices: pics(gone, all.slice(n, n + (level > 1 ? 3 : 2))) };
  },
  weight(level) {
    const heavy = ['house', 'car', 'boat', 'tree'], light = ['bee', 'flower', 'key', 'spoon', 'strawberry', 'cookie', 'balloon'], up = r(2), n = level > 1 ? 3 : 2;
    return { ask: up ? 'heaviest' : 'lightest', scene: '', choices: up ? pics(pick(heavy), some(n, light)) : pics(pick(light), some(n, heavy)) };
  },
  // See a picture and find its first letter
  starts(level) {
    const a = pick(names), l = a[0];
    return { ask: 'starts_' + a, scene: `<div class="shadow plain">${things[a]()}</div>`, choices: pics(l, some(level > 2 ? 3 : 2, LETTERS.filter((x) => x !== l)), (x) => `<span class="num">${x.toUpperCase()}</span>`) };
  },
};
export const GAMES = games;
export const LEVELS = 8;
const KINDS = {
  math: ['add', 'add', 'sub', 'sub', 'missing', 'count', 'add3', 'bignumber', 'numeral', 'time'],
  words: ['name', 'name', 'plural', 'rhyme', 'opposite', 'where', 'not', 'letter', 'starts'],
  logic: ['next', 'next', 'odd', 'shadow', 'compare', 'size', 'shape', 'sides', 'memory', 'weight'],
};
const FROM = { add3: 3, time: 2, sides: 2, starts: 2 };   // the level a game first turns up at
// What makes a question the same one: what is asked, its numbers, and the answer
const nameOf = (q) => [q.ask, ...(q.scene.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ' ').match(/\d+/g) || []), q.choices.find((c) => c.right).label].join(' ');
// Moves between numbers, words and puzzles, so the same kind never comes twice running.
// `known` maps questions already answered right to when that was. New ones come first; once a level has
// nothing new left, the one answered longest ago comes back.
let last = '', before = '', recent = [];
export function makeQuestion(skill, only, game, known = {}) {
  const level = Math.max(0, Math.min(LEVELS - 1, Math.floor(skill)));
  let best;
  for (let i = 0; i < 120; i++) {
    const kind = game ? Object.keys(KINDS).find((k) => KINDS[k].includes(game)) || 'logic' : only || pick(Object.keys(KINDS).filter((k) => k !== last));
    const g = game || pick([...KINDS[kind], ...(kind === 'logic' && level < 2 ? ['color', 'sort'] : [])].filter((x) => x !== before && level >= (FROM[x] || 0)));
    const q = { game: g, kind, ...games[g](level) }; q.id = nameOf(q);
    const age = recent.includes(q.id) ? Infinity : known[q.id] || 0;
    if (!best || age < best.age) best = { q, age };
    if (!age) break;
  }
  last = best.q.kind; before = best.q.game; recent = [...recent, best.q.id].slice(-4);
  return best.q;
}
