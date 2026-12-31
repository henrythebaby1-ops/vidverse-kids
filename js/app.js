import { WORLDS } from './videos.js';
import { $, $$, pick, wait, btn, party } from './ui.js';
import { viddy, worldIcon, icon, things, signs, trophy } from './art.js';
import { playPiano, songKeys, songPics } from './piano.js';
import { playPaint, pictureKeys, preview } from './paint.js';
import { LEVELS, makeQuestion } from './lessons.js';
import { say, hush, wake, fx } from './sound.js';

const ANSWER = 30000; // time to answer a question during a video
const MIN = 60000;   // one right answer unlocks one minute

/* ---------- saved progress ---------- */
const state = { left: 0, skill: 2, resume: {}, at: '', trophies: [], songs: {}, paints: {} };
try { Object.assign(state, JSON.parse(localStorage.vidverse || '{}')); } catch { /* start fresh */ }
state.left = Math.min(MIN, Math.max(0, Number(state.left) || 0));
state.skill = Math.min(LEVELS - 1, Math.max(0, Number(state.skill) || 0));
const save = () => { try { localStorage.vidverse = JSON.stringify(state); } catch { /* private mode */ } };

const videos = WORLDS.flatMap((w) => w.videos.map(([id, name]) => ({ id, name, world: w })));

/* ---------- star meter: ten stars are one minute ---------- */
const meterHTML = `<div class="meter" role="img"><div class="stars">${`<i>${things.star()}<b>${things.star()}</b></i>`.repeat(10)}</div></div>`;
function drawMeter() {
  const stars = state.left / MIN * 10;
  $('.meter').setAttribute('aria-label', `${Math.ceil(state.left / 1000)} seconds left`);
  $$('.meter b').forEach((b, i) => { b.style.width = `${Math.min(1, Math.max(0, stars - i)) * 100}%`; });
  document.body.classList.toggle('locked', state.left <= 0);
}

/* ---------- screens ---------- */
let screen = 'splash', started = false, leave = null;   // leave: tidies up the game that is open
function show(name) {
  screen = name;
  for (const s of $$('.screen')) s.hidden = s.id !== name;
  $('#home').inert = false; $('#lesson').classList.remove('quiz');
  document.body.dataset.screen = name;
}
const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
const home = () => go('#home');
function route() {
  if (!started) return;
  stopVideo(); round++; clearTimeout(nudge); clearInterval(timer); clearTimeout(settle); hush();
  leave?.(); leave = null;
  const [page, what] = location.hash.slice(1).split('=');
  if (page === 'learn') return startLesson(what);
  if (page === 'play') return openGames();
  if (page === 'piano') return openPiano(what);
  if (page === 'paint') return openPaint(what);
  openFeed();
}
window.addEventListener('hashchange', route);
/* ---------- splash ---------- */
$('#splash').innerHTML = `<div class="sky">${'<i></i>'.repeat(14)}</div>${WORLDS.slice(-7).map((w, i) => `<span class="orbit o${i}">${worldIcon[w.key]}</span>`).join('')}
  <button class="start" aria-label="Start VidVerse Kids"><span class="buddy">${viddy()}</span><span class="go">${icon.play}</span></button>`;
$('.start').onclick = () => {
  wake(); fx.yes(); started = true;
  if (location.hash && location.hash !== '#home') return route();
  say('hello'); openFeed(4500);
};

/* ---------- the feed: one video per screen, swipe up or down ---------- */
$('#home').innerHTML = `<header class="bar">${btn('learn', `<span>${viddy()}</span><em>${icon.plus}</em>`, 'Play a learning game')}${btn('pad', icon.pad, 'Games')}${meterHTML}</header>
  <div class="feed">${videos.map((v) => `<section class="slide" data-id="${v.id}" data-w="${v.world.key}" style="--c:${v.world.color}">
    <div class="tv"><button class="watch" aria-label="${v.name}" tabindex="-1"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"></button><div class="frame"></div></div>
    <div class="remote">${btn('toggle', `<s class="p">${icon.play}</s><s class="q">${icon.pause}</s><s class="l">${icon.lock}</s>`, 'Play or pause')}${btn('name', icon.sound, `Hear the name: ${v.name}`)}</div>
  </section>`).join('')}</div>
  <nav class="dock">${WORLDS.map((w) => btn('hop', worldIcon[w.key], w.key, `data-w="${w.key}"`)).join('')}</nav>
  <div class="lift">${btn('up', icon.up, 'Previous video')}${btn('down', icon.down, 'Next video')}</div>`;

const feed = $('.feed'), slides = $$('.slide'), slideOf = Object.fromEntries(slides.map((s) => [s.dataset.id, s]));
const videoOf = (s) => videos.find((v) => v.id === s.dataset.id);
let current = null, settle;
const scrollTo = (s, behavior = 'smooth') => feed.scrollTo({ top: s.offsetTop - feed.offsetTop, behavior });
const step = (by) => scrollTo(slides[(slides.indexOf(current) + by + slides.length) % slides.length]);

// When a video ends its playlist carries on, and starts over after the last one.
const playNext = (s) => { const list = slides.filter((x) => x.dataset.w === s.dataset.w); scrollTo(list[(list.indexOf(s) + 1) % list.length]); };

function openFeed(delay) {
  streak = 0; show('home'); drawMeter();
  const s = slideOf[state.at] || slides[0]; scrollTo(s, 'instant'); land(s, delay);
}
// A slide has come to rest: play it, or say its name while videos are locked.
function land(s, delay = 450) {
  stopVideo(); clearTimeout(settle); current = s; state.at = s.dataset.id; save();
  $$('.hop').forEach((h) => { const on = h.dataset.w === s.dataset.w; h.classList.toggle('on', on); if (on) { const d = $('.dock'); d.scrollTo({ left: h.offsetLeft - d.clientWidth / 2 + h.offsetWidth / 2, behavior: 'smooth' }); } });
  settle = setTimeout(() => { if (screen !== 'home') return; if (state.left > 0) playVideo(s); else say('v_' + s.dataset.id); }, delay);
}
const watcher = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting && screen === 'home' && e.target !== current) { hush(); land(e.target); }
}), { root: feed, threshold: 0.6 });
slides.forEach((s) => watcher.observe(s));

$('#home').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  fx.pop(); const s = b.closest('.slide');
  if (b.matches('.up,.down')) return step(b.matches('.up') ? -1 : 1);
  if (b.matches('.hop')) { const t = slides.find((x) => x.dataset.w === b.dataset.w); scrollTo(t, 'instant'); land(t, 1800); return say('w_' + b.dataset.w); }
  if (b.matches('.learn')) return go('#learn');
  if (b.matches('.pad')) return go('#play');
  if (b.matches('.name')) { yt?.pauseVideo?.(); clearTimeout(settle); return say('v_' + s.dataset.id); }
  if (state.left <= 0) return takeBreak();
  if (yt?.getPlayerState && s === current) return yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
  if (!s.classList.contains('live')) { clearTimeout(settle); hush(); playVideo(s); }
});
window.addEventListener('keydown', (e) => {
  if (screen !== 'home' || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault(); step(e.key === 'ArrowUp' ? -1 : 1);
});

/* ---------- games ---------- */
const gameScreen = $('#game');
// A wall of big picture buttons
function menu(cards, back, line) {
  streak = 0; show('game'); gameScreen.className = 'screen menu';
  gameScreen.innerHTML = `<header class="bar">${btn('back', icon.home, 'Back')}</header><div class="wall">${cards.map(([to, pic, label, color, extra = '']) => `<button class="tilecard" aria-label="${label}" data-to="${to}" style="--c:${color}">${pic}${extra}</button>`).join('')}</div>`;
  $('.back', gameScreen).onclick = () => { fx.pop(); go(back); };
  $('.wall', gameScreen).onclick = (e) => { const b = e.target.closest('.tilecard'); if (b) { fx.pop(); go(b.dataset.to); } };
  window.scrollTo(0, 0); say(line);
}
const openGames = () => menu([
  ['#piano', icon.piano, 'Piano tiles', '#f58ab4'], ['#paint', icon.palette, 'Color by number', '#8fd3f7'],
  ['#learn=mix', trophy('star'), 'Trophy challenge', '#ffe08a'], ['#learn=rush', icon.bolt, 'Lightning challenge', '#8a55d7'],
  ['#learn=math', icon.sums, 'Number challenge', '#baf0c8'], ['#learn=words', icon.abc, 'Word challenge', '#ffc98a'], ['#learn=logic', icon.puzzle, 'Puzzle challenge', '#ffd3e1'],
], '#home', 'g_menu');
const COLORS = ['#ffe08a', '#baf0c8', '#8fd3f7', '#ffc98a', '#ffd3e1', '#d5c3f5'];
const starsFor = (n) => `<span class="mini3">${things.star().repeat(n)}</span>`;
function openPiano(key) {
  if (!songKeys.includes(key)) return menu(songKeys.map((k, i) => ['#piano=' + k, (signs[songPics[k]] || things[songPics[k]])(), 'Song: ' + k, COLORS[i % 6], starsFor(state.songs[k]?.stars || 0)]), '#play', 'g_piano');
  show('game'); gameScreen.className = 'screen piano'; const was = state.songs[key] || { stars: 0, plays: 0 };
  leave = playPiano(gameScreen, key, was.plays, {
    done: (stars) => { state.songs[key] = { stars: Math.max(stars, was.stars), plays: was.plays + 1 }; save(); },
    back: () => go('#piano'), again: route,
  });
}
function openPaint(key) {
  if (!pictureKeys.includes(key)) return menu(pictureKeys.map((k, i) => ['#paint=' + k, preview(k), 'Picture: ' + k, COLORS[i % 6], state.paints[k] ? starsFor(1) : '']), '#play', 'g_paint');
  show('game'); gameScreen.className = 'screen painting';
  leave = playPaint(gameScreen, key, (state.paints[key] || 0) > 0, {
    done: () => { state.paints[key] = (state.paints[key] || 0) + 1; save(); },
    back: () => go('#paint'), again: route,
  });
}

/* ---------- lessons ---------- */
// Challenges: a mix, one subject only, or as many as you can in a minute
const CHALLENGES = { mix: 'start_challenge', math: 'g_math', words: 'g_words', logic: 'g_logic', rush: 'g_rush' };
let mode = 'mix', score = 0, span = ANSWER;
const stopClock = () => { if (mode !== 'rush') clearInterval(timer); };
let round = 0, nudge, lesson = [], at = 0, rounds = 5, late = 0, timer, streak = 0;   // streak: challenge rounds in a row
$('#lesson').innerHTML = `<header class="bar">${btn('back', icon.home, 'Home')}<div class="steps" role="img" aria-label="Lesson progress">${`<i>${things.star()}</i>`.repeat(5)}</div>${btn('again', icon.sound, 'Hear the question again')}</header>
  <div class="clock" hidden><span class="flower">${things.flower()}</span><b>30</b><span class="bee">${things.bee()}</span></div><div class="stage"><div class="scene"></div><div class="choices"></div></div><div class="helper">${viddy()}</div>`;
$('#lesson .back').onclick = () => { fx.pop(); if (screen === 'quiz') endBreak(false); else go(location.hash.includes('=') ? '#play' : '#home'); };
$('#lesson .again').onclick = () => { fx.pop(); say(lesson[at]?.ask || 'choose'); };

function startLesson(what) {
  mode = CHALLENGES[what] ? what : 'mix'; const rush = mode === 'rush';
  streak ||= 1; lesson = []; rounds = rush ? Infinity : 5; at = 0; score = 0; span = rush ? MIN : ANSWER;
  show('lesson'); $('#lesson').classList.add('challenge'); $('#lesson').classList.toggle('rush', rush); setClock(span);
  ask(CHALLENGES[mode]);
}
// One clock moves the bee, the number and the time-out together. It waits while the app is in the background.
function setClock(left) {
  $('.clock').style.setProperty('--p', 1 - Math.max(0, left) / span);
  $('.clock b').textContent = Math.ceil(Math.max(0, left) / 1000);
  $('.clock').classList.toggle('soon', left <= 10000);
}
function runClock(done) {
  let left = span, before = performance.now(); clearInterval(timer);
  timer = setInterval(() => {
    const now = performance.now(), was = Math.ceil(left / 1000);
    if (!document.hidden) left -= now - before;
    before = now; setClock(left);
    if (left <= 5000 && left > 0 && Math.ceil(left / 1000) !== was) fx.tick();
    if (left <= 0) { clearInterval(timer); done(); }
  }, 100);
}
function ask(intro) {
  // Each right answer makes the next question a level harder, each wrong one a level easier.
  const q = lesson[at] = makeQuestion(state.skill + streak, { math: 'math', words: 'words', logic: 'logic' }[mode]), mine = round, rush = mode === 'rush'; let over = false;
  $$('.steps i').forEach((s, i) => { s.className = i < at ? 'got' : i === at ? 'now' : ''; });
  $('#lesson').dataset.game = q.game;
  $('.scene').classList.remove('won'); $('.scene').innerHTML = q.scene; $('.scene').hidden = !q.scene;
  $('.choices').className = `choices c${q.choices.length}`;
  $('.choices').innerHTML = q.choices.map((c) => btn('choice', c.html, c.label)).join('');
  const again = () => { clearTimeout(nudge); nudge = setTimeout(() => { if (mine === round && !over) { say(q.ask); again(); } }, 14000); };
  again(); $('.clock').hidden = screen !== 'quiz' && !rush; if (!rush) { clearInterval(timer); setClock(span); }
  $('.steps').dataset.score = score;
  const live = () => mine === round && !over;
  // Show which one was right, then ask something new. No star and no video for this one.
  const miss = async (line) => {
    over = true; clearTimeout(nudge); stopClock(); fx.no();
    $$('.choice')[q.choices.findIndex((c) => c.right)].classList.add('hint');
    state.skill = Math.max(0, state.skill - 1); save();
    if (rush) { hush(); await wait(900); } else await Promise.all([say(line), wait(2200)]);
    if (mine === round) ask();
  };
  (async () => {
    if (intro) await say(intro);
    if (rush && intro && mine === round) runClock(() => { if (mine === round) { round++; finish(round); } });
    if (live()) await say(q.ask);
    if (!live() || screen !== 'quiz') return;
    // The clock starts once the question has been heard. Nobody there three times running: stop asking.
    runClock(() => { if (live()) { if (++late > 2) endBreak(false); else miss('time_out'); } });
  })();
  $$('.choice').forEach((b, i) => { b.onclick = async () => {
    if (over) return;
    if (!q.choices[i].right) {
      b.classList.add('nope'); late = 0; miss(screen === 'quiz' ? 'wrong_video' : pick(['wrong_1', 'wrong_2']));
      return;
    }
    state.skill = Math.min(LEVELS - 1, state.skill + 1); save();
    over = true; clearTimeout(nudge); stopClock(); fx.yes(); b.classList.add('yep'); score++; party(12);
    if (rush) { hush(); $('.steps').dataset.score = score; at++; await wait(450); if (mine === round) ask(); return; }
    $$('.steps i')[at].className = 'got';
    if (q.choices[i].say && !q.cheer) { await say(q.choices[i].say); if (mine !== round) return; }
    await Promise.all([say(q.cheer || pick(['yes_1', 'yes_2', 'yes_3', 'yes_4', 'yes_5'])), wait(1100)]);
    if (mine !== round) return;
    if (++at < rounds) return ask();
    finish(mine);
  }; });
}
async function finish(mine) {
  if (screen === 'quiz') return endBreak(true);
  const rush = mode === 'rush', won = !rush || score > 2; clearTimeout(nudge); clearInterval(timer);
  if (won) {
    state.left = MIN;
    state.trophies = [...state.trophies, pick(Object.keys(things).filter((t) => !state.trophies.slice(-5).includes(t)))].slice(-50);
    save(); drawMeter();
  }
  $('.clock').hidden = true; $('.scene').hidden = false; $('.choices').innerHTML = ''; $('.scene').classList.toggle('won', won);
  $('.scene').innerHTML = `${rush ? `<div class="total">${things.star()}<em>${score}</em></div>` : ''}<div class="shelf">${state.trophies.slice(-6).map(trophy).join('')}</div>`;
  $('#lesson').dataset.game = 'win'; fx.win(); party(won ? 60 : 20);
  if (rush) { if (await say('rush_end') && mine === round) await say('n_' + Math.min(20, score)); }
  if (mine !== round) return;
  if (won) await Promise.all([say('trophy'), wait(3200)]);
  if (mine !== round) return;
  // Take the next, harder challenge, or go and watch
  $('.choices').className = 'choices c2 after';
  $('.choices').innerHTML = btn('more', trophy('star'), 'Play a harder challenge') + btn('tele', icon.play, 'Watch a video');
  $('.more').onclick = () => { fx.pop(); if (won) streak++; go(location.hash); };
  $('.tele').onclick = () => { fx.pop(); home(); };
  const offer = () => { if (mine === round) { say('choose'); nudge = setTimeout(offer, 16000); } }; offer();
}

/* ---------- question break: the video waits behind it ---------- */
function takeBreak() {
  if (screen !== 'home') return;
  clearTimeout(settle); yt?.pauseVideo?.(); round++;
  screen = document.body.dataset.screen = 'quiz'; $('#home').inert = true; $('#lesson').hidden = false;
  $('#lesson').classList.add('quiz'); $('#lesson').classList.remove('challenge');
  $('#lesson').classList.remove('rush'); mode = 'mix'; score = 0; span = ANSWER;
  lesson = []; rounds = 1; at = 0; late = 0; ask('question');
}
function endBreak(right) {
  round++; clearTimeout(nudge); clearInterval(timer); hush();
  screen = document.body.dataset.screen = 'home'; $('#home').inert = false; $('#lesson').hidden = true;
  if (!right) return;
  state.left = MIN; save(); drawMeter();
  if (yt?.playVideo && current.classList.contains('ready')) yt.playVideo(); else playVideo(current);
}

/* ---------- player ---------- */
let yt, tick, last, api, playing = 0;
const loadAPI = () => api ??= new Promise((ok, bad) => {
  window.onYouTubeIframeAPIReady = () => ok(window.YT);
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = bad; document.head.append(s);
  setTimeout(bad, 12000);
}).catch((e) => { api = null; throw e; });

async function playVideo(s) {
  stopVideo(); const mine = ++playing, v = videoOf(s); s.classList.add('live');
  try { await loadAPI(); } catch { if (mine === playing) asleep(s, false); return; }
  if (mine !== playing) return;
  const spot = document.createElement('div'); $('.frame', s).append(spot);
  yt = new YT.Player(spot, {
    host: 'https://www.youtube-nocookie.com', videoId: v.id, width: '100%', height: '100%',
    playerVars: { autoplay: 1, playsinline: 1, controls: 0, rel: 0, fs: 0, disablekb: 1, iv_load_policy: 3, start: Math.floor(state.resume[v.id] || 0), origin: location.origin },
    events: {
      onReady: (e) => { if (mine === playing) { s.classList.add('ready'); e.target.playVideo(); } },
      onStateChange: (e) => {
        if (mine !== playing) return;
        s.classList.toggle('on', e.data === 1 || e.data === 3);
        if (e.data === 0) { stopVideo(); delete state.resume[v.id]; save(); playNext(s); }
      },
      onError: () => { if (mine === playing) asleep(s, true); },
    },
  });
  last = performance.now(); tick = setInterval(() => watch(v), 500);
}
// Stars are only used up while the video is really playing.
function watch(v) {
  const t = performance.now(), gap = Math.min(t - last, 5000); last = t;
  if (yt?.getPlayerState?.() !== 1) return;
  state.left = Math.max(0, state.left - gap); state.resume[v.id] = Math.max(0, yt.getCurrentTime() - 2); save(); drawMeter();
  if (state.left <= 0) takeBreak();
}
function stopVideo() {
  playing++; clearInterval(tick);
  try { yt?.destroy(); } catch { /* already gone */ }
  yt = null; $$('.slide.live').forEach((s) => { s.classList.remove('live', 'ready', 'on'); $('.frame', s).innerHTML = ''; });
}
async function asleep(s, skip) {
  stopVideo();
  if (await say('sleeping') && skip && screen === 'home' && s === current) step(1);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { yt?.pauseVideo?.(); hush(); } });
show('splash'); drawMeter();
