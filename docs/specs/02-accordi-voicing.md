# 02 — Accordi e voice-leading (codificabile 1:1)

## 2.1 Builder diatonico (DATO)

Data tonica + modo, accordo sul grado `d` (0–6) = note scala agli indici
`d, d+2, d+4` (skip-one: "salta una, prendi una"). Settima: aggiungi `d+6`.
Qualità risultanti in minore naturale (DATO, esempio A):

```
i=min, ii°=dim, III=maj, iv=min, v=min, VI=maj, VII=maj
formule: maj=[0,4,7] min=[0,3,7] dim=[0,3,6] 7maj=[0,4,7,11] min7=[0,3,7,10] dom7=[0,4,7,10]
```

Tabella A minor / A major parallela (DATO, pitch class toniche):
home: Am Bdim C Dm Em F G — borrowed (parallela maggiore): A Bm C#m D E F#m G#dim.

## 2.2 Prestiti (DATO)

- Prestito = stesso root, qualità opposta, dalla scala parallela
  (stessa tonica, modo opposto). NON dalla relativa (errore comune).
- Vincolo: `n_borrowed / n_total ≤ 1/3`, altrimenti la tonica si dissolve.
- Usi codificati: E maj in Am = dominante (soul ii–V–i); D maj = lift dorico.
- Progressioni di riferimento (DATO): home `Am–F–C–G`, `Am–Dm–Em–F`;
  pochi prestiti `Am–F–E`, `Am–Em–G–D`, `Dm7–E7–Am7`; troppi `Am–A–D–E` (deve
  suonare instabile → test: flag `instabile = rapporto > 1/3`).

## 2.3 Number pattern trap (DATO, A minore: 1=A 2=B 3=C 4=D 5=E 6=F 7=G)

```
1-6-5   Am F Em    hip-hop staple    1-4 / 1-5        loop catchy 2 accordi
1-7-6   Am G F     pain/emotional    1-5-6-4 Am Em F Dm  melodico UK
1-6-7   Am F G     teso (non risolve) 1 solo          dark/drill
```
Algoritmo skip: radice grado `g` (0-based) → pc scala `[g, g+2, g+4]` (mod 7,
con ottava `+12` quando l'indice supera 6).

## 2.4 Voice-leading (DATO — algoritmo + vettori)

```
posiziona(accordo0): root position vicino al Do centrale (ottava 4)
per ogni accordo successivo:
  per ogni rivolto r in [root, 1st, 2nd] in finestra ±ottava:
    costo = Σ|movimento| su 3 voci con match ottimale
            (stessa altezza = costo 0 → tiene i suoni comuni)
  scegli costo minimo; pareggio → meno movimento della voce alta
  se il loop sale/scende per più battute: reset di un'ottava (1 reset > deriva)
basso: SEMPRE toniche in ottava bassa, salti liberi (indipendente dalle voci)
eccezione: slash chord (C/E, F/A) → basso sulla nota più bassa del rivolto (walk)
```

Vettori di test (DATO, C–G–Am–F — il secondo giro "quasi fermo"):

```
C  = [60,64,67]  root        G  1st = [59,62,67]  (G tenuto, E→D, C→B)
Am 1st = [60,64,69]          F  2nd = [60,65,69]  (C,A tenuti, E→F)
bassi  = [36, 31, 33, 29]   (C2 G1 A1 F1)
```

Regole di uso (DATO): pad/stab legati → sempre voice-led; stab house/garage
quasi fermi; 1 salto root-position solo sul climax; accordi bassi e stretti
per lasciare l'ottava al lead.

## Test di accettazione

- `diatonica("A", minore)[0] == Am`, `[4] == Em`, con settime `[0,3,7,10]→Em7`.
- `borrowed("Em","A minore") == E maj`; `flag(Am-A-D-E) == instabile`.
- `voiceLead([C,G,Am,F]) == [[60,64,67],[59,62,67],[60,64,69],[60,65,69]]`.
- Movimento totale voci alte giro voice-led ≤ 6 semitoni; giro root ≥ 12.
- `patternTrap("1-7-6","A") == radici [A2? no: A3=57, G3=55, F3=53]` → `[57,55,53]`.
