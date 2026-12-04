# midigen

🌍 [IT](README.md) · [EN](README.en.md) · [ES](README.es.md) · [FR](README.fr.md) · [DE](README.de.md)

JS library (zero dependencies, ESM) that generates **editable MIDI** from the 21 specs in `docs/specs/` (extracted from Songen articles). Only notes, grids, velocity and pitch-bend: no audio, no made-up AI.

![midigen app demo](../media/demo.gif)

```
docs/specs/00-INDEX.md   ← read first: index + honesty rules
src/midigen/core.js       C4=60, scales, seeded PRNG
src/midigen/chords.js     triads/7ths/9ths/sus, sustained/arpeggiated voicing
src/midigen/progressions.js  DATA tables: trap, drill, pluggnb, soul/dark/wavy/cinematic, emotions, pop
src/midigen/rhythm.js     16-step grids, swing/ghost, fractal AABA
src/midigen/drums.js      trap kick, drill 3-3-2, four-on-the-floor, groove
src/midigen/bass.js       disco 110, 808, drill fill, pluggnb root
src/midigen/melody.js     memorable lead, counter-melody, AABA, pluggnb ornaments
src/midigen/arrangement.js  one-loop/pop/trap/EDM templates + ear-first method
src/midigen/orchestrate.js  4-voice choir, doublings, MIDI ear-candy
src/midigen/mixcheck.js   table 19 (EQ, levels, LUFS): checks only, no DSP
src/midigen/smf.js        Standard MIDI File writer (format 1)
src/midigen/index.js      style presets → song → .mid
```

Usage:

```js
import { generateSong, songToMidi } from './src/midigen/index.js';
const song = generateSong('drill', { seed: 7, tonic: 'A1' });
const bytes = songToMidi(song); // Uint8Array, save it as .mid
```

Presets: `trap`, `drill`, `disco`, `pluggnb`, `house`, `cinematic`, `soul`, `boombap`.
Each preset cites the specs it implements (see `STYLES` in `index.js`).
Deterministic: same `seed` → same `.mid`. Verify with `npm test` (100 asserts, suite in `test/test.mjs`).

## Mobile app (`midigen-app.html`, plus `src-app/` for development)

Songen-style replica, driven by the engine: Create (genres + feel wheel), Shape
(tempo/key/swing/humanize), Chords (4×4 grid to regenerate chords),
Arrange (templates + layer mutes), Piano (editable roll, tap = add/remove),
Export (real `.mid` + WebAudio-synthesized WAV). Single file: works from
`file://` on Android, no server required. Tested at 390×844, 100/100 tests passing.
