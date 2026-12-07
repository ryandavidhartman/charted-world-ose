// The Charted World website: the world as its players know it, and the character generator.
// Every page's text comes from the Player's Guides (src/data/world.generated.ts, made by scripts/extract_world.py).
import { useEffect, useState, type ReactNode } from 'react';
import { WORLD } from './data/world.generated';
import Generator from './App';

type Nation = (typeof WORLD.nations)[number];
type Land = (typeof WORLD.gods.lands)[number];
type Guide = (typeof WORLD.guides)[number];

// ---- routing: #/nations/valdren, #/gods/torghul-the-eternal-sky, #/guide/valdren/the-land/the-forests, #/characters
// (hash routes, so GitHub Pages serves every page from the one index.html)
function readHash() {
  const [path, anchor] = window.location.hash.replace(/^#\/?/, '').split('#');
  return { parts: path.split('/').filter(Boolean).map(decodeURIComponent), anchor };
}

function useRoute() {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const on = () => setRoute(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

const Html = ({ html, className }: { html: string; className?: string }) =>
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
const Span = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

const SECTIONS = [
  { href: '#/', label: 'Home', key: '' },
  { href: '#/nations', label: 'Nations', key: 'nations' },
  { href: '#/gods', label: 'Gods', key: 'gods' },
  ...WORLD.guides.map((g) => ({ href: `#/guide/${g.id}`, label: g.title, key: `guide/${g.id}` })),
  { href: '#/characters', label: 'Make a character', key: 'characters' },
];

export default function Site() {
  const { parts, anchor } = useRoute();
  const page = render(parts);
  const key = parts[0] === 'guide' ? `guide/${parts[1]}` : (parts[0] ?? '');

  useEffect(() => {
    document.title = page.title ? `${page.title} · The Charted World` : 'The Charted World';
  }, [page.title]);
  useEffect(() => {
    const id = anchor ?? (parts[0] === 'guide' ? parts[3] : undefined);
    const el = id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [parts.join('/'), anchor]);   // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app">
      <header className="site">
        <a className="series" href="#/">The Charted World</a>
        <div className="subtitle">Old-School Essentials in the year 1000 AC</div>
      </header>
      <nav className="site">
        {SECTIONS.map((s) => (
          <a key={s.key} href={s.href} className={s.key === key ? 'on' : ''}>{s.label}</a>
        ))}
      </nav>
      <main>{page.body}</main>
      <footer className="site">
        <span>Everything here is from the Charted World Player’s Guides: the world as its people believe it to be.</span>
        <span>For Old-School Essentials, by Necrotic Gnome.</span>
      </footer>
    </div>
  );
}

function render(parts: string[]): { title: string; body: ReactNode } {
  const [top, a, b] = parts;
  if (!top) return { title: '', body: <Home /> };
  if (top === 'characters') return { title: 'Make a character', body: <Generator /> };
  if (top === 'nations' && !a) return { title: 'The nations', body: <Nations /> };
  if (top === 'nations') {
    const n = WORLD.nations.find((x) => x.id === a);
    if (n) return { title: n.name, body: <NationPage n={n} /> };
  }
  if (top === 'gods' && !a) return { title: 'The gods', body: <Gods /> };
  if (top === 'gods') {
    const l = WORLD.gods.lands.find((x) => x.id === a);
    if (l) return { title: l.name, body: <LandPage l={l} /> };
  }
  if (top === 'guide') {
    const g = WORLD.guides.find((x) => x.id === a);
    if (g && !b) return { title: g.title, body: <GuidePage g={g} /> };
    const ch = g?.chapters.find((x) => x.id === b);
    if (g && ch) return { title: `${ch.name} · ${g.title}`, body: <ChapterPage g={g} ch={ch} /> };
  }
  return { title: 'Not found', body: <NotFound /> };
}

// ---- pieces ------------------------------------------------------------------------------------
function WorldMap({ on }: { on?: string }) {
  return (
    <div className={`map world-map ${on ? 'small' : ''}`}>
      <img src={WORLD.art.map} alt="The Charted World, 1000 AC" />
      {WORLD.nations.map((n) => {
        const pin = n.pin as { x: number; y: number; edge?: boolean };
        return (
          <a key={n.id} href={`#/nations/${n.id}`} className={`pin ${pin.edge ? 'edge' : ''} ${on === n.id ? 'on' : ''}`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }} title={n.name} aria-label={n.name}>
            {pin.edge ? <span>{short(n.name)} →</span> : <span className="label">{short(n.name)}</span>}
          </a>
        );
      })}
    </div>
  );
}
const short = (name: string) => name.replace(/^(The |Empire of |Principalities of |Republic of |Emirates of |Kingdom of |March of |Elves of |Dwarves of )/, '');

function Opener({ src }: { src: string | null | undefined }) {
  return src ? <figure className="opener"><img src={src} alt="" /></figure> : null;
}

function Crumbs({ trail }: { trail: [string, string][] }) {
  return <div className="crumbs">{trail.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</div>;
}

function PrevNext<T>({ list, at, href, label }: { list: readonly T[]; at: number; href: (x: T) => string; label: (x: T) => ReactNode }) {
  const prev = list[at - 1], next = list[at + 1];
  return (
    <div className="prevnext">
      {prev ? <a href={href(prev)}>← {label(prev)}</a> : <span />}
      {next ? <a href={href(next)}>{label(next)} →</a> : <span />}
    </div>
  );
}

// ---- pages -------------------------------------------------------------------------------------
function Home() {
  return (
    <>
      <Opener src={WORLD.art.welcome} />
      <h1>Welcome to the Charted World</h1>
      <Html className="prose" html={WORLD.welcome.epigraph} />
      <Html className="prose" html={WORLD.welcome.html.replace(/<p><strong>How to use this book\.<\/strong>[\s\S]*?<\/p>/, '')} />
      <div className="tiles">
        <a className="tile" href="#/nations">
          <img src={WORLD.art.nations} alt="" />
          <strong>The nations</strong>
          <span>Eighteen realms, who rules them, and how they treat a stranger.</span>
        </a>
        <a className="tile" href="#/gods">
          <img src={WORLD.art.gods} alt="" />
          <strong>The gods</strong>
          <span>How the world began, and the gods each land honors.</span>
        </a>
        {WORLD.guides.map((g) => (
          <a key={g.id} className="tile" href={`#/guide/${g.id}`}>
            <img src={g.chapters[0].opener ?? g.cover} alt="" />
            <strong>{g.title}</strong>
            <span>{g.blurb}</span>
          </a>
        ))}
        <a className="tile" href="#/characters">
          <img src={WORLD.art.strangers} alt="" />
          <strong>Make a character</strong>
          <span>Step by step through the Player’s Guide, to a finished character sheet.</span>
        </a>
      </div>
      <h2>The map</h2>
      <p className="note">Choose a land.</p>
      <WorldMap />
      <Html className="prose note" html={WORLD.welcome.mapNote} />
    </>
  );
}

function Nations() {
  return (
    <>
      <Opener src={WORLD.art.nations} />
      <h1>The nations at a glance</h1>
      <Html className="prose" html={WORLD.nationsIntro.epigraph} />
      <Html className="prose" html={WORLD.nationsIntro.html} />
      <WorldMap />
      <div className="nation-grid">
        {WORLD.nations.map((n) => (
          <a key={n.id} className="nation-card" href={`#/nations/${n.id}`}>
            <strong>{n.name}</strong>
            <small><Span html={n.ruler} /></small>
            <Span html={n.brief} />
          </a>
        ))}
      </div>
      <Html className="prose" html={WORLD.nationsIntro.beyond} />
      <h2 id="strangers">How strangers are treated</h2>
      <figure className="spot"><img src={WORLD.art.strangers} alt="" loading="lazy" /></figure>
      <Html className="prose wide-table" html={WORLD.strangers} />
    </>
  );
}

const STRANGERS = ['Strangers', 'Demihumans', 'Spellcasters', 'Foreign clerics'];

function NationPage({ n }: { n: Nation }) {
  const at = WORLD.nations.indexOf(n);
  const guide = WORLD.guides.find((g) => g.id === n.guide);
  const lands = n.gods.map((id) => WORLD.gods.lands.find((l) => l.id === id)!);
  const others = n.homelands.some((h) => h.title === 'Others');
  return (
    <>
      <Crumbs trail={[['#/nations', 'Nations']]} />
      <h1>{n.name}</h1>
      <p className="lead"><Span html={n.brief} /></p>
      <dl className="facts">
        <dt>Ruled by</dt><dd><Span html={n.ruler} /></dd>
        {n.lookup.map((l) => (
          <FragmentRow key={l.homeland} label={n.lookup.length > 1 ? `${l.homeland.replace(/^Valdren: /, '')}` : ''} tongue={l.tongue} faith={l.faith} />
        ))}
      </dl>
      {guide && (
        <a className="guide-panel" href={`#/guide/${guide.id}`}>
          <img src={guide.cover} alt="" />
          <span>
            <strong>{guide.title}: {guide.subtitle}</strong>
            <span>{guide.blurb} Read the whole regional guide here, chapter by chapter.</span>
          </span>
        </a>
      )}
      <WorldMap on={n.id} />
      <h2>{others ? 'Characters from here' : n.homelands.length > 1 ? 'Growing up here: the homelands' : 'Growing up here'}</h2>
      {n.homelands.map((h) => (
        <div key={h.title} className="homeland">
          {n.homelands.length > 1 && <h3>{h.title}</h3>}
          <Html className="prose" html={h.html} />
        </div>
      ))}
      {!others && <p><a className="button primary" href="#/characters">Make a character from here →</a></p>}
      {n.strangers && (
        <>
          <h2>How strangers are treated</h2>
          <dl className="facts">
            {n.strangers.map((s, i) => <Row key={i} label={STRANGERS[i]} html={s} />)}
          </dl>
          <p className="note">“Welcome” means you will be served and left alone; “watched” means officials or locals will keep an eye on you; “trouble” means you should keep your head down. <a href="#/nations#strangers">Every land compared</a>.</p>
        </>
      )}
      <h2>The gods here</h2>
      <ul className="link-list">
        {lands.map((l) => <li key={l.id}><a href={`#/gods/${l.id}`}><Span html={l.title} /></a></li>)}
      </ul>
      <PrevNext list={WORLD.nations} at={at} href={(x) => `#/nations/${x.id}`} label={(x) => x.name} />
    </>
  );
}

function Row({ label, html }: { label: string; html: string }) {
  return <><dt>{label}</dt><dd><Span html={html} /></dd></>;
}
function FragmentRow({ label, tongue, faith }: { label: string; tongue: string; faith: string }) {
  const of = label ? ` (${label})` : '';
  return <><Row label={`Native tongue${of}`} html={tongue} /><Row label={`Chief faith${of}`} html={faith} /></>;
}

function Gods() {
  return (
    <>
      <Opener src={WORLD.art.gods} />
      <h1>The gods of the Charted World</h1>
      <Html className="prose" html={WORLD.gods.intro} />
      <Html className="prose" html={WORLD.gods.eachIntro} />
      <h3>Choosing a god</h3>
      <p><Span html={WORLD.gods.choosingNote} /></p>
      <table className="choosing">
        <thead><tr><th>Land</th><th>Gods who take clerics: who may serve, and the favored weapon</th></tr></thead>
        <tbody>
          {WORLD.gods.choosing.map((r) => (
            <tr key={r.id}><td><a href={`#/gods/${r.id}`}>{r.land}</a></td><td><Span html={r.gods} /></td></tr>
          ))}
        </tbody>
      </table>
      <h2>The gods of each land</h2>
      <div className="nation-grid">
        {WORLD.gods.lands.map((l) => (
          <a key={l.id} className="nation-card" href={`#/gods/${l.id}`}><strong><Span html={l.title} /></strong></a>
        ))}
      </div>
      <Html className="prose" html={WORLD.gods.dead} />
    </>
  );
}

function LandPage({ l }: { l: Land }) {
  const at = WORLD.gods.lands.indexOf(l);
  const nations = l.nations.map((id) => WORLD.nations.find((n) => n.id === id)!);
  const more = nations.flatMap((n) => {
    const g = WORLD.guides.find((x) => x.id === n.guide);
    const ch = g?.chapters.find((c) => c.id.startsWith('the-gods-of'));
    return g && ch ? [{ g, ch }] : [];
  });
  return (
    <>
      <Crumbs trail={[['#/gods', 'Gods']]} />
      <h1><Span html={l.title} /></h1>
      {l.art && <figure className="spot"><img src={l.art} alt="" /></figure>}
      <Html className="prose" html={l.html} />
      {more.map(({ g, ch }) => (
        <p key={g.id} className="more">More in <em>{g.title}</em>: <a href={`#/guide/${g.id}/${ch.id}`}><Span html={ch.title} /></a>.</p>
      ))}
      <h2>Honored in</h2>
      <ul className="link-list">
        {nations.map((n) => <li key={n.id}><a href={`#/nations/${n.id}`}>{n.name}</a></li>)}
      </ul>
      <PrevNext list={WORLD.gods.lands} at={at} href={(x) => `#/gods/${x.id}`} label={(x) => <Span html={x.title} />} />
    </>
  );
}

function GuidePage({ g }: { g: Guide }) {
  const nation = WORLD.nations.find((n) => n.id === g.nation);
  return (
    <>
      <Crumbs trail={nation ? [['#/nations', 'Nations'], [`#/nations/${nation.id}`, nation.name]] : []} />
      <div className="guide-head">
        <img className="cover" src={g.cover} alt={`${g.title}: ${g.subtitle}`} />
        <div>
          <h1>{g.title}</h1>
          <div className="subtitle">{g.subtitle}</div>
          <p className="lead">{g.blurb}</p>
          <p><a className="button primary" href={`#/guide/${g.id}/${g.chapters[0].id}`}>Start reading →</a></p>
        </div>
      </div>
      <h2>Contents</h2>
      <div className="chapter-grid">
        {g.chapters.map((ch) => (
          <a key={ch.id} className="chapter-card" href={`#/guide/${g.id}/${ch.id}`}>
            {ch.opener && <img src={ch.opener} alt="" loading="lazy" />}
            <strong><Span html={ch.title} /></strong>
          </a>
        ))}
      </div>
      <h2>Maps</h2>
      <figure className="map-figure"><a href={g.map} target="_blank" rel="noreferrer"><img src={g.map} alt={g.mapCaption} loading="lazy" /></a><figcaption>{g.mapCaption}</figcaption></figure>
      {g.detailMap && (
        <figure className="map-figure"><a href={g.detailMap} target="_blank" rel="noreferrer"><img src={g.detailMap} alt={g.detailMapCaption} loading="lazy" /></a><figcaption>{g.detailMapCaption} Click it to open it full size.</figcaption></figure>
      )}
    </>
  );
}

function ChapterPage({ g, ch }: { g: Guide; ch: Guide['chapters'][number] }) {
  const at = g.chapters.indexOf(ch);
  return (
    <>
      <Crumbs trail={[[`#/guide/${g.id}`, g.title]]} />
      <div className="chapter-layout">
        <article>
          <Opener src={ch.opener} />
          <h1><Span html={ch.title} /></h1>
          {ch.epigraph && <Html className="prose" html={ch.epigraph} />}
          <Html className="prose" html={ch.html} />
        </article>
        {ch.sections.length > 0 && (
          <aside className="toc">
            <div className="toc-title">In this chapter</div>
            {ch.sections.map((s) => <a key={s.id} href={`#/guide/${g.id}/${ch.id}/${s.id}`}><Span html={s.title} /></a>)}
          </aside>
        )}
      </div>
      <PrevNext list={g.chapters} at={at} href={(x) => `#/guide/${g.id}/${x.id}`} label={(x) => <Span html={x.title} />} />
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>Off the map</h1>
      <p>Nothing is charted here. <a href="#/">Back to the home page</a>.</p>
    </>
  );
}
