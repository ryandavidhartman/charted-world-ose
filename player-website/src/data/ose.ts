// Old-School Essentials rules data for 1st-level characters: Classic Fantasy
// classes (with race-as-class demihumans), plus the Player's Guide's Shaman and
// the lampkeeper. Numbers are from the OSE Player's Book (2026 edition).

export type Ability = 'STR' | 'INT' | 'WIS' | 'DEX' | 'CON' | 'CHA';
export const ABILITIES: Ability[] = ['STR', 'INT', 'WIS', 'DEX', 'CON', 'CHA'];
export const ABILITY_NAMES: Record<Ability, string> = {
  STR: 'Strength', INT: 'Intelligence', WIS: 'Wisdom', DEX: 'Dexterity', CON: 'Constitution', CHA: 'Charisma',
};

export type Alignment = 'L' | 'N' | 'C';
export const ALIGNMENT_NAMES: Record<Alignment, string> = { L: 'Lawful', N: 'Neutral', C: 'Chaotic' };

export type ClassId =
  | 'cleric' | 'fighter' | 'magic-user' | 'thief' | 'dwarf' | 'elf' | 'halfling' | 'shaman' | 'lampkeeper';

export type SpellList = 'magic-user' | 'druid' | 'cleric';

export interface ClassDef {
  id: ClassId;
  name: string;
  hitDie: number;            // sides of the Classic hit die
  primes: Ability[];
  minimums: Partial<Record<Ability, number>>;
  maxLevel: number;
  xpToSecond: number;
  saves: [number, number, number, number, number]; // D W P B S
  armour: string;
  weapons: string;
  /** Which weapons the class may use; the god's favored weapon is added separately for clerics and shamans. */
  weaponRule: 'any' | 'blunt' | 'mu' | 'druid' | 'small-normal' | 'halfling';
  /** Armour the class may wear: leather/chain/plate, and whether shields are allowed. */
  armourAllowed: { armours: ('Leather' | 'Chain mail' | 'Plate mail')[]; shield: boolean };
  spellsAtFirst: number;
  spellList?: SpellList;
  languages?: string[];      // demihuman class languages ("Common" is Aurelian in the Charted World)
  cannotLower?: Ability[];
  serves: 'god' | 'lamp' | 'none';
  abilities: string[];
  homelands?: string[];      // restricted to these homeland ids
}

export const CLASSES: ClassDef[] = [
  {
    id: 'cleric', name: 'Cleric', hitDie: 6, primes: ['WIS'], minimums: {}, maxLevel: 14, xpToSecond: 1500,
    saves: [11, 12, 14, 16, 15], armour: 'Any, including shields', weapons: 'Blunt weapons only, and your god’s favored weapon',
    weaponRule: 'blunt', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, spellList: 'cleric', serves: 'god',
    abilities: [
      'Divine magic: prays for spells from 2nd level (cleric list).',
      'Turning the undead: roll 2d6 (at 1st level: skeleton 7+, zombie 9+, ghoul 11+).',
      'Must carry a holy symbol, and keep the rules of their faith.',
    ],
  },
  {
    id: 'fighter', name: 'Fighter', hitDie: 8, primes: ['STR'], minimums: {}, maxLevel: 14, xpToSecond: 2000,
    saves: [12, 13, 14, 15, 16], armour: 'Any, including shields', weapons: 'Any',
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, serves: 'none',
    abilities: ['Trained in all weapons and armour.', 'May build a stronghold; a title at 9th level.'],
  },
  {
    id: 'magic-user', name: 'Magic-User', hitDie: 4, primes: ['INT'], minimums: {}, maxLevel: 14, xpToSecond: 2500,
    saves: [13, 14, 13, 16, 15], armour: 'None', weapons: 'Dagger, staff (optional)',
    weaponRule: 'mu', armourAllowed: { armours: [], shield: false },
    spellsAtFirst: 1, spellList: 'magic-user', serves: 'none',
    abilities: ['Arcane magic: one 1st-level spell a day, from a spell book (your referee may choose the spells in it).'],
  },
  {
    id: 'thief', name: 'Thief', hitDie: 4, primes: ['DEX'], minimums: {}, maxLevel: 14, xpToSecond: 1200,
    saves: [13, 14, 13, 16, 15], armour: 'Leather, no shields', weapons: 'Any',
    weaponRule: 'any', armourAllowed: { armours: ['Leather'], shield: false },
    spellsAtFirst: 0, cannotLower: ['STR'], serves: 'none',
    abilities: [
      'Thief skills: climb sheer surfaces 87%, find/remove traps 10%, hear noise 1–2 (d6), hide in shadows 10%, move silently 20%, open locks 15%, pick pockets 20%.',
      'Back-stab: +4 to hit and double damage when attacking unnoticed from behind.',
      'Read languages at 4th level; scrolls at 10th.',
    ],
  },
  {
    id: 'dwarf', name: 'Dwarf', hitDie: 8, primes: ['STR'], minimums: { CON: 9 }, maxLevel: 12, xpToSecond: 2200,
    saves: [8, 9, 10, 13, 12], armour: 'Any, including shields', weapons: 'Small or normal-sized (no longbows or two-handed swords)',
    weaponRule: 'small-normal', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, serves: 'none',
    languages: ['Alignment', 'Aurelian (Common)', 'Dwarvish', 'Gnomish', 'Goblin', 'Kobold'],
    abilities: [
      'Infravision 60′.', 'Detect construction tricks: 2-in-6.', 'Listening at doors: 2-in-6.',
    ],
  },
  {
    id: 'elf', name: 'Elf', hitDie: 6, primes: ['INT', 'STR'], minimums: { INT: 9 }, maxLevel: 10, xpToSecond: 4000,
    saves: [12, 13, 13, 15, 15], armour: 'Any, including shields', weapons: 'Any',
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 1, spellList: 'magic-user', serves: 'none',
    languages: ['Alignment', 'Aurelian (Common)', 'Elvish', 'Gnoll', 'Hobgoblin', 'Orcish'],
    abilities: [
      'Arcane magic: one 1st-level spell a day, from a spell book.', 'Detect secret doors: 2-in-6.',
      'Immune to ghoul paralysis.', 'Infravision 60′.', 'Listening at doors: 2-in-6.',
    ],
  },
  {
    id: 'halfling', name: 'Halfling', hitDie: 6, primes: ['DEX', 'STR'], minimums: { CON: 9, DEX: 9 }, maxLevel: 8, xpToSecond: 2000,
    saves: [8, 9, 10, 13, 12], armour: 'Any appropriate to size, including shields', weapons: 'Small weapons: club, crossbow, dagger, hand axe, javelin, mace, shortbow, short sword, sling, spear, staff, sword (two-handed), war hammer',
    weaponRule: 'halfling', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, serves: 'none',
    languages: ['Alignment', 'Aurelian (Common)', 'Halfling'],
    abilities: [
      'Defensive bonus: +2 AC against larger-than-human foes.', 'Missile attack bonus: +1.',
      'Hiding: 90% in woods and undergrowth, 2-in-6 in dungeons.', 'Listening at doors: 2-in-6.',
    ],
  },
  {
    id: 'shaman', name: 'Shaman', hitDie: 6, primes: ['WIS'], minimums: {}, maxLevel: 14, xpToSecond: 2000,
    saves: [11, 12, 14, 16, 15], armour: 'Leather, wooden shields',
    weapons: 'Club, dagger, sling, spear, staff, and your god’s favored weapon',
    weaponRule: 'druid', armourAllowed: { armours: ['Leather'], shield: true },
    spellsAtFirst: 1, spellList: 'druid', serves: 'god', homelands: ['torghul', 'the-tavoruk-clans'],
    abilities: [
      'Divine magic from the druid’s list, with your homeland’s swaps (see the Player’s Guide, Appendix: The Shaman).',
      'The drum is your holy symbol; without it you cannot cast spells until you make a new one (1 week).',
      'Speaking with spirits: turn incorporeal undead and spirits as a cleric of your level; on a success, ask one question instead.',
      'Speaks the secret tongue of your people’s shamans.',
      'Spirit journey at 7th level; shape change at 7th.',
    ],
  },
  {
    id: 'lampkeeper', name: 'Lampkeeper (cleric)', hitDie: 6, primes: ['WIS'], minimums: {}, maxLevel: 14, xpToSecond: 1500,
    saves: [11, 12, 14, 16, 15], armour: 'Any, including shields', weapons: 'Blunt weapons only',
    weaponRule: 'blunt', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, spellList: 'cleric', serves: 'lamp', homelands: ['qasirah'],
    abilities: [
      'Uses the cleric class; draws power from the Lamp, not a god. Must be Lawful or Neutral.',
      'Turns undead and ghuls at +1 level (at 1st level: skeleton 5+, zombie 7+, ghoul 9+).',
      'The lamp is your holy symbol. Never take payment for healing or for water; never light anything stolen with your lamp’s flame.',
    ],
  },
];

export const classById = (id: ClassId) => CLASSES.find((c) => c.id === id)!;

export const SAVE_NAMES = ['Death / poison', 'Wands', 'Paralysis / petrify', 'Breath attacks', 'Spells / rods / staves'];

// ---- ability modifiers ------------------------------------------------------
export function stdMod(score: number): number {
  if (score <= 3) return -3;
  if (score <= 5) return -2;
  if (score <= 8) return -1;
  if (score <= 12) return 0;
  if (score <= 15) return 1;
  if (score <= 17) return 2;
  return 3;
}
export function openDoors(str: number) { return str <= 8 ? 1 : str <= 12 ? 2 : str <= 15 ? 3 : str <= 17 ? 4 : 5; }
export function initiativeMod(dex: number) {
  return dex <= 3 ? -2 : dex <= 8 ? -1 : dex <= 12 ? 0 : dex <= 17 ? 1 : 2;
}
export function chaReactions(cha: number) { return cha <= 3 ? -2 : cha <= 8 ? -1 : cha <= 12 ? 0 : cha <= 17 ? 1 : 2; }
export function chaRetainers(cha: number): [number, number] {
  return cha <= 3 ? [1, 4] : cha <= 5 ? [2, 5] : cha <= 8 ? [3, 6] : cha <= 12 ? [4, 7] : cha <= 15 ? [5, 8] : cha <= 17 ? [6, 9] : [7, 10];
}
export function intLanguages(int: number): { extra: number; literacy: string } {
  if (int <= 3) return { extra: 0, literacy: 'Illiterate; broken speech' };
  if (int <= 5) return { extra: 0, literacy: 'Illiterate' };
  if (int <= 8) return { extra: 0, literacy: 'Basic literacy' };
  if (int <= 12) return { extra: 0, literacy: 'Literate' };
  if (int <= 15) return { extra: 1, literacy: 'Literate' };
  if (int <= 17) return { extra: 2, literacy: 'Literate' };
  return { extra: 3, literacy: 'Literate' };
}
function singlePrimeXp(score: number) { return score <= 5 ? -20 : score <= 8 ? -10 : score <= 12 ? 0 : score <= 15 ? 5 : 10; }
export function xpModifier(cls: ClassDef, s: Record<Ability, number>): number {
  if (cls.id === 'elf') return s.INT >= 16 && s.STR >= 13 ? 10 : s.INT >= 13 && s.STR >= 13 ? 5 : 0;
  if (cls.id === 'halfling') return s.DEX >= 13 && s.STR >= 13 ? 10 : s.DEX >= 13 || s.STR >= 13 ? 5 : 0;
  return singlePrimeXp(s[cls.primes[0]]);
}

// ---- equipment ----------------------------------------------------------------
export interface Item { name: string; cost: number; kind: 'weapon' | 'armour' | 'shield' | 'gear' | 'ammo'; damage?: string; qualities?: string; ac?: number; weight?: number; }

export const WEAPONS: Item[] = [
  ['Battle axe', 7, '1d8', 'Melee, slow, two-handed', 50], ['Club', 3, '1d4', 'Blunt, melee', 50],
  ['Crossbow', 30, '1d6', 'Missile 80/160/240, reload, slow, two-handed', 50], ['Dagger', 3, '1d4', 'Melee, missile 10/20/30', 10],
  ['Hand axe', 4, '1d6', 'Melee, missile 10/20/30', 30], ['Javelin', 1, '1d4', 'Missile 30/60/90', 20],
  ['Lance', 5, '1d6', 'Charge, melee', 120], ['Longbow', 40, '1d6', 'Missile 70/140/210, two-handed', 30],
  ['Mace', 5, '1d6', 'Blunt, melee', 30], ['Pole arm', 7, '1d10', 'Brace, melee, slow, two-handed', 150],
  ['Shortbow', 25, '1d6', 'Missile 50/100/150, two-handed', 30], ['Short sword', 7, '1d6', 'Melee', 30],
  ['Silver dagger', 30, '1d4', 'Melee, missile 10/20/30', 10], ['Sling', 2, '1d4', 'Blunt, missile 40/80/160', 20],
  ['Spear', 3, '1d6', 'Brace, melee, missile 20/40/60', 30], ['Staff', 2, '1d4', 'Blunt, melee, slow, two-handed', 40],
  ['Sword', 10, '1d8', 'Melee', 60], ['Two-handed sword', 15, '1d10', 'Melee, slow, two-handed', 150],
  ['War hammer', 5, '1d6', 'Blunt, melee', 30],
].map(([name, cost, damage, qualities, weight]) => ({ name: name as string, cost: cost as number, kind: 'weapon' as const, damage: damage as string, qualities: qualities as string, weight: weight as number }));

export const ARMOUR: Item[] = [
  { name: 'Leather', cost: 20, kind: 'armour', ac: 7, weight: 200 },
  { name: 'Chain mail', cost: 40, kind: 'armour', ac: 5, weight: 400 },
  { name: 'Plate mail', cost: 60, kind: 'armour', ac: 3, weight: 500 },
  { name: 'Shield', cost: 10, kind: 'shield', ac: 1, weight: 100 },
];

export const AMMO: Item[] = [
  { name: 'Arrows (quiver of 20)', cost: 5, kind: 'ammo' }, { name: 'Crossbow bolts (case of 30)', cost: 10, kind: 'ammo' },
  { name: 'Silver-tipped arrow (1)', cost: 5, kind: 'ammo' }, { name: 'Sling stones', cost: 0, kind: 'ammo' },
];

export const GEAR: Item[] = [
  ['Backpack', 5], ['Crowbar', 10], ['Garlic', 5], ['Grappling hook', 25], ['Hammer (small)', 2], ['Holy symbol', 25],
  ['Holy water (vial)', 25], ['Iron spikes (12)', 1], ['Lantern', 10], ['Mirror (hand-sized, steel)', 5], ['Oil (1 flask)', 2],
  ['Pole (10′ long, wooden)', 1], ['Rations (iron, 7 days)', 15], ['Rations (standard, 7 days)', 5], ['Rope (50′)', 1],
  ['Sack (large)', 2], ['Sack (small)', 1], ['Stakes (3) and mallet', 3], ['Thieves’ tools', 25], ['Tinder box (flint & steel)', 3],
  ['Torches (6)', 1], ['Waterskin', 1], ['Wine (2 pints)', 1], ['Wolfsbane (1 bunch)', 10],
].map(([name, cost]) => ({ name: name as string, cost: cost as number, kind: 'gear' as const }));

const BLUNT = ['Club', 'Mace', 'Sling', 'Staff', 'War hammer'];
const DRUID = ['Club', 'Dagger', 'Sling', 'Spear', 'Staff'];
const BIG = ['Longbow', 'Two-handed sword'];
// OSE p98: small races use club, crossbow, dagger, hand axe, javelin, mace, shortbow, short sword,
// sling, spear, staff, sword (two-handed) and war hammer
const HALFLING_NO = ['Battle axe', 'Lance', 'Longbow', 'Pole arm', 'Two-handed sword'];

/** Whether a class may use a weapon; the god's favored weapon (already mapped to an OSE weapon) is always allowed to clerics and shamans. */
export function canUseWeapon(cls: ClassDef, weapon: string, favored: string[]): boolean {
  if (cls.serves === 'god' && favored.includes(weapon)) return true;
  switch (cls.weaponRule) {
    case 'any': return true;
    case 'blunt': return BLUNT.includes(weapon);
    case 'mu': return weapon === 'Dagger' || weapon === 'Staff';
    case 'druid': return DRUID.includes(weapon);
    case 'small-normal': return !BIG.includes(weapon);
    case 'halfling': return !HALFLING_NO.includes(weapon);
  }
}

// ---- spells ------------------------------------------------------------------
export interface Spell { name: string; duration: string; range: string; summary: string }

// 1st-level spells, with durations and ranges from the OSE Player's Book; the summaries are short
// reminders, not the full rules.
export const SPELLS: Record<SpellList, Spell[]> = {
  'magic-user': [
    { name: 'Charm Person', duration: 'One or more days', range: '120′', summary: 'One person (save vs. spells) regards the caster as a trusted friend.' },
    { name: 'Detect Magic', duration: '2 turns', range: '60′', summary: 'Enchanted objects, areas and creatures in range glow.' },
    { name: 'Floating Disc', duration: '6 turns', range: '6′', summary: 'A floating disc follows the caster, carrying up to 5,000 coins’ weight.' },
    { name: 'Hold Portal', duration: '2d6 turns', range: '10′', summary: 'Magically holds a door, gate or similar portal shut.' },
    { name: 'Light', duration: '6 turns +1 per level', range: '120′', summary: 'Light in a 15′ radius, or (reversed) darkness; can blind a creature (save vs. spells).' },
    { name: 'Magic Missile', duration: '1 turn', range: '150′', summary: 'A glowing dart that never misses, for 1d6+1 damage.' },
    { name: 'Protection from Evil', duration: '6 turns', range: 'The caster', summary: 'Enchanted and evil creatures’ attacks suffer −1; enchanted creatures cannot touch the caster.' },
    { name: 'Read Languages', duration: '2 turns', range: 'The caster', summary: 'The caster understands written words in any language, but not magical script.' },
    { name: 'Read Magic', duration: '1 turn', range: 'The caster', summary: 'Deciphers magical script on scrolls and in spell books.' },
    { name: 'Shield', duration: '2 turns', range: 'The caster', summary: 'Magical armour: AC 2 [17] against missiles, AC 4 [15] against other attacks.' },
    { name: 'Sleep', duration: '4d4 turns', range: '240′', summary: '2d8 HD of creatures of up to 4 HD (or one 4+1 HD creature) fall asleep; no save.' },
    { name: 'Ventriloquism', duration: '2 turns', range: '60′', summary: 'The caster’s voice seems to come from anywhere in range.' },
  ],
  druid: [
    { name: 'Animal Friendship', duration: 'Permanent', range: '10′', summary: 'An animal becomes the caster’s loyal companion (save vs. spells).' },
    { name: 'Detect Danger', duration: '6 turns outdoors, 3 turns otherwise', range: '5′ per level', summary: 'The caster senses hazards and hostile creatures, plants and places.' },
    { name: 'Entangle', duration: '1 turn', range: '80′', summary: 'Plants grasp and hold creatures in the area.' },
    { name: 'Faerie Fire', duration: '1 turn', range: '60′', summary: 'Outlines creatures or objects in pale fire: attacks against them gain +2.' },
    { name: 'Invisibility to Animals', duration: '1 turn', range: 'The caster', summary: 'Normal animals cannot see the caster.' },
    { name: 'Locate Plant or Animal', duration: '6 turns', range: '120′', summary: 'Senses the direction of a chosen kind of plant or animal.' },
    { name: 'Predict Weather', duration: 'Instant', range: '1 mile', summary: 'Learns the weather for the next 12 hours.' },
    { name: 'Speak with Animals', duration: '6 turns', range: '30′', summary: 'The caster can talk with one kind of animal.' },
  ],
  cleric: [
    { name: 'Cure Light Wounds', duration: 'Instant', range: 'The caster or a creature touched', summary: 'Heals 1d6+1 hit points or cures paralysis; reversed, causes wounds.' },
    { name: 'Detect Evil', duration: '6 turns', range: '120′', summary: 'Evilly enchanted objects and creatures with evil intent glow.' },
    { name: 'Detect Magic', duration: '2 turns', range: '60′', summary: 'Enchanted objects, areas and creatures in range glow.' },
    { name: 'Light', duration: '12 turns', range: '120′', summary: 'Light in a 15′ radius, or (reversed) darkness; can blind a creature (save vs. spells).' },
    { name: 'Protection from Evil', duration: '12 turns', range: 'The caster', summary: 'Enchanted and evil creatures’ attacks suffer −1; enchanted creatures cannot touch the caster.' },
    { name: 'Purify Food and Water', duration: 'Permanent', range: '10′', summary: 'Makes spoiled or poisoned food and water safe.' },
    { name: 'Remove Fear', duration: '2 turns', range: 'The caster or a creature touched', summary: 'Calms a creature and grants a save against magical fear; reversed, causes fear.' },
    { name: 'Resist Cold', duration: '6 turns', range: '30′', summary: 'Allies in range are unharmed by normal cold and resist magical cold.' },
  ],
};

/** Spells in a 1st-level arcane caster's book under the optional advanced spell book rules (OSE p132). */
export function advancedBookSize(int: number) { return int <= 5 ? 1 : int <= 9 ? 2 : int <= 14 ? 3 : int <= 17 ? 4 : 5; }

// ---- encumbrance (optional rule, OSE p221) ----------------------------------------------------
/** Detailed encumbrance: movement by total weight in coins. */
export function encumberedMove(total: number): { base: number; label: string } {
  if (total <= 400) return { base: 120, label: "120′ (40′)" };
  if (total <= 600) return { base: 90, label: "90′ (30′)" };
  if (total <= 800) return { base: 60, label: "60′ (20′)" };
  if (total <= 1600) return { base: 30, label: "30′ (10′)" };
  return { base: 0, label: 'Cannot move (over 1,600 coins)' };
}
