# 14 — Soul, dark, wavy, cinematic: 4 vocabolari accordali in La minore

Regole comuni (DATO): esempi in Am (tasti bianchi), player con basso −8va;
ogni accordo dura ≥1 battuta nei generi lenti (dark/wavy fluttuano, non cadenzano).

## Soul (DATO — soulful-chord-progressions)
```
assioma: 7e/9e DIATONICHE (dalla scala, non bullonate): in Am eolio A B C D E F G —
Am→Am7 (7a un tono sotto: G), F→Fmaj7 (7a un semitono sotto: E);
maj7 su III e VI, m7 su i/iv/v, dominante 7 sul V (prende la sensibile dalla minore
armonica per il tritone di risoluzione). 7a sbagliata = stona; giusta = soul.
secondo lavoro delle estensioni: note in comune fra accordi come toni condivisi
(es. E in quasi tutti gli accordi di Am: 5a di Am, 7a di F...) → tieni un top comune.
loop (DATO): Am7·Fmaj7 (fondazione) · Dm9·E7#9·Am9 (cadenza turnaround) ·
Fmaj7·E7b9·Am9 (stessa, tensione soft) ·
Fmaj7·E7#5·Am7·Gm7·C13 (estese al lavoro) · F·E·Am·Gm·C (stesse, spoglie)
```

## Dark (DATO — dark-chord-progressions; bed per rap, tensione senza energia)
```
assioma: trattieni — minore statico, 1-2 accordi, mai risolvere.
mosse: sus2/sus4 al posto della terza (movimento interno senza cambiare accordo) ·
ancora il basso (root fissa, voci che si muovono; 808 inchiodato su una nota) ·
nota presa in prestito (basso su F sotto Am = 5a eccedente strisciante) ·
risoluzione negata (accordo di passaggio che accenna e non chiude).
loop (DATO): Am·Asus2 · Am·Asus4 · Am·Asus4·Asus2 (sospensioni su basso fermo) ·
Am·F (basso che si muove) · F·G·Am (ponte che trattiene) ·
Am·Asus2·F·Asus2 (tutto insieme) · Asus2·Am·F·E (dominante per disperazione)
```

## Wavy (DATO — wavy-chord-progressions; soul calmato)
```
assioma: stesse estese del soul, uso calmo: 6e/9e come COLLA (nota che l'accordo
accanto già contiene → tono condiviso che attraversa i cambi); moto per gradi;
E7#5 ammorbidito (5a eccedente C = dentro la tonalità); MAI atterraggio duro.
loop (DATO, 125 BPM): Fmaj7·Cmaj7 (maj7 incrociate, E in comune: 7a di F = 3a di C) ·
Dm7·Em7·Am7 (tre settime, un modo) · Am·Fmaj7·E7#5 (dominante ammorbidita) ·
Am·G6·Em7·Dm9 (moto che quasi non si muove) · Dm7·G6·Am9·A#dim (tensione imbottita)
```

## Cinematic (DATO — cinematic-chord-progressions; serietà + ampiezza + irrisolto)
```
assioma: peso minore + 1-2 accordi luminosi FUORI tonalità (prestiti dalla scala
parallela: stessa tonica, altro modo; UNA nota estranea = tutto il colore);
inizia o finisci sul minore (ancora seria); niente dominante con sensibile
(le diatoniche brillanti C, G senza risoluzione = marcia in avanti, es. Onward march).
loop (DATO): Am·C·G·Dm (i–III–VII–iv, marcia) · Am·C·F·Dm (resolve di ferro) ·
Am·Em·G·D (alba) · Am·F·G (nostalgia, 3 accordi) · Dm·G·Am·F (tributo solenne) ·
Am·F·G·A (vittoria: maggiore PICCARDA in coda) · C·Am·F·G (abbraccio caldo, da maggiore) ·
C·A·B·Fm (gloria: A e B maggiori prestiti, Fm strappo finale)
```

## Test di accettazione
- `soul7th()`: ogni 7a/9a ∈ scala di Am naturale; almeno 1 top condiviso su ≥3 accordi.
- `darkLoop()`: ≤3 pitch-class set distinti; ≥1 sus o basso statico; nessuna V–I.
- `wavyLoop()`: ≥1 estensione condivisa fra accordi adiacenti; nessun accordo <1 battuta
  (se BPM>120 dimezza: implementa `minBeats = BPM>120 ? 8 : 4`, INTERPRETAZIONE).
- `cinematicLoop()`: primo o ultimo accordo minore; ≥1 prestito (nota fuori Am naturale).
