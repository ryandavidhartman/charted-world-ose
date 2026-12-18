// Every class at its highest level, Classic and with the wordiest Advanced races: the record sheet's
// front and back must each stay on one page (then the spell sheet, which grows, and the background page).
//   npx tsx scripts/smoke-overflow.tsx
import React from 'react';
import { resolve } from 'node:path';
(globalThis as { React?: unknown }).React = React;
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
(globalThis as { crypto?: Crypto }).crypto ??= (await import('node:crypto')).webcrypto as Crypto;
const { blankCharacter, levelCap } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { CLASSES } = await import('../src/data/osr');
const { RACES, raceMaxLevel } = await import('../src/data/races');
const { maxLevel } = await import('../src/data/levels');
const { pdf } = await import('@react-pdf/renderer');
const { SheetDocument } = await import('../src/pdf');
const { PDFDocument } = await import('pdf-lib');
const { writeFileSync } = await import('node:fs');
const { execFileSync } = await import('node:child_process');
const tmp = (await import('node:os')).tmpdir();
const home: Record<string, string> = { shaman: 'torghul', lampkeeper: 'qasirah', dwarf: 'deepcairn', elf: 'sylvaine', halfling: 'the-five-hollows' };
let n = 0, bad = 0;
for (const cls of CLASSES) for (const race of ['classic', 'human', 'delver-gnome', 'shadow-elf', 'ashen-dwarf', 'gnome', 'elf'] as const) {
  if (race === 'classic' ? cls.mode === 'advanced' : cls.mode === 'classic') continue;
  if (race !== 'classic' && race !== 'human' && (raceMaxLevel(RACES.find((r) => r.id === race)!, cls.id, maxLevel(cls.id)) === undefined || cls.homelands)) continue;
  const c = { ...blankCharacter(), rules: race === 'classic' ? 'classic' as const : 'advanced' as const, race: race === 'classic' ? undefined : race,
    method: 'manual' as const, manual: { STR: 16, INT: 16, WIS: 16, DEX: 16, CON: 16, CHA: 16 }, homeland: home[cls.id] ?? 'aurelion',
    classId: cls.id, alignment: cls.alignments?.[0] ?? 'L', gold: 200, name: 'A Rather Long Character Name of Aurelion', detailedEncumbrance: true,
    bought: { Sword: 1, Dagger: 2, Longbow: 1, 'Arrows (quiver of 20)': 2, 'Chain mail': 1, Shield: 1, Backpack: 1, 'Rope (50′)': 1, 'Torches (6)': 2 } };
  c.level = levelCap(c); c.hpRolls = Array(9).fill(5);
  const d = buildSheet(c);
  const bytes = new Uint8Array(await (await pdf(<SheetDocument d={d} />).toBlob()).arrayBuffer());
  const pages = (await PDFDocument.load(bytes)).getPageCount();
  // page 1 must end with the front (its footer), page 2 must be the back, and the spell sheet one page
  const file = resolve(tmp, 'overflow.pdf'); writeFileSync(file, bytes);
  const text = (p: number) => execFileSync('pdftotext', ['-f', String(p), '-l', String(p), file, '-']).toString();
  const ok = text(1).includes('record sheet · front') && text(2).includes('record sheet · back') && text(2).includes('Equipment')
    && (d.caster ? pages >= 4 : pages === 3) && text(pages).includes('background sheet');
  if (!ok) { bad++; console.log('OVERFLOW', race, cls.id, 'L' + c.level, pages, 'pages'); }
  n++;
}
console.log(`checked ${n} sheets; ${bad} overflowed`);
if (bad) process.exit(1);
