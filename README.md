**🇬🇧 English** | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen: pick a genre, spin the feel wheel, export MIDI](docs/screenshot-midigen.png)

![midigen demo: create, tweak chords, play the piano roll, export](docs/demo-midigen.gif)

Local MIDI generator from Songen specs: zero-dependency JS library plus offline mobile app — 8 style presets with their own sonorities, feel wheel + genres, sound mixer, editable piano roll, arrange sections, real `.mid` and WAV export. All data stays on your device. Runs on **Mac, PC, iOS and Android**. ★ BoduareLabs ©.

## Features

- 🎹 8 style presets (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) built from 21 Songen specs — seeded and deterministic
- 🎛 Feel wheel + genre browser, tempo/key/swing/humanize, 4×4 chord grid, sound mixer (faders, mutes, timbres), sections with split/extend, piano roll with undo
- 🎼 Editable piano roll (tap = add/remove), real `.mid` export plus WebAudio-synthesized WAV
- 📚 JS library (`src/midigen/`): progressions, drums, 808 bass, melodies, arrangement, SMF writer — `npm test`, 100 asserts

## Quick start

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Open `index.html` (or `python3 server.py`).
2. Create: pick a genre, spin the feel wheel, press play.
3. Export: save the real `.mid` or the WAV. Library: `node examples/make-examples.mjs`, `npm test`.

## Privacy

Everything stays on your device. Generated MIDI and audio never leave the browser.

## Monterey on Mac Pro 2013 (Trashcan): TIPS and WORKAROUNDS

Written for this Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-core Xeon, 64 GB RAM, dual AMD FirePro D500 — running macOS Monterey (12.x)**, the last official macOS for this machine. Catalina is still supported: below are extra notes for Monterey.

- **Browser**: on Monterey use up-to-date Chrome or Firefox (Safari 16 is fine for basics; WebAudio preview works best on Chrome). Everything runs locally: open `index.html` or run `python3 server.py 808X`, then http://localhost:808X.
- **Audio**: preview and WAV export run on WebAudio, 100% on-device. No account, no cloud.
- **Installable and offline**: on iPhone/Android Share → Add to Home; on Mac/PC it works as an offline page. No account, no cloud.
- **WORKAROUND ports**: if the port is busy change it (`python3 server.py 8085`) or quit the other app — the Trashcan Pack uses 8081–8098.

## License

**MIT © 2026 BoduareLabs** — full text in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
