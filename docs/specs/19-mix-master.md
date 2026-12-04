# 19 — Mix e mastering (tabelle di configurazione, NON note MIDI)

> Questi 5 articoli NON producono note: danno target numerici e catene di controllo.
> Implementali come `mixCheck(config) → warning[]` e preset, mai come DSP inventato.

## Catene e livelli (DATO)
```
setup trap (mix-trap-beat): high-pass master ~20 Hz da subito · soft clipper sul
master come rete (stock) · abbassa TUTTO insieme per headroom; ordine: MELODIA
prima (se la melodia suona male, niente la salva), poi batteria, poi low-end;
riverbero glue condiviso; check MONO (fase/cancellazioni); mix ≠ master per engineer
melodia (DATO): high-pass dolce da ~70 Hz, fango 100-300 Hz, attacco kick-like 6-7 kHz
sul kick vs 808, snap 8-10 kHz; livelli-partenza: melodia ~-12 dB ("griglia, non legge")
voci (mix-vocals, ordine plugin DATO): registra bene → comp → pitch → EQ → de-ess →
compressione → spazio → automazione volumi; EQ: high-pass 80-100 Hz, fango 200-500
(fino a 750 se serve), asprezza 2-5 kHz, aria 8-10 kHz shelf, rubber-band 1 kHz
= distanza percepita; trick: setta il compressore finché "ovvio", poi arretra
kick+basso (mix-kick-and-bass): UNO solo possiede il sub <~100 Hz; kick 40-80 Hz,
basso busy da ~80-120 Hz; split di frequenza + fase allineata (a 40 Hz l'onda è
~9 m: fuori fase = buco) + sidechain basso sotto kick; interlock ritmico
(basso nei gap del kick) come in 12
```

## Mappa EQ problemi (DATO — eq-problem-frequencies, 20 Hz–20 kHz log)
```
sub-30 rumble (taglia tutto, high-pass ~30 Hz ogni traccia) · 50 Hz low-masking
(kick vs basso stessa nota) · 80 Hz chest punch (+3-5 kHz beater sul kick) ·
~250 lodo · ~450 scatola · 900 · 1.5k · 3 kHz (3.3k harsh) · 5k · 7k sibilo ·
10k · 14k aria; boost con parsimonia, taglia per default; "troppo tagliato" =
confronto A/B a pari loudness perde corpo
```

## Master per streaming (DATO — how-to-master-a-trap-beat)
```
target: −8..−10 LUFS integrato, true-peak −1 dB, fade in/out corti;
-14 LUFS = riferimento Spotify (upload −7 LUFS → suonato −7 dB; master dinamico
a −20 con picchi −5 → sollevato solo a −16: il NUMERO non vince, vince il
percepito post-normalizzazione); limiter: quanto basta prima che la batteria muoia;
un master forte nasce dal MIX, non dal limiting
```

## Test di accettazione
- `mixCheck()`: flag se sub doppio (kick+basso entrambi forti <100 Hz), se master
  senza high-pass 20-30 Hz, se LUFS fuori −8..−10 o peak >−1 dB.
- `eqMap(250)` → "lodo"; `eqMap(3300)` → "harsh"; ogni banda ha fix DATO sopra.
- MAI generare curve/filtri audio: solo tabelle + warning (INTERPRETAZIONE di scope).
