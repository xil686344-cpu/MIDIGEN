# midigen

🌍 [IT](README.md) · [EN](README.en.md) · [ES](README.es.md) · [FR](README.fr.md) · [DE](README.de.md)

Bibliothèque JS (zéro dépendance, ESM) qui génère du **MIDI éditable** à partir des 21 spécifications dans `docs/specs/` (extraites des articles Songen). Uniquement notes, grilles, velocity et pitch-bend : pas d'audio, pas d'IA inventée.

![Démo de l'app midigen](../media/demo.gif)

```
docs/specs/00-INDEX.md   ← à lire d'abord : index + règles d'honnêteté
src/midigen/core.js       C4=60, gammes, PRNG seedé
src/midigen/chords.js     triades/7es/9es/sus, voicing tenu/arpégé
src/midigen/progressions.js  tables DONNÉES : trap, drill, pluggnb, soul/dark/wavy/cinematic, émotions, pop
src/midigen/rhythm.js     grilles 16 pas, swing/ghost, AABA fractal
src/midigen/drums.js      kick trap, drill 3-3-2, four-on-the-floor, groove
src/midigen/bass.js       disco 110, 808, fill drill, root pluggnb
src/midigen/melody.js     mémorable, contre-mélodie, AABA, ornements pluggnb
src/midigen/arrangement.js  templates one-loop/pop/trap/EDM + méthode ear-first
src/midigen/orchestrate.js  chœur 4 voix, doublures, ear-candy MIDI
src/midigen/mixcheck.js   table 19 (EQ, niveaux, LUFS) : vérification seule, pas de DSP
src/midigen/smf.js        writer Standard MIDI File (format 1)
src/midigen/index.js      presets de style → song → .mid
```

Utilisation :

```js
import { generateSong, songToMidi } from './src/midigen/index.js';
const song = generateSong('drill', { seed: 7, tonic: 'A1' });
const bytes = songToMidi(song); // Uint8Array, à sauvegarder comme .mid
```

Presets : `trap`, `drill`, `disco`, `pluggnb`, `house`, `cinematic`, `soul`, `boombap`.
Chaque preset cite les specs qu'il implémente (voir `STYLES` dans `index.js`).
Déterministe : même `seed` → même `.mid`. Vérifiez avec `npm test` (100 asserts, suite dans `test/test.mjs`).

## App mobile (`midigen-app.html`, plus `src-app/` pour le développement)

Réplique style Songen, pilotée par le moteur : Create (genres + roue feel), Shape
(tempo/key/swing/humanize), Chords (grille 4×4 pour régénérer les accords),
Arrange (templates + mutes par couche), Piano (roll éditable, tap = ajouter/retirer),
Export (vrai `.mid` + WAV synthétisé via WebAudio). Fichier unique : fonctionne depuis
`file://` sur Android, sans serveur. Testée à 390×844, 100/100 tests réussis.
