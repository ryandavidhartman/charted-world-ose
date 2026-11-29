// Everything that changes with level: the OSE progression tables, thief skills, turning, and spell lists.
import { PROGRESSION, SPELL_LISTS } from './ose-tables.generated';
import { SPELLS, classById, stdMod, type ClassId, type SpellList } from './ose';

export interface LevelRow { level: number; xp: number; hd: string; thac0: number; attackBonus: number; saves: readonly number[]; spells: readonly number[] }

const TABLE: Record<ClassId, keyof typeof PROGRESSION> = {
  cleric: 'Cleric', fighter: 'Fighter', 'magic-user': 'Magic-User', thief: 'Thief', dwarf: 'Dwarf', elf: 'Elf',
  halfling: 'Halfling', shaman: 'Druid', lampkeeper: 'Cleric', acrobat: 'Acrobat', assassin: 'Assassin', barbarian: 'Barbarian',
  bard: 'Bard', druid: 'Druid', illusionist: 'Illusionist', knight: 'Knight', paladin: 'Paladin', ranger: 'Ranger',
};
export const progression = (cls: ClassId): readonly LevelRow[] => PROGRESSION[TABLE[cls]];
export const maxLevel = (cls: ClassId) => progression(cls).length;
export const rowAt = (cls: ClassId, level: number) => progression(cls)[Math.max(1, Math.min(level, maxLevel(cls))) - 1];

/** The highest level a character's XP has reached. */
export function levelForXp(cls: ClassId, xp: number) {
  return progression(cls).filter((r) => xp >= r.xp).length || 1;
}
export function nextLevelXp(cls: ClassId, level: number): number | null {
  return level < maxLevel(cls) ? progression(cls)[level].xp : null;
}

/** Hit dice rolled so far: one per level up to 9th (CON applies); after 9th a fixed bonus (no CON). */
export function hitDiceRolled(level: number) { return Math.min(level, 9); }
export function fixedHpAfterNinth(cls: ClassId, level: number) {
  const m = rowAt(cls, level).hd.match(/^9\+(\d+)\*$/);
  return m ? Number(m[1]) : 0;
}
export function totalHp(cls: ClassId, level: number, rolls: number[], con: number) {
  const dice = rolls.slice(0, hitDiceRolled(level));
  if (dice.length < hitDiceRolled(level)) return undefined;
  return dice.reduce((t, r) => t + Math.max(1, r + stdMod(con)), 0) + fixedHpAfterNinth(cls, level);
}

// ---- thief skills (OSE p67) -----------------------------------------------------------------
const THIEF = [
  [87, 10, '1–2', 10, 20, 15, 20], [88, 15, '1–2', 15, 25, 20, 25], [89, 20, '1–3', 20, 30, 25, 30],
  [90, 25, '1–3', 25, 35, 30, 35], [91, 30, '1–3', 30, 40, 35, 40], [92, 40, '1–3', 36, 45, 45, 45],
  [93, 50, '1–4', 45, 55, 55, 55], [94, 60, '1–4', 55, 65, 65, 65], [95, 70, '1–4', 65, 75, 75, 75],
  [96, 80, '1–4', 75, 85, 85, 85], [97, 90, '1–5', 85, 95, 95, 95], [98, 95, '1–5', 90, 96, 96, 105],
  [99, 97, '1–5', 95, 98, 97, 115], [99, 99, '1–5', 99, 99, 99, 125],
] as const;
export function thiefSkills(level: number): string {
  const [cs, tr, hn, hs, ms, ol, pp] = THIEF[Math.min(level, 14) - 1];
  return `Thief skills: climb sheer surfaces ${cs}%, find/remove traps ${tr}%, hear noise ${hn} (d6), hide in shadows ${hs}%, move silently ${ms}%, open locks ${ol}%, pick pockets ${pp}%.`;
}

// ---- the Advanced classes' skills (OSE pp. 43, 45, 47, 65) ---------------------------------------
const ACROBAT = [
  [87, 25, 10, 20, 60], [88, 25, 15, 25, 65], [89, 25, 20, 30, 70], [90, 33, 25, 35, 75], [91, 33, 30, 40, 80], [92, 33, 33, 43, 85],
  [93, 33, 36, 46, 90], [94, 50, 40, 50, 95], [95, 50, 43, 53, 99], [96, 50, 46, 56, 99], [97, 50, 50, 60, 99], [98, 66, 53, 63, 99],
  [99, 66, 56, 66, 99], [99, 75, 60, 70, 99],
] as const;
const ASSASSIN = [
  [0, 87, '1–2', 10, 20], [0, 88, '1–2', 15, 25], [0, 89, '1–3', 20, 30], [-1, 90, '1–3', 25, 35], [-1, 91, '1–3', 30, 40],
  [-2, 92, '1–3', 33, 43], [-2, 93, '1–4', 36, 46], [-3, 94, '1–4', 40, 50], [-3, 95, '1–4', 43, 53], [-4, 96, '1–4', 46, 56],
  [-4, 97, '1–5', 50, 60], [-5, 98, '1–5', 53, 63], [-5, 99, '1–5', 56, 66], [-6, 99, '1–5', 60, 70],
] as const;
const BARBARIAN = [
  [87, 10, 20], [88, 15, 25], [89, 20, 30], [90, 25, 35], [91, 30, 37], [92, 33, 40], [93, 36, 42], [94, 40, 44], [95, 43, 46],
  [96, 46, 48], [97, 50, 50], [98, 53, 50], [99, 56, 50], [99, 60, 50],
] as const;
const at = <T,>(t: readonly T[], level: number) => t[Math.min(level, t.length) - 1];
export function classSkills(kind: string, level: number): string {
  if (kind === 'acrobat') { const [cs, fa, hs, ms, tw] = at(ACROBAT, level); return `Acrobat skills: climb sheer surfaces ${cs}%, falling ${fa}%, hide in shadows ${hs}%, move silently ${ms}%, tightrope walking ${tw}%.`; }
  if (kind === 'assassin') { const [as, cs, hn, hs, ms] = at(ASSASSIN, level); return `Assassin skills: climb sheer surfaces ${cs}%, hear noise ${hn} (d6), hide in shadows ${hs}%, move silently ${ms}%; victims of assassination save at ${as ? as : '±0'}.`; }
  if (kind === 'barbarian') { const [cs, hu, ms] = at(BARBARIAN, level); return `Barbarian skills (in the wilderness): climb sheer surfaces ${cs}%, hide in undergrowth ${hu}%, move silently ${ms}%.`; }
  if (kind === 'ranger') return `Tracking: ${Math.min(110, 10 + level * 10)}%.`;
  return thiefSkills(level);
}

// ---- turning the undead (OSE p51): by the undead's Hit Dice ------------------------------------
const TURN_COLS = ['1', '2', '2*', '3', '4', '5', '6', '7–9'];
const TURN = [
  ['7', '9', '11', '–', '–', '–', '–', '–'], ['T', '7', '9', '11', '–', '–', '–', '–'], ['T', 'T', '7', '9', '11', '–', '–', '–'],
  ['D', 'T', 'T', '7', '9', '11', '–', '–'], ['D', 'D', 'T', 'T', '7', '9', '11', '–'], ['D', 'D', 'D', 'T', 'T', '7', '9', '11'],
  ['D', 'D', 'D', 'D', 'T', 'T', '7', '9'], ['D', 'D', 'D', 'D', 'D', 'T', 'T', '7'], ['D', 'D', 'D', 'D', 'D', 'D', 'T', 'T'],
  ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'T'], ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'D'],
];
/** Turning at a level (lampkeepers turn at +1 level), as "HD 1: 7, HD 2: 9, …". */
export function turning(level: number): string {
  const row = TURN[Math.min(level, 11) - 1];
  return TURN_COLS.map((c, i) => `${c} HD ${row[i]}`).join(', ');
}

// ---- spells -----------------------------------------------------------------------------
export interface SpellInfo { name: string; level: number; duration: string; range: string; page: number; summary?: string; swapFor?: string }

// The Player's Guide's shaman swaps: druid spells the steppe and the plateau replace with cleric spells.
const SWAPS: Record<string, Record<string, string>> = {
  torghul: { 'Warp Wood': 'Bless', 'Tree Shape': 'Remove Curse', 'Speak with Plants': 'Protection from Evil 10′ Radius', 'Pass Plant': 'Commune' },
  'the-tavoruk-clans': { 'Heat Metal': 'Bless', 'Water Breathing (Air Breathing)': 'Remove Curse', 'Protection from Plants and Animals': 'Commune' },
};
const base = (n: string) => n.replace(/\s*\(.*\)$/, '');

export function spellList(cls: ClassId, homeland?: string): Record<number, SpellInfo[]> {
  const kind = classById(cls).spellList as SpellList | undefined;
  if (!kind) return {};
  const src = SPELL_LISTS[kind] as Record<string, readonly { name: string; duration: string; range: string; page: number }[]>;
  const summary = (name: string, list: SpellList) => SPELLS[list]?.find((s) => s.name === base(name))?.summary;
  const out: Record<number, SpellInfo[]> = {};
  for (const [lv, spells] of Object.entries(src)) {
    out[Number(lv)] = spells.map((s) => {
      const swap = cls === 'shaman' && homeland ? SWAPS[homeland]?.[s.name] : undefined;
      if (swap) {
        const c = (SPELL_LISTS.cleric as Record<string, readonly { name: string; duration: string; range: string; page: number }[]>)[lv]
          .find((x) => base(x.name) === swap)!;
        return { ...c, level: Number(lv), summary: summary(c.name, 'cleric'), swapFor: base(s.name) };
      }
      return { ...s, level: Number(lv), summary: summary(s.name, kind) };
    });
  }
  return out;
}

/** Spells per day at each spell level (index 0 = 1st-level spells). */
export const spellsPerDay = (cls: ClassId, level: number) => [...rowAt(cls, level).spells];

export const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

/** Spell names as the lists give them ("Light (Darkness)"), from a short form ("Light"). */
export function fullSpellName(name: string): string {
  for (const list of Object.values(SPELL_LISTS)) for (const spells of Object.values(list)) {
    const hit = (spells as readonly { name: string }[]).find((x) => x.name === name || base(x.name) === name);
    if (hit) return hit.name;
  }
  return name;
}
