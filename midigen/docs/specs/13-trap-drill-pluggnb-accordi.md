# 13 — Accordi trap, drill, pluggnb

## Trap chords (DATO — trap-chord-progressions-guide, rif. La minore)
```
loop: 2-4 accordi, triadi/sus + frammento melodico sopra pad sostenuti;
      il peso a 808/batteria/voce, gli accordi fanno da colore
vibrazioni coprenti (DATO): Am–Asus2 · Am–F · Dm–Am–G · Am–F–C · Am–Asus2–Asus4–Am ·
      Am–F–C–G · Am–G–F–C · Am–G–F–E · Am–G–F–Em · Am–F–C–Em · Am–G–F–G–Am
sus = toglie la terza, armonia aperta (mood-setter rapido); Am–G–F–E = lift
      anthemic (IV e V maggiori senza uscire dal minore)
durate in BEAT, non in barre (DATO — il bounce è tutto qui):
      3–5 · 5–3 · 3–3–10–3–3–10 (su 2 battute) · 4–4–4–4 (steady) · 8–3–5 · 8–4–4
      3+5 = sway classico (primo accordo esce presto, secondo oltre la barra);
      MAI cambi solo su beat 1 (altrimenti rigido comunque)
voicing: default SOSTENUTO (tieni i toni per tutta la durata, vel moderate, gap dove
      picchiano kick/basso); arpeggio quando i pad intasano (1 nota = meno headroom;
      radi su beat/offbeat = texture; run veloci solo nei break, mai sotto voce densa);
      densità inversa al resto (busy sotto → 1-2 note; minimale → arpeggia/raddoppia top)
suoni/effetti: piano ammorbidito+high-pass · archi synth attacco corto/release lungo ·
      bell/pluck/mallet per top-line · tasti muti/Rhodes per trap emotivo;
      chorus/phaser/flanger (movimento senza livello) · riverbero corto-medio in send ·
      saturazione/tape leggera; livelli BASSI (da soli devono sembrare troppo quieti)
one-chord (DATO): UN solo accordo minore + arpeggi/frammenti minimali che si fondono
      (blur ipnotico) + 808 che cammina sulla scala sotto = finta progressione
```

## Drill harmony (DATO — drill-chord-progressions, 140 BPM, rif. La minore)
```
assiomi: minore statico, 2 accordi max di norma; il BASSO (F) è la nota-simbolo
      in contesto Am (DATO: "perché F è così importante in Am drill")
mattoni (ognuno = 1 colore emotivo, DATO):
      Am→Am(add♭6): F sfrega di semitono contro la quinta = CORE drill
      Am→Am(add9,♭6,no3): terza via, 9a contro ♭6 = inquietudine che non si posa
      Am→Am(add9,no3): senza ♭6, statico = appostamento al buio
      Am→B♭(add9,no3): tutto +1 semitono (frigio) = minaccia/aggressione
overlap (DATO): code lunghe (bell/piano riverberato) fondono gli accordi; meno note
      in comune = più dissonanza (Am/B♭ condivide solo C → A vs B♭ + E vs F);
      horror-rap = wash di 2e minori; in drill con parsimonia
release: Am→Dm (chill+tristezza riflessiva) · Am→F (risolto, "andiamo")
3 accordi: Am–F–Dm durate 4–4–8 (basso che scende A-F-D, atterra sul dolore);
      Am–F–G con G CORTA in coda = stepping stone che rimette in Am (macchina di notte)
```

## Pluggnb (DATO — how-to-make-a-pluggnb-beat, 120-150 BPM)
```
ingredienti: 7th/9th minori su e-piano/pad/bell + 808 pesante + plugg drums sparse
forme numeriche (DATO: gradi della minore naturale; es. 1-3-4-5 in C min = C, Eb, F, G):
      inizia FUORI casa — la 6-5-1-3 apre sul 6 (sospesa, atterra sull'1 a metà loop,
      moto R&B che si richiude perché il 3 tira al top); piega la forma dopo averla
      sentita (1-3-4-5→1-1-6-5 o swap di un accordo)
costruzione 7/9 (DATO): stack di terze dalla root (1-3-5, +7a, +9a);
      tieni 3a+7a (identità), root via (808 la dà, o sostituita dalla 9a);
      ROLL: offset di pochi tick ascendente (signature sul primo accordo);
      quantizza gli stab, lascia loose roll/ornamenti
tensione soul (DATO): alza di 1 semitono la mediana del V minore → dominante con
      leading tone (fuori scala) che risolve sull'1; max 1-2 accordi alterati per loop;
      varianti: stessa alzata sul 3 · quinta aumentata sul dominante (E7#5)
melodie (DATO): frasi corte in pocket separati (gli accordi sono la star) —
      bell che raddoppia i chord tone +8va · sine/square che risponde nei gap
      (bit-crush leggero + delay; arpeggia 3a/7a) · grace note + terzine/roll
      (5-6 note, vel in crescendo verso il target) · tappeto: archi alti quieti +
      1 nota coro/pad su tutto il loop
drums (DATO): sparse per scelta — hat corto, pattern semplice, 1 roll sul downbeat
      del loop (di più litiga con gli accordi); clap discreto (pitch giù/low-pass)
      + GAP negli hat prima che cada; rim + triangolo/zap quieti in 1 pocket;
      808 sulle root, note medio-corte, spesso SENZA kick (l'808 È la batteria);
      se sembra "troppo vuoto" è giusto (manca la voce)
```

## Test di accettazione
- `trapDurations()` ∈ {3-5, 5-3, 3-3-10-3-3-10, 4-4-4-4, 8-3-5, 8-4-4} (in beat) e
  almeno 1 cambio NON su beat 1.
- `drillTwoChord()`: 2 soli pitch-class set; se contiene F su Am → flag "♭6 rub".
- `pluggnb()`: ogni accordo ha 7a o 9a; roll ascendente sull'accordo 1; kick ≤ 4/bar.
