// bass.js — bassline (spec 06, 07, 12, 13). Note: {midi, tick, dur, vel, slideTo?}
import { TICKS_PER_STEP } from './core.js';
const BN = (midi, tick, dur, vel, slideTo) => ({ midi, tick, dur, vel, ...(slideTo ? { slideTo } : {}) });

// disco: 16th sincopati ~110, offbeat-8va +12, approach cromatico, color tones (DATO 12).
// roots = midi per battuta (una per accordo). INTERPRETAZIONE: pattern ritmico default.
export function discoBass(roots, { vel = 95 } = {}) {
  const RHY = [0, 3, 6, 10, 12, 14]; // sincope 16th su 1 battuta (RICOSTRUZIONE: verificare)
  const out = [];
  roots.forEach((root, bar) => {
    const base = bar * 16 * TICKS_PER_STEP;
    RHY.forEach((s, i) => {
      const offbeat8 = [2, 6, 10, 14].includes(s);
      out.push(BN(root + (offbeat8 ? 12 : 0), base + s * TICKS_PER_STEP, TICKS_PER_STEP * 0.9, vel));
    });
    // cucitura cromatica: ultimi 2 16th verso la prossima root (DATO)
    const next = roots[(bar + 1) % roots.length];
    const dir = next < root ? -1 : 1;
    out.push(BN(next - dir * 2, base + 14 * TICKS_PER_STEP, TICKS_PER_STEP * 0.9, vel - 10));
    out.push(BN(next - dir * 1, base + 15 * TICKS_PER_STEP, TICKS_PER_STEP * 0.9, vel - 10));
  });
  return out;
}
// 808: sulle root, kick-lock (attacco con kick), corte; slideTo per glide (DATO 06/07).
export function eightOEight(roots, kickSteps, { vel = 105, short = true } = {}) {
  const out = [];
  roots.forEach((root, bar) => {
    const base = bar * 16 * TICKS_PER_STEP;
    const dur = short ? TICKS_PER_STEP * 6 : TICKS_PER_STEP * 14;
    out.push(BN(root, base, dur, vel));
  });
  return out;
}
// fill drill di fine loop: decorazione negli ultimi 4 step (DATO 07/16).
export function drillFill(root, bar, vel = 100) {
  const base = bar * 16 * TICKS_PER_STEP;
  return [
    BN(root, base + 12 * TICKS_PER_STEP, TICKS_PER_STEP, vel - 15),
    BN(root + 3, base + 13 * TICKS_PER_STEP, TICKS_PER_STEP, vel - 10),
    BN(root + 5, base + 14 * TICKS_PER_STEP, TICKS_PER_STEP, vel - 5, root + 7),
    BN(root + 7, base + 15 * TICKS_PER_STEP, TICKS_PER_STEP, vel),
  ];
}
// pluggnb: root medio-corte, l'808 porta il low-end da solo (DATO 13).
export function pluggRoots(roots, { vel = 100 } = {}) {
  return roots.flatMap((root, bar) =>
    BN(root, bar * 16 * TICKS_PER_STEP, TICKS_PER_STEP * 8, vel));
}
