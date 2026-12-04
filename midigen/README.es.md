# midigen

🌍 [IT](README.md) · [EN](README.en.md) · [ES](README.es.md) · [FR](README.fr.md) · [DE](README.de.md)

Librería JS (cero dependencias, ESM) que genera **MIDI editable** a partir de las 21 especificaciones en `docs/specs/` (extraídas de los artículos de Songen). Solo notas, rejillas, velocity y pitch-bend: sin audio, sin IA inventada.

![Demo de la app midigen](../media/demo.gif)

```
docs/specs/00-INDEX.md   ← lee primero: índice + reglas de honestidad
src/midigen/core.js       C4=60, escalas, PRNG con semilla
src/midigen/chords.js     tríadas/7as/9as/sus, voicing sostenido/arpegiado
src/midigen/progressions.js  tablas DATO: trap, drill, pluggnb, soul/dark/wavy/cinematic, emociones, pop
src/midigen/rhythm.js     rejillas de 16 pasos, swing/ghost, AABA fractal
src/midigen/drums.js      kick trap, drill 3-3-2, four-on-the-floor, groove
src/midigen/bass.js       disco 110, 808, fill drill, root pluggnb
src/midigen/melody.js     memorable, contramelodía, AABA, ornamentos pluggnb
src/midigen/arrangement.js  plantillas one-loop/pop/trap/EDM + método ear-first
src/midigen/orchestrate.js  coral a 4 voces, doblajes, ear-candy MIDI
src/midigen/mixcheck.js   tabla 19 (EQ, niveles, LUFS): solo comprobación, sin DSP
src/midigen/smf.js        escritor Standard MIDI File (formato 1)
src/midigen/index.js      presets de estilo → song → .mid
```

Uso:

```js
import { generateSong, songToMidi } from './src/midigen/index.js';
const song = generateSong('drill', { seed: 7, tonic: 'A1' });
const bytes = songToMidi(song); // Uint8Array, guárdalo como .mid
```

Presets: `trap`, `drill`, `disco`, `pluggnb`, `house`, `cinematic`, `soul`, `boombap`.
Cada preset cita las specs que implementa (ver `STYLES` en `index.js`).
Determinista: mismo `seed` → mismo `.mid`. Verifícalo con `npm test` (100 asserts, suite en `test/test.mjs`).

## App móvil (`midigen-app.html`, además `src-app/` para desarrollo)

Réplica estilo Songen, pilotada por el engine: Create (géneros + rueda feel), Shape
(tempo/key/swing/humanize), Chords (rejilla 4×4 para regenerar acordes),
Arrange (plantillas + muteos por capa), Piano (roll editable, tap = añadir/quitar),
Export (`.mid` real + WAV sintetizado vía WebAudio). Un solo archivo: funciona desde
`file://` en Android, sin servidor. Probada a 390×844, 100/100 tests superados.
