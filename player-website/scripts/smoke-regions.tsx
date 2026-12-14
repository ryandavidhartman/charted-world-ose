// The regional Player's Guides: every regional homeland offers classes, faiths, a family story and names,
// and a Valdrenese character with every regional table filled in exports cleanly.
//   npx tsx scripts/smoke-regions.tsx <out dir>
import React from 'react';
import { resolve } from 'node:path';
(globalThis as { React?: unknown }).React = React;
(globalThis as { crypto?: Crypto }).crypto ??= (await import('node:crypto')).webcrypto as Crypto;
(globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ = resolve(import.meta.dirname, '../public') + '/';
const { blankCharacter } = await import('../src/lib/character');
const { buildSheet } = await import('../src/lib/sheet');
const { CLASSES } = await import('../src/data/osr');
const { RACES, raceAllowed } = await import('../src/data/races');
const { HOMELANDS, classAllowed, faithsFor, familyStoryFor, godsOf } = await import('../src/data/setting');
const { REGIONS, regionalNames, rollPeople, homeModifier, homeRowIndex } = await import('../src/data/regions');
const { renderToFile } = await import('@react-pdf/renderer');
const { SheetDocument } = await import('../src/pdf');
const outDir = process.argv[2] ?? (await import('node:os')).tmpdir();

for (const reg of REGIONS) {
  for (const id of Object.keys(reg.rules.homes)) {
    const h = HOMELANDS.find((x) => x.id === id);
    if (!h) throw new Error(`${id}: no homeland`);
    const classic = CLASSES.filter((k) => k.mode !== 'advanced' && classAllowed(k, id).ok).map((k) => k.id);
    const races = RACES.filter((r) => raceAllowed(r, id).ok).map((r) => r.id);
    const story = familyStoryFor(id);
    const names = regionalNames(id).flatMap((n) => n.given);
    const gods = faithsFor(id).flatMap((f) => godsOf(f));
    if (!story || story.options.length !== story.dice || story.options.some((o) => !o)) throw new Error(`${id}: family story ${JSON.stringify(story)}`);
    if (!classic.length && !races.length) throw new Error(`${id}: no class or race`);
    if (!gods.length) throw new Error(`${id}: no gods`);
    console.log(id.padEnd(36), 'classic:', classic.join(',') || '(Advanced only)', '| races:', races.join(','), '| gods', gods.length, '| story 1d' + story.dice, '| names', names.length);
  }
  // the people roll and the home-town modifier at the table's edges
  for (const [st, d] of [[1, 1], [100, 1], [60, 70], [99, 100]] as const) console.log('  people', st, d, '→', rollPeople(reg, st, d).homeland);
  for (const [cls, st] of [['magic-user', 100], ['fighter', 1], ['cleric', 80]] as const) {
    const m = homeModifier(reg, cls, st);
    console.log('  home', cls, st, `+${m}`, 'max →', reg.pg.family.home[homeRowIndex(reg, 20 + m)].home.slice(0, 30), '| min →', reg.pg.family.home[homeRowIndex(reg, 1 + m)].home.slice(0, 30));
  }
}

// a ford-child thief and an Advanced Brasshollow gnome, every regional table filled in
const kits = [
  { homeland: 'valdren-ford-children', classId: 'thief', story: 7, faith: 'valdren-the-old-faith-of-the-tuath', name: 'Titus mac Fergusa' },
  { homeland: 'valdren-the-gnomes-of-brasshollow', rules: 'advanced', race: 'gnome', classId: 'fighter', story: 1, faith: 'the-demihumans-and-humanoids', god: 'Ormund Brightvein', name: 'Orryn Copperkettle', oath: 'Garl’s grin!' },
] as const;
for (const k of kits) {
  const c = blankCharacter();
  Object.assign(c, {
    method: 'manual', manual: { STR: 14, INT: 12, WIS: 10, DEX: 15, CON: 13, CHA: 11 }, hpRolls: [4], gold: 90, alignment: 'N',
    bought: { Dagger: 1, Leather: 1 }, ...k,
    background: { trade: 1, family: 1, story: k.story, standing: 64, home: 3, homeRoll: 'rolled 12 + 2 = 14', regional: 5, verse: 3, oath: 'oath' in k ? k.oath : undefined },
  });
  const d = buildSheet(c);
  if (d.complete.length) throw new Error(`${k.homeland}: incomplete ${d.complete}`);
  const rows = d.background.filter((b) => ['Standing', 'Home', 'Growing up', 'Family’s story', 'The verse you want'].includes(b.label));
  if (rows.length !== 5 || rows.some((r) => !r.value)) throw new Error(`${k.homeland}: background ${JSON.stringify(rows)}`);
  const file = resolve(outDir, `region-${k.homeland}.pdf`);
  await renderToFile(<SheetDocument d={d} />, file);
  console.log('ok', d.className, '|', d.homeland, '|', d.people, '|', rows.map((r) => `${r.label}: ${r.value.slice(0, 40)}`).join(' / '), '→', file);
}
