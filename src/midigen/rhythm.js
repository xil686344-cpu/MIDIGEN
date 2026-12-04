// rhythm.js — griglie 16 step, swing/ghost, AABA frattale (spec 05, 12, 16).
import { ri, pick, clamp } from './core.js';

export const STRONG = [0, 4, 8, 12];          // down (DATO 12)
export const OFFBEAT = [2, 6, 10, 14];        // up
export const WEAK = [1, 3, 5, 7, 9, 11, 13, 15]; // side energy
export const DRILL_HATS = [0, 3, 6, 8, 11, 14]; // ciclo 3-3-2 (RICOSTRUZIONE 11)

// applica struttura a lettere su atomo: {AABA:{A:0,B:2},...} -> sequenza di varianti
export function applyStructure(atom, form = 'AABA') {
  return [...form].map(L => (L === 'A' ? atom.A : L === 'B' ? atom.B ?? atom.A : atom.C ?? atom.B ?? atom.A));
}
// variazione: tieni molto, cambia poco (DATO 16). maxChanges default 1-2.
export function vary(atomSteps, rng, maxChanges = 1) {
  const out = [...atomSteps];
  const n = 1 + Math.floor(rng() * maxChanges);
  for (let k = 0; k < n; k++) {
    const mode = rng();
    const i = Math.floor(rng() * out.length);
    if (mode < 0.5) out[i] = clamp(out[i] + (rng() < 0.5 ? -1 : 1), 0, 15); // shift 16th
    else if (mode < 0.75) out.splice(i, 1);                                 // remove
    else out.push(Math.floor(rng() * 16));                                  // add
  }
  return [...new Set(out)].sort((a, b) => a - b);
}
// swing: tick offset per step dispari; amount 50-66 (DATO 12). stepTicks=120.
export function swingOffset(step, amount = 56, stepTicks = 120) {
  if (step % 2 === 0) return 0;
  return Math.round(((amount - 50) / 50) * stepTicks);
}
export const GHOST_VEL = (main = 100) => Math.round(main / 3); // ~1/3 (DATO 12)
// macro groove: sposta/aggiungi accenti sui crack condivisi (INTERPRETAZIONE: anchor).
export function macroGroove(steps, anchors = [1, 7]) {
  return [...new Set([...steps, ...anchors])].sort((a, b) => a - b);
}
export function randomAtom(rng, density = 5) {
  const s = new Set([0]);
  while (s.size < density) s.add(Math.floor(rng() * 16));
  return [...s].sort((a, b) => a - b);
}
