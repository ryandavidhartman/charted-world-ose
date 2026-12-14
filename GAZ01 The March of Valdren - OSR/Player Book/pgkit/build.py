"""Build The March of Valdren — Player's Guide PDF (the GAZ00 Player's Guide build, with the
book-specific settings gathered in BOOK below).
Usage: python3 build.py            Needs: pip install weasyprint markdown
"""
import re, os, unicodedata, markdown
from weasyprint import HTML

BOOK = {
    'title': 'The March of Valdren — Player’s Guide',
    'pdf': 'The_March_of_Valdren_Players_Guide.pdf',
    'cover_series': 'The March of Valdren',
    'cover_subtitle': 'Player’s Guide',
    'cover_tagline': 'A Gazetteer of the Charted World',
    'cover_blurb': 'The March of Valdren as its people know it, in the year 1000 AC.',
    'map_after': 'Welcome to the March',             # the map page follows this chapter
    'map_caption': 'The March of Valdren and its neighbors, 1000 AC.',
    'detail_map_after': 'The land',                  # the full-page detailed map (turned sideways) follows this chapter
    'plans_after': 'Towns and baronies',             # the town plans' page follows this chapter
    'plans_caption': 'Glasshaven, with Kestrel and Tairsey below.',
    'detail_map_caption': 'The March of Valdren in detail. Turn the book to read it.',
    'same_page': (),                                 # chapters that follow on without a page break
    'toc_subs': ('Towns and baronies', 'The gods of Valdren', 'Making a Valdrenese character'),
    'spots_h3': {'The masters who left': 'pg12_spot_sabuti', 'The gnomes of Brasshollow': 'pg13_spot_brasshollow',
                 'Other gods, spirits and the dead': 'pg14_spot_good_neighbors', 'The ruins': 'pg15_spot_varkoszy',
                 'Glasshaven': 'pg16_spot_peace_tied', "The Duke's Law": 'pg17_spot_chain_gang', 'Customs': 'pg18_spot_handfasting'},                                  # '### heading text': 'image name'
    'spots_h2': {},                                  # '## chapter title': 'image name'
    'openers': {'Welcome to the March': 'pg01_opener_welcome', 'The Song of the Hound': 'pg02_opener_ford', 'History as the Valdrenese tell it': 'pg03_opener_landing', 'The peoples of Valdren': 'pg04_opener_caravan', 'The gods of Valdren': 'pg05_opener_funeral', 'The land': 'pg06_opener_milestone', 'Towns and baronies': 'pg07_opener_glasshaven', 'Government, law and money': 'pg08_opener_opencourt', 'The calendar, festivals and customs': 'pg09_opener_fordday', 'Making a Valdrenese character': 'pg10_opener_unsung', 'Common knowledge and rumors': 'pg11_opener_quay'},                                   # '## chapter title': 'image name'
    'sheet_chapter': None,                           # a chapter laid out as a one-page sheet
    'index_intro': 'The places, peoples, gods, figures and events of this book, with a word on each. Bold page numbers mark the section chiefly about the entry.',
}

md = open('pg.md', encoding='utf-8').read()
# drop the doc title and byline/date line
md = re.sub(r'\A# [^\n]*\n\n[^\n]*\n', '', md)
# drop any image the doc export carries (the map is placed by this script)
md = re.sub(r'^(!\[[^\]]*\]\([^)]*\)|&#91;image:[^\n]*)\s*$', '', md, flags=re.M)
from markdown.extensions.toc import TocExtension
def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', TocExtension(slugify=slug)])
# in-book cross-references get a page number
body = re.sub(r'<a href="#([^"]+)">', r'<a class="xref" href="#\1">', body)
# a bold caption paragraph directly above a table becomes the table's caption (keeps them together)
body = re.sub(r'<p>(<strong>[^<]{1,60}</strong>[^<]{0,80})</p>\s*<table>', r'<table><caption>\1</caption>', body)
# the map link goes to the map page itself
body = body.replace('<h3 id="the-map">', '<h3 id="the-map-note">')
# wide tables: 4+ columns, or long-text tables, span both columns
WIDE_AFTER = ('The secrets register',)
def widen(m):
    t = m.group(0)
    ncol = len(re.findall(r'<th[ >]', t.split('</tr>')[0]))
    rows = [re.findall(r'<td>(.*?)</td>', r, flags=re.S) for r in t.split('</tr>')[1:]]
    rows = [r for r in rows if len(r) == ncol]
    longest = max((sum(len(r[k]) for r in rows) / max(1, len(rows)) for k in range(ncol)), default=0)
    cls = 'wide' if ncol >= 3 else ''
    return t.replace('<table>', f'<table class="{cls}">', 1)
body = re.sub(r'<table>.*?</table>', widen, body, flags=re.S)
# short tables (not the history) are kept whole
def keep(m):
    t = m.group(0)
    first = re.search(r'<th(?:\s[^>]*)?>(.*?)</th>', t, flags=re.S)
    if not first or not re.fullmatch(r'd\d+|Homeland|Class or race|Item', first.group(1).strip()): return t
    if t.count('<tr') > 13: return t                  # long dice tables may break across columns
    t = re.sub(r'<table class="([^"]*)">', lambda k: f'<table class="{(k.group(1) + " keep").strip()}">', t, 1)
    cap = re.search(r'<caption>(.*?)</caption>', t, flags=re.S)
    if cap:
        t = t.replace(cap.group(0), '', 1)
        if 'wide' in t.split('>')[0]:
            return f'<p class="cap">{cap.group(1)}</p>{t}'
        return f'<div class="tw"><p class="cap">{cap.group(1)}</p>{t}</div>'
    return t
body = re.sub(r'<table class="[^"]*">.*?</table>', keep, body, flags=re.S)

# map_note.md, if present, is a short text under the overview map (the neighbors, in GAZ01)
MAP_NOTE = (markdown.markdown(open('map_note.md', encoding='utf-8').read(), extensions=['attr_list'])
            if os.path.exists('map_note.md') else '')
MAP = ('<section class="mappage" id="the-map"><figure><img src="img/map.jpg">'
       f'<figcaption>{BOOK["map_caption"]}</figcaption>'
       '</figure>' + (f'<div class="mapnote">{MAP_NOTE}</div>' if MAP_NOTE else '') + '</section>')
SAME_PAGE = BOOK['same_page']

# art: spots before an h3, spots at the start of a chapter, openers under a chapter title
SPOTS_H3, SPOTS_H2, OPENERS = BOOK['spots_h3'], BOOK['spots_h2'], BOOK['openers']
def fig(cls, f): return f'<figure class="{cls}"><img src="img/{f}.jpg"></figure>' if os.path.exists(f'img/{f}.jpg') else ''
for h, f in SPOTS_H3.items():
    # h3 tags carry an id from the toc extension, so match on the heading text
    m = re.search(r'<h3[^>]*>' + re.escape(h) + '</h3>', body)
    assert m, h
    body = body[:m.start()] + fig('spot', f) + body[m.start():]

TOC_SUBS = BOOK['toc_subs']
chunks = re.split(r'(<h2[^>]*>.*?</h2>)', body)
chapters, toc = [], []
for i in range(1, len(chunks), 2):
    title = re.sub(r'<[^>]+>', '', chunks[i])
    cid = re.search(r'id="([^"]+)"', chunks[i]).group(1)
    subs = ''
    if title in TOC_SUBS:
        subs = '<ul>' + ''.join(f'<li><a href="#{a}">{re.sub(r"<[^>]+>", "", t)}</a></li>' for a, t in re.findall(r'<h3 id="([^"]+)">(.*?)</h3>', chunks[i+1])) + '</ul>'
    toc.append(f'<li><a href="#{cid}">{title}</a>{subs}</li>')
    inner = re.sub(r'((?:<h3[^>]*>(?:(?!</h3>).)*</h3>\s*)?(?:<p[^>]*>(?:(?!</p>|<table).){0,700}</p>\s*)?<table class="wide[^"]*">.*?</table>)', lambda m: '</div><div class="block' + (' keepblock' if 'keep' in re.search(r'<table class="([^"]*)"', m.group(1)).group(1) else '') + '">' + m.group(1) + '</div><div class="cols">', chunks[i+1], flags=re.S)
    if title == BOOK['sheet_chapter']:
        inner = '</div><div class="sheet">' + re.sub(r'</?div[^>]*>', '', inner) + '</div><div class="cols">'
    inner = inner.replace('<div class="cols"></div>', '')
    brk = '' if title in SAME_PAGE else ' newpage'
    top = fig('opener', OPENERS[title]) if title in OPENERS else ''
    first = fig('spot', SPOTS_H2[title]) if title in SPOTS_H2 else ''
    # an epigraph right after the ## goes under the opener, above any spot (as in the GM's Book)
    ep = re.match(r'\s*(<div class="epigraph">.*?</div>)', inner, flags=re.S)
    if ep:
        top, inner = top + ep.group(1), inner[ep.end():]
    chapters.append(f'<section class="chapter{brk}"><h2 id="{cid}">{title}</h2>{top}<div class="cols">{first}{inner}</div></section>')
    if title == BOOK['map_after'] and os.path.exists('img/map.jpg'):
        chapters.append(MAP)
    if title == BOOK.get('plans_after') and os.path.exists('img/plan_glasshaven.jpg'):
        chapters.append('<section class="mappage planspage" id="the-town-plans"><figure>'
                        '<img class="plan-big" src="img/plan_glasshaven.jpg"><div class="plan-row">'
                        '<img src="img/plan_kestrel.jpg"><img src="img/plan_tairsey.jpg"></div>'
                        f'<figcaption>{BOOK["plans_caption"]}</figcaption></figure></section>')
    if title == BOOK.get('detail_map_after') and os.path.exists('img/map_detail.jpg'):
        chapters.append('<section class="mappage detailmap" id="the-detail-map"><figure><img src="img/map_detail.jpg">'
                        f'<figcaption>{BOOK["detail_map_caption"]}</figcaption></figure></section>')

# ---- the index (index.md): a glossed index of what a traveler knows, with pages ----
def read_index(path='index.md'):
    entries = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        f = [x.strip() for x in line.split('|')] + ['']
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
# every ## and ### heading, by its text, so an entry's home can name one
HEADS = {re.sub(r'<[^>]+>', '', t).lower(): i for i, t in re.findall(r'<h[23] id="([^"]+)">(.*?)</h[23]>', ''.join(chapters))}
for e in ENTRIES:
    assert not e['home'] or e['home'].lower() in HEADS, ('index: no heading', e['home'])

BLOCK = re.compile(r'<(p|li|td|th|h[1-4]|figcaption|caption)\b([^>]*)>')
mentions = {}      # block id -> the index entries its text mentions
def anchor_terms(html, sidx):
    """Give every text block an id and note which index entries it mentions. (Ids, not
    inserted anchors: an extra inline element can shift line breaks, an id cannot.)"""
    parts = re.split(r'(<[^>]+>)', html)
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
            hits = {k for k, pat in PATTERNS if pat.search(part)}
            if hits:
                mentions.setdefault(current, set()).update(hits)
    return ''.join(parts)
chapters = [anchor_terms(c, i) if 'class="chapter' in c else c for i, c in enumerate(chapters)]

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
        if home:  # the heading chiefly about the entry is always listed
            pages.add(home)
        if e['names'] and not pages:
            print('index: no pages for', e['term'])
        pg = []
        for a, b in page_ranges(pages):
            t = f'{a}' if a == b else f'{a}–{b}'
            pg.append(f'<b>{t}</b>' if home and a <= home <= b else t)
        key = re.sub(r'^(The |the )', '', e['term'])
        key = unicodedata.normalize('NFKD', key).encode('ascii', 'ignore').decode()  # Ülgen files under U
        groups.setdefault(key[0].upper(), []).append((key.lower(), e, ', '.join(pg)))
    body = ''
    for letter in sorted(groups):
        body += f'<h3 class="ix-letter">{letter}</h3>'
        for _, e, pg in sorted(groups[letter], key=lambda x: x[0]):
            gloss = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', e['gloss'])
            pages = f' <span class="ix-pages">{pg}</span>' if pg else ''
            body += f'<p class="ix-entry"><span class="ix-term">{e["term"]}.</span> {gloss}{pages}</p>'
    return body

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
{''.join(chapters)}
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
open('pg.html', 'w', encoding='utf-8').write(doc)
HTML(string=doc, base_url='.').write_pdf(BOOK['pdf'])
print('ok')
