// core.js — fondamenti (spec 01): C4=60, scale, clock 16 step, PRNG seedato.
export const C4 = 60;
export const TPQ = 480;            // tick per quarto
export const STEPS_PER_BAR = 16;  // clock a 16 step
export const TICKS_PER_STEP = TPQ / 4;

export const NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const SEMI = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };

// "C4" | "Eb3" | "F#5" -> MIDI (C4=60). DATO 01.
export function nameToMidi(n) {
  const m = n.match(/^([A-G])([#b]?)(-?\d+)$/);
  if (!m) throw new RangeError('nota invalida: ' + n);
  let s = SEMI[m[1]];
  if (m[2] === '#') s += 1;
  if (m[2] === 'b') s -= 1;
  return s + (parseInt(m[3], 10) + 1) * 12;
}
export function midiToName(m) {
  const o = Math.floor(m / 12) - 1;
  return NAMES[((m % 12) + 12) % 12] + o;
}

export const SCALES = {
  major: [0,2,4,5,7,9,11],
  minor: [0,2,3,5,7,8,10],          // eolio / minore naturale
  harmonicMinor: [0,2,3,5,7,8,11],
  phrygian: [0,1,3,5,7,8,10],
  dorian: [0,2,3,5,7,9,10],
  mixolydian: [0,2,4,5,7,9,10],
};

// gradi della scala -> midi (un'ottava dalla tonica). step = semitoni.
export function scaleNotes(tonicMidi, mode = 'minor') {
  return SCALES[mode].map(iv => tonicMidi + iv);
}
// nota più vicina della scala (per restare in key). DATO 16.
export function snapToScale(midi, tonicMidi, mode = 'minor') {
  const ivs = SCALES[mode];
  const tonicPc = ((tonicMidi % 12) + 12) % 12;
  const pc = ((midi % 12) + 12) % 12;
  let best = (tonicPc + ivs[0]) % 12, bd = 99;
  for (const iv of ivs) {
    const s = (tonicPc + iv) % 12;
    const d = Math.abs(s - pc);
    if (d < bd) { bd = d; best = s; }
  }
  return midi - pc + best;
}

// PRNG deterministico (mulberry32): stesso seed -> stessa song. INTERPRETAZIONE.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function ri(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
