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
  | 'cleric' | 'fighter' | 'magic-user' | 'thief' | 'dwarf' | 'elf' | 'halfling' | 'shaman' | 'lampkeeper'
  | 'acrobat' | 'assassin' | 'barbarian' | 'bard' | 'druid' | 'illusionist' | 'knight' | 'paladin' | 'ranger';

export type SpellList = 'magic-user' | 'druid' | 'cleric' | 'illusionist';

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
  weaponRule: 'any' | 'blunt' | 'mu' | 'druid' | 'small-normal' | 'halfling' | 'acrobat' | 'bard' | 'knight';
  /** Classic Fantasy, Advanced Fantasy, or both. Classic demihumans are race and class at once. */
  mode: 'classic' | 'advanced' | 'both';
  /** OSE's optional larger hit dice (p13). */
  hitDieAdvanced?: number;
  alignments?: Alignment[];
  /** Class skills that improve with level. */
  skills?: 'thief' | 'acrobat' | 'assassin' | 'barbarian' | 'ranger';
  /** Armour the class may wear: leather/chain/plate, and whether shields are allowed. */
  armourAllowed: { armours: ('Leather' | 'Chain mail' | 'Plate mail')[]; shield: boolean };
  /** Spells begin at this class level (paladins 9th, rangers 8th, bards 2nd). */
  spellsFromLevel?: number;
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
    mode: 'both', hitDieAdvanced: 8,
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
    mode: 'both', hitDieAdvanced: 10,
    id: 'fighter', name: 'Fighter', hitDie: 8, primes: ['STR'], minimums: {}, maxLevel: 14, xpToSecond: 2000,
    saves: [12, 13, 14, 15, 16], armour: 'Any, including shields', weapons: 'Any',
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true },
    spellsAtFirst: 0, serves: 'none',
    abilities: ['Trained in all weapons and armour.', 'May build a stronghold; a title at 9th level.'],
  },
  {
    mode: 'both',
    id: 'magic-user', name: 'Magic-User', hitDie: 4, primes: ['INT'], minimums: {}, maxLevel: 14, xpToSecond: 2500,
    saves: [13, 14, 13, 16, 15], armour: 'None', weapons: 'Dagger, staff (optional)',
    weaponRule: 'mu', armourAllowed: { armours: [], shield: false },
    spellsAtFirst: 1, spellList: 'magic-user', serves: 'none',
    abilities: ['Arcane magic: one 1st-level spell a day, from a spell book (your referee may choose the spells in it).'],
  },
  {
    mode: 'both', hitDieAdvanced: 6, skills: 'thief',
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
    mode: 'classic', hitDieAdvanced: 10,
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
    mode: 'classic', hitDieAdvanced: 8,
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
    mode: 'classic',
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
    mode: 'both', hitDieAdvanced: 8,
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
    mode: 'both', hitDieAdvanced: 8,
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
  {
    mode: 'advanced', hitDieAdvanced: 6, skills: 'acrobat', id: 'acrobat', name: 'Acrobat', hitDie: 4, primes: ['DEX'], minimums: {}, maxLevel: 14, xpToSecond: 1200,
    saves: [13, 14, 13, 16, 15], armour: 'Leather, no shields', weapons: 'Missile weapons; dagger, short sword, sword; pole arm, spear, staff',
    weaponRule: 'acrobat', armourAllowed: { armours: ['Leather'], shield: false }, spellsAtFirst: 0, cannotLower: ['STR'], serves: 'none',
    abilities: [
      'Acrobat skills: climb sheer surfaces 87%, falling 25%, hide in shadows 10%, move silently 20%, tightrope walking 60%.',
      'Evasion: no +2 bonus for foes when retreating from melee.',
      'Jumping: clear a 10′ pit with a 20′ run-up (20′ with a pole); vault a 10′ wall with a pole.',
      'Tumbling attack: after falling or jumping 10′ or more, a melee attack for double damage (+4 to hit an unaware foe).',
    ],
  },
  {
    mode: 'advanced', hitDieAdvanced: 6, skills: 'assassin', id: 'assassin', name: 'Assassin', hitDie: 4, primes: ['DEX'], minimums: {}, maxLevel: 14, xpToSecond: 1500,
    saves: [13, 14, 13, 16, 15], armour: 'Leather, shields', weapons: 'Any', alignments: ['N', 'C'],
    weaponRule: 'any', armourAllowed: { armours: ['Leather'], shield: true }, spellsAtFirst: 0, cannotLower: ['STR'], serves: 'none',
    abilities: [
      'Assassin skills: climb sheer surfaces 87%, hear noise 1–2 (d6), hide in shadows 10%, move silently 20%.',
      'Assassination: +4 to hit and double damage on an unaware foe from behind; a person hit must save vs. death or die.',
      'Disguise: each person met has a 2% chance a day of seeing through it.',
      'Poisoning: victims of the assassin’s poisons save at −2.',
      'May not be Lawful.',
    ],
  },
  {
    mode: 'advanced', hitDieAdvanced: 10, skills: 'barbarian', id: 'barbarian', name: 'Barbarian', hitDie: 8, primes: ['CON', 'STR'], minimums: { DEX: 9 }, maxLevel: 14, xpToSecond: 2500,
    saves: [10, 13, 12, 15, 16], armour: 'Leather, chain mail, shields', weapons: 'Any',
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail'], shield: true }, spellsAtFirst: 0, serves: 'none',
    abilities: [
      'Barbarian skills (in the wilderness): climb sheer surfaces 87%, hide in undergrowth 10%, move silently 20%.',
      'Cure poison: in the wilderness, brew an antidote to natural poisons (one turn per patient; a second save).',
      'Fear of magic: refuses magic items and spells at first; divine spells from 2nd level, potions 3rd, magic weapons 4th, magic armour 5th, and so on.',
      'Foraging 2-in-6 and hunting 5-in-6 for the party.',
      'Illiterate at 1st level.',
    ],
  },
  {
    mode: 'advanced', id: 'bard', name: 'Bard', hitDie: 6, primes: ['CHA'], minimums: { DEX: 9, INT: 9 }, maxLevel: 14, xpToSecond: 2000,
    saves: [13, 14, 13, 16, 15], armour: 'Leather, chain mail, no shields', weapons: 'Missile weapons, one-handed melee weapons',
    weaponRule: 'bard', armourAllowed: { armours: ['Leather', 'Chain mail'], shield: false }, spellsAtFirst: 0, spellList: 'druid', spellsFromLevel: 2, serves: 'none',
    abilities: [
      'Fascinating and charming: music fascinates up to 2 HD of creatures per level in 30′ (not in combat).',
      'Lore: from 2nd level, a 2-in-6 chance of knowing lore about monsters, magic items or heroes.',
      'Divine magic: druid spells from 2nd level.',
      'Learns new languages as they advance.',
    ],
  },
  {
    mode: 'advanced', hitDieAdvanced: 8, id: 'druid', name: 'Druid', hitDie: 6, primes: ['WIS'], minimums: {}, maxLevel: 14, xpToSecond: 2000,
    saves: [11, 12, 14, 16, 15], armour: 'Leather, wooden shields', weapons: 'Club, dagger, sling, spear, staff', alignments: ['N'],
    weaponRule: 'druid', armourAllowed: { armours: ['Leather'], shield: true }, spellsAtFirst: 1, spellList: 'druid', serves: 'none',
    abilities: [
      'Divine magic from the druid list; holy symbol a sprig of mistletoe; no metal armour or shields.',
      'Energy resistance: +2 to saves against lightning and fire.',
      'Identification: all plants and animals, and pure water.',
      'Speaks the druids’ secret tongue; learns sylvan tongues from 3rd level.',
      'Path-finding: the party gets lost in woodland only 1-in-6. Shape change at 7th level.',
      'Must be Neutral.',
    ],
  },
  {
    mode: 'advanced', id: 'illusionist', name: 'Illusionist', hitDie: 4, primes: ['INT'], minimums: { DEX: 9 }, maxLevel: 14, xpToSecond: 2500,
    saves: [13, 14, 13, 16, 15], armour: 'None', weapons: 'Dagger, staff (optional)',
    weaponRule: 'mu', armourAllowed: { armours: [], shield: false }, spellsAtFirst: 1, spellList: 'illusionist', serves: 'none',
    abilities: ['Arcane magic: illusionist spells from a spell book; one 1st-level spell a day at 1st level.'],
  },
  {
    mode: 'advanced', hitDieAdvanced: 10, id: 'knight', name: 'Knight', hitDie: 8, primes: ['STR'], minimums: { CON: 9, DEX: 9 }, maxLevel: 14, xpToSecond: 2500,
    saves: [12, 13, 14, 15, 16], armour: 'Chain mail, plate mail, shields', weapons: 'Melee weapons',
    weaponRule: 'knight', armourAllowed: { armours: ['Chain mail', 'Plate mail'], shield: true }, spellsAtFirst: 0, serves: 'none',
    abilities: [
      'Chivalric code: service, honour and courage; dishonourable deeds earn no XP and may cost the knighthood.',
      'Horsemanship: judge any steed’s worth; from 5th level, urge it to greater speed once a day.',
      'Mounted combat: +1 to hit when mounted.',
      'Strength of will: immune to supernatural fear.',
    ],
  },
  {
    mode: 'advanced', hitDieAdvanced: 10, id: 'paladin', name: 'Paladin', hitDie: 8, primes: ['STR', 'WIS'], minimums: { CHA: 9 }, maxLevel: 14, xpToSecond: 2750,
    saves: [10, 11, 12, 13, 14], armour: 'Any, including shields', weapons: 'Any', alignments: ['L'],
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail', 'Plate mail'], shield: true }, spellsAtFirst: 0, spellList: 'cleric', spellsFromLevel: 9, serves: 'god',
    abilities: [
      'Laying on hands: once a day, heal 2 hit points per level; from 5th level, cure disease once a week.',
      'Turning the undead from 3rd level, as a cleric two levels lower.',
      'Divine magic: cleric spells from 9th level. Must carry a holy symbol.',
      'Vow of humility: keeps few magic items. Must be Lawful.',
    ],
  },
  {
    mode: 'advanced', hitDieAdvanced: 10, skills: 'ranger', id: 'ranger', name: 'Ranger', hitDie: 8, primes: ['STR'], minimums: { CON: 9, WIS: 9 }, maxLevel: 14, xpToSecond: 2250,
    saves: [12, 13, 14, 15, 16], armour: 'Leather, chain mail, shields', weapons: 'Any', alignments: ['L', 'N'],
    weaponRule: 'any', armourAllowed: { armours: ['Leather', 'Chain mail'], shield: true }, spellsAtFirst: 0, spellList: 'druid', spellsFromLevel: 8, serves: 'none',
    abilities: [
      'Tracking: 20% at 1st level.',
      'Stealth (in the wilderness): hide 50%, move silently 50%.',
      'Foraging 2-in-6 and hunting 5-in-6 for the party.',
      'Giant slayer: +1 to hit and damage giants and their kin (+2 from 4th level, +3 from 9th).',
      'Limited possessions: keeps only what they can carry. Druid spells from 8th level. Must be Lawful or Neutral.',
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
  // barbarians (CON, STR) and paladins (STR, WIS): 13 in either gives +5%, 16 in both +10%
  if (cls.id === 'barbarian' || cls.id === 'paladin') {
    const [a, b] = cls.primes.map((p) => s[p]);
    return a >= 16 && b >= 16 ? 10 : a >= 13 || b >= 13 ? 5 : 0;
  }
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
const MISSILE = ['Crossbow', 'Javelin', 'Longbow', 'Shortbow', 'Sling', 'Dagger', 'Hand axe', 'Silver dagger', 'Spear'];
const ACROBAT = [...MISSILE, 'Short sword', 'Sword', 'Pole arm', 'Staff'];
const TWO_HANDED = ['Battle axe', 'Pole arm', 'Staff', 'Two-handed sword', 'Lance'];
const RANGED_ONLY = ['Crossbow', 'Javelin', 'Longbow', 'Shortbow', 'Sling'];
// OSE p98: small races use club, crossbow, dagger, hand axe, javelin, mace, shortbow, short sword,
// sling, spear, staff, sword (two-handed) and war hammer
const HALFLING_NO = ['Battle axe', 'Lance', 'Longbow', 'Pole arm', 'Two-handed sword'];

/** Whether a class may use a weapon; the god's favored weapon (already mapped to an OSE weapon) is always allowed to clerics and shamans. */
export function canUseWeapon(cls: ClassDef, weapon: string, favored: string[]): boolean {
  if (cls.serves === 'god' && cls.weaponRule !== 'any' && favored.includes(weapon)) return true;
  switch (cls.weaponRule) {
    case 'any': return true;
    case 'blunt': return BLUNT.includes(weapon);
    case 'mu': return weapon === 'Dagger' || weapon === 'Staff';
    case 'druid': return DRUID.includes(weapon);
    case 'small-normal': return !BIG.includes(weapon);
    case 'halfling': return !HALFLING_NO.includes(weapon);
    case 'acrobat': return ACROBAT.includes(weapon);
    case 'bard': return MISSILE.includes(weapon) || !TWO_HANDED.includes(weapon);
    case 'knight': return !RANGED_ONLY.includes(weapon);
  }
}

/** OSE's size limits on weapons (p98): small races use the small-weapons list; dwarves and ashen dwarves no longbows or two-handed swords. */
export function sizeAllows(size: 'small' | 'small-normal' | undefined, weapon: string): boolean {
  if (size === 'small') return !HALFLING_NO.includes(weapon);
  if (size === 'small-normal') return !BIG.includes(weapon);
  return true;
}

// ---- spells ------------------------------------------------------------------
export interface Spell { name: string; duration: string; range: string; summary: string }

// 1st-level spells, with durations and ranges from the OSE Player's Book; the summaries are short
// reminders, not the full rules.
export const SPELLS: Partial<Record<SpellList, Spell[]>> = {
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
