[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen: scegli un genere, gira la ruota feel, esporta il MIDI](docs/screenshot-midigen.png)

![Demo midigen: crea, regola gli accordi, suona il piano roll, esporta](docs/demo-midigen.gif)

Generatore MIDI locale: libreria JS senza dipendenze + app mobile offline — 8 preset di stile con le loro sonorità, ruota feel + generi, mixer, piano roll editabile, sezioni arrangiabili, export di `.mid` reali, MP3 e WAV. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎹 8 preset di stile (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) costruiti da 21 specifiche musicali integrate — con seed, deterministici
- 🎛 Ruota feel + generi con Blend, tempo/key/swing/humanize, griglia 4×4, mixer (fader, mute, timbri), sezioni con split/extend, piano roll con undo
- 🎼 Piano roll editabile (tap = aggiungi/togli), export `.mid` reale + MP3 (default) o WAV sintetizzati via WebAudio
- 📚 Libreria JS (`src/midigen/`): progressioni, batterie, basso 808, melodie, arrangiamento, writer SMF — `npm test`, 100 assert

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Apri `index.html` (oppure `python3 server.py`).
2. Create: scegli un genere, gira la ruota feel, premi play.
3. Export: salva il `.mid` reale, l’MP3 o il WAV. Libreria: `node examples/make-examples.mjs`, `npm test`.

## Privacy

Tutto resta sul tuo dispositivo. MIDI e audio generati non lasciano mai il browser.


## Cronologia

- **2026-12-04 — v4**: Blend dei generi (pill +Blend: batteria, basso, accordi, lead e progressione pescati da più generi, BPM medio); export audio multiformato con MP3 di default (encoder offline 128 kbps) + WAV; APK in `dist/`.
- **2026-12-04 — v3**: UI completamente ridisegnata (anelli Create, ruota feel, generi, mixer, piano roll editabile, arrange, song, export, library); timbri per track con carattere per stile; le sezioni custom sopravvivono al rebuild; GIF demo + screenshot; build APK.
- **2026-12-04 — motore audio**: vero motore WebAudio (kit A/B, basso 808/Sub/Pluck, lead Saw/Pluck/Soft/Strings, accordi Stab/Pad/Keys); fix cambio stile; nav safe-area.
- **2026-12-04 — base**: layout standard BoduareLabs © (app in root, shell PWA, wrapper android/ios, build APK su CI); README in 5 lingue; fix toolchain Gradle/AGP/Kotlin.
- **Motore**: libreria JS senza dipendenze costruita su 21 specifiche musicali integrate — 8 stili deterministici con seed, progressioni, batterie, basso 808, melodie, arrangiamento, writer SMF (`npm test`, 100 assert, esempi `.mid`).

## Licenza

**MIT © 2026 BoduareLabs ©** — testo completo in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
