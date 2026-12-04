[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ midigen

![midigen: Genre wählen, Feel-Rad drehen, MIDI exportieren](docs/screenshot-midigen.png)

![midigen-Demo: erstellen, Akkorde anpassen, Piano-Roll spielen, exportieren](docs/demo-midigen.gif)

Lokaler MIDI-Generator aus Songen-Spezifikationen: JS-Bibliothek ohne Abhängigkeiten + Offline-Mobile-App — 8 Style-Presets mit eigenen Sounds, Feel-Rad + Genres, Mixer, editierbare Piano-Roll, arrangierbare Sections, echte `.mid`- und WAV-Exporte. Alle Daten bleiben auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎹 8 Style-Presets (Trap, Drill, Disco, PluggnB, House, Cinematic, Soul, Boombap) aus 21 Songen-Spezifikationen — mit Seed, deterministisch
- 🎛 Feel-Rad + Genres, Tempo/Key/Swing/Humanize, 4×4-Grid, Mixer (Fader, Mutes, Timbres), Sections mit Split/Extend, Piano-Roll mit Undo
- 🎼 Editierbare Piano-Roll (Tap = hinzufügen/entfernen), echter `.mid`-Export + WAV via WebAudio
- 📚 JS-Bibliothek (`src/midigen/`): Progressionen, Drums, 808-Bass, Melodien, Arrangement, SMF-Writer — `npm test`, 100 Asserts

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Öffne `index.html` (oder `python3 server.py`).
2. Create: Genre wählen, Feel-Rad drehen, Play drücken.
3. Export: echtes `.mid` oder WAV speichern. Bibliothek: `node examples/make-examples.mjs`, `npm test`.

## Datenschutz

Alles bleibt auf deinem Gerät. Erzeugte MIDI- und Audiodaten verlassen nie den Browser.

## Monterey auf Mac Pro 2013 (Trashcan): TIPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Core Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für diese Maschine. Catalina wird weiter unterstützt: unten Extra-Notizen für Monterey.

- **Browser**: unter Monterey aktuellen Chrome oder Firefox nutzen (Safari 16 reicht für Basics; WebAudio-Vorschau läuft am besten auf Chrome). Alles läuft lokal: öffne `index.html` oder starte `python3 server.py 808X`, dann http://localhost:808X.
- **Audio**: Vorschau und WAV-Export laufen auf WebAudio, 100% auf dem Gerät. Kein Konto, keine Cloud.
- **Installierbar und offline**: auf iPhone/Android Teilen → Zum Homebildschirm; auf Mac/PC läuft es als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: falls der Port belegt ist, wechseln (`python3 server.py 8085`) oder die andere App beenden — das Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — Volltext in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
