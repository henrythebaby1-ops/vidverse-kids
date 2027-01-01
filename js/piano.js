// Piano tiles: tap each falling tile to play the next note of a real song.
// Nobody loses. A tile that reaches the bottom waits there until it is tapped, it just costs a bit of the star score.
import { $, $$, btn, party } from './ui.js';
import { things, icon } from './art.js';
import { SONGS, readSong, strike, tune } from './music.js';
import { say, fx } from './sound.js';

const SHOWN = 4.5;                                       // beats that fit on the screen
// Low notes sit left and high notes right, like a real piano.
export function lanes(notes) {
  const steps = [...new Set(notes.map((n) => n.midi))].sort((a, b) => a - b);
  let before = -1, pitch = 0;
  return notes.map((n) => {
    let lane = steps.length < 2 ? 0 : Math.min(3, Math.floor(steps.indexOf(n.midi) / steps.length * 4));
    if (lane === before && n.midi !== pitch) lane += n.midi > pitch ? (lane < 3 ? 1 : -1) : (lane > 0 ? -1 : 1);
    before = lane; pitch = n.midi; return lane;
  });
}
// `plays` is how many times this song was finished before: each time it falls a little faster.
export function playPiano(root, key, plays, { done, back, again }) {
  const song = readSong(key), where = lanes(song.notes), speed = song.bpm / 60 * (song.slow || 1) * Math.min(1.15, 0.55 + plays * 0.12);
  root.innerHTML = `<header class="bar">${btn('back', icon.home, 'Back to the songs')}<div class="track"><i></i><span>${things.star()}</span></div></header>
    <div class="keys"><div class="roll">${song.notes.map((n, i) => `<button class="tile l${where[i]}" data-i="${i}" tabindex="-1" aria-label="${n.name}"></button>`).join('')}</div>${'<div class="lane"></div>'.repeat(4)}</div>`;
  const board = $('.keys', root), roll = $('.roll', root), tiles = $$('.tile', root);
  let next = 0, at = -0.6, misses = 0, late = false, frame, last = 0, size = 0, over = false;
  const place = () => {
    size = board.clientHeight / SHOWN;
    tiles.forEach((t, i) => { const n = song.notes[i]; t.style.height = `${Math.max(0.46, n.len) * size - 8}px`; t.style.bottom = `${n.at * size}px`; });
  };
  const sized = new ResizeObserver(place); sized.observe(board); place();
  const draw = () => { roll.style.transform = `translateY(${at * size}px)`; };
  const mark = () => tiles.forEach((t, i) => t.classList.toggle('next', i === next));
  function move(now) {
    const gap = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (next > 0 && !over) {
      // Stop when the tile that should be tapped touches the bottom edge.
      const stop = next < song.notes.length ? song.notes[next].at : song.length + 1;
      at = Math.min(stop, at + gap * speed);
      if (at === stop && !late && next < song.notes.length) { late = true; misses++; tiles[next].classList.add('late'); }
    }
    draw(); frame = requestAnimationFrame(move);
  }
  function hit(i) {
    if (over) return;
    if (i !== next) { if (i > next) { misses++; fx.no(); tiles[next].classList.add('late'); } return; }
    const n = song.notes[i]; strike(n.midi, 0.62);
    n.chord?.forEach((m, k) => strike(m, k ? 0.17 : 0.3, k * 0.012));
    tiles[i].classList.add('hit'); tiles[i].classList.remove('late'); next++; late = false; mark();
    $('.track i', root).style.width = $('.track span', root).style.left = `${next / tiles.length * 100}%`;
    // Quick fingers pull the music along with them.
    if (next < tiles.length) at = Math.max(at, song.notes[next].at - SHOWN * 0.72);
    if (next === tiles.length) finish();
  }
  function finish() {
    over = true; const rate = misses / tiles.length, stars = rate < 0.06 ? 3 : rate < 0.25 ? 2 : 1;
    timer = setTimeout(() => {
      fx.win(); party(50); done(stars); say('song_done');
      board.innerHTML = `<div class="result"><div class="score3">${[1, 2, 3].map((n) => `<i class="${n <= stars ? 'got' : ''}">${things.star()}</i>`).join('')}</div>
        <div class="choices c2 after">${btn('more', icon.again, 'Play it again, a little faster')}${btn('tele', icon.note, 'Pick another song')}</div></div>`;
      $('.more', root).onclick = () => { fx.pop(); again(); }; $('.tele', root).onclick = () => { fx.pop(); back(); };
    }, 1500);
  }
  let timer;
  roll.addEventListener('pointerdown', (e) => { const t = e.target.closest('.tile'); if (t) { e.preventDefault(); hit(Number(t.dataset.i)); } });
  const onKey = (e) => { const lane = ['1', '2', '3', '4'].indexOf(e.key); if (lane >= 0 && !e.repeat) { if (where[next] === lane) hit(next); else { misses++; fx.no(); } } };
  addEventListener('keydown', onKey);
  $('.back', root).onclick = () => { fx.pop(); back(); };
  mark(); tune(song); say('song_start'); frame = requestAnimationFrame(move);
  return () => { cancelAnimationFrame(frame); clearTimeout(timer); sized.disconnect(); removeEventListener('keydown', onKey); };
}
export const songPics = { twinkle: 'star', mary: 'lamb', ode: 'happy', bells: 'bell', boat: 'boat', bridge: 'bridge', farm: 'duck', jingle: 'cold', birthday: 'cake', elise: 'flower',
  spider: 'spider', oldman: 'dog', weasel: 'mouse', moonlight: 'candle', yankee: 'hat', saints: 'trumpet', susanna: 'banjo', lullaby: 'moon', wish: 'gift', silent: 'tree', minuet: 'crown', cancan: 'balloon', mountain: 'mountain' };
export const songKeys = Object.keys(SONGS);
