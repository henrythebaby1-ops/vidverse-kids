# VidVerse Kids

A picture-and-voice video app for preschoolers. Three right answers unlock one minute of video. The moment the
minute is up the video stops and locks, and questions pop up: sums, sequences, puzzles, naming, riddles, rhymes, opposites, plurals and more.
Three right answers carry on from the same spot. There are 30 seconds to answer. A wrong or late one keeps the video locked and brings a new question.
Questions get harder slowly (five right answers a level), and ones already answered right do not come back until the new ones run out, and Viddy's challenge rounds win picture trophies.

- **A new plan every day** (`js/day.js`): two shows and one topic to watch, taking turns by themselves, and three tasks
  (a challenge, a song and a picture) that start one after another. Finishing all three wins a trophy.
  The games button holds six more picked for the day.
- **Games:** piano tiles with 23 real songs, color by number (sums the second time round), and five challenges,
  including a one-minute lightning round. They are free to play and use no video time.
- **Teach mode and hints** (`js/teach.js`): every kind of question has worked examples and a hint. Two wrong answers in a row start the lesson by themselves.
- **No reading needed.** Everything is pictures and [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voice clips. Questions are also shown in words, for children who are starting to read.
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
