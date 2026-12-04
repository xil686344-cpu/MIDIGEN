# 16 — Melodia memorabile, counter-melody, variazioni ritmiche, cadenze

## 4 principi della melodia memorabile (DATO — how-to-write-memorable-melodies)
```
1. range stretto: resta entro una QUINTA dalla prima nota (cantabile = memorabile);
   per lo più passi diatonici, prima nota = centro orbitale
2. salti ancorati: salto SU → ridiscendi per gradi alla home (triangolo);
   scala SU/GIÙ → drop back al floor; ogni ritorno mostra "dove vive" la melodia
3. nota magica = 2° grado (in Am = B, in C = D): visitala spesso; in armonia è
   add9 (lusso aperto, vedi soul/14)
4. tensione→release: ripeti una frase finché l'orecchio chiede il cambio, poi
   variazione + ritorno (AABA; ABAC = più variazione prima della risoluzione)
```

## Counter-melody in 6 passi (DATO — how-to-write-a-counter-melody)
```
0. precondizione: la MAIN deve reggere da sola (cantabile, sviluppo dicibile);
   controcanto non salva un tema vago
1. posizione: nei GAP — note lunghe tenute e pause della main (risposta breve
   negli spazi; NON serve suonare sempre insieme, una pausa dà respiro alla lead)
2. separazione (IL contrasto ritmico è obbligatorio, gli altri 2 opzionali):
   ritmo opposto (lenta↔veloce = bounce) · registro ±8va · timbro diverso
   (ottoni vs archi...: stesso range ma layer distinto)
3. contour: CONTRARIO alla main (sale↔scende; inversione/retrogrado ok), stessa
   famiglia ma mai copia (copia = ombra che l'orecchio ignora)
4. tonalità: note importanti sui CHORD TONE, specie l'ultima della frase (cade
   sul cambio accordo: mira lì); 7a maggiore come tensione solo se voluta
5. test solista: suonata DA SOLA deve reggere come frase (coherence); se ha senso
   solo incollata = filler
```

## Atomo + struttura frattale (DATO — how-to-make-varied-rhythms; vale per batteria E melodie)
```
ingredienti: ATOMO (figura 1-2 battute, può annoiare da sola) + STRUTTURA
(AABA, AAAB, AABB, ABAC; B = variazione di A, C = variazione di B)
variazioni (poco, tanto resta uguale): sposta 1+ note di un 16th/8th (meglio che
aggiungere) · rimuovi 1+ note · aggiungi 1+ note
ricorsione (DATO): tratta il loop strutturato come nuovo A e ripeti → struttura
su struttura (frasi → sezioni, stessi 3 tool)
```

## Cadenze = punteggiatura del loop (DATO — how-to-use-cadences-in-loops, rif. Am)
```
assioma: senza cadenza il loop appiattisce (non sai più dove sono le barre);
cadenza = marcatore di fine sezione, a OGNI livello (battuta→sezione→brano)
accordi: accelera i cambi nell'ULTIMA battuta (1/battuta → 2 mezzi cambi):
Dm→G · F→G (luminosa) · C→Dm (dolce) · Em→G (moody) · F→E7 (drammatica;
E7→E7#5 = tensione+soul, prestito) → resolve su Am al giro
basso: fill di fine battuta = marcatore (drill: decorazione finale su groove
skippy; disco/funk/chillwave: fill a ogni accordo, vedi 12)
batteria: fill per genere — trap = hi-hat; rap = kick ghost; bounce/pluggnb = snare
spazio: la cadenza più forte = un BUCO (togli una nota / slot vuoto / l'accordo
aggiunge una nota sola o esce per far posto a basso/voce)
```

## Test di accettazione
- `memorable()`: range ≤ 7 st dalla prima nota; ogni salto ≥5 st seguito da moto
  per gradi verso la home entro 4 note; 2° grado presente ≥2 volte in 8 battute.
- `counter(main)`: ≥60% delle note nei gap/rilasci della main; direzione media
  opposta (correlazione contour < 0); ultime note = chord tone del cambio.
- `vary(atom,"AABA")`: B differisce da A per ≤2 eventi; C derivata da B, non da A.
- `cadence()`: ultima battuta ha 2 cambi (ognuno ≤2 beat) che risolvono su I;
  oppure fill di basso/batteria negli ultimi 4 step, oppure 1 gap ≥2 step.
