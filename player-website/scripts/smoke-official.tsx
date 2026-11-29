// Fill the official OSE sheet (if installed in public/ose-sheet/) for sample characters.
//   npx tsx scripts/smoke-official.tsx <out dir>
import React from 'react';
import { resolve } from 'node:path';
import { existsSync, writeFileSync } from 'node:fs';
(globalThis as { React?: unknown }).React = React;
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
const pub = resolve(import.meta.dirname, '../public/ose-sheet/standard.pdf');
if (!existsSync(pub)) { console.log('official sheet not installed; skipping'); process.exit(0); }
const { blankCharacter } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { officialSheetBlob } = await import('../src/officialSheet');
const { rowAt, spellList, spellsPerDay } = await import('../src/data/levels');
const outDir = process.argv[2] ?? (await import('node:os')).tmpdir();
for (const [classId, homeland, level, faith, god, variant] of [
  ['cleric', 'valdren-the-tuath', 3, 'valdren-the-old-faith-of-the-tuath', 'Cú Chulainn', 'standard'],
  ['magic-user', 'aurelion', 5, null, null, 'item-encumbrance'],
  ['thief', 'callowmere', 1, null, null, 'standard'],
] as const) {
  const c = blankCharacter();
  c.method = 'manual'; c.manual = { STR: 13, INT: 14, WIS: 15, DEX: 16, CON: 12, CHA: 9 };
  c.homeland = homeland; c.classId = classId; c.alignment = 'L'; c.level = level; c.xp = rowAt(classId, level).xp + 250; c.gold = 120;
  c.hpRolls = Array.from({ length: level }, () => 5); c.name = `Sample ${classId}`;
  if (faith) { c.faith = faith; c.god = god!; }
  c.bought = classId === 'cleric' ? { Spear: 1, 'Chain mail': 1, Shield: 1, 'Holy symbol': 1, Backpack: 1, 'Torches (6)': 2 } : classId === 'thief' ? { Sword: 1, Dagger: 2, Leather: 1, 'Thieves’ tools': 1, 'Rope (50′)': 1 } : { Dagger: 1, Staff: 1, Backpack: 1, 'Oil (1 flask)': 3 };
  const per = spellsPerDay(classId, level); const lists = spellList(classId, homeland);
  per.forEach((n, i) => { const names = (lists[i + 1] ?? []).slice(0, n).map((x) => x.name); if (n) { c.memorised[i + 1] = names; if (classId === 'magic-user') c.spellBook.push(...names); } });
  c.background = { trade: 2, family: 1, debt: 3, keepsake: 4, story: 0, ancestor: 2, born: 5, heard: 7 };
  const blob = await officialSheetBlob(c, buildSheet(c), variant);
  const file = resolve(outDir, `official-${classId}.pdf`);
  writeFileSync(file, new Uint8Array(await blob.arrayBuffer()));
  console.log('ok', classId, variant, '→', file);
}
