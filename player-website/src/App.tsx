import { Fragment, useEffect, useMemo, useState } from 'react';
import { blankCharacter, type Character } from './lib/character';
import { buildSheet } from './lib/sheet';
import {
  AbilitiesStep, BackgroundStep, ClassStep, EquipmentStep, FaithStep, HomelandStep, LanguagesStep, NameStep, SpellsStep,
  type StepProps,
} from './steps';

const STORE = 'charted-world-character';
const STEPS: { title: string; short: string; Body: (p: StepProps) => React.ReactNode }[] = [
  { title: 'Ability scores', short: '1 Abilities', Body: AbilitiesStep },
  { title: 'Homeland', short: '2 Homeland', Body: HomelandStep },
  { title: 'Class', short: '3 Class', Body: ClassStep },
  { title: 'Alignment and faith', short: '4 Faith', Body: FaithStep },
  { title: 'Spells', short: 'Spells', Body: SpellsStep },
  { title: 'Languages', short: '5 Languages', Body: LanguagesStep },
  { title: 'Equipment', short: '6 Equipment', Body: EquipmentStep },
  { title: 'Name', short: '7 Name', Body: NameStep },
  { title: 'Background', short: '8–12 Background', Body: BackgroundStep },
  { title: 'Character sheet', short: 'Sheet', Body: SheetStep },
];

function load(): Character {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.spell && !saved.spellBook) { saved.spellBook = [saved.spell]; saved.prepared = [saved.spell]; }   // older saves
      delete saved.spell;
      return { ...blankCharacter(), ...saved };
    }
  } catch { /* private mode or blocked storage: start fresh */ }
  return blankCharacter();
}

export default function App() {
  const [c, setC] = useState<Character>(load);
  const [step, setStep] = useState(0);
  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(c)); } catch { /* storage unavailable */ }
  }, [c]);
  const set = (patch: Partial<Character>) => setC((x) => ({ ...x, ...patch }));
  const started = JSON.stringify(c) !== JSON.stringify(blankCharacter());
  const newCharacter = () => {
    if (started && !confirm('Start a new character? This clears the current one; export its PDF first if you want to keep it.')) return;
    setC(blankCharacter());
    setStep(0);
    window.scrollTo(0, 0);
  };
  const { Body } = STEPS[step];
  return (
    <div className="app">
      <header>
        <div className="series">The Charted World</div>
        <div className="header-row">
          <div className="subtitle">Character generator for Old-School Essentials, following the Player’s Guide</div>
          <button className="new" onClick={newCharacter}>New character</button>
        </div>
      </header>
      <nav>
        {STEPS.map((s, i) => (
          <button key={s.short} className={i === step ? 'on' : ''} onClick={() => setStep(i)}>{s.short}</button>
        ))}
      </nav>
      <main>
        <Body c={c} set={set} />
        <div className="pager">
          <button disabled={step === 0} onClick={() => setStep(step - 1)}>← {step > 0 ? STEPS[step - 1].title : ''}</button>
          {step < STEPS.length - 1 && <button className="primary" onClick={() => setStep(step + 1)}>{STEPS[step + 1].title} →</button>}
        </div>
      </main>
      <footer>
        <button className="link" onClick={newCharacter}>Start a new character</button>
        <span>Your progress is kept in this browser.</span>
      </footer>
    </div>
  );
}

function SheetStep({ c }: StepProps) {
  const d = useMemo(() => buildSheet(c), [c]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  return (
    <section>
      <h2>Your character</h2>
      {d.complete.length > 0 && <p className="warn">Still to do: {d.complete.join(', ')}. You can export now, but the sheet will have gaps.</p>}
      <button className="primary big" disabled={busy} onClick={async () => {
        setBusy(true); setErr('');
        try { const { downloadSheet } = await import('./pdf'); await downloadSheet(d); }
        catch (e) { setErr(String(e)); }
        finally { setBusy(false); }
      }}>{busy ? 'Making the PDF…' : 'Export PDF'}</button>
      {err && <p className="warn">The PDF could not be made: {err}</p>}
      <article className="sheet">
        <h3 className="sheet-name">{d.name}</h3>
        <p className="sub">{d.className}, level 1 · {d.homeland} · {d.alignment}{d.god !== '—' ? ` · serves ${d.god}` : ''}</p>
        <div className="sheet-grid">
          <table className="abilities">
            <tbody>{d.abilities.map((a) => <tr key={a.key}><th>{a.name}</th><td className="score">{a.score || '—'}</td><td>{a.mod}</td><td className="note">{a.note}</td></tr>)}</tbody>
          </table>
          <div>
            <div className="bigs">
              <div><span>Hit points</span><strong>{d.hp}</strong></div>
              <div><span>Armour class</span><strong>{d.ac}</strong><small>{d.acNote}</small></div>
              <div><span>THAC0</span><strong>{d.thac0}</strong></div>
            </div>
            <dl>
              {d.saves.map((s) => <Fragment key={s.name}><dt>{s.name}</dt><dd>{s.value}</dd></Fragment>)}
              <dt>XP for 2nd level</dt><dd>{d.xpToSecond} ({d.xpBonus})</dd>
              <dt>Languages</dt><dd>{d.languages.join(', ')}</dd>
              <dt>Weapons</dt><dd>{d.weapons.map((w) => `${w.name} ${w.damage}`).join(', ') || '—'}</dd>
              <dt>Equipment</dt><dd>{d.gear.join(', ') || '—'}</dd>
              <dt>Gold</dt><dd>{d.gold}</dd>
            </dl>
          </div>
        </div>
        {d.caster && (
          <>
            <h4>Spells</h4>
            <dl>
              <dt>Spells per day</dt><dd>{d.spellsPerDay}</dd>
              <dt>Spell list</dt><dd>{d.spellList}</dd>
              {d.spellBook.length > 0 && <><dt>Spell book</dt><dd>{d.spellBook.join(', ')}</dd></>}
              {d.prepared.length > 0 && <><dt>{d.spellBook.length ? 'Memorised today' : 'Prayed for today'}</dt><dd>{d.prepared.join(', ')}</dd></>}
            </dl>
            {d.spellNote && <p className="warn">{d.spellNote}</p>}
            {d.spellDetails.map((sp) => (
              <p key={sp.name} className="spell-line"><strong>{sp.name}</strong> <span className="note">({sp.duration}; range {sp.range})</span> {sp.summary}</p>
            ))}
          </>
        )}
        <h4>Background</h4>
        <dl>{d.background.filter((b) => b.value).map((b) => <Fragment key={b.label}><dt>{b.label}</dt><dd>{b.value}</dd></Fragment>)}{d.oath && <><dt>Oath</dt><dd>“{d.oath}”</dd></>}</dl>
      </article>
    </section>
  );
}
