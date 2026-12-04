// mixcheck.js — tabelle 19 come check di configurazione. Niente DSP.
export const EQ_MAP = [
  [30, 'rumble sub-30: high-pass ogni traccia ~30 Hz'],
  [50, 'low-masking: kick vs basso stessa nota'],
  [80, 'chest punch (kick: +3-5 kHz beater per i phone)'],
  [250, 'lodo'], [450, 'scatola'], [1500, 'presenza'],
  [3300, 'harsh'], [5000, 'durezza'], [7000, 'sibilo'], [10000, 'aria'], [14000, 'sheen'],
];
export function eqMap(freq) {
  let best = EQ_MAP[0];
  for (const b of EQ_MAP) if (Math.abs(b[0] - freq) < Math.abs(best[0] - freq)) best = b;
  return best[1];
}
// config: {subOwners:['kick'|'bass'], masterHP, lufs, peakDb, monoOk}
export function mixCheck(c = {}) {
  const w = [];
  if (c.subOwners && c.subOwners.length > 1) w.push('sub doppio: solo uno possiede <100 Hz');
  if (c.masterHP == null || c.masterHP < 20) w.push('master senza high-pass 20-30 Hz');
  if (c.lufs != null && (c.lufs < -10 || c.lufs > -8)) w.push('LUFS fuori target −8..−10 (streaming)');
  if (c.peakDb != null && c.peakDb > -1) w.push('true-peak oltre −1 dB');
  if (c.monoOk === false) w.push('check mono mancante (fase/cancellazioni)');
  return w;
}
export const MIX_START = { melodyDb: -12, masterHP: 20, clipper: 'soft stock (rete, non loudness)' };
