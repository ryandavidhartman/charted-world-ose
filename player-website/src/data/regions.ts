// The regional Player's Guides (GAZ01 onward): how their homelands and tables plug into the site.
// The text and tables come from the books, through scripts/extract_regions.py; the rules that tie
// them to the Charted World Player's Guide's data are here. Adding a region = a REGIONS_PG entry
// from the extractor, and a RULES entry below.
import { REGIONS_PG } from './regions.generated';
import type { ClassId } from './ose';
import type { RaceId } from './races';

export type RegionPG = (typeof REGIONS_PG)[number];
export type StoryEntry = { text?: string; row?: string; n?: number };

interface HomeRules {
  /** The Charted World homeland whose rules it borrows (classes, races, faiths, strangers...). */
  base: string;
  /** Under the Advanced rules, the only races it can be (default: as the base homeland). */
  races?: RaceId[];
  /** False when the homeland needs the Advanced rules (Brasshollow's gnomes). */
  classic?: boolean;
  /** The faith sections it honors, when not the base homeland's. */
  faiths?: string[];
  /** The people for the Charted World's oaths and sayings, when not the base homeland's. */
  people?: string;
  /** The regional names lists to offer, by the book's label (Tuath, Larrani...). */
  names: string[];
}

interface RegionRules {
  /** Every homeland the region's tables apply to: the Charted World's own and the book's new ones. */
  homes: Record<string, HomeRules | { names: string[] }>;
  /** Homelands the family, people and home-town rolls are for (the book: "These rolls are for humans"). */
  humans: string[];
  /** A family-story row named in the book → the Charted World Player's Guide's row id. */
  storyRows: Record<string, string>;
  /** The "your people" roll's results → homeland ids. */
  peopleHomes: Record<string, string>;
  /** Your people: add half the standing roll; the standing rows that always give one people. */
  peopleFixed?: { standingFrom: number; people: string };
  /** Home town: modifiers by class, and by standing roll. */
  homeMods: { classes: Partial<Record<ClassId, number>>; standing: [number, number, number][] };
}

const OLD_FAITH = 'valdren-the-old-faith-of-the-tuath';
const AURELIAN = 'aurelion-and-valdrens-aurelians-the-aurelian-gods';
const DEMIHUMAN = 'the-demihumans-and-humanoids';

const RULES: Record<string, RegionRules> = {
  valdren: {
    homes: {
      'valdren-the-tuath': { names: ['Tuath'] },
      'valdren-the-aurelians': { names: ['Aurelians'] },
      'valdren-ford-children': { base: 'valdren-the-tuath', races: ['human'], faiths: [OLD_FAITH, AURELIAN], names: ['Ford-children', 'Tuath', 'Aurelians'] },
      'valdren-the-larrani': { base: 'sylvaine', races: ['elf'], names: ['Larrani'] },
      'valdren-the-gnomes-of-brasshollow': { base: 'deepcairn', races: ['gnome'], classic: false, faiths: [DEMIHUMAN], people: 'Gnomes', names: ['Brasshollow'] },
      'valdren-halflings': { base: 'the-five-hollows', races: ['halfling'], names: [] },
    },
    humans: ['valdren-the-tuath', 'valdren-the-aurelians', 'valdren-ford-children'],
    storyRows: { Tuath: 'valdren-the-tuath', Aurelian: 'valdren-the-aurelians', Sylvaine: 'sylvaine', 'Five Hollows': 'the-five-hollows' },
    peopleHomes: { Tuath: 'valdren-the-tuath', 'A ford-child': 'valdren-ford-children', Aurelian: 'valdren-the-aurelians' },
    peopleFixed: { standingFrom: 100, people: 'Aurelian' },        // the Duke's kin are Aurelian
    homeMods: { classes: { cleric: 2, 'magic-user': 4 }, standing: [[61, 75, 2], [76, 95, 4], [96, 100, 6]] },
  },
};

export const REGIONS = REGIONS_PG.map((r) => ({ pg: r, rules: RULES[r.id] }));

/** The region whose tables apply to a homeland, if any. */
export function regionOf(homeland?: string) {
  return homeland ? REGIONS.find((r) => homeland in r.rules.homes) : undefined;
}
function homeRules(homeland: string): HomeRules | undefined {
  const h = regionOf(homeland)?.rules.homes[homeland];
  return h && 'base' in h ? h : undefined;
}
/** A regional homeland's text from its book. */
export function regionalHome(homeland: string) {
  return regionOf(homeland)?.pg.homelands.find((h) => h.id === homeland);
}
/** The Charted World homeland whose rules a homeland follows: itself, unless it is a regional one. */
export const baseHome = (homeland: string) => homeRules(homeland)?.base ?? homeland;
export const regionalRaces = (homeland: string) => homeRules(homeland)?.races;
export const regionalClassic = (homeland: string) => homeRules(homeland)?.classic ?? true;
export const regionalFaiths = (homeland: string) => homeRules(homeland)?.faiths;
export const regionalPeople = (homeland: string) => homeRules(homeland)?.people;

/** The regional names lists for a homeland, with the pool a "pick a name" button draws from. */
export function regionalNames(homeland?: string) {
  const r = regionOf(homeland);
  if (!r || !homeland) return [];
  const want = r.rules.homes[homeland].names;
  return want.map((w) => r.pg.names.peoples.find((p) => p.people === w)!).filter(Boolean);
}

/** The family-story table for a regional homeland, built from the rows its book names. */
export function regionalStory(homeland: string, gazStory: Record<string, readonly string[]>): { dice: number; options: string[] } | undefined {
  const r = regionOf(homeland);
  const h = regionalHome(homeland);
  if (!r || !h) return undefined;
  const st = h.story as { either?: readonly string[]; rows?: readonly StoryEntry[] };
  if (st.either) {
    return { dice: 4 * st.either.length, options: st.either.flatMap((p) => (gazStory[r.rules.storyRows[p]] ?? []).map((t) => `${p} parent: ${t}`)) };
  }
  const opts = (st.rows ?? []).map((e) => (e.text ? e.text.replace(/^./, (ch) => ch.toUpperCase()) : gazStory[r.rules.storyRows[e.row!]]?.[e.n!] ?? ''));
  return { dice: 4, options: opts };
}

// ---- the family, people and home-town rolls ---------------------------------------------
type Span = readonly [number, number] | readonly number[];
const inSpan = (s: Span, n: number) => n >= s[0] && n <= s[1];

export function standingRow(r: RegionPG, roll?: number) {
  return roll === undefined ? undefined : r.family.standing.find((x) => inSpan(x.span, roll));
}
/** Roll the people: 1d100 plus half the standing roll; returns the dice, the total and the homeland. */
export function rollPeople(reg: (typeof REGIONS)[number], standing: number | undefined, d100: number) {
  const fixed = reg.rules.peopleFixed;
  const total = d100 + Math.floor((standing ?? 0) / 2);
  const row = fixed && standing !== undefined && standing >= fixed.standingFrom
    ? reg.pg.family.people.find((p) => p.people === fixed.people)!
    : reg.pg.family.people.find((p) => inSpan(p.span, total))!;
  return { total, people: row.people, homeland: reg.rules.peopleHomes[row.people] };
}
/** The home-town modifier for a class and a standing roll. */
export function homeModifier(reg: (typeof REGIONS)[number], cls: ClassId | undefined, standing: number | undefined) {
  const m = reg.rules.homeMods;
  const byClass = cls ? m.classes[cls] ?? 0 : 0;
  const byStanding = standing === undefined ? 0 : m.standing.find(([lo, hi]) => standing >= lo && standing <= hi)?.[2] ?? 0;
  return byClass + byStanding;
}
export function homeRowIndex(reg: (typeof REGIONS)[number], total: number) {
  return reg.pg.family.home.findIndex((x) => inSpan(x.span, total));
}

/** A verse-table row ('"…who stood at the ford." Someone defended…') as the character's own verse: "Orla, who stood at the ford." */
export function verseLine(row: string, name: string): string {
  const m = row.match(/^"…(.+?)"/);
  const first = name.trim().split(/\s+/)[0] || '…';
  return m ? `“${first}, ${m[1]}”` : row;
}
