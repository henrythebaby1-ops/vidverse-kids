// Teach mode: worked examples for every kind of question, shown one small step at a time.
// A step is { html?: new picture, lit?: parts to light up, out?: parts that go away, say: voice clip }.
import { things, signs, shapes, clockFace, table, icon, COLORS } from './art.js';

const t = (k) => things[k](), part = (k, html, cls = '') => `<i data-k="${k}" class="${cls}">${html}</i>`;
const row = (list, cls = '') => `<div class="ex ${cls}">${list.map((h, k) => part(k, h)).join('')}</div>`;
const big = (n) => `<b class="big">${n}</b>`, times = (k, n) => Array(n).fill(t(k));
const solo = (html) => row([html], 'solo');
const count = (n, from = 0) => Array.from({ length: n }, (_, i) => ({ lit: [from + i], say: 'n_' + (i + 1) }));
// Groups with plus signs between them
const plus = (k, sizes) => { let i = 0; return `<div class="ex small">${sizes.map((n) => `<span>${Array.from({ length: n }, () => part(i++, t(k))).join('')}</span>`).join(`<b class="sign">${icon.plus}</b>`)}</div>`; };
const piles = (k, sizes) => { let i = 0; return `<div class="ex small piles">${sizes.map((n) => `<span>${Array.from({ length: n }, () => part(i++, t(k))).join('')}</span>`).join('')}</div>`; };
// The part marked with a question mark shows itself when it lights up
const mystery = (list, hole) => `<div class="ex ${list.length > 5 ? 'small' : ''}">${list.map((h, k) => part(k, k === hole ? `<s>${icon.ask}</s><span>${h}</span>` : h, k === hole ? 'q' : '')).join('')}</div>`;
const CORNERS = { 3: [[50, 10], [94, 86], [6, 86]], 4: [[14, 14], [86, 14], [86, 86], [14, 86]], 5: [[50, 8], [93, 39], [77, 88], [23, 88], [7, 39]], 6: [[27, 12], [73, 12], [96, 50], [73, 88], [27, 88], [4, 50]] };
const edges = (n) => `<div class="ex solo edges"><i class="lit"><svg viewBox="0 0 100 100"><path d="M${CORNERS[n].map((p) => p.join(' ')).join('L')}z" fill="#d6ecfa"/>${CORNERS[n].map(([x, y], k) => { const [a, b] = CORNERS[n][(k + 1) % n]; return `<line data-k="${k}" x1="${x}" y1="${y}" x2="${a}" y2="${b}"/>`; }).join('')}</svg></i></div>`;
const sides = (n, say) => [{ html: edges(n), say }, ...count(n), { say: 't_side' + n }];
const spell = (list) => list.map(([k, say]) => ({ html: row([big(k[0].toUpperCase()), t(k)]), lit: [0, 1], say }));

export const LESSONS = {
  count: () => [{ html: row(times('apple', 4)), say: 't_count' }, ...count(4), { say: 't_count2' }, { html: row(times('duck', 6)), say: 't_again' }, ...count(6)],
  add: () => [{ html: plus('apple', [2, 1]), say: 't_add' }, ...count(3), { say: 'added_2_1' }, { html: plus('star', [3, 2]), say: 't_again' }, ...count(5), { say: 'added_3_2' }],
  add3: () => [{ html: plus('ball', [1, 2, 1]), say: 't_add3' }, ...count(4), { html: plus('flower', [2, 2, 1]), say: 't_again' }, ...count(5)],
  sub: () => [{ html: row(times('ball', 5)), say: 't_sub' }, { out: [3, 4], say: 't_gone2' }, ...count(3), { say: 'subbed_5_2' }, { html: row(times('cookie', 4)), say: 't_again' }, { out: [3], say: 't_gone1' }, ...count(3), { say: 'subbed_4_1' }],
  missing: () => [{ html: mystery([1, 2, 3, 4].map(big), 2), say: 't_missing' }, ...[1, 2, 3, 4].map((n, k) => ({ lit: [k], say: 'n_' + n })), { html: mystery([2, 4, 6, 8].map(big), 3), say: 't_twos' }, ...[2, 4, 6, 8].map((n, k) => ({ lit: [k], say: 'n_' + n }))],
  bignumber: () => [[2, 5, 't_bignum', 't_5_2'], [3, 7, 't_again', 't_7_3']].flatMap(([a, b, first, end]) => [
    { html: row([a, b].map((n) => big(n) + `<span class="dots">${'<u></u>'.repeat(n)}</span>`)), say: first }, { lit: [0], say: 'n_' + a }, { lit: [1], say: 'n_' + b }, { say: end }]),
  numeral: (ask) => { const n = Number(ask.split('_')[1]) || 7; return [{ html: row([1, 2, 3, 4, 5].map(big)), say: 't_numeral' }, ...count(5), { html: solo(big(n)), lit: [0], say: 'n_' + n }]; },
  time: () => [{ html: solo(clockFace(3)), say: 't_time' }, { say: 't_time3' }, { html: solo(clockFace(7)), say: 't_time7' }],
  shape: (ask) => [...new Set([ask.split('_')[1], 'circle', 'triangle', 'square', 'rectangle'])].filter((k) => shapes[k]).slice(0, 4).map((k) => ({ html: solo(shapes[k]()), say: 't_shape_' + k })),
  sides: (ask) => { const n = Number(ask.split('_')[1]); return [...sides(3, 't_sides'), ...sides(4, 't_again'), ...(n > 4 ? sides(n, 't_again') : []), { html: solo(shapes.circle()), say: 't_round' }]; },
  memory: () => [{ html: row(['cat', 'car', 'sun'].map(t)), say: 't_memory' }, ...['cat', 'car', 'sun'].map((k, i) => ({ lit: [i], say: 'it_' + k })), { out: [1], say: 't_memory2' }],
  weight: () => [{ html: row([t('house'), t('flower')]), say: 't_weight' }, { lit: [0], say: 't_heavy' }, { lit: [1], say: 't_light' }, { html: row([t('car'), t('spoon')]), say: 't_again' }, { lit: [0], say: 't_heavy2' }, { lit: [1], say: 't_light2' }],
  letter: () => [{ html: row([big('B'), t('ball')]), say: 't_letter' }, ...spell([['ball', 't_ball'], ['cat', 't_cat'], ['sun', 't_sun']])],
  starts: () => LESSONS.letter(),
  next: () => [['star', 'ball', 'star', 'ball', 'star', 'ball'], ['cat', 'cat', 'dog', 'cat', 'cat', 'dog']].flatMap((p, j) => [
    { html: mystery(p.map(t), 5), say: j ? 't_again' : 't_next' }, ...p.map((k, i) => ({ lit: [i], say: 'it_' + k })), { say: j ? 't_next_dog' : 't_next_ball' }]),
  odd: () => [{ html: row([t('apple'), t('apple'), t('car'), t('apple')]), say: 't_odd' }, { lit: [2], say: 't_odd2' }, { html: row(['apple', 'banana', 'ball', 'cookie'].map(t)), lit: [0, 1, 3], say: 't_odd3' }, { lit: [2], say: 't_odd4' }],
  shadow: () => [['duck', 't_shadow', 't_shadow2'], ['tree', 't_again', 't_shadow3']].flatMap(([k, a, b]) => [{ html: row([`<span class="dark">${t(k)}</span>`]), say: a }, { html: row([`<span class="dark">${t(k)}</span>`, t(k)]), lit: [0, 1], say: b }]),
  compare: () => [{ html: piles('star', [5, 2]), say: 't_compare' }, ...count(5), ...count(2, 5), { say: 't_compare2' }],
  size: () => [{ html: row([45, 70, 100].map((s) => `<span style="width:${s}%">${t('ball')}</span>`), 'wide'), say: 't_size' }, { lit: [2], say: 't_big' }, { lit: [0], say: 't_small' }],
  color: () => [{ html: row(Object.values(COLORS).map((c) => things.balloon(c))), say: 't_color' }, ...Object.keys(COLORS).map((c, i) => ({ lit: [i], say: 'it_' + c }))],
  sort: () => [{ html: row(['apple', 'banana', 'cookie'].map(t)), lit: [0, 1, 2], say: 't_sort' }, { html: row(['ball', 'hat'].map(t)), lit: [0, 1], say: 't_sort2' }, { html: row(['fish', 'duck', 'cat'].map(t)), lit: [0, 1, 2], say: 't_sort3' }, { html: solo(t('car')), lit: [0], say: 't_sort4' }],
  name: () => [{ html: row(['spoon', 'key', 'hat'].map(t)), say: 't_name' }, { say: 'riddle_key' }, { lit: [1], say: 't_name2' }, { html: row(['cat', 'duck', 'dog'].map(t)), say: 'riddle_duck' }, { lit: [1], say: 't_name3' }],
  plural: () => [{ html: solo(t('cat')), say: 't_one' }, { html: row(times('cat', 3)), lit: [0, 1, 2], say: 't_many' }, { html: solo(t('duck')), say: 't_is' }, { html: row(times('duck', 3)), lit: [0, 1, 2], say: 't_are' }],
  rhyme: () => [{ html: row(['cat', 'hat'].map(t)), say: 't_rhyme' }, { lit: [0, 1], say: 't_rhyme1' }, { html: row(['moon', 'spoon'].map(t)), lit: [0, 1], say: 't_rhyme2' }, { html: row(['bee', 'tree'].map(t)), lit: [0, 1], say: 't_rhyme3' }],
  opposite: () => [{ html: row(['hot', 'cold'].map((k) => signs[k]())), say: 't_opp' }, ...[['hot', 'cold'], ['up', 'down'], ['full', 'empty'], ['day', 'night'], ['happy', 'sad']].map((p, i) => ({ html: row(p.map((k) => signs[k]())), lit: [0, 1], say: 't_opp' + (i + 1) }))],
  where: () => ['on', 'under', 'next'].map((w) => ({ html: solo(table('ball', w)), say: 't_where_' + w })),
  not: () => [{ html: row(['cat', 'dog', 'car', 'fish'].map(t)), say: 't_not' }, { lit: [0, 1, 3], say: 't_not2' }, { lit: [2], say: 't_not3' }],
};
// Kinds worth a lesson of their own on the daily plan
export const TOPICS = {
  math: ['add', 'missing', 'sub', 'time', 'bignumber', 'count', 'numeral'],
  words: ['rhyme', 'opposite', 'plural', 'where', 'letter', 'not', 'name', 'starts'],
  logic: ['sides', 'next', 'weight', 'shape', 'odd', 'memory', 'compare', 'shadow', 'size'],
};
