// arrangement.js — template + metodo ear-first (spec 03, 17).
// layer: lead, chords, bass, kick, snare, hat. Sezione: {name, bars, on:{...}}
const FULL = { lead: 1, chords: 1, bass: 1, kick: 1, snare: 1, hat: 1 };
const no = (...keys) => ({ ...FULL, ...Object.fromEntries(keys.map(k => [k, 0])) });

// durate in battute per brani lenti (≤90 BPM raddoppia — DATO 17).
export function template(kind, slow = true) {
  const k = slow ? 1 : 2;
  const B = n => n * k;
  switch (kind) {
    case 'one-loop': return [
      { name: 'verse', bars: B(8), on: no('lead') },
      { name: 'chorus', bars: B(8), on: FULL },
      { name: 'verse', bars: B(8), on: no('lead') },
      { name: 'chorus', bars: B(8), on: FULL },
      { name: 'outro', bars: B(8), on: no('lead', 'kick') },
    ];
    case 'pop': return [ // A verse, B hook, C bridge (DATO 17)
      { name: 'verse-A', bars: B(8), on: no('lead') },
      { name: 'chorus-B', bars: B(8), on: FULL },
      { name: 'verse-A', bars: B(8), on: no('lead') },
      { name: 'chorus-B', bars: B(8), on: FULL },
      { name: 'bridge-C', bars: B(8), on: no('kick', 'snare') },
      { name: 'outro-B', bars: B(8), on: no('kick') },
    ];
    case 'trap': return [ // 8-16-16-8-16-8 (DATO 17)
      { name: 'intro', bars: B(8), on: no('kick', 'snare') },
      { name: 'hook', bars: B(16), on: FULL },
      { name: 'verse', bars: B(16), on: no('hat') },
      { name: 'bridge', bars: B(8), on: no('kick', 'snare', 'hat') },
      { name: 'hook2', bars: B(16), on: FULL },
      { name: 'outro', bars: B(8), on: no('kick', 'snare', 'hat', 'bass') },
    ];
    case 'edm': return [
      { name: 'intro', bars: B(16), on: no('lead') },
      { name: 'build', bars: B(16), on: no('kick') },
      { name: 'drop', bars: B(16), on: FULL },
      { name: 'break', bars: B(16), on: no('kick', 'snare') },
      { name: 'build', bars: B(16), on: no('kick') },
      { name: 'drop', bars: B(16), on: FULL },
      { name: 'outro', bars: B(16), on: no('lead', 'kick') },
    ];
    default: throw new RangeError('template sconosciuto: ' + kind);
  }
}
// ear-first: ~2 cambi layer ogni 8 battute (DATO 17). INTERPRETAZIONE: random guidato.
export function byEar(blocks, rng) {
  const keys = ['lead', 'chords', 'bass', 'kick', 'snare', 'hat'];
  let state = { ...FULL };
  return Array.from({ length: blocks }, (_, i) => {
    if (i > 0) {
      const n = 1 + Math.floor(rng() * 2); // 1-2 cambi
      for (let c = 0; c < n; c++) {
        const k = keys[Math.floor(rng() * keys.length)];
        state[k] = state[k] ? 0 : 1;
      }
      if (!Object.values(state).some(Boolean)) state.lead = 1; // mai tutto muto
    }
    return { name: 'block' + (i + 1), bars: 8, on: { ...state } };
  });
}
