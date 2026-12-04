// progressions.js — tabelle DATO (spec 13, 14, 15). root = semitoni dalla tonica minore.
// Ogni voce: { name, mood, chords:[{root,q}], beats? } — trasponibili su qualsiasi tonica.
export const TRAP_LOOPS = [
  { name: 'Am–Asus2', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus2' }] },
  { name: 'Am–F', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }] },
  { name: 'Dm–Am–G', chords: [{ root: 5, q: 'min' }, { root: 0, q: 'min' }, { root: 10, q: 'maj' }] },
  { name: 'Am–F–C', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 3, q: 'maj' }] },
  { name: 'Am–Asus2–Asus4–Am', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus2' }, { root: 0, q: 'sus4' }, { root: 0, q: 'min' }] },
  { name: 'Am–F–C–G', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 3, q: 'maj' }, { root: 10, q: 'maj' }] },
  { name: 'Am–G–F–C', chords: [{ root: 0, q: 'min' }, { root: 10, q: 'maj' }, { root: 8, q: 'maj' }, { root: 3, q: 'maj' }] },
  { name: 'Am–G–F–E', chords: [{ root: 0, q: 'min' }, { root: 10, q: 'maj' }, { root: 8, q: 'maj' }, { root: 7, q: 'maj' }] },
  { name: 'Am–G–F–Em', chords: [{ root: 0, q: 'min' }, { root: 10, q: 'maj' }, { root: 8, q: 'maj' }, { root: 7, q: 'min' }] },
  { name: 'Am–F–C–Em', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 3, q: 'maj' }, { root: 7, q: 'min' }] },
  { name: 'Am–G–F–G–Am', chords: [{ root: 0, q: 'min' }, { root: 10, q: 'maj' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }, { root: 0, q: 'min' }] },
];
// durate trap in BEAT (DATO 13): almeno un cambio fuori dal beat 1.
export const TRAP_DURATIONS = [[3,5],[5,3],[3,3,10,3,3,10],[4,4,4,4],[8,3,5],[8,4,4]];

export const DRILL_COLORS = [
  { name: 'add-b6', mood: 'core', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'min' }], color: 'b6rub', colorNote: 8 },
  { name: 'add9-b6-no3', mood: 'unease', chords: [{ root: 0, q: 'madd9' }, { root: 0, q: 'min' }], colorNote: 8 },
  { name: 'add9-no3', mood: 'lurking', chords: [{ root: 0, q: 'madd9' }, { root: 0, q: 'min' }] },
  { name: 'phrygian-b2', mood: 'threat', chords: [{ root: 0, q: 'min' }, { root: 1, q: 'madd9' }] },
  { name: 'Am-Dm', mood: 'reflective', chords: [{ root: 0, q: 'min' }, { root: 5, q: 'min' }] },
  { name: 'Am-F', mood: 'drive', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }] },
  { name: 'Am-F-Dm', mood: 'revenge', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 5, q: 'min' }], beats: [4,4,8] },
  { name: 'Am-F-G', mood: 'night-drive', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }] },
];

export const PLUGGNB_SHAPES = [
  { name: '6-5-1-3', degrees: [6,5,1,3] },
  { name: '1-3-4-5', degrees: [1,3,4,5] },
  { name: '1-1-6-5', degrees: [1,1,6,5] },
];

export const SOUL_LOOPS = [
  { name: 'two-chord', chords: [{ root: 0, q: 'm7' }, { root: 8, q: 'maj7' }] },
  { name: 'turnaround', chords: [{ root: 5, q: 'm9' }, { root: 7, q: '7#9' }, { root: 0, q: 'm9' }] },
  { name: 'soft-turnaround', chords: [{ root: 8, q: 'maj7' }, { root: 7, q: '7b9' }, { root: 0, q: 'm9' }] },
  { name: 'extended', chords: [{ root: 8, q: 'maj7' }, { root: 7, q: '7#5' }, { root: 0, q: 'm7' }, { root: 10, q: 'm7' }, { root: 3, q: '9' }] },
  { name: 'stripped', chords: [{ root: 8, q: 'maj' }, { root: 7, q: 'maj' }, { root: 0, q: 'min' }, { root: 10, q: 'min' }, { root: 3, q: 'maj' }] },
];
export const DARK_LOOPS = [
  { name: 'sus2', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus2' }] },
  { name: 'sus4', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus4' }] },
  { name: 'locked-bass', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus4' }, { root: 0, q: 'sus2' }] },
  { name: 'moving-bass', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }] },
  { name: 'withheld', chords: [{ root: 8, q: 'maj' }, { root: 10, q: 'maj' }, { root: 0, q: 'min' }] },
  { name: 'both', chords: [{ root: 0, q: 'min' }, { root: 0, q: 'sus2' }, { root: 8, q: 'maj' }, { root: 0, q: 'sus2' }] },
  { name: 'desperation', chords: [{ root: 0, q: 'sus2' }, { root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 7, q: 'maj' }] },
];
export const WAVY_LOOPS = [
  { name: 'glue-edge', chords: [{ root: 8, q: 'maj7' }, { root: 3, q: 'maj7' }] },
  { name: 'three-sevenths', chords: [{ root: 5, q: 'm7' }, { root: 7, q: 'm7' }, { root: 0, q: 'm7' }] },
  { name: 'soft-dominant', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj7' }, { root: 7, q: '7#5' }] },
  { name: 'barely-moves', chords: [{ root: 0, q: 'min' }, { root: 10, q: '6' }, { root: 7, q: 'm7' }, { root: 5, q: 'm9' }] },
  { name: 'cushioned', chords: [{ root: 5, q: 'm7' }, { root: 10, q: '6' }, { root: 0, q: 'm9' }, { root: 9, q: 'dim' }] },
];
export const CINEMATIC_LOOPS = [
  { name: 'onward-march', chords: [{ root: 0, q: 'min' }, { root: 3, q: 'maj' }, { root: 10, q: 'maj' }, { root: 5, q: 'min' }] },
  { name: 'iron-resolve', chords: [{ root: 0, q: 'min' }, { root: 3, q: 'maj' }, { root: 8, q: 'maj' }, { root: 5, q: 'min' }] },
  { name: 'breaking-dawn', chords: [{ root: 0, q: 'min' }, { root: 7, q: 'min' }, { root: 10, q: 'maj' }, { root: 5, q: 'maj' }] },
  { name: 'distant-longing', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }] },
  { name: 'solemn-tribute', chords: [{ root: 5, q: 'min' }, { root: 10, q: 'maj' }, { root: 0, q: 'min' }, { root: 8, q: 'maj' }] },
  { name: 'victory', chords: [{ root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }, { root: 0, q: 'maj' }] },
  { name: 'warm-embrace', chords: [{ root: 3, q: 'maj' }, { root: 0, q: 'min' }, { root: 8, q: 'maj' }, { root: 10, q: 'maj' }] },
  { name: 'ascending-glory', chords: [{ root: 3, q: 'maj' }, { root: 0, q: 'maj' }, { root: 2, q: 'maj' }, { root: 8, q: 'min' }] },
];
// Ruota emozioni: selezione pronta (lista completa in spec 15).
export const EMOTIONS = {
  joy: [[0,'min'],[8,'maj'],[3,'maj'],[5,'min']],
  lift: [[3,'maj'],[10,'maj'],[8,'maj'],[3,'maj']],
  grief: [[0,'min'],[7,'min'],[8,'maj7'],[5,'min']],
  villain: [[3,'min'],[11,'maj'],[8,'7'],[3,'min']],
  danger: [[8,'min'],[7,'min'],[8,'min'],[9,'min']],
  hope: [[3,'maj'],[7,'min'],[10,'maj'],[5,'min']],
};
export const POP_1645 = [{ root: 0, q: 'maj' }, { root: 9, q: 'min' }, { root: 5, q: 'maj' }, { root: 7, q: 'maj' }];
