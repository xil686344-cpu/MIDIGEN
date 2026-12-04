# 12 — Groove universale + bassline disco

## Mappa della battuta (DATO — how-to-add-groove-to-any-beat, demo a 116 BPM)
```
griglia 16 colonne: forti = [0,4,8,12] (down, kick), offbeat = a metà (up, hat),
deboli = 8 sedicesimi rimanenti (side energy, il groove vive qui)
fatti utili: (1) i punti forti restano forti anche se vuoti (vedi 11, trucco FOT);
(2) un hit significa in base alla colonna, non al campione
```

## Le tre mosse (DATO) — applicare in ordine, stesso test "sai annuire senza pensarci?"
```
1. sincope: ordine prima (kick forti, hats griglia, clap 2+4), poi sfida con
   2-3 colpi percussivi sui crack (es. subito dopo beat 1 e dopo beat 3);
   regole: NON seppellire kick/clap (il nodding deve sopravvivere);
   UN anchor: 1-2 home spot a cui tornare ogni battuta (ripetizione = groove,
   sparpagliare = inciampo). Qualsiasi strumento può portare side energy
   (stab synth, nota di basso sugli stessi crack).
2. swing: ritarda ogni secondo 16th (coppia lungo-corto); scala hardware 50% = dritto;
   demo 56-57% come tilt unico di tutto il beat; MAI oltre 66% su tutto (zoppica) —
   oltre, usa terzine (vedi 16). Testa partendo da 50% e trascina mentre loopa.
3. ghost: colpi deboli FRA i colpi principali (flesh sullo scheletro);
   shaker alternato forte-piano; snare ghost: 2 rimbalzi dopo il clap + 1 pickup
   sull'ultimo 16th; velocity ≈ 1/3 delle principali (max 1/2); se hats meccanici,
   prima riscrivi le VELOCITY, poi il pattern.
macro groove: TUTTI gli strumenti sugli stessi accenti deboli (perc, hats, basso
   negli stessi crack; basso: 1 anchor sul downbeat, resto fra i kick = pulito + funky,
   stessa mossa radice della disco sotto).
killer (DATO): accentare tutto / tutto sui forti / ghost a piena velocity / swing max.
```

## Bassline disco (DATO — how-to-write-a-disco-bassline, ~110 BPM)
```
fase 1 ritmo (pitch ignorato): 1 battuta di sincopi 16th su UNA nota finché groova;
       poi: ripeti + sposta UNA nota di un 16th → 4 battute (fondazione + variazione)
fase 2 tonalità: ogni nota → root dell'accordo sotto (se il resto è busy, fermati qui:
       root + groove forte bastano)
fase 3 bounce: note sugli offbeat da 8th → +1 ottava (gap basso/alto = bounce);
       quick version senza analisi: 8th corti (lunghezza ~16th), ogni seconda +12 st
fase 4 cuciture: negli ultimi 2 16th della battuta, avvicinamento CROMATICO alla
       prossima root (2 semitoni nella direzione del salto; es. Am→F discendente:
       G, Gb, F)
fase 5 spezie: RARI offbeat sui color tones dell'accordo (7a su accordo 7, b5 su
       accordo b5); la root resta l'ancora
```

## Test di accettazione
- `syncopation()`: kick su [0,4,8,12] intatti + 2-3 hit su colonne deboli ricorrenti.
- `swingAmount`: 50 < swing ≤ 66; ghost vel ≤ 50% delle principali.
- `disco()`: (a) tutte le note in step offbeat-8th sono +12; (b) ultimi 2 step prima
  di ogni cambio accordo = scala cromatica verso la nuova root; (c) BPM default 110.
