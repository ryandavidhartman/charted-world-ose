import { Fragment, useEffect, useMemo, useState } from 'react';
import { blankCharacter, migrate, type Character } from './lib/character';
import { buildSheet } from './lib/sheet';
import { ordinal } from './data/levels';
import {
  AbilitiesStep, BackgroundStep, ClassStep, EquipmentStep, FaithStep, HomelandStep, LanguagesStep, NameStep, SpellsStep,
  type StepProps,
} from './steps';

const STORE = 'charted-world-character';
const STEPS: { title: string; short: string; Body: (p: StepProps) => React.ReactNode }[] = [
  { title: 'Ability scores', short: '1 Abilities', Body: AbilitiesStep },
  { title: 'Homeland', short: '2 Homeland', Body: HomelandStep },
  { title: 'Race and class', short: '3 Class', Body: ClassStep },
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
      return { ...blankCharacter(), ...migrate(JSON.parse(raw)) };   // older saves are upgraded
    }
  } catch { /* private mode or blocked storage: start fresh */ }
  return blankCharacter();
}

/** The character generator: one section of the site. */
export default function Generator() {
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
    <div className="generator">
      <div className="header-row">
        <div className="subtitle">Character generator for Old-School Essentials, following the Player’s Guide</div>
        <button className="new" onClick={newCharacter}>New character</button>
      </div>
      <nav className="steps">
        {STEPS.map((s, i) => (
          <button key={s.short} className={i === step ? 'on' : ''} onClick={() => setStep(i)}>{s.short}</button>
        ))}
      </nav>
      <div className="gen-body">
        <Body c={c} set={set} />
        <div className="pager">
          <button disabled={step === 0} onClick={() => setStep(step - 1)}>← {step > 0 ? STEPS[step - 1].title : ''}</button>
          {step < STEPS.length - 1 && <button className="primary" onClick={() => setStep(step + 1)}>{STEPS[step + 1].title} →</button>}
        </div>
      </div>
      <div className="gen-footer">
        <button className="link" onClick={newCharacter}>Start a new character</button>
        <span>Your progress is kept in this browser.</span>
      </div>
    </div>
  );
}

type ExportChoice = 'standard' | 'item-encumbrance' | 'charted';
const EXPORTS: { id: ExportChoice; label: string; note: string }[] = [
  { id: 'standard', label: 'Official OSE character sheet', note: 'Necrotic Gnome’s fillable record sheet, filled in (you can keep editing it), followed by the Charted World spell and background pages.' },
  { id: 'item-encumbrance', label: 'Official OSE sheet, item encumbrance', note: 'The same, with equipped and packed item slots for OSE’s optional item-based encumbrance.' },
  { id: 'charted', label: 'Charted World sheet', note: 'Our own sheet in the Player’s Guide’s style (not a fillable form).' },
];

function SheetStep({ c }: StepProps) {
  const d = useMemo(() => buildSheet(c), [c]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [avail, setAvail] = useState<Record<string, boolean>>({ charted: true });
  const [own, setOwn] = useState<Partial<Record<ExportChoice, Uint8Array>>>({});
  const [picked, setPicked] = useState('');
  const [choice, setChoice] = useState<ExportChoice>(() => {
    try { return (localStorage.getItem('charted-world-export') as ExportChoice) || 'standard'; } catch { return 'standard'; }
  });
  useEffect(() => {
    import('./officialFiles').then(async ({ officialAvailable }) => {
      const [std, item] = await Promise.all([officialAvailable('standard'), officialAvailable('item-encumbrance')]);
      setAvail({ standard: std, 'item-encumbrance': item, charted: true });
    });
    import('./officialUpload').then(({ storedSheets }) => storedSheets().then(setOwn));
  }, []);
  const usable = (x: ExportChoice) => x === 'charted' || !!own[x] || avail[x] === true;
  const known = (x: ExportChoice) => x === 'charted' || !!own[x] || avail[x] !== undefined;   // false only once checked
  const pick = known(choice) && !usable(choice) ? 'charted' : choice;
  const pickFiles = async (files: File[]) => {
    if (!files.length) return;
    const { readPicked, keepSheet } = await import('./officialUpload');
    const { found, rejected } = await readPicked(files);
    for (const [v, b] of Object.entries(found)) await keepSheet(v as 'standard', b!);
    setOwn((o) => ({ ...o, ...found }));
    const names = { standard: 'the standard sheet', 'item-encumbrance': 'the item-encumbrance sheet' } as const;
    const got = (Object.keys(found) as (keyof typeof names)[]).map((v) => names[v]);
    setPicked([
      got.length ? `Found ${got.join(' and ')}.` : '',
      rejected.length ? `${rejected.join(', ')}: not the official OSE character sheet.` : '',
    ].filter(Boolean).join(' '));
    if (got.length && choice === 'charted') choose(Object.keys(found)[0] as ExportChoice);
  };
  const forget = async () => {
    const { forgetSheets } = await import('./officialUpload');
    await forgetSheets(); setOwn({}); setPicked('Your copy has been forgotten.');
  };
  const choose = (x: ExportChoice) => { setChoice(x); try { localStorage.setItem('charted-world-export', x); } catch { /* storage unavailable */ } };
  const exportPdf = async () => {
    setBusy(true); setErr('');
    try {
      const { downloadBlob, sheetBlob } = await import('./pdf');
      if (pick === 'charted') downloadBlob(await sheetBlob(d), d.name);
      else { const { officialSheetBlob } = await import('./officialSheet'); downloadBlob(await officialSheetBlob(c, d, pick, own[pick]), d.name); }
    } catch (e) { setErr(String(e)); } finally { setBusy(false); }
  };
  return (
    <section>
      <h2>Your character</h2>
      {d.complete.length > 0 && <p className="warn">Still to do: {d.complete.join(', ')}. You can export now, but the sheet will have gaps.</p>}
      {d.warnings.map((w) => <p key={w} className="warn">{w}</p>)}
      <div className="exports">
        {EXPORTS.map((x) => (
          <label key={x.id} className={`export ${pick === x.id ? 'on' : ''} ${known(x.id) && !usable(x.id) ? 'off' : ''}`}>
            <input type="radio" name="export" disabled={known(x.id) && !usable(x.id)} checked={pick === x.id} onChange={() => choose(x.id)} />
            <strong>{x.label}</strong>
            <span>{known(x.id) && !usable(x.id) ? 'Needs your copy of the official sheet: see below.' : `${x.note}${own[x.id] ? ' Using your copy.' : ''}`}</span>
          </label>
        ))}
      </div>
      {(!usable('standard') || !usable('item-encumbrance') || own.standard || own['item-encumbrance']) && (
        <div className="own-sheet">
          <p>
            <strong>Use your copy of the official sheet.</strong> The OSE character sheet is Necrotic Gnome’s and can’t be included
            here, but it’s free: <a href="https://necroticgnome.com/products/old-school-essentials-character-sheet" target="_blank" rel="noreferrer">download it from Necrotic Gnome</a>,
            then choose the zip (or either PDF in it) below. It stays in your browser; nothing is uploaded.
          </p>
          <div className="row">
            <label className="file-pick">
              <input type="file" accept=".zip,.pdf,application/pdf,application/zip" multiple
                onChange={(e) => { void pickFiles([...(e.target.files ?? [])]); e.target.value = ''; }} />
              <span>Choose the sheet…</span>
            </label>
            {(own.standard || own['item-encumbrance']) && <button className="link" onClick={() => void forget()}>Forget my copy</button>}
          </div>
          {picked && <p className="note">{picked}</p>}
        </div>
      )}
      <button className="primary big" disabled={busy} onClick={exportPdf}>{busy ? 'Making the PDF…' : 'Export PDF'}</button>
      {err && <p className="warn">The PDF could not be made: {err}</p>}
      <article className="sheet">
        <h3 className="sheet-name">{d.name}</h3>
        <p className="sub">{d.className}, level {d.level} · {d.homeland} · {d.alignment}{d.god !== '—' ? ` · serves ${d.god}` : ''}</p>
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
              <dt>Experience</dt><dd>{d.xp} XP; {d.nextLevel} ({d.xpBonus})</dd>
              <dt>Languages</dt><dd>{d.languages.join(', ')}</dd>
              <dt>Weapons</dt><dd>{d.weapons.map((w) => `${w.name} ${w.damage}`).join(', ') || '—'}</dd>
              <dt>Equipment</dt><dd>{d.gear.join(', ') || '—'}</dd>
              <dt>Gold</dt><dd>{d.gold}</dd>
              <dt>Movement</dt><dd>{d.movement}</dd>
              {d.encumbrance && <><dt>Encumbrance</dt><dd>{d.encumbrance}</dd></>}
              <dt>Skills</dt><dd>{d.skills.map((x) => `${x.name} ${x.value}`).join('; ')}</dd>
            </dl>
          </div>
        </div>
        {d.caster && (
          <>
            <h4>Spells</h4>
            <dl>
              <dt>Spells per day</dt><dd>{d.spellsPerDay}</dd>
              <dt>Spell list</dt><dd>{d.spellList}</dd>
            </dl>
            {d.spellNote && <p className="warn">{d.spellNote}</p>}
            {d.spellLevels.filter((l) => l.perDay || l.book.length).map((l) => (
              <div key={l.level} className="sheet-spells">
                <h5>{ordinal(l.level)}-level spells · {l.perDay} a day</h5>
                {d.arcane && <p><strong>Spell book:</strong> {l.book.map((b) => b.name).join(', ') || '—'}</p>}
                <p><strong>{d.arcane ? 'Memorised today' : 'Prayed for today'}:</strong> {l.today.join(', ') || '—'}</p>
              </div>
            ))}
          </>
        )}
        <h4>Background</h4>
        <dl>{d.background.filter((b) => b.value).map((b) => <Fragment key={b.label}><dt>{b.label}</dt><dd>{b.value}</dd></Fragment>)}{d.oath && <><dt>Oath</dt><dd>“{d.oath}”</dd></>}</dl>
      </article>
    </section>
  );
}
