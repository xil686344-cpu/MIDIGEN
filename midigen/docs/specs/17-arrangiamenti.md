# 17 — Arrangiamenti: one-loop, pop, trap, ear-first, EDM

## Vocabolario comune (DATO — one-loop/pop/trap)
```
4 layer fissi (alto→basso): lead · accordi · basso · batteria (kick/snare/hats
mutabili separati); energia = chi suona / chi esce, NON nuova musica
soglia tempo (DATO): ~90 BPM → sotto: sezioni da 8 battute; sopra: RADDOPPIA
(16 battute) così dura uguale in secondi; edge-cut più lunghi col tempo
```

## Template (DATO — durate in battute per brani lenti; ×2 se >90 BPM)
```
one-loop (A sempre uguale): intro? · verse 8 · chorus 8 · verse 8 · chorus 8 · outro 8
  verso≠chorus per TEXTURE (verse = −1-2 layer; chorus = tutti), non per note;
  anti-noia: variazioni 2-4 barre (vedi 05/16), intro corta o zero, outro = chorus
  che si spegne (togli 1 layer ogni 2 battute)
pop (A verse + B hook + C bridge, hook = idea migliore, 3×): A8 · B8 · A8 · B8 ·
  C8 (bridge: batteria fuori o dimezzata, nuovi accordi+melodia, picco diverso) ·
  B8-outro; A e C scritte DAVVERO (non copie filtrate dell'hook)
trap 8-16-16-8-16-8 (DATO): intro 8 (2-3 suoni migliori, batteria parziale/assente) ·
  hook 16 (picco) · verse 16 (spoglio per il rap) · bridge 8 (batteria OUT, solo
  melodia — reset energia) · hook2 16 (+1 layer) · outro 8 (melodia sola/fade/hook);
  arrangia la MELODIA prima della batteria; tagli (cut) > riser come transizioni;
  finisci il beat con la batteria che picchia
```

## Metodi (DATO — by-ear / EDM)
```
ear-first: loop di 8 battute → play → STOP → ascolta cosa la testa si aspetta
  (un layer, un drop, un fill, un'uscita) → applica ≈2 cambi ogni 8 battute
  (porta pad + togli perc; aggiungi controcanto + filtra lead...); rompi la regola
  solo per momenti grandi (breakdown quasi vuoto → rebuild); giudica SEMPRE
  contro le 8 battute intere, mai da solista
EDM: mappa PRIMA le sezioni vuote (intro·build·drop·break·build·drop·outro);
  arrangia DALL'INTRO (mai dal drop all'indietro); spingi il loop principale a
  16-32 battute dentro (bar 33/49: spazio per presentarlo); energia a onde
  (aggiungi/togli per layer + automazioni + spazio); destinazione = forma
  (DJ tool: intro/outro lunghi drum-led; peak-time: build→drop ovvi e rapidi)
```

## Test di accettazione
- `oneLoop()`: stesso pitch-set in tutte le sezioni; chorus ha +1..2 layer vs verse.
- `pop()`: A≠B≠C come pitch-set (similarità <0.5); B occorre ≥3 volte.
- `trap()`: bridge senza kick/snare; hook2 = hook + ≥1 layer; durate = template ±0.
- `byEar(seed8)`: ogni blocco da 8 differisce dal precedente per 2±1 eventi-layer.
