# VidVerse Kids

A picture-and-voice video app for preschoolers. One right answer unlocks one minute of video. When the minute is up
the video waits and a question pops up: sums, sequences, puzzles, naming, riddles, rhymes, opposites, plurals and more.
A right answer carries on from the same spot. There are 30 seconds to answer. A wrong or late one keeps the video locked and brings a new question.
Questions get harder with every right answer and easier after a wrong one, and Viddy's challenge rounds win picture trophies.

- **Games:** piano tiles with ten real songs, color by number (sums the second time round), and five challenges,
  including a one-minute lightning round. They are free to play and use no video time.
- **No reading needed.** Everything is pictures and [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voice clips.
- **Ten stars are one minute.** Stars only go down while a video is really playing.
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
