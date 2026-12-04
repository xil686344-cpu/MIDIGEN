# 01 — Fondamenti (convenzioni per tutto il codice)

## Notazione ottave (DATO: gli articoli usano C4 = Do centrale)

- Convenzione: **C4 = MIDI 60** (Do centrale). Formula: `midi = 12*(ottava+1) + pc`,
  con `pc`: C=0 C#=1 D=2 D#=3 E=4 F=5 F#=6 G=7 G#=8 A=9 A#=10 B=11.
- Tabella utile (DATO, nomi dagli articoli → MIDI):

| Nome | MIDI | Nome | MIDI | Nome | MIDI |
|------|------|------|------|------|------|
| G1 | 31 | A1 | 33 | Bb1 | 34 |
| B1 | 35 | C2 | 36 | E2 | 40 |
| G2 | 43 | A2 | 45 | C3 | 48 |
| F1 | 29 | E3 | 52 | G3 | 55 |
| A3 | 57 | B3 | 59 | C4 | 60 |
| D4 | 62 | E4 | 64 | F4 | 65 |
| G4 | 67 | A4 | 69 | B4 | 71 |
| C5 | 72 | D5 | 74 | Eb4 | 63 |

## Scale e modi (offset in semitoni dalla tonica)

```
naturale_minore = [0,2,3,5,7,8,10]     # default trap/emo (DATO)
armonica_minore = [0,2,3,5,7,8,11]     # colore teso "spagnolo" (DATO)
frigia          = [0,1,3,5,7,8,10]     # b2: tensione dark/phonk (DATO)
dorica          = [0,2,3,5,7,9,10]     # lift "cinematic" (DATO)
pentatonica_min= [0,3,5,7,10]          # tavolozza sicura per motivi (DATO)
```

## Clock: griglia a 16 step

- 1 battuta 4/4 = 16 step (sedicesimi). Step `s` (0–15):
  `battito = s//4 + 1`, `sub = ["","e","and","a"][s%4]`.
  Esempi: "a of 1"=3, "and of 2"=6, "e of 4"=13, "and of 3"=10.
- Pattern multibattuta = array di step globali (battuta*16+s) o lista di barre.
- Struttura evento MIDI minima: `{t: <tick o step>, ch, pitch, vel, dur}`.
  Conversione step→tick: `tick = step * ticksPer16th` (es. PPQ 480 → 120).

## Velocity (0–127) — semantica condivisa

- `ACCENTO = 110–127`, `BASE = 90–100`, `GHOST = 35–60`, `RULLANTE_MAX = 127`
  solo per kick phonk/distorte (DATO: "ogni hit a piena velocity").
- Regola (DATO): note acute dei fill → −10/−20 di velocity (compensazione energia).

## Mappa stili → BPM (DATO)

| Stile | BPM | Tonicità tipica |
|-------|-----|-----------------|
| trap / emotional / dark / drill melodico | 130–160 (tip. 140–150) | minore naturale |
| drill (808 slides, drums) | 140 | Gm–Cm (esempio), minore |
| afrobeats | 90–100 (tip. 100) | — |
| boom bap | ~90 | — |
| drift phonk | 120 | A + Bb (colore frigio) |
| folk-pop 6/8, ballad, synthwave | liberi | — |
| pop 2026 dance/soft | groove morbido, kick basso | maggiore + maj7/min7 |

## Test di accettazione

- `midi("C4")==60`, `midi("A1")==33`, `midi("Bb1")==34`.
- `step("and",2)==6`, `step("a",1)==3`, `step("e",4)==13`.
- La scala A naturale minore = `[57,59,60,62,64,65,67]` (A3..G4).
