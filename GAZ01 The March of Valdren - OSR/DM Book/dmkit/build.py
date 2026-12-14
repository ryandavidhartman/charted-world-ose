"""Build The March of Valdren — DM's Book PDF (the whole book: cover, contents, chapters 1–14,
index). Usage: python3 build.py  ->  The_March_of_Valdren_DMs_Book.pdf  (copy it up to ../ to ship)
Needs: pip install weasyprint markdown

Sources, in order: ch1.md ... ch14.md. Each ## heading is a chapter and starts a new page; it is
laid out exactly as build_prototype.py lays it (that script is still the quick way to see one
chapter, and documents the markers: opener, spot, plate, wide, blank-page).
Italic text that exactly matches a chapter title becomes a page reference, "(p. N)", except
inside the narrator line and epigraphs, which speak in-world.
The index is index.md: term | names to look for | gloss | home heading (a ## or ### heading's
text). Bold page numbers mark the home heading's page.
"""
import os, re, unicodedata, markdown, html as _html
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

BOOK = {
    'title': 'The March of Valdren — DM’s Book',
    'pdf': 'The_March_of_Valdren_DMs_Book.pdf',
    'cover_series': 'The March of Valdren',
    'cover_subtitle': 'Dungeon Master’s Book',
    'cover_tagline': 'A Gazetteer of the Charted World',
    'cover_blurb': 'The March as its people do not know it, in the year 1000 AC.',
    'index_intro': 'The people, places, powers and secrets of this book, with a word on each. Bold page numbers mark the section chiefly about the entry.',
}
FILES = [f'ch{n}.md' for n in range(1, 15)]
TOC_SUBS = ('Powers and Factions', 'People of the March', 'The Towns in Depth', 'The Wild Places', 'The Dark of the Land', 'Appendices')   # chapters whose ### sections go in the contents

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

def plain(t):
    """Entities decoded and curly quotes made straight, for comparing text with the sources."""
    t = _html.unescape(t)
    return t.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')

def smarten(t):
    """Typographic quotes for text that skips the markdown pass (contents, index)."""
    t = re.sub(r'"(?=\w)', '“', t).replace('"', '”')
    return re.sub(r"(?<=\w)'|'(?=\w)", '’', t)

def text(h):
    return plain(re.sub(r'<[^>]+>', '', h)).strip()

# one markdown pass over the whole book, so every id is unique
md = '\n\n'.join(open(f, encoding='utf-8').read() for f in FILES)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', 'smarty',
                                         TocExtension(slugify=lambda v, sep='-': slug(plain(v), sep))])

BLOCKS = 'sheet|clock|lesser|secrets|mapkey|enc'
def spread(h2, rest):
    """One ## chapter, as build_prototype.py lays it out."""
    m = re.search(r'<!-- opener: (\S+)(?: (\S+))? -->', rest)
    pos = f' style="object-position: center {m.group(2)}"' if m and m.group(2) else ''
    opener = f'<figure class="opener"><img src="img/{m.group(1)}"{pos}></figure>' if m else ''
    for h3, img in re.findall(r'<!-- spot: (\S+) (\S+) -->', rest):
        if h3 == 'end':
            rest = re.sub(r'(\s*(<div class="ledger">.*?</div>\s*)?)$', f'<figure class="spot"><img src="img/{img}"></figure>\\1', rest, count=1, flags=re.S)
        else:
            assert f'<h3 id="{h3}">' in rest, f'spot target #{h3} not found'
            rest = rest.replace(f'<h3 id="{h3}">', f'<figure class="spot"><img src="img/{img}"></figure><h3 id="{h3}">', 1)
    rest = re.sub(r'<!-- (opener|spot): .*? -->\s*', '', rest)
    rest = re.sub(r'<!--.*?-->\s*', lambda c: c.group(0) if c.group(0).startswith(('<!-- wide', '<!-- blank-page')) else '', rest, flags=re.S)
    wide = '<!-- wide -->' in rest
    rest = rest.replace('<!-- wide -->', '')
    blank = '<!-- blank-page -->' in rest
    rest = rest.replace('<!-- blank-page -->', '')
    top = ''
    m2 = re.match(r'\s*((?:<div class="(?:narrator|epigraph|sheet|clock)">.*?</div>\s*)+)', rest, flags=re.S)
    if m2:
        top, rest = m2.group(1), rest[m2.end():]
    if wide:
        body_html = top + rest
    else:
        block = r'((?:<h3[^>]*>(?:(?!</h3>).)*</h3>\s*)?(?:<div class="(?:' + BLOCKS + r')">.*?</div>\s*|<figure class="plate">.*?</figure>\s*)+)'
        parts = re.split(block, rest, flags=re.S)
        body_html = top + ''.join(
            (f'<div class="fullblock">{p}</div>' if i % 2 else (f'<div class="cols">{p}</div>' if p.strip() else ''))
            for i, p in enumerate(parts))
    out = f'<section class="chapter newpage spread">{h2}{opener}{body_html}</section>'
    if blank:
        out += '<section class="newpage blankleaf"><div class="ruled"></div></section>'
    return out

titles = {}        # chapter title (lowercase) -> id, for page references
sections, toc = [], []
for chunk in re.split(r'(?=<h2[^>]*>)', body)[1:]:
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', chunk, flags=re.S).groups()
    title, sid = text(h2), re.search(r'id="([^"]+)"', h2).group(1)
    titles[title.lower()] = sid
    nar = re.search(r'<div class="narrator">\s*<p>(.*?)</p>', rest, flags=re.S)
    who = f'<span class="toc-who">{re.sub(r"<[^>]+>", "", nar.group(1)).strip()}</span>' if nar else ''
    subs = ''
    if title in TOC_SUBS:
        subs = '<ul>' + ''.join(f'<li><a href="#{a}">{smarten(text(t))}</a></li>' for a, t in re.findall(r'<h3 id="([^"]+)">(.*?)</h3>', rest)) + '</ul>'
    toc.append(f'<li><a href="#{sid}">{smarten(title)}</a>{who}{subs}</li>')
    sections.append(spread(h2, rest))

# page references: explicit [links], and italic text that is exactly a chapter title
def xrefs(h):
    sid = re.search(r'<h2 id="([^"]+)"', h)
    own = sid.group(1) if sid else None
    h = re.sub(r'<a href="#', '<a class="xref" href="#', h)
    quoted = [m.span() for m in re.finditer(r'<div class="(?:narrator|epigraph)">.*?</div>', h, flags=re.S)]
    def link(m):
        t = text(m.group(1)).lower()
        target = titles.get(t)
        if not target or target == own or any(a <= m.start() < b for a, b in quoted):
            return m.group(0)
        before = h[:m.start()]
        if before.rfind('<a ') > before.rfind('</a>'):
            return m.group(0)
        return f'<a class="xref" href="#{target}">{m.group(0)}</a>'
    return re.sub(r'<em>((?:(?!</em>).)+)</em>', link, h)
sections = [xrefs(s) if 'class="chapter' in s else s for s in sections]

def inparen(h):
    """A page reference already inside parentheses reads ", p. N", not "(p. N)" nested in them."""
    out, last = [], 0
    for m in re.finditer(r'<a class="xref"', h):
        start = max(h.rfind(t, 0, m.start()) for t in ('<p', '<li', '<td', '<th', '<h'))
        before = text(h[start:m.start()])
        if before.count('(') > before.count(')'):
            out.append(h[last:m.start()] + '<a class="xref inparen"')
            last = m.end()
    return ''.join(out) + h[last:]
sections = [inparen(s) for s in sections]

# ---- the index (index.md) ----
def read_index(path='index.md'):
    entries = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        f = [x.strip() for x in line.split('|')] + ['', '', '']
        term, names, gloss, home = f[0], f[1], f[2], f[3]
        if names == '-' or (not names and gloss.startswith('See ')):
            names = []
        else:
            names = [n.strip() for n in names.split(';') if n.strip()] if names else [term]
        entries.append({'term': term, 'names': names, 'gloss': gloss, 'home': home})
    return entries
ENTRIES = read_index()
PATTERNS = [(k, re.compile(r'(?<![\w-])' + re.escape(n).replace(r'\ ', r'\s+') + r'(?![\w-])'))
            for k, e in enumerate(ENTRIES) for n in e['names']]
HEADS = {text(t).lower(): i for i, t in re.findall(r'<h[234] id="([^"]+)">(.*?)</h[234]>', ''.join(sections))}
for e in ENTRIES:
    assert not e['home'] or e['home'].lower() in HEADS, ('index: no heading', e['home'])

BLOCK = re.compile(r'<(p|li|td|th|h[1-4]|figcaption|caption)\b([^>]*)>')
mentions = {}
def anchor_terms(h, sidx):
    """Give every text block an id and note which index entries it mentions."""
    parts = re.split(r'(<[^>]+>)', h)
    current, n = None, 0
    for j, part in enumerate(parts):
        if j % 2:
            m = BLOCK.match(part)
            if m:
                ident = re.search(r'\bid="([^"]+)"', m.group(2))
                if ident:
                    current = ident.group(1)
                else:
                    n += 1
                    current = f'ixb-{sidx}-{n}'
                    parts[j] = f'<{m.group(1)} id="{current}"{m.group(2)}>'
            continue
        if current and part.strip():
            flat = plain(part)
            hits = {k for k, pat in PATTERNS if pat.search(flat)}
            if hits:
                mentions.setdefault(current, set()).update(hits)
    return ''.join(parts)
sections = [anchor_terms(s, i) if 'class="chapter' in s else s for i, s in enumerate(sections)]

def page_ranges(pages):
    pages, out = sorted(set(pages)), []
    for p in pages:
        if out and p == out[-1][1] + 1:
            out[-1][1] = p
        else:
            out.append([p, p])
    return out

def index_html(found, heads):
    groups = {}
    for k, e in enumerate(ENTRIES):
        home = heads.get(HEADS.get(e['home'].lower(), ''))
        pages = set(found.get(k, set()))
        if home:
            pages.add(home)
        if e['names'] and not pages:
            print('index: no pages for', e['term'])
        pg = []
        for a, b in page_ranges(pages):
            t = f'{a}' if a == b else f'{a}–{b}'
            pg.append(f'<b>{t}</b>' if home and a <= home <= b else t)
        key = re.sub(r'^(The |the )', '', e['term'])
        key = unicodedata.normalize('NFKD', key).encode('ascii', 'ignore').decode()
        groups.setdefault(key[0].upper(), []).append((key.lower(), e, ', '.join(pg)))
    out = ''
    for letter in sorted(groups):
        out += f'<h3 class="ix-letter">{letter}</h3>'
        for _, e, pg in sorted(groups[letter], key=lambda x: x[0]):
            gloss = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', e['gloss'])
            pages = f' <span class="ix-pages">{pg}</span>' if pg else ''
            out += f'<p class="ix-entry"><span class="ix-term">{smarten(e["term"])}.</span> {smarten(gloss)}{pages}</p>'
    return out

toc.append('<li><a href="#index">Index</a></li>')
css = open('style.css', encoding='utf-8').read()
def document(index_body):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{BOOK['title']}</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">{BOOK['cover_series']}</div>
    <div class="subtitle">{BOOK['cover_subtitle']}</div>
    <div class="bottom">
      <div class="tagline">{BOOK['cover_tagline']}</div>
      <div class="blurb">{BOOK['cover_blurb']}</div>
      <div class="rules">Rules: Old School Renaissance compatible</div>
    </div>
  </div>
</section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{''.join(toc)}</ul></section>
{''.join(sections)}
<section class="chapter newpage index"><h2 id="index">Index</h2>
<p class="ix-intro">{BOOK['index_intro']}</p>
<div class="ix-cols">{index_body}</div></section>
</body></html>'''

# pass 1: lay the book out and see which page every mentioning block and heading starts on
pages = HTML(string=document(''), base_url='.').render().pages
found, heads = {}, {}
for n, page in enumerate(pages, 1):
    for name in page.anchors:
        for k in mentions.get(name, ()):
            found.setdefault(k, set()).add(n)
        heads.setdefault(name, n)
# pass 2: the same book, with the index filled in (it comes last, so no earlier page moves)
doc = document(index_html(found, heads))
open('dm.html', 'w', encoding='utf-8').write(doc)
HTML(string=doc, base_url='.').write_pdf(BOOK['pdf'])
print('ok', BOOK['pdf'])
