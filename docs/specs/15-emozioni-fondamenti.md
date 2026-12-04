# 15 — Fondamenti accordali + ruota delle emozioni

## Costruire accordi e progressioni da zero (DATO — how-to-write-chord-progressions)
```
triade = root + terza + quinta; quinta SEMPRE +7 semitoni; terza maggiore +4,
minore +3 → la terza decide tutto (C–E–G vs C–Eb–G, "un tasto, mood opposto")
scala: maggiore WWHWWWH, minore WHWWHWW (W=2, H=1 semitoni); C maggiore = tasti bianchi
accordi dalla tonalità: stack "1-salta-1" sui gradi → qualità automatica
(es. C: C E G / D F A / E G B / F A C = I ii iii IV senza aver scelto nulla)
numeri: gradi 1-7 / I ii iii IV V vi vii°; progressione = 3-4 accordi della tonalità,
1 per battuta o 1 ogni mezza su 4 battute; ordine a orecchio
starter pack (DATO, Play 100 BPM): I–vi–IV–V (C·Am·F·G, la più usata del pop) ·
i–VII–VI–VII i–VI–III–VII (triste/speranzoso Am·G·F·G / Am·F·C·G) ·
i–iv–VI–v (Am·Dm·F·Em, pesante cinematografico, niente di brillante)
regola d'uso: esempi in C/Am = tasti bianchi; trasponi tenendo gli INTERVALLI.
```

## Ruota delle emozioni (DATO — chord-progressions-for-every-emotion)
```
assioma: ogni accordo = mood; progressione = movimento fra mood. Set da 20+ loop
etichettati per emozione (sotto: selezione pronta per generatore; lista completa
nel testo, 22 voci). Implementazione: tabella EMOZIONE → progressione + colore.
gioia:   Am·F·C·Dm (pure joy) · C·Bb·F·C (spry lift) · Gadd9·D·Bm7·A (lydian reach) ·
         C·D·Em·D (endless rise) · Am·F·G·A (victory) · Am7·Em7·Gmaj7·D/F# (hero's return) ·
         Cmaj7·Fmaj7·Am·Em/G (slow bloom) · Em·C·G·D (old-film love) ·
         Am·Fmaj7·Cmaj7·G (indie haze) · Fmaj7·Em7·Dm7·Cmaj7 (weightless) ·
         C·E7·Am·C7·F·Fm (1999, con dominanti secondarie + iv minore rubato)
malinconia: Am·C·Em (held light) · Am·G·Fmaj7·Em (downward step) · C·Em·Bb·Dm ·
         C·Em·F·Am·G (there's a chance) · Am·G·Fmaj7·Gsus4 · Am·Em·Fmaj7·Dm (grief)
paura:   Cm·Ab·F7·Cm (villain) · Gm·A (foreboding, 2 accordi) · Fm·Em·Fm·F#m ·
         Am/C·Fm/C (pedale: basso fermo, accordi sopra che cambiano) ·
         Cm·Ab·Ddim7·G7b9 (no way out: dim + dominante alterata)
pattern osservabili (DATO, usabili come feature): gioia = maj7, add9, Lydian (#4),
pedali di basso (D/F#, Em/G, Am/C); paura = minori paralleli cromatici, dim7, b9.
```

## Test di accettazione
- `triad("C","min") == [60,63,67]` (C4=60, vedi 01); `scale("C","maj")` = tasti bianchi.
- `degree("C",[1,6,4,5]) == [C,Am,F,G]`; trasposto in G: `[G,Em,C,D]`.
- `emotion("paura")` contiene ≥1 tra {dim7, b9, minore-cromatico}; `emotion("gioia")`
  contiene ≥1 tra {maj7, add9, 6/9, basso-pedale}.
