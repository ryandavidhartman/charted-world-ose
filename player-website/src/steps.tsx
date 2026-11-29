import { useState } from 'react';
import {
  ABILITIES, ABILITY_NAMES, ALIGNMENT_NAMES, ARMOUR, AMMO, CLASSES, GEAR, SPELLS, WEAPONS,
  advancedBookSize, canUseWeapon, classById, stdMod, type Ability, type Alignment, type ClassDef, type Item,
} from './data/ose';
import { PG } from './data/pg.generated';
import {
  HOMELANDS, HOMELAND_FAITHS, LANGUAGE_GROUPS, MAP_PINS, languageKey, allowedAlignments, classAllowed, faithById, godsOf, homelandById,
  namesFor, peopleFor, sayingsFor,
} from './data/setting';
import {
  ROLL_METHODS, UNPLACED, adjustBudget, spellSlots, baseScores, die, favoredWeapons, finalScores, hitPoints, languages, roll,
  rollAbilities, spent, sum, type Character,
} from './lib/character';
import { Inline } from './lib/inline';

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
  const choose = (id: string) => set({ homeland: id, classId: undefined, faith: undefined, god: undefined, alignment: undefined, lowered: {}, raised: {}, background: { ...c.background, story: undefined } });
  const strangers = h && PG.strangers.find((s) => h.shortName.startsWith(s.land.replace(/^The /, '')) || s.land.includes(h.shortName.split(':')[0].replace(/^The /, '')));
  return (
    <section>
      <h2>Choose your homeland</h2>
      <p>Choose where you were born, on the map or from the list. Caelanthe and Amaret lie east, beyond the edge of the map.</p>
      <div className="map">
        <img src={`${import.meta.env?.BASE_URL ?? "/"}map.jpg`} alt="The Charted World, 1000 AC" />
        {HOMELANDS.map((x) => {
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
        {HOMELANDS.map((x) => (
          <button key={x.id} className={`card ${c.homeland === x.id ? 'on' : ''}`}
            onClick={() => choose(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      {h && (
        <article className="detail">
          <h3>{h.name}</h3>
          <p><Inline text={h.intro} /></p>
          <dl>
            <dt>Common classes</dt><dd><Inline text={h.commonClasses} /></dd>
            <dt>Others assume</dt><dd><Inline text={h.othersAssume} /></dd>
            <dt>Why adventure?</dt><dd><Inline text={h.whyAdventure} /></dd>
            <dt>From home</dt><dd><Inline text={h.fromHome} /></dd>
            <dt>Native tongue</dt><dd>{h.tongue}</dd>
            <dt>Chief faith</dt><dd>{h.faith}</dd>
            {strangers && <><dt>How strangers fare there</dt><dd>Strangers: {strangers.strangers}. Demihumans: {strangers.demihumans}. Spellcasters: {strangers.spellcasters}. Foreign clerics: {strangers.foreignClerics}.</dd></>}
          </dl>
        </article>
      )}
      <p className="note"><Inline text={PG.othersNote} /></p>
    </section>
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

export function ClassStep({ c, set }: StepProps) {
  const base = baseScores(c);
  const s = finalScores(c);
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!c.homeland) return <section><h2>Choose your class</h2><p className="warn">Choose a homeland first.</p></section>;
  const budget = adjustBudget(c);
  const notes = PG.classNotes as Record<string, string>;
  return (
    <section>
      <h2>Choose your class</h2>
      <div className="grid">
        {CLASSES.map((k) => {
          const allowed = classAllowed(k, c.homeland!);
          const mins = meetsMinimums(k, base);
          const disabled = !allowed.ok || !mins;
          return (
            <button key={k.id} disabled={disabled} title={allowed.why ?? (!mins ? 'Ability minimums not met' : '')}
              className={`card ${c.classId === k.id ? 'on' : ''}`}
              onClick={() => set({ classId: k.id, lowered: {}, raised: {}, hpRoll: undefined, spellBook: [], prepared: [], bought: {}, alignment: undefined,
                ...(k.serves === 'lamp' ? { faith: 'qasirah-the-gods-of-the-oasis-cities', god: 'The Lamp' } : { faith: undefined, god: undefined }) })}>
              <strong>{k.name}</strong>
              <small>{!allowed.ok ? allowed.why : !mins ? `Needs ${Object.entries(k.minimums).map(([a, v]) => `${a} ${v}`).join(', ')}` : `Prime: ${k.primes.join(' & ')} · d${k.hitDie}`}</small>
            </button>
          );
        })}
      </div>
      {cls && (
        <article className="detail">
          <h3>{cls.name}</h3>
          {CLASS_NOTE_KEY[cls.id] && notes[CLASS_NOTE_KEY[cls.id]] && <p><Inline text={notes[CLASS_NOTE_KEY[cls.id]]} /></p>}
          <dl>
            <dt>Armour</dt><dd>{cls.armour}</dd>
            <dt>Weapons</dt><dd>{cls.weapons}</dd>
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
                        <td>{base[a]}</td>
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

              <h4>Roll your hit points</h4>
              <label className="check"><input type="checkbox" checked={c.rerollLow} onChange={(e) => set({ rerollLow: e.target.checked })} />
                Optional rule: re-roll 1s and 2s</label>
              <div className="row">
                <button className="primary" onClick={() => {
                  let r = die(cls.hitDie);
                  while (c.rerollLow && r <= 2) r = die(cls.hitDie);
                  set({ hpRoll: r });
                }}>{c.hpRoll ? 'Roll again' : `Roll 1d${cls.hitDie}`}</button>
                {c.hpRoll !== undefined && <span className="result">Rolled {c.hpRoll}, {sign(stdMod(s.CON))} for Constitution: <strong>{hitPoints(c, s)} hit points</strong></span>}
              </div>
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
  const home = (HOMELAND_FAITHS[c.homeland] ?? []).filter((id) => godsOf(id).length);
  const everyFaith = showAll || home.length === 0;   // Veyrecourt has no faith of its own
  const faithIds = everyFaith ? PG.faiths.map((f) => f.id).filter((id) => godsOf(id).length) : home;
  const god = c.faith && c.god && c.god !== 'The Lamp' ? godsOf(c.faith).find((g) => g.name === c.god) : undefined;
  const allowed: Alignment[] = cls.serves === 'lamp' ? ['L', 'N'] : cls.serves === 'god' && god ? allowedAlignments(god) : ['L', 'N', 'C'];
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
          <p>{needsGod ? 'Choose the god you serve.' : 'Anyone may honor a god, or none. This is optional for your class.'}</p>
          <label className="check"><input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />
            Show the faiths of every land</label>
          {faithIds.map((fid) => {
            const f = faithById(fid);
            const gods = godsOf(fid);
            return (
              <details key={fid} open={!everyFaith || c.faith === fid}>
                <summary>{f.title}</summary>
                {f.text.map((t, i) => <p key={i} className="faith-text"><Inline text={t.replace(/^- /, '')} /></p>)}
                {f.forClerics.map((t, i) => <p key={i} className="faith-text clerics"><Inline text={t} /></p>)}
                <div className="grid gods">
                  {gods.map((g) => {
                    const ok = !c.alignment || allowedAlignments(g).includes(c.alignment);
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
      {h && (
        <label className="check"><input type="checkbox" checked={c.gift} onChange={(e) => set({ gift: e.target.checked })} />
          Optional rule, a gift from home: <Inline text={h.fromHome} /></label>
      )}
      {c.gold !== undefined && (
        <table className="shop">
          <thead><tr><th colSpan={4}>Weapons</th></tr></thead>
          <tbody>{WEAPONS.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable={canUseWeapon(cls, w.name, fav)} tag={fav.includes(w.name) ? 'favored' : undefined} />)}</tbody>
          <thead><tr><th colSpan={4}>Armour</th></tr></thead>
          <tbody>{ARMOUR.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable={armourOk(w)} />)}</tbody>
          <thead><tr><th colSpan={4}>Ammunition</th></tr></thead>
          <tbody>{AMMO.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable />)}</tbody>
          <thead><tr><th colSpan={4}>Adventuring gear</th></tr></thead>
          <tbody>{GEAR.map((w) => <ItemRow key={w.name} item={w} c={c} set={set} usable />)}</tbody>
        </table>
      )}
    </section>
  );
}

// ---- Spells ------------------------------------------------------------------------
export function SpellsStep({ c, set }: StepProps) {
  const cls = c.classId ? classById(c.classId) : undefined;
  if (!cls) return <section><h2>Spells</h2><p className="warn">Choose a class first.</p></section>;
  if (!cls.spellList) return <section><h2>Spells</h2><p>{cls.name}s cast no spells. Go on to the next step.</p></section>;
  const s = finalScores(c);
  const slots = spellSlots(c, s);
  const list = SPELLS[cls.spellList];
  const toggle = (key: 'spellBook' | 'prepared', name: string, max: number) => {
    const cur = c[key];
    const next = cur.includes(name) ? cur.filter((x) => x !== name) : max === 1 ? [name] : cur.length < max ? [...cur, name] : cur;
    const patch: Partial<Character> = { [key]: next };
    // A one-spell book is the spell memorised; otherwise only spells still in the book stay memorised.
    if (key === 'spellBook') patch.prepared = max === 1 ? next : c.prepared.filter((p) => next.includes(p));
    set(patch);
  };
  const SpellCard = ({ sp, on, onClick, disabled }: { sp: (typeof list)[number]; on: boolean; onClick?: () => void; disabled?: boolean }) => (
    <button className={`card spell ${on ? 'on' : ''}`} onClick={onClick} disabled={disabled}>
      <strong>{sp.name}</strong>
      <small>{sp.duration} · range {sp.range}</small>
      <span className="summary">{sp.summary}</span>
    </button>
  );

  if (slots.prepared === 0) {
    return (
      <section>
        <h2>Spells</h2>
        <p>{cls.id === 'lampkeeper' ? 'Lampkeepers use the cleric class: like clerics,' : 'Clerics'} receive no spells until they have proven their faith, at <strong>2nd level</strong>. From then on they pray each day for any spells on the cleric list they are of high enough level to cast.</p>
        <h4>The cleric’s 1st-level spells, for reference</h4>
        <div className="grid spells">{list.map((sp) => <SpellCard key={sp.name} sp={sp} on={false} disabled />)}</div>
      </section>
    );
  }

  if (!slots.arcane) {
    return (
      <section>
        <h2>Spells</h2>
        <p>A shaman prays for spells each day and may choose any spell on their list. At 1st level you have <strong>one 1st-level spell</strong> a day. Choose the one you have prayed for today; you can choose again each morning. (Your homeland’s swaps change the list only from 2nd level.)</p>
        <div className="grid spells">{list.map((sp) => <SpellCard key={sp.name} sp={sp} on={c.prepared.includes(sp.name)} onClick={() => toggle('prepared', sp.name, slots.prepared)} />)}</div>
      </section>
    );
  }

  return (
    <section>
      <h2>Spells</h2>
      <p>{cls.name === 'Elf' ? 'Elves' : 'Magic-users'} cast spells from a spell book. A 1st-level caster can memorise <strong>one 1st-level spell</strong> a day, chosen from their book each morning. Your referee chooses the spells in your book, or lets you choose them.</p>
      <label className="check"><input type="checkbox" checked={c.advancedBook}
        onChange={(e) => set({ advancedBook: e.target.checked, spellBook: [], prepared: [] })} />
        Optional rule, advanced spell books: begin with more spells, by Intelligence{s ? ` (INT ${s.INT}: ${advancedBookSize(s.INT)} spell${advancedBookSize(s.INT) > 1 ? 's' : ''})` : ''}</label>
      <h4>Your spell book ({c.spellBook.length} of {slots.book})</h4>
      <div className="grid spells">
        {list.map((sp) => {
          const on = c.spellBook.includes(sp.name);
          return <SpellCard key={sp.name} sp={sp} on={on} disabled={!on && slots.book > 1 && c.spellBook.length >= slots.book}
            onClick={() => toggle('spellBook', sp.name, slots.book)} />;
        })}
      </div>
      {slots.book > 1 && c.spellBook.length > 0 && (
        <>
          <h4>Memorised today ({c.prepared.length} of {slots.prepared})</h4>
          <div className="choices row">
            {c.spellBook.map((n) => (
              <label key={n} className={`chip ${c.prepared.includes(n) ? 'on' : ''}`}>
                <input type="radio" name="prepared" checked={c.prepared.includes(n)} onChange={() => set({ prepared: [n] })} />{n}
              </label>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

// ---- 7. Name -----------------------------------------------------------------------
export function NameStep({ c, set }: StepProps) {
  const people = c.homeland ? peopleFor(c.homeland, c.classId) : undefined;
  const n = people ? namesFor(people) : undefined;
  return (
    <section>
      <h2>Choose your name</h2>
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
        {n && <button onClick={() => set({ name: n.given[die(n.given.length) - 1] })}>Pick a given name</button>}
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
  const story = c.homeland ? (B.familyStory as Record<string, readonly string[]>)[c.homeland] : undefined;
  const people = c.homeland ? peopleFor(c.homeland, c.classId) : undefined;
  const say = people ? sayingsFor(people) : undefined;
  const oaths = say ? [...say.oaths.matchAll(/“([^”]+)”|"([^"]+)"/g)].map((m) => m[1] ?? m[2]) : [];
  return (
    <section>
      <h2>Your Charted World background</h2>
      <p className="note">Optional, about ten minutes. Roll or choose; these suggest a story, not tie you down.</p>
      <Table label="Your trade" dice={20} options={B.trade} value={b.trade} onPick={pick('trade')} />
      <Table label="Your family" dice={12} options={B.family} value={b.family} onPick={pick('family')} />
      <Table label="Something you owe, or are owed" dice={12} options={B.debt} value={b.debt} onPick={pick('debt')} />
      <Table label="Something you carry from home" dice={20} options={B.keepsake} value={b.keepsake} onPick={pick('keepsake')} />
      {story && <Table label="Your family’s story" dice={4} options={story} value={b.story} onPick={pick('story')} />}
      <Table label="What your ancestor did" dice={6} options={B.ancestor} value={b.ancestor} onPick={pick('ancestor')} />
      <Table label="Born under" dice={12} options={B.bornUnder.map((m) => `${m.month} (${m.season}): ${m.folk}`)} value={b.born} onPick={pick('born')} />
      <Table label="What you’ve heard" dice={20} options={B.heard} value={b.heard} onPick={pick('heard')} />
      {say && (
        <div className="bg-table">
          <h4>A favorite oath</h4>
          <select value={b.oath ?? ''} onChange={(e) => set({ background: { ...b, oath: e.target.value || undefined } })}>
            <option value="">Choose…</option>
            {oaths.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <p className="note"><Inline text={say.oaths} /> Sayings: <Inline text={say.sayings} /></p>
        </div>
      )}
      <h4>Notes</h4>
      <textarea rows={4} value={c.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Anything else: what the rolls mean together, a secret, a goal." />
    </section>
  );
}
