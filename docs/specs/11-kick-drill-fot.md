# 11 — Kick trap, drill drums, four-on-the-floor, scrittura trap che picchia

## Convenzioni (DATO — trasversali)
- Snare trap/drill: half-time su beat 3 (non 2 e 4). Hats: 8th costanti (riferimento).
- Range trap: da 100 BPM in su, tipico ~140 (DATO — trap-kick).
- Drill e trap si distinguono su 3 assi (DATO): 808 (drill lungo/sustain+glide vs trap corto/punchy),
  hats (drill 3-3-2 vs trap two-step dritto), snare (drill dislocato vs trap half-time stabile).

## Archetipi kick trap (DATO — trap-kick-patterns, 140 BPM salvo nota)
```
fondazione: kick su 1 + un kick a inizio battuta 2, nient'altro
spazio:     togli invece di aggiungere (kick su 1 + decorazione a fine loop);
            seconda battuta vuota → groove a 808/hats/voce (ballad, soft)
sincopi:    kick fuori griglia contro hats dritti; 1 off-beat ben messo
            trascina il feel sopra una battuta vuota ("implied continuation",
            3 soli colpi); estesa = +1 off-beat in battuta 2 (poliritmo vs hats)
heartbeat:  doppiette ravvicinate (lub-dub), massima energia, sopra fondazione;
            versione roomy = una sola doppietta + spazio
on-grid:    denso on-grid → tempo GIÙ (~120 BPM) altrimenti marcia;
            fondazione estesa → regge 155 BPM (downbeat radi = feel upbeat in half-time)
```
Operatore mix-and-match (DATO): combina (doppietta heartbeat in pattern spacious;
1 scivolato in beat on-grid; fondazione estesa + lub-dub in coda).

## Drill drums: anchor 3-3-2 + 3 decorazioni (DATO — how-to-make-drill-drums, 140 BPM)
```
hats: ciclo 3-3-2 su 16 step → [0,3,6,8,11,14] (RICOSTRUZIONE: intervalli 3-3-2-3-3-2
      dal testo "conta 3, poi 3, poi 2"; verificare a orecchio)
      varianti: togli colpi in battuta 2 (apre, nasconde il pulse);
      raddoppi veloci prima di un beat (mini-roll in ingresso);
      il pattern NON deve essere per forza hi-hat (shaker/rim/click ok)
snare: dislocato, NON backbeat fisso → secondo snare tardissimo a fine loop (tilt);
      doppietta veloce al turnaround come fill di fine loop
kick:  fuori dai downbeat + spazio (push-pull); forma 6: sincope up-front →
      four-on-the-floor sulle ultime 3 battute (energia verso fine loop);
      forma 7: kick sui "3-count" del 3-3-2 (lean forward + spazio);
      forma 8: come 7 + kick extra in coda (ispessisce il reset)
```
Regola d'uso (DATO): inchioda gli hats, il resto decora; il genere NON è limitato
a questi pattern — imparato il feel, rompilo apposta.

## Four-on-the-floor (DATO — 124 BPM demo, house/history)
```
kick: [0,4,8,12] inchiodato; hats aperti sugli offbeat ("and");
      clap/snare su 2 e 4 → dance beat completo
genere = tempo + suoni (veloce/tagliente techno; caldo/mid-tempo house)
trucco: togli il kick ma tieni hats/clap → il pulse resta in testa (bias di attesa)
```
## Scrittura trap che picchia (DATO — how-to-make-trap-drums-hit-hard)
```
snare: SEMPRE su beat 3 (half-time); layer kick sopra 808 per lo smack;
       808 in tonalità sulle radici degli accordi; spazio in arrangiamento
livelli di partenza (DATO, "griglia da adattare a orecchio, non legge"):
       melodia ~-12 dB; poi taglia sub veri, non tutto sotto 200 Hz a riflesso
master: UN solo soft clipper sul master come loudness (niente stack di plugin);
       opzionali solo se serve: tagli ~150 e ~300 Hz sul master
export (DATO): due livelli — master finale vs file per l'engineer (stem/mix aperto)
```

## Test di accettazione
- `trapFoundation() == kick in {0} + 1 kick in battuta 2`; `drillHat() == [0,3,6,8,11,14]`.
- `onGridDense`: se densità ≥6 kick e off-beat <2 → forza BPM ≤125.
- `drillSnare`: secondo snare mai sui beat 2/4 standard; almeno 1 snare in step ≥12.
- `kick808Lock`: ogni attacco 808 coincide con un kick o cade in gap (vedi 06).
