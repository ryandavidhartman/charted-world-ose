import {
  ABILITIES, ABILITY_NAMES, ALIGNMENT_NAMES, SAVE_NAMES, SPELLS, chaReactions, chaRetainers, classById, initiativeMod, openDoors, stdMod,
  type Ability, type Spell,
} from '../data/ose';
import { PG } from '../data/pg.generated';
import { faithById, homelandById, peopleFor } from '../data/setting';
import {
  armourClass, favoredWeapons, finalScores, godOf, hitPoints, itemByName, languages, spent, xpBonus, type Character,
} from './character';
import { plain } from './inline';

const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);

export interface SheetData {
  name: string; className: string; level: number; homeland: string; people: string; alignment: string;
  faith: string; god: string; favored: string;
  abilities: { key: Ability; name: string; score: number; mod: string; note: string }[];
  hp: string; hitDie: string; ac: string; acNote: string; thac0: string; attack: string[];
  saves: { name: string; value: number }[]; magicSave: string;
  xp: string; xpToSecond: string; xpBonus: string; maxLevel: number;
  abilitiesText: string[]; armour: string; weapons: { name: string; damage: string; qualities: string }[];
  gear: string[]; gold: string; spellBook: string[]; prepared: string[]; spellNote: string; spellDetails: Spell[]; caster: boolean; spellsPerDay: string; spellList: string; languages: string[]; literacy: string;
  forClerics: string[];
  background: { label: string; value: string }[]; oath: string; notes: string;
  complete: string[];   // missing pieces, if any
}

export function buildSheet(c: Character): SheetData {
  const s = finalScores(c);
  const cls = c.classId ? classById(c.classId) : undefined;
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const god = godOf(c);
  const missing: string[] = [];
  if (!s) missing.push('ability scores');
  if (!h) missing.push('homeland');
  if (!cls) missing.push('class');
  if (c.hpRoll === undefined) missing.push('hit points');
  if (!c.alignment) missing.push('alignment');
  if (cls?.serves === 'god' && !god) missing.push('god');
  if (c.gold === undefined) missing.push('starting gold');
  if (cls?.spellsAtFirst && !c.prepared.length) missing.push('spells');
  if (!c.name.trim()) missing.push('name');

  const scores = s ?? ({ STR: 0, INT: 0, WIS: 0, DEX: 0, CON: 0, CHA: 0 } as Record<Ability, number>);
  const notes: Record<Ability, string> = {
    STR: s ? `Melee ${sign(stdMod(s.STR))}; open doors ${openDoors(s.STR)}-in-6` : '',
    INT: '',
    WIS: s ? `Magic saves ${sign(stdMod(s.WIS))}` : '',
    DEX: s ? `AC ${sign(stdMod(s.DEX))}; missile ${sign(stdMod(s.DEX))}; initiative ${sign(initiativeMod(s.DEX))}` : '',
    CON: s ? `Hit points ${sign(stdMod(s.CON))} per die` : '',
    CHA: s ? `Reactions ${sign(chaReactions(s.CHA))}; retainers ${chaRetainers(s.CHA)[0]}, loyalty ${chaRetainers(s.CHA)[1]}` : '',
  };
  const lang = languages(c, s);
  if (s) notes.INT = lang.literacy;
  const ac = s ? armourClass(c, s) : undefined;
  const fav = favoredWeapons(c);
  const weapons = Object.keys(c.bought)
    .map((n) => itemByName(n)).filter((i) => i?.kind === 'weapon')
    .map((i) => ({ name: `${i!.name}${(c.bought[i!.name] ?? 0) > 1 ? ` ×${c.bought[i!.name]}` : ''}${fav.includes(i!.name) ? ' (favored)' : ''}`, damage: i!.damage!, qualities: i!.qualities! }));
  const gear = Object.entries(c.bought)
    .filter(([n]) => { const k = itemByName(n)?.kind; return k === 'gear' || k === 'ammo'; })
    .map(([n, q]) => (q > 1 ? `${n} ×${q}` : n));
  if (c.gift && h) gear.push(`${plain(h.fromHome)} (gift from home)`);
  const B = PG.background;
  const b = c.background;
  const story = h ? (B.familyStory as Record<string, readonly string[]>)[h.id] : undefined;
  const bg: { label: string; value: string }[] = [
    { label: 'Trade', value: b.trade !== undefined ? B.trade[b.trade] : '' },
    { label: 'Family', value: b.family !== undefined ? B.family[b.family] : '' },
    { label: 'Owed or owing', value: b.debt !== undefined ? B.debt[b.debt] : '' },
    { label: 'Keepsake', value: b.keepsake !== undefined ? B.keepsake[b.keepsake] : '' },
    { label: 'Family’s story', value: [story && b.story !== undefined ? story[b.story] : '', b.ancestor !== undefined ? `Your ancestor ${B.ancestor[b.ancestor].replace(/^\.\.\.\s*/, '').replace(/^./, (ch) => ch.toLowerCase())}` : ''].filter(Boolean).join('. ') },
    { label: 'Born under', value: b.born !== undefined ? `${B.bornUnder[b.born].month} (${B.bornUnder[b.born].season}): ${B.bornUnder[b.born].folk}` : '' },
    { label: 'What you’ve heard', value: b.heard !== undefined ? B.heard[b.heard] : '' },
  ].map((x) => ({ ...x, value: plain(x.value) }));

  const faith = c.faith ? faithById(c.faith) : undefined;
  const forClerics = cls?.serves === 'lamp'
    ? (faith?.forClerics.filter((l) => l.includes('Path of the Lamp')) ?? [])
    : cls?.serves === 'god' && faith ? faith.forClerics.filter((l) => !l.includes('Path of the Lamp') && !l.includes('Mysteries') || (god?.name === 'Hades' && l.includes('Mysteries'))) : [];

  return {
    name: c.name.trim() || 'Unnamed adventurer',
    className: cls?.name ?? '—', level: 1,
    homeland: h?.name ?? '—', people: c.homeland ? peopleFor(c.homeland, c.classId) : '—',
    alignment: c.alignment ? ALIGNMENT_NAMES[c.alignment] : '—',
    faith: cls?.serves === 'lamp' ? 'The Path of the Lamp' : faith ? faith.title.split(':').slice(-1)[0].trim() : '—',
    god: cls?.serves === 'lamp' ? 'The Lamp' : god ? `${god.full} (${god.alignment})` : (c.god ?? '—'),
    favored: fav.join(' or '),
    abilities: ABILITIES.map((a) => ({ key: a, name: ABILITY_NAMES[a], score: scores[a], mod: s ? sign(stdMod(scores[a])) : '', note: notes[a] })),
    hp: s && c.hpRoll !== undefined ? String(hitPoints(c, s)) : '—',
    hitDie: cls ? `1d${cls.hitDie}` : '—',
    ac: ac ? `${ac.desc} [${ac.asc}]` : '—',
    acNote: ac ? `${ac.armour}${ac.shield ? ', shield' : ''}${s && stdMod(s.DEX) ? `, DEX ${sign(stdMod(s.DEX))}` : ''}` : '',
    thac0: '19 [+0]',
    attack: s ? [`Melee ${sign(stdMod(s.STR))} to hit and damage`, `Missile ${sign(stdMod(s.DEX) + (cls?.id === 'halfling' ? 1 : 0))} to hit`] : [],
    saves: cls ? cls.saves.map((v, i) => ({ name: SAVE_NAMES[i], value: v })) : [],
    magicSave: s && stdMod(s.WIS) ? `${sign(stdMod(s.WIS))} to saves against magic (Wisdom)` : '',
    xp: '0', xpToSecond: cls ? cls.xpToSecond.toLocaleString('en-US') : '—',
    xpBonus: s && cls ? `${sign(xpBonus(c, s))}%` : '—', maxLevel: cls?.maxLevel ?? 0,
    abilitiesText: cls?.abilities ?? [], armour: cls?.armour ?? '',
    weapons, gear,
    gold: c.gold !== undefined ? `${c.gold - spent(c)} gp (of ${c.gold})` : '—',
    caster: !!cls?.spellList,
    spellsPerDay: !cls?.spellList ? '' : cls.spellsAtFirst
      ? `${cls.spellsAtFirst} first-level spell${cls.spellsAtFirst > 1 ? 's' : ''} a day, ${cls.spellList === 'magic-user' ? 'memorised each morning from your spell book' : 'prayed for each morning'}`
      : 'None at 1st level; from 2nd level, 1 first-level spell a day, prayed for each morning',
    spellList: cls?.spellList === 'magic-user' ? 'Magic-user' : cls?.spellList === 'druid' ? 'Druid (with your homeland’s swaps from 2nd level)' : cls?.spellList === 'cleric' ? 'Cleric' : '',
    spellBook: c.spellBook, prepared: c.prepared,
    spellDetails: cls?.spellList ? SPELLS[cls.spellList].filter((sp) => c.spellBook.includes(sp.name) || c.prepared.includes(sp.name)) : [],
    spellNote: cls?.spellsAtFirst && !c.prepared.length ? 'No spell chosen yet: choose one on the Spells step.' : '',
    languages: [...lang.known, ...c.extraLanguages.map((x) => x.trim()).filter(Boolean)], literacy: lang.literacy,
    forClerics: forClerics.map(plain),
    background: bg, oath: b.oath ?? '', notes: c.notes,
    complete: missing,
  };
}
