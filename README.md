# VidVerse Kids

A picture-and-voice video app for preschoolers. Five small learning games (adding, taking away, counting,
patterns, shadows, odd one out, sizes, colors) unlock ten minutes of videos.
Lessons get a step harder every second time, and kids can take on harder
challenge rounds to win picture trophies instead of watching.

- **No reading needed.** Everything is pictures and [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voice clips.
- **One star is one minute.** Stars only go down while a video is really playing.
- **Videos** are official YouTube embeds from well-known kids' channels, listed in `js/videos.js`.
- Nothing is collected. Progress stays in the browser's local storage.

## Run it
    python3 -m http.server 8123
Browsing is a Shorts-style feed: swipe up or down, use the arrows, or tap a planet to jump to a playlist.

Then open http://localhost:8123. (YouTube will not play from a double-clicked file.)

## Change it
- Add a video: put `['YouTube id', 'Spoken name']` in `js/videos.js`, then make its clip:
  `npm i --no-save kokoro-js && node tools/voice.mjs` (macOS)
- Check games and clips: `node tools/check.mjs`

## For grown-ups
YouTube's own logo, title and "More videos" links inside the player can lead out of the app.
Use Guided Access (iPhone, iPad) or app pinning (Android) to keep little fingers in.
