# midigen

🌍 [IT](README.md) · [EN](README.en.md) · [ES](README.es.md) · [FR](README.fr.md) · [DE](README.de.md)

Libreria JS (zero dipendenze, ESM) che genera **MIDI editabile** dalle 21 specifiche in `docs/specs/` (estratte dagli articoli Songen). Solo note, griglie, velocity e pitch-bend: niente audio, niente IA inventata.

![Demo dell'app midigen](../media/demo.gif)

```
docs/specs/00-INDEX.md   ← leggi prima: indice + regole d'onestà
src/midigen/core.js       C4=60, scale, PRNG seedato
src/midigen/chords.js     triadi/7e/9e/sus, voicing sostenuto/arpeggiato
src/midigen/progressions.js  tabelle DATO: trap, drill, pluggnb, soul/dark/wavy/cinematic, emozioni, pop
src/midigen/rhythm.js     griglie 16 step, swing/ghost, AABA frattale
src/midigen/drums.js      kick trap, drill 3-3-2, four-on-the-floor, groove
src/midigen/bass.js       disco 110, 808, fill drill, root pluggnb
src/midigen/melody.js     memorabile, counter-melody, AABA, ornamenti pluggnb
src/midigen/arrangement.js  template one-loop/pop/trap/EDM + metodo ear-first
src/midigen/orchestrate.js  corale 4 voci, raddoppi, ear-candy MIDI
src/midigen/mixcheck.js   tabelle 19 (EQ, livelli, LUFS): solo check, niente DSP
src/midigen/smf.js        writer Standard MIDI File (formato 1)
src/midigen/index.js      preset di stile → song → .mid
```

Uso:

```js
import { generateSong, songToMidi } from './src/midigen/index.js';
const song = generateSong('drill', { seed: 7, tonic: 'A1' });
const bytes = songToMidi(song); // Uint8Array, salvalo come .mid
```

Preset: `trap`, `drill`, `disco`, `pluggnb`, `house`, `cinematic`, `soul`, `boombap`.
Ogni preset cita le spec che implementa (vedi `STYLES` in `index.js`).
Deterministico: stesso `seed` → stesso `.mid`. Verifica con `npm test` (100 assert, suite in `test/test.mjs`).

## App mobile (`midigen-app.html`, anche `src-app/` per lo sviluppo)

Replica stile Songen, pilotata dall'engine: Create (generi + ruota feel), Shape
(tempo/key/swing/humanize), Chords (griglia 4×4 per rigenerare gli accordi),
Arrange (template + mute layer), Piano (roll editabile, tap = aggiungi/togli),
Export (`.mid` reale + WAV sintetizzato via WebAudio). Single-file: funziona da
`file://` su Android, niente server richiesto. Testata a 390×844, 100/100 test pass.
