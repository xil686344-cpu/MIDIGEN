# 03 — Arrangiamento (template + AABA frattale + lane pop)

## 3.1 Template 64 battute (DATO, prompt MCP)

```
intro 8 | verse 16 | chorus 8 | verse 16 | chorus 8 | outro 8
```
Loop di partenza: 8 battute. Operazioni: duplica sezioni, swap tracce per
sezione, stretch a 64. Validazione: `valida(patch, revisione)` PRIMA di
`applica` (mai modifiche senza revisione corrente); undo sempre disponibile.

## 3.2 AABA frattale (DATO)

```
livello motivo:  A A B A'   (B = stesso vocabolario su accordo nuovo / ordine nuovo)
varianti: AAAB (sorpresa solo in coda), AABB (variazione più ampia)
livello sezione: verse verse bridge verse
diagnostica: noioso → B troppo uguale/tardi; dispersivo → A troppo diverse
```
B economico (DATO): stesse note del motivo su accordo diverso
(es. motivo A–C–B–C su Am → D–A–C–B su Dm: picco nuovo D, stesso materiale).

## 3.3 Matrice texture (DATO — arrangiare SOTTRAENDO)

Costruisci prima la sezione piena (hook: tutto suona), poi:

```
hook:   lead + accordi + counter + texture + accenti + bassi + drums
verse:  hook − archi − counter − texture   (spazio alla voce)
bridge: melodia −1 ottava                   (variazione a costo zero)
```

## 3.4 Lane pop 2026 come preset di arrangiamento (DATO)

```
comune:  voce al centro; headroom EQ; accordi semplici (maj7/min7);
         buchi ritmici per il fraseggio vocale
latin:   pulse reggaeton + basso funky sincopato contro il downbeat
soft:    4-floor MORBIDA (pulse, non pugno); a volte niente kick sotto il rullante
organic: chitarra live + basso diteggiato + piano rado + archi vintage; rado
retro:   synth early-pop, rullante secco/smorzato, bassi synth funky
staging: verse "stanza piccola" → chorus "stanza larga" (densità/larghezza)
reveal:  1 sola mossa-rivelazione all'outro (filtro che si apre / tempo che cala)
kick:    basso o assente in 4/6 tracce → pulse a 808/basso/shaker/strumming
```

## Test di accettazione

- `template64() == [8,16,8,16,8,8]` e somma 64.
- `aaba(motivo, accordoB)` riusa ≥50% delle classi di altezze del motivo in B.
- `sottrai(hook,"verse")` toglie archi/counter/texture e tiene lead+accordi.
- `borrowedRatio <= 1/3` da file 02, altrimenti flag instabile.
