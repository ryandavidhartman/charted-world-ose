// The Charted World website: the world as its players know it, and the character generator.
// Every page's text comes from the Player's Guides (src/data/world.generated.ts, made by scripts/extract_world.py).
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { WORLD } from './data/world.generated';
import Generator from './App';
import { Img, type Art } from './site/Img';
import { openViewer } from './site/viewer';
import { MapViewer } from './site/MapViewer';
import { SearchDialog } from './site/Search';

type Nation = (typeof WORLD.nations)[number];
type Land = (typeof WORLD.gods.lands)[number];
type Guide = (typeof WORLD.guides)[number];
type Chapter = Guide['chapters'][number];
type People = (typeof WORLD.peoples)[number];
const art = (a: unknown) => a as Art;
const MAP = art(WORLD.art.map);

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

/**
 * Scroll like a website should: a link opens its page at the top (or at its section), and Back returns to where you
 * were. Positions are kept per page for this visit.
 */
function useScrollMemory(path: string, target: string | undefined) {
  const saved = useRef(new Map<string, number>());
  const clicked = useRef(false);
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => saved.current.set(window.location.hash || '#/', window.scrollY));
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="#"]')) clicked.current = true;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick, true);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('click', onClick, true); };
  }, []);
  useLayoutEffect(() => {
    const el = target ? document.getElementById(target) : null;
    const byLink = clicked.current;
    clicked.current = false;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, byLink ? 0 : saved.current.get(window.location.hash || '#/') ?? 0);
    if (byLink) document.getElementById('main')?.focus({ preventScroll: true });
  }, [path, target]);
}

const Html = ({ html, className }: { html: string; className?: string }) =>
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
const Span = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

const SECTIONS = [
  { href: '#/nations', label: 'Nations', key: 'nations' },
  { href: '#/gods', label: 'Gods', key: 'gods' },
  { href: '#/tongues', label: 'Tongues', key: 'tongues' },
  { href: '#/names', label: 'Names', key: 'names' },
  ...WORLD.guides.map((g) => ({ href: `#/guide/${g.id}`, label: g.title.replace(/^The March of /, ''), key: `guide/${g.id}` })),
  { href: '#/characters', label: 'Make a character', key: 'characters' },
];

export default function Site() {
  const { parts, anchor } = useRoute();
  const page = render(parts);
  const path = parts.join('/');
  const key = parts[0] === 'guide' ? `guide/${parts[1]}` : (parts[0] ?? '');
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    document.title = page.title ? `${page.title} · The Charted World` : 'The Charted World';
  }, [page.title]);
  useEffect(() => {
    const close = () => setMenu(false);   // any navigation, Back and Forward included, closes the phone menu
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);
  useScrollMemory(path, anchor ?? (parts[0] === 'guide' ? parts[3] : undefined));

  // "/" or Ctrl-K opens the search
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const typing = (e.target as Element).closest?.('input, textarea, select, [contenteditable]');
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  // the town plans in the guides' text open in the map viewer
  const onMainClick = (e: React.MouseEvent) => {
    const fig = (e.target as Element).closest('figure[data-zoom]');
    const img = fig?.querySelector('img');
    if (img) openViewer({ src: img.getAttribute('src')!, w: img.naturalWidth || Number(img.getAttribute('width')),
      h: img.naturalHeight || Number(img.getAttribute('height')), alt: img.alt });
  };

  return (
    <>
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="logo" href="#/" aria-label="The Charted World, home">The Charted World</a>
          <nav id="site-nav" className={menu ? 'open' : ''} aria-label="Sections">
            {SECTIONS.map((s) => (
              <a key={s.key} href={s.href} onClick={() => setMenu(false)} className={s.key === key ? 'on' : ''} aria-current={s.key === key ? 'page' : undefined}>{s.label}</a>
            ))}
          </nav>
          <button className="search-btn" onClick={() => setSearching(true)} aria-label="Search (press /)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            <span>Search</span><kbd>/</kbd>
          </button>
          <button className="menu-btn" aria-expanded={menu} aria-controls="site-nav" aria-label="Menu" onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className="app">
        <main id="main" tabIndex={-1} key={path} className="page" onClick={onMainClick}>{page.body}</main>
        <footer className="site">
          <div>
            <a className="logo" href="#/">The Charted World</a>
            <p>The world as its people believe it to be, from the Charted World Player’s Guides. Some of it is true.</p>
          </div>
          <div className="footer-links">
            <a href="#/">Home</a>
            {SECTIONS.map((s) => <a key={s.key} href={s.href}>{s.label}</a>)}
          </div>
          <p className="credit">For Old-School Essentials, by Necrotic Gnome.</p>
        </footer>
      </div>
      <MapViewer />
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </>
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
  if (top === 'tongues' && !a) return { title: 'Coins and tongues', body: <TonguesPage /> };
  if (top === 'names' && !a) return { title: 'Names', body: <NamesPage /> };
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
const short = (name: string) => name.replace(/^(The |Empire of |Principalities of |Republic of |Emirates of |Kingdom of |March of |Elves of |Dwarves of )/, '');
const pinOf = (n: Nation) => n.pin as { x: number; y: number; edge?: boolean };

function WorldMap({ caption }: { caption?: ReactNode }) {
  return (
    <figure className="world">
      <div className="map world-map">
        <Img a={MAP} sizes="(max-width: 1200px) 100vw, 1140px" />
        {WORLD.nations.map((n) => {
          const pin = pinOf(n);
          return (
            <a key={n.id} href={`#/nations/${n.id}`} className={`pin ${pin.edge ? 'edge' : ''}`}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }} aria-label={n.name}>
              {pin.edge ? <span>{short(n.name)} →</span> : <span className="label">{short(n.name)}</span>}
            </a>
          );
        })}
        <button className="map-zoom" onClick={() => openViewer(MAP, 'The Charted World, 1000 AC')}>⤢ Full screen</button>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A close-up of the world map around a nation, with its pin. */
function MapCrop({ n, zoom = 360, className = '' }: { n?: Nation; zoom?: number; className?: string }) {
  if (!n) return <div className={`map-crop blank ${className}`} aria-hidden="true"><span>✦</span></div>;
  const pin = pinOf(n);
  return (
    <div className={`map-crop ${className}`} aria-hidden="true"
      style={{ backgroundImage: `url(${MAP.src})`, backgroundSize: `${zoom}% auto`, backgroundPosition: `${pin.x}% ${pin.y}%` }}>
      {!pin.edge && <span className="dot" style={{ left: `${pin.x}%`, top: `${pin.y}%` }} />}
      {pin.edge && <span className="edge-note">Beyond the map, to the east →</span>}
    </div>
  );
}

function Opener({ a }: { a: unknown }) {
  return a ? <figure className="opener"><Img a={art(a)} eager sizes="(max-width: 1200px) 100vw, 1140px" /></figure> : null;
}

function Crumbs({ trail }: { trail: [string, string][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
    </nav>
  );
}

function PrevNext<T>({ list, at, href, label, pic }: {
  list: readonly T[]; at: number; href: (x: T) => string; label: (x: T) => ReactNode; pic?: (x: T) => ReactNode;
}) {
  const prev = list[at - 1], next = list[at + 1];
  const card = (x: T, dir: 'prev' | 'next') => (
    <a className={`pn-card ${dir}`} href={href(x)}>
      {pic?.(x)}
      <span className="pn-body">
        <span className="pn-dir">{dir === 'prev' ? '← Previous' : 'Next →'}</span>
        <strong>{label(x)}</strong>
      </span>
    </a>
  );
  return <div className="prevnext">{prev ? card(prev, 'prev') : <span />}{next ? card(next, 'next') : <span />}</div>;
}

function ReadingProgress({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = target.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [target]);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

// ---- pages -------------------------------------------------------------------------------------
function Home() {
  const welcome = WORLD.welcome.html.replace(/<p><strong>How to use this book\.<\/strong>[\s\S]*?<\/p>/, '');
  return (
    <>
      <section className="hero">
        <Img a={art(WORLD.art.welcome)} eager className="hero-img" sizes="(max-width: 1200px) 100vw, 1140px" />
        <div className="hero-text">
          <p className="eyebrow">Old-School Essentials · the year 1000 AC</p>
          <h1>The Charted World</h1>
          <Html className="hero-quote" html={WORLD.welcome.epigraph} />
          <div className="cta">
            <a className="button primary" href="#/nations">Explore the world</a>
            <a className="button ghost" href="#/characters">Make a character</a>
          </div>
        </div>
      </section>
      <div className="measure">
        <Html className="prose intro" html={welcome} />
      </div>
      <div className="tiles">
        <a className="tile" href="#/nations">
          <Img a={art(WORLD.art.nations)} sizes="(max-width: 600px) 100vw, 380px" alt="" />
          <span className="tile-body"><strong>The nations</strong><span>Eighteen realms, who rules them, and how they treat a stranger.</span></span>
        </a>
        <a className="tile" href="#/gods">
          <Img a={art(WORLD.art.gods)} sizes="(max-width: 600px) 100vw, 380px" alt="" />
          <span className="tile-body"><strong>The gods</strong><span>How the world began, and the gods each land honors.</span></span>
        </a>
        {WORLD.guides.map((g) => (
          <a key={g.id} className="tile" href={`#/guide/${g.id}`}>
            <Img a={art(g.chapters[0].opener ?? g.cover)} sizes="(max-width: 600px) 100vw, 380px" alt="" />
            <span className="tile-body"><strong>{g.title}</strong><span>The regional Player’s Guide, chapter by chapter.</span></span>
          </a>
        ))}
      </div>
      <div className="mini-tiles">
        <a className="mini-tile" href="#/tongues">
          <figure className="ink"><Img a={art(WORLD.tongues.art)} sizes="120px" alt="" /></figure>
          <span><strong>Coins and tongues</strong><span>What’s in a purse, what’s spoken on the road, and how every people swears.</span></span>
        </a>
        <a className="mini-tile" href="#/names">
          <figure className="ink"><Img a={art(WORLD.tongues.namesArt)} sizes="120px" alt="" /></figure>
          <span><strong>Names</strong><span>How each people names its children, with names to borrow.</span></span>
        </a>
      </div>
      <section className="feature">
        <div>
          <p className="eyebrow">Character generator</p>
          <h2>Make a character of the Charted World</h2>
          <p>Step by step through the Player’s Guide: roll your scores, choose a homeland, a class and a god, roll your
            family’s story, and print a finished character sheet. Classic or Advanced rules, levels 1 to 14.</p>
          <a className="button primary" href="#/characters">Start a character →</a>
        </div>
        <figure className="ink"><Img a={art(WORLD.art.strangers)} sizes="340px" alt="" /></figure>
      </section>
      <h2 className="section-title">The map</h2>
      <p className="note">Choose a land.</p>
      <WorldMap caption={<Span html={WORLD.welcome.mapNote.replace(/<\/?p>/g, '')} />} />
    </>
  );
}

function Nations() {
  return (
    <>
      <Opener a={WORLD.art.nations} />
      <div className="measure">
        <h1>The nations at a glance</h1>
        <Html className="prose" html={WORLD.nationsIntro.epigraph} />
        <Html className="prose" html={WORLD.nationsIntro.html} />
      </div>
      <div className="card-grid">
        {WORLD.nations.map((n) => (
          <a key={n.id} className="card-link" href={`#/nations/${n.id}`}>
            <MapCrop n={n} />
            <span className="card-body">
              <strong>{n.name}</strong>
              <small><Span html={n.ruler} /></small>
              <span className="card-text"><Span html={n.brief} /></span>
            </span>
          </a>
        ))}
      </div>
      <div className="measure"><Html className="prose" html={WORLD.nationsIntro.beyond} /></div>
      <WorldMap />
      <h2 id="strangers" className="section-title">How strangers are treated</h2>
      <figure className="spot ink"><Img a={art(WORLD.art.strangers)} sizes="340px" /></figure>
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
      <div className="nation-head">
        <div>
          <Crumbs trail={[['#/nations', 'Nations']]} />
          <h1>{n.name}</h1>
          <p className="lead"><Span html={n.brief} /></p>
          <dl className="facts">
            <dt>Ruled by</dt><dd><Span html={n.ruler} /></dd>
            {n.lookup.map((l) => (
              <TongueFaith key={l.homeland} label={n.lookup.length > 1 ? l.homeland.replace(/^Valdren: /, '') : ''} tongue={l.tongue} faith={l.faith} />
            ))}
          </dl>
        </div>
        <button className="crop-button" onClick={() => openViewer(MAP, 'The Charted World, 1000 AC')} aria-label="Open the world map full screen">
          <MapCrop n={n} zoom={260} className="big" />
          <span className="zoom-hint">⤢ The full map</span>
        </button>
      </div>
      {guide && (
        <a className="guide-panel" href={`#/guide/${guide.id}`}>
          <Img a={art(guide.cover)} sizes="96px" alt="" />
          <span>
            <span className="eyebrow">Regional Player’s Guide</span>
            <strong>{guide.title}</strong>
            <span>{guide.blurb} Read it all here, chapter by chapter →</span>
          </span>
        </a>
      )}
      <div className="measure">
        <h2>{others ? 'Characters from here' : n.homelands.length > 1 ? 'Growing up here: the homelands' : 'Growing up here'}</h2>
        {n.homelands.map((h) => (
          <div key={h.title} className="homeland">
            {n.homelands.length > 1 && <h3>{h.title}</h3>}
            <Html className="prose" html={h.html} />
          </div>
        ))}
        {!others && <p><a className="button primary" href="#/characters">Make a character from here →</a></p>}
        <NationPeoples n={n} />
        {n.strangers && (
          <>
            <h2>How strangers are treated</h2>
            <div className="stranger-grid">
              {n.strangers.map((s, i) => (
                <div key={i} className="stranger"><span>{STRANGERS[i]}</span><Span html={s} /></div>
              ))}
            </div>
            <p className="note">“Welcome” means you will be served and left alone; “watched” means officials or locals will keep an eye on you; “trouble” means you should keep your head down. <a href="#/nations#strangers">Every land compared</a>.</p>
          </>
        )}
        <h2>The gods here</h2>
        <div className="chip-links">
          {lands.map((l) => <a key={l.id} href={`#/gods/${l.id}`}><Span html={l.title} /> →</a>)}
        </div>
      </div>
      <PrevNext list={WORLD.nations} at={at} href={(x) => `#/nations/${x.id}`} label={(x) => x.name} pic={(x) => <MapCrop n={x} />} />
    </>
  );
}

/** The names and oaths of the peoples who live in a nation. */
function NationPeoples({ n }: { n: Nation }) {
  const ps = WORLD.peoples.filter((p) => (p.nations as readonly string[]).includes(n.id));
  if (!ps.length) return null;
  return (
    <>
      <h2>Names and oaths</h2>
      {ps.map((p) => (
        <div key={p.id} className="people-block">
          {ps.length > 1 && <h3>{p.people}</h3>}
          <dl className="facts">
            <dt>Names</dt><dd><Span html={p.how} /></dd>
            <dt>Given names</dt><dd className="name-chips">{p.given.map((g) => <span key={g}>{g}</span>)}</dd>
            <dt>Family names</dt><dd><Span html={p.family} /></dd>
            <dt>Oaths and curses</dt><dd><Span html={p.oaths} /></dd>
            <dt>Sayings</dt><dd className="sayings"><Span html={p.sayings} /></dd>
          </dl>
        </div>
      ))}
      <p className="note">Every people’s names: <a href="#/names">Names</a>; and how they all swear: <a href="#/tongues#oaths">Sayings, oaths and curses</a>.</p>
    </>
  );
}

function Row({ label, html }: { label: string; html: string }) {
  return <><dt>{label}</dt><dd><Span html={html} /></dd></>;
}
function TongueFaith({ label, tongue, faith }: { label: string; tongue: string; faith: string }) {
  const of = label ? ` (${label})` : '';
  return <><Row label={`Native tongue${of}`} html={tongue} /><Row label={`Chief faith${of}`} html={faith} /></>;
}

/** The nation a land's gods card shows on the map: the one the land is named for, or its first. */
function landNation(l: Land) {
  const ns = l.nations.map((id) => WORLD.nations.find((n) => n.id === id)!);
  return ns.find((n) => l.id.startsWith(n.id)) ?? ns[0];
}

function Gods() {
  return (
    <>
      <Opener a={WORLD.art.gods} />
      <div className="measure">
        <h1>The gods of the Charted World</h1>
        <Html className="prose" html={WORLD.gods.intro} />
        <Html className="prose" html={WORLD.gods.eachIntro} />
      </div>
      <h2 className="section-title">The gods of each land</h2>
      <div className="card-grid">
        {WORLD.gods.lands.map((l) => (
          <a key={l.id} className="card-link" href={`#/gods/${l.id}`}>
            <MapCrop n={landNation(l)} />
            <span className="card-body"><strong><Span html={l.title} /></strong></span>
          </a>
        ))}
      </div>
      <h2 className="section-title">Choosing a god</h2>
      <p><Span html={WORLD.gods.choosingNote} /></p>
      <div className="table-wrap">
        <table className="choosing">
          <thead><tr><th>Land</th><th>Gods who take clerics: who may serve, and the favored weapon</th></tr></thead>
          <tbody>
            {WORLD.gods.choosing.map((r) => (
              <tr key={r.id}><td><a href={`#/gods/${r.id}`}>{r.land}</a></td><td><Span html={r.gods} /></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="measure"><Html className="prose" html={WORLD.gods.dead} /></div>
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
      <div className="measure">
        <Crumbs trail={[['#/gods', 'Gods']]} />
        <h1><Span html={l.title} /></h1>
        {l.art && <figure className="spot ink"><Img a={art(l.art)} sizes="340px" /></figure>}
        <Html className="prose" html={l.html} />
        {more.map(({ g, ch }) => (
          <a key={g.id} className="guide-panel slim" href={`#/guide/${g.id}/${ch.id}`}>
            <span><span className="eyebrow">More in {g.title}</span><strong><Span html={ch.title} /> →</strong></span>
          </a>
        ))}
        {nations.length > 0 && (
          <>
            <h2>Honored in</h2>
            <div className="chip-links">{nations.map((n) => <a key={n.id} href={`#/nations/${n.id}`}>{n.name} →</a>)}</div>
          </>
        )}
      </div>
      <PrevNext list={WORLD.gods.lands} at={at} href={(x) => `#/gods/${x.id}`} label={(x) => <Span html={x.title} />}
        pic={(x) => <MapCrop n={landNation(x)} />} />
    </>
  );
}

/** Sections of the regional guides whose titles match, as "More in …" links. */
function guideLinks(match: RegExp) {
  return WORLD.guides.flatMap((g) => g.chapters.flatMap((ch) => ch.sections.filter((x) => match.test(x.title))
    .map((x) => ({ href: `#/guide/${g.id}/${ch.id}/${x.id}`, title: x.title, book: g.title }))));
}

function PeopleHead({ p }: { p: People }) {
  return (
    <div className="people-head">
      <strong>{p.people}</strong>
      <span>{p.nations.map((id) => {
        const n = WORLD.nations.find((x) => x.id === id)!;
        return <a key={id} href={`#/nations/${id}`}>{short(n.name)}</a>;
      })}</span>
    </div>
  );
}

function TonguesPage() {
  const [coins, rest] = WORLD.tongues.html.split(/(?=<p><strong>Tongues\.)/);
  const more = guideLinks(/^(Money|Saying the names)$/);
  return (
    <>
      <div className="measure">
        <h1>Coins and tongues</h1>
        <Html className="prose" html={WORLD.tongues.epigraph} />
        <figure className="spot ink"><Img a={art(WORLD.tongues.art)} sizes="320px" /></figure>
        <Html className="prose" html={coins} />
        <div className="coins" aria-label="1 gold piece equals 10 silver pieces equals 100 copper pieces">
          <span className="coin gold"><b>1</b>gp</span><span className="eq">=</span>
          <span className="coin silver"><b>10</b>sp</span><span className="eq">=</span>
          <span className="coin copper"><b>100</b>cp</span>
        </div>
        <Html className="prose" html={rest} />
      </div>
      <h2 id="oaths" className="section-title">Sayings, oaths and curses</h2>
      <Html className="prose" html={WORLD.tongues.oathsIntro} />
      <div className="people-grid">
        {WORLD.peoples.map((p) => (
          <div key={p.id} className="people-card">
            <PeopleHead p={p} />
            <div className="oaths"><span className="label">Oaths and curses</span><Span html={p.oaths} /></div>
            <div className="sayings"><span className="label">Sayings</span><Span html={p.sayings} /></div>
          </div>
        ))}
      </div>
      {more.map((m) => (
        <a key={m.href} className="guide-panel slim" href={m.href}>
          <span><span className="eyebrow">More in {m.book}</span><strong><Span html={m.title} /> →</strong></span>
        </a>
      ))}
    </>
  );
}

function NamesPage() {
  const more = guideLinks(/names$/i).filter((m) => !/^Saying/.test(m.title));
  return (
    <>
      <div className="measure">
        <h1>Names of the Charted World</h1>
        <figure className="spot ink"><Img a={art(WORLD.tongues.namesArt)} sizes="320px" /></figure>
        <Html className="prose" html={WORLD.tongues.namesIntro} />
      </div>
      <div className="people-grid">
        {WORLD.peoples.map((p) => (
          <div key={p.id} id={p.id} className="people-card">
            <PeopleHead p={p} />
            <p className="how"><Span html={p.how} /></p>
            <div><span className="label">Given names</span><span className="name-chips">{p.given.map((g) => <span key={g}>{g}</span>)}</span></div>
            <div><span className="label">Family names and epithets</span><Span html={p.family} /></div>
          </div>
        ))}
      </div>
      {more.map((m) => (
        <a key={m.href} className="guide-panel slim" href={m.href}>
          <span><span className="eyebrow">More in {m.book}</span><strong><Span html={m.title} /> →</strong></span>
        </a>
      ))}
      <p><a className="button primary" href="#/characters">Name a character →</a></p>
    </>
  );
}

function GuidePage({ g }: { g: Guide }) {
  const nation = WORLD.nations.find((n) => n.id === g.nation);
  const map = art(g.map), detail = g.detailMap ? art(g.detailMap) : null;
  return (
    <>
      <Crumbs trail={nation ? [['#/nations', 'Nations'], [`#/nations/${nation.id}`, nation.name]] : []} />
      <div className="guide-head">
        <Img a={art(g.cover)} className="cover" eager sizes="260px" />
        <div>
          <p className="eyebrow">Regional {g.subtitle}</p>
          <h1>{g.title}</h1>
          <p className="lead">{g.blurb}</p>
          <p className="note">{g.chapters.length} chapters, with the book’s art, maps and town plans.</p>
          <p><a className="button primary" href={`#/guide/${g.id}/${g.chapters[0].id}`}>Start reading →</a></p>
        </div>
      </div>
      <h2 className="section-title">Contents</h2>
      <ol className="chapter-grid">
        {g.chapters.map((ch, i) => (
          <li key={ch.id}>
            <a className="chapter-card" href={`#/guide/${g.id}/${ch.id}`}>
              {ch.opener ? <Img a={art(ch.opener)} sizes="(max-width: 600px) 100vw, 280px" alt="" /> : <span className="no-pic">{String(i + 1).padStart(2, '0')}</span>}
              <strong><Span html={ch.title} /></strong>
            </a>
          </li>
        ))}
      </ol>
      <h2 className="section-title">Maps</h2>
      <div className="map-pair">
        <MapFigure a={map} caption={g.mapCaption} />
        {detail && <MapFigure a={detail} caption={g.detailMapCaption} />}
      </div>
    </>
  );
}

function MapFigure({ a, caption }: { a: Art; caption: string }) {
  return (
    <figure className="map-figure">
      <button onClick={() => openViewer(a, caption)} aria-label={`${caption} Open full screen`}>
        <Img a={a} sizes="(max-width: 800px) 100vw, 560px" />
        <span className="zoom-hint">⤢ Zoom</span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function ChapterPage({ g, ch }: { g: Guide; ch: Chapter }) {
  const at = g.chapters.indexOf(ch);
  const body = useRef<HTMLElement>(null);
  return (
    <>
      <ReadingProgress target={body} />
      <Opener a={ch.opener} />
      <div className="chapter-layout">
        <article ref={body}>
          <Crumbs trail={[[`#/guide/${g.id}`, g.title]]} />
          <p className="eyebrow">Chapter {at + 1} of {g.chapters.length}</p>
          <h1><Span html={ch.title} /></h1>
          {ch.epigraph && <Html className="prose" html={ch.epigraph} />}
          <Html className="prose dropcap" html={ch.html} />
        </article>
        {ch.sections.length > 0 && (
          <aside className="toc" aria-label="In this chapter">
            <div className="toc-title">In this chapter</div>
            {ch.sections.map((s) => <a key={s.id} href={`#/guide/${g.id}/${ch.id}/${s.id}`}><Span html={s.title} /></a>)}
          </aside>
        )}
      </div>
      <PrevNext list={g.chapters} at={at} href={(x) => `#/guide/${g.id}/${x.id}`} label={(x) => <Span html={x.title} />}
        pic={(x) => (x.opener ? <Img a={art(x.opener)} sizes="(max-width: 600px) 100vw, 540px" alt="" /> : null)} />
    </>
  );
}

function NotFound() {
  return (
    <div className="measure">
      <h1>Off the map</h1>
      <p>Nothing is charted here. <a href="#/">Back to the home page</a>.</p>
    </div>
  );
}
