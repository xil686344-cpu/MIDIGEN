# 05 — Hi-hat: generatori per sottogenere + vita del loop

Setup comune (DATO): prima (1) coerenza velocity, (2) posizione su griglia,
(3) densità vs resto del beat. Poi i trucchi.

## Fondazioni (DATO — griglie 16 step)

```
trap:   base step pari [0,2,4..14], velocity COSTANTE (computerizzato)
        + ghost (vel 35–55 sugli altri) + roll + pitch + sincopi + pan
drill:  ciclo 3-3-2 → [0,3,6,8,11,14] + ghost marcati + roll/pitch/sincopi
boombap (~90BPM): off-grid (ritardi lievi, ghost MOLTO off), vel 60–110
        contorno su/giù, hats legati ai ghost kick, pitch ±pochi, quantizza a orecchio
lofi:   come boom bap + pitch giù + vel basse + note corte (envelope)
```

## Operatori (DATO)

```
roll(tipo): burst 1/8, 1/16, terzine 1/32; intensità ∝ spazio libero; fine barra
pitch:     salti anche drastici (trap); scala/limiter per non impazzire
sincopi:   griglia terzine + burst a fine barra
pan:       random bipolare per HIT (livelli, non timing)
open:      prima del rullante + fine loop; stesso intervallo della base;
           stesso pitch della closed; envelope quasi quadrato
variazione 2-4 barre: sposta/raddoppia 1 hit per barra; riusa variazioni a sezioni
layer:     2-3 sample alternati/stacked per hit (vivezza senza toccare il pattern)
```

## Process/mix come parametri statici (DATO, descrittivi)

`comp 3:1, release fast, attack lento + saturazione leggera; hi-pass SOLO se
rumble; boost high-mid/top o low-mid sul root; transient+; send dotted-8th
delay + room piccola densa <20% (automatable per sezioni)`.

## Test di accettazione

- `drillHat() == [0,3,6,8,11,14]`; `trapBase()` = pari con vel costante ±2.
- `boombap`: 0 note con |offset|==0 e vel identiche consecutive ≤2.
- `openHat` cade entro ±1 step da (snare−1) e (15).
