# 18 — Orchestrazione, ear candy, layering, campioni (solo parti codificabili in MIDI)

## Orchestrazione → MIDI (DATO — cinematic-orchestration-from-a-loop)
```
markup PRIMA degli strumenti (DATO): sul loop segna dinamica (dov'è il picco),
articolazioni (corto/staccato vs legato) e high-point di frase → da lì discendono
ingressi e layer (picco = orchestrazione piena; crescendo 4 battute = parti che
entrano una a una). In MIDI: velocity/contour map + densità layer per battuta.
corale a 4 voci (DATO): melodia + 3 voci sotto (stile inno) = bed che funziona su
archi/legni/ottoni; POI raddoppia: +8va (brillantezza), −8va (peso), entrambe
(epic spread); corale ben vocata su 3 ottave resta leggibile, note a caso = fango
chi canta/chi miscela (DATO): melodia ai BRILLANTI (oboe/flauto, tromba/trombone,
violino/violoncello), armonia ai morbidi (clarinetti/fagotti, corni, viole);
supporta con timbro SIMILE (violino+archi bassi, oboe+clarinetti...), non contrasto max
raddoppi d'ottava senza fango (DATO): MAI stesso strumento contro sé stesso
(clarinetto+clarinetto −8va = debole); coppie: tromba+ trombone −8va ·
clarinetto+clarinetto basso −8va · violini+viole −8va (viola proietta meglio
dei secondi violini); principio: stesso colore, entrambi nel loro registro forte
archi huge (DATO): 1 bed ensemble (corpo) + violini sopra (acuti/melodia) +
violoncelli medio-bassi (definizione) + contrabbassi sotto; high-pass archi ~120 Hz
contro ottoni bassi/percussioni (parametro descrittivo, non DSP)
```

## Ear candy programmabile in MIDI (DATO — ear-candy-in-music-production)
```
quando: SOLO a finishing pass (arrangiamento+parti+rough mix chiusi); nei gap,
mai sotto voci busy; regola: dettagli piccoli al momento giusto, mai più suono ovunque
mosse MIDI (DATO): reverse di singole note (swell in ingresso; +8va per sheen) ·
parola/note pitchate +8va (+16 per extra shine) · chop/glitch ritmici (gate/LFO,
pan L→R) · octave-jump su slice (±12 andata/ritorno come transizione) ·
one-shot rari (1 campana UNA volta, "hey" su snare in ingresso sezione, clap
riverberato + reverse-duplicato, growl solo ogni tanto: la rarità = attenzione) ·
pre-sezione: drums bounced+reversed nella battuta prima del drop · kick burst
(1 kick ×6 che stringe verso la sezione) · mini-riser/faller sobri (mai genericoni)
reverse-reverb swell (DATO, 5 passi): prendi 1 parola → reverse → reverb hi-decay/
wet/full-gain, taglia alti+bassi → render → reverse di tutto → allinea il picco
esatto sull'attacco (INTERPRETAZIONE MIDI: approssima con nota swell + crescendo
velocity, il doppio-reverse audio NON è modellabile in MIDI)
silenzio (DATO): a volte il candy è togliere (buco prima del drop > qualsiasi fill)
```

## Layering = 1 suono ricco da 2 strumenti (DATO — how-to-layer-sounds)
```
coppie che contrastano (DATO): pluck + pad/stringhe sustain (corpo) · scuro/sub +
strato alto brillante (presenza) · acustico + synth (peso/consistenza)
colla (parametri descrittivi): stesso bus, compressione leggera + EQ sulle clash;
senza = 2 cose separate, con = 1 suono
fix (DATO): basso muto su phone → layer mid-range (vedi 06) · lead sottile → layer
corposo, prova −8va · snare debole → 2+ snare/perc nudge ±tick (occupa più tempo) ·
accordi noiosi → arp sullo stesso part (movimento senza cambiare armonia)
```

## Campioni: 7 ruoli + flip (DATO — creative-ways-to-use-samples)
```
ruoli: centerpiece (chop+pitch+stretch = hook) · chord-map (leggi key/accordi,
scrivici sopra: tonica a orecchio, basso isolato con high-cut, riempi dalla scala;
contro-melodia nei gap = call-response, vedi 16) · texture (1 nota tenuta in loop
infinito + contrappesi: altro fraseggio dallo stesso clip, basso saltellante tuo,
stacchi ogni poche battute) · emotion (chop vocale: intento/energia allineati;
busy→um/semplice, melodico→vocale+8va, giocoso→giocoso; intro piena, hook indietro
e tagliato) · blueprint (forma+frequenze dicono cosa aggiungere) ·
arrangement-engine (sezioni del sample = intro/verse/hook) ·
foundation (chop in one-shot/drums)
flip (DATO): chop+riordina · pitch +5/6 st (polvere→brillante) · time-stretch
(150+ BPM o half-time, slices in stretch) · layer di tue keys/basso sopra;
stesso loop a tempi diversi = generi diversi (swingato=boom bap, veloce=trap soul,
→140=drill)
```

## Sample pack come spec di tooling (DATO — how-to-make-a-sample-pack)
```
prodotto: 1 concetto, suoni USABILI non loop senz'anima, organizzato+brandizzato
tecnica (parametri): lavora a metà tempo per sentire i gap (74 vs 148) ·
spazio nei campioni · sound selection > tutto · varia ma resta coerente ·
imperfezioni umane · export HOT −0.5..−0.1 dB picco
INTERPRETAZIONE: implementabile come `packLinter` (nomi, cartelle per ruolo,
check picco/lunghezza/silenzio-code) + `tempoHalver` per l'ascolto, NON come audio.
```

## Test di accettazione
- `chorale()`: 4 voci, moto contrario ≥1 cambio; `double8va` solo fra coppie
  consentite (mai stesso strumento).
- `candy()`: ogni evento in gap (densità locale <30%); nessun one-shot ripetuto
  2× di fila; swell con picco quantizzato sull'attacco ±1 tick.
- `layerFix("basso-phone")` aggiunge contenuto 200-800 Hz senza toccare il sub.
- `flip()`: chop riordina ≥50% degli slice; pitch ∈ {+5,+6} default; packLinter
  rifiuta picchi >−0.1 dB.
