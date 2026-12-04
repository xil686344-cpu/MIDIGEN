[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ MIDIGEN

![MIDIGEN: scegli un genere, gira la ruota feel, esporta il MIDI](docs/screenshot-MIDIGEN.png)

![Demo MIDIGEN: crea, regola gli accordi, suona il piano roll, esporta](docs/demo-MIDIGEN.gif)

Generatore MIDI locale: libreria JS senza dipendenze + app mobile offline — 8 preset di stile con le loro sonorità, ruota feel + generi, mixer, piano roll editabile, sezioni arrangiabili, export di `.mid` reali, MP3 e WAV. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎹 8 preset di stile (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) costruiti da 21 specifiche musicali integrate — con seed, deterministici
- 🎛 Ruota feel + generi con Blend, tempo/key/swing/humanize, griglia 4×4, mixer (fader, mute, timbri), sezioni con split/extend, piano roll con undo
- 🎼 Piano roll editabile (tap = aggiungi/togli), export `.mid` reale + MP3 (default) o WAV sintetizzati via WebAudio
- 📚 Libreria JS (`src/MIDIGEN/`): progressioni, batterie, basso 808, melodie, arrangiamento, writer SMF — `npm test`, 100 assert

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/MIDIGEN.git
cd MIDIGEN
```

1. Apri `index.html` (oppure `python3 server.py`).
2. Create: scegli un genere, gira la ruota feel, premi play.
3. Export: salva il `.mid` reale, l’MP3 o il WAV. Libreria: `node examples/make-examples.mjs`, `npm test`.

## Privacy

Tutto resta sul tuo dispositivo. MIDI e audio generati non lasciano mai il browser.


## Cronologia

- 12/4/2026 — primo upload: motore JS, README root, GIF demo, README in 5 lingue.
- 12/4/2026 — layout standard BoduareLabs © (app in root, shell PWA, wrapper android/ios, build APK su CI); fix toolchain Gradle 8.10.2, AGP, JVM 17.
- 12/4/2026 — vero motore WebAudio (kit A/B, basso 808/Sub/Pluck, lead Saw/Pluck/Soft/Strings, accordi Stab/Pad/Keys); fix cambio stile; nav safe-area.
- 12/4/2026 — UI completamente ridisegnata (anelli Create, ruota feel, generi, mixer, piano roll editabile, arrange, song, export, library); timbri per track con carattere per stile; sezioni custom al sicuro; build APK; GIF demo + screenshot.
- 12/4/2026 — v4: Blend dei generi (pill +Blend, BPM medio), MP3 di default (encoder offline 128 kbps) o WAV, APK in `dist/`, release v4.
- 12/4/2026 — pulizia README: sezione Monterey/Trashcan rimossa, cronologia datata, BoduareLabs © ovunque.

## Licenza

**MIT © 2026 BoduareLabs ©** — testo completo in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
