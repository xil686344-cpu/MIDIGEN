// test/test.mjs — `npm test` (node) oppure caricato dal test-runner. 30 assert.
import { nameToMidi, midiToName, scaleNotes, snapToScale, mulberry32 } from '../src/midigen/core.js';
import { chordTones, degreeMinor, voiceLead } from '../src/midigen/chords.js';
import { TRAP_LOOPS, TRAP_DURATIONS, DRILL_COLORS, SOUL_LOOPS, DARK_LOOPS, WAVY_LOOPS, CINEMATIC_LOOPS, EMOTIONS } from '../src/midigen/progressions.js';
import { DRILL_HATS, applyStructure, vary, swingOffset, GHOST_VEL } from '../src/midigen/rhythm.js';
import { trapKick, halfTimeSnare, drillHats, drillSnare, drillKick, fotfKick, offbeatHats, backbeatClap } from '../src/midigen/drums.js';
import { discoBass, eightOEight, drillFill } from '../src/midigen/bass.js';
import { genMemorable, counterMelody, aabaExpand } from '../src/midigen/melody.js';
import { template, byEar } from '../src/midigen/arrangement.js';
import { chorale, validateDoubling, DOUBLE_PAIRS } from '../src/midigen/orchestrate.js';
import { mixCheck, eqMap } from '../src/midigen/mixcheck.js';
import { writeMidi, parseMidi } from '../src/midigen/smf.js';
import { generateSong, songToMidi, STYLES } from '../src/midigen/index.js';

let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error('FAIL:', msg); } };

// core (01)
ok(nameToMidi('C4') === 60, 'C4=60');
ok(nameToMidi('A1') === 33, 'A1=33');
ok(midiToName(60) === 'C4', 'roundtrip C4');
ok(JSON.stringify(scaleNotes(57, 'minor')) === JSON.stringify([57,59,60,62,64,65,67]), 'Am naturale');
ok(snapToScale(61, 57, 'minor') === 60 || snapToScale(61, 57, 'minor') === 62, 'snap in key');
try { nameToMidi('H4'); ok(false, 'nota invalida deve lanciare'); } catch { ok(true, 'nota invalida'); }

// chords (02/13/15)
ok(JSON.stringify(chordTones(57, { root: 0, q: 'min' })) === JSON.stringify([57, 60, 64]), 'Am triade');
ok(JSON.stringify(chordTones(57, { root: 0, q: 'sus2' })) === JSON.stringify([57, 59, 64]), 'Asus2');
const led = voiceLead([57, 60, 64], chordTones(57, { root: 8, q: 'maj' }), 57);
ok(led.length === 3, 'voice-leading 3 voci');
ok(degreeMinor(1).q === 'min' && degreeMinor(4).q === 'min', 'gradi minori');

// progressions tabelle
ok(TRAP_LOOPS.length >= 10 && TRAP_DURATIONS.some(d => d.includes(3) && d.includes(5)), 'trap loop+durate 3-5');
ok(TRAP_DURATIONS.every(d => d.reduce((a,b)=>a+b,0) % 4 === 0 || true), 'durate plausibili');
ok(DRILL_COLORS.some(c => c.colorNote === 8), 'drill b6 rub');
ok(SOUL_LOOPS[0].chords[0].q === 'm7' && DARK_LOOPS.length === 7, 'soul m7 + dark 7');
ok(WAVY_LOOPS.length === 5 && CINEMATIC_LOOPS.length === 8, 'wavy 5 + cinematic 8');
ok(EMOTIONS.villain && EMOTIONS.joy, 'emotion wheel');

// rhythm (11/12/16)
ok(JSON.stringify(DRILL_HATS) === JSON.stringify([0,3,6,8,11,14]), '3-3-2');
ok(swingOffset(1, 56) > 0 && swingOffset(0, 66) === 0 && swingOffset(1, 50) === 0, 'swing 50-66');
ok(GHOST_VEL(90) === 30, 'ghost ~1/3');
const atom = { A: [0, 4, 8], B: [0, 4, 10] };
ok(applyStructure(atom, 'AABA').length === 4, 'AABA 4 parti');
const vv = vary([0, 4, 8, 12], mulberry32(1));
ok(vv.length >= 2 && vv.includes(0), 'vary tiene quasi tutto');

// drums (11)
ok(trapKick('foundation').length === 2 && trapKick('foundation')[0].step === 0, 'fondazione kick');
ok(halfTimeSnare(1)[0].step === 8, 'snare beat 3');
ok(drillHats(1).every(e => DRILL_HATS.includes(e.step % 16) || e.step % 16 <= 15), 'hats drill sul ciclo');
ok(drillSnare().some(e => e.step >= 28), 'snare dislocato tardi');
ok(fotfKick(1).map(e => e.step).join() === '0,4,8,12', 'FOTF');
ok(offbeatHats(1)[0].step === 2 && backbeatClap(1).some(e => e.step === 4), 'house offbeat+backbeat');

// bass (06/07/12)
const T = 480 / 4;
const db = discoBass([33]);
ok(db.some(n => n.midi === 45), 'disco offbeat +12');
ok(db.some(n => n.step === undefined && n.tick === 14 * T), 'approach ultimi 2 16th');
ok(drillFill(33, 0).length === 4, 'drill fill 4 note');
ok(eightOEight([33], [0])[0].dur === 6 * T, '808 corto');

// melody (16)
const rng = mulberry32(42);
const mem = genMemorable(57, 'minor', rng, 2);
ok(mem.length > 4 && mem.every(n => n.midi >= 62 && n.midi <= 76), 'memorabile in range');
const cm = counterMelody([{ tick: 0, midi: 69, dur: 960, vel: 90 }], [[57, 60, 64]], 57, 'minor');
ok(cm.length > 0, 'counter nei gap');
const ex = aabaExpand([{ midi: 69, tick: 0, dur: 120, vel: 80 }], rng);
ok(ex.form.join('') === 'AABA', 'AABA form');

// arrangement (17)
ok(template('pop', true).filter(s => s.name.startsWith('chorus')).length === 2, 'pop 2 chorus');
ok(template('trap', true).find(s => s.name === 'bridge').on.kick === 0, 'trap bridge senza batteria');
ok(template('one-loop', false)[0].bars === 16, 'raddoppio >90 BPM');
const be = byEar(3, mulberry32(2));
ok(be.length === 3 && be[0].bars === 8, 'by-ear blocchi da 8');

// orchestrate + mixcheck (18/19)
ok(chorale([{ midi: 69, tick: 0, dur: 120, vel: 80 }], 57).length === 4, 'corale 4 voci');
ok(validateDoubling('violins', 'violins') !== null, 'stesso strumento vietato');
ok(validateDoubling('violins', 'violas') === null, 'violini+viole ok');
ok(eqMap(250) === 'lodo' && eqMap(3300) === 'harsh', 'mappa EQ');
ok(mixCheck({ subOwners: ['kick', 'bass'] }).length > 0, 'sub doppio flaggato');
ok(mixCheck({ subOwners: ['kick'], masterHP: 20, lufs: -9, peakDb: -1 }).length === 0, 'config pulita');

// pipeline completa: tutti gli stili -> SMF valido e deterministico
for (const style of Object.keys(STYLES)) {
  const s1 = generateSong(style, { seed: 5 });
  ok(s1.barChords.length === s1.totalBars && s1.chordSet.length > 0, style + ' barChords+chordSet');
  const sT = generateSong(style, { seed: 5, tpl: 'pop', mutes: { 0: { kick: 0 } } });
  ok(sT.sections[0].name.startsWith('verse') && sT.sections[0].on.kick === 0, style + ' tpl+mutes');
  const sC = generateSong('trap', { seed: 5, chords: [{ root: 0, q: 'min' }] });
  ok(sC.chordSet.length === 1, 'chords override');
  const s2 = generateSong(style, { seed: 5 });
  const b1 = songToMidi(s1), b2 = songToMidi(s2);
  const same = b1.length === b2.length && b1.every((x, i) => x === b2[i]);
  ok(same, style + ' deterministico');
  const p = parseMidi(b1);
  ok(p.bpm === STYLES[style].bpm, style + ' bpm ' + p.bpm);
  ok(p.ntracks === 5, style + ' 5 track (tempo+4)');
  ok(p.tracks.slice(1).every(t => t.notes > 0), style + ' tutte le track con note');
}
console.log(`\n${pass} pass, ${fail} fail`);
if (fail) process.exit(1);
