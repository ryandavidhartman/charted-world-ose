import {
  ABILITIES, ARMOUR, AMMO, GEAR, WEAPONS, advancedBookSize, canUseWeapon, classById, sizeAllows, encumberedMove, intLanguages, stdMod, xpModifier,
  type Ability, type Alignment, type ClassId, type Item,
} from '../data/ose';
import { maxLevel, spellsPerDay, totalHp, fullSpellName } from '../data/levels';
import { raceById, raceMaxLevel, type RaceDef, type RaceId } from '../data/races';
import { ALIGNMENT_LANGUAGE, favoredToOse, homelandById, nativeTongue, godsOf, type God } from '../data/setting';

// ---- dice ------------------------------------------------------------------------------
export function die(sides: number): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return (a[0] % sides) + 1;
}
export const roll = (n: number, sides: number) => Array.from({ length: n }, () => die(sides));
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export type RollMethod = '3d6-in-order' | '4d6-drop-arrange' | '3d6-arrange' | 'manual';
export const ROLL_METHODS: { id: RollMethod; label: string; note: string }[] = [
  { id: '3d6-in-order', label: '3d6 in order', note: 'The Player’s Guide’s rule: roll 3d6 for each ability, in order.' },
  { id: '3d6-arrange', label: '3d6, arrange to taste', note: 'A common DM variant: roll six times, then assign the results.' },
  { id: '4d6-drop-arrange', label: '4d6 drop lowest, arrange', note: 'A generous DM variant: roll 4d6 and drop the lowest die, six times, then assign.' },
  { id: 'manual', label: 'Enter my own', note: 'Scores rolled at the table, typed in.' },
];

export interface Background {
  trade?: number; family?: number; debt?: number; keepsake?: number;
  story?: number; ancestor?: number; born?: number; heard?: number; oath?: string;
  /** Regional books: the family-standing d100 roll, the home-town row (and how it was rolled), and the region's background table. */
  standing?: number; home?: number; homeRoll?: string; regional?: number;
  /** Regional books with a verse table (Valdren's going out unsung): the verse the character hopes to earn. */
  verse?: number;
}

export type Rules = 'classic' | 'advanced';

export interface Character {
  rules: Rules;                       // OSE Classic Fantasy, or Advanced Fantasy (race and class chosen apart)
  race?: RaceId;                      // Advanced only
  advancedHitDice: boolean;           // optional rule: OSE's larger hit dice (p13)
  method: RollMethod;
  rolls: number[][];                  // the dice of each of the six rolls
  order: number[];                    // which roll goes to each ability (arrange methods); -1 = not yet placed
  manual: Record<Ability, number>;
  homeland?: string;
  classId?: ClassId;
  lowered: Partial<Record<Ability, number>>;  // points lowered (multiples of 2)
  raised: Partial<Record<Ability, number>>;   // points raised on prime requisites
  level: number;
  xp: number;
  hpRolls: number[];                 // one hit die roll per level, up to 9th
  rerollLow: boolean;                 // optional rule: re-roll 1s and 2s
  alignment?: Alignment;
  faith?: string;                     // faith section id
  god?: string;                       // god name, or 'The Lamp'
  extraLanguages: string[];
  gold?: number;
  goldDice?: number[];
  bought: Record<string, number>;     // item name -> quantity
  gift: boolean;                      // optional rule: a gift from home
  detailedEncumbrance: boolean;       // optional rule: track weight and move by it (OSE p221)
  spellBook: string[];               // arcane casters: the spells in their book
  memorised: Record<number, string[]>; // today's spells, by spell level: one entry per slot ('' = empty)
  advancedBook: boolean;             // optional rule: advanced spell book (more beginning spells, by INT)
  name: string;
  background: Background;
  notes: string;
}

export const blankCharacter = (): Character => ({
  rules: 'classic', advancedHitDice: false,
  method: '3d6-in-order', rolls: [], order: [0, 1, 2, 3, 4, 5],
  manual: { STR: 10, INT: 10, WIS: 10, DEX: 10, CON: 10, CHA: 10 },
  lowered: {}, raised: {}, rerollLow: false, extraLanguages: [], bought: {}, gift: false,
  spellBook: [], memorised: {}, advancedBook: false, detailedEncumbrance: false, level: 1, xp: 0, hpRolls: [],
  name: '', background: {}, notes: '',
});

export const UNPLACED = [-1, -1, -1, -1, -1, -1];

export function rollAbilities(method: RollMethod): number[][] {
  return ABILITIES.map(() => {
    if (method === '4d6-drop-arrange') {
      const d = roll(4, 6).sort((a, b) => b - a);
      return d.slice(0, 3);
    }
    return roll(3, 6);
  });
}

/** Ability scores before class adjustments. */
export function baseScores(c: Character): Record<Ability, number> | null {
  if (c.method === 'manual') return { ...c.manual };
  if (c.rolls.length !== 6) return null;
  const totals = c.rolls.map(sum);
  const out = {} as Record<Ability, number>;
  const arrange = c.method !== '3d6-in-order';
  if (arrange && c.order.some((k) => k < 0 || k >= 6)) return null;   // every roll must be placed first
  ABILITIES.forEach((a, i) => { out[a] = totals[arrange ? c.order[i] : i]; });
  return out;
}

export function finalScores(c: Character): Record<Ability, number> | null {
  const b = baseScores(c);
  if (!b) return null;
  const out = { ...b };
  const mods = c.rules === 'advanced' && c.race ? raceById(c.race).mods : {};
  for (const a of ABILITIES) out[a] = Math.max(3, Math.min(18, out[a] + (mods[a] ?? 0))) - (c.lowered[a] ?? 0) + (c.raised[a] ?? 0);
  return out;
}

/** Scores after the race's modifiers, before class adjustments (what class minimums are checked against). */
export function racedScores(c: Character): Record<Ability, number> | null {
  return finalScores({ ...c, lowered: {}, raised: {} });
}

/** The character's race: chosen under the Advanced rules; under Classic, the demihuman class is the race. */
export function raceOf(c: Character): RaceDef {
  if (c.rules === 'advanced') return raceById(c.race ?? 'human');
  return raceById(c.classId === 'dwarf' || c.classId === 'elf' || c.classId === 'halfling' ? c.classId : 'human');
}

/** The hit die rolled: the class's, or OSE's larger Advanced one when that option is used. */
export function hitDie(c: Character): number {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls) return 6;
  return c.advancedHitDice && cls.hitDieAdvanced ? cls.hitDieAdvanced : cls.hitDie;
}

/** The highest level the character can reach: the class's, capped by the race under the Advanced rules. */
export function levelCap(c: Character): number {
  if (!c.classId) return 1;
  const m = maxLevel(c.classId);
  return c.rules === 'advanced' ? raceMaxLevel(raceOf(c), c.classId, m) ?? m : m;
}

/** Points available to raise prime requisites: one for every two lowered. */
export function adjustBudget(c: Character) {
  const lowered = Object.values(c.lowered).reduce((a, b) => a + (b ?? 0), 0);
  const raised = Object.values(c.raised).reduce((a, b) => a + (b ?? 0), 0);
  return { lowered, raised, available: Math.floor(lowered / 2) - raised };
}

export function godOf(c: Character): God | undefined {
  if (!c.faith || !c.god || c.god === 'The Lamp') return undefined;
  return godsOf(c.faith, true).find((g) => g.name === c.god);
}
export function favoredWeapons(c: Character): string[] { return favoredToOse(godOf(c)?.favored); }

/** Whether the character may use a weapon: by class (and god), and by race size under the Advanced rules. */
export function weaponOk(c: Character, weapon: string): boolean {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls) return false;
  return canUseWeapon(cls, weapon, favoredWeapons(c)) && (c.rules !== 'advanced' || sizeAllows(raceOf(c).size, weapon));
}

export const ALL_ITEMS: Item[] = [...WEAPONS, ...ARMOUR, ...AMMO, ...GEAR];
export const itemByName = (n: string) => ALL_ITEMS.find((i) => i.name === n);

export function spent(c: Character) {
  return Object.entries(c.bought).reduce((t, [n, q]) => t + (itemByName(n)?.cost ?? 0) * q, 0);
}

export function armourClass(c: Character, s: Record<Ability, number>) {
  const armour = ARMOUR.filter((a) => a.kind === 'armour' && c.bought[a.name]).sort((a, b) => (a.ac! - b.ac!))[0];
  let desc = armour ? armour.ac! : 9;
  if (c.bought['Shield']) desc -= 1;
  desc -= stdMod(s.DEX);
  return { desc, asc: 19 - desc, armour: armour?.name ?? 'None', shield: !!c.bought['Shield'] };
}

export function hitPoints(c: Character, s: Record<Ability, number>) {
  if (!c.classId) return undefined;
  return totalHp(c.classId, c.level, c.hpRolls, s.CON);
}

export function languages(c: Character, s: Record<Ability, number> | null): { known: string[]; extraSlots: number; literacy: string } {
  const cls = c.classId ? classById(c.classId) : undefined;
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const align = c.alignment ? `${ALIGNMENT_LANGUAGE[c.alignment]} (alignment)` : 'Alignment language';
  let known: string[];
  const race = raceOf(c);
  const demi = c.rules === 'advanced' ? (race.id !== 'human' && race.id !== 'half-elf' && race.id !== 'half-orc' ? race.languages : undefined) : cls?.languages;
  if (demi) known = demi.map((l) => (l === 'Alignment' ? align : l));
  else {
    known = ['Aurelian (the common tongue)', align];
    const t = h ? nativeTongue(h) : null;
    if (t) known.push(t);
    if (c.rules === 'advanced' && race.id !== 'human') known.push(...race.languages.slice(2).filter((l) => !known.includes(l)));
    if (cls?.id === 'druid') known.push('The druids’ secret tongue');
    if (cls?.id === 'shaman') known.push('The secret tongue of your people’s shamans');
  }
  const il = s ? intLanguages(s.INT) : { extra: 0, literacy: '' };
  // a 1st-level barbarian cannot read or write (OSE p46)
  const literacy = cls?.id === 'barbarian' && c.level === 1 && il.literacy ? 'Illiterate until 2nd level (barbarian)' : il.literacy;
  return { known, extraSlots: il.extra, literacy };
}

export function xpBonus(c: Character, s: Record<Ability, number>) {
  return c.classId ? xpModifier(classById(c.classId), s) : 0;
}

/** Spells per day at each spell level, and how many spells an arcane caster's book holds at each. */
export function spellSlots(c: Character, s: Record<Ability, number> | null) {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls?.spellList) return { perDay: [] as number[], arcane: false, beginning: 0 };
  const perDay = spellsPerDay(cls.id, c.level);
  const arcane = cls.spellList === 'magic-user' || cls.spellList === 'illusionist';
  return { perDay, arcane, beginning: arcane && s ? (c.advancedBook ? advancedBookSize(s.INT) : perDay[0]) : 0 };
}

/** Upgrade a character saved by an older version of the site. */
export function migrate(saved: Record<string, unknown>): Record<string, unknown> {
  const x = { ...saved };
  if (x.spell && !x.spellBook) { x.spellBook = [x.spell]; x.prepared = [x.spell]; }
  if (Array.isArray(x.prepared)) { x.memorised = { 1: x.prepared }; }
  if (typeof x.hpRoll === 'number' && !x.hpRolls) x.hpRolls = [x.hpRoll];
  if (!x.rules) x.rules = 'classic';
  if (x.advancedHitDice === undefined) x.advancedHitDice = false;
  if (Array.isArray(x.spellBook)) x.spellBook = (x.spellBook as string[]).map(fullSpellName);
  if (x.memorised) x.memorised = Object.fromEntries(Object.entries(x.memorised as Record<string, string[]>).map(([k, v]) => [k, v.map(fullSpellName)]));
  delete x.spell; delete x.prepared; delete x.hpRoll;
  return x;
}

/** Items every character of a class carries without buying them. */
export function freeItems(c: Character): string[] {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (cls?.id === 'druid') return ['Sprig of mistletoe (holy symbol, harvested)'];
  return cls?.spellList === 'magic-user' || cls?.spellList === 'illusionist' ? ['Spell book'] : [];
}

/** Detailed encumbrance (OSE p221): armour and weapons by weight, other gear 80 coins, each coin 1. */
export function encumbrance(c: Character) {
  let eq = 0, gear = false;
  for (const [n, q] of Object.entries(c.bought)) {
    const i = itemByName(n);
    if (!i) continue;
    if (i.weight) eq += i.weight * q;
    else if (i.kind === 'gear' || i.kind === 'ammo') gear = true;
  }
  if (gear || c.gift || freeItems(c).length) eq += 80;
  const tr = c.gold !== undefined ? c.gold - spent(c) : 0;
  const total = eq + tr;
  return { eq, tr, total, move: encumberedMove(total) };
}

/** Movement rates: 120′ base, or by detailed encumbrance when that rule is used. */
export function movement(c: Character) {
  const base = c.detailedEncumbrance ? encumbrance(c).move.base : 120;
  return { base, encounter: Math.round(base / 3), overland: Math.round(base / 5) };
}

/** Things a player may have forgotten when buying equipment. */
export function equipmentWarnings(c: Character): string[] {
  const w: string[] = [];
  const has = (n: string) => (c.bought[n] ?? 0) > 0;
  if ((has('Longbow') || has('Shortbow')) && !has('Arrows (quiver of 20)') && !has('Silver-tipped arrow (1)')) w.push('You have a bow but no arrows.');
  if (has('Crossbow') && !has('Crossbow bolts (case of 30)')) w.push('You have a crossbow but no bolts.');
  if (has('Sling') && !has('Sling stones')) w.push('You have a sling: add sling stones (free).');
  const cls = c.classId ? classById(c.classId) : undefined;
  if (cls?.serves === 'god' && cls.id !== 'shaman' && !has('Holy symbol')) w.push(`A ${cls.id === 'paladin' ? 'paladin' : 'cleric'} must carry a holy symbol.`);
  if (c.detailedEncumbrance && encumbrance(c).total > 1600) w.push('You are carrying more than 1,600 coins of weight and cannot move.');
  return w;
}
