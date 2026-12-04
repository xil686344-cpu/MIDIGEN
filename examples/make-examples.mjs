// examples/make-examples.mjs — genera .mid di esempio. `npm run demo`
import { writeFileSync, mkdirSync } from 'node:fs';
import { generateSong, songToMidi, STYLES } from '../src/MIDIGEN/index.js';

mkdirSync(new URL('.', import.meta.url), { recursive: true });
for (const style of Object.keys(STYLES)) {
  const song = generateSong(style, { seed: 7 });
  writeFileSync(new URL(`./${style}.mid`, import.meta.url),
    Buffer.from(songToMidi(song)));
  console.log(style, song.prog, song.bpm + ' BPM,',
    song.sections.reduce((a, s) => a + s.bars, 0) + ' bar');
}
