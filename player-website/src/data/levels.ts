// Everything that changes with level: the OSE progression tables, thief skills, turning, and spell lists.
import { PROGRESSION, SPELL_LISTS } from './ose-tables.generated';
import { SPELLS, classById, stdMod, type ClassId, type SpellList } from './ose';

export interface LevelRow { level: number; xp: number; hd: string; thac0: number; attackBonus: number; saves: readonly number[]; spells: readonly number[] }

const TABLE: Record<ClassId, keyof typeof PROGRESSION> = {
  cleric: 'Cleric', fighter: 'Fighter', 'magic-user': 'Magic-User', thief: 'Thief', dwarf: 'Dwarf', elf: 'Elf',
  halfling: 'Halfling', shaman: 'Druid', lampkeeper: 'Cleric',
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
  const summary = (name: string, list: SpellList) => SPELLS[list].find((s) => s.name === base(name))?.summary;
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
