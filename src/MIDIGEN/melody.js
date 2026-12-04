// melody.js — melodie (spec 08, 09, 13, 16). Note: {midi, tick, dur, vel}
import { snapToScale, ri, pick, clamp } from './core.js';
import { TICKS_PER_STEP } from './core.js';
const MN = (midi, tick, dur, vel = 85) => ({ midi, tick, dur, vel });

// memorabile: range ≤5a dalla prima nota, salti ancorati, 2° grado, AABA (DATO 16).
export function genMemorable(tonic, mode, rng, bars = 4) {
  const home = tonic + 12;
  const second = tonic + (mode === 'major' ? 2 : mode === 'phrygian' ? 1 : 2);
  const out = [];
  let cur = home;
  for (let bar = 0; bar < bars; bar++) {
    const steps = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < steps; i++) {
      if (rng() < 0.25) { // visita il 2° grado (DATO)
        cur = second + 12;
      } else if (rng() < 0.15) { // salto + walk-back (DATO)
        const leap = pick(rng, [5, 7]);
        out.push(MN(clamp(cur + leap, home, home + 7), (bar * 16 + i * 3) * TICKS_PER_STEP, TICKS_PER_STEP * 2));
        cur = cur + leap;
        continue;
      } else {
        cur = clamp(cur + pick(rng, [-2, -1, -1, 1, 1, 2]), home - 2, home + 7);
      }
      cur = snapToScale(cur, tonic, mode);
      out.push(MN(cur, (bar * 16 + i * 3) * TICKS_PER_STEP, TICKS_PER_STEP * 2));
    }
    cur = home; // ritorno alla home ogni battuta (ancora)
  }
  return out;
}
// counter-melody: gap della main, moto contrario, chord tone in chiusura (DATO 16).
export function counterMelody(main, chordTonesPerBar, tonic, mode, octave = -12) {
  const busy = new Set(main.map(n => Math.floor(n.tick / TICKS_PER_STEP) % 32));
  const out = [];
  for (let bar = 0; bar < 4; bar++) {
    const gaps = [];
    for (let s = 0; s < 16; s++) if (!busy.has(bar * 16 + s)) gaps.push(s);
    if (!gaps.length) continue;
    const tones = chordTonesPerBar[bar % chordTonesPerBar.length];
    const phrase = gaps.slice(0, 4);
    phrase.forEach((s, i) => {
      const last = i === phrase.length - 1;
      // contrario alla main: se la main sale nella battuta, scendi (semplificato:
      // alterna direzione per frase — INTERPRETAZIONE)
      const dir = bar % 2 === 0 ? -1 : 1;
      let m = snapToScale((tones[0] + octave) + dir * (i + 1) * 2, tonic, mode);
      if (last) m = tones[tones.length - 1] + octave; // chiudi su chord tone
      out.push(MN(m, (bar * 16 + s) * TICKS_PER_STEP, TICKS_PER_STEP * 1.5, 75));
    });
  }
  return out;
}
// espansione AABA del motivo (DATO 09/16): B = variazione minima di A.
export function aabaExpand(motif, rng) {
  const B = motif.map(n => ({ ...n, midi: n.midi + pick(rng, [-2, -1, 1, 2]) }));
  return { A: motif, B, form: ['A', 'A', 'B', 'A'] };
}
// ornamenti pluggnb: grace note + roll 5-6 note in crescendo (DATO 13).
export function pluggOrnaments(targetMidi, tick, rng) {
  const out = [MN(targetMidi - 1, tick - TICKS_PER_STEP / 2, TICKS_PER_STEP / 2, 60)]; // grace
  const n = 5 + Math.floor(rng() * 2);
  for (let i = 0; i < n; i++) {
    out.push(MN(targetMidi, tick - (n - i) * (TICKS_PER_STEP / 4), TICKS_PER_STEP / 4, 55 + i * 8));
  }
  return out;
}
// bell pluggnb: raddoppia i chord tone +8va (DATO 13).
export function pluggBell(chordTones, tick, dur) {
  return chordTones.map(m => MN(m + 12, tick, dur, 80));
}
