[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen: scegli un genere, gira la ruota feel, esporta il MIDI](docs/screenshot-midigen.png)

![Demo midigen: crea, regola gli accordi, suona il piano roll, esporta](docs/demo-midigen.gif)

Generatore MIDI locale da specifiche Songen: libreria JS senza dipendenze + app mobile offline — 8 preset di stile con le loro sonorità, ruota feel + generi, mixer, piano roll editabile, sezioni arrangiabili, export di `.mid` reali e WAV. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎹 8 preset di stile (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) costruiti da 21 specifiche Songen — con seed, deterministici
- 🎛 Ruota feel + generi, tempo/key/swing/humanize, griglia 4×4, mixer (fader, mute, timbri), sezioni con split/extend, piano roll con undo
- 🎼 Piano roll editabile (tap = aggiungi/togli), export `.mid` reale + WAV sintetizzato via WebAudio
- 📚 Libreria JS (`src/midigen/`): progressioni, batterie, basso 808, melodie, arrangiamento, writer SMF — `npm test`, 100 assert

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Apri `index.html` (oppure `python3 server.py`).
2. Create: scegli un genere, gira la ruota feel, premi play.
3. Export: salva il `.mid` reale o il WAV. Libreria: `node examples/make-examples.mjs`, `npm test`.

## Privacy

Tutto resta sul tuo dispositivo. MIDI e audio generati non lasciano mai il browser.

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; l'anteprima WebAudio funziona meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Audio**: anteprima ed export WAV girano su WebAudio, 100% sul dispositivo. Nessun account, nessun cloud.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
