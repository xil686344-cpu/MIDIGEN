# midigen

🌍 [IT](README.md) · [EN](README.en.md) · [ES](README.es.md) · [FR](README.fr.md) · [DE](README.de.md)

JS-Bibliothek (null Abhängigkeiten, ESM), die **editierbares MIDI** aus den 21 Spezifikationen in `docs/specs/` erzeugt (aus Songen-Artikeln extrahiert). Nur Noten, Grids, Velocity und Pitch-Bend: kein Audio, keine erfundene KI.

![midigen App-Demo](../media/demo.gif)

```
docs/specs/00-INDEX.md   ← zuerst lesen: Index + Ehrlichkeitsregeln
src/midigen/core.js       C4=60, Skalen, PRNG mit Seed
src/midigen/chords.js     Triaden/7er/9er/sus, gehaltenes/arpeggiertes Voicing
src/midigen/progressions.js  DATEN-Tabellen: trap, drill, pluggnb, soul/dark/wavy/cinematic, Emotionen, Pop
src/midigen/rhythm.js     16-Step-Grids, Swing/Ghost, fraktales AABA
src/midigen/drums.js      Trap-Kick, Drill 3-3-2, Four-on-the-Floor, Groove
src/midigen/bass.js       Disco 110, 808, Drill-Fill, Pluggnb-Root
src/midigen/melody.js     einprägsam, Gegenmelodie, AABA, Pluggnb-Verzierungen
src/midigen/arrangement.js  One-Loop/Pop/Trap/EDM-Templates + Ear-First-Methode
src/midigen/orchestrate.js  4-stimmiger Chor, Dopplungen, MIDI-Ear-Candy
src/midigen/mixcheck.js   Tabelle 19 (EQ, Pegel, LUFS): nur Checks, kein DSP
src/midigen/smf.js        Standard-MIDI-File-Writer (Format 1)
src/midigen/index.js      Style-Presets → Song → .mid
```

Verwendung:

```js
import { generateSong, songToMidi } from './src/midigen/index.js';
const song = generateSong('drill', { seed: 7, tonic: 'A1' });
const bytes = songToMidi(song); // Uint8Array, als .mid speichern
```

Presets: `trap`, `drill`, `disco`, `pluggnb`, `house`, `cinematic`, `soul`, `boombap`.
Jedes Preset nennt die Specs, die es implementiert (siehe `STYLES` in `index.js`).
Deterministisch: gleicher `seed` → gleiches `.mid`. Prüfen mit `npm test` (100 Asserts, Suite in `test/test.mjs`).

## Mobile App (`midigen-app.html`, plus `src-app/` für die Entwicklung)

Songen-Nachbau, von der Engine gesteuert: Create (Genres + Feel-Rad), Shape
(Tempo/Key/Swing/Humanize), Chords (4×4-Grid zum Neu-Erzeugen der Akkorde),
Arrange (Templates + Layer-Mutes), Piano (editierbare Roll, Tap = hinzufügen/entfernen),
Export (echtes `.mid` + per WebAudio synthetisiertes WAV). Eine einzige Datei: läuft per
`file://` auf Android, kein Server nötig. Getestet bei 390×844, 100/100 Tests bestanden.
