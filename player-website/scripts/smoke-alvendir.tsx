// Re-create the "Alvendir" sample (an elf of Sylvaine) and export all three sheet styles.
//   npx tsx scripts/smoke-alvendir.tsx <out dir>
import React from 'react';
import { resolve } from 'node:path';
import { existsSync, writeFileSync } from 'node:fs';
(globalThis as { React?: unknown }).React = React;
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
const { blankCharacter, equipmentWarnings } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { renderToFile } = await import('@react-pdf/renderer');
const { SheetDocument } = await import('../src/pdf');
const outDir = process.argv[2] ?? (await import('node:os')).tmpdir();
const c = blankCharacter();
Object.assign(c, {
  method: 'manual', manual: { STR: 15, INT: 16, WIS: 10, DEX: 16, CON: 12, CHA: 13 }, homeland: 'sylvaine', classId: 'elf',
  alignment: 'N', faith: 'the-demihumans-and-humanoids', god: 'Corellon Larethian', hpRolls: [5], gold: 150,
  bought: { Longbow: 1 }, spellBook: ['Charm Person'], memorised: { 1: ['Charm Person'] }, extraLanguages: ['Gnomish', 'Goblin'],
  name: 'Alvendir', detailedEncumbrance: true,
  background: { trade: 3, family: 2, debt: 1, keepsake: 5, story: 0, ancestor: 1, born: 1, heard: 2, oath: 'Corellon’s bow!' },
});
const d = buildSheet(c);
console.log('warnings:', equipmentWarnings(c));
console.log('faith:', d.faith, '| thac0:', d.thac0, '| spells:', d.spellsPerDay);
console.log('movement:', d.movement, '| enc:', d.encumbrance, '| skills:', d.skills.map((x) => x.value).join(','));
await renderToFile(<SheetDocument d={d} />, resolve(outDir, 'alv-charted.pdf'));
if (existsSync(resolve(import.meta.dirname, '../public/ose-sheet/standard.pdf'))) {
  const { officialSheetBlob } = await import('../src/officialSheet');
  for (const v of ['standard', 'item-encumbrance'] as const)
    writeFileSync(resolve(outDir, `alv-${v}.pdf`), new Uint8Array(await (await officialSheetBlob(c, d, v)).arrayBuffer()));
}
console.log('ok');
