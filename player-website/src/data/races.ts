// OSE Advanced Fantasy races (OSE Player's Book pp. 30-39), and where each fits in the Charted World
// (the Player's Guide, Classes in the Charted World: Advanced classes).
import type { Ability, ClassId } from './osr';
import { baseHome, regionalRaces } from './regions';

export type RaceId = 'human' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'halfling' | 'shadow-elf' | 'ashen-dwarf' | 'half-orc' | 'delver-gnome';

export interface RaceDef {
  id: RaceId;
  name: string;
  minimums: Partial<Record<Ability, number>>;
  mods: Partial<Record<Ability, number>>;
  languages: string[];
  /** Classes open to the race, with each one's maximum level; undefined = every class, unlimited (humans). */
  classes?: Partial<Record<ClassId, number>>;
  /** Classes the OSE book marks "may only exist as NPCs in some settings (referee's option)". */
  npcOption?: ClassId[];
  abilities: string[];
  /** Weapon size: small races use OSE's small-weapons list; dwarves and ashen dwarves no longbows or two-handed swords. */
  size?: 'small' | 'small-normal';
  /** Saving throw bonus by CON (dwarf, ashen dwarf, halfling, gnome): which saves it covers. */
  resilience?: string;
  /** Not placed in the Charted World by the Player's Guide: the GM must agree. */
  gmPermission?: boolean;
  listen: number; secretDoors: number; roomTraps: number;
  /** Homelands the race comes from in the Charted World (undefined = any human homeland). */
  homelands?: string[];
  /** The Player's Guide's names table to use, when the race has its own. */
  people?: string;
}

const COMMON = 'Aurelian (Common)';
const VALDREN = ['valdren-the-tuath', 'valdren-the-aurelians'];
export const DEMIHUMAN_HOMELANDS = ['sylvaine', 'deepcairn', 'the-five-hollows'];

export const RACES: RaceDef[] = [
  {
    id: 'human', name: 'Human', minimums: {}, mods: {}, languages: ['Alignment', COMMON], abilities: [],
    listen: 1, secretDoors: 1, roomTraps: 1,
  },
  {
    id: 'dwarf', name: 'Dwarf', minimums: { CON: 9 }, mods: { CHA: -1, CON: 1 }, people: 'Dwarves',
    languages: ['Alignment', COMMON, 'Dwarvish', 'Gnomish', 'Goblin', 'Kobold'],
    classes: { assassin: 9, cleric: 8, fighter: 10, thief: 9 }, npcOption: ['cleric'], size: 'small-normal',
    resilience: 'poison, wands, spells, rods and staves',
    abilities: ['Detect construction tricks: 2-in-6.', 'Detect room traps: 2-in-6.', 'Infravision 60′.', 'Listening at doors: 2-in-6.'],
    listen: 2, secretDoors: 1, roomTraps: 2,
    homelands: ['deepcairn', 'callowmere', 'the-fjordlands', 'saltmere'],
  },
  {
    id: 'elf', name: 'Elf', minimums: { INT: 9 }, mods: { CON: -1, DEX: 1 }, people: 'Elves',
    languages: ['Alignment', COMMON, 'Elvish', 'Gnoll', 'Hobgoblin', 'Orcish'],
    classes: { acrobat: 10, assassin: 10, cleric: 7, druid: 8, fighter: 7, knight: 11, 'magic-user': 11, ranger: 11, thief: 10 },
    npcOption: ['cleric', 'druid'],
    abilities: ['Detect secret doors: 2-in-6.', 'Immune to ghoul paralysis.', 'Infravision 60′.', 'Listening at doors: 2-in-6.'],
    listen: 2, secretDoors: 2, roomTraps: 1,
    homelands: ['sylvaine', ...VALDREN, 'veyrecourt', 'saltmere'],
  },
  {
    id: 'gnome', name: 'Gnome', minimums: { CON: 9, INT: 9 }, mods: {},
    languages: ['Alignment', COMMON, 'Dwarvish', 'Gnomish', 'Kobold', 'The secret language of burrowing mammals'],
    classes: { assassin: 6, cleric: 7, fighter: 6, illusionist: 7, thief: 8 }, npcOption: ['cleric'], size: 'small',
    resilience: 'wands, spells, rods and staves',
    abilities: ['Defensive bonus: +2 AC against larger-than-human foes.', 'Detect construction tricks: 2-in-6.', 'Infravision 90′.',
      'Listening at doors: 2-in-6.', 'Speaks with burrowing mammals.'],
    listen: 2, secretDoors: 1, roomTraps: 1,
    homelands: [...VALDREN, 'deepcairn'],
  },
  {
    id: 'half-elf', name: 'Half-elf', minimums: { CHA: 9, CON: 9 }, mods: {},
    languages: ['Alignment', COMMON, 'Elvish'],
    classes: { acrobat: 12, assassin: 11, bard: 12, cleric: 5, druid: 12, fighter: 8, knight: 12, 'magic-user': 8, paladin: 12, ranger: 8, thief: 12 },
    abilities: ['Detect secret doors: 2-in-6.', 'Infravision 60′.'],
    listen: 1, secretDoors: 2, roomTraps: 1,
    homelands: [...VALDREN, 'callowmere', 'veyrecourt', 'saltmere'],
  },
  {
    id: 'halfling', name: 'Halfling', minimums: { CON: 9, DEX: 9 }, mods: { DEX: 1, STR: -1 }, people: 'Halflings',
    languages: ['Alignment', COMMON, 'Halfling'],
    classes: { druid: 6, fighter: 6, thief: 8 }, npcOption: ['druid'], size: 'small',
    resilience: 'poison, wands, spells, rods and staves',
    abilities: ['Defensive bonus: +2 AC against larger-than-human foes.', 'Listening at doors: 2-in-6.', 'Missile attack bonus: +1.'],
    listen: 2, secretDoors: 1, roomTraps: 1,
    homelands: ['the-five-hollows', 'callowmere', ...VALDREN, 'corallis', 'saltmere'],
  },
  {
    id: 'shadow-elf', name: 'Shadow elf', minimums: { INT: 9 }, mods: { CON: -1, DEX: 1 }, gmPermission: true,
    languages: ['Alignment', COMMON, 'Deepcommon', 'Elvish', 'Gnomish'],
    classes: { acrobat: 10, assassin: 10, cleric: 11, fighter: 7, knight: 9, 'magic-user': 9, ranger: 9, thief: 11 }, npcOption: ['cleric'],
    abilities: ['Detect secret doors: 2-in-6.', 'Immune to ghoul paralysis.', 'Infravision 90′.',
      'Innate magic: darkness once a day from 2nd level; detect magic once a day from 4th.',
      'Light sensitivity: −2 to hit and −1 AC in bright light.', 'Listening at doors: 2-in-6.'],
    listen: 2, secretDoors: 2, roomTraps: 1,
  },
  {
    id: 'ashen-dwarf', name: 'Ashen dwarf', minimums: { CON: 9, INT: 9 }, mods: { CHA: -1, CON: 1 }, gmPermission: true,
    languages: ['Alignment', COMMON, 'Deepcommon', 'Dwarvish', 'Gnomish', 'Goblin', 'Kobold'],
    classes: { assassin: 9, cleric: 8, fighter: 9, thief: 9 }, npcOption: ['cleric'], size: 'small-normal',
    resilience: 'poison, wands, paralysis, spells, rods and staves',
    abilities: ['Detect construction tricks: 2-in-6.', 'Detect room traps: 2-in-6.', 'Infravision 90′.',
      'Light sensitivity: −2 to hit and −1 AC in bright light.', 'Listening at doors: 2-in-6.', 'Stealth underground: 50% to move silently.'],
    listen: 2, secretDoors: 1, roomTraps: 2,
  },
  {
    id: 'half-orc', name: 'Half-orc', minimums: {}, mods: { CHA: -2, CON: 1, STR: 1 }, gmPermission: true,
    languages: ['Alignment', COMMON, 'Orcish'],
    classes: { acrobat: 8, assassin: 8, cleric: 4, fighter: 10, thief: 8 },
    abilities: ['Infravision 60′.'],
    listen: 1, secretDoors: 1, roomTraps: 1,
  },
  {
    id: 'delver-gnome', name: 'Delver gnome', minimums: { CON: 9 }, mods: {}, gmPermission: true,
    languages: ['Alignment', COMMON, 'Deepcommon', 'Gnomish', 'Dwarvish', 'Kobold', 'The language of earth elementals'],
    classes: { assassin: 8, cleric: 7, fighter: 6, illusionist: 7, thief: 8 }, npcOption: ['cleric'], size: 'small',
    abilities: ['Blend into stone: 4-in-6 in gloom, 2-in-6 in good light, while still and silent.',
      'Defensive bonus: +2 AC against larger-than-human foes.', 'Detect construction tricks: 2-in-6.',
      'Illusion resistance: +2 to saves against illusions.', 'Infravision 90′.',
      'Light sensitivity: −2 to hit and −1 AC in bright light.', 'Listening at doors: 2-in-6.'],
    listen: 2, secretDoors: 1, roomTraps: 1,
  },
];
export const raceById = (id: RaceId) => RACES.find((r) => r.id === id)!;

/** OSE's CON-based resilience bonus (dwarves, ashen dwarves, gnomes, halflings). */
export function resilienceBonus(con: number) { return con <= 6 ? 0 : con <= 10 ? 2 : con <= 14 ? 3 : con <= 17 ? 4 : 5; }

/** Whether a race can come from a homeland in the Charted World. */
export function raceAllowed(r: RaceDef, regional: string): { ok: boolean; why?: string } {
  const only = regionalRaces(regional);
  if (only) return only.includes(r.id) ? { ok: true } : { ok: false, why: 'Not from this homeland.' };
  const homeland = baseHome(regional);
  if (r.id === 'human') return DEMIHUMAN_HOMELANDS.includes(homeland) ? { ok: false, why: 'This homeland is a demihuman land.' } : { ok: true };
  if (r.homelands) return r.homelands.includes(homeland) ? { ok: true } : { ok: false, why: `No ${r.name.toLowerCase()} families live in this land.` };
  return DEMIHUMAN_HOMELANDS.includes(homeland) && homeland !== 'deepcairn' ? { ok: false, why: 'Not from this homeland.' } : { ok: true };
}

/** The race's maximum level in a class, or undefined when the race can't take it. */
export function raceMaxLevel(r: RaceDef, cls: ClassId, classMax: number): number | undefined {
  if (!r.classes) return classMax;
  const n = r.classes[cls];
  return n === undefined ? undefined : Math.min(n, classMax);
}
