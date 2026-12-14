"""Build The Charted World — DM's Book PDF (the reworked book, NEXT_STEPS item 8).
Usage: python3 build.py  ->  The_Charted_World_DMs_Book.pdf  (copy it up to ../ to ship)
Needs: pip install weasyprint markdown

Sources, in order: front.md, part1.md ... part7.md, appendices.md. Each ## heading
is a spread and starts a new page. The voice boxes are <div class="..." markdown="1">
blocks (md_in_html), attribution lines {: .attr }. Markers, right after a ##:
<!-- opener: dm02_opener_ysmorath.jpg -->  under the title (add top/bottom/30% to move the crop)
<!-- spot: a-journal-from-brinehold dm05_spot_sleeper.jpg -->  before that ### id ('end': after the last text; 'foot': large, centred below the ledger strip, to fill a spread's thin last page)
<!-- where: 840,520 500 BC -->  after the opener: the "where and when" cartouche (x,y on the map, see make_locators.py; "-" for a date only)
<!-- wide -->        anywhere in a spread: no columns (a rules-text page or a wide table)
<!-- blank-page -->  anywhere in a spread: after it, a page left blank but for one ruled line
<!-- letterpage --> ... <!-- /letterpage -->  a letter set on a page of its own after the spread
<!-- plate: dm110_plate_x.jpg -->  anywhere in a spread: a full-page ink drawing on the page after (several: one page each, in order)
  it (fills the page a spread of odd length leaves; skipped until img/ has the file)
<!-- plate-before: dm160_x.png -->  the same, on a page before the spread (two after a Part's title page lie facing)
Facing pages: every spread but the first starts on a left-hand page, so it lies open
across two; the build adds a plain page where a Part runs odd. Each Part opens with a
two-page divider (PARTS below): its painting on the left (used if img/ has it), and a
title page listing the Part's spreads on the right.
Italic text that exactly matches a spread title becomes a page reference, "(p. N)",
except inside quoted voices, letters and epigraphs, which speak in-world.
For a single file or a few, build_prototype.py is quicker.
"""
import os, re, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

FRONT = 'front.md'
PARTS = [  # file, number, title, subtitle, divider art
    ('part1.md', 'I', 'The World Beyond the World', 'The Maker, the Unmade, and the gods that prayer made', 'dm104_divider_beyond'),
    ('part2.md', 'II', 'The Ages', 'The history of the world, told once, from Ys-Morath to the year of the thousand', 'dm105_divider_ages'),
    ('part3.md', 'III', 'The Lands', 'Every nation of the Charted World in 1000 AC', 'map'),   # the map is Part III's painting
    ('part4.md', 'IV', 'Relics and Lost Places', 'What the ages left behind, and where it lies', 'dm106_divider_relics'),
    ('part5.md', 'V', 'Mysteries', 'Questions without answers, and answers for the referee', 'dm107_divider_mysteries'),
    ('part6.md', 'VI', 'For the Referee', 'The secrets register, the rumors, the year month by month, and who is who', 'dm108_divider_referee'),
    ('part7.md', 'VII', 'Rules', 'The gods by region and the house rules of the Charted World', 'dm109_divider_rules'),
]
BACK = 'appendices.md'
# Thumb tabs (NEXT_STEPS item 16.1): a colored band on each page's outer edge, one slot
# per Part from top to bottom, so a closed book shows where each Part lies. key, label, color
TABS = [('pI', 'I', '#2e3a66'), ('pII', 'II', '#8b1a1a'), ('pIII', 'III', '#3d6640'),
        ('pIV', 'IV', '#8a6420'), ('pV', 'V', '#5a3768'), ('pVI', 'VI', '#24595f'),
        ('pVII', 'VII', '#6b4a2f'), ('pA', 'A', '#4b5563'), ('pIx', 'Ix', '#1c1712')]
TAB_TOP, TAB_STEP, TAB_H, TAB_W = 0.12, 1.02, 0.9, 0.3   # inches, inside the page's top margin edge
NOHEAD = '@top-left { content: none } @top-right { content: none } @bottom-left { content: none }'
KIND_HEAD = {'': '', 'plate': NOHEAD, 'dvtitle': NOHEAD, 'blankleaf': NOHEAD + ' @bottom-center { content: none }'}
def tabs_css():
    out = ''
    for slot, (key, label, color) in enumerate(TABS):
        box = (f'content: "{label}"; height: {TAB_H}in; margin-top: {TAB_TOP + slot * TAB_STEP:.2f}in; '
               f'background: {color}; color: #fbf1df; font-family: "Uncial", "EBG"; font-size: 9pt; '
               'text-align: center; vertical-align: middle;')
        for kind, head in KIND_HEAD.items():
            name = key + (f'-{kind}' if kind else '')
            if head:
                out += f'@page {name} {{ {head} }}\n'
            if kind == 'dvtitle':   # the Part's painting, washed back (make_dvbg.py), behind its contents
                art = next((p[4] for p in PARTS if 'p' + p[1] == key), None)
                if art and os.path.exists(f'img/dvbg_{art}.jpg'):
                    out += f'@page {name} {{ background: #fbf6ea url(img/dvbg_{art}.jpg) -0.7in -0.85in / 8.5in 11in no-repeat; }}\n'
            out += f'@page {name}:left {{ @left-top {{ {box} margin-right: {0.7 - TAB_W:.2f}in; }} }}\n'
            out += f'@page {name}:right {{ @right-top {{ {box} margin-left: {0.7 - TAB_W:.2f}in; }} }}\n'
        out += f'tr.rp.{key} td:first-child {{ border-left: 4pt solid {color}; }}\n'
        out += f'li.toc-part.{key} > a::before, li.toc-part.{key} > span::before {{ background: {color}; }}\n'
    return out
def tab(html, key):
    """Put a Part's pages on its named pages (spreads, plates, title page, blank leaf)."""
    if not key:
        return html
    def name(m):
        cls = m.group(1).split()
        kind = next((k for k in ('plate', 'dvtitle', 'blankleaf') if k in cls), '' if 'chapter' in cls else None)
        if kind is None:
            return m.group(0)
        return f'<section class="{m.group(1)}" style="page: {key}{"-" + kind if kind else ""}"'
    return re.sub(r'<section class="([^"]+)"', name, html)
MAP = ('<section class="mappage divider-map" id="part-{num}"><figure><img src="img/map_framed.jpg">'
       '<figcaption>The Charted World, 1000 AC.</figcaption></figure></section>')

# The map spread (16.9): make_map_spread.py draws the two pages; the finder sits on the right
NATIONS = [  # region, then (sigil, name, the h3 id of its entry in Part III)
    ('The Southern Coast', [('valdren', 'The March of Valdren', 'the-march-of-valdren'), ('hollows', 'The Five Hollows', 'the-five-hollows'),
                            ('corallis', 'Kingdom of Corallis', 'corallis'), ('saltmere', 'Saltmere Compact', 'saltmere')]),
    ('The Heartlands', [('callowmere', 'Republic of Callowmere', 'callowmere'), ('sylvaine', 'Elves of Sylvaine', 'sylvaine'),
                        ('tavoruk', 'The Clans of Tavoruk', 'the-clans-of-tavoruk'), ('qasirah', 'Emirates of Qasirah', 'qasirah')]),
    ('The Broken Middle', [('reach', 'The Shattered Reach', 'the-shattered-reach'), ('umbreth', 'The Shadow Elves', 'the-shadow-elves'),
                           ('veyrecourt', 'Principalities of Veyrecourt', 'veyrecourt'), ('torghul', 'Torghul Khanate', 'the-torghul-khanate')]),
    ('The North', [('deepcairn', 'Dwarves of Deepcairn', 'deepcairn'), ('fjordlands', 'The Fjordlands', 'the-fjordlands'),
                   ('skaldmark', 'The Skaldmark Freeholds', 'the-skaldmark-freeholds')]),
    ('The Empires of the East', [('aurelion', 'Empire of Aurelion', 'aurelion'), ('caelanthe', 'Empire of Caelanthe', 'caelanthe'),
                                 ('amaret', 'Amaret', 'amaret')]),
    ("Beyond the Map's Edge", [('kesaria', 'Kesaria', 'kesaria'), ('kharesh', 'Kharesh', 'kharesh'), ('mistveil', 'The Mistveil Isles', 'the-mistveil-isles')]),
]
def _sigil(key):
    import glob
    return os.path.basename(glob.glob(f'img/dm1[0-9][0-9]_sigil_{key}.png')[0])
MAPSPREAD = ('<section class="mapspread msleft"></section><section class="mapspread msright"><div class="finder">'
             '<div class="fd-title">The Nations</div><div class="fd-sub">The Charted World, 1000 AC</div>'
             + ''.join(f'<div class="fd-region">{region}</div>' + ''.join(
                 f'<a class="fd" href="#{sid}"><img src="img/{_sigil(k)}">{name}</a>' for k, name, sid in rows)
                 for region, rows in NATIONS) + '</div></section>')

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

import html as _html
def plain(t):
    """Entities decoded and curly quotes made straight, for comparing text with the sources."""
    t = _html.unescape(t)
    return t.replace('\u2019', "'").replace('\u2018', "'").replace('\u201c', '"').replace('\u201d', '"')

def smarten(t):
    """Typographic quotes for text that skips the markdown pass (contents, index)."""
    t = re.sub(r'"(?=\w)', '\u201c', t).replace('"', '\u201d')
    return re.sub(r"(?<=\w)'|'(?=\w)", '\u2019', t)

def text(html):
    return plain(re.sub(r'<[^>]+>', '', html)).strip()

def first_h2(path):
    return re.search(r'^## (.+)$', open(path, encoding='utf-8').read(), flags=re.M).group(1).strip()

# one markdown pass over the whole book, so every id is unique
files = [FRONT] + [p[0] for p in PARTS] + [BACK]
md = '\n\n'.join(open(f, encoding='utf-8').read() for f in files)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', 'smarty', TocExtension(slugify=lambda v, sep='-': slug(plain(v), sep))])
part_at = {first_h2(p[0]): p for p in PARTS}       # a Part's divider goes before its first spread
back_at = first_h2(BACK)

ERAS = [  # Appendix A's ages, for the Part II timeline ribbon (16.6)
    (-4000, -3000, 'the godless age'), (-3000, -2000, 'the War of the Gods'), (-2000, -500, 'the age of Nekhara'),
    (-500, 0, 'to the Crowning'), (0, 500, 'kings and colonies'), (500, 900, 'nations'), (900, 1000, '')]
T0, T1 = -4000, 1000

def years(text):
    """A cartouche's date as a span of years (BC negative): '4000\u20133000 BC', 'about 800 BC', '0 AC'."""
    m = re.search(r'(\d+)(?:\u2013(\d+))? (BC|AC)', text)
    sign = -1 if m.group(3) == 'BC' else 1
    a = sign * int(m.group(1))
    b = sign * int(m.group(2)) if m.group(2) else a
    return min(a, b), max(a, b)

def ribbon(date):
    """The timeline ribbon over the foot of a Part II opener: the ages to scale, this story marked."""
    pc = lambda y: 100 * (max(T0, min(T1, y)) - T0) / (T1 - T0)
    segs = ''.join(f'<span class="era{k % 2}" style="left:{pc(a):.2f}%;width:{pc(b) - pc(a):.2f}%">{name}</span>'
                   for k, (a, b, name) in enumerate(ERAS))
    a, b = years(date)
    w = max(pc(b) - pc(a), 0.9)
    mark = f'<span class="mark" style="left:{pc(a) + (pc(b) - pc(a)) / 2 - w / 2:.2f}%;width:{w:.2f}%"></span>'
    return f'<div class="ribbon">{segs}{mark}</div>'

def spread(h2, rest, facing=True, timeline=False):
    """One ## spread, as build_prototype.py lays it out; facing: starts on a left-hand page."""
    m = re.search(r'<!-- opener: (\S+)(?: (\S+))? -->', rest)
    pos = f' style="object-position: center {m.group(2)}"' if m and m.group(2) else ''
    wm = re.search(r'<!-- where(-right)?: (\S+) (.*?) -->', rest)
    where = ''
    if wm:  # the "where and when" cartouche over the opener's corner (make_locators.py)
        sid = re.search(r'id="([^"]+)"', h2).group(1)
        loc = f'<img src="img/loc_{sid}.jpg">' if wm.group(2) != '-' else ''
        where = f'<div class="where{" right" if wm.group(1) else ""}{"" if loc else " dateonly"}">{loc}<span>{wm.group(3)}</span></div>'
    rib = ribbon(wm.group(3)) if timeline and wm and re.search(r'\d+(?:\u2013\d+)? (BC|AC)', wm.group(3)) else ''
    opener = f'<figure class="opener{" ribboned" if rib else ""}"><img src="img/{m.group(1)}"{pos}>{where}{rib}</figure>' if m else ''
    foot = ''.join(f'<figure class="spot foot"><img src="img/{img}"></figure>'
                   for img in re.findall(r'<!-- spot: foot (\S+) -->', rest))
    for h3, img in re.findall(r'<!-- spot: (\S+) (\S+) -->', rest):
        if h3 == 'foot':
            continue
        if h3 == 'end':
            rest = re.sub(r'(\s*(<div class="ledger">.*?</div>\s*)?)$', f'<figure class="spot"><img src="img/{img}"></figure>\\1', rest, count=1, flags=re.S)
        else:
            assert f'<h3 id="{h3}">' in rest, f'spot target #{h3} not found'
            rest = rest.replace(f'<h3 id="{h3}">', f'<figure class="spot"><img src="img/{img}"></figure><h3 id="{h3}">', 1)
    rest = re.sub(r'<!-- (opener|spot|where|where-right): .*? -->\s*', '', rest)
    # the ledger strip closes the spread below both columns (column-span trips WeasyPrint)
    ledger = re.search(r'<div class="ledger">.*?</div>\s*$', rest, flags=re.S)
    strip = ledger.group(0) if ledger else ''
    rest = rest[:ledger.start()] if ledger else rest
    wide = '<!-- wide -->' in rest
    blank = '<!-- blank-page -->' in rest
    letterpages = re.findall(r'<!-- letterpage -->(.*?)<!-- /letterpage -->', rest, flags=re.S)
    rest = re.sub(r'<!-- letterpage -->.*?<!-- /letterpage -->', '', rest, flags=re.S)
    plates = re.findall(r'<!-- plate: (\S+) -->', rest)
    rest = re.sub(r'<!-- plate: \S+ -->', '', rest)
    before = re.findall(r'<!-- plate-before: (\S+) -->', rest)
    rest = re.sub(r'<!-- plate-before: \S+ -->', '', rest)
    mapspread = '<!-- map-spread -->' in rest
    rest = rest.replace('<!-- map-spread -->', '')
    rest = rest.replace('<!-- wide -->', '').replace('<!-- blank-page -->', '')
    inner = rest if wide else f'<div class="cols">{rest}</div>'
    out = ''.join(f'<section class="plate"><img src="img/{p}"></section>' for p in before if os.path.exists(f'img/{p}'))
    out += f'<section class="chapter newpage spread{" facing" if facing else ""}">{h2}{opener}{inner}{strip}{foot}</section>'
    for plate in plates:  # each a page of its own, in the order given
        if os.path.exists(f'img/{plate}'):
            out += f'<section class="plate"><img src="img/{plate}"></section>'
    for lp in letterpages:  # a letter given a page of its own (16.9), after the spread
        out += f'<section class="plate lpage">{lp}</section>'
    if mapspread:  # the map across two pages, the nations' sigils beside it
        out += MAPSPREAD
    if blank:  # a right-hand page, like the last leaf of a book
        out += '<section class="blankleaf"><div class="ruled"></div></section>'
    return out

def divider(num, title, sub, art):
    img = f'img/{art}.jpg'
    if art == 'map':
        left = MAP.replace('{num}', slug(num))
    bg = f' style="background-image: url({img})"' if os.path.exists(img) else ''
    # the painting on a left-hand page; facing it, the Part's title page listing its spreads
    if art != 'map':
        # until the painting exists, a dark page carries the title in a band
        band = '' if bg else (f'<div class="dv-band"><div class="dv-num">Part {num}</div>'
                              f'<div class="dv-title">{title}</div><div class="dv-sub">{sub}</div></div>')
        left = f'<section class="divider" id="part-{slug(num)}"{bg}>{band}</section>'
    return (left + f'<section class="dvtitle"><div class="dv-panel"><div class="dv-roman">{num}</div>'
            f'<div class="dv-num">Part {num}</div><h1 class="dv-title">{title}</h1>'
            f'<div class="dv-sub">{sub}</div><ul class="dv-list">@@LIST-{num}@@</ul></div></section>')

titles = {}        # spread title (lowercase) -> id, for page references
part_of = {}       # spread id -> its Part's tab key, for the rumors' Part bars
sections, toc = [], []
part_toc = None
part_lists = {}    # Part number -> its spreads, for the divider's title page
tab_key = None     # the thumb tab the current section's pages carry
for chunk in re.split(r'(?=<h2[^>]*>)', body)[1:]:
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', chunk, flags=re.S).groups()
    title, sid = text(h2), re.search(r'id="([^"]+)"', h2).group(1)
    titles[title.lower()] = sid
    if title in part_at:
        _, num, ptitle, sub, art = part_at[title]
        sections.append(divider(num, ptitle, sub, art))
        part_toc = []
        part_lists[num] = part_toc
        tab_key = f'p{num}'
        sections[-1] = tab(sections[-1], tab_key)
        toc.append((f'<li class="toc-part {tab_key}"><a href="#part-{slug(num)}">Part {num}: {ptitle}</a>', part_toc))
    elif title == back_at:
        part_toc = []
        tab_key = 'pA'
        toc.append(('<li class="toc-part pA"><span>Appendices</span>', part_toc))
    part_of[sid] = tab_key
    wd = re.search(r'<!-- where(?:-right)?: \S+ (.*?) -->', rest)   # its cartouche date, for the Part's title page
    date = f'<span class="dv-date">{wd.group(1) if wd else ""}</span>'
    entry = f'<li>{date}<a href="#{sid}">{smarten(title)}</a></li>'
    if part_toc is None:
        toc.append((f'<li class="toc-front"><a href="#{sid}">{smarten(title)}</a>', None))
    else:
        part_toc.append(entry)
    sections.append(tab(spread(h2, rest, facing=bool(sections), timeline=(tab_key == 'pII')), tab_key))

# page references: explicit [links], and italic text that is exactly a spread title
def xrefs(html):
    sid = re.search(r'<h2 id="([^"]+)"', html)
    own = sid.group(1) if sid else None
    html = re.sub(r'<a href="#', '<a class="xref" href="#', html)
    # quoted voices speak in-world: no page numbers inside them
    quoted = [m.span() for m in re.finditer(r'<div class="(?:voice|letter|epigraph)">.*?</div>', html, flags=re.S)]
    def link(m):
        t = text(m.group(1)).lower()
        target = titles.get(t)
        if not target or target == own or any(a <= m.start() < b for a, b in quoted):
            return m.group(0)
        before = html[:m.start()]
        if before.rfind('<a ') > before.rfind('</a>'):   # already inside a link
            return m.group(0)
        return f'<a class="xref" href="#{target}">{m.group(0)}</a>'
    return re.sub(r'<em>((?:(?!</em>).)+)</em>', link, html)
sections = [xrefs(s) if 'class="chapter' in s else s for s in sections]

# a page reference already inside parentheses reads ", p. N", not "(p. N)" nested in them
def inparen(html):
    out, last = [], 0
    for m in re.finditer(r'<a class="xref"', html):
        start = max(html.rfind(t, 0, m.start()) for t in ('<p', '<li', '<td', '<th', '<h'))
        before = text(html[start:m.start()])
        if before.count('(') > before.count(')'):
            out.append(html[last:m.start()] + '<a class="xref inparen"')
            last = m.end()
    return ''.join(out) + html[last:]
sections = [inparen(s) for s in sections]

# the d100 rumors (16.10): each row carries a bar in the color of the Part its See spread is in
def rumor_bars(html):
    if '<h2 id="rumors"' not in html:
        return html
    def row(m):
        t = re.search(r'href="#([^"]+)"', m.group(0))
        key = part_of.get(t.group(1)) if t else None
        return m.group(0).replace('<tr>', f'<tr class="rp {key}">', 1) if key else m.group(0)
    return re.sub(r'<tr>.*?</tr>', row, html, flags=re.S)
sections = [rumor_bars(s) for s in sections]

# Appendix B (16.10): under each era's heading, the ages to scale with this one marked, and the
# era's name in the running header, so a reader in the middle of a table knows where they are
def era_ribbons(html):
    if '<h2 id="appendix-b-the-full-timeline"' not in html:
        return html
    k = iter(range(len(ERAS)))
    def era(m):
        i = next(k)
        pc = lambda y: 100 * (y - T0) / (T1 - T0)
        segs = ''.join(f'<span class="{"on" if j == i else "off"}" style="left:{pc(a):.2f}%;width:{pc(b) - pc(a):.2f}%"></span>'
                       for j, (a, b, _) in enumerate(ERAS))
        return f'<h3 class="era"{m.group(1)}>{m.group(2)}</h3><div class="eraribbon">{segs}</div>'
    return re.sub(r'<h3([^>]*)>(.*?)</h3>', era, html, flags=re.S)
sections = [era_ribbons(s) for s in sections]

def dv_list(num):   # a Part none of whose spreads has a date lists titles only
    items = ''.join(part_lists[num])
    return items if re.search(r'class="dv-date">[^<]', items) else items.replace('<span class="dv-date"></span>', '')
sections = [re.sub(r'@@LIST-(\w+)@@', lambda m: dv_list(m.group(1)), s) for s in sections]

# ---- the index: a who's who (index.md), with every page each entry appears on ----
def read_index(path='index.md'):
    entries = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        f = [x.strip() for x in line.split('|')] + ['']
        f += ['']
        term, names, gloss, home, say = f[0], f[1], f[2], f[3], f[4]
        names = [n.strip() for n in names.split(';') if n.strip()] if names else ([] if gloss.startswith('See ') else [term])
        entries.append({'term': term, 'names': names, 'gloss': gloss, 'home': home, 'say': say})
    return entries
ENTRIES = read_index()
PATTERNS = [(k, re.compile(r'(?<![\w-])' + re.escape(n).replace(r'\ ', r'\s+') + r'(?![\w-])'))
            for k, e in enumerate(ENTRIES) for n in e['names']]

BLOCK = re.compile(r'<(p|li|td|th|h[1-4]|figcaption)\b([^>]*)>')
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

def index_html(found, spans):
    groups = {}
    for k, e in enumerate(ENTRIES):
        home = spans.get(titles.get(e['home'].lower(), ''), set())
        pages = set(found.get(k, set()))
        if home:  # the spread chiefly about the entry is always listed
            pages.add(min(home))
        if e['names'] and not pages:
            print('index: no pages for', e['term'])
        pg = []
        for a, b in page_ranges(pages):
            t = f'{a}' if a == b else f'{a}–{b}'
            pg.append(f'<b>{t}</b>' if a in home or b in home else t)
        key = re.sub(r'^(The |the )', '', e['term'])
        groups.setdefault(key[0].upper(), []).append((key.lower(), e, ', '.join(pg)))
    body = ''
    for letter in sorted(groups):
        body += f'<h3 class="ix-letter">{letter}</h3>'
        for _, e, pg in sorted(groups[letter], key=lambda x: x[0]):
            gloss = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', e['gloss'])
            pages = f' <span class="ix-pages">{pg}</span>' if pg else ''
            say = f' <span class="ix-say">({e["say"]})</span>' if e['say'] else ''
            body += f'<p class="ix-entry"><span class="ix-term">{smarten(e["term"])}{say}.</span> {smarten(gloss)}{pages}</p>'
    return body

toc.append(('<li class="toc-part pIx"><a href="#index">Index</a>', None))
toc_html = ''.join(head + (f'<ul>{"".join(subs)}</ul>' if subs else '') + '</li>' for head, subs in toc)
# The finder (16.11): questions a player asks at the table, each pointing to its spread
FINDER = [('Where do orcs come from?', 'The Children of the Slave-Pens'), ('Who were the Pale Lords?', 'The Pale Lords'),
    ('Are elves related to them?', 'The Kin Who Never Speak of It'), ('Who made the world?', 'The Silence of the Maker'),
    ('What sleeps under the world?', 'The Things That Were Never Made'), ('Where did the gods come from?', 'The Binding'),
    ('Why does my cleric lose spells abroad?', 'How a God Is Made, and How One Dies'), ('Can a hero become a god?', 'Raised by Prayer'),
    ('Who answers when I pray to the wrong god?', 'When a Prayer Reaches the Wrong Ear'), ('Where do the dead go?', 'The Council of the Dead'),
    ('Why do dragons hate us?', "The Dragons' Grudge"), ('Is the spirit of this spring real?', 'Small Gods of Springs and Doorways'),
    ('How was the Shattered Reach made?', 'The Day the Ground Opened'), ('Whom do the shadow elves pray to?', 'A God Made in the Dark'),
    ('What happened to Nekhara?', 'The Forgetting'), ('Why are clerics outlawed in Veyrecourt?', 'The War on Heresy'),
    ("What's under the northern ice?", 'What the Ice Kept'), ('What lies beyond the map?', "Beyond the Map's Edge"),
    ('Who rules where?', 'The Charted World at a Glance'), ('Who worships whom here?', 'The Gods by Region'),
    ("What's today's date?", 'Appendix C: The Calendar')]
finder_html = ('<div class="finder-q"><h3>When a Player Asks</h3><ul>' + ''.join(
    f'<li><a href="#{next(v for k, v in titles.items() if plain(k) == t.lower())}"><span class="fq">{smarten(q)}</span> <em>{smarten(t)}</em></a></li>' for q, t in FINDER)
    + '</ul></div>')
css = open('style.css', encoding='utf-8').read() + tabs_css()
def document(index_body):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The Charted World — DM's Book</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Charted World</div>
    <div class="subtitle">Dungeon Master’s Book</div>
    <div class="bottom">
      <div class="tagline">A Ledger of the Charted World</div>
      <div class="blurb">The world beyond the world, its ages, lands, relics, mysteries and secrets, in the year 1000 AC.</div>
      <div class="rules">Rules: Old School Renaissance compatible</div>
    </div>
  </div>
</section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{toc_html}</ul>{finder_html}</section>
{''.join(sections)}
<section class="chapter newpage index" style="page: pIx"><h2 id="index">Index</h2>
<p class="ix-intro">Every person, people, place, power, order and relic of note in this book, with a word on who or what each is. Page numbers in bold are the spread chiefly about the entry. The harder names carry a guide to saying them, near enough: <i>kh</i> is the <i>ch</i> of Scottish <i>loch</i>.</p>
<div class="ix-cols">{index_body}</div></section>
</body></html>'''

# pass 1: lay the book out and see which page every mentioning block starts on
pages = HTML(string=document(''), base_url='.').render().pages
found, starts = {}, {}
for n, page in enumerate(pages, 1):
    for name in page.anchors:
        for k in mentions.get(name, ()):
            found.setdefault(k, set()).add(n)
        if name in titles.values():
            starts[name] = n
order = sorted(starts.items(), key=lambda x: x[1])
spans = {sid: set(range(p, (order[i + 1][1] if i + 1 < len(order) else p + 1))) for i, (sid, p) in enumerate(order)}
# pass 2: the same book, with the index filled in (it comes last, so no earlier page moves)
html = document(index_html(found, spans))
open('dm.html', 'w', encoding='utf-8').write(html)
HTML(string=html, base_url='.').write_pdf('The_Charted_World_DMs_Book.pdf')
print('ok The_Charted_World_DMs_Book.pdf')

# The inside cover (2026-12-13): Chrome's two-page view puts odd pages on the left, so it
# split the book's spreads. One plain paper page after the cover lines them up; the
# printed page numbers are unchanged, so the viewer's page box reads one more than the page.
import io
from pypdf import PdfReader, PdfWriter
leaf = HTML(string='<style>@page { size: letter; margin: 0; background: #fbf6ea }</style><p></p>').write_pdf()
w = PdfWriter(clone_from='The_Charted_World_DMs_Book.pdf')
w.insert_page(PdfReader(io.BytesIO(leaf)).pages[0], 1)
w.write('The_Charted_World_DMs_Book.pdf')
print('ok inside cover added')
