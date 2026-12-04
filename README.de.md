[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ MIDIGEN

![MIDIGEN: Genre wählen, Feel-Rad drehen, MIDI exportieren](docs/screenshot-MIDIGEN.png)

![MIDIGEN-Demo: erstellen, Akkorde anpassen, Piano-Roll spielen, exportieren](docs/demo-MIDIGEN.gif)

Lokaler MIDI-Generator: JS-Bibliothek ohne Abhängigkeiten + Offline-Mobile-App — 8 Style-Presets mit eigenen Sounds, Feel-Rad + Genres, Mixer, editierbare Piano-Roll, arrangierbare Sections, echte `.mid`-, MP3- und WAV-Exporte. Alle Daten bleiben auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎹 8 Style-Presets (Trap, Drill, Disco, PluggnB, House, Cinematic, Soul, Boombap) aus 21 integrierten Musik-Spezifikationen — mit Seed, deterministisch
- 🎛 Feel-Rad + Genres mit Blend, Tempo/Key/Swing/Humanize, 4×4-Grid, Mixer (Fader, Mutes, Timbres), Sections mit Split/Extend, Piano-Roll mit Undo
- 🎼 Editierbare Piano-Roll (Tap = hinzufügen/entfernen), echter `.mid`-Export + MP3 (Standard) oder WAV via WebAudio
- 📚 JS-Bibliothek (`src/MIDIGEN/`): Progressionen, Drums, 808-Bass, Melodien, Arrangement, SMF-Writer — `npm test`, 100 Asserts

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/MIDIGEN.git
cd MIDIGEN
```

1. Öffne `index.html` (oder `python3 server.py`).
2. Create: Genre wählen, Feel-Rad drehen, Play drücken.
3. Export: echtes `.mid`, MP3 oder WAV speichern. Bibliothek: `node examples/make-examples.mjs`, `npm test`.

## Datenschutz

Alles bleibt auf deinem Gerät. Erzeugte MIDI- und Audiodaten verlassen nie den Browser.


## Verlauf

- 12/4/2026 — erster Upload: JS-Engine, Root-README, Demo-GIF, READMEs in 5 Sprachen.
- 12/4/2026 — Standard-Layout von BoduareLabs © (App in Root, PWA-Shell, android/ios-Wrapper, APK-Build per CI); Gradle-8.10.2-/AGP-/JVM-17-Fixes.
- 12/4/2026 — echte WebAudio-Engine (Kit A/B, Bass 808/Sub/Pluck, Leads Saw/Pluck/Soft/Strings, Akkorde Stab/Pad/Keys); Style-Wechsel-Fixes; Safe-Area-Nav.
- 12/4/2026 — komplett neu gestaltete UI (Create-Ringe, Feel-Rad, Genres, Mixer, editierbare Piano-Roll, Arrange, Song, Export, Bibliothek); Timbres pro Spur; Sections sicher; APK-Build; Demo-GIF + Screenshot.
- 12/4/2026 — v4: Genre-Blend (+Blend-Pille, mittleres BPM), MP3 als Standard (Offline-Encoder 128 kbps) oder WAV, APK in `dist/`, Release v4.
- 12/4/2026 — README-Bereinigung: Monterey/Trashcan-Teil entfernt, datierter Verlauf, BoduareLabs © überall.

## Lizenz

**MIT © 2026 BoduareLabs ©** — Volltext in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
