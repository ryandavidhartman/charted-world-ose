"""Build prototype spreads of the reworked DM's Book (NEXT_STEPS item 8, step 2).
Usage: python3 build_prototype.py  ->  prototype.pdf
Uses the book's own style.css, fonts and img/; the voice boxes are
<div class="..." markdown="1"> blocks (md_in_html), attribution lines {: .attr }.
Each ## heading in prototype.md starts a new spread.
"""
import re, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

# each spread's opener (None: no colour art yet) and spot (before a ### id), in order
openers = ['dm02_opener_ysmorath.jpg', None]
spots = [None, ('a-journal-from-brinehold', 'dm05_spot_sleeper.jpg')]

md = open('prototype.md', encoding='utf-8').read()
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', TocExtension(slugify=slug)])
sections = []
for i, part in enumerate(re.split(r'(?=<h2[^>]*>)', body)[1:]):
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', part, flags=re.S).groups()
    opener = f'<figure class="opener"><img src="img/{openers[i]}"></figure>' if openers[i] else ''
    if spots[i]:
        h3, img = spots[i]
        rest = rest.replace(f'<h3 id="{h3}">', f'<figure class="spot"><img src="img/{img}"></figure><h3 id="{h3}">', 1)
    # the ledger strip closes the spread below both columns (column-span trips WeasyPrint)
    ledger = re.search(r'<div class="ledger">.*?</div>\s*$', rest, flags=re.S)
    strip = ledger.group(0) if ledger else ''
    rest = rest[:ledger.start()] if ledger else rest
    sections.append(f'<section class="chapter newpage spread">{h2}{opener}<div class="cols">{rest}</div>{strip}</section>')
css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
{''.join(sections)}</body></html>'''
open('prototype.html', 'w', encoding='utf-8').write(doc)
HTML('prototype.html', base_url='.').write_pdf('prototype.pdf')
print('ok')
