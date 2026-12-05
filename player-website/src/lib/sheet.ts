import {
  ABILITIES, ABILITY_NAMES, ALIGNMENT_NAMES, SAVE_NAMES, chaReactions, chaRetainers, classById, initiativeMod, openDoors, stdMod,
  type Ability,
} from '../data/ose';
import { classSkills, nextLevelXp, ordinal, rowAt, spellList, spellsPerDay, thiefSkills, turning, type SpellInfo } from '../data/levels';
import { resilienceBonus, type RaceDef } from '../data/races';
import { PG } from '../data/pg.generated';
import { faithById, familyStoryFor, homelandById, peopleFor } from '../data/setting';
import { regionOf, standingRow, verseLine } from '../data/regions';
import {
  armourClass, hitDie, levelCap, raceOf, encumbrance, equipmentWarnings, favoredWeapons, finalScores, freeItems, godOf, hitPoints, itemByName, languages, movement, spent, xpBonus, type Character,
} from './character';
import { plain } from './inline';

const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);
const plus = (n: number) => (n >= 0 ? `+${n}` : `${n}`);
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

/** "one 1st-level spell", "two 1st-level, two 2nd-level and one 3rd-level spells". */
export function spellCount(perDay: number[]): string {
  const parts = perDay.map((n, k) => (n ? `${WORDS[n] ?? n} ${ordinal(k + 1)}-level` : '')).filter(Boolean);
  const total = perDay.reduce((a, b) => a + b, 0);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts[0];
  return `${list} spell${total > 1 ? 's' : ''}`;
}

/** A faith's name for the sheet: the demihumans' section is named by the god's people. */
function faithLabel(id: string, title: string, god?: string): string {
  if (id !== 'the-demihumans-and-humanoids') return title.split(':').slice(-1)[0].trim().replace(/^./, (ch) => ch.toUpperCase());
  if (god && /Corellon|Rillifane|Sashelas/.test(god)) return 'The elven gods';
  if (god === 'Aelvorn') return 'Aelvorn, the Light Below';
  if (god && /Moradin|Clanggedin|Dumathoin|Abbathor/.test(god)) return 'The dwarven gods';
  if (god === 'Yondalla') return 'Yondalla';
  if (god === 'Garl Glittergold') return 'The gnome gods';
  return 'The gods of the demihumans';
}

/** OSE's adventuring skills, as the official sheet lists them: by race, and by class for foragers. */
export function adventuringSkills(race: RaceDef, cls?: string, str?: number) {
  const wild = cls === 'barbarian' || cls === 'ranger';
  return [
    { name: 'Listen at door', value: `${race.listen}-in-6` },
    { name: 'Find secret door', value: `${race.secretDoors}-in-6` },
    { name: 'Find room trap', value: `${race.roomTraps}-in-6` },
    { name: 'Open stuck door', value: str ? `${openDoors(str)}-in-6` : '—' },
    { name: 'Forage / hunt', value: wild ? '2-in-6 / 5-in-6' : '1-in-6' },
  ];
}

export interface SheetData {
  name: string; className: string; race: string; level: number; homeland: string; people: string; alignment: string;
  faith: string; god: string; favored: string;
  abilities: { key: Ability; name: string; score: number; mod: string; note: string }[];
  hp: string; hitDie: string; ac: string; acNote: string; thac0: string; attack: string[];
  saves: { name: string; value: number }[]; magicSave: string;
  xp: string; nextLevel: string; xpBonus: string; maxLevel: number;
  abilitiesText: string[]; armour: string; weapons: { name: string; damage: string; qualities: string }[];
  gear: string[]; gold: string; caster: boolean; arcane: boolean; spellsPerDay: string; spellList: string; spellNote: string;
  spellLevels: { level: number; perDay: number; book: SpellInfo[]; today: string[] }[];
  movement: string; encumbrance: string; unarmouredAc: string;
  /** Plain numbers for the record sheet's boxes. */
  move: { base: number; encounter: number; overland: number };
  enc?: { tr: number; eq: number; total: number };
  mods: { melee: string; missile: string; init: string; reactions: string; con: string; dexAc: string; magic: string };
  thac0Num: number; attackBonus: string; acDesc: string; gp: string; xpNext: string; skills: { name: string; value: string }[]; warnings: string[];
  languages: string[]; literacy: string;
  forClerics: string[];
  background: { label: string; value: string }[]; oath: string; notes: string;
  complete: string[];   // missing pieces, if any
}

export function buildSheet(c: Character): SheetData {
  const s = finalScores(c);
  const cls = c.classId ? classById(c.classId) : undefined;
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const god = godOf(c);
  const race = raceOf(c);
  const advanced = c.rules === 'advanced';
  const missing: string[] = [];
  if (advanced && !c.race) missing.push('race');
  if (!s) missing.push('ability scores');
  if (!h) missing.push('homeland');
  if (!cls) missing.push('class');
  if (s && hitPoints(c, s) === undefined) missing.push('hit points');
  if (!c.alignment) missing.push('alignment');
  if (cls?.serves === 'god' && !god) missing.push('god');
  if (c.gold === undefined) missing.push('starting gold');
  const today = Object.values(c.memorised).flat().filter(Boolean);
  const perDay = cls?.spellList ? spellsPerDay(cls.id, c.level) : [];
  if (perDay.some((n) => n > 0) && !today.length) missing.push('spells');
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
  gear.push(...freeItems(c));
  if (c.gift && h) gear.push(`${plain(h.fromHome)} (gift from home)`);
  const B = PG.background;
  const b = c.background;
  const story = h ? familyStoryFor(h.id)?.options : undefined;
  const reg = regionOf(h?.id);
  const st = reg ? standingRow(reg.pg, b.standing) : undefined;
  const bg: { label: string; value: string }[] = [
    { label: 'Trade', value: b.trade !== undefined ? B.trade[b.trade] : '' },
    { label: 'Family', value: b.family !== undefined ? B.family[b.family] : '' },
    { label: 'Owed or owing', value: b.debt !== undefined ? B.debt[b.debt] : '' },
    { label: 'Keepsake', value: b.keepsake !== undefined ? B.keepsake[b.keepsake] : '' },
    { label: 'Family’s story', value: [story && b.story !== undefined ? story[b.story] : '', b.ancestor !== undefined ? `Your ancestor ${B.ancestor[b.ancestor].replace(/^\.\.\.\s*/, '').replace(/^./, (ch) => ch.toLowerCase())}` : ''].filter(Boolean).join('. ') },
    { label: 'Born under', value: b.born !== undefined ? `${B.bornUnder[b.born].month} (${B.bornUnder[b.born].season}): ${B.bornUnder[b.born].folk}` : '' },
    { label: 'What you’ve heard', value: b.heard !== undefined ? B.heard[b.heard] : '' },
    ...(reg ? [
      { label: 'Standing', value: st ? `${st.family.replace(/\*\*([^*]+)\.\*\*.*/, '$1')}; your purse meant ${st.purse}` : '' },
      { label: 'Home', value: b.home !== undefined ? reg.pg.family.home[b.home]?.home.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') ?? '' : '' },
      { label: 'Growing up', value: b.regional !== undefined ? reg.pg.growing.rows[b.regional] : '' },
      ...(reg.pg.verse ? [{ label: 'The verse you want', value: b.verse !== undefined ? verseLine(reg.pg.verse.rows[b.verse], c.name) : '' }] : []),
    ] : []),
  ].map((x) => ({ ...x, value: plain(x.value) }));

  const faith = c.faith ? faithById(c.faith) : undefined;
  const forClerics = cls?.serves === 'lamp'
    ? (faith?.forClerics.filter((l) => l.includes('Path of the Lamp')) ?? [])
    : cls?.serves === 'god' && faith ? faith.forClerics.filter((l) => !l.includes('Path of the Lamp') && !l.includes('Mysteries') || (god?.name === 'Hades' && l.includes('Mysteries'))) : [];

  return {
    name: c.name.trim() || 'Unnamed adventurer',
    className: cls ? (advanced && race.id !== 'human' ? `${race.name} ${cls.name.toLowerCase()}` : cls.name) : '—', level: c.level,
    race: race.name,
    homeland: h?.name ?? '—', people: c.homeland ? peopleFor(c.homeland, c.classId, advanced ? race.id : undefined) : '—',
    alignment: c.alignment ? ALIGNMENT_NAMES[c.alignment] : '—',
    faith: cls?.serves === 'lamp' ? 'The Path of the Lamp' : faith ? faithLabel(faith.id, faith.title, god?.name) : '—',
    god: cls?.serves === 'lamp' ? 'The Lamp' : god ? `${god.full} (${god.alignment})` : (c.god ?? '—'),
    favored: fav.join(' or '),
    abilities: ABILITIES.map((a) => ({ key: a, name: ABILITY_NAMES[a], score: scores[a], mod: s ? sign(stdMod(scores[a])) : '', note: notes[a] })),
    hp: s ? String(hitPoints(c, s) ?? '—') : '—',
    hitDie: cls ? `${rowAt(cls.id, c.level).hd.replace('*', '')} HD (d${hitDie(c)})` : '—',
    ac: ac ? `${ac.desc} [${ac.asc}]` : '—',
    acNote: ac ? `${ac.armour}${ac.shield ? ', shield' : ''}${s && stdMod(s.DEX) ? `, DEX ${sign(stdMod(s.DEX))}` : ''}` : '',
    thac0: cls ? `${rowAt(cls.id, c.level).thac0} [${plus(rowAt(cls.id, c.level).attackBonus)}]` : '19 [+0]',
    attack: s ? [`Melee ${sign(stdMod(s.STR))} to hit and damage`, `Missile ${sign(stdMod(s.DEX) + (race.id === 'halfling' ? 1 : 0))} to hit`] : [],
    saves: cls ? rowAt(cls.id, c.level).saves.map((v, i) => ({ name: SAVE_NAMES[i], value: v })) : [],
    magicSave: s && stdMod(s.WIS) ? `${sign(stdMod(s.WIS))} to saves against magic (Wisdom)` : '',
    xp: c.xp.toLocaleString('en-US'),
    nextLevel: cls ? (c.level >= levelCap(c) || nextLevelXp(cls.id, c.level) === null ? 'Maximum level' : `${nextLevelXp(cls.id, c.level)!.toLocaleString('en-US')} for level ${c.level + 1}`) : '—',
    xpBonus: s && cls ? `${sign(xpBonus(c, s))}%` : '—', maxLevel: cls ? levelCap(c) : 0,
    abilitiesText: cls ? [
      ...(advanced && race.id !== 'human' ? [`${race.name}: ${race.abilities.map((a) => a.replace(/\.$/, '')).join('; ')}.`] : []),
      ...(race.resilience && advanced && s ? [`Resilience: +${resilienceBonus(s.CON)} to saves against ${race.resilience}.`] : []),
      ...(advanced && race.size ? [race.size === 'small' ? 'Small weapons only; armour tailored to size.' : 'No longbows or two-handed swords.'] : []),
      ...levelAbilities(cls.abilities, c.level, cls.skills),
    ] : [], armour: cls?.armour ?? '',
    weapons, gear,
    gold: c.gold !== undefined ? `${c.gold - spent(c)} gp (of ${c.gold})` : '—',
    caster: !!cls?.spellList, arcane: cls?.spellList === 'magic-user' || cls?.spellList === 'illusionist',
    spellsPerDay: !cls?.spellList ? '' : perDay.some((n) => n > 0)
      ? `${spellCount(perDay)} a day, ${cls.spellList === 'magic-user' || cls.spellList === 'illusionist' ? 'memorised each morning from your spell book' : 'prayed for each morning'}`
      : `None yet; from ${ordinal(cls.spellsFromLevel ?? 2)} level, prayed for each morning`,
    spellList: cls?.spellList === 'magic-user' ? 'Magic-user' : cls?.spellList === 'illusionist' ? 'Illusionist'
      : cls?.spellList === 'druid' ? (cls.id === 'shaman' ? 'Druid, with your homeland’s swaps' : 'Druid') : cls?.spellList === 'cleric' ? 'Cleric' : '',
    spellNote: perDay.some((n) => n > 0) && !today.length ? 'No spells chosen yet: choose them on the Spells step.' : '',
    spellLevels: cls?.spellList ? Object.entries(spellList(cls.id, c.homeland)).map(([lv, spells]) => ({
      level: Number(lv), perDay: perDay[Number(lv) - 1] ?? 0,
      book: spells.filter((sp) => c.spellBook.includes(sp.name)),
      today: (c.memorised[Number(lv)] ?? []).filter(Boolean),
    })) : [],
    move: movement(c),
    enc: c.detailedEncumbrance ? (({ tr, eq, total }) => ({ tr, eq, total }))(encumbrance(c)) : undefined,
    mods: {
      melee: s ? sign(stdMod(s.STR)) : '', missile: s ? sign(stdMod(s.DEX) + (race.id === 'halfling' ? 1 : 0)) : '',
      init: s ? sign(initiativeMod(s.DEX)) : '', reactions: s ? sign(chaReactions(s.CHA)) : '',
      con: s ? sign(stdMod(s.CON)) : '', dexAc: s ? sign(stdMod(s.DEX)) : '', magic: s ? sign(stdMod(s.WIS)) : '',
    },
    thac0Num: cls ? rowAt(cls.id, c.level).thac0 : 19,
    attackBonus: plus(cls ? rowAt(cls.id, c.level).attackBonus : 0),
    acDesc: ac ? `${ac.armour === 'None' ? 'No armour' : ac.armour}${ac.shield ? ' and shield' : ''}` : '',
    gp: c.gold !== undefined ? String(c.gold - spent(c)) : '',
    xpNext: cls && c.level < levelCap(c) && nextLevelXp(cls.id, c.level) !== null ? nextLevelXp(cls.id, c.level)!.toLocaleString('en-US') : '',
    movement: (() => { const m = movement(c); return `${m.base}′ (${m.encounter}′) · ${m.overland} miles a day`; })(),
    encumbrance: c.detailedEncumbrance ? (() => { const e = encumbrance(c); return `${e.total.toLocaleString('en-US')} coins (equipment ${e.eq}, coins ${e.tr})`; })() : '',
    unarmouredAc: s ? `${9 - stdMod(s.DEX)} [${10 + stdMod(s.DEX)}]` : '—',
    skills: adventuringSkills(race, cls?.id, s?.STR),
    warnings: equipmentWarnings(c),
    languages: [...lang.known, ...c.extraLanguages.map((x) => x.trim()).filter(Boolean)], literacy: lang.literacy,
    forClerics: forClerics.map(plain),
    background: bg, oath: b.oath ?? '', notes: c.notes,
    complete: missing,
  };
}

/** Class abilities with the numbers that change with level filled in. */
function levelAbilities(text: string[], level: number, skills?: string): string[] {
  return text.map((t) => {
    if (t.startsWith('Thief skills:')) return thiefSkills(level);
    if (t.startsWith('Illiterate at 1st level')) return level > 1 ? '' : t;
    if (skills && /^(Acrobat skills|Assassin skills|Barbarian skills|Tracking):/.test(t)) return classSkills(skills, level);
    if (t.startsWith('Turning the undead from 3rd level')) return level >= 3 ? `Turning the undead as a cleric two levels lower (${turning(level - 2)}).` : t;
    if (t.startsWith('Turning the undead:')) return `Turning the undead: roll 2d6 against the undead’s Hit Dice (${turning(level)}).`;
    if (t.startsWith('Turns undead and ghuls at +1 level')) return `Turns undead and ghuls at +1 level (${turning(level + 1)}).`;
    if (t.startsWith('Speaking with spirits:')) return `${t} (${turning(level)}).`;
    return t;
  }).filter(Boolean);
}
