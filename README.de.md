[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ midigen

![midigen: Genre wählen, Feel-Rad drehen, MIDI exportieren](docs/screenshot-midigen.png)

![midigen-Demo: erstellen, Akkorde anpassen, Piano-Roll spielen, exportieren](docs/demo-midigen.gif)

Lokaler MIDI-Generator: JS-Bibliothek ohne Abhängigkeiten + Offline-Mobile-App — 8 Style-Presets mit eigenen Sounds, Feel-Rad + Genres, Mixer, editierbare Piano-Roll, arrangierbare Sections, echte `.mid`-, MP3- und WAV-Exporte. Alle Daten bleiben auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎹 8 Style-Presets (Trap, Drill, Disco, PluggnB, House, Cinematic, Soul, Boombap) aus 21 integrierten Musik-Spezifikationen — mit Seed, deterministisch
- 🎛 Feel-Rad + Genres mit Blend, Tempo/Key/Swing/Humanize, 4×4-Grid, Mixer (Fader, Mutes, Timbres), Sections mit Split/Extend, Piano-Roll mit Undo
- 🎼 Editierbare Piano-Roll (Tap = hinzufügen/entfernen), echter `.mid`-Export + MP3 (Standard) oder WAV via WebAudio
- 📚 JS-Bibliothek (`src/midigen/`): Progressionen, Drums, 808-Bass, Melodien, Arrangement, SMF-Writer — `npm test`, 100 Asserts

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Öffne `index.html` (oder `python3 server.py`).
2. Create: Genre wählen, Feel-Rad drehen, Play drücken.
3. Export: echtes `.mid`, MP3 oder WAV speichern. Bibliothek: `node examples/make-examples.mjs`, `npm test`.

## Datenschutz

Alles bleibt auf deinem Gerät. Erzeugte MIDI- und Audiodaten verlassen nie den Browser.


## Verlauf

- **2026-12-04 — v4**: Genre-Blend (+Blend-Pille: Drums, Bass, Akkorde, Lead und Progression aus mehreren Genres, mittleres BPM); Multiformat-Audioexport mit MP3 als Standard (Offline-Encoder 128 kbps) + WAV; APK in `dist/`.
- **2026-12-04 — v3**: komplett neu gestaltete UI (Create-Ringe, Feel-Rad, Genres, Mixer, editierbare Piano-Roll, Arrange, Song, Export, Bibliothek); Timbres pro Spur mit Charakter pro Stil; Custom-Sections überleben Rebuilds; Demo-GIF + Screenshot; APK-Build.
- **2026-12-04 — Audio-Engine**: echte WebAudio-Engine (Kit A/B, Bass 808/Sub/Pluck, Leads Saw/Pluck/Soft/Strings, Akkorde Stab/Pad/Keys); Style-Wechsel-Fixes; Safe-Area-Nav.
- **2026-12-04 — Basis**: Standard-Layout von BoduareLabs © (App in Root, PWA-Shell, android/ios-Wrapper, APK-Build per CI); READMEs in 5 Sprachen; Gradle/AGP/Kotlin-Fixes.
- **Engine**: abhängigkeitsfreie JS-Bibliothek auf Basis von 21 integrierten Musik-Spezifikationen — 8 deterministische Styles mit Seed, Progressionen, Drums, 808-Bass, Melodien, Arrangement, SMF-Writer (`npm test`, 100 Asserts, `.mid`-Beispiele).

## Lizenz

**MIT © 2026 BoduareLabs ©** — Volltext in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
