// Makes the Kokoro voice clips: node tools/voice.mjs [shard] [shards]   (needs `npm i kokoro-js` and macOS afconvert)
// Clips that already exist are skipped; delete a clip to make it again.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
import P from '../js/phrases.js';
const req = createRequire(path.join(process.env.KOKORO_DIR || process.cwd(), 'x.js'));
const { KokoroTTS } = await import(pathToFileURL(req.resolve('kokoro-js')).href);
const [shard = 0, shards = 1] = process.argv.slice(2).map(Number);
const out = path.join(import.meta.dirname, '..', 'audio');
const todo = Object.entries(P).filter(([k], i) => i % shards === shard && !fs.existsSync(`${out}/${k}.m4a`));
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kokoro-'));
for (const [k, text] of todo) {
  const wav = `${tmp}/clip.wav`;
  await (await tts.generate(text, { voice: 'af_heart', speed: 0.92 })).save(wav);
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', wav, `${out}/${k}.m4a`]);
}
fs.rmSync(tmp, { recursive: true });
console.log('shard', shard, 'made', todo.length);
