"""Build Gods of the Charted World (NEXT_STEPS item 9: the GM's Book system).
Usage: python3 build.py [--draft]  ->  Gods_of_the_Charted_World.pdf  (copy it up to ../ to ship)
Needs: pip install weasyprint markdown

gods.md is the one source. Each ## is a chapter. The front chapters (Introduction,
Using Deities, Pantheons) and the back ones (Quick Reference, Appendix) stand alone;
every pantheon chapter is a Part (PARTS below), opened by a two-page divider: its
painting on a left-hand page (img/<art>.jpg; until it exists, a dark page with the
title in a band) and a title page listing its beings on the right. Part XIII holds
three chapters.

Entries: a ### whose first paragraph is a stat-block name line with a tier (Greater
god, Lesser god, Demigod, Titan, Hero) is a statted being and gets a portrait.
- Greater gods start a new page: name, a half-page portrait across both columns,
  then the stat block and write-up in two columns. A short group heading just before
  one (e.g. "Humanoid gods") moves to the new page with it.
- Everyone else: a column-width portrait above the name and stat block, kept together.
Portraits are found by name (a new portrait wins over an alias): img/NNN_portrait_<slug>.jpg (slug: ascii, lowercase,
underscores), or an older spot named in PORTRAIT_ALIASES. Missing art is left out,
or shown as a labeled box with --draft.

Markers, anywhere in a chapter (HTML comments in gods.md):
<!-- plate: 60_plate_x.jpg -->   a full-page ink plate on the page after the chapter
Spot illustrations for non-statted sections: the SPOTS map below.
Italic text that exactly matches a chapter or entry title becomes a page reference.
The index is generated: every statted being, glossed by its title and pantheon.
--draft also prints where each Part leaves a blank page (a place for a plate).
"""
import glob, html as htmlmod, os, re, sys, unicodedata, markdown
from markdown.extensions.toc import TocExtension
from weasyprint import HTML

DRAFT = '--draft' in sys.argv

PARTS = [  # first chapter title starts with, number, title, subtitle, divider art
    ('The Akua of the Isles', 'I', 'The Akua of the Isles', 'The gods of Corallis', 'divider_corallis'),
    ('The Eternal Sky', 'II', 'The Eternal Sky', 'The gods of the Torghul Khanate', 'divider_torghul'),
    ('The Oasis Cities', 'III', 'The Oasis Cities and the Path of the Lamp', 'The gods of Qasirah', 'divider_qasirah'),
    ('The Gods of Amaret', 'IV', 'The Gods of Amaret', 'The starved gods of the oldest kingdom', 'divider_amaret'),
    ("Nonhumans' Deities", 'V', "Nonhumans' Deities", 'Gods of Sylvaine, Deepcairn, the Five Hollows and the Shattered Reach', 'divider_nonhumans'),
    ('The Norse Gods', 'VI', 'The Norse Gods', 'The gods of Skaldmark, Vesthavn, Austrheim and Sundvik', 'divider_norse'),
    ('The Greek Gods', 'VII', 'The Greek Gods', 'The gods of Aurelion, Saltmere and the Valdrenese nobility', 'divider_greek'),
    ('The Celtic Gods', 'VIII', 'The Celtic Gods', 'The gods of the native people of Valdren', 'divider_celtic'),
    ('The Gods of the Clans of Tavoruk', 'IX', 'The Gods of the Clans of Tavoruk', 'Spirits, gods and heroes of the plateau', 'divider_tavoruk'),
    ('The Gods of the Mistveil Isles', 'X', 'The Gods of the Mistveil Isles', 'A world apart', 'divider_mistveil'),
    ('The Lords of Order and the Chaos Lords', 'XI', 'The Lords of Order and the Chaos Lords', 'The powers of Veyrecourt and Caelanthe', 'divider_veyrecourt'),
    ('The Gods of Callowmere', 'XII', 'The Gods of Callowmere', 'The gods of the city that sells everything', 'divider_callowmere'),
    ('The Lords of Death', 'XIII', 'Powers Beyond the Lands', 'The Lords of Death, the Dragon Powers and the Unmade', 'divider_beyond'),
]
BACK = 'Quick Reference'
OPENERS = {'Corallis': '02_opener_corallis', 'Torghul': '03_opener_torghul', 'Qasirah': '04_opener_qasirah',
  'Amaret': '37_opener_amaret', 'Nonhumans': '05_opener_nonhumans', 'Norse': '06_opener_norse',
  'Greek': '07_opener_greek', 'Celtic': '08_opener_celtic', 'Tavoruk': '09_opener_tavoruk',
  'Mistveil': '10_opener_mistveil', 'Veyrecourt': '11_opener_veyrecourt', 'Callowmere': '12_opener_callowmere',
  'Unmade': '33_opener_unmade'}   # chapter title contains key; a new one may also be found as *_opener_<slug>
SPOTS = {  # non-statted ### title -> spot
  'Tengri': '15_spot_eternal_sky',  # the sky horse, beside Tengri's portrait
  'The Wild Hunt': '18_spot_wild_hunt',
  'The Fenris Wolf': '19_spot_fenris', 'The Path of the Lamp': '22_spot_lampkeeper', 'Cerberus': '26_spot_cerberus',
  'Deep Ones': '36_spot_deep_ones',
  'Ilvane': '278_spot_ilvane', 'Maradun': '279_spot_maradun', 'Corvessa': '280_spot_corvessa',
  'Qoreth': '281_spot_qoreth', 'Yeshkaru': '282_spot_yeshkaru', 'Ulmeth': '283_spot_ulmeth'}
PORTRAIT_ALIASES = {  # older spots that already show the being
  'Thor': '13_spot_thor', 'Pele': '14_spot_pele', 'Quetzalcoatl': '16_spot_quetzalcoatl',
  'The Eyeless Witch of the Marsh': '20_spot_eyeless_witch', 'Allat': '21_spot_allat', 'Thrunvald': '23_spot_thrunvald',
  'Vashnak': '24_spot_vashnak', 'Athena': '25_spot_athena', 'Raven': '27_spot_raven', 'Māui': '28_spot_maui',
  'Dagda': '29_spot_dagda', 'Erlik Khan': '30_spot_erlik_khan', 'Mictlantecuhtli': '31_spot_mictlantecuhtli',
  'Ra': '38_spot_ra', 'Anubis': '39_spot_anubis', 'Set': '40_spot_set', 'Scáthach': '41_spot_scathach',
  'Aelvorn': '42_spot_aelvorn', 'Grokhar': '43_spot_grokhar', 'Cthulhu': '34_spot_cthulhu',
  'Nyarlathotep': '35_spot_nyarlathotep'}
MAJOR = {'Ra'}  # laid out like a greater god (half-page portrait) despite a lower tier: Amaret's king
TIER = re.compile(r'· <em>(Greater god|Lesser gods?|Demigods?|Titans?|Heroe?s?)\b')
NO_SEARCH = {'Set', 'Death', 'Hate', 'Pan', 'Heng', 'Math', 'Tyche', 'Nike'}  # index: common words, home page only

def slug(value, separator='-'):
    v = re.sub(r'[^\w\s-]', '', value.lower()).strip()
    return re.sub(r'\s+', separator, v)

def ascii_slug(value):
    v = plain(value)
    v = unicodedata.normalize('NFKD', v).encode('ascii', 'ignore').decode()
    v = re.sub(r'^the\s+', '', v.lower())
    return re.sub(r'[^a-z0-9]+', '_', v).strip('_')

def text(html):
    return htmlmod.unescape(re.sub(r'<[^>]+>', '', html)).strip()

def plain(value):
    """entities unescaped and curly quotes straightened, for matching text"""
    return htmlmod.unescape(value).translate({0x2018: "'", 0x2019: "'", 0x201c: '"', 0x201d: '"'})

def smarten(value):
    """apostrophes curled in text written into build.py itself"""
    return value.replace("'", '’')

def find_img(name, kind):
    """img/NNN_<kind>_<slug>.jpg for a title, or None."""
    hits = sorted(glob.glob(f'img/*_{kind}_{ascii_slug(name)}.jpg'))
    return hits[0] if hits else None

# ---- markdown, stat blocks, wide tables (as before) ----
md = open('gods.md', encoding='utf-8').read()
md = re.sub(r'\A# Gods of the Charted World\n\n[^\n]*\n', '', md)
md = re.sub(r"(\d)'", '\\1\u2032', md)   # feet: 120' (40') -> primes, before smarty curls them
md = re.sub(r'(\d)"', '\\1\u2033', md)   # inches: 12"
body = markdown.markdown(md, extensions=['tables', 'sane_lists', 'smarty',
                                         TocExtension(slugify=lambda v, sep='-': slug(plain(v), sep))])

def classify(p):
    txt = plain(re.sub(r'<[^>]+>', '', p))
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
            # a creature's name line (no tier) just before its stats belongs in the block, so they never part
            k = len(out) - 1
            while k >= 0 and not out[k].strip(): k -= 1
            name = None
            if c == 'sb-stats' and k >= 0 and re.fullmatch(r'<p><strong>[^<]+</strong>(\s*\([^)]*\))?</p>', out[k]):
                name = out.pop(k).replace('<p>', '<p class="sb-name">', 1)
                del out[k:]
            out.append('<div class="statblock">'); inblock = True
            if name: out.append(name)
        out.append(part.replace('<p>', f'<p class="{c}">', 1))
    else:
        if inblock:
            out.append('</div>'); inblock = False
        out.append(part)
if inblock: out.append('</div>')
body = ''.join(out)

def widen(m):
    t = m.group(0)
    ncol = t.split('</tr>')[0].count('<th')
    return t.replace('<table>', f'<table class="{"wide" if ncol >= 6 else ""}">', 1)
body = re.sub(r'<table>.*?</table>', widen, body, flags=re.S)

# ---- entries ----
beings = []      # (name, id, tier, title, part number) for the index and the divider lists
missing = []     # art not yet made, for the draft report

def figure(cls, path, label):
    if path and os.path.exists(path):
        return f'<figure class="{cls}"><img src="{path}"></figure>'
    missing.append(label)
    return f'<figure class="{cls} placeholder"><div>{label}</div></figure>' if DRAFT else ''

def portrait(name, major):
    path = find_img(name, 'portrait') or (f'img/{PORTRAIT_ALIASES[name]}.jpg' if name in PORTRAIT_ALIASES else None)
    return figure('portrait major' if major else 'portrait', path,
                  f'{"half-page" if major else "column"} portrait: {name}')

def chapter_body(html, partnum):
    """Lay out one chapter's entries; returns html that begins inside an open .cols."""
    secs = re.split(r'(?=<h3[^>]*>)', html)
    out = [secs[0]]
    pending = None   # a short group heading waiting to see whether a greater god follows
    for sec in secs[1:]:
        m = re.match(r'<h3 id="([^"]+)">(.*?)</h3>(.*)', sec, flags=re.S)
        sid, name, rest = m.group(1), text(m.group(2)), m.group(3)
        first = re.match(r'\s*(<div class="statblock">\s*<p class="sb-name">.*?</p>)', rest, flags=re.S)
        tier = TIER.search(first.group(1)) if first else None
        h3 = f'<h3 id="{sid}">{m.group(2)}</h3>'
        if tier:
            title = re.search(r'</strong>\s*\(([^)]*)\)', first.group(1))
            beings.append((name, sid, tier.group(1), title.group(1) if title else '', partnum))
            if name in SPOTS:   # an extra spot beside the portrait, at the entry's end
                rest += f'<figure class="spot"><img src="img/{SPOTS[name]}.jpg"></figure>'
            if tier.group(1) == 'Greater god' or name in MAJOR:
                lead = pending or ''
                pending = None
                out.append(f'</div><div class="major">{lead}{h3}{portrait(name, True)}</div><div class="cols">{rest}')
            else:
                if pending: out.append(pending); pending = None
                sb_end = rest.index('</div>', first.start(1)) + len('</div>')
                out.append(f'<div class="entry-head">{portrait(name, False)}{h3}{rest[:sb_end]}</div>{rest[sb_end:]}')
            continue
        if pending: out.append(pending); pending = None
        spot = f'<figure class="spot"><img src="img/{SPOTS[name]}.jpg"></figure>' if name in SPOTS else ''
        if len(text(rest).split()) < 80 and not spot:
            pending = h3 + rest     # maybe a group heading for the god after it
        else:
            out.append(spot + h3 + rest)
    if pending: out.append(pending)
    return ''.join(out)

# ---- chapters into front, Parts, back ----
part_of = {p[0]: p for p in PARTS}
titles = {}          # title (lowercase) -> id, for page references
sections, toc = [], []
part_lists = {}
current, zone = None, 'front'
chapters = re.split(r'(?=<h2[^>]*>)', body)[1:]
chapter_ends = []    # (end id, part number, title, chapter id)
for k, chunk in enumerate(chapters):
    h2, rest = re.match(r'\s*(<h2[^>]*>.*?</h2>)(.*)', chunk, flags=re.S).groups()
    title, cid = text(h2), re.search(r'id="([^"]+)"', h2).group(1)
    titles[plain(title).lower()] = cid
    short = re.sub(r'\s*\([^)]*\)\s*$', '', plain(title))
    titles.setdefault(short.lower(), cid)
    starts = next((p for key, p in part_of.items() if plain(title).startswith(key)), None)
    if starts:
        zone, current = 'part', starts
        _, num, ptitle, sub, art = starts
        ptitle = smarten(ptitle)
        img = f'img/{art}.jpg' if os.path.exists(f'img/{art}.jpg') else find_img(art.split('_', 1)[1], 'divider')
        bg = f' style="background-image: url({img})"' if img else ''
        band = '' if bg else (f'<div class="dv-band"><div class="dv-num">Part {num}</div>'
                              f'<div class="dv-title">{ptitle}</div><div class="dv-sub">{sub}</div></div>')
        if not bg: missing.append(f'divider: Part {num} {ptitle}')
        sections.append(f'<section class="divider" id="part-{slug(num)}"{bg}>{band}</section>'
                        f'<section class="dvtitle"><div class="dv-num">Part {num}</div><h1 class="dv-title">{ptitle}</h1>'
                        f'<div class="dv-sub">{sub}</div><ul class="dv-list@@LONG-{num}@@">@@LIST-{num}@@</ul></section>')
        part_lists[num] = []
        toc.append([f'<li class="toc-part"><a href="#part-{slug(num)}">Part {num}: {ptitle}</a>', []])
    elif title.startswith(BACK):
        zone, current = 'back', None
    num = current[1] if zone == 'part' else None
    if zone == 'part':
        toc[-1][1].append(f'<li><a href="#{cid}">{title}</a></li>')
    else:
        toc.append([f'<li class="toc-front"><a href="#{cid}">{title}</a>', None])
    op = next((f for key, f in OPENERS.items() if key in title), None)
    op_path = f'img/{op}.jpg' if op else find_img(title, 'opener')
    fig = f'<figure class="opener"><img src="{op_path}"></figure>' if op_path else ''
    if zone == 'part' and not op_path:
        fig = figure('opener', None, f'opener: {title}')
    plate = re.search(r'<!-- plate: (\S+) -->', rest)
    rest = re.sub(r'<!-- plate: \S+ -->', '', rest)
    inner = chapter_body(rest, num) if zone == 'part' else rest
    # <!-- wide: file --> : a full-width (two-column) illustration, closing and reopening the columns
    def wide_fig(m):
        path = f'img/{m.group(1)}'
        if os.path.exists(path):
            return f'</div><figure class="wide"><img src="{path}"></figure><div class="cols">'
        return f'</div><figure class="wide placeholder"><div>wide: {m.group(1)}</div></figure><div class="cols">' if DRAFT else ''
    inner = re.sub(r'(?:<p>)?<!-- wide: (\S+) -->(?:</p>)?', wide_fig, inner)
    first = zone == 'part' and starts
    cls = 'chapter newpage' + (' facing' if zone == 'part' and not first else '') + (' part-chapter' if zone == 'part' else '')
    if zone == 'front' and title in ('Introduction', 'Pantheons of the Charted World'):
        cls = 'chapter' + (' newpage' if title == 'Introduction' else '')
    end = f'end-{cid}'
    sections.append(f'<section class="{cls}">{h2}{fig}<div class="cols">{inner}</div><div id="{end}"></div></section>')
    chapter_ends.append((end, num, title, cid))
    if plate:
        path = f'img/{plate.group(1)}'
        if os.path.exists(path):
            sections.append(f'<section class="plate" id="plate-{cid}"><img src="{path}"></section>')
        elif DRAFT:
            sections.append(f'<section class="plate placeholder" id="plate-{cid}"><div>plate: {plate.group(1)}</div></section>')

for name, sid, tier, title, num in beings:
    titles.setdefault(plain(name).lower(), sid)
    if num:
        cls = ' class="dv-greater"' if tier == 'Greater god' else ''
        part_lists[num].append(f'<li{cls}><a href="#{sid}">{name}</a></li>')
def fill_list(m):
    return ''.join(part_lists[m.group(1)])
sections = [re.sub(r'@@LONG-(\w+)@@', lambda m: ' long' if len(part_lists[m.group(1)]) > 14 else '', s) for s in sections]
sections = [re.sub(r'@@LIST-(\w+)@@', fill_list, s) for s in sections]

# ---- page references: italic text that is exactly a chapter or entry title ----
def xrefs(html):
    blocks = [m.span() for m in re.finditer(r'<div class="statblock">.*?</div>', html, flags=re.S)]
    def link(m):
        target = titles.get(plain(text(m.group(1))).lower())
        if not target or any(a <= m.start() < b for a, b in blocks):
            return m.group(0)
        # not inside its own entry: find the nearest heading before it
        prev = re.findall(r'<h[23] id="([^"]+)"', html[:m.start()])
        if prev and prev[-1] == target:
            return m.group(0)
        before = html[:m.start()]
        if before.rfind('<a ') > before.rfind('</a>'):
            return m.group(0)
        return f'<a class="xref" href="#{target}">{m.group(0)}</a>'
    return re.sub(r'<em>((?:(?!</em>).)+)</em>', link, html)
sections = [xrefs(s) if 'class="chapter' in s else s for s in sections]

# ---- the index: every statted being ----
PART_NAME = {p[1]: smarten(p[2]) for p in PARTS}
ENTRIES = []
for name, sid, tier, title, num in beings:
    gloss = f'{title[0].upper() + title[1:]}; ' if title else ''
    gloss += f'{tier.lower()}, {PART_NAME[num]}' if num else tier.lower()
    ENTRIES.append({'term': name, 'names': [] if name in NO_SEARCH else [name], 'gloss': gloss + '.', 'home': sid})
# powers described in full but not in the stat-block format, and other names a referee looks up
for term, names, gloss, home in [
        ('The Judge of the Dead', ['Judge of the Dead'], "Kesaria's lord of the dead; demigod, The Lords of Death.", 'the-judge-of-the-dead'),
        ('The Collector', ['Collector'], 'The Lords of Death\'s agent among the living, honored in Callowmere as Death.', 'the-collector'),
        ('Ashkarra', ['Ashkarra'], 'Mother of evil dragons; The Dragon Powers.', 'tiamat'),
        ('Orvathen', ['Orvathen'], 'King of the good dragons; The Dragon Powers.', 'bahamut'),
        ('The Founders', ['Founders'], "Veyre's undead wizard-founders, honored in the Halls; The Lords of Order and the Chaos Lords.", 'the-founders'),
        ('The Eyeless Witch of the Marsh', ['Eyeless Witch'], "A wizard power of the Mirefen; The Gods of Callowmere.", 'the-eyeless-witch-of-the-marsh'),
        ('Inpu', [], 'See Anubis.', None)]:
    ENTRIES.append({'term': term, 'names': names, 'gloss': smarten(gloss), 'home': home})
PATTERNS = [(k, re.compile(r'(?<![\w-])' + re.escape(plain(n)).replace(r'\ ', r'\s+') + r'(?![\w-])'))
            for k, e in enumerate(ENTRIES) for n in e['names']]
BLOCK = re.compile(r'<(p|li|td|th|h[1-4])\b([^>]*)>')
mentions = {}
def anchor_terms(html, sidx):
    parts = re.split(r'(<[^>]+>)', html)
    cur, n = None, 0
    for j, part in enumerate(parts):
        if j % 2:
            m = BLOCK.match(part)
            if m:
                ident = re.search(r'\bid="([^"]+)"', m.group(2))
                if ident:
                    cur = ident.group(1)
                else:
                    n += 1
                    cur = f'ixb-{sidx}-{n}'
                    parts[j] = f'<{m.group(1)} id="{cur}"{m.group(2)}>'
            continue
        if cur and part.strip():
            flat = plain(part)
            hits = {k for k, pat in PATTERNS if pat.search(flat)}
            if hits:
                mentions.setdefault(cur, set()).update(hits)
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

def index_html(found, homes):
    groups = {}
    for k, e in enumerate(ENTRIES):
        home = homes.get(e['home'])
        pages = set(found.get(k, set())) | ({home} if home else set())
        pg = []
        for a, b in page_ranges(pages):
            if home and a <= home <= b:   # bold only the entry's own page
                if a < home:
                    pg.append(f'{a}' if a == home - 1 else f'{a}–{home - 1}')
                pg.append(f'<b>{home}</b>')
                if home < b:
                    pg.append(f'{b}' if b == home + 1 else f'{home + 1}–{b}')
            else:
                pg.append(f'{a}' if a == b else f'{a}–{b}')
        key = re.sub(r'^(The |the )', '', e['term'])
        groups.setdefault(unicodedata.normalize('NFKD', key)[0].upper(), []).append((ascii_slug(key), e, ', '.join(pg)))
    out = ''
    for letter in sorted(groups):
        out += f'<h3 class="ix-letter">{letter}</h3>'
        for _, e, pg in sorted(groups[letter], key=lambda x: x[0]):
            out += (f'<p class="ix-entry"><span class="ix-term">{e["term"]}.</span> {e["gloss"]}'
                    f' <span class="ix-pages">{pg}</span></p>')
    return out

toc.append(['<li class="toc-front"><a href="#index">Index</a>', None])
toc_html = ''.join(head + (f'<ul>{"".join(subs)}</ul>' if subs else '') + '</li>' for head, subs in toc)
css = open('style.css', encoding='utf-8').read()
def document(index_body):
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Gods of the Charted World</title><style>{css}</style></head><body>
<section class="cover">
  <div class="frame">
    <div class="series">The Charted World</div>
    <div class="subtitle">Gods of the Charted World</div>
    <div class="bottom">
      <div class="tagline">A Pantheon of the Charted World</div>
      <div class="blurb">The gods, demigods, heroes and holy beasts of every land, with stats for OSR games.</div>
      <div class="rules">Rules: Old School Renaissance compatible</div>
    </div>
  </div>
</section>
<section class="frontis"></section>
<section class="contents"><h2 class="toc-title">Contents</h2><ul class="toc">{toc_html}</ul></section>
{''.join(sections)}
<section class="chapter newpage index"><h2 id="index">Index</h2>
<p class="ix-intro">Every god, demigod, titan and hero with statistics in this book, with a word on who each is. Page numbers in bold are the being’s own entry.</p>
<div class="ix-cols">{index_body}</div></section>
</body></html>'''

# pass 1: lay out, find pages
pages = HTML(string=document(''), base_url='.').render().pages
found, at = {}, {}
for n, page in enumerate(pages, 1):
    for name in page.anchors:
        at.setdefault(name, n)
        for k in mentions.get(name, ()):
            found.setdefault(k, set()).add(n)
homes = {e['home']: at.get(e['home']) for e in ENTRIES}
# pass 2: with the index
html = document(index_html(found, homes))
open('gods.html', 'w', encoding='utf-8').write(html)
doc = HTML(string=html, base_url='.').render()
doc.write_pdf('Gods_of_the_Charted_World.pdf')
print(f'ok Gods_of_the_Charted_World.pdf, {len(doc.pages)} pages, {len(beings)} statted beings')

if DRAFT:
    print(f'\nmissing art: {len(missing)}')
    print('\nwhere each Part chapter ends (a blank page before the next divider wants a plate):')
    # anything that begins a page: a Part divider, any chapter (also one inside a Part), a plate, the Quick Reference
    chapter_ids = {c for *_, c in chapter_ends}
    starts = sorted((p, a) for a, p in at.items()
                    if a.startswith(('part-', 'plate-')) or a == 'quick-reference' or a in chapter_ids)
    for end, num, title, _ in chapter_ends:
        if not num: continue
        e = at.get(end)
        nxt = min((p for p, a in starts if p > e), default=None)
        gap = (nxt - e - 1) if nxt else 0
        print(f'  Part {num:5} {title[:50]:50} ends p.{e}{"  -> blank page after: plate" if gap else ""}')
