// How the Player's Guide's setting data fits together for character creation.
import { PG } from './pg.generated';
import type { Alignment, ClassDef, ClassId } from './osr';
import { REGIONS, baseHome, regionalClassic, regionalFaiths, regionalPeople, regionalRaces, regionalStory } from './regions';

export interface Homeland {
  id: string; name: string; shortName: string; intro: string;
  commonClasses: string; othersAssume: string; whyAdventure: string; fromHome: string;
  tongue: string; faith: string;
  /** A regional homeland: the region's id, and the book's own "Native tongue and faith" line. */
  region?: string; tongueFaith?: string;
}
export type Faith = (typeof PG.faiths)[number];
const CORE: Homeland[] = PG.homelands.map((h) => ({ ...h }));
/** The regional Player's Guides' homelands, filled out from the homeland each one borrows from. */
const REGIONAL: Homeland[] = REGIONS.flatMap(({ pg, rules }) => pg.homelands.map((h) => {
  const x = h as typeof h & Partial<Record<'commonClasses' | 'othersAssume' | 'whyAdventure' | 'fromHome' | 'tongueFaith', string>>;
  const base = CORE.find((b) => b.id === (rules.homes[h.id] as { base: string }).base)!;
  return {
    id: h.id, name: h.name, shortName: h.name, intro: h.intro, region: pg.id, tongueFaith: x.tongueFaith,
    commonClasses: x.commonClasses ?? base.commonClasses, othersAssume: x.othersAssume ?? base.othersAssume,
    whyAdventure: x.whyAdventure ?? base.whyAdventure, fromHome: x.fromHome ?? base.fromHome,
    tongue: base.tongue, faith: base.faith,
  };
}));
/** Every homeland: the Charted World Player's Guide's, then the regional books'. */
export const HOMELANDS: Homeland[] = [...CORE, ...REGIONAL];
export const CORE_HOMELANDS = CORE;
export const homelandById = (id: string) => HOMELANDS.find((h) => h.id === id);

// ---- which faith sections each homeland honors ---------------------------------
const F = {
  oldFaith: 'valdren-the-old-faith-of-the-tuath',
  aurelian: 'aurelion-and-valdrens-aurelians-the-aurelian-gods',
  caelanthe: 'caelanthe-the-lords-of-law-and-the-elemental-lords',
  veyrecourt: 'veyrecourt',
  callowmere: 'callowmere',
  qasirah: 'qasirah-the-gods-of-the-oasis-cities',
  torghul: 'torghul-the-eternal-sky',
  norse: 'the-fjordlands-the-norse-gods',
  corallis: 'corallis-the-akua-of-the-isles',
  saltmere: 'saltmere-the-guild-faiths',
  tavoruk: 'the-tavoruk-clans-the-gods-of-the-clans',
  amaret: 'amaret-its-ancient-gods',
  demihuman: 'the-demihumans-and-humanoids',
};
export const HOMELAND_FAITHS: Record<string, string[]> = {
  'valdren-the-tuath': [F.oldFaith],
  'valdren-the-aurelians': [F.aurelian],
  aurelion: [F.aurelian],
  caelanthe: [F.caelanthe],
  veyrecourt: [F.veyrecourt],
  callowmere: [F.callowmere, F.aurelian, F.oldFaith],
  qasirah: [F.qasirah],
  torghul: [F.torghul],
  'the-fjordlands': [F.norse],
  corallis: [F.corallis, F.aurelian],
  saltmere: [F.saltmere, F.aurelian],
  'the-tavoruk-clans': [F.tavoruk],
  amaret: [F.amaret],
  sylvaine: [F.demihuman],
  deepcairn: [F.demihuman],
  'the-five-hollows': [F.demihuman],
};
export const faithById = (id: string) => PG.faiths.find((f) => f.id === id)!;
/** The family-story table for a homeland: the Player's Guide's row, or the one its regional book builds. */
export function familyStoryFor(homeland: string): { dice: number; options: readonly string[] } | undefined {
  const rows = PG.background.familyStory as Record<string, readonly string[]>;
  if (rows[homeland]) return { dice: 4, options: rows[homeland] };
  return regionalStory(homeland, rows);
}
/** The faith sections a homeland honors (a regional homeland: its own, or its base homeland's). */
export const faithsFor = (homeland: string) => regionalFaiths(homeland) ?? HOMELAND_FAITHS[baseHome(homeland)] ?? [];

// ---- the people a character belongs to (names, oaths) ----------------------------------
const HOMELAND_PEOPLE: Record<string, string> = {
  'valdren-the-tuath': 'The Tuath', 'valdren-the-aurelians': 'Aurelians', aurelion: 'Aurelians',
  caelanthe: 'Caelanthines', veyrecourt: 'Veyreans', callowmere: 'Callowmerians', qasirah: 'Qasiri',
  torghul: 'Torghul', 'the-fjordlands': 'Northmen', corallis: 'Corallis', saltmere: 'Saltmere',
  'the-tavoruk-clans': 'The Tavoruk clans', amaret: 'Amareti', sylvaine: 'Elves', deepcairn: 'Dwarves',
  'the-five-hollows': 'Halflings',
};
export function peopleFor(homeland: string, cls?: ClassId, race?: string): string {
  if (race === 'elf' || race === 'shadow-elf') return 'Elves';
  if (race === 'dwarf' || race === 'ashen-dwarf') return 'Dwarves';
  if (race === 'halfling') return 'Halflings';
  if (cls === 'elf') return 'Elves';
  if (cls === 'dwarf') return 'Dwarves';
  if (cls === 'halfling') return 'Halflings';
  return regionalPeople(homeland) ?? HOMELAND_PEOPLE[baseHome(homeland)] ?? 'Aurelians';
}
export const namesFor = (people: string) => PG.names.find((n) => n.people === people);
export const sayingsFor = (people: string) => PG.sayings.find((n) => n.people === people);

// ---- which classes each homeland can produce (Classes in the Charted World) ----------------
const DEMIHUMAN_HOMES: Record<string, ClassId> = { sylvaine: 'elf', deepcairn: 'dwarf', 'the-five-hollows': 'halfling' };
const DEMIHUMAN_ALSO: Record<string, string[]> = {
  elf: ['valdren-the-tuath', 'valdren-the-aurelians', 'veyrecourt', 'saltmere'],
  dwarf: ['callowmere', 'the-fjordlands', 'saltmere'],
  halfling: ['callowmere', 'valdren-the-tuath', 'valdren-the-aurelians', 'corallis', 'saltmere'],
};
export function classAllowed(cls: ClassDef, regional: string, advanced = false): { ok: boolean; why?: string } {
  if (!advanced && !regionalClassic(regional)) return { ok: false, why: 'This homeland’s people are an Advanced race: choose the Advanced rules.' };
  const homeland = baseHome(regional);
  const only = regionalRaces(regional);
  if (only && !advanced && (cls.id === 'elf' || cls.id === 'dwarf' || cls.id === 'halfling') && !only.includes(cls.id))
    return { ok: false, why: `No ${cls.id} families live in this land.` };
  const home = DEMIHUMAN_HOMES[homeland];
  if (home && !advanced) return home === cls.id ? { ok: true } : { ok: false, why: `Characters from this homeland are ${home}s.` };
  if (cls.homelands && !cls.homelands.includes(homeland))
    return { ok: false, why: cls.id === 'shaman' ? 'Shamans come from Torghul and the Clans of Tavoruk.' : 'Lampkeepers come from Qasirah.' };
  if (cls.id in DEMIHUMAN_ALSO && !DEMIHUMAN_ALSO[cls.id].includes(homeland))
    return { ok: false, why: `No ${cls.id} families live in this land.` };
  if (homeland === 'torghul' || homeland === 'the-tavoruk-clans')
    if (cls.id === 'cleric' || cls.id === 'druid' || cls.id === 'paladin') return { ok: false, why: 'In Torghul and the Tavoruk clans, priests are shamans.' };
  return { ok: true };
}

// ---- gods a cleric or shaman may serve -------------------------------------------------
export interface God { name: string; full: string; alignment: Alignment; favored?: string; faith: string; warning?: string }

/** Gods who take no clerics (druids only, no priests, not playable). */
const NO_CLERICS = new Set([
  'Dagda', 'Lugh', 'Brigit', 'Goibhnie', 'Manannan mac Lir', 'The Morrigan', 'Silvanus', 'Nuada', 'Oghma', 'Dunatis',
  'Scáthach', 'the Master of the Hunt', 'Artemis', 'Zemlyar', 'Moanaru', 'The First Herds', 'Arsu and Azizu', 'Māui',
  'The Norns', 'Shakak', 'Geser', 'Vashnak', 'Skreggoth', 'Tikkazul', 'Grokhar',
]);
const WARNINGS: Record<string, string> = {
  'Erlik Khan': 'His few shamans are feared outcasts: play one only with your GM’s permission.',
  Hastsezini: 'His shamans are Chaotic and feared: play one only with your GM’s permission.',
  Tobadzistsini: 'His shamans are feared: play one only with your GM’s permission.',
  Set: 'Amaret forbade his worship until the pharaoh reopened his temple last year; his priests still forbid it.',
  Gorvenn: 'His clerics must keep their faith secret.',
  Loki: 'His cults hide; ask your GM.',
};

// The cleric alignment rule (Player's Guide, The gods of each land).
const ALSO_NEUTRAL = new Set(['Demeter', 'Tavoruk', 'Quetzalcoatl', 'Hel', 'Tobadzistsini']);
const NO_CHAOTIC = new Set(['Zeus', 'Apollo', 'Idun', 'Isis', 'Nephthys', 'Seker', 'Aglibol', 'Etügen', 'Hotoru', 'Snake-Man',
  'Laevenar Larethian', 'Yrranel, Lord of the Green', 'Nerisael', 'Anemar', 'Melqart', 'Kothar-wa-Khasis']);
const NO_LAWFUL = new Set(['Bast', 'Coyote']);
const ONLY_NEUTRAL = new Set(['Ra', 'Geb', 'Orrunhal', 'Aelvorn']);

export function allowedAlignments(god: God): Alignment[] {
  const n = god.name;
  if (god.alignment !== 'N') return ALSO_NEUTRAL.has(n) ? [god.alignment, 'N'] : [god.alignment];
  if (ONLY_NEUTRAL.has(n)) return ['N'];
  if (NO_CHAOTIC.has(n)) return ['L', 'N'];
  if (NO_LAWFUL.has(n)) return ['N', 'C'];
  return ['L', 'N', 'C'];
}

const baseName = (full: string) => full.split(',')[0].trim();

export function godsOf(faithId: string, druids = false): God[] {
  const f = faithById(faithId);
  const weapons = f.favoredWeapons as Record<string, string>;
  const out: God[] = [];
  for (const g of f.gods) {
    const name = baseName(g.name);
    if (NO_CLERICS.has(name) && !druids) continue; // the Old Faith: only Diancecht, Arawn and the Hound take clerics
    const favored = Object.entries(weapons).find(([k]) => k.toLowerCase() === name.toLowerCase())?.[1];
    out.push({ name, full: g.name, alignment: g.alignment as Alignment, favored, faith: faithId, warning: WARNINGS[name] });
  }
  return out;
}

// ---- favored weapons → OSE weapons ------------------------------------------------------
const WORD: Record<string, string[]> = {
  bow: ['Shortbow', 'Longbow'], sword: ['Sword'], 'short sword': ['Short sword'], spear: ['Spear'], club: ['Club'],
  staff: ['Staff'], mace: ['Mace'], dagger: ['Dagger'], sling: ['Sling'], 'battle axe': ['Battle axe'],
  'hand axe': ['Hand axe'], 'war hammer': ['War hammer'], hammer: ['War hammer'], lance: ['Lance'],
};
export function favoredToOse(favored?: string): string[] {
  if (!favored || favored.startsWith('none')) return [];
  return favored.split(' or ').flatMap((w) => WORD[w.trim()] ?? []);
}

export const ALIGNMENT_LANGUAGE: Record<Alignment, string> = { L: 'Lawful', N: 'Neutral', C: 'Chaotic' };

/** The native tongue from the Homeland lookup, or null when it is only Aurelian or given by the class. */
export function nativeTongue(h: Homeland): string | null {
  const t = h.tongue;
  if (t.startsWith('None beyond') || t.startsWith('As the')) return null;
  return t;
}

// ---- where each homeland sits on the Player's Guide's map (public/map.jpg), in % of its width and height ----
export const MAP_PINS: Record<string, { x: number; y: number; edge?: boolean }> = {
  'valdren-the-tuath': { x: 62.5, y: 56.5 },
  'valdren-the-aurelians': { x: 65.8, y: 66.5 },
  aurelion: { x: 78.3, y: 76.5 },
  caelanthe: { x: 98, y: 61, edge: true },      // east, beyond the map
  veyrecourt: { x: 15.5, y: 21 },
  callowmere: { x: 38.8, y: 51 },
  qasirah: { x: 85, y: 34 },
  torghul: { x: 44, y: 26 },
  'the-fjordlands': { x: 73, y: 10 },
  corallis: { x: 19, y: 77 },
  saltmere: { x: 49, y: 76 },
  'the-tavoruk-clans': { x: 9, y: 53 },
  amaret: { x: 98, y: 71, edge: true },         // the Isle of Daybreak, east beyond the map
  sylvaine: { x: 51.7, y: 52 },
  deepcairn: { x: 64.6, y: 29.5 },
  'the-five-hollows': { x: 45, y: 61.5 },
};

// ---- the tongues a character may learn (Player's Guide, Coins and tongues) ----------------------
export const LANGUAGE_GROUPS: { group: string; languages: string[] }[] = [
  { group: 'Human tongues', languages: ['Caelanthine', 'Tuath (Tuathian)', 'Northern', 'Torghul', 'Qasiri', 'Wailani', 'Amareti',
    'Averoignian', 'Morathine', 'The clans’ tongue (Tavoruk)'] },
  { group: 'Demihuman tongues', languages: ['Elvish', 'Dwarvish', 'Gnomish', 'Halfling'] },
  { group: 'Humanoid tongues', languages: ['Orcish', 'Goblin', 'Hobgoblin', 'Kobold', 'Gnoll', 'Ogre'] },
];
/** The first word of a language, for matching "Tuath (Tuathian)" with "Tuath" and "The clans' tongue" with "The clans’ tongue (Tavoruk)". */
export const languageKey = (l: string) => l.toLowerCase().replace(/^the /, '').split(/[\s(’']/)[0];
