"""Build The Charted World — Player's Guide PDF.
Usage: export the Player's Guide doc tab as markdown to pg.md, then: python3 build.py
Needs: pip install weasyprint markdown
"""
import re, os, markdown
from weasyprint import HTML

md = open('pg.md', encoding='utf-8').read()
# drop the doc title and byline/date line
md = re.sub(r'\A# [^\n]*\n\n[^\n]*\n', '', md)
# drop any image the doc export carries (the map is placed by this script)
md = re.sub(r'^(!\[[^\]]*\]\([^)]*\)|&#91;image:[^\n]*)\s*$', '', md, flags=re.M)
from markdown.extensions.toc import TocExtension
def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', TocExtension(slugify=slug)])
# in-book cross-references get a page number
body = re.sub(r'<a href="#([^"]+)">', r'<a class="xref" href="#\1">', body)
# a bold caption paragraph directly above a table becomes the table's caption (keeps them together)
body = re.sub(r'<p>(<strong>[^<]{1,60}</strong>[^<]{0,80})</p>\s*<table>', r'<table><caption>\1</caption>', body)
# ordered lists keep their starting number
body = re.sub(r'<p><strong>Charted World background(.*?)</p>\s*<ol>', r'<p><strong>Charted World background\1</p><ol start="8">', body, flags=re.S)
# the map link goes to the map page itself
body = body.replace('<h3 id="the-map">', '<h3 id="the-map-note">')
# short tables (not the history) are kept whole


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
    if not first or not re.fullmatch(r'd\d+|Homeland|Class or race', first.group(1).strip()): return t
    t = re.sub(r'<table class="([^"]*)">', lambda k: f'<table class="{(k.group(1) + " keep").strip()}">', t, 1)
    cap = re.search(r'<caption>(.*?)</caption>', t, flags=re.S)
    if cap:
        t = t.replace(cap.group(0), '', 1)
        if 'wide' in t.split('>')[0]:
            return f'<p class="cap">{cap.group(1)}</p>{t}'
        return f'<div class="tw"><p class="cap">{cap.group(1)}</p>{t}</div>'
    return t
body = re.sub(r'<table class="[^"]*">.*?</table>', keep, body, flags=re.S)

MAP = ('<section class="mappage" id="the-map"><figure><img src="img/map.jpg">'
       '<figcaption>The Charted World, 1000 AC.</figcaption>'
       '</figure></section>')
SAME_PAGE = ('Names of the Charted World', 'The calendar')   # chapters that follow on without a page break

# art: spots before an h3, spots at the start of a chapter, openers under a chapter title
SPOTS_H3 = {
    'Classes in the Charted World': 'pg10_spot_campfire_map',
    'How strangers are treated': 'pg11_spot_gate_guard',
    'Valdren: the Old Faith of the Tuath': 'pg12_spot_tuath_druid',
    'The Fjordlands: the Norse gods': 'pg13_spot_norse_offering',
    'The age of risings (1000–500 BC)': 'pg15_spot_halfling_rising',
    'The road to the Crowning (500 BC–0 AC)': 'pg16_spot_stonegate_pass',
    'A gift from home': 'pg18_spot_keepsake',
}
SPOTS_H2 = {'Coins and tongues':'pg04_spot_market','The calendar':'pg05_spot_festival',
            'Names of the Charted World':'pg14_spot_naming','A worked example':'pg19_spot_tuath_cleric'}
OPENERS = {'Welcome to the Charted World':'pg01_opener_welcome','The gods of the Charted World':'pg02_opener_gods','The history of the Charted World':'pg03_opener_history',
           'Making a character of the Charted World':'pg06_opener_making_a_character','The nations at a glance':'pg07_opener_nations',
           'Background tables':'pg08_opener_background_tables','Appendix: The Shaman':'pg09_opener_shaman'}
def fig(cls, f): return f'<figure class="{cls}"><img src="img/{f}.jpg"></figure>' if os.path.exists(f'img/{f}.jpg') else ''
for h, f in SPOTS_H3.items():
    # h3 tags carry an id from the toc extension, so match on the heading text
    m = re.search(r'<h3[^>]*>' + re.escape(h) + '</h3>', body)
    assert m, h
    body = body[:m.start()] + fig('spot', f) + body[m.start():]

TOC_SUBS = ('Making a character of the Charted World', 'The nations at a glance', 'The gods of the Charted World', 'Coins and tongues', 'Background tables', 'Appendix: The Shaman')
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
    if title == 'Charted World background sheet':
        inner = '</div><div class="sheet">' + re.sub(r'</?div[^>]*>', '', inner) + '</div><div class="cols">'
    inner = inner.replace('<div class="cols"></div>', '')
    brk = '' if title in SAME_PAGE else ' newpage'
    top = fig('opener', OPENERS[title]) if title in OPENERS else ''
    first = fig('spot', SPOTS_H2[title]) if title in SPOTS_H2 else ''
    chapters.append(f'<section class="chapter{brk}"><h2 id="{cid}">{title}</h2>{top}<div class="cols">{first}{inner}</div></section>')
    if title == 'Welcome to the Charted World' and os.path.exists('img/map.jpg'):
        chapters.append(MAP)

css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The Charted World — Player's Guide</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Charted World</div>
    <div class="subtitle">Player’s Guide</div>
    <div class="bottom">
      <div class="tagline">A Gazetteer of the Charted World</div>
      <div class="blurb">The nations, gods, tongues and history every traveler knows, in the year 1000 AC.</div>
    </div>
  </div>
</section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{''.join(toc)}</ul></section>
{''.join(chapters)}
</body></html>'''
open('pg.html', 'w', encoding='utf-8').write(doc)
HTML('pg.html', base_url='.').write_pdf('The_Known_World_Players_Guide.pdf')
print('ok')
