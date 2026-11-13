"""Build The Known World — DM's Book PDF (the reworked book, NEXT_STEPS item 8).
Usage: python3 build.py  ->  The_Known_World_DMs_Book.pdf  (copy it up to ../ to ship)
Needs: pip install weasyprint markdown

Sources, in order: front.md, part1.md ... part7.md, appendices.md. Each ## heading
is a spread and starts a new page. The voice boxes are <div class="..." markdown="1">
blocks (md_in_html), attribution lines {: .attr }. Markers, right after a ##:
<!-- opener: dm02_opener_ysmorath.jpg -->  under the title (add top/bottom/30% to move the crop)
<!-- spot: a-journal-from-brinehold dm05_spot_sleeper.jpg -->  before that ### id ('end': after the last text)
<!-- wide -->        anywhere in a spread: no columns (a rules-text page or a wide table)
<!-- blank-page -->  anywhere in a spread: after it, a page left blank but for one ruled line
<!-- plate: dm110_plate_x.jpg -->  anywhere in a spread: a full-page ink drawing on the page after
  it (fills the page a spread of odd length leaves; skipped until img/ has the file)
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
    ('part3.md', 'III', 'The Lands', 'Every nation of the Known World in 1000 AC', 'map'),   # the map is Part III's painting
    ('part4.md', 'IV', 'Relics and Lost Places', 'What the ages left behind, and where it lies', 'dm106_divider_relics'),
    ('part5.md', 'V', 'Mysteries', 'Questions without answers, and answers for the referee', 'dm107_divider_mysteries'),
    ('part6.md', 'VI', 'For the Referee', 'The secrets register and the rumor table', 'dm108_divider_referee'),
    ('part7.md', 'VII', 'Rules', 'The gods by region and the house rules of the Known World', 'dm109_divider_rules'),
]
BACK = 'appendices.md'
MAP = ('<section class="mappage divider-map" id="part-{num}"><figure><img src="img/map.jpg">'
       '<figcaption>The Known World, 1000 AC.</figcaption></figure></section>')

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

def text(html):
    return re.sub(r'<[^>]+>', '', html).strip()

def first_h2(path):
    return re.search(r'^## (.+)$', open(path, encoding='utf-8').read(), flags=re.M).group(1).strip()

# one markdown pass over the whole book, so every id is unique
files = [FRONT] + [p[0] for p in PARTS] + [BACK]
md = '\n\n'.join(open(f, encoding='utf-8').read() for f in files)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', TocExtension(slugify=slug)])
part_at = {first_h2(p[0]): p for p in PARTS}       # a Part's divider goes before its first spread
back_at = first_h2(BACK)

def spread(h2, rest, facing=True):
    """One ## spread, as build_prototype.py lays it out; facing: starts on a left-hand page."""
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
    # the ledger strip closes the spread below both columns (column-span trips WeasyPrint)
    ledger = re.search(r'<div class="ledger">.*?</div>\s*$', rest, flags=re.S)
    strip = ledger.group(0) if ledger else ''
    rest = rest[:ledger.start()] if ledger else rest
    wide = '<!-- wide -->' in rest
    blank = '<!-- blank-page -->' in rest
    plate = re.search(r'<!-- plate: (\S+) -->', rest)
    rest = re.sub(r'<!-- plate: \S+ -->', '', rest)
    rest = rest.replace('<!-- wide -->', '').replace('<!-- blank-page -->', '')
    inner = rest if wide else f'<div class="cols">{rest}</div>'
    out = f'<section class="chapter newpage spread{" facing" if facing else ""}">{h2}{opener}{inner}{strip}</section>'
    if plate and os.path.exists(f'img/{plate.group(1)}'):
        out += f'<section class="plate"><img src="img/{plate.group(1)}"></section>'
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
    return (left + f'<section class="dvtitle"><div class="dv-num">Part {num}</div><h1 class="dv-title">{title}</h1>'
            f'<div class="dv-sub">{sub}</div><ul class="dv-list">@@LIST-{num}@@</ul></section>')

titles = {}        # spread title (lowercase) -> id, for page references
sections, toc = [], []
part_toc = None
part_lists = {}    # Part number -> its spreads, for the divider's title page
for chunk in re.split(r'(?=<h2[^>]*>)', body)[1:]:
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', chunk, flags=re.S).groups()
    title, sid = text(h2), re.search(r'id="([^"]+)"', h2).group(1)
    titles[title.lower()] = sid
    if title in part_at:
        _, num, ptitle, sub, art = part_at[title]
        sections.append(divider(num, ptitle, sub, art))
        part_toc = []
        part_lists[num] = part_toc
        toc.append((f'<li class="toc-part"><a href="#part-{slug(num)}">Part {num}: {ptitle}</a>', part_toc))
    elif title == back_at:
        part_toc = []
        toc.append(('<li class="toc-part"><span>Appendices</span>', part_toc))
    entry = f'<li><a href="#{sid}">{title}</a></li>'
    if part_toc is None:
        toc.append((f'<li class="toc-front"><a href="#{sid}">{title}</a>', None))
    else:
        part_toc.append(entry)
    sections.append(spread(h2, rest, facing=bool(sections)))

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

sections = [re.sub(r'@@LIST-(\w+)@@', lambda m: ''.join(part_lists[m.group(1)]), s) for s in sections]
toc_html = ''.join(head + (f'<ul>{"".join(subs)}</ul>' if subs else '') + '</li>' for head, subs in toc)
css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The Known World — DM's Book</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Known World</div>
    <div class="subtitle">Dungeon Master’s Book</div>
    <div class="bottom">
      <div class="tagline">A Ledger of the Known World</div>
      <div class="blurb">The world beyond the world, its ages, lands, relics, mysteries and secrets, in the year 1000 AC.</div>
    </div>
  </div>
</section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{toc_html}</ul></section>
{''.join(sections)}
</body></html>'''
open('dm.html', 'w', encoding='utf-8').write(doc)
HTML('dm.html', base_url='.').write_pdf('The_Known_World_DMs_Book.pdf')
print('ok The_Known_World_DMs_Book.pdf')
