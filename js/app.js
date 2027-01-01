import { WORLDS } from './videos.js';
import { $, $$, pick, wait, btn, party } from './ui.js';
import { viddy, worldIcon, icon, things, signs, trophy } from './art.js';
import { playPiano, songKeys, songPics } from './piano.js';
import { playPaint, pictureKeys, preview } from './paint.js';
import P from './phrases.js';
import { LESSONS } from './teach.js';
import { dayNumber, planDay } from './day.js';
import { LEVELS, makeQuestion } from './lessons.js';
import { say, hush, wake, fx } from './sound.js';

const ANSWER = 30000; // time to answer a question during a video
const MIN = 60000;   // video time unlocked at once
const UNLOCK = 3;    // right answers needed to unlock it again

/* ---------- saved progress ---------- */
const state = { left: 0, skill: 1, climb: 0, resume: {}, at: '', trophies: [], songs: {}, paints: {}, day: {} };
try { Object.assign(state, JSON.parse(localStorage.vidverse || '{}')); } catch { /* start fresh */ }
state.left = Math.min(MIN, Math.max(0, Number(state.left) || 0));
state.skill = Math.min(LEVELS - 1, Math.max(0, Number(state.skill) || 0));
// Questions she has answered right, and when. Kept apart because it grows large.
let known = {}; try { known = JSON.parse(localStorage.vidverseKnown || '{}') || {}; } catch { /* start fresh */ }
function remember(id) {
  known[id] = Date.now(); const all = Object.entries(known);
  if (all.length > 4000) known = Object.fromEntries(all.sort((a, b) => b[1] - a[1]).slice(0, 3500));
  try { localStorage.vidverseKnown = JSON.stringify(known); } catch { /* private mode */ }
}
// The level moves slowly: five right answers to go up one, and a wrong one undoes two of them.
function climb(by) {
  state.climb = (Number(state.climb) || 0) + by;
  if (state.climb >= 5 || state.climb <= -5) { state.skill = Math.min(LEVELS - 1, Math.max(0, state.skill + Math.sign(by))); state.climb = 0; }
  save();
}
const save = () => { try { localStorage.vidverse = JSON.stringify(state); } catch { /* private mode */ } };

/* ---------- today: a few kinds of video and three tasks ---------- */
const today = planDay(dayNumber()), { videos, tasks } = today;
if (state.day?.n !== today.n) state.day = { n: today.n, done: [], prize: false };
const isTask = () => tasks.some((t) => t.to === location.hash), isDone = (t) => state.day.done.includes(t.to);
// True when the thing just finished is one of today's tasks: then the day carries on by itself.
function taskDone() {
  if (!isTask()) return false;
  if (!state.day.done.includes(location.hash)) state.day.done.push(location.hash);
  save(); return true;
}
function award() {
  state.left = MIN;
  state.trophies = [...state.trophies, pick(Object.keys(things).filter((t) => !state.trophies.slice(-5).includes(t)))].slice(-50);
  save(); drawMeter();
}

/* ---------- star meter: ten stars are one minute ---------- */
const meterHTML = `<div class="meter" role="img"><div class="stars">${`<i>${things.star()}<b>${things.star()}</b></i>`.repeat(10)}</div></div>`;
function drawMeter() {
  const stars = state.left / MIN * 10;
  $('.meter').setAttribute('aria-label', `${Math.ceil(state.left / 1000)} seconds left`);
  $$('.meter b').forEach((b, i) => { b.style.width = `${Math.min(1, Math.max(0, stars - i)) * 100}%`; });
  document.body.classList.toggle('locked', state.left <= 0);
}

/* ---------- screens ---------- */
let screen = 'splash', started = false, greet = false, leave = null;   // leave: tidies up the game that is open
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
  if (dayNumber() !== today.n) return location.reload();   // a new day has begun
  stopVideo(); round++; clearTimeout(nudge); clearInterval(timer); clearTimeout(settle); hush();
  leave?.(); leave = null; stopTeaching();
  const [page, what] = location.hash.slice(1).split('=');
  if (page === 'learn') return startLesson(what);
  if (page === 'play' && !state.day.prize) return openDay();
  if (page === 'games') return openGames();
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
  if (location.hash && !['#home', '#play'].includes(location.hash)) return route();
  greet = true; go(state.day.prize ? '#home' : '#play');
};

/* ---------- the feed: one video per screen, swipe up or down. The dock shows today's tasks ---------- */
const taskIcon = (t) => ({ piano: icon.piano, paint: icon.palette, mix: trophy('star'), math: icon.sums, words: icon.abc, logic: icon.puzzle, rush: icon.bolt })[t.kind === 'learn' ? t.key : t.kind] + `<u>${icon.tick}</u>`;
$('#home').innerHTML = `<header class="bar">${btn('pad', icon.pad, 'Games for today')}${meterHTML}</header>
  <div class="feed">${videos.map((v) => `<section class="slide" data-id="${v.id}" data-w="${v.world.key}" style="--c:${v.world.color}">
    <div class="tv"><button class="watch" aria-label="${v.name}" tabindex="-1"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"></button><div class="frame"></div><div class="shut">${icon.lock}</div></div>
    <div class="remote">${btn('toggle', `<s class="p">${icon.play}</s><s class="q">${icon.pause}</s><s class="l">${icon.lock}</s>`, 'Play or pause')}${btn('name', icon.sound, `Hear the name: ${v.name}`)}</div>
  </section>`).join('')}</div>
  <nav class="dock">${tasks.map((t) => btn('hop', taskIcon(t), `Today's task: ${t.key}`, `data-to="${t.to}"`)).join('')}</nav>
  <div class="lift">${btn('up', icon.up, 'Previous video')}${btn('down', icon.down, 'Next video')}</div>`;

const feed = $('.feed'), slides = $$('.slide'), slideOf = Object.fromEntries(slides.map((s) => [s.dataset.id, s]));
const videoOf = (s) => videos.find((v) => v.id === s.dataset.id);
let current = null, settle;
const scrollTo = (s, behavior = 'smooth') => feed.scrollTo({ top: s.offsetTop - feed.offsetTop, behavior });
const step = (by) => scrollTo(slides[(slides.indexOf(current) + by + slides.length) % slides.length]);

// When a video ends the next one starts by itself, round and round through today's videos.
const playNext = () => step(1);

function openFeed(delay) {
  streak = 0; show('home'); drawMeter();
  $$('.hop').forEach((h, i) => h.classList.toggle('done', isDone(tasks[i])));
  if (greet) { greet = false; say('hello'); delay = 2500; }
  const s = slideOf[state.at] || slides[0]; scrollTo(s, 'instant'); land(s, delay);
}
// A slide has come to rest: play it. While videos are locked, say its name and go straight to the questions.
function land(s, delay = 450) {
  stopVideo(); clearTimeout(settle); current = s; state.at = s.dataset.id; save();
  settle = setTimeout(() => { if (screen !== 'home') return; if (state.left > 0) return playVideo(s); say('v_' + s.dataset.id).then((heard) => { if (heard && s === current && screen === 'home' && !document.hidden) takeBreak(); }); }, delay);
}
const watcher = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting && screen === 'home' && e.target !== current) { hush(); land(e.target); }
}), { root: feed, threshold: 0.6 });
slides.forEach((s) => watcher.observe(s));

$('#home').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  fx.pop(); const s = b.closest('.slide');
  if (b.matches('.up,.down')) return step(b.matches('.up') ? -1 : 1);
  if (b.matches('.hop')) return go(b.dataset.to);
  if (b.matches('.pad')) return go('#games');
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
  window.scrollTo(0, 0); if (line) say(line);
}
// Today's three tasks. It reads them out, then starts the next one without being asked.
function openDay() {
  const next = tasks.find((t) => !isDone(t)), mine = round, hi = greet; greet = false;
  const art = [taskIcon(tasks[0]), songPic(tasks[1].key), preview(tasks[2].key)];
  menu(tasks.map((t, i) => [t.to, art[i], `Today's task: ${t.key}`, ['#ffe08a', '#f58ab4', '#8fd3f7'][i], `<u>${icon.tick}</u>`]), '#home');
  gameScreen.className = 'screen menu board';
  $$('.tilecard', gameScreen).forEach((c, i) => { c.classList.toggle('done', isDone(tasks[i])); c.classList.toggle('now', tasks[i] === next); });
  if (!next) { state.day.prize = true; award(); fx.win(); party(70); }
  (async () => {
    if (hi) await say('hello');
    if (mine === round) await say(!next ? 'day_done' : state.day.done.length ? 'day_next' : 'day_start');
    await wait(700);
    if (mine === round) go(next ? next.to : '#home');
  })();
}
// A task that was finished moves on to the next one. Tapping anything first cancels that.
const carryOn = () => { nudge = setTimeout(() => go('#play'), 6000); };
// The games button: a handful picked for today
const COLORS = ['#ffe08a', '#baf0c8', '#8fd3f7', '#ffc98a', '#ffd3e1', '#d5c3f5'];
const songPic = (k) => (signs[songPics[k]] || things[songPics[k]])();
const openGames = () => menu([['#learn=teach', viddy() + icon.cap, 'Teach me something new', '#fff6df'], ...today.games.map(({ kind, key, to }, i) => [to,
  kind === 'piano' ? songPic(key) : kind === 'paint' ? preview(key) : taskIcon({ kind, key }), `${kind}: ${key}`, COLORS[i],
  kind === 'piano' ? `<small>${icon.note}</small>${starsFor(state.songs[key]?.stars || 0)}` : kind === 'paint' ? `<small>${icon.brush}</small>${state.paints[key] ? starsFor(1) : ''}` : ''])], '#home', 'g_menu');
const starsFor = (n) => `<span class="mini3">${things.star().repeat(n)}</span>`;
function openPiano(key) {
  if (!songKeys.includes(key)) return openGames();
  show('game'); gameScreen.className = 'screen piano'; const was = state.songs[key] || { stars: 0, plays: 0 };
  leave = playPiano(gameScreen, key, was.plays, {
    done: (stars) => { state.songs[key] = { stars: Math.max(stars, was.stars), plays: was.plays + 1 }; save(); if (taskDone()) carryOn(); },
    back: () => go(isTask() ? '#home' : '#games'), again: route,
  });
}
function openPaint(key) {
  if (!pictureKeys.includes(key)) return openGames();
  show('game'); gameScreen.className = 'screen painting';
  leave = playPaint(gameScreen, key, (state.paints[key] || 0) > 0, {
    done: () => { state.paints[key] = (state.paints[key] || 0) + 1; save(); if (taskDone()) carryOn(); },
    back: () => go(isTask() ? '#home' : '#games'), again: route,
  });
}

/* ---------- lessons ---------- */
// Challenges: a mix, one subject only, or as many as you can in a minute
const CHALLENGES = { mix: 'start_challenge', math: 'g_math', words: 'g_words', logic: 'g_logic', rush: 'g_rush', teach: 'g_teach' };
let mode = 'mix', score = 0, span = ANSWER;
const stopClock = () => { if (mode !== 'rush') clearInterval(timer); };
let round = 0, nudge, lesson = [], at = 0, rounds = 5, late = 0, timer, streak = 0;   // streak: challenge rounds in a row
$('#lesson').innerHTML = `<header class="bar">${btn('back', icon.home, 'Home')}<div class="steps" role="img" aria-label="Lesson progress">${`<i>${things.star()}</i>`.repeat(5)}</div>${btn('again', icon.sound, 'Hear the question again')}</header>
  <div class="clock" hidden><span class="flower">${things.flower()}</span><b>30</b><span class="bee">${things.bee()}</span></div><p class="words" aria-live="polite"></p><div class="stage"><div class="scene"></div><div class="choices"></div></div>
  <div class="board2"></div><div class="help">${btn('tutor', viddy() + icon.cap, 'Teach me how this works')}${btn('skip', icon.next, 'Back to the question')}${btn('bulb', icon.bulb, 'Give me a hint')}</div>`;
$('#lesson .back').onclick = () => { fx.pop(); if (screen === 'quiz') endBreak(false); else go(isTask() ? '#home' : '#games'); };
$('#lesson .again').onclick = () => { fx.pop(); if (!teaching) say(lesson[at]?.ask || 'choose'); };

/* ---------- teach mode: worked examples, then back to the question ---------- */
let teaching = false, endLesson = null, timeLeft = 0, wrongs = 0, helped = false;
// The words of a question, or of the line being spoken
const showWords = (key) => { $('.words').textContent = P[key] || ''; };
function stopTeaching() { teaching = false; endLesson?.(); endLesson = null; $('#lesson').classList.remove('teaching'); }
// Resolves true when the child is still on the same question afterwards.
async function teach(q, first = 't_start') {
  const mine = round, board = $('.board2'); let over = false; stopTeaching();
  teaching = true; clearTimeout(nudge); hush(); $('#lesson').classList.add('teaching');
  const closed = new Promise((done) => { endLesson = () => { over = true; done(); }; });
  const show = async () => {
    for (const s of [{ html: `<div class="ex solo"><i>${viddy()}</i></div>`, say: first }, ...LESSONS[q.game](q.ask)]) {
      if (over) return;
      if (s.html) board.innerHTML = s.html;
      const parts = (l = []) => l.map((k) => $(`[data-k="${k}"]`, board));
      $$('.now', board).forEach((p) => p.classList.remove('now'));
      if (s.lit) { $('.ex', board).classList.add('counting'); fx.pop(); parts(s.lit).forEach((p) => p.classList.add('lit', 'now')); }
      parts(s.out).forEach((p) => p.classList.add('away'));
      if (!/^(n|it)_/.test(s.say)) showWords(s.say);
      await say(s.say); if (!over) await wait(/^(n|it)_/.test(s.say) ? 150 : 550);
    }
  };
  await Promise.race([show(), closed]);
  if (mine !== round) return false;
  stopTeaching(); timeLeft = span; showWords(q.ask); return true;
}
$('.skip').onclick = () => { fx.pop(); hush(); endLesson?.(); };

function startLesson(what) {
  mode = CHALLENGES[what] ? what : 'mix'; const rush = mode === 'rush';
  streak ||= 1; lesson = []; rounds = rush ? Infinity : mode === 'teach' ? today.teach.length : 5; at = 0; score = 0; wrongs = 0; span = rush ? MIN : ANSWER;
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
  timeLeft = span; let before = performance.now(); clearInterval(timer);
  timer = setInterval(() => {
    const now = performance.now(), was = Math.ceil(timeLeft / 1000);
    if (!document.hidden && !teaching) timeLeft -= now - before;
    before = now; setClock(timeLeft);
    if (timeLeft <= 5000 && timeLeft > 0 && Math.ceil(timeLeft / 1000) !== was) fx.tick();
    if (timeLeft <= 0) { clearInterval(timer); done(); }
  }, 100);
}
// `game` asks for one kind of question on purpose, to try again what was just taught.
function ask(intro, game) {
  const q = lesson[at] = makeQuestion(mode === 'teach' ? 1 : state.skill + Math.floor(streak / 2), { math: 'math', words: 'words', logic: 'logic' }[mode], game || (mode === 'teach' ? today.teach[at] : ''), known), mine = round, rush = mode === 'rush'; let over = false;
  helped = false; showWords(q.ask);
  $$('.steps i').forEach((s, i) => { s.hidden = i >= rounds; s.className = i < at ? 'got' : i === at ? 'now' : ''; });
  $('#lesson').dataset.game = q.game;
  $('.scene').classList.remove('won'); $('.scene').innerHTML = q.scene; $('.scene').hidden = !q.scene;
  $('.choices').className = `choices c${q.choices.length}`;
  $('.choices').innerHTML = q.choices.map((c) => btn('choice', c.html, c.label)).join('');
  const again = () => { clearTimeout(nudge); nudge = setTimeout(() => { if (mine === round && !over && !teaching) { say(q.ask); again(); } }, 14000); };
  again(); $('.clock').hidden = screen !== 'quiz' && !rush; if (!rush) { clearInterval(timer); setClock(span); }
  $('.steps').dataset.score = score;
  const live = () => mine === round && !over;
  // Show which one was right, then ask something new. No star and no video for this one.
  const miss = async (line, wrong) => {
    over = true; clearTimeout(nudge); stopClock(); fx.no();
    $$('.choice')[q.choices.findIndex((c) => c.right)].classList.add('hint');
    if (wrong && mode !== 'teach') climb(-2);
    if (rush) { hush(); await wait(900); } else await Promise.all([say(line), wait(2200)]);
    if (mine !== round) return;
    // Two wrong ones in a row, or any in a lesson: show how it works, then try the same kind again.
    if (wrong && !rush && (++wrongs > 1 || mode === 'teach')) { wrongs = 0; if (await teach(q)) ask('t_try', q.game); return; }
    ask();
  };
  // A hint says how to find out, and takes one wrong answer away.
  $('.bulb').onclick = async () => {
    if (!live() || teaching) return; fx.pop(); helped = true; again();
    const left = $$('.choice').filter((b, i) => !q.choices[i].right && !b.classList.contains('out'));
    if (left.length > 1) pick(left).classList.add('out');
    showWords('hint_' + q.game); await say('hint_' + q.game); if (live() && !teaching) showWords(q.ask);
  };
  $('.tutor').onclick = async () => {
    if (!live() || teaching) return; fx.pop(); helped = true;
    if (await teach(q) && live()) { again(); setClock(timeLeft); say(q.ask); }
  };
  (async () => {
    if (mode === 'teach' && !game) { if (!await teach(q, intro || 't_start')) return; intro = 't_try'; again(); }
    if (intro) await say(intro);
    if (rush && intro && mine === round) runClock(() => { if (mine === round) { round++; finish(round); } });
    if (live() && !helped) await say(q.ask);   // a hint or lesson asked for meanwhile goes first
    if (!live() || screen !== 'quiz') return;
    // The clock starts once the question has been heard. Nobody there three times running: stop asking.
    runClock(() => { if (live()) { if (++late > 2) endBreak(false); else miss('time_out'); } });
  })();
  $$('.choice').forEach((b, i) => { b.onclick = async () => {
    if (over || teaching || b.classList.contains('out')) return;
    if (!q.choices[i].right) {
      b.classList.add('nope'); late = 0; miss(screen === 'quiz' ? 'wrong_video' : pick(['wrong_1', 'wrong_2']), true);
      return;
    }
    if (!helped) { remember(q.id); if (mode !== 'teach') climb(1); }   // with help, it may come back another day
    over = true; late = 0; wrongs = 0; clearTimeout(nudge); stopClock(); fx.yes(); b.classList.add('yep'); score++; party(12);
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
  const task = taskDone() && !state.day.prize; if (won) award();
  $('.clock').hidden = true; $('.words').textContent = ''; stopTeaching(); $('.scene').hidden = false; $('.choices').innerHTML = ''; $('.scene').classList.toggle('won', won);
  $('.scene').innerHTML = `${rush ? `<div class="total">${things.star()}<em>${score}</em></div>` : ''}<div class="shelf">${state.trophies.slice(-6).map(trophy).join('')}</div>`;
  $('#lesson').dataset.game = 'win'; fx.win(); party(won ? 60 : 20);
  if (rush) { if (await say('rush_end') && mine === round) await say('n_' + Math.min(20, score)); }
  if (mine !== round) return;
  if (won) await Promise.all([say('trophy'), wait(3200)]);
  if (mine !== round) return;
  if (task) return go('#play');
  // Take the next, harder challenge. With no answer, a video comes on.
  $('.choices').className = 'choices c2 after';
  $('.choices').innerHTML = btn('more', trophy('star'), 'Play a harder challenge') + btn('tele', icon.play, 'Watch a video');
  $('.more').onclick = () => { fx.pop(); if (won) streak++; go(location.hash); };
  $('.tele').onclick = () => { fx.pop(); home(); };
  say('choose'); nudge = setTimeout(home, 11000);
}

/* ---------- question break: the video waits behind it ---------- */
function takeBreak() {
  if (screen !== 'home') return;
  clearTimeout(settle); yt?.pauseVideo?.(); round++;
  screen = document.body.dataset.screen = 'quiz'; $('#home').inert = true; $('#lesson').hidden = false;
  $('#lesson').classList.add('quiz'); $('#lesson').classList.remove('challenge');
  $('#lesson').classList.remove('rush'); mode = 'mix'; score = 0; span = ANSWER;
  lesson = []; rounds = UNLOCK; at = 0; late = 0; wrongs = 0; ask('question');
}
function endBreak(right) {
  round++; clearTimeout(nudge); clearInterval(timer); hush(); stopTeaching();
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
      onReady: (e) => { if (mine === playing) { s.classList.add('ready'); if (screen === 'home' && state.left > 0) e.target.playVideo(); } },
      onStateChange: (e) => {
        if (mine !== playing) return;
        s.classList.toggle('on', e.data === 1 || e.data === 3);
        if (e.data === 0) { stopVideo(); delete state.resume[v.id]; save(); playNext(s); }
      },
      onError: () => { if (mine === playing) asleep(s, true); },
    },
  });
  last = performance.now(); tick = setInterval(() => watch(v), 100);
}
// Stars are only used up while the video is really playing.
function watch(v) {
  const t = performance.now(), gap = Math.min(t - last, 5000); last = t;
  if (yt?.getPlayerState?.() !== 1) return;
  if (screen !== 'home') return yt.pauseVideo();        // locked: it may not play, whatever the player says
  const was = Math.ceil(state.left / 1000); state.left = Math.max(0, state.left - gap);
  if (state.left > 0 && Math.ceil(state.left / 1000) === was) return;
  state.resume[v.id] = Math.max(0, yt.getCurrentTime() - 2); save(); drawMeter();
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
document.addEventListener('visibilitychange', () => { if (document.hidden) { yt?.pauseVideo?.(); hush(); } else if (started && dayNumber() !== today.n) location.reload(); });
show('splash'); drawMeter();
