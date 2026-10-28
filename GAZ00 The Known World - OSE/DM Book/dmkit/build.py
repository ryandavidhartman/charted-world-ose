"""Build The Known World — DM's Book PDF.
Usage: export the DM's Book doc tab as markdown to dm.md, then: python3 build.py
Needs: pip install weasyprint markdown
"""
import re, os, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

md = open('dm.md', encoding='utf-8').read()
# drop the doc title and byline/date line
md = re.sub(r'\A# [^\n]*\n\n[^\n]*\n', '', md)
# drop any image the doc export carries (the map is placed by this script)
md = re.sub(r'^!\[[^\]]*\]\([^)]*\)\s*$', '', md, flags=re.M)
def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', TocExtension(slugify=slug)])
# in-book cross-references get a page number
body = re.sub(r'<a href="#([^"]+)">', r'<a class="xref" href="#\1">', body)

# wide tables: 4+ columns, or long-text tables, span both columns
WIDE_AFTER = ('The secrets register',)
def widen(m):
    t = m.group(0)
    ncol = len(re.findall(r'<th[ >]', t.split('</tr>')[0]))
    rows = [re.findall(r'<td>(.*?)</td>', r, flags=re.S) for r in t.split('</tr>')[1:]]
    rows = [r for r in rows if len(r) == ncol]
    longest = max((sum(len(r[k]) for r in rows) / max(1, len(rows)) for k in range(ncol)), default=0)
    cls = 'wide' if ncol >= 4 or (ncol >= 3 and longest > 90) else ''
    return t.replace('<table>', f'<table class="{cls}">', 1)
body = re.sub(r'<table>.*?</table>', widen, body, flags=re.S)

MAP = ('<section class="mappage"><figure><img src="img/map.jpg">'
       '<figcaption>The Known World, 1000 AC.</figcaption>'
       '</figure></section>')
SAME_PAGE = ('The Known World at a glance',)   # chapters that follow on without a page break

# art: spots before an h3, spots at the start of a chapter, openers under a chapter title
SPOTS_H3 = {'What remains':'dm05_spot_sleeper','The Unmade':'dm06_spot_seal','The Lords of Death':'dm07_spot_lords'}
SPOTS_H2 = {'The secrets register':'dm08_spot_secrets'}
OPENERS = {'The shape of history':'dm01_opener_history','Ys-Morath and the Ysari':'dm02_opener_ysmorath','Nekhara and its legacy':'dm03_opener_nekhara','The cosmology':'dm04_opener_cosmology'}
def fig(cls, f): return f'<figure class="{cls}"><img src="img/{f}.jpg"></figure>' if os.path.exists(f'img/{f}.jpg') else ''
for h, f in SPOTS_H3.items():
    tag = f'<h3 id="{slug(h)}">{h}</h3>'
    assert tag in body, h
    body = body.replace(tag, fig('spot', f) + tag, 1)

# chapters whose sections are listed on the contents page
TOC_SKIP = ('For the referee', 'The Known World at a glance', 'The secrets register', 'Appendix B: The calendar')
chunks = re.split(r'(<h2[^>]*>.*?</h2>)', body)
chapters, toc = [], []
for i in range(1, len(chunks), 2):
    title = re.sub(r'<[^>]+>', '', chunks[i])
    cid = re.search(r'id="([^"]+)"', chunks[i]).group(1)
    subs = ''
    if title not in TOC_SKIP:
        subs = '<ul>' + ''.join(f'<li><a href="#{a}">{re.sub(r"<[^>]+>", "", t)}</a></li>' for a, t in re.findall(r'<h[34] id="([^"]+)">(.*?)</h[34]>', chunks[i+1])) + '</ul>'
    toc.append(f'<li><a href="#{cid}">{title}</a>{subs}</li>')
    # a wide table leaves the columns, taking its heading with it
    inner = re.sub(r'((?:<h3[^>]*>(?:(?!</h3>).)*</h3>\s*)?<table class="wide">.*?</table>)', r'</div>\1<div class="cols">', chunks[i+1], flags=re.S)
    inner = inner.replace('<div class="cols"></div>', '')
    brk = '' if title in SAME_PAGE else ' newpage'
    top = fig('opener', OPENERS[title]) if title in OPENERS else ''
    first = fig('spot', SPOTS_H2[title]) if title in SPOTS_H2 else ''
    chapters.append(f'<section class="chapter{brk}"><h2 id="{cid}">{title}</h2>{top}<div class="cols">{first}{inner}</div></section>')
    if title == 'The Known World at a glance' and os.path.exists('img/map.jpg'):
        chapters.append(MAP)

css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>The Known World — DM's Book</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Known World</div>
    <div class="subtitle">Dungeon Master’s Book</div>
    <div class="bottom">
      <div class="tagline">A Gazetteer of the Known World</div>
      <div class="blurb">The history, gods, Unmade and secrets common to every land, in the year 1000 AC.</div>
    </div>
  </div>
</section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{''.join(toc)}</ul></section>
{''.join(chapters)}
</body></html>'''
open('dm.html', 'w', encoding='utf-8').write(doc)
HTML('dm.html', base_url='.').write_pdf('The_Known_World_DMs_Book.pdf')
print('ok')
