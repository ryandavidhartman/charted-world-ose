// Fill the official Old-School Essentials character sheet (a fillable PDF, © Necrotic Gnome, free from
// ose-rpg.com) with a character, and append the Charted World spell and background pages.
// The sheet itself is not part of this repository: copy it into public/ose-sheet/ (see README).
import { PDFDocument, PDFTextField, PDFCheckBox } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { classById, initiativeMod, openDoors, stdMod, chaReactions } from './data/ose';
import { rowAt } from './data/levels';
import { homelandById } from './data/setting';
import { encumbrance, raceOf, finalScores, freeItems, itemByName, movement, type Character } from './lib/character';
import type { SheetData } from './lib/sheet';

import { OFFICIAL_FILES, base, type OfficialVariant } from './officialFiles';
export type { OfficialVariant };
const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);

async function bytes(url: string) {
  if (url.startsWith('/') && typeof window === 'undefined') {   // the smoke test, in Node
    const { readFile } = await import('node:fs/promises');
    return new Uint8Array(await readFile(url));
  }
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
}

/** The values for every field of the official sheet. */
export function officialFields(c: Character, d: SheetData, v: OfficialVariant): { text: Record<string, string>; literate: boolean } {
  const s = finalScores(c);
  const cls = c.classId ? classById(c.classId) : undefined;
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const row = cls ? rowAt(cls.id, c.level) : undefined;
  const t: Record<string, string> = {};
  const race = raceOf(c);
  t['Name'] = c.name; t['Class'] = cls?.name ?? ''; t['Level'] = String(c.level);
  t['Race'] = race.id !== 'human' ? race.name : `Human${d.people !== '—' ? ` (${d.people.replace(/^The /, '')})` : ''}`;
  t['Alignment'] = d.alignment === '—' ? '' : d.alignment;
  t['Title'] = '';
  if (s) {
    for (const a of ['STR', 'INT', 'WIS', 'DEX', 'CON', 'CHA'] as const) t[a] = String(s[a]);
    t['STR Melee Mod'] = sign(stdMod(s.STR));
    t['DEX Missile Mod'] = sign(stdMod(s.DEX) + (race.id === 'halfling' ? 1 : 0));
    t['DEX AC Mod'] = sign(stdMod(s.DEX));
    t['CON HP Mod'] = sign(stdMod(s.CON));
    t['Magic Save Mod'] = sign(stdMod(s.WIS));
    t['Initiative DEX Mod'] = sign(initiativeMod(s.DEX));
    t['Reactions CHA Mod'] = sign(chaReactions(s.CHA));
    t['Unarmoured AC'] = `${9 - stdMod(s.DEX)} [${10 + stdMod(s.DEX)}]`;
    t['Open Stuck Door'] = String(openDoors(s.STR));
  }
  if (row) {
    const [dth, wnd, par, brt, spl] = row.saves;
    Object.assign(t, { 'Death Save': String(dth), 'Wands Save': String(wnd), 'Paralysis Save': String(par), 'Breath Save': String(brt), 'Spells Save': String(spl) });
    t['Attack Bonus'] = sign(row.attackBonus);
    for (let ac = 9; ac >= 0; ac--) t[ac === 0 ? 'THAC0' : `THAC${ac}`] = String(Math.min(20, Math.max(2, row.thac0 - ac)));
  }
  t['HP'] = d.hp === '—' ? '' : d.hp; t['Max HP'] = t['HP'];
  t['AC'] = d.ac === '—' ? '' : d.ac;
  // adventuring skills, by race; barbarians and rangers forage and hunt for the party
  const wild = cls?.id === 'barbarian' || cls?.id === 'ranger';
  t['Forage'] = wild ? '2' : '1'; t['Hunt'] = wild ? '5' : '1';
  t['Find Room Trap'] = String(race.roomTraps);
  t['Find Secret Door'] = String(race.secretDoors);
  t['Listen at Door'] = String(race.listen);
  const mv = movement(c);
  t['Encounter Movement'] = `${mv.encounter}'`; t['Exporation Movement'] = `${mv.base}'`; t['Overland Movement'] = String(mv.overland);
  if (c.detailedEncumbrance && v === 'standard') {
    const e = encumbrance(c);
    t['Treasure Encumbrance'] = String(e.tr); t['Equipment Encumbrance'] = String(e.eq); t['Total Encumbrance'] = String(e.total);
  }
  t['Languages'] = d.languages.join(', ');
  t['Abilities, Skills, Weapons'] = [
    ...d.abilitiesText,
    `Armour: ${d.armour}. Weapons: ${cls?.weapons ?? ''}.`,
    ...(d.favored ? [`Favored weapon of ${d.god.split(' (')[0]}: ${d.favored}.`] : []),
    ...(d.caster ? [`Spells: ${d.spellsPerDay} (see the spell sheet).`] : []),
  ].join('\n');
  t['Description'] = [
    h ? h.name : '', d.god !== '—' ? (cls?.serves === 'lamp' ? 'Keeps the Path of the Lamp' : `Serves ${d.god}`) : '',
    d.oath ? `“${d.oath}”` : '',
  ].filter(Boolean).join('\n');

  // equipment
  const weapons = Object.entries(c.bought).map(([n, q]) => ({ i: itemByName(n), q })).filter((x) => x.i?.kind === 'weapon');
  const armour = Object.entries(c.bought).map(([n, q]) => ({ i: itemByName(n), q })).filter((x) => x.i?.kind === 'armour' || x.i?.kind === 'shield');
  const gear = Object.entries(c.bought).map(([n, q]) => ({ i: itemByName(n), q })).filter((x) => x.i?.kind === 'gear' || x.i?.kind === 'ammo');
  const label = (n: string, q: number) => (q > 1 ? `${n} ×${q}` : n);
  const weaponLines = weapons.map(({ i, q }) => `${label(i!.name, q)}: ${i!.damage}; ${i!.qualities?.toLowerCase()}`);
  const armourLines = armour.map(({ i }) => (i!.kind === 'shield' ? 'Shield (+1 AC)' : `${i!.name} (AC ${i!.ac} [${19 - i!.ac!}])`));
  const free = freeItems(c);
  const gift = c.gift && h ? `${h.fromHome.replace(/\*/g, '')} (gift from home)` : '';
  if (v === 'standard') {
    t['Weapons and Armour'] = [...weaponLines, ...armourLines].join('\n');
    t['Equipment'] = [...gear.map(({ i, q }) => label(i!.name, q)), ...free, gift].filter(Boolean).join('\n');
  } else {
    [...weapons.map(({ i, q }) => label(i!.name, q)), ...armour.map(({ i }) => i!.name)].slice(0, 9).forEach((x, k) => { t[`Equipped ${k + 1}`] = x; });
    [...gear.map(({ i, q }) => label(i!.name, q)), ...free, ...(gift ? [gift] : [])].slice(0, 16).forEach((x, k) => { t[`Packed ${k + 1}`] = x; });
    t['Unencumbering Items'] = '';
  }
  if (c.gold !== undefined) t['GP'] = d.gold.split(' ')[0];
  t['XP'] = String(c.xp);
  t['XP for Next Level'] = row && cls && c.level < cls.maxLevel ? d.nextLevel.split(' ')[0] : '';
  t['PR XP Bonus'] = d.xpBonus === '—' ? '' : d.xpBonus;
  t['Notes'] = [
    ...(v === 'item-encumbrance' && c.gold !== undefined ? [`Coins: ${d.gold.split(' ')[0]} gp`] : []),
    ...d.background.filter((b) => b.value).map((b) => `${b.label}: ${b.value}`),
    d.notes,
  ].filter(Boolean).join('\n');
  return { text: t, literate: !!s && s.INT >= 9 && !(cls?.id === 'barbarian' && c.level === 1) };
}

/** Which official sheet a PDF is, by its form fields; null if it isn't the official OSE sheet. */
export async function officialVariantOf(pdfBytes: Uint8Array): Promise<OfficialVariant | null> {
  try {
    const names = new Set((await PDFDocument.load(pdfBytes)).getForm().getFields().map((f) => f.getName()));
    if (!['THAC0', 'Death Save', 'Spells Save', 'Open Stuck Door', 'Listen at Door'].every((n) => names.has(n))) return null;
    return names.has('Equipped 1') && names.has('Packed 1') ? 'item-encumbrance' : names.has('Weapons and Armour') ? 'standard' : null;
  } catch { return null; }
}

/** The official sheet, filled in and still editable, followed by the Charted World pages.
 *  `own` is the player's own copy, picked in the browser; otherwise the copy installed on the site. */
export async function officialSheetBlob(c: Character, d: SheetData, v: OfficialVariant, own?: Uint8Array): Promise<Blob> {
  const doc = await PDFDocument.load(own ?? await bytes(`${base}${OFFICIAL_FILES[v]}`));
  doc.registerFontkit(fontkit);
  // no ligatures: a form field's appearance can't draw them ("fled" came out "fl ed")
  const font = await doc.embedFont(await bytes(`${base}fonts/EBGaramond-Regular.ttf`), { subset: false, features: { liga: false, clig: false, dlig: false } });
  const form = doc.getForm();
  const { text, literate } = officialFields(c, d, v);
  for (const f of form.getFields()) {
    const name = f.getName();
    if (f instanceof PDFTextField && name in text) {
      if (name === 'Description') f.enableMultiline();   // a one-line field on the sheet; it needs several
      f.setText(text[name] || undefined);
      const big = f.isMultiline();
      const long = (text[name] ?? '').length;
      const slot = /^(Equipped|Packed) /.test(name);
      f.setFontSize(big ? (long > 900 ? 7.5 : long > 500 ? 8.5 : name === 'Description' ? 9 : 10) : name.startsWith('THAC') || slot ? 10 : long > 14 ? 9 : 12);
    }
    if (f instanceof PDFCheckBox && name === 'Literacy') { if (literate) f.check(); else f.uncheck(); }
  }
  form.updateFieldAppearances(font);

  // the Charted World pages (spell sheet for casters, background), drawn at A4 to match
  const { sheetExtrasBytes } = await import('./pdf');
  const extras = await PDFDocument.load(await sheetExtrasBytes(d));
  for (const p of await doc.copyPages(extras, extras.getPageIndices())) doc.addPage(p);
  doc.setTitle(`${d.name}: a character of the Charted World`);
  const out = await doc.save();
  return new Blob([out as BlobPart], { type: 'application/pdf' });
}
