// drums.js — batterie (spec 04, 05, 11, 12). Eventi: {step, vel, tick?}
// Canali GM: kick 36, snare 38, clap 39, closedhat 42, openhat 46, rim 37, shaker 82.
import { ri, pick } from './core.js';
import { DRILL_HATS, GHOST_VEL } from './rhythm.js';

const v = (step, vel) => ({ step, vel });
export const KICK = 36, SNARE = 38, CLAP = 39, HAT = 42, OHAT = 46, RIM = 37, SHAKER = 82;

// --- trap kick: fondazione + archetipi (DATO 11, 140 BPM) ---
export function trapKick(arch = 'foundation', rng = Math.random) {
  const F = [v(0, 110), v(16, 100)]; // kick su 1 + inizio battuta 2 (2 barre, 32 step)
  switch (arch) {
    case 'foundation': return F;
    case 'spacious': return [v(0, 110), v(30, 80)];
    case 'syncopation': return [v(0, 110), v(7, 95), v(22, 90)];
    case 'syncopation+': return [v(0, 110), v(7, 95), v(19, 90), v(26, 85)];
    case 'heartbeat': return [v(0, 110), v(3, 90), v(16, 105), v(19, 90), v(27, 85)];
    case 'heartbeat-roomy': return [v(0, 110), v(6, 95), v(24, 85)];
    case 'ongrid-dense': return [v(0, 110), v(4, 95), v(8, 100), v(12, 95), v(16, 100), v(24, 90)];
    case 'stretched': return [v(0, 110), v(8, 95), v(16, 100), v(24, 95)];
    default: return F;
  }
}
export const halfTimeSnare = (bars = 2, vel = 105) =>
  Array.from({ length: bars }, (_, b) => v(b * 16 + 8, vel)); // beat 3
export const steadyHats = (steps = 32, vel = 80) =>
  Array.from({ length: steps / 2 }, (_, i) => v(i * 2, vel)); // 8th costanti

// --- drill: anchor 3-3-2 + snare dislocato + kick push-pull (DATO 11) ---
export function drillHats(bars = 2, { gaps = true, doubles = false } = {}) {
  const out = [];
  for (let b = 0; b < bars; b++) {
    for (const s of DRILL_HATS) {
      const step = b * 16 + s;
      if (gaps && b === 1 && (s === 6 || s === 11)) continue; // gap in battuta 2
      out.push(v(step, 85));
      if (doubles && (s === 14 || s === 11)) out.push(v(step + 1 > b * 16 + 15 ? step : step + 1, 60));
    }
  }
  return out;
}
export function drillSnare() {
  return [v(8, 105), v(30, 100), v(28, 70), v(29, 80)]; // dislocato + doppietta turnaround
}
export function drillKick(form = 7) {
  if (form === 6) return [v(3, 100), v(6, 90), v(8, 110), v(12, 105), v(14, 100)]; // sincope -> FOTF
  if (form === 8) return [v(6, 95), v(11, 95), v(14, 100), v(30, 90)];              // off-beat + coda
  return [v(6, 95), v(11, 95), v(22, 90)];                                        // 3-count push-pull
}
// --- four-on-the-floor + house (DATO 11) ---
export const fotfKick = (bars = 2, vel = 115) =>
  Array.from({ length: bars * 4 }, (_, i) => v(i * 4, vel));
export const offbeatHats = (bars = 2, vel = 85) =>
  Array.from({ length: bars * 4 }, (_, i) => v(i * 4 + 2, vel));
export const backbeatClap = (bars = 2, vel = 100) =>
  Array.from({ length: bars * 2 }, (_, i) => v(i * 16 + 4, vel)).concat(
    Array.from({ length: bars * 2 }, (_, i) => v(i * 16 + 12, vel - 5))).sort((a, b) => a.step - b.step);
// --- groove: side accents + ghost (DATO 12, demo 116 BPM) ---
export function grooveLayer(mainSteps, mainVel = 100, ghostSteps = [1, 7, 15]) {
  return [
    ...mainSteps.map(s => v(s, mainVel)),
    ...ghostSteps.map(s => v(s, GHOST_VEL(mainVel))),
  ].sort((a, b) => a.step - b.step);
}
// plugg drums sparse (DATO 13): hat corto semplice + roll sul downbeat, clap dietro,
// rim/triangolo in 1 pocket, kick raro (spesso zero: l'808 è la batteria).
export function pluggDrums(rng = Math.random) {
  return {
    kick: [], // INTERPRETAZIONE default: nessun kick
    snare: [],
    clap: [v(8, 70), v(24, 70)],
    hat: [v(0, 75), v(0, 60), v(4, 70), v(8, 72), v(12, 70), v(16, 75), v(20, 68), v(28, 70)],
    rim: [v(11, 55), v(27, 55)],
  };
}
