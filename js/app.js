import { WORLDS } from './videos.js';
import { viddy, worldIcon, icon, things, trophy } from './art.js';
import { makeLesson } from './lessons.js';
import { say, hush, wake, fx } from './sound.js';

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const MIN = 60000, REWARD = 10 * MIN, BANK = 30 * MIN;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- saved progress ---------- */
const state = { left: 0, done: 0, resume: {}, at: '', trophies: [] };
try { Object.assign(state, JSON.parse(localStorage.vidverse || '{}')); } catch { /* start fresh */ }
state.left = Math.min(BANK, Math.max(0, Number(state.left) || 0));
const save = () => { try { localStorage.vidverse = JSON.stringify(state); } catch { /* private mode */ } };

const videos = WORLDS.flatMap((w) => w.videos.map(([id, name]) => ({ id, name, world: w })));
const btn = (cls, pic, label, extra = '') => `<button class="${cls}" aria-label="${label}" ${extra}>${pic}</button>`;

/* ---------- star meter: one star is one minute ---------- */
const meterHTML = `<div class="meter" role="img"><div class="stars">${`<i>${things.star()}<b>${things.star()}</b></i>`.repeat(10)}</div><div class="spare"></div></div>`;
function drawMeter() {
  const mins = state.left / MIN, spare = Math.max(0, Math.ceil(mins / 10) - 1), shown = mins - spare * 10;
  for (const m of $$('.meter')) {
    m.setAttribute('aria-label', `${Math.ceil(mins)} minutes left`);
    $$('.stars b', m).forEach((b, i) => { b.style.width = `${Math.min(1, Math.max(0, shown - i)) * 100}%`; });
    $('.spare', m).innerHTML = things.star().repeat(spare);
  }
  document.body.classList.toggle('locked', state.left <= 0);
}

/* ---------- screens ---------- */
let screen = 'splash', started = false;
function show(name) {
  screen = name;
  for (const s of $$('.screen')) s.hidden = s.id !== name;
  document.body.dataset.screen = name;
}
const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
const home = () => go('#home');
function route() {
  if (!started) return;
  stopVideo(); round++; clearTimeout(nudge); clearTimeout(settle); hush();
  if (location.hash === '#learn') return startLesson();
  openFeed();
}
window.addEventListener('hashchange', route);
async function askToLearn(line) {
  const mine = round; clearTimeout(settle); stopVideo();
  if (await say(line) && mine === round) go('#learn');
}

/* ---------- splash ---------- */
$('#splash').innerHTML = `<div class="sky">${'<i></i>'.repeat(14)}</div>${WORLDS.slice(-7).map((w, i) => `<span class="orbit o${i}">${worldIcon[w.key]}</span>`).join('')}
  <button class="start" aria-label="Start VidVerse Kids"><span class="buddy">${viddy()}</span><span class="go">${icon.play}</span></button>`;
$('.start').onclick = () => {
  wake(); fx.yes(); started = true;
  if (location.hash === '#learn') return route();
  say('hello'); openFeed(4500);
};

/* ---------- the feed: one video per screen, swipe up or down ---------- */
$('#home').innerHTML = `<header class="bar">${btn('learn', `<span>${viddy()}</span><em>${icon.plus}</em>`, 'Play a learning game')}${meterHTML}</header>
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
  if (b.matches('.learn')) { return go('#learn'); }
  if (b.matches('.name')) { yt?.pauseVideo?.(); clearTimeout(settle); return say('v_' + s.dataset.id); }
  if (state.left <= 0) return askToLearn('need_time');
  if (yt?.getPlayerState && s === current) return yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
  if (!s.classList.contains('live')) { clearTimeout(settle); hush(); playVideo(s); }
});
window.addEventListener('keydown', (e) => {
  if (screen !== 'home' || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault(); step(e.key === 'ArrowUp' ? -1 : 1);
});

/* ---------- lessons ---------- */
let round = 0, nudge, lesson = [], at = 0, streak = 0;   // streak: challenge rounds in a row
$('#lesson').innerHTML = `<header class="bar">${btn('back', icon.home, 'Home')}<div class="steps" role="img" aria-label="Lesson progress">${`<i>${things.star()}</i>`.repeat(5)}</div>${btn('again', icon.sound, 'Hear the question again')}</header>
  <div class="stage"><div class="scene"></div><div class="choices"></div></div><div class="helper">${viddy()}</div>`;
$('#lesson .back').onclick = () => { fx.pop(); home(); };
$('#lesson .again').onclick = () => { fx.pop(); say(lesson[at]?.ask || 'choose'); };

async function startLesson() {
  const mine = round; lesson = makeLesson(state.done, streak); at = 0; show('lesson'); ask(false);
  $('#lesson').classList.toggle('challenge', streak > 0);
  if (await say(streak ? 'start_challenge' : 'start_lesson') && mine === round && at === 0) say(lesson[0].ask);
}
function ask(speak = true) {
  const q = lesson[at], mine = round; let misses = 0, over = false;
  $$('.steps i').forEach((s, i) => { s.className = i < at ? 'got' : i === at ? 'now' : ''; });
  $('#lesson').dataset.game = q.game;
  $('.scene').classList.remove('won'); $('.scene').innerHTML = q.scene; $('.scene').hidden = !q.scene;
  $('.choices').className = `choices c${q.choices.length}`;
  $('.choices').innerHTML = q.choices.map((c) => btn('choice', c.html, c.label)).join('');
  const again = () => { clearTimeout(nudge); nudge = setTimeout(() => { if (mine === round && !over) { say(q.ask); again(); } }, 14000); };
  if (speak) say(q.ask); again();
  $$('.choice').forEach((b, i) => { b.onclick = async () => {
    if (over || b.classList.contains('nope')) return;
    again();
    if (!q.choices[i].right) {
      fx.no(); b.classList.add('nope'); misses++;
      if (misses > 1 || q.choices.length === 2) { $$('.choice')[q.choices.findIndex((c) => c.right)].classList.add('hint'); say('hint'); } else say(pick(['no_1', 'no_2', 'no_3']));
      return;
    }
    over = true; clearTimeout(nudge); fx.yes(); b.classList.add('yep'); $$('.steps i')[at].className = 'got'; party(12);
    if (q.choices[i].say && !q.cheer) { await say(q.choices[i].say); if (mine !== round) return; }
    await Promise.all([say(q.cheer || pick(['yes_1', 'yes_2', 'yes_3', 'yes_4', 'yes_5'])), wait(1100)]);
    if (mine !== round) return;
    if (++at < lesson.length) return ask();
    finish(mine);
  }; });
}
async function finish(mine) {
  const full = state.left > BANK - MIN;
  state.left = Math.min(BANK, state.left + REWARD); state.done++;
  if (streak) state.trophies = [...state.trophies, pick(Object.keys(things).filter((t) => !state.trophies.slice(-5).includes(t)))].slice(-50);
  save(); drawMeter();
  $('.scene').hidden = false; $('.scene').innerHTML = `<div class="prize">${things.star().repeat(10)}</div>${state.trophies.length ? `<div class="shelf">${state.trophies.slice(-6).map(trophy).join('')}</div>` : ''}`;
  $('.scene').classList.toggle('won', streak > 0); $('.choices').innerHTML = '';
  $('#lesson').dataset.game = 'win'; fx.win(); party(60);
  await Promise.all([say(streak ? 'trophy' : full ? 'full' : 'unlocked'), wait(3200)]);
  if (mine !== round) return;
  // Take the next, harder challenge, or go and watch
  $('.choices').className = 'choices c2 after';
  $('.choices').innerHTML = btn('more', trophy('star'), 'Play a harder challenge') + btn('tele', icon.play, 'Watch a video');
  $('.more').onclick = () => { fx.pop(); streak++; go('#learn'); };
  $('.tele').onclick = () => { fx.pop(); home(); };
  const offer = () => { if (mine === round) { say('choose'); nudge = setTimeout(offer, 16000); } }; offer();
}
function party(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#party');
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'); p.innerHTML = things.star();
    p.style.cssText = `left:${Math.random() * 100}%;--x:${Math.random() * 160 - 80}px;--r:${Math.random() * 720 - 360}deg;width:${18 + Math.random() * 30}px;animation-delay:${Math.random() * 0.5}s`;
    p.onanimationend = () => p.remove(); box.append(p);
  }
}

/* ---------- player ---------- */
let yt, tick, last, warned, api, playing = 0;
const loadAPI = () => api ??= new Promise((ok, bad) => {
  window.onYouTubeIframeAPIReady = () => ok(window.YT);
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = bad; document.head.append(s);
  setTimeout(bad, 12000);
}).catch((e) => { api = null; throw e; });

async function playVideo(s) {
  stopVideo(); const mine = ++playing, v = videoOf(s); s.classList.add('live');
  warned = state.left <= MIN;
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
  if (!warned && state.left <= MIN && state.left > 0) { warned = true; yt.setVolume(25); say('one_minute').then(() => yt?.setVolume?.(100)); }
  if (state.left <= 0) askToLearn('time_up');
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
