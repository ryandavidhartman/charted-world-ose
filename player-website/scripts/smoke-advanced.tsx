// Advanced Fantasy characters (race and class apart): the Charted World sheet, and the official sheet when installed.
//   npx tsx scripts/smoke-advanced.tsx <out dir>
import React from 'react';
import { resolve } from 'node:path';
import { existsSync, writeFileSync } from 'node:fs';
(globalThis as { React?: unknown }).React = React;
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
(globalThis as { crypto?: Crypto }).crypto ??= (await import('node:crypto')).webcrypto as Crypto;
const { blankCharacter, weaponOk } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { rowAt, spellList, spellsPerDay } = await import('../src/data/levels');
const { renderToFile } = await import('@react-pdf/renderer');
const { SheetDocument } = await import('../src/pdf');
const outDir = process.argv[2] ?? (await import('node:os')).tmpdir();
const official = existsSync(resolve(import.meta.dirname, '../public/ose-sheet/standard.pdf'));

const cases = [
  { race: 'gnome', classId: 'illusionist', homeland: 'deepcairn', level: 3, align: 'N', buy: { Dagger: 1, Backpack: 1 } },
  { race: 'half-elf', classId: 'paladin', homeland: 'callowmere', level: 9, align: 'L', faith: 'aurelion-and-valdrens-aurelians-the-aurelian-gods', god: 'Athena',
    buy: { Sword: 1, 'Plate mail': 1, Shield: 1, 'Holy symbol': 1 } },
  { race: 'human', classId: 'barbarian', homeland: 'the-fjordlands', level: 1, align: 'N', buy: { 'Battle axe': 1, Leather: 1, Shield: 1 } },
  { race: 'elf', classId: 'ranger', homeland: 'sylvaine', level: 8, align: 'N', buy: { Longbow: 1, 'Arrows (quiver of 20)': 1, Sword: 1, 'Chain mail': 1 } },
] as const;

for (const k of cases) {
  const c = { ...blankCharacter(), rules: 'advanced' as const, race: k.race, advancedHitDice: true, method: 'manual' as const,
    manual: { STR: 13, INT: 14, WIS: 13, DEX: 14, CON: 13, CHA: 12 }, homeland: k.homeland, classId: k.classId, alignment: k.align,
    level: k.level, xp: rowAt(k.classId, k.level).xp, hpRolls: Array(Math.min(9, k.level)).fill(6), gold: 180, name: `Advanced ${k.race} ${k.classId}`,
    ...('faith' in k ? { faith: k.faith, god: k.god } : {}), bought: { ...k.buy } };
  for (const w of Object.keys(k.buy)) if (['Dagger', 'Sword', 'Battle axe', 'Longbow'].includes(w) && !weaponOk(c, w)) throw new Error(`${k.classId} may not use ${w}`);
  const per = spellsPerDay(k.classId, k.level); const lists = spellList(k.classId, k.homeland);
  per.forEach((n, i) => { const names = (lists[i + 1] ?? []).slice(0, n).map((x) => x.name); if (n) { c.memorised[i + 1] = names; if (k.classId === 'illusionist') c.spellBook.push(...names); } });
  const d = buildSheet(c);
  if (d.complete.length) throw new Error(`incomplete: ${d.complete}`);
  const file = resolve(outDir, `advanced-${k.race}-${k.classId}.pdf`);
  await renderToFile(<SheetDocument d={d} />, file);
  console.log('ok', d.className, 'L' + k.level, '|', d.hitDie, '| HP', d.hp, '|', d.spellsPerDay || 'no spells', '→', file);
  if (official) {
    const { officialSheetBlob } = await import('../src/officialSheet');
    const f2 = resolve(outDir, `advanced-official-${k.race}-${k.classId}.pdf`);
    writeFileSync(f2, new Uint8Array(await (await officialSheetBlob(c, d, 'standard')).arrayBuffer()));
    console.log('   official →', f2);
  }
}
