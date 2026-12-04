# 07 — Drill 808 slides (silhouette + fill generator)

BPM 140. Esempio DATO: Gm (1ª barra) → Cm (2ª), beat 3-3-2 + snare spostato + kick rado.

## Silhouette (DATO — invariante di ogni frase drill)

```
ROOT downbeat (tenuto ~mezza barra, MAI slide) → VUOTO centrale (spazio di kick/hat)
→ FILL ultimi 2 beat: chord tones (1-3-5) bassi e rapidi → downbeat successivo
rientro tipico: barra+1 + 1 quarto (step 20 su 32) dopo il top del loop 2-barre
```

## Fill → slide (DATO)

- Solo il fill glissa; downbeat sempre nota piena. Prima le chord tones,
  passing tones solo dopo (spezia).
- Classico: root → slide OTTAVA SU → slide GIÙ; slide = 1/16 o 1/8 (snappy).
- 4 barre: fill semplice a barra 2, fill busy a barra 4 (small + big turnaround).
  8 barre: prima metà fissa, varia la seconda.
- Switch-up: slide in GIÙ da un'ottava sopra, nota LUNGA (pesante/lento).
- Velocity: note alte del fill −10/−20 (DATO).

## 4 ear-candy (DATO — solo a fine 4/8 battute, mai ogni barra)

```
reverse: slide sopra copia mutata della stessa nota (swell finto-reverse)
echo:    ultima nota alta ×3-4, vel calante (delay), pan L/R alternato
drop:    root +ottava → slide giù 1 ottava LENTA (riser discendente)
panTrade: due fill che si rispondono, uno L uno R
```

## Kick dal pattern 808 (DATO)

```
kick = 808 − slideNotes − diradamento; MAI kick su snare;
kick+snare+808 mai tutti sullo stesso step (fango);
sullo stesso step ok SOLO sugli anchor (è il punto)
```

## Test di accettazione

- `silhouette()` ha 1 nota lunga su step 0, 0 note negli step 4–15, fill in 24–31.
- `fill.tones ⊆ chordTones` salvo ≤1 passing marcato.
- Slide codificate come file 06 e lunghe ≤0.5 beat (tranne switch-up lenta).
- `kick ∩ snare == ∅`; `kick ∩ slideNotes == ∅`.
