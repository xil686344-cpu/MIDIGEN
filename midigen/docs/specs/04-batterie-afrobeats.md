# 04 — Batterie afrobeats (griglie DATO + regole)

BPM 100 (range 90–100), 4/4. Legenda step (file 01): `1=0 e=1 and=2 a=3` per battito.
Nessun tamburo scandisce 1-2-3-4 da solo: il pulse è nell'interlock.

## Groove base (DATO — esempi 1–5)

```
EX1 base (1 barra):      kick  [0, 3, 8, 10]   # 1, a-di-1, 3, and-di-3; MAI su 2/4
                         clap  [3, 6, 13]      # a-di-1 (con kick), and-di-2, e-di-4
                         hat   [0, 3, 6] + roll su battito 3 → [8,9,10,11] (RICOSTRUZIONE: "rolla sul 3")
EX2 variante:            hat   [0,2,4,6,8,10,12,14]  # crome dritte → il lean sparisce (test feel)
EX3 clap rada (2 barre): barra1 clap [3]
                         barra2 clap [18, 21, 25, 27]  # and-di-1, e-di-2, e-di-3, a-di-3 (32-step)
EX4 kick spazioso:       kick  [0, 18, 21, 24]         # downbeat, poi and-di-1, e-di-2, 3 (2ª barra)
EX5 dancefloor:          kick  [0, 4, 8, 12]           # 4-floor; clap+hat restano off → resta afrobeats
```

## Regole di costruzione (DATO)

- Kick: forti su 1 e 3 + anticipi ("a di 1", "and di 3"); mai 2/4 nel core.
- Clap: SOLO off-beat; condivide l'anticipo col kick, poi riempie i buchi.
- Hat: spaziatura 3 sedicesimi = lo swing; sostituibile con shaker/shekere.
- Chiamata-risposta 2 barre: barra 1 quasi solo kick, barra 2 rush di clap.
- Test di stile: con kick 4-floor, se clap off + hat swing → ancora afrobeats.

## Test di accettazione

- `ex1.kick == [0,3,8,10]`, `ex1.clap == [3,6,13]` (condivisione step 3).
- `ex3` è lungo 32 step con barra1 = solo [3].
- `feel(ex2) == dritto` (hat su griglia 8th → flag lean=false).
