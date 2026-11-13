import re, markdown, html
from weasyprint import HTML
md = open('gods.md', encoding='utf-8').read()
# drop doc title and date line
md = re.sub(r'\A# Gods of the Charted World\n\n[^\n]*\n', '', md)
body = markdown.markdown(md, extensions=['tables', 'sane_lists'])

def classify(p):
    txt = re.sub(r'<[^>]+>', '', p)
    if re.match(r'<p><strong>[^<]+</strong>.*· <em>', p) or re.match(r'<p><strong>[^<]+</strong>[^<]*· <em>', p):
        return 'sb-name'
    if re.match(r'^(AC |[A-Z][\w\'’ ]{0,30}: AC |Spider form: AC|Humanoid form: AC)', txt):
        return 'sb-stats'
    if re.match(r'<p><strong>S</strong> ', p):
        return 'sb-abil'
    if re.match(r'<p><strong>(Casts as|Fights as):</strong>', p):
        return 'sb-casts'
    return None

parts = re.split(r'(<p>.*?</p>)', body, flags=re.S)
out = []; inblock = False
for part in parts:
    c = classify(part) if part.startswith('<p>') else None
    if not part.strip():
        out.append(part); continue
    if c:
        if not inblock:
            out.append('<div class="statblock">'); inblock = True
        out.append(part.replace('<p>', f'<p class="{c}">', 1))
    else:
        if inblock:
            out.append('</div>'); inblock = False
        out.append(part)
if inblock: out.append('</div>')
body = ''.join(out)

# wide tables (6+ columns) span both columns
def widen(m):
    t = m.group(0)
    ncol = t.split('</tr>')[0].count('<th')
    cls = 'wide' if ncol >= 6 else ''
    return t.replace('<table>', f'<table class="{cls}">', 1)
body = re.sub(r'<table>.*?</table>', widen, body, flags=re.S)

spots = {'Thor':'13_spot_thor','Pele':'14_spot_pele','Tengri':'15_spot_eternal_sky','Quetzalcoatl':'16_spot_quetzalcoatl',
  'The lesser lords of Chaos':'17_spot_lord_of_chaos','The Wild Hunt':'18_spot_wild_hunt','The Fenris Wolf':'19_spot_fenris',
  'The Eyeless Witch of the Marsh':'20_spot_eyeless_witch',
  'Allat':'21_spot_allat','The Path of the Lamp':'22_spot_lampkeeper','Moradin':'23_spot_moradin','Gruumsh':'24_spot_gruumsh',
  'Athena':'25_spot_athena','Cerberus':'26_spot_cerberus','Raven':'27_spot_raven','Māui':'28_spot_maui','Dagda':'29_spot_dagda',
  'Erlik Khan':'30_spot_erlik_khan','Mictlantecuhtli':'31_spot_mictlantecuhtli','Elenoin':'32_spot_elenoin_grahluk',
  'Ra':'38_spot_ra','Anubis':'39_spot_anubis','Set':'40_spot_set','Aelvorn':'42_spot_aelvorn','Grokhar':'43_spot_grokhar',
  'Scáthach':'41_spot_scathach',
  'Cthulhu':'34_spot_cthulhu','Nyarlathotep':'35_spot_nyarlathotep','Deep Ones':'36_spot_deep_ones'}
for h, f in spots.items():
    tag = f'<h3>{h}</h3>'
    assert tag in body, h
    body = body.replace(tag, f'<figure class="spot"><img src="img/{f}.jpg"></figure>' + tag, 1)
openers = {'Corallis':'02_opener_corallis','Torghul':'03_opener_torghul','Qasirah':'04_opener_qasirah',
  'Amaret':'37_opener_amaret','Nonhumans':'05_opener_nonhumans',
  'Norse':'06_opener_norse','Greek':'07_opener_greek','Celtic':'08_opener_celtic','Tavoruk':'09_opener_tavoruk',
  'Mistveil':'10_opener_mistveil','Veyrecourt':'11_opener_veyrecourt','Callowmere':'12_opener_callowmere',
  'Unmade':'33_opener_unmade'}
# split into chapters
chunks = re.split(r'(<h2>.*?</h2>)', body)
chapters = []; toc = []
for i in range(1, len(chunks), 2):
    title = re.sub(r'<[^>]+>', '', chunks[i])
    cid = f'ch{len(chapters)+1}'
    toc.append(f'<li><a href="#{cid}">{title}</a></li>')
    inner = re.sub(r'(<table class="wide">.*?</table>)', r'</div>\1<div class="cols">', chunks[i+1], flags=re.S)
    brk = '' if title in ('Introduction','Pantheons of the Charted World') else ' newpage'
    op = next((f for k, f in openers.items() if k in title), None)
    fig = f'<figure class="opener"><img src="img/{op}.jpg"></figure>' if op else ''
    chapters.append(f'<section class="chapter{brk}"><h2 id="{cid}">{title}</h2>{fig}<div class="cols">{inner}</div></section>')

css = open('style.css').read()
doc = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Gods of the Charted World</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Charted World</div>
    <div class="subtitle">Gods of the Charted World</div>
    <div class="bottom">
      <div class="tagline">A Pantheon of the Charted World</div>
      <div class="blurb">The gods, demigods, heroes and holy beasts of every land, with stats for Old-School Essentials.</div>
    </div>
  </div>
</section>
<section class="frontis"></section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{''.join(toc)}</ul></section>
{''.join(chapters)}
</body></html>'''
open('gods.html', 'w', encoding='utf-8').write(doc)
HTML('gods.html', base_url='.').write_pdf('Gods_of_the_Known_World.pdf')
print('ok')
