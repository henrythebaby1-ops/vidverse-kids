// Color by number. Pick a color, then tap every part with its number.
// The second time a picture is painted its numbers turn into little sums.
import { $, $$, btn, party } from './ui.js';
import { icon } from './art.js';
import { say, fx } from './sound.js';

const C = { red: '#ec4141', orange: '#ff8a1f', yellow: '#ffcf2e', green: '#4fb84d', sky: '#8fd3f7', blue: '#2f7fe8', purple: '#8a55d7', pink: '#f58ab4', brown: '#9a6a3c' };
const box = (x, y, w, h, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`, dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const oval = (x, y, a, b, t = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${t} ${x} ${y})"/>`, path = (d) => `<path d="${d}"/>`;
const arc = (r) => path(`M${100 - r} 160a${r} ${r} 0 0 1 ${2 * r} 0z`);
const eye = (x, y) => `<g class="deco"><circle cx="${x}" cy="${y}" r="5" fill="#22304f"/></g>`;
// Each part: [color, shape, where its number goes]. Later parts lie on top. A lone string is a fixed detail.
export const PICTURES = {
  fish: { name: 'A happy fish', parts: [['sky', box(0, 0, 200, 200), 24, 28], ['green', path('M20 200c-10-30 16-40 4-70 22 20 6 44 18 70z'), 25, 180], ['green', path('M160 200c-8-26 14-32 6-56 22 18 8 38 16 56z'), 173, 182], ['yellow', path('M136 100l50-40v80z'), 168, 100], ['red', path('M76 66q24-40 50-8z'), 100, 52], ['orange', oval(90, 100, 62, 40), 74, 112], ['red', path('M96 100q34-4 30 24-24 2-30-24z'), 114, 113], eye(48, 90)] },
  rainbow: { name: 'A rainbow', parts: [['sky', box(0, 0, 200, 160), 16, 60], ['red', arc(92), 100, 77], ['orange', arc(76), 100, 93], ['yellow', arc(60), 100, 109], ['green', arc(44), 100, 125], ['blue', arc(28), 100, 146], ['green', box(0, 160, 200, 40), 100, 181], ['yellow', dot(28, 28, 20), 28, 28]] },
  flower: { name: 'A pretty flower', parts: [['sky', box(0, 0, 200, 200), 22, 24], ['green', box(94, 96, 12, 66), 100, 148], ['green', oval(128, 134, 24, 11, -28), 128, 134], ['green', oval(72, 134, 24, 11, 28), 72, 134], ...[0, 60, 120, 180, 240, 300].map((a) => { const x = 100 + 36 * Math.sin(a * Math.PI / 180), y = 66 - 36 * Math.cos(a * Math.PI / 180); return ['pink', dot(x, y, 20), x, y]; }), ['yellow', dot(100, 66, 21), 100, 66], ['orange', path('M62 160h76l-10 40H72z'), 100, 181]] },
  boat: { name: 'A sailing boat', parts: [['sky', box(0, 0, 200, 160), 30, 90], ['yellow', dot(34, 34, 22), 34, 34], ['blue', path('M0 140q25-16 50 0t50 0 50 0 50 0v60H0z'), 24, 178], ['brown', box(96, 22, 8, 100), 100, 113], ['red', path('M108 26l58 80h-58z'), 126, 84], ['orange', path('M92 40l-42 66h42z'), 78, 88], ['purple', path('M36 118h132q-10 44-38 44H72q-28 0-36-44z'), 100, 140]] },
  house: { name: 'A cozy house', parts: [['sky', box(0, 0, 200, 160), 24, 80], ['yellow', dot(30, 30, 20), 30, 30], ['green', box(0, 156, 200, 44), 24, 180], ['orange', box(52, 86, 96, 86), 100, 98], ['red', path('M38 90L100 28l62 62z'), 100, 68], ['brown', box(88, 124, 26, 48, 4), 101, 148], ['blue', box(60, 112, 22, 22, 3), 71, 123], ['blue', box(120, 112, 22, 22, 3), 131, 123], ['brown', box(172, 116, 10, 46), 177, 148], ['green', dot(177, 96, 20), 177, 96]] },
  butterfly: { name: 'A butterfly', parts: [['green', box(0, 0, 200, 200), 100, 18], ['purple', oval(54, 72, 42, 34, 24), 34, 58], ['purple', oval(146, 72, 42, 34, -24), 166, 58], ['pink', oval(62, 136, 32, 27, -24), 46, 150], ['pink', oval(138, 136, 32, 27, 24), 154, 150], ['yellow', dot(66, 82, 14), 66, 82], ['yellow', dot(134, 82, 14), 134, 82], ['orange', dot(70, 128, 12), 70, 128], ['orange', dot(130, 128, 12), 130, 128], ['brown', oval(100, 104, 13, 56), 100, 116], eye(95, 64), eye(105, 64)] },
  rocket: { name: 'A space rocket', parts: [['blue', box(0, 0, 200, 200), 26, 110], ['yellow', dot(36, 38, 22), 36, 38], ['purple', dot(166, 152, 22), 166, 152], ['orange', path('M84 146h32l-16 48z'), 100, 160], ['red', path('M72 96l-26 50 30-6z'), 64, 128], ['red', path('M128 96l26 50-30-6z'), 136, 128], ['sky', path('M100 14c36 30 40 84 24 132H76C60 98 64 44 100 14z'), 100, 126], ['red', path('M100 14c16 13 26 30 30 48H70c4-18 14-35 30-48z'), 100, 47], ['yellow', dot(100, 88, 17), 100, 88]] },
  icecream: { name: 'Ice cream', parts: [['sky', box(0, 0, 200, 200), 26, 30], ['brown', path('M62 112h76l-38 84z'), 100, 146], ['pink', dot(74, 96, 30), 66, 100], ['green', dot(126, 96, 30), 134, 100], ['yellow', dot(100, 58, 32), 100, 60], ['red', dot(100, 21, 13), 100, 21]] },
  caterpillar: { name: 'A caterpillar', parts: [['sky', box(0, 0, 200, 150), 100, 28], ['green', box(0, 146, 200, 54), 100, 184], ['purple', dot(174, 132, 24), 178, 134], ['blue', dot(144, 120, 26), 148, 122], ['yellow', dot(112, 130, 26), 114, 134], ['orange', dot(80, 118, 26), 82, 124], ['red', dot(44, 104, 34), 44, 118], eye(32, 94), eye(56, 94), '<g class="deco"><path d="M30 72L20 50M58 72l10-22" stroke="#22304f" stroke-width="5" stroke-linecap="round"/></g>'] },
  castle: { name: 'A castle', parts: [['sky', box(0, 0, 200, 170), 100, 26], ['green', box(0, 164, 200, 36), 100, 187], ['pink', box(56, 88, 88, 84), 100, 104], ['purple', box(24, 72, 40, 100), 44, 146], ['purple', box(136, 72, 40, 100), 156, 146], ['red', path('M16 74l28-48 28 48z'), 44, 60], ['red', path('M128 74l28-48 28 48z'), 156, 60], ['yellow', dot(44, 104, 14), 44, 104], ['yellow', dot(156, 104, 14), 156, 104], ['brown', path('M80 172v-28a20 20 0 0 1 40 0v28z'), 100, 152]] },
};
export const pictureKeys = Object.keys(PICTURES);
const parts = (key) => PICTURES[key].parts;
const colors = (key) => [...new Set(parts(key).filter(Array.isArray).map((p) => p[0]))];
export const preview = (key) => `<svg viewBox="0 0 200 200" aria-hidden="true">${parts(key).map((p) => typeof p === 'string' ? p : `<g fill="${C[p[0]]}">${p[1]}</g>`).join('')}</svg>`;

export function playPaint(root, key, sums, { done, back, again }) {
  const list = colors(key), left = {}; let brush = 0, over = false, timer;
  const word = (n) => { if (!sums || n < 2) return String(n); const a = 1 + Math.floor(Math.random() * (n - 1)); return `${a}+${n - a}`; };
  for (const p of parts(key)) if (Array.isArray(p)) left[list.indexOf(p[0])] = (left[list.indexOf(p[0])] || 0) + 1;
  root.innerHTML = `<header class="bar">${btn('back', icon.home, 'Back to the pictures')}<span></span>${btn('again', icon.sound, 'Hear what to do')}</header>
    <div class="easel${sums ? ' sums' : ''}"><div class="canvas"><svg viewBox="0 0 200 200">${parts(key).map((p) => typeof p === 'string' ? p : `<g class="part" data-n="${list.indexOf(p[0])}">${p[1]}<text x="${p[2]}" y="${p[3]}">${word(list.indexOf(p[0]) + 1)}</text></g>`).join('')}</svg></div>
    <div class="paints">${list.map((c, i) => btn('paint', `<b>${i + 1}</b>`, `${c}, number ${i + 1}`, `data-i="${i}" style="--p:${C[c]}"`)).join('')}</div></div>`;
  const choose = (i) => { brush = i; $$('.paint', root).forEach((b, k) => b.classList.toggle('on', k === i)); };
  choose(0); const how = sums ? 'paint_sum' : 'paint_start'; say(how);
  $('.paints', root).onclick = (e) => { const b = e.target.closest('.paint'); if (b && !over) { fx.pop(); choose(Number(b.dataset.i)); say('n_' + (brush + 1)); } };
  $('.canvas', root).onpointerdown = (e) => {
    const g = e.target.closest('.part'); if (!g || over || g.classList.contains('done')) return;
    const n = Number(g.dataset.n);
    if (n !== brush) { fx.no(); g.classList.remove('nope'); void g.getBoundingClientRect(); g.classList.add('nope'); return; }
    fx.pop(); g.style.fill = C[list[n]]; g.classList.add('done');
    if (--left[n]) return;
    const pot = $$('.paint', root)[n]; pot.classList.add('empty'); fx.yes();
    const next = list.findIndex((c, i) => left[i]); if (next >= 0) return choose(next);
    over = true; $('.canvas', root).classList.add('finished'); fx.win(); party(50); done(); say('paint_done');
    timer = setTimeout(() => {
      $('.paints', root).className = 'choices c2 after'; $('.after', root).onclick = null;
      $('.after', root).innerHTML = btn('more', icon.again, 'Paint it again') + btn('tele', icon.brush, 'Pick another picture');
      $('.more', root).onclick = () => { fx.pop(); again(); }; $('.tele', root).onclick = () => { fx.pop(); back(); };
    }, 1600);
  };
  $('.back', root).onclick = () => { fx.pop(); back(); };
  $('.again', root).onclick = () => { fx.pop(); say(how); };
  return () => clearTimeout(timer);
}
