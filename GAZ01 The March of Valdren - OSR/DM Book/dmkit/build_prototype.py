"""Build draft spreads of the reworked DM's Book (NEXT_STEPS item 8).
Usage: python3 build_prototype.py [source.md ...]  ->  source.pdf  (default prototype.md;
several sources are built in order into draft.pdf)
Uses the book's own style.css, fonts and img/; the voice boxes are
<div class="..." markdown="1"> blocks (md_in_html), attribution lines {: .attr }.
Each ## heading starts a new spread. Art goes in comments right after the ##:
<!-- opener: dm02_opener_ysmorath.jpg -->  under the title (add top/bottom/30% to move the crop)
<!-- spot: a-journal-from-brinehold dm05_spot_sleeper.jpg -->  before that ### id (or 'end': after the spread's last text)
<figure class="plate"><img src="img/..."></figure>  a map across the page, with any ### just before it
<!-- wide -->  anywhere in a spread: no columns (for a rules-text page such as a wide table)
<!-- blank-page -->  anywhere in a spread: after it, a page left blank but for one ruled line
  (the ledger's last page, after V.5)
"""
import re, sys, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

srcs = sys.argv[1:] or ['prototype.md']
stem = srcs[0].rsplit('.', 1)[0] if len(srcs) == 1 else 'draft'
md = '\n\n'.join(open(f, encoding='utf-8').read() for f in srcs)
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'attr_list', 'md_in_html', 'smarty', TocExtension(slugify=slug)])
sections = []
for part in re.split(r'(?=<h2[^>]*>)', body)[1:]:
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', part, flags=re.S).groups()
    m = re.search(r'<!-- opener: (\S+)(?: (\S+))? -->', rest)
    pos = f' style="object-position: center {m.group(2)}"' if m and m.group(2) else ''
    opener = f'<figure class="opener"><img src="img/{m.group(1)}"{pos}></figure>' if m else ''
    for h3, img in re.findall(r'<!-- spot: (\S+) (\S+) -->', rest):
        if h3 == 'end':  # <!-- spot: end file --> closes the spread with the spot
            rest = re.sub(r'(\s*(<div class="ledger">.*?</div>\s*)?)$', f'<figure class="spot"><img src="img/{img}"></figure>\\1', rest, count=1, flags=re.S)
        else:
            rest = rest.replace(f'<h3 id="{h3}">', f'<figure class="spot"><img src="img/{img}"></figure><h3 id="{h3}">', 1)
    rest = re.sub(r'<!-- (opener|spot): .*? -->\s*', '', rest)
    # the ledger strip closes the spread below both columns (column-span trips WeasyPrint)
    ledger = re.search(r'<div class="ledger">.*?</div>\s*$', rest, flags=re.S)
    strip = ledger.group(0) if ledger else ''
    rest = rest[:ledger.start()] if ledger else rest
    # <!-- wide --> sets a rules-text page full width, without the two columns
    wide = '<!-- wide -->' in rest
    rest = rest.replace('<!-- wide -->', '')
    blank = '<!-- blank-page -->' in rest
    rest = rest.replace('<!-- blank-page -->', '')
    # the faction sheet and clock sit above the columns, across the page
    top = ''
    m2 = re.match(r'\s*((?:<div class="(?:narrator|epigraph|sheet|clock)">.*?</div>\s*)+)', rest, flags=re.S)
    if m2:
        top, rest = m2.group(1), rest[m2.end():]
    if wide:
        body_html = top + rest
    else:
        # a faction block (an optional ### heading, then a sheet and/or clock) runs across the
        # page anywhere in a chapter; the text between blocks goes in two columns
        block = r'((?:<h3[^>]*>(?:(?!</h3>).)*</h3>\s*)?(?:<div class="(?:sheet|clock|lesser|secrets|mapkey|enc)">.*?</div>\s*|<figure class="plate">.*?</figure>\s*)+)'
        parts = re.split(block, rest, flags=re.S)
        body_html = top + ''.join(
            (f'<div class="fullblock">{p}</div>' if i % 2 else (f'<div class="cols">{p}</div>' if p.strip() else ''))
            for i, p in enumerate(parts))
    sections.append(f'<section class="chapter newpage spread">{h2}{opener}{body_html}{strip}</section>')
    if blank:
        sections.append('<section class="newpage blankleaf"><div class="ruled"></div></section>')
css = open('style.css', encoding='utf-8').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
{''.join(sections)}</body></html>'''
open(stem + '.html', 'w', encoding='utf-8').write(doc)
HTML(stem + '.html', base_url='.').write_pdf(stem + '.pdf')
print('ok', stem + '.pdf')
