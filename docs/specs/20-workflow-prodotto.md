# 20 — Workflow e prodotto (7 metodi + tooling, NON generativo-MIDI)

## 7 metodi anti-blocco (DATO — how-to-find-inspiration-for-new-music)
```
parti da: lyrics (poesia→musica) · beat (stesso groove, armonie diverse = brani diversi) ·
loop (catalogo da far girare in repeat finché l'artista ci canticchia sopra; Songen =
catalogo infinito) · brano esistente (rubane UN ingrediente: ritmo del cantato,
poi cambia tutto il resto) · frammento catturato (memo vocale subito) ·
cartella demo (accumula, riuscita in seguito) · copia-un-brano-apposta (reverse
engineering come esercizio, poi buttalo e tieni la tecnica)
INTERPRETAZIONE: `starterPrompt(daCosa)` nel generatore = preset di seed per metodo.
```

## Perimetro prodotto (DATO — hello-songen / suno-vs-songen / ai-categories)
```
hello-songen: 60 secondi → genere → Generate (lead+accordi+basso+batteria come
sezioni editabili) → refine. È il flusso che il generatore MIDI deve replicare.
suno-vs-songen (DATO): audio finito (prompt→render cloud, non editabile per nota,
proprietà/suono da licenza) vs MIDI editabile on-device (nota per nota tuo,
suono dai tuoi strumenti). Songen = produzione/arrangiamento/mix-check locali
(MCP: localhost 127.0.0.1, token in keychain, validate→apply con Undo, render
offline a barre per verifica); modelli per genere come "50 stili" = preset del
generatore, NON IA da reimplementare.
ai-categories (DATO): 4 famiglie — assistenti melodico/armonici · simbolici/MIDI ·
neural-audio · stack ibridi; il posizionamento è per UTENTE (chi fa cosa), non per
tecnologia. Il generatore MIDI vive nella famiglia 2: input = stili/loop/chiavi,
output = MIDI editabile + stem.
```

## Test di accettazione
- `starterPrompt("beat")` restituisce seed ritmico + armonia vuota; `("loop")`
  restituisce 4-bar loop + istruzione "canticchia sopra".
- Documenta per l'utente finale: cosa il tool genera (MIDI) vs cosa no (audio/mix).
