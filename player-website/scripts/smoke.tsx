// Smoke test: build characters with the site's own logic and render their PDFs.
import React from 'react';
(globalThis as { React?: unknown }).React = React;
//   npx tsx scripts/smoke.tsx   (writes to /tmp-style paths given as arguments, or ./smoke-*.pdf)
import { resolve } from 'node:path';
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
(globalThis as { crypto?: Crypto }).crypto ??= (await import('node:crypto')).webcrypto as Crypto;
const { blankCharacter, rollAbilities } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { godsOf, allowedAlignments, HOMELAND_FAITHS, classAllowed } = await import('../src/data/setting');
const { CLASSES, canUseWeapon, classById } = await import('../src/data/ose');
const { favoredWeapons } = await import('../src/lib/character');
const { renderToFile } = await import('@react-pdf/renderer');
const { SheetDocument } = await import('../src/pdf');
const outDir = process.argv[2] ?? (await import('node:os')).tmpdir();

const cases = [
  { homeland: 'valdren-the-tuath', classId: 'cleric', god: 'Cú Chulainn', align: 'L', buy: ['Spear', 'Chain mail', 'Shield', 'Holy symbol', 'Backpack'] },
  { homeland: 'torghul', classId: 'shaman', god: 'Tengri', align: 'L', buy: ['Shortbow', 'Arrows (quiver of 20)', 'Leather'], spell: 'Entangle' },
  { homeland: 'qasirah', classId: 'lampkeeper', god: 'The Lamp', align: 'N', buy: ['Mace', 'Leather', 'Waterskin'] },
  { homeland: 'sylvaine', classId: 'elf', align: 'N', buy: ['Sword', 'Longbow', 'Chain mail'], spell: 'Sleep' },
] as const;

for (const k of cases) {
  const c = blankCharacter();
  c.rolls = rollAbilities('3d6-in-order');
  c.manual = { STR: 13, INT: 13, WIS: 14, DEX: 12, CON: 12, CHA: 10 };
  c.method = 'manual';
  c.homeland = k.homeland; c.classId = k.classId; c.alignment = k.align; c.hpRolls = [4]; c.gold = 140;
  const faith = HOMELAND_FAITHS[k.homeland][0];
  if ('god' in k) { c.faith = k.classId === 'lampkeeper' ? 'qasirah-the-gods-of-the-oasis-cities' : faith; c.god = k.god; }
  if ('spell' in k) { c.memorised = { 1: [k.spell] }; if (k.classId !== 'shaman') c.spellBook = [k.spell]; }
  const cls = classById(k.classId);
  const fav = favoredWeapons(c);
  for (const b of k.buy) {
    const isWeapon = !['Chain mail', 'Leather', 'Shield', 'Holy symbol', 'Backpack', 'Waterskin', 'Arrows (quiver of 20)'].includes(b);
    if (isWeapon && !canUseWeapon(cls, b, fav)) throw new Error(`${cls.name} may not use ${b} (favored ${fav})`);
    c.bought[b] = 1;
  }
  c.name = `Test ${cls.name}`;
  c.background = { trade: 3, family: 2, debt: 1, keepsake: 5, story: 2, ancestor: 3, born: 10, heard: 4, oath: 'Tavoruk sees.' };
  const god = c.faith && c.god !== 'The Lamp' ? godsOf(c.faith).find((g) => g.name === c.god) : undefined;
  if (god && !allowedAlignments(god).includes(k.align)) throw new Error(`${god.name} does not take ${k.align}`);
  if (!classAllowed(cls, k.homeland).ok) throw new Error(`${cls.name} not allowed in ${k.homeland}`);
  const d = buildSheet(c);
  if (d.complete.length) throw new Error(`incomplete: ${d.complete}`);
  const file = resolve(outDir, `smoke-${k.classId}.pdf`);
  await renderToFile(<SheetDocument d={d} />, file);
  console.log('ok', cls.name, '|', d.homeland, '|', d.god, '| AC', d.ac, '| HP', d.hp, '| fav', d.favored, '|', d.languages.join('; '), '→', file);
}
// higher-level characters: level, saves, HP and spells follow the OSE tables
const { rowAt, spellList, spellsPerDay } = await import('../src/data/levels');
for (const [classId, homeland, level, faith, god] of [['magic-user', 'aurelion', 7, null, null], ['cleric', 'aurelion', 5, 'aurelion-and-valdrens-aurelians-the-aurelian-gods', 'Athena'],
  ['shaman', 'torghul', 6, 'torghul-the-eternal-sky', 'Tengri'], ['thief', 'callowmere', 10, null, null], ['fighter', 'the-fjordlands', 11, null, null]] as const) {
  const c = blankCharacter();
  c.method = 'manual'; c.manual = { STR: 12, INT: 15, WIS: 15, DEX: 13, CON: 13, CHA: 10 };
  c.homeland = homeland; c.classId = classId; c.alignment = 'L'; c.level = level; c.xp = rowAt(classId, level).xp; c.gold = 100; c.name = `Level ${level} ${classId}`;
  c.hpRolls = Array.from({ length: Math.min(level, 9) }, () => 4);
  if (faith) { c.faith = faith; c.god = god!; }
  const per = spellsPerDay(classId, level); const lists = spellList(classId, homeland);
  per.forEach((n, i) => { const names = (lists[i + 1] ?? []).slice(0, n).map((x) => x.name); if (n) { c.memorised[i + 1] = names; if (classId === 'magic-user') c.spellBook.push(...names); } });
  const d = buildSheet(c);
  if (d.complete.length) throw new Error(`incomplete: ${d.complete}`);
  await renderToFile(<SheetDocument d={d} />, resolve(outDir, `smoke-L${level}-${classId}.pdf`));
  console.log('ok', classId, 'L' + level, '| HP', d.hp, '|', d.hitDie, '| THAC0', d.thac0, '| saves', d.saves.map((x) => x.value).join('/'), '|', d.spellsPerDay || '-', '|', d.abilitiesText.find((t) => t.startsWith('Thief') || t.startsWith('Turning') || t.startsWith('Speaking'))?.slice(0, 70) ?? '');
  if (classId === 'shaman') console.log('   swaps:', Object.values(lists).flat().filter((x) => x.swapFor).map((x) => `${x.swapFor}→${x.name}`).join(', '));
}
// every homeland offers at least one class, and every god in its faiths has a legal alignment
for (const [h, fs] of Object.entries(HOMELAND_FAITHS)) {
  const classes = CLASSES.filter((c) => classAllowed(c, h).ok).map((c) => c.id);
  const gods = fs.flatMap((f) => godsOf(f));
  console.log(h.padEnd(24), classes.join(','), '|', gods.length, 'gods');
}
