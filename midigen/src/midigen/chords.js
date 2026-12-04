// chords.js — builder accordali + voicing (spec 02, 13, 14, 15).
import { snapToScale } from './core.js';

// intervalli dalla root. DATO 15 (triadi) + 13/14 (estensioni).
export const QUALITIES = {
  maj: [0,4,7], min: [0,3,7], dim: [0,3,6], aug: [0,4,8],
  sus2: [0,2,7], sus4: [0,5,7], 5: [0,7],
  7: [0,4,7,10], m7: [0,3,7,10], maj7: [0,4,7,11],
  9: [0,4,7,10,14], m9: [0,3,7,10,14],
  add9: [0,4,7,14], madd9: [0,3,7,14],
  '7#5': [0,4,8,10], '7b9': [0,4,7,10,13], '7#9': [0,4,7,10,15],
  6: [0,4,7,9], m6: [0,3,7,9],
};
// {root: semitoni dalla tonica, q: quality} -> midi[]
export function chordTones(tonicMidi, chord) {
  return QUALITIES[chord.q].map(iv => tonicMidi + chord.root + iv);
}
// gradi 1-7 in minore naturale -> {root,q} diatonico. DATO 15.
const MINOR_DEG = [null,
  { root: 0, q: 'min' }, { root: 2, q: 'dim' }, { root: 3, q: 'maj' },
  { root: 5, q: 'min' }, { root: 7, q: 'min' }, { root: 8, q: 'maj' },
  { root: 10, q: 'maj' }];
export function degreeMinor(n) { return { ...MINOR_DEG[n] }; }

// Voicing sostenuto: tieni i toni per tutta la durata, gap dove picchiano
// kick/basso (DATO 13). Ritorna note {midi, tick, dur, vel}.
export function voiceSustained(tones, tick, durTicks, vel = 72) {
  return tones.map(m => ({ midi: m, tick, dur: durTicks, vel }));
}
// Arpeggio radi: 1 nota per volta su beat/offbeat (DATO 13).
export function voiceArp(tones, tick, stepTicks, steps, vel = 64) {
  const out = [];
  for (let i = 0; i < steps; i++) {
    out.push({ midi: tones[i % tones.length] + (i % 8 >= 4 ? 12 : 0), tick: tick + i * stepTicks, dur: stepTicks, vel });
  }
  return out;
}
// Roll/strum ascendente di pochi tick (signature pluggnb, DATO 13). INTERPRETAZIONE: 12 tick.
export function voiceRolled(tones, tick, durTicks, vel = 70, rollTicks = 12) {
  return tones.map((m, i) => ({ midi: m, tick: tick + i * rollTicks, dur: durTicks, vel }));
}
// Voice-leading: tieni i toni comuni, muovi le altre voci per grado (DATO 02).
export function voiceLead(prevTones, nextTones, tonic, mode = 'minor') {
  return nextTones.map(n => {
    if (prevTones.includes(n)) return n; // tono comune fermo
    let best = n, bd = 99;
    for (const p of prevTones) {
      const d = Math.abs(p - n);
      if (d < bd) { bd = d; best = n + Math.sign(p - n) * Math.min(d, 2); }
    }
    return snapToScale(best, tonic, mode);
  });
}
