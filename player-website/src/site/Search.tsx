// Search across the site's pages: nations, gods and every section of the regional guides. The index is built in the
// browser from the same data the pages use, the first time someone searches.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { WORLD } from '../data/world.generated';

interface Doc { title: string; where: string; href: string; text: string; key: string }

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function textOf(html: string) {
  return (new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function buildIndex(): Doc[] {
  const docs: Omit<Doc, 'key'>[] = [];
  docs.push({ title: 'Welcome to the Charted World', where: 'Home', href: '#/', text: textOf(WORLD.welcome.epigraph + WORLD.welcome.html) });
  docs.push({ title: 'The nations at a glance', where: 'Nations', href: '#/nations', text: textOf(WORLD.nationsIntro.html + WORLD.nationsIntro.beyond) });
  docs.push({ title: 'How strangers are treated', where: 'Nations', href: '#/nations#strangers', text: textOf(WORLD.strangers) });
  for (const n of WORLD.nations) {
    docs.push({
      title: n.name, where: 'Nation', href: `#/nations/${n.id}`,
      text: textOf([n.brief, n.ruler, ...n.homelands.map((h) => h.html), ...n.lookup.map((l) => `${l.tongue} ${l.faith}`), ...(n.strangers ?? [])].join(' ')),
    });
  }
  docs.push({ title: 'The gods of the Charted World', where: 'Gods', href: '#/gods', text: textOf(WORLD.gods.intro + WORLD.gods.eachIntro + WORLD.gods.dead) });
  for (const l of WORLD.gods.lands) docs.push({ title: l.name, where: 'Gods', href: `#/gods/${l.id}`, text: textOf(l.html) });
  for (const g of WORLD.guides) {
    for (const ch of g.chapters) {
      // a chapter's opening, then each of its sections
      const parts = ch.html.split(/(?=<h3 id=")/);
      docs.push({ title: ch.name, where: g.title, href: `#/guide/${g.id}/${ch.id}`, text: textOf(ch.epigraph + parts[0]) });
      for (const p of parts.slice(1)) {
        const id = p.match(/^<h3 id="([^"]+)">([\s\S]*?)<\/h3>/);
        if (!id) continue;
        docs.push({ title: textOf(id[2]), where: `${g.title} · ${ch.name}`, href: `#/guide/${g.id}/${ch.id}/${id[1]}`, text: textOf(p.slice(id[0].length)) });
      }
    }
  }
  docs.push({ title: 'Coins and tongues', where: 'Coins and tongues', href: '#/tongues', text: textOf(WORLD.tongues.epigraph + WORLD.tongues.html) });
  for (const p of WORLD.peoples) {
    docs.push({ title: `${p.people}: oaths and sayings`, where: 'Sayings, oaths and curses', href: '#/tongues#oaths', text: textOf(`${p.oaths} ${p.sayings}`) });
    docs.push({ title: `${p.people}: names`, where: 'Names', href: `#/names#${p.id}`, text: textOf(`${p.how} ${p.given.join(', ')} ${p.family}`) });
  }
  docs.push({ title: 'Make a character', where: 'Character generator', href: '#/characters',
    text: 'Character generator: ability scores, homeland, class, alignment and faith, spells, languages, equipment, name, background, character sheet PDF' });
  return docs.map((d) => ({ ...d, key: fold(`${d.title} ${d.text}`) }));
}

let INDEX: Doc[] | null = null;

function search(q: string) {
  const terms = fold(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  INDEX ??= buildIndex();
  const hits: { d: Doc; score: number }[] = [];
  for (const d of INDEX) {
    if (!terms.every((t) => d.key.includes(t))) continue;
    const title = fold(d.title);
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += title.startsWith(t) ? 30 : 20;
      score += Math.min(8, d.key.split(t).length - 1);
    }
    hits.push({ d, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 25).map((h) => h.d);
}

/** A stretch of text around the first match, with the matches marked. */
function snippet(text: string, q: string): ReactNode {
  const terms = fold(q).split(/\s+/).filter((t) => t.length > 1);
  const ft = fold(text);
  const at = Math.min(...terms.map((t) => ft.indexOf(t)).filter((i) => i >= 0), Infinity);
  if (!isFinite(at)) return text.slice(0, 160);
  const start = Math.max(0, at - 70), end = Math.min(text.length, at + 120);
  const cut = text.slice(start, end), fcut = ft.slice(start, end);
  const out: ReactNode[] = [];
  let i = 0;
  while (i < cut.length) {
    const t = terms.find((x) => fcut.startsWith(x, i));
    if (t) { out.push(<mark key={i}>{cut.slice(i, i + t.length)}</mark>); i += t.length; continue; }
    let j = i + 1;
    while (j < cut.length && !terms.some((x) => fcut.startsWith(x, j))) j++;
    out.push(cut.slice(i, j));
    i = j;
  }
  return <>{start > 0 ? '…' : ''}{out}{end < text.length ? '…' : ''}</>;
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => search(q), [q]);
  useEffect(() => {
    input.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  useEffect(() => {
    document.getElementById(`sr-${sel}`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  // results are real links, so the site treats them as navigation (a fresh page, scrolled to the top)
  const go = (i: number) => document.querySelector<HTMLAnchorElement>(`#sr-${i} a`)?.click();
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === 'Enter' && results[sel]) go(sel);
  };

  return (
    <div className="search-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="search" role="dialog" aria-modal="true" aria-label="Search the Charted World">
        <div className="search-field">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey}
            placeholder="Search nations, gods, places, people…" aria-label="Search" role="combobox"
            aria-expanded={results.length > 0} aria-controls="search-results"
            aria-activedescendant={results.length ? `sr-${sel}` : undefined} />
          <button className="search-esc" onClick={onClose} aria-label="Close search">Esc</button>
        </div>
        <ul id="search-results" role="listbox" className="search-results">
          {results.map((d, i) => (
            <li key={d.href} id={`sr-${i}`} role="option" aria-selected={i === sel} className={i === sel ? 'on' : ''}
              onMouseEnter={() => setSel(i)}>
              <a href={d.href} onClick={onClose} tabIndex={-1}>
                <span className="sr-where">{d.where}</span>
                <span className="sr-title">{d.title}</span>
                <span className="sr-text">{snippet(d.text, q)}</span>
              </a>
            </li>
          ))}
        </ul>
        {q.trim().length > 1 && results.length === 0 && <p className="search-empty">Nothing charted by that name.</p>}
        {q.trim().length <= 1 && <p className="search-empty">Try “Hound”, “Glasshaven”, “Odin” or “clerics”.</p>}
      </div>
    </div>
  );
}
