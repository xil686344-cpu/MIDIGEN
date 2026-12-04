# 08 — Melodie trap: 5 tipi come algoritmi

Setup (DATO): minore naturale (default), 130–160 BPM (tip. 140–150), scale
highlight ON, esempi in Am trasponibili (sposta tutto finché l'808 siede bene).
Stack layer: accordi + lead + counter + texture + accenti (non tutti sempre:
se piatta, mancano gli ultimi tre).

## T1 dark un accordo (DATO)

```
accordo minore sulla tonica; TOGLI la terza (root+5a = freddo drill);
OPPURE -1 ottava a 1 nota OPPURE +1 tensione di scala che risolve;
tieni 8 battute: il buio è la ripetizione. 808+drums portano il movimento.
```

## T2 top-line catchy (DATO)

```
loop 2 accordi (1-4 o 1-6); copia +ottava; togli i medi; arpeggia nel tempo
(è fatta di chord tones → garantita); ripeti cambiando solo le ultime 1-2 note;
velocità un po' random; qualche nota off-grid; corta e volutamente ripetitiva.
```

## T3 counter (DATO)

```
2-3 note NEI RESPIRI del lead, chord tones (+1 non-chord al massimo);
ottava sopra, metà frequenza; SE c'è voce: quasi nulla (la voce è uno strumento).
```

## T4 call-and-response (DATO — 4 slot uguali)

```
call/spazio/call/risposta | stessa frase +ottava in slot 2 e 4 |
arpeggio su + arpeggio giù | 3 ripetizioni + twist (1-2 note)
extra: chiudi con salita alla 5a sul downbeat del loop dopo (atterraggio sicuro)
frasi anche di 3 note: l'hook è il botta-e-risposta, non le note.
```

## T5 texture + accenti (DATO, bouncing: non-MIDI ma specifica il routing)

```
texture: bounce melodia → +1/2 ottave, half-speed, no bassi, molto reverb,
         sotto l'originale (shimmer); variante: bus intero ±2 semitoni + wobble
accenti: 1-2 volte per loop max (flauto/bell/intro): mai throughout.
```

## Scelta tipo → beat (DATO): dark=1accordo | catchy=2accordi+topline |
emo=1-7-6+lead rado | bounce=call-response | wavy=texture-first.

## Test di accettazione

- `t1` usa 1 solo accordo senza terze (classi altezze ⊆ {1,5} + ≤1 tensione).
- `t2.lead ⊆ chordTones` e ultime 2 note variate alla repeat.
- `t4` ha 4 slot e risposta ≠ call in ≥1 nota o ottava.
- `t5.accenti` occorrenze ≤2 per loop.
