// What today holds: two shows and one topic to watch, and three tasks, and six more games to play. The same all day, different tomorrow.
import { WORLDS } from './videos.js';
import { songKeys } from './piano.js';
import { pictureKeys } from './paint.js';
import { TOPICS as TEACH } from './teach.js';

const SHOWS = WORLDS.slice(0, 8), TOPICS = WORLDS.slice(8);
const MODES = ['mix', 'math', 'words', 'logic', 'rush'];
// Days are counted on the child's own clock, so a new day starts at their midnight.
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
export function planDay(n) {
  const at = (list, i) => list[i % list.length], worlds = [at(SHOWS, n), at(TOPICS, n), at(SHOWS, n + 3)];
  // Take turns between the three, so every kind comes by without having to pick one.
  const longest = Math.max(...worlds.map((w) => w.videos.length)), videos = [];
  for (let i = 0; i < longest; i++) for (const world of worlds) if (world.videos[i]) videos.push({ id: world.videos[i][0], name: world.videos[i][1], world });
  const withLink = (t) => ({ ...t, to: `#${t.kind}=${t.key}` });
  return { n, worlds, videos, teach: Object.values(TEACH).map((l) => at(l, n)), tasks: [
    { kind: 'learn', key: at(MODES, n) }, { kind: 'piano', key: at(songKeys, n) }, { kind: 'paint', key: at(pictureKeys, n) },
  ].map(withLink), games: [
    { kind: 'piano', key: at(songKeys, n + 7) }, { kind: 'paint', key: at(pictureKeys, n + 3) }, { kind: 'learn', key: at(MODES, n + 2) },
    { kind: 'paint', key: at(pictureKeys, n + 6) }, { kind: 'piano', key: at(songKeys, n + 14) }, { kind: 'learn', key: at(MODES, n + 4) },
  ].map(withLink) };
}
