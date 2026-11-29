// Render every step of the wizard to HTML with sample characters, to catch render-time errors.
//   npx tsx scripts/render-steps.tsx
import React from 'react';
(globalThis as { React?: unknown }).React = React;
(globalThis as { crypto?: Crypto }).crypto ??= (await import('node:crypto')).webcrypto as Crypto;
const { renderToString } = await import('react-dom/server');
const S = await import('../src/steps');
const { blankCharacter, rollAbilities } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { HOMELANDS } = await import('../src/data/setting');
const { CLASSES } = await import('../src/data/ose');
const { classAllowed } = await import('../src/data/setting');

const steps = [S.AbilitiesStep, S.HomelandStep, S.ClassStep, S.FaithStep, S.SpellsStep, S.LanguagesStep, S.EquipmentStep, S.NameStep, S.BackgroundStep];
let n = 0;
const { RACES, raceAllowed, raceMaxLevel } = await import('../src/data/races');
const { maxLevel } = await import('../src/data/levels');
for (const h of HOMELANDS) for (const cls of CLASSES) {
  if (cls.mode === 'advanced' || !classAllowed(cls, h.id).ok) continue;
  for (const method of ['3d6-in-order', '4d6-drop-arrange'] as const) {
    const c = { ...blankCharacter(), method, rolls: rollAbilities(method), homeland: h.id, classId: cls.id, hpRolls: [3], gold: 120, level: method === '4d6-drop-arrange' ? Math.min(5, 8) : 1, xp: 0, alignment: 'N' as const, name: 'X', advancedBook: method === '4d6-drop-arrange' };
    for (const Step of steps) { renderToString(<Step c={c} set={() => {}} />); n++; }
    buildSheet(c);
  }
}
renderToString(<S.FaithStep c={{ ...blankCharacter(), homeland: 'veyrecourt', classId: 'cleric' }} set={() => {}} />);
// Advanced rules: every race from every homeland it can come from, in every class open to it
let adv = 0;
for (const h of HOMELANDS) for (const r of RACES) {
  if (!raceAllowed(r, h.id).ok) continue;
  for (const cls of CLASSES) {
    if (cls.mode === 'classic' || !classAllowed(cls, h.id, true).ok || raceMaxLevel(r, cls.id, maxLevel(cls.id)) === undefined) continue;
    if (r.id !== 'human' && (cls.id === 'shaman' || cls.id === 'lampkeeper')) continue;
    const level = Math.min(raceMaxLevel(r, cls.id, 14)!, 9);
    const c = { ...blankCharacter(), rules: 'advanced' as const, race: r.id, advancedHitDice: true, method: 'manual' as const,
      manual: { STR: 13, INT: 13, WIS: 13, DEX: 13, CON: 13, CHA: 13 }, homeland: h.id, classId: cls.id, hpRolls: Array(level).fill(4), gold: 120, level, xp: 0,
      alignment: (cls.alignments?.[0] ?? 'N'), name: 'X', bought: { Longbow: 1, Sword: 1 } };
    for (const Step of steps) { renderToString(<Step c={c} set={() => {}} />); n++; }
    const d = buildSheet(c);
    if (!d.className.toLowerCase().includes(cls.name.toLowerCase().split(' ')[0])) throw new Error(`class name ${d.className}`);
    adv++;
  }
}
console.log('advanced characters:', adv);
console.log('rendered', n, 'step views without error');
