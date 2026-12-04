# MIDI-GEN — Indice specifiche (da articoli Songen)

Spec IA-ready per generare codice di un generatore MIDI. Ogni file: parametri,
strutture dati, algoritmi (pseudo-codice) e **test di accettazione deterministici**.
Leggere prima `01-fondamenti.md` (convenzioni), poi i file in qualsiasi ordine.

| File | Contenuto | Fonte |
|------|-----------|-------|
| `01-fondamenti.md` | Note MIDI, scale/modi, clock a 16 step, velocity, mappa stili→BPM | trasversale |
| `02-accordi-voicing.md` | Builder diatonico, prestiti (≤1/3), number pattern, voice-leading con vettori | inversioni, diatonica/borrowed, trap chords |
| `03-arrangiamento.md` | Template 64 battute, AABA frattale, matrice texture, lane pop 2026 | MCP, AABA, NMF, pop 2026 |
| `04-batterie-afrobeats.md` | 5 groove come griglie a 16 step + regole di costruzione | afrobeats |
| `05-hihat.md` | Generatori trap/drill/boom-bap/lo-fi, roll, ghost, open, mix | hi-hat rolls |
| `06-basso-808.md` | Tuning, placement, kick-lock, slide→MIDI, choke, velocity | guida 808 |
| `07-drill-slides.md` | Silhouette, fill generator, 4 ear-candy, variazioni 8 battute | drill 808 slides |
| `08-melodie-trap.md` | 5 tipi come algoritmi + stack layer + humanize | trap melodies |
| `09-motivo-aaba.md` | Motivo (5 vincoli), espansione AABA, groove method, diagnostica | AABA melody |
| `10-phonk.md` | Riff, 2 chassis, bilanciamenti, mosse di arrangiamento | drift phonk |
| `11-kick-drill-fot.md` | Archetipi kick trap, drill 3-3-2 (8 beat), four-on-floor, scrittura trap | trap kick, drill drums, FOTF, trap hit hard |
| `12-groove-disco.md` | Mappa 16 step, sincope/swing/ghost/macro-groove, disco 110 BPM | groove, disco bassline |
| `13-trap-drill-pluggnb-accordi.md` | Loop+durate trap, armonia drill (♭6), forme/7-9/tensione/drums pluggnb | trap chords, drill chords, pluggnb |
| `14-soul-dark-wavy-cinematic.md` | 4 vocabolari accordali in Am con loop DATO | soul, dark, wavy, cinematic |
| `15-emozioni-fondamenti.md` | Builder triadi/tonalità/I-vi-IV-V + ruota 20+ emozioni | write chords, emotion wheel |
| `16-melodia-counter-cadenze.md` | 4 principi, counter in 6 passi, atomo AABA frattale, cadenze | memorable, counter, rhythms, cadences |
| `17-arrangiamenti.md` | Template one-loop/pop/trap + metodi by-ear/EDM, soglia 90 BPM | 5 articoli arrangiamento |
| `18-orchestrazione-earcandy-layer-campioni.md` | Corale+ottave, candy MIDI, layering-fix, 7 ruoli sample, pack-linter | orchestration, ear candy, layering, samples |
| `19-mix-master.md` | Catene, livelli, mappa EQ 20Hz-20k, target −8..−10 LUFS (solo tabelle) | 5 articoli mix/master |
| `20-workflow-prodotto.md` | 7 metodi anti-blocco, perimetro MIDI-vs-audio (solo specifiche) | inspiration, hello, suno-vs, categories |

## Regole d'onestà (valgono per tutti i file)

- `DATO` = preso alla lettera dal testo. `RICOSTRUZIONE` = griglia/rimo
  derivato da descrizioni verbali ("a of 1", "ogni 3 sedicesimi"): fedele ma
  **verificare a orecchio**. `INTERPRETAZIONE` = scelta implementativa mia:
  marcata come tale, con default ragionato.
- I player interattivi del testo non riportano step esatti: dove mancano,
  il file dà il generatore parametrico + un preset, non un falso "originale".
- Niente audio/IA inventata: solo note, griglie, velocity, bend. Il mix
  (saturatori, clipper) è riportato come parametri statici descrittivi,
  non come DSP da implementare.

## Copertura blog (52 articoli, dicembre 2026)
- Già coperti dai file 01–10: inversioni, voicing, arrangiamento one-loop, afrobeats,
  hi-hat (trap + better), 808, drill slides, trap melodies, AABA, phonk, fondamenti,
  diatonica/borrowed, pop 2026, NMF luglio 2026; MCP/DAW solo cenni in 20
  (articolo presente ma non speccato nel primo blocco: integrazione DAW via protocollo).
- Coperti dai file 11–20 (secondo blocco): tutti i restanti tranne i doppioni
  `how-to-make-drift-phonk`, `trap-hi-hat-rolls`, `how-to-voice-a-chord-progression`
  (già nei file 10/05/02: riusali, non duplicare).
- File 19–20 dichiarano lo scope: mix/master/workflow NON generano MIDI, danno solo
  tabelle di configurazione e check (etichettati come tali).
