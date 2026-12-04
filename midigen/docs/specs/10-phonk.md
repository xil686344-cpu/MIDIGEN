# 10 — Drift phonk (riff + 2 chassis + bilanciamenti)

BPM 120. Riff campanaccio (DATO, sequenza altezze — RICOSTRUZIONE il ritmo:
8th su 2 barre, ultima come pickup; verificare a orecchio):

```
A A Bb A | A C C Bb | A A Bb A | C C Bb Bb A     (Rub frigio: A–Bb contro C)
808 eco: root, salto ottava, b2 sulla via del downbeat (stesso rub)
regola riff: se c'è un sample vocale, PRIMA trova la sua key; a metà brano
cambia 2-3 note invece di riscrivere (sembra una sezione nuova).
```

## Chassis (DATO)

```
4-floor: kick [0,4,8,12] (MAX vel, clip), snare [4,12] LAYER ×2
         (acustico corpo + metallico ring), hat offbeat [2,6,10,14],
         roll che CRESCONO verso il downbeat (vel ramp)
half:    snare sul 3 ([8]), kick radi sincopati, hat dritti,
         808 lungo (può rubare i glide drill); switch chassis a sezioni
```

## Bilanciamenti statici (DATO)

```
kick = più forte di tutto. campana+voce appena sotto (mai perse).
808 sotto il kick, duck low-freq. mix HOT nel limiter (il pumping è ok qui).
bus unico "crush" (bitcrush/sat/waveshaper) per TUTTO tranne kick+808.
```

## Voce-texture (DATO): pitch nella key, bandpass radio, chop in loop con
fade mai tagli secchi, doppia take pan L/R. Arrangiamento: intro tempo-ramp
o vinyl-filter tagliato al drop, vocal swap ogni 8, FX (auto/scratch) alle
transizioni, +1/2 semitoni finali.

## Test di accettazione

- `riff` contiene {A,Bb,C} con Bb ≈ 25–35% delle note; niente altre classi.
- `chassis4.kick == [0,4,8,12]` tutti vel 127; `snare == [4,12]`.
- `chassisHalf.snare == [8]`; 808 senza overlap col bus crush.
