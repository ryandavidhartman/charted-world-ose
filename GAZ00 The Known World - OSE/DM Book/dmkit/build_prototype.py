"""Build a one-chapter prototype of the reworked DM's Book (NEXT_STEPS item 8, step 2).
Usage: python3 build_prototype.py  ->  prototype.pdf
Uses the book's own style.css, fonts and img/; the voice boxes are
<div class="..." markdown="1"> blocks (md_in_html), attribution lines {: .attr }.
"""
import re, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

md = open('prototype.md', encoding='utf-8').read()
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', TocExtension(slugify=slug)])
h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', body, flags=re.S).groups()
opener = '<figure class="opener"><img src="img/dm02_opener_ysmorath.jpg"></figure>'
spot = '<figure class="spot"><img src="img/dm05_spot_sleeper.jpg"></figure>'
# rest = rest.replace('<h3 id="fire-then-ice">', spot + '<h3 id="fire-then-ice">', 1)  # no room for a spot in two pages
# the ledger strip closes the spread below both columns (column-span trips WeasyPrint)
ledger = re.search(r'<div class="ledger">.*?</div>\s*$', rest, flags=re.S)
strip = ledger.group(0) if ledger else ''
rest = rest[:ledger.start()] if ledger else rest
css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
<section class="chapter newpage spread">{h2}{opener}<div class="cols">{rest}</div>{strip}</section></body></html>'''
open('prototype.html', 'w', encoding='utf-8').write(doc)
HTML('prototype.html', base_url='.').write_pdf('prototype.pdf')
print('ok')
