import { useState } from 'react';
import {
  ABILITIES, ABILITY_NAMES, ALIGNMENT_NAMES, ARMOUR, AMMO, CLASSES, GEAR, WEAPONS,
  advancedBookSize, classById, stdMod, type Ability, type Alignment, type ClassDef, type Item,
} from './data/ose';
import { PG } from './data/pg.generated';
import {
  CORE_HOMELANDS, LANGUAGE_GROUPS, MAP_PINS, languageKey, allowedAlignments, classAllowed, faithById, faithsFor, familyStoryFor, godsOf, homelandById,
  namesFor, peopleFor, sayingsFor,
} from './data/setting';
import { REGIONS, homeModifier, homeRowIndex, regionOf, regionalNames, rollPeople, standingRow, verseLine } from './data/regions';
import { RACES, raceAllowed, raceMaxLevel, resilienceBonus, type RaceDef } from './data/races';
import {
  ROLL_METHODS, UNPLACED, adjustBudget, hitDie, weaponOk, levelCap, raceOf, racedScores, spellSlots, xpBonus, encumbrance, equipmentWarnings, freeItems, baseScores, die, favoredWeapons, finalScores, hitPoints, languages, roll,
  rollAbilities, spent, sum, type Character,
} from './lib/character';
import { Inline } from './lib/inline';
import { fixedHpAfterNinth, hitDiceRolled, levelForXp, maxLevel, nextLevelXp, ordinal, rowAt, spellList, type SpellInfo } from './data/levels';

export interface StepProps { c: Character; set: (patch: Partial<Character>) => void }

const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `${n}` : '0');

// ---- 1. Ability scores ----------------------------------------------------------------
export function AbilitiesStep({ c, set }: StepProps) {
  const base = baseScores(c);
  const arrange = c.method === '3d6-arrange' || c.method === '4d6-drop-arrange';
  const rolled = c.rolls.length === 6;
  const placed = c.order.filter((k) => k >= 0);
  const subPar = base && (Object.values(base).every((v) => v < 9) || Object.values(base).filter((v) => v < 7).length >= 2);
  const fresh = { order: arrange ? UNPLACED : [0, 1, 2, 3, 4, 5], lowered: {}, raised: {} };
  const place = (i: number, k: number) => {
    const order = c.order.map((x) => (x === k ? -1 : x));   // a roll can only be used once
    order[i] = k;
    set({ order, lowered: {}, raised: {} });
  };
  return (
    <section>
      <h2>Roll your ability scores</h2>
      <p>Roll 3d6 for each ability, in order, as the rules describe. Your DM may allow one of the variants.</p>
      <div className="choices row">
        {ROLL_METHODS.map((m) => (
          <label key={m.id} className={`chip ${c.method === m.id ? 'on' : ''}`}>
            <input type="radio" name="method" checked={c.method === m.id}
              onChange={() => set({ method: m.id, rolls: [], order: m.id === '3d6-in-order' || m.id === 'manual' ? [0, 1, 2, 3, 4, 5] : UNPLACED, lowered: {}, raised: {} })} />
            {m.label}
          </label>
        ))}
      </div>
      <p className="note">{ROLL_METHODS.find((m) => m.id === c.method)!.note}</p>
      {c.method !== 'manual' && (
        <button className="primary" onClick={() => set({ rolls: rollAbilities(c.method), ...fresh })}>
          {rolled ? 'Roll again' : 'Roll the dice'}
        </button>
      )}
      {arrange && rolled && (
        <div className="pool">
          <span>Your rolls:</span>
          {c.rolls.map((r, k) => (
            <span key={k} className={`roll ${c.order.includes(k) ? 'used' : ''}`} title={r.join(', ')}>{sum(r)}</span>
          ))}
          <button onClick={() => set({ order: [0, 1, 2, 3, 4, 5], lowered: {}, raised: {} })}>Place in order</button>
          <button onClick={() => set({ ...fresh })} disabled={!placed.length}>Clear</button>
        </div>
      )}
      {(rolled || c.method === 'manual') && (
        <table className="abilities">
          <thead><tr><th>Ability</th>{arrange && <th>Roll</th>}<th>Score</th><th>Modifier</th></tr></thead>
          <tbody>
            {ABILITIES.map((a, i) => {
              const k = c.order[i];
              const score = c.method === 'manual' ? c.manual[a] : arrange ? (k >= 0 ? sum(c.rolls[k]) : undefined) : sum(c.rolls[i]);
              return (
                <tr key={a}>
                  <th>{ABILITY_NAMES[a]}</th>
                  {arrange && (
                    <td>
                      <select value={k} onChange={(e) => place(i, Number(e.target.value))}>
                        <option value={-1}>Choose a roll…</option>
                        {c.rolls.map((r, j) => (j === k || !c.order.includes(j)) && (
                          <option key={j} value={j}>{sum(r)} ({r.join(', ')})</option>
                        ))}
                      </select>
                    </td>
                  )}
                  <td>
                    {c.method === 'manual' ? (
                      <input type="number" min={3} max={18} value={c.manual[a]}
                        onChange={(e) => set({ manual: { ...c.manual, [a]: Math.max(3, Math.min(18, Number(e.target.value) || 3)) } })} />
                    ) : (
                      <span className="score">{score ?? '—'} {!arrange && <small>({c.rolls[i].join(', ')})</small>}</span>
                    )}
                  </td>
                  <td>{score !== undefined ? sign(stdMod(score)) : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {arrange && rolled && !base && <p className="note">Place each roll on an ability; each roll can be used once.</p>}
      {subPar && <p className="warn">Sub-par character: all scores below 9, or two below 7. Your DM may let you roll again.</p>}
    </section>
  );
}

// ---- 2. Homeland --------------------------------------------------------------------
export function HomelandStep({ c, set }: StepProps) {
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const choose = (id: string) => set({ homeland: id, classId: undefined, faith: undefined, god: undefined, alignment: undefined, lowered: {}, raised: {}, background: { ...c.background, story: undefined, home: undefined, homeRoll: undefined } });
  const strangers = h && PG.strangers.find((s) => h.shortName.startsWith(s.land.replace(/^The /, '')) || s.land.includes(h.shortName.split(':')[0].replace(/^The /, '')));
  return (
    <section>
      <h2>Choose your homeland</h2>
      <p>Choose where you were born, on the map or from the list. Caelanthe and Amaret lie east, beyond the edge of the map.</p>
      <div className="map">
        <img src={`${import.meta.env?.BASE_URL ?? "/"}map.jpg`} alt="The Charted World, 1000 AC" />
        {CORE_HOMELANDS.map((x) => {
          const pin = MAP_PINS[x.id];
          if (!pin) return null;
          return (
            <button key={x.id} className={`pin ${pin.edge ? 'edge' : ''} ${c.homeland === x.id ? 'on' : ''}`}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }} title={x.name} aria-label={x.name}
              onClick={() => choose(x.id)}>
              {pin.edge ? <span>{x.shortName} →</span> : <span className="label">{x.shortName}</span>}
            </button>
          );
        })}
      </div>
      <div className="grid">
        {CORE_HOMELANDS.map((x) => (
          <button key={x.id} className={`card ${c.homeland === x.id ? 'on' : ''}`}
            onClick={() => choose(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      {REGIONS.map((reg) => <RegionHomes key={reg.pg.id} reg={reg} c={c} set={set} choose={choose} />)}
      {h && (
        <article className="detail">
          <h3>{h.name}</h3>
          <p><Inline text={h.intro} /></p>
          <dl>
            <dt>Common classes</dt><dd><Inline text={h.commonClasses} /></dd>
            <dt>Others assume</dt><dd><Inline text={h.othersAssume} /></dd>
            <dt>Why adventure?</dt><dd><Inline text={h.whyAdventure} /></dd>
            <dt>From home</dt><dd><Inline text={h.fromHome} /></dd>
            {h.tongueFaith ? <><dt>Native tongue and faith</dt><dd><Inline text={h.tongueFaith} /></dd></>
              : <><dt>Native tongue</dt><dd>{h.tongue}</dd><dt>Chief faith</dt><dd>{h.faith}</dd></>}
            {strangers && <><dt>How strangers fare there</dt><dd>Strangers: {strangers.strangers}. Demihumans: {strangers.demihumans}. Spellcasters: {strangers.spellcasters}. Foreign clerics: {strangers.foreignClerics}.</dd></>}
          </dl>
        </article>
      )}
      <p className="note"><Inline text={PG.othersNote} /></p>
    </section>
  );
}

const spanText = (sp: readonly number[], d100 = false) => (sp[1] >= 999 ? `${sp[0]}+` : sp[0] === sp[1] ? `${d100 && sp[0] === 100 ? '00' : sp[0]}` : `${d100 ? String(sp[0]).padStart(2, '0') : sp[0]}–${sp[1]}`);

/** A regional Player's Guide's homelands, with its family-standing and people rolls. */
function RegionHomes({ reg, c, set, choose }: StepProps & { reg: (typeof REGIONS)[number]; choose: (id: string) => void }) {
  const { pg, rules } = reg;
  const homes = Object.keys(rules.homes).map((id) => homelandById(id)!).filter(Boolean);
  const st = standingRow(pg, c.background.standing);
  const [people, setPeople] = useState<string>();
  const standing = (n?: number) => set({ background: { ...c.background, standing: n } });
  return (
    <article className="detail region">
      <h3>From <em>{pg.book}</em></h3>
      <p><Inline text={pg.chapterIntro} /></p>
      <div className="grid">
        {homes.map((x) => (
          <button key={x.id} className={`card ${c.homeland === x.id ? 'on' : ''}`} onClick={() => choose(x.id)}>{x.name}</button>
        ))}
      </div>
      <p className="note"><Inline text={pg.family.intro.join(' ')} /></p>
      <div className="bg-table">
        <div className="row">
          <h4>Your family’s standing</h4>
          <button onClick={() => standing(die(100))}>Roll 1d100</button>
          {c.background.standing !== undefined && <span className="result">Rolled {c.background.standing}</span>}
        </div>
        <select value={st ? pg.family.standing.indexOf(st) : ''} onChange={(e) => standing(e.target.value === '' ? undefined : pg.family.standing[Number(e.target.value)].span[0])}>
          <option value="">Choose…</option>
          {pg.family.standing.map((x, i) => <option key={i} value={i}>{spanText(x.span, true)}. {x.family.replace(/\*/g, '')}</option>)}
        </select>
        {st && <p className="note">Your purse meant: {st.purse}. <Inline text={pg.family.standingNote} /></p>}
      </div>
      <div className="bg-table">
        <div className="row">
          <h4>Your people</h4>
          <button onClick={() => { const d = die(100); const p = rollPeople(reg, c.background.standing, d); setPeople(`Rolled ${d} + ${Math.floor((c.background.standing ?? 0) / 2)} = ${p.total}: ${p.people}`); choose(p.homeland); }}>
            Roll 1d100 + half your standing
          </button>
          {people && <span className="result">{people}</span>}
        </div>
        <p className="note"><Inline text={pg.family.peopleRule} /></p>
      </div>
    </article>
  );
}

// ---- 3. Class, adjustments, hit points --------------------------------------------
const CLASS_NOTE_KEY: Record<string, string> = {
  cleric: 'clerics', fighter: 'fighters', 'magic-user': 'magic-users', thief: 'thieves', dwarf: 'dwarves',
  elf: 'elves', halfling: 'halflings', lampkeeper: 'clerics',
};
function meetsMinimums(cls: ClassDef, s: Record<Ability, number> | null) {
  if (!s) return true;
  return Object.entries(cls.minimums).every(([a, v]) => s[a as Ability] >= (v ?? 0));
}

const ADVANCED_FITS: Partial<Record<string, string>> = {
  acrobat: 'Any great city; Aurelion’s arena and Veyrecourt’s court are full of both.', assassin: 'Any great city; Aurelion’s arena and Veyrecourt’s court are full of both.',
  barbarian: 'The Fjordlands, the Torghul steppe, the far north.', bard: 'The Tuath (the bards of the Old Faith), the Northern skalds, Aurelion, Callowmere.',
  druid: 'The Tuath groves of Valdren, the elves (the Tavoruk clans’ priests use the shaman class).', illusionist: 'Caelanthe, Veyrecourt.',
  knight: 'Aurelion, Valdren’s Aurelian lords, Caelanthe, Callowmere.', paladin: 'Aurelion (Athena), the Fjordlands (Tyr), Caelanthe (Donblas), Qasirah (Allat).',
  ranger: 'Valdren’s forests, Sylvaine, the Five Hollows, the Tavoruk clans.', gnome: 'The hills of Valdren and Deepcairn.',
  'half-elf': 'Valdren, Callowmere, Veyrecourt, the Saltmere Compact.',
};
const meetsRace = (r: RaceDef, s: Record<Ability, number> | null) => !s || Object.entries(r.minimums).every(([a, v]) => s[a as Ability] >= (v ?? 0));
const modText = (r: RaceDef) => Object.entries(r.mods).map(([a, v]) => `${sign(v!)} ${a}`).join(', ');

/** Every class the character's rules, race and homeland allow, and why the others are closed. */
function classOptions(c: Character) {
  const advanced = c.rules === 'advanced';
  const race = raceOf(c);
  return CLASSES.filter((k) => (advanced ? k.mode !== 'classic' : k.mode !== 'advanced')).map((k) => {
    let why = classAllowed(k, c.homeland!, advanced).why;
    const cap = advanced ? raceMaxLevel(race, k.id, maxLevel(k.id)) : maxLevel(k.id);
    // classes the race can never take are left out; classes closed by the homeland stay, with the reason
    const never = advanced && (cap === undefined || (race.id !== 'human' && (k.id === 'shaman' || k.id === 'lampkeeper')));
    return { k, why, cap, never };
  }).filter((o) => !o.never);
}

export function ClassStep({ c, set }: StepProps) {
  const base = baseScores(c);
  const raced = racedScores(c);
  const s = finalScores(c);
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!c.homeland) return <section><h2>Choose your class</h2><p className="warn">Choose a homeland first.</p></section>;
  const budget = adjustBudget(c);
  const notes = PG.classNotes as Record<string, string>;
  const advanced = c.rules === 'advanced';
  const race = raceOf(c);
  const reset = { classId: undefined, lowered: {}, raised: {}, hpRolls: [], level: 1, xp: 0, spellBook: [], memorised: {}, bought: {}, alignment: undefined, faith: undefined, god: undefined };
  const options = classOptions(c);
  const cap = levelCap(c);
  const hd = hitDie(c);
  return (
    <section>
      <h2>{advanced ? 'Choose your race and class' : 'Choose your class'}</h2>
      <div className="choices row">
        {(['classic', 'advanced'] as const).map((r) => (
          <label key={r} className={`chip ${c.rules === r ? 'on' : ''}`}>
            <input type="radio" name="rules" checked={c.rules === r}
              onChange={() => set({ ...reset, rules: r, race: r === 'advanced' ? (raceAllowed(RACES[0], c.homeland!).ok ? 'human' : undefined) : undefined })} />
            {r === 'classic' ? 'Classic rules' : 'Advanced rules'}
          </label>
        ))}
      </div>
      <p className="note">{advanced
        ? 'OSE Advanced Fantasy: choose a race, then a class open to it. Demihumans have a maximum level in each class. Ask your DM before playing the races marked “DM’s permission”.'
        : 'OSE Classic Fantasy, the Player’s Guide’s default: dwarves, elves and halflings are classes of their own. Your DM may use the Advanced rules instead.'}</p>
      <label className="check"><input type="checkbox" checked={c.advancedHitDice} onChange={(e) => set({ advancedHitDice: e.target.checked, hpRolls: [] })} />
        Optional rule, Advanced hit dice: the larger dice of OSE p13 (fighters d10, clerics d8, thieves d6…)</label>

      {advanced && (
        <>
          <h3>Race</h3>
          <div className="grid">
            {RACES.map((r) => {
              const home = raceAllowed(r, c.homeland!);
              const mins = meetsRace(r, base);
              return (
                <button key={r.id} disabled={!home.ok || !mins} className={`card ${c.race === r.id ? 'on' : ''}`}
                  onClick={() => set({ ...reset, race: r.id })}>
                  <strong>{r.name}</strong>
                  <small>{!home.ok ? home.why : !mins ? `Needs ${Object.entries(r.minimums).map(([a, v]) => `${a} ${v}`).join(', ')}` : modText(r) || 'No ability modifiers'}</small>
                  {r.dmPermission && home.ok && <small className="warn">DM’s permission</small>}
                </button>
              );
            })}
          </div>
          {c.race && (
            <article className="detail">
              <h3>{race.name}</h3>
              {ADVANCED_FITS[race.id] && <p><strong>In the Charted World:</strong> {ADVANCED_FITS[race.id]}</p>}
              {race.dmPermission && <p className="warn">The Player’s Guide doesn’t place {race.name.toLowerCase()}s in the Charted World: ask your DM first.</p>}
              <dl>
                {modText(race) && <><dt>Ability modifiers</dt><dd>{modText(race)} (already applied below)</dd></>}
                <dt>Languages</dt><dd>{race.languages.join(', ')}</dd>
                <dt>Classes</dt><dd>{race.classes ? Object.entries(race.classes).map(([k, v]) => `${classById(k as ClassDef['id']).name} ${ordinal(v!)}`).join(', ') : 'Any, to any level'}</dd>
                {race.abilities.length > 0 && <><dt>Abilities</dt><dd><ul>
                  {race.abilities.map((a) => <li key={a}>{a}</li>)}
                  {race.resilience && raced && <li>Resilience: +{resilienceBonus(raced.CON)} to saves against {race.resilience} (CON {raced.CON}).</li>}
                  {race.size && <li>{race.size === 'small' ? 'Small: small weapons only (no longbows, two-handed swords, battle axes, lances or pole arms); armour tailored to size.' : 'Small or normal-sized weapons only (no longbows or two-handed swords).'}</li>}
                </ul></dd></>}
              </dl>
              {race.npcOption?.length ? <p className="note">In some settings, {race.name.toLowerCase()} {race.npcOption.map((k) => classById(k).name.toLowerCase() + 's').join(' and ')} exist only as NPCs: your DM’s choice.</p> : null}
            </article>
          )}
          {c.race && <h3>Class</h3>}
        </>
      )}

      {(!advanced || c.race) && (
        <div className="grid">
          {options.map(({ k, why, cap: kcap }) => {
            const mins = meetsMinimums(k, raced);
            const disabled = !!why || !mins;
            return (
              <button key={k.id} disabled={disabled} title={why ?? (!mins ? 'Ability minimums not met' : '')}
                className={`card ${c.classId === k.id ? 'on' : ''}`}
                onClick={() => set({ ...reset, race: c.race, classId: k.id,
                  ...(k.serves === 'lamp' ? { faith: 'qasirah-the-gods-of-the-oasis-cities', god: 'The Lamp' } : {}),
                  ...(k.alignments?.length === 1 ? { alignment: k.alignments[0] } : {}) })}>
                <strong>{k.name}</strong>
                <small>{why ?? (!mins ? `Needs ${Object.entries(k.minimums).map(([a, v]) => `${a} ${v}`).join(', ')}` : `Prime: ${k.primes.join(' & ')} · d${c.advancedHitDice && k.hitDieAdvanced ? k.hitDieAdvanced : k.hitDie}${advanced && kcap !== undefined && kcap < 14 ? ` · max ${ordinal(kcap)}` : ''}`)}</small>
                {advanced && !why && k.mode === 'advanced' && ADVANCED_FITS[k.id] && <small>{ADVANCED_FITS[k.id]}</small>}
              </button>
            );
          })}
        </div>
      )}
      {cls && (
        <article className="detail">
          <h3>{advanced && race.id !== 'human' ? `${race.name} ${cls.name.toLowerCase()}` : cls.name}</h3>
          {CLASS_NOTE_KEY[cls.id] && notes[CLASS_NOTE_KEY[cls.id]] && <p><Inline text={notes[CLASS_NOTE_KEY[cls.id]]} /></p>}
          {advanced && race.npcOption?.includes(cls.id) && <p className="warn">In some settings, {race.name.toLowerCase()} {cls.name.toLowerCase()}s exist only as NPCs: check with your DM.</p>}
          <dl>
            <dt>Armour</dt><dd>{cls.armour}</dd>
            <dt>Weapons</dt><dd>{cls.weapons}{race.size ? ` (${race.size === 'small' ? 'small weapons only' : 'no longbows or two-handed swords'})` : ''}</dd>
            {cls.alignments && <><dt>Alignment</dt><dd>{cls.alignments.map((a) => ALIGNMENT_NAMES[a]).join(' or ')}</dd></>}
            <dt>Abilities</dt><dd><ul>{cls.abilities.map((a) => <li key={a}>{a}</li>)}</ul></dd>
          </dl>

          {s && base && (
            <>
              <h4>Adjust your ability scores</h4>
              <p className="note">Lower Strength, Intelligence or Wisdom by 2 to raise a prime requisite by 1. No score may go below 9, and no prime requisite above 18.{cls.cannotLower?.length ? ` ${cls.name}s may not lower ${cls.cannotLower.join(', ')}.` : ''}</p>
              <table className="abilities">
                <tbody>
                  {ABILITIES.map((a) => {
                    const prime = cls.primes.includes(a);
                    const lowerable = (['STR', 'INT', 'WIS'] as Ability[]).includes(a) && !prime && !cls.cannotLower?.includes(a);
                    return (
                      <tr key={a}>
                        <th>{ABILITY_NAMES[a]}{prime && ' (prime)'}</th>
                        <td>{raced?.[a] ?? base[a]}</td>
                        <td>→ <strong>{s[a]}</strong></td>
                        <td>
                          {lowerable && <>
                            <button disabled={s[a] - 2 < 9} onClick={() => set({ lowered: { ...c.lowered, [a]: (c.lowered[a] ?? 0) + 2 } })}>−2</button>
                            <button disabled={!c.lowered[a] || budget.available < 1 && (c.lowered[a] ?? 0) <= 0} onClick={() => {
                              const lowered = { ...c.lowered, [a]: Math.max(0, (c.lowered[a] ?? 0) - 2) };
                              const avail = Math.floor(Object.values(lowered).reduce((x, y) => x + (y ?? 0), 0) / 2);
                              if (budget.raised > avail) return;
                              set({ lowered });
                            }}>undo</button>
                          </>}
                          {prime && <>
                            <button disabled={budget.available < 1 || s[a] >= 18} onClick={() => set({ raised: { ...c.raised, [a]: (c.raised[a] ?? 0) + 1 } })}>+1</button>
                            <button disabled={!c.raised[a]} onClick={() => set({ raised: { ...c.raised, [a]: (c.raised[a] ?? 0) - 1 } })}>undo</button>
                          </>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {budget.available > 0 && <p className="note">You have {budget.available} point{budget.available > 1 ? 's' : ''} to add to a prime requisite.</p>}

              <h4>Level and experience</h4>
              <div className="row">
                <label>Level <select value={c.level} onChange={(e) => {
                  const level = Number(e.target.value);
                  const lo = rowAt(cls.id, level).xp, hi = nextLevelXp(cls.id, level);
                  set({ level, xp: c.xp >= lo && (hi === null || c.xp < hi) ? c.xp : lo, hpRolls: c.hpRolls.slice(0, hitDiceRolled(level)) });
                }}>
                  {Array.from({ length: cap }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}
                </select></label>
                <label>Experience points <input type="number" min={0} step={100} value={c.xp} onChange={(e) => {
                  const xp = Math.max(0, Number(e.target.value) || 0);
                  const level = Math.min(cap, levelForXp(cls.id, xp));
                  set({ xp, level, hpRolls: c.hpRolls.slice(0, hitDiceRolled(level)) });
                }} /></label>
                <span className="note">
                  {c.level < cap && nextLevelXp(cls.id, c.level) !== null ? `${nextLevelXp(cls.id, c.level)!.toLocaleString('en-US')} XP for level ${c.level + 1}` : `Maximum level (${cap}${cap < maxLevel(cls.id) ? ` for a ${race.name.toLowerCase()}` : ''})`}
                  {xpBonus(c, s) ? `; earns ${xpBonus(c, s) > 0 ? '+' : ''}${xpBonus(c, s)}% XP (prime requisite)` : ''}
                </span>
              </div>

              <h4>Roll your hit points</h4>
              <p className="note">One d{hd} per level up to 9th, with your Constitution modifier ({sign(stdMod(s.CON))}); at least 1 per die. {c.level > 9 ? `After 9th level, +${fixedHpAfterNinth(cls.id, c.level)} hit points in all, with no Constitution modifier.` : ''}</p>
              <label className="check"><input type="checkbox" checked={c.rerollLow} onChange={(e) => set({ rerollLow: e.target.checked })} />
                Optional rule: re-roll 1s and 2s at 1st level</label>
              <div className="hp-rolls">
                {Array.from({ length: hitDiceRolled(c.level) }, (_, k) => {
                  const r = c.hpRolls[k];
                  const rollOne = () => {
                    let x = die(hd);
                    while (k === 0 && c.rerollLow && x <= 2) x = die(hd);
                    const hpRolls = [...c.hpRolls]; hpRolls[k] = x;
                    set({ hpRolls });
                  };
                  const ready = k === 0 || c.hpRolls[k - 1] !== undefined;
                  return (
                    <div key={k} className="row">
                      <span className="hp-level">Level {k + 1}</span>
                      <button className={r === undefined ? 'primary' : ''} disabled={!ready} onClick={rollOne}>{r === undefined ? `Roll 1d${hd}` : 'Roll again'}</button>
                      {r !== undefined && <span>rolled {r} → {Math.max(1, r + stdMod(s.CON))}</span>}
                    </div>
                  );
                })}
              </div>
              {hitPoints(c, s) !== undefined && <p className="result">Hit points: <strong>{hitPoints(c, s)}</strong></p>}
            </>
          )}
        </article>
      )}
    </section>
  );
}

// ---- 4. Alignment and faith --------------------------------------------------------
export function FaithStep({ c, set }: StepProps) {
  const [showAll, setShowAll] = useState(false);
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!c.homeland || !cls) return <section><h2>Choose your alignment and faith</h2><p className="warn">Choose a homeland and class first.</p></section>;
  const druids = cls.id === 'druid' || cls.id === 'bard';   // nature priests: the druid-only gods too
  const gods = (id: string) => godsOf(id, druids);
  const demi = raceOf(c).id !== 'human' && !['half-elf', 'half-orc'].includes(raceOf(c).id);
  const home = [...new Set([...faithsFor(c.homeland), ...(demi ? ['the-demihumans-and-humanoids'] : [])])].filter((id) => gods(id).length);
  const everyFaith = showAll || home.length === 0;   // Veyrecourt has no faith of its own
  const faithIds = everyFaith ? PG.faiths.map((f) => f.id).filter((id) => gods(id).length) : home;
  const god = c.faith && c.god && c.god !== 'The Lamp' ? gods(c.faith).find((g) => g.name === c.god) : undefined;
  const byGod: Alignment[] = cls.serves === 'lamp' ? ['L', 'N'] : cls.serves === 'god' && god ? allowedAlignments(god) : ['L', 'N', 'C'];
  const allowed = byGod.filter((a) => !cls.alignments || cls.alignments.includes(a));
  const needsGod = cls.serves === 'god';
  return (
    <section>
      <h2>Choose your alignment and faith</h2>
      <p className="note"><Inline text={PG.faithRule} /></p>
      {c.homeland === 'veyrecourt' && needsGod && <p className="warn">Veyrecourt outlaws clerics: any cleric discovered there is put to death.</p>}
      {cls.serves === 'lamp' ? (
        <p>A lampkeeper serves the <strong>Path of the Lamp</strong>, not a god, and must be Lawful or Neutral.</p>
      ) : (
        <>
          <p>{needsGod ? (cls.id === 'paladin' ? 'Choose the god whose holy order you serve: a paladin must be Lawful, so their god must accept Lawful followers.' : 'Choose the god you serve.') : druids ? 'Druids and bards serve nature and the gods who personify it; choosing one is optional, and the gods served only by druids are listed too.' : 'Anyone may honor a god, or none. This is optional for your class.'}</p>
          {cls.alignments && <p className="note">{cls.name}s must be {cls.alignments.map((a) => ALIGNMENT_NAMES[a]).join(' or ')}.</p>}
          <label className="check"><input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />
            Show the faiths of every land</label>
          {faithIds.map((fid) => {
            const f = faithById(fid);
            const list = gods(fid);
            return (
              <details key={fid} open={!everyFaith || c.faith === fid}>
                <summary>{f.title}</summary>
                {f.text.map((t, i) => <p key={i} className="faith-text"><Inline text={t.replace(/^- /, '')} /></p>)}
                {f.forClerics.map((t, i) => <p key={i} className="faith-text clerics"><Inline text={t} /></p>)}
                <div className="grid gods">
                  {list.map((g) => {
                    const ok = (!c.alignment || allowedAlignments(g).includes(c.alignment)) && (!cls.alignments || !needsGod || allowedAlignments(g).some((a) => cls.alignments!.includes(a)));
                    return (
                      <button key={g.name} className={`card ${c.faith === fid && c.god === g.name ? 'on' : ''}`}
                        onClick={() => set({ faith: fid, god: g.name, alignment: allowedAlignments(g).includes(c.alignment as Alignment) ? c.alignment : undefined, bought: {} })}>
                        <strong>{g.name} ({g.alignment})</strong>
                        <small>Clerics: {allowedAlignments(g).map((a) => ALIGNMENT_NAMES[a]).join(', ')}{g.favored ? ` · ${g.favored}` : ''}</small>
                        {!ok && <small className="warn">Not your alignment</small>}
                        {g.warning && <small className="warn">{g.warning}</small>}
                      </button>
                    );
                  })}
                </div>
              </details>
            );
          })}
          {!needsGod && c.god && <button onClick={() => set({ faith: undefined, god: undefined })}>Honor no god in particular</button>}
        </>
      )}
      <h4>Alignment</h4>
      <div className="choices row">
        {(['L', 'N', 'C'] as Alignment[]).map((a) => (
          <label key={a} className={`chip ${c.alignment === a ? 'on' : ''} ${allowed.includes(a) ? '' : 'off'}`}>
            <input type="radio" name="align" disabled={!allowed.includes(a)} checked={c.alignment === a} onChange={() => set({ alignment: a })} />
            {ALIGNMENT_NAMES[a]}
          </label>
        ))}
      </div>
    </section>
  );
}

// ---- 5. Languages ------------------------------------------------------------------
export function LanguagesStep({ c, set }: StepProps) {
  const s = finalScores(c);
  const l = languages(c, s);
  const extras = Array.from({ length: l.extraSlots }, (_, i) => c.extraLanguages[i] ?? '');
  const known = new Set(l.known.map(languageKey));
  const listed = new Set(LANGUAGE_GROUPS.flatMap((g) => g.languages));
  const choose = (i: number, v: string) => { const x = [...extras]; x[i] = v; set({ extraLanguages: x }); };
  return (
    <section>
      <h2>Note your languages</h2>
      <ul className="plain">{l.known.map((k) => <li key={k}>{k}</li>)}</ul>
      <p>Literacy: {l.literacy || '—'}</p>
      {l.extraSlots > 0 ? (
        <>
          <p>Your Intelligence gives you {l.extraSlots} more language{l.extraSlots > 1 ? 's' : ''}.</p>
          {extras.map((v, i) => {
            const taken = new Set(extras.filter((_, j) => j !== i).map(languageKey));
            const custom = v !== '' && !listed.has(v);
            return (
              <div key={i} className="row">
                <select value={custom ? '__other' : v} onChange={(e) => choose(i, e.target.value === '__other' ? ' ' : e.target.value)}>
                  <option value="">Choose a language…</option>
                  {LANGUAGE_GROUPS.map((g) => (
                    <optgroup key={g.group} label={g.group}>
                      {g.languages.filter((x) => !known.has(languageKey(x)) && (x === v || !taken.has(languageKey(x))))
                        .map((x) => <option key={x} value={x}>{x}</option>)}
                    </optgroup>
                  ))}
                  <option value="__other">Another tongue (write it in)…</option>
                </select>
                {custom && <input className="wide" autoFocus placeholder="The speech of a distant land" value={v.trim()}
                  onChange={(e) => choose(i, e.target.value || ' ')} />}
              </div>
            );
          })}
        </>
      ) : <p className="note">Your Intelligence gives no extra languages.</p>}
    </section>
  );
}

// ---- 6. Equipment ------------------------------------------------------------------
function ItemRow({ item, c, set, usable, tag }: { item: Item; usable: boolean; tag?: string } & StepProps) {
  const q = c.bought[item.name] ?? 0;
  const left = (c.gold ?? 0) - spent(c);
  const add = (d: number) => {
    const bought = { ...c.bought, [item.name]: Math.max(0, q + d) };
    if (!bought[item.name]) delete bought[item.name];
    set({ bought });
  };
  return (
    <tr className={usable ? '' : 'unusable'}>
      <td>{item.name}{tag && <span className="tag">{tag}</span>}</td>
      <td>{item.damage ?? (item.ac !== undefined ? (item.kind === 'shield' ? '+1 AC' : `AC ${item.ac} [${19 - item.ac}]`) : '')}</td>
      <td className="num">{item.cost} gp</td>
      {c.detailedEncumbrance && <td className="num">{item.weight ? `${item.weight} cn` : ''}</td>}
      <td className="qty">
        <button disabled={!q} onClick={() => add(-1)}>−</button>
        <span>{q}</span>
        <button disabled={!usable || item.cost > left} onClick={() => add(1)}>+</button>
      </td>
    </tr>
  );
}

export function EquipmentStep({ c, set }: StepProps) {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls) return <section><h2>Buy your equipment</h2><p className="warn">Choose a class first.</p></section>;
  const fav = favoredWeapons(c);
  const left = (c.gold ?? 0) - spent(c);
  const h = c.homeland ? homelandById(c.homeland) : undefined;
  const armourOk = (i: Item) => (i.kind === 'shield' ? cls.armourAllowed.shield : cls.armourAllowed.armours.includes(i.name as never));
  return (
    <section>
      <h2>Buy your equipment</h2>
      <div className="row">
        <button className="primary" onClick={() => { const d = roll(3, 6); set({ goldDice: d, gold: sum(d) * 10, bought: {} }); }}>
          {c.gold === undefined ? 'Roll 3d6 × 10 gold' : 'Roll again (clears purchases)'}
        </button>
        {c.gold !== undefined && <span className="result">Rolled {c.goldDice?.join(' + ')} × 10 = <strong>{c.gold} gp</strong>; <strong>{left} gp</strong> left</span>}
      </div>
      {(() => {
        const reg = regionOf(c.homeland);
        if (!reg) return null;
        const st = standingRow(reg.pg, c.background.standing);
        return (
          <details className="note">
            <summary><Inline text={reg.pg.unsung.gold} />{st ? ` For your family (${st.family.replace(/\*/g, '').split('.')[0].toLowerCase()}), it meant ${st.purse}.` : ''}</summary>
            <h4>{reg.pg.unsung.title}</h4>
            {reg.pg.unsung.text.map((t, i) => <p key={i}><Inline text={t} /></p>)}
          </details>
        );
      })()}
      {h && (
        <label className="check"><input type="checkbox" checked={c.gift} onChange={(e) => set({ gift: e.target.checked })} />
          Optional rule, a gift from home: <Inline text={h.fromHome} /></label>
      )}
      <label className="check"><input type="checkbox" checked={c.detailedEncumbrance} onChange={(e) => set({ detailedEncumbrance: e.target.checked })} />
        Optional rule, detailed encumbrance: track the weight of armour, weapons, gear (80 coins) and coins, and move by it</label>
      {c.detailedEncumbrance && c.gold !== undefined && (() => {
        const e = encumbrance(c);
        return <p className="result">Carrying {e.total.toLocaleString('en-US')} coins of weight (equipment {e.eq}, coins {e.tr}): movement <strong>{e.move.label}</strong>.</p>;
      })()}
      {freeItems(c).length > 0 && <p className="note">You also carry, free: {freeItems(c).join(', ')}.</p>}
      {equipmentWarnings(c).map((w) => <p key={w} className="warn">{w}</p>)}
      {c.gold !== undefined && (
        <table className="shop">
          <thead><tr><th colSpan={c.detailedEncumbrance ? 5 : 4}>Weapons</th></tr></thead>
          <tbody>{WEAPONS.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable={weaponOk(c, w.name)} tag={fav.includes(w.name) ? 'favored' : undefined} />)}</tbody>
          <thead><tr><th colSpan={c.detailedEncumbrance ? 5 : 4}>Armour</th></tr></thead>
          <tbody>{ARMOUR.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable={armourOk(w)} />)}</tbody>
          <thead><tr><th colSpan={c.detailedEncumbrance ? 5 : 4}>Ammunition</th></tr></thead>
          <tbody>{AMMO.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable />)}</tbody>
          <thead><tr><th colSpan={c.detailedEncumbrance ? 5 : 4}>Adventuring gear</th></tr></thead>
          <tbody>{GEAR.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable />)}</tbody>
        </table>
      )}
    </section>
  );
}

// ---- Spells ------------------------------------------------------------------------
function SpellCard({ sp, on, onClick, disabled }: { sp: SpellInfo; on: boolean; onClick?: () => void; disabled?: boolean }) {
  return (
    <button className={`card spell ${on ? 'on' : ''}`} onClick={onClick} disabled={disabled}>
      <strong>{sp.name}</strong>
      <small>{sp.duration} · range {sp.range} · OSE p{sp.page}</small>
      {sp.swapFor && <small className="swap">Your homeland’s swap for {sp.swapFor}</small>}
      {sp.summary && <span className="summary">{sp.summary}</span>}
    </button>
  );
}

export function SpellsStep({ c, set }: StepProps) {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls) return <section><h2>Spells</h2><p className="warn">Choose a class first.</p></section>;
  if (!cls.spellList) return <section><h2>Spells</h2><p>{cls.name}s cast no spells. Go on to the next step.</p></section>;
  const s = finalScores(c);
  const slots = spellSlots(c, s);
  const lists = spellList(cls.id, c.homeland);
  const levels = Object.keys(lists).map(Number).sort((a, b) => a - b);
  const castable = levels.filter((l) => (slots.perDay[l - 1] ?? 0) > 0);
  const byName = (n: string) => levels.flatMap((l) => lists[l]).find((x) => x.name === n);
  const inBook = (l: number) => c.spellBook.filter((n) => byName(n)?.level === l);
  const setSlot = (l: number, k: number, name: string) => {
    const cur = [...(c.memorised[l] ?? [])];
    while (cur.length < slots.perDay[l - 1]) cur.push('');
    cur[k] = name;
    set({ memorised: { ...c.memorised, [l]: cur } });
  };
  const toggleBook = (sp: SpellInfo) => {
    const has = c.spellBook.includes(sp.name);
    const spellBook = has ? c.spellBook.filter((n) => n !== sp.name) : [...c.spellBook, sp.name];
    const memorised = Object.fromEntries(Object.entries(c.memorised).map(([l, v]) => [l, v.map((n) => (spellBook.includes(n) ? n : ''))]));
    // a one-spell book at 1st level is also the spell memorised
    if (!has && c.level === 1 && slots.perDay[0] === 1 && sp.level === 1 && !(memorised[1] ?? []).some(Boolean)) memorised[1] = [sp.name];
    set({ spellBook, memorised });
  };
  const bookLimit = (l: number) => (c.advancedBook ? Infinity : slots.perDay[l - 1] ?? 0);

  const Memorise = ({ l, options }: { l: number; options: string[] }) => (
    <div className="slots">
      {Array.from({ length: slots.perDay[l - 1] }, (_, k) => (
        <select key={k} value={c.memorised[l]?.[k] ?? ''} onChange={(e) => setSlot(l, k, e.target.value)}>
          <option value="">{slots.arcane ? 'Memorise a spell…' : 'Pray for a spell…'}</option>
          {options.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      ))}
    </div>
  );

  const late = cls.spellsFromLevel ?? (cls.spellsAtFirst ? 1 : 2);
  const intro = cls.id === 'lampkeeper' || cls.id === 'cleric' || (late > 1 && !slots.arcane)
    ? <p>{cls.id === 'lampkeeper' ? 'Lampkeepers use the cleric class: they' : `${cls.name}s`} receive no spells before {ordinal(late)} level. From then on they pray each morning for any spells on the {cls.spellList} list they are of high enough level to cast.</p>
    : cls.id === 'druid'
      ? <p>A druid prays each morning for spells from the druid list, choosing again every day.</p>
    : slots.arcane
      ? <p>{cls.name === 'Elf' ? 'Elves' : `${cls.name}s`} cast spells from a spell book, memorising each morning as many spells as they can cast that day, chosen from the book. Your referee chooses the spells in your book, or lets you choose them. A spell can be memorised more than once.</p>
      : <p>A shaman prays each morning for spells from their list, choosing again every day. Your homeland’s swaps replace some druid spells with cleric spells (marked below).</p>;

  return (
    <section>
      <h2>Spells</h2>
      {intro}
      <p className="note">At level {c.level}: {castable.length ? castable.map((l) => `${slots.perDay[l - 1]} ${ordinal(l)}-level`).join(', ') + ' spell' + (castable.length > 1 || slots.perDay[castable[0] - 1] > 1 ? 's' : '') + ' a day' : 'no spells yet'}. Change the level on the Class step.</p>
      {slots.arcane && (
        <label className="check"><input type="checkbox" checked={c.advancedBook}
          onChange={(e) => set({ advancedBook: e.target.checked })} />
          Optional rule, advanced spell books: no limit on spells in the book; a new caster begins with more, by Intelligence{s ? ` (INT ${s.INT}: ${advancedBookSize(s.INT)})` : ''}</label>
      )}
      {levels.map((l) => {
        const per = slots.perDay[l - 1] ?? 0;
        const book = inBook(l);
        return (
          <details key={l} className="spell-level" open={per > 0}>
            <summary>{ordinal(l)}-level spells · {per ? `${per} a day` : 'not yet'}{slots.arcane && book.length ? ` · ${book.length} in your book` : ''}</summary>
            {per > 0 && slots.arcane && <h4>Your spell book{bookLimit(l) !== Infinity ? ` (${book.length} of ${bookLimit(l)})` : ''}</h4>}
            <div className="grid spells">
              {lists[l].map((sp) => {
                const on = slots.arcane ? c.spellBook.includes(sp.name) : (c.memorised[l] ?? []).includes(sp.name);
                const full = slots.arcane && !on && book.length >= bookLimit(l);
                return <SpellCard key={sp.name} sp={sp} on={on} disabled={!per || full || !slots.arcane}
                  onClick={slots.arcane ? () => toggleBook(sp) : undefined} />;
              })}
            </div>
            {per > 0 && (
              <>
                <h4>{slots.arcane ? 'Memorised today' : 'Prayed for today'} ({per} a day)</h4>
                {slots.arcane && !book.length ? <p className="note">Put {ordinal(l)}-level spells in your book first.</p>
                  : <Memorise l={l} options={slots.arcane ? book : lists[l].map((x) => x.name)} />}
              </>
            )}
          </details>
        );
      })}
    </section>
  );
}

// ---- 7. Name -----------------------------------------------------------------------
export function NameStep({ c, set }: StepProps) {
  const people = c.homeland ? peopleFor(c.homeland, c.classId) : undefined;
  const n = people ? namesFor(people) : undefined;
  const reg = regionOf(c.homeland);
  const local = regionalNames(c.homeland);
  const pool = local.flatMap((x) => [...x.given]).length ? local.flatMap((x) => [...x.given]) : n ? [...n.given] : [];
  return (
    <section>
      <h2>Choose your name</h2>
      {reg && local.map((x) => (
        <article className="detail" key={x.people}>
          <h3>{x.people} names, from <em>{reg.pg.book}</em></h3>
          <p><Inline text={x.how} /></p>
          {Object.entries(x.lists).map(([k, v]) => <p key={k}><strong>{k}:</strong> <Inline text={v} /></p>)}
        </article>
      ))}
      {n && (
        <article className="detail">
          <h3>Names of {n.people === 'Corallis' || n.people === 'Saltmere' ? n.people : `the ${n.people.replace(/^The /, '')}`}</h3>
          <p>{n.how}.</p>
          <p><strong>Given names:</strong> {n.given.join(', ')}</p>
          <p><strong>Family names and epithets:</strong> <Inline text={n.family} /></p>
        </article>
      )}
      <div className="row">
        <input className="wide" placeholder="Your character’s name" value={c.name} onChange={(e) => set({ name: e.target.value })} />
        {pool.length > 0 && <button onClick={() => set({ name: pool[die(pool.length) - 1] })}>Pick a name</button>}
      </div>
    </section>
  );
}

// ---- 8. Background -------------------------------------------------------------------
function Table({ label, dice, options, value, onPick }: { label: string; dice: number; options: readonly string[]; value?: number; onPick: (i?: number) => void }) {
  return (
    <div className="bg-table">
      <div className="row">
        <h4>{label}</h4>
        <button onClick={() => onPick(die(dice) - 1)}>Roll 1d{dice}</button>
      </div>
      <select value={value ?? ''} onChange={(e) => onPick(e.target.value === '' ? undefined : Number(e.target.value))}>
        <option value="">Choose…</option>
        {options.map((o, i) => <option key={i} value={i}>{i + 1}. {o.replace(/\*/g, '')}</option>)}
      </select>
    </div>
  );
}

export function BackgroundStep({ c, set }: StepProps) {
  const b = c.background;
  const B = PG.background;
  const pick = (k: keyof typeof b) => (i?: number) => set({ background: { ...b, [k]: i } });
  const story = c.homeland ? familyStoryFor(c.homeland) : undefined;
  const people = c.homeland ? peopleFor(c.homeland, c.classId) : undefined;
  const say = people ? sayingsFor(people) : undefined;
  const reg = regionOf(c.homeland);
  const localOaths = (reg?.pg.homelands.find((x) => x.id === c.homeland) as { oaths?: readonly string[] } | undefined)?.oaths ?? [];
  const oaths = [...localOaths, ...(say ? [...say.oaths.matchAll(/“([^”]+)”|"([^"]+)"/g)].map((m) => m[1] ?? m[2]) : [])];
  return (
    <section>
      <h2>Your Charted World background</h2>
      <p className="note">Optional, about ten minutes. Roll or choose; these suggest a story, not tie you down.</p>
      <Table label="Your trade" dice={20} options={B.trade} value={b.trade} onPick={pick('trade')} />
      <Table label="Your family" dice={12} options={B.family} value={b.family} onPick={pick('family')} />
      <Table label="Something you owe, or are owed" dice={12} options={B.debt} value={b.debt} onPick={pick('debt')} />
      <Table label="Something you carry from home" dice={20} options={B.keepsake} value={b.keepsake} onPick={pick('keepsake')} />
      {story && <Table label="Your family’s story" dice={story.dice} options={story.options} value={b.story} onPick={pick('story')} />}
      <Table label="What your ancestor did" dice={6} options={B.ancestor} value={b.ancestor} onPick={pick('ancestor')} />
      <Table label="Born under" dice={12} options={B.bornUnder.map((m) => `${m.month} (${m.season}): ${m.folk}`)} value={b.born} onPick={pick('born')} />
      <Table label="What you’ve heard" dice={20} options={B.heard} value={b.heard} onPick={pick('heard')} />
      {reg && <RegionBackground reg={reg} c={c} set={set} />}
      {oaths.length > 0 && (
        <div className="bg-table">
          <h4>A favorite oath</h4>
          <select value={b.oath ?? ''} onChange={(e) => set({ background: { ...b, oath: e.target.value || undefined } })}>
            <option value="">Choose…</option>
            {oaths.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          {say && <p className="note"><Inline text={say.oaths} /> Sayings: <Inline text={say.sayings} /></p>}
        </div>
      )}
      <h4>Notes</h4>
      <textarea rows={4} value={c.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Anything else: what the rolls mean together, a secret, a goal." />
    </section>
  );
}

/** A regional book's home-town roll and background table. */
function RegionBackground({ reg, c, set }: StepProps & { reg: (typeof REGIONS)[number] }) {
  const b = c.background;
  const { pg, rules } = reg;
  const human = rules.humans.includes(c.homeland ?? '');
  const mod = homeModifier(reg, c.classId, b.standing);
  const rollHome = () => {
    const d = die(20);
    set({ background: { ...b, home: homeRowIndex(reg, d + mod), homeRoll: mod ? `rolled ${d} + ${mod} = ${d + mod}` : `rolled ${d}` } });
  };
  return (
    <>
      <h3>From <em>{pg.book}</em></h3>
      <div className="bg-table">
        <div className="row">
          <h4>Your home town</h4>
          <button onClick={rollHome}>Roll 1d20{mod ? ` + ${mod}` : ''}</button>
          {b.homeRoll && <span className="result">{b.homeRoll}</span>}
        </div>
        <select value={b.home ?? ''} onChange={(e) => set({ background: { ...b, home: e.target.value === '' ? undefined : Number(e.target.value), homeRoll: undefined } })}>
          <option value="">Choose…</option>
          {pg.family.home.map((x, i) => <option key={i} value={i}>{spanText(x.span)}. {x.home.replace(/\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')}</option>)}
        </select>
        <p className="note"><Inline text={pg.family.homeRule.replace(/^\*\*[^*]+\*\* ?/, '')} />{b.standing === undefined ? ' (Roll your family’s standing on the Homeland step for its modifier.)' : ''}{!human ? ' These rolls are for humans: elves, gnomes and halflings choose with their DM.' : ''}</p>
      </div>
      <Table label={pg.growing.title} dice={pg.growing.rows.length} options={pg.growing.rows} value={b.regional} onPick={(i) => set({ background: { ...b, regional: i } })} />
      <p className="note"><Inline text={pg.growing.intro} /></p>
      {pg.verse && (
        <>
          <Table label="The verse you want" dice={pg.verse.rows.length} options={pg.verse.rows} value={b.verse} onPick={(i) => set({ background: { ...b, verse: i } })} />
          <p className="note"><Inline text={pg.verse.intro} />{b.verse !== undefined ? ` On your sheet: ${verseLine(pg.verse.rows[b.verse], c.name)}` : ''}</p>
        </>
      )}
    </>
  );
}
