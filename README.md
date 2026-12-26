**🇬🇧 English** | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ MIDIGEN

![MIDIGEN: pick a genre, spin the feel wheel, export MIDI](docs/screenshot-MIDIGEN.png)

![MIDIGEN demo: create, tweak chords, play the piano roll, export](docs/demo-MIDIGEN.gif)

Local MIDI generator: zero-dependency JS library plus offline mobile app — 8 style presets with their own sonorities, feel wheel + genres, sound mixer, editable piano roll, arrange sections, real `.mid`, MP3 and WAV export. All data stays on your device. Runs on **Mac, PC, iOS and Android**. ★ BoduareLabs ©.

## Features

- 🎹 8 style presets (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) built from 21 built-in music specs — seeded and deterministic
- 🎛 Feel wheel + genre browser with Blend, tempo/key/swing/humanize, 4×4 chord grid, sound mixer (faders, mutes, timbres), sections with split/extend, piano roll with undo
- 🎼 Editable piano roll (tap = add/remove), real `.mid` export plus MP3 (default) or WAV, synthesized with WebAudio
- 📚 JS library (`src/MIDIGEN/`): progressions, drums, 808 bass, melodies, arrangement, SMF writer — `npm test`, 100 asserts

## Quick start

```bash
git clone https://github.com/xil686344-cpu/MIDIGEN.git
cd MIDIGEN
```

1. Open `index.html` (or `python3 server.py`).
2. Create: pick a genre, spin the feel wheel, press play.
3. Export: save the real `.mid`, the MP3 or the WAV. Library: `node examples/make-examples.mjs`, `npm test`.

## Privacy

Everything stays on your device. Generated MIDI and audio never leave the browser.


## Changelog

- 12/4/2026 — first upload: JS engine, root README, demo GIF, READMEs in 5 languages.
- 12/4/2026 — BoduareLabs © standard layout (root app, PWA shell, android/ios wrappers, APK build on CI); Gradle 8.10.2, AGP, JVM 17 toolchain fixes.
- 12/4/2026 — real WebAudio engine (drum Kits A/B, 808/Sub/Pluck bass, Saw/Pluck/Soft/Strings leads, Stab/Pad/Keys chords); style-switch fixes; safe-area nav.
- 12/4/2026 — complete UI rewrite (Create rings, feel wheel, genres, mixer, editable piano roll, arrange, song, export, library); per-track timbres with per-style character; custom sections survive rebuilds; APK build; demo GIF + screenshot.
- 12/4/2026 — v4: genre Blend (+Blend pill, averaged BPM), MP3 default (128 kbps offline encoder) or WAV export, APK in `dist/`, release v4.
- 12/4/2026 — README cleanup: Monterey/Trashcan section removed, dated history added, BoduareLabs © everywhere.

## License

**MIT © 2026 BoduareLabs ©** — full text in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>

## Linea base di pensiero — metodo "Ruoli, non contenitori" (2026-12-26)
Vedi `METODO-LINEA-BASE.md` nella root di questa repo (testo completo, 8 fasi).
Attivala con: "applica la linea base" / "brainstorming vero" / "non e' il massimo".
Regola: classifica prima i vincoli (H hard / E engineering / C convenzionale / I ignoto), separa i ruoli dai contenitori, prototipo minimo con soglia scritta prima. Ogni "impossibile" va datato: "impossibile con [strumenti] al [data]".
