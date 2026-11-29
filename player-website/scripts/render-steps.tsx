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
for (const h of HOMELANDS) for (const cls of CLASSES) {
  if (!classAllowed(cls, h.id).ok) continue;
  for (const method of ['3d6-in-order', '4d6-drop-arrange'] as const) {
    const c = { ...blankCharacter(), method, rolls: rollAbilities(method), homeland: h.id, classId: cls.id, hpRolls: [3], gold: 120, level: method === '4d6-drop-arrange' ? Math.min(5, 8) : 1, xp: 0, alignment: 'N' as const, name: 'X', advancedBook: method === '4d6-drop-arrange' };
    for (const Step of steps) { renderToString(<Step c={c} set={() => {}} />); n++; }
    buildSheet(c);
  }
}
renderToString(<S.FaithStep c={{ ...blankCharacter(), homeland: 'veyrecourt', classId: 'cleric' }} set={() => {}} />);
console.log('rendered', n, 'step views without error');
