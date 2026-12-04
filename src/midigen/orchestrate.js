// orchestrate.js — corale, raddoppi, candy (spec 18). Solo eventi MIDI.
import { TICKS_PER_STEP } from './core.js';

// corale a 4 voci da melodia: 3 voci sotto per terze diatoniche (INTERPRETAZIONE
// sobria del "corale stile inno" DATO 18: terze/seste sotto la melodia).
export function chorale(melody, tonic, mode = 'minor') {
  const third = mode === 'major' ? 4 : 3;
  return melody.flatMap(n => ([
    n,
    { ...n, midi: n.midi - third },
    { ...n, midi: n.midi - 7 },
    { ...n, midi: n.midi - 12 },
  ]));
}
// coppie di raddoppio consentite (DATO 18): mai stesso strumento contro sé stesso.
export const DOUBLE_PAIRS = [
  ['trumpet', 'trombone'], ['clarinet', 'bass-clarinet'],
  ['violins', 'violas'], ['oboe', 'clarinets'], ['cello', 'bass'],
];
export function validateDoubling(top, bottom) {
  if (top === bottom) return 'stesso strumento contro sé stesso: debole/fangoso';
  if (!DOUBLE_PAIRS.some(([a, b]) => (a === top && b === bottom) || (a === bottom && b === top))) {
    return 'coppia non in tabella: verifica a orecchio';
  }
  return null;
}
// ear-candy MIDI: one-shot nei gap + kick burst pre-sezione (DATO 18).
export function candyEvents(gapTicks, sectionStartTick, root) {
  const out = gapTicks.slice(0, 4).map(t => ({ midi: root + 24, tick: t, dur: TICKS_PER_STEP, vel: 60 }));
  for (let i = 0; i < 6; i++) { // kick burst ×6 che stringe (DATO)
    out.push({ midi: 36, tick: sectionStartTick - (6 - i) * TICKS_PER_STEP, dur: TICKS_PER_STEP / 2, vel: 90 + i * 2, drum: true });
  }
  return out;
}
