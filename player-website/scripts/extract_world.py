#!/usr/bin/env python3
"""Extract the Player's Guides' world chapters into the website's pages.

Reads the Charted World Player's Guide (GAZ00) and each regional Player's Guide
and writes src/data/world.generated.ts: the nations, the gods of each land and
the regional guides' chapters, as HTML rendered with Python-Markdown (the same
extensions the books' builds use). It also writes web-sized copies of the
books' art to public/img/. Run it again whenever a book changes:

    python3 scripts/extract_world.py

Only player-facing books are read: the site is public, and the DM's Book and
Gods of the Charted World are for the referee alone.
"""
import ast
import html as html_lib
import json
import re
from pathlib import Path

import markdown
from markdown.extensions.toc import TocExtension
from PIL import Image

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
REPO = SITE.parent
OUT = SITE / "src" / "data" / "world.generated.ts"
CORE_KIT = REPO / "GAZ00 The Known World - OSE" / "Player Book" / "pgkit"

# The regional Player's Guides on the site: id, kit folder, the nation it belongs to.
GUIDES = [
    ("valdren", REPO / "GAZ01 The March of Valdren - OSE" / "Player Book" / "pgkit", "valdren"),
]

# The eighteen realms of "The nations at a glance", in the book's order:
# id, the table's name, the strangers table's land, the homeland entries, the gods sections, map pin (% of the map).
NATIONS = [
    ("valdren", "March of Valdren", "Valdren", ["Valdren: the Tuath", "Valdren: the Aurelians"],
     ["Valdren: the Old Faith of the Tuath", "Aurelion and Valdren's Aurelians: the Aurelian gods"], (64, 61)),
    ("aurelion", "Empire of Aurelion", "Aurelion", ["The Empire of Aurelion"],
     ["Aurelion and Valdren's Aurelians: the Aurelian gods"], (78.3, 76.5)),
    ("caelanthe", "Empire of Caelanthe", "Caelanthe", ["The Empire of Caelanthe"],
     ["Caelanthe: the Lords of Law and the elemental lords"], None),
    ("veyrecourt", "Principalities of Veyrecourt", "Veyrecourt", ["The Principalities of Veyrecourt"], ["Veyrecourt"], (15.5, 21)),
    ("callowmere", "Republic of Callowmere", "Callowmere", ["The Republic of Callowmere"], ["Callowmere"], (38.8, 51)),
    ("qasirah", "Emirates of Qasirah", "Qasirah", ["The Emirates of Qasirah"], ["Qasirah: the gods of the Oasis Cities"], (85, 34)),
    ("torghul", "Torghul Khanate", "Torghul", ["The Torghul Khanate"], ["Torghul: the Eternal Sky"], (44, 26)),
    ("fjordlands", "The Fjordlands", "The Fjordlands", ["The Fjordlands"], ["The Fjordlands: the Norse gods"], (73, 10)),
    ("skaldmark", "The Skaldmark Freeholds", None, ["The Fjordlands"], ["The Fjordlands: the Norse gods"], (45, 6)),
    ("corallis", "Kingdom of Corallis", "Corallis", ["The Kingdom of Corallis"], ["Corallis: the akua of the isles"], (19, 77)),
    ("saltmere", "Saltmere Compact", "Saltmere", ["The Saltmere Compact"], ["Saltmere: the guild faiths"], (49, 76)),
    ("tavoruk", "The Clans of Tavoruk", "The Tavoruk clans", ["The Clans of Tavoruk"],
     ["The Tavoruk clans: the gods of the clans"], (9, 53)),
    ("amaret", "Amaret", "Amaret", ["Amaret"], ["Amaret: its ancient gods"], None),
    ("sylvaine", "Elves of Sylvaine", "Sylvaine", ["Sylvaine: the elves"], ["The demihumans and humanoids"], (51.7, 52)),
    ("deepcairn", "Dwarves of Deepcairn", "Deepcairn", ["Deepcairn: the dwarves"], ["The demihumans and humanoids"], (64.6, 29.5)),
    ("five-hollows", "The Five Hollows", "The Five Hollows", ["The Five Hollows: the halflings"],
     ["The demihumans and humanoids"], (45, 63)),
    ("shattered-reach", "The Shattered Reach", None, ["Others"], ["The demihumans and humanoids"], (29, 39)),
    ("shadow-elves", "The Shadow Elves", None, ["Others"], ["The demihumans and humanoids"], (24.5, 43)),
]
# The homeland lookup's rows, where they aren't the strangers table's land.
LOOKUP = {"valdren": ["Valdren: the Tuath", "Valdren: the Aurelians"], "skaldmark": ["The Fjordlands"]}
# Lands off the map's edge get an arrow there instead of a pin.
EDGE_PINS = {"caelanthe": (98, 61), "amaret": (98, 71)}


# ---- markdown ---------------------------------------------------------------------------------
def slug(value, separator="-"):
    """The books' own heading slugs (build.py), so the books' [links](#x) still find their targets."""
    v = re.sub(r"[^\w\s-]", "", value.lower()).strip()
    return re.sub(r"\s+", separator, v)


def md(text):
    return markdown.markdown(text, extensions=["tables", "sane_lists", "attr_list", "md_in_html", "smarty",
                                               TocExtension(slugify=slug)])


def md_inline(text):
    return re.sub(r"^<p>(.*)</p>$", r"\1", md(text).strip(), flags=re.S)


def plain(text):
    """Text only, for page titles."""
    return html_lib.unescape(re.sub(r"<[^>]+>", "", md_inline(text)))


def clean(text):
    text = re.sub(r"\A# [^\n]*\n\n[^\n]*\n", "", text)                          # the doc title and byline
    return re.sub(r"^(!\[[^\]]*\]\([^)]*\)|&#91;image:[^\n]*)\s*$", "", text, flags=re.M)


def split(text, level):
    """[(heading, body)] for every heading of the given level; text before the first comes as ('', body)."""
    parts = re.split(rf"^{'#' * level} (.+)$", text, flags=re.M)
    out = [("", parts[0])]
    out += [(parts[i].strip(), parts[i + 1]) for i in range(1, len(parts), 2)]
    return out


def chapter(text, title):
    for h, body in split(text, 2):
        if h == title:
            return body
    raise SystemExit(f"no chapter {title!r}")


def section(text, title):
    for h, body in split(text, 3):
        if h == title:
            return body
    raise SystemExit(f"no section {title!r}")


def table_rows(block):
    rows = []
    for line in block.split("\n"):
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if all(set(c) <= set("-: ") for c in cells):
            continue
        rows.append(cells)
    return rows[1:]                                                              # drop the header


def unbold(s):
    return re.sub(r"^\*\*(.*)\*\*$", r"\1", s.strip())


def relink(html, anchors):
    """Point the book's [links](#x) at the site's pages; links to pages the site lacks keep only their text."""
    def fix(m):
        target = anchors.get(m.group(1))
        return f'<a href="{target}">{m.group(2)}</a>' if target else m.group(2)
    return re.sub(r'<a href="#([^"]+)">(.*?)</a>', fix, html, flags=re.S)


# ---- art --------------------------------------------------------------------------------------
def web_image(src, dest, width, turn=False):
    """A web-sized JPEG copy, remade only when the book's image is newer. `turn` rotates it a quarter turn clockwise
    (the book prints its detail map sideways, to be read with the book turned)."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
        return
    im = Image.open(src).convert("RGB")
    if turn:
        im = im.transpose(Image.Transpose.ROTATE_270)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dest, "JPEG", quality=78, optimize=True, progressive=True)


def art(kit, folder, name, width=1100, turn=False):
    src = kit / "img" / f"{name}.jpg"
    assert src.exists(), src
    web_image(src, SITE / "public" / "img" / folder / f"{name}.jpg", width, turn)
    return f"img/{folder}/{name}.jpg"


def figure(path, cls):
    return f'<figure class="{cls}"><img src="{path}" alt="" loading="lazy"></figure>'


def book_art(build_py):
    """The image placements a book's build.py uses: openers, spots before an h3 and after an h2."""
    tree = ast.parse(build_py.read_text(encoding="utf-8"))
    found = {}
    for node in tree.body:
        if not isinstance(node, ast.Assign):
            continue
        for t in node.targets:
            if isinstance(t, ast.Name) and t.id in ("BOOK", "OPENERS", "SPOTS_H3", "SPOTS_H2"):
                try:
                    found[t.id] = ast.literal_eval(node.value)
                except ValueError:
                    pass
    if "BOOK" in found:
        b = found["BOOK"]
        return b, b["openers"], b["spots_h3"], b["spots_h2"]
    return {}, found["OPENERS"], found["SPOTS_H3"], found["SPOTS_H2"]


def epigraph_first(html):
    """The chapter's epigraph, split off so the page can set it under the opener."""
    m = re.match(r'\s*(<div class="epigraph">.*?</div>)', html, flags=re.S)
    return (m.group(1), html[m.end():]) if m else ("", html)


# ---- the Charted World Player's Guide ---------------------------------------------------------
core = clean((CORE_KIT / "pg.md").read_text(encoding="utf-8"))
_, OPENERS, SPOTS_H3, _ = book_art(CORE_KIT / "build.py")
GODS_CH = "The gods of the Charted World"
god_sections = [h for h, _ in split(chapter(core, GODS_CH), 3) if h][2:]       # after the creation and each-land intros
assert god_sections[-1] == "The dead and darker powers", god_sections
lands = god_sections[:-1]

anchors = {"the-map": "#/", "the-nations-at-a-glance": "#/nations", "how-strangers-are-treated": "#/nations#strangers",
           "homelands-of-the-charted-world": "#/nations", "homeland-lookup": "#/nations",
           "the-gods-of-the-charted-world": "#/gods", "how-the-world-began": "#/gods", "the-gods-of-each-land": "#/gods",
           "the-dead-and-darker-powers": "#/gods#the-dead-and-darker-powers"}
anchors.update({slug(h): f"#/gods/{slug(h)}" for h in lands})
for gid, _, _ in GUIDES:
    anchors[f"{gid}-guide"] = f"#/guide/{gid}"


def core_md(text):
    return relink(md(text), anchors)


# Welcome: everything before "The map", which the home page draws itself.
welcome_body = chapter(core, "Welcome to the Charted World").split("### The map")[0]
welcome_epi, welcome_html = epigraph_first(core_md(welcome_body))
map_note = core_md(chapter(core, "Welcome to the Charted World").split("### The map")[1].strip())
map_note = map_note.replace("The map of the Charted World follows this page. ", "")   # the site's map is right there

# The nations.
nat_body = chapter(core, "The nations at a glance")
nat_top = split(nat_body, 3)[0][1]
nat_rows = {unbold(r[0]): r for r in table_rows(nat_top)}
assert len(nat_rows) == 18 == len(NATIONS), len(nat_rows)
beyond = next(p for p in nat_top.split("\n\n") if p.startswith("Beyond these"))
nat_epi, nat_html = epigraph_first(core_md("\n\n".join(p for p in nat_top.split("\n\n")
                                                       if not p.lstrip().startswith("|") and p != beyond)))
strangers_body = section(nat_body, "How strangers are treated")
strangers = {unbold(r[0]): r[1:] for r in table_rows(strangers_body)}

# Homeland entries and the lookup.
making = chapter(core, "Making a character of the Charted World")
homelands_body = section(making, "Homelands of the Charted World")
entries = {}
for m in re.finditer(r"^\*\*(.+?)\.\*\*(.*?)(?=^\*\*[^*\n]+\.\*\*|\Z)", homelands_body, flags=re.M | re.S):
    entries[m.group(1)] = core_md(m.group(2).strip())
lookup = {unbold(r[0]): r[1:] for r in table_rows(section(making, "Homeland lookup"))}

nations = []
for nid, name, land, homes, gods, pin in NATIONS:
    row = nat_rows[name]
    for h in homes:
        assert h in entries, h
    for g in gods:
        assert g in lands, g
    if land:
        assert land in strangers, land
    keys = LOOKUP.get(nid, [land] if land else [])
    look = [{"homeland": h, "tongue": md_inline(lookup[h][0]), "faith": md_inline(lookup[h][1])} for h in keys]
    nations.append({
        "id": nid, "name": name, "ruler": md_inline(row[1]), "brief": md_inline(row[2]),
        "strangers": [md_inline(c) for c in strangers[land]] if land else None,
        "homelands": [{"title": h, "html": entries[h]} for h in homes],
        "lookup": look,
        "gods": [slug(g) for g in gods],
        "pin": {"x": pin[0], "y": pin[1]} if pin else {"x": EDGE_PINS[nid][0], "y": EDGE_PINS[nid][1], "edge": True},
        "guide": next((gid for gid, _, n in GUIDES if n == nid), None),
    })

# The gods.
gods_body = chapter(core, GODS_CH)
g_parts = split(gods_body, 3)
gods_intro = core_md(g_parts[0][1] + "\n\n### How the world began\n" + section(gods_body, "How the world began"))
each = section(gods_body, "The gods of each land")
each_intro, each_table = each.split("| Land |")[0], "| Land |" + each.split("| Land |")[1]
each_table, each_after = each_table.split("\n\n", 1) if "\n\n" in each_table else (each_table, "")
choosing = table_rows(each_table)
assert len(choosing) == len(lands), (len(choosing), len(lands))
gods = {
    "intro": gods_intro,
    "eachIntro": core_md("### The gods of each land\n" + each_intro.split("**Choosing a god.**")[0].strip()),
    "choosingNote": md_inline(each_intro.split("**Choosing a god.**")[1].strip()),
    "choosing": [{"land": plain(r[0]), "gods": md_inline(r[1]), "id": slug(h)} for r, h in zip(choosing, lands)],
    "lands": [{"id": slug(h), "title": md_inline(h), "name": plain(h), "html": core_md(section(gods_body, h)),
               "art": art(CORE_KIT, "charted", SPOTS_H3[h], 800) if h in SPOTS_H3 else None,
               "nations": [n["id"] for n in nations if slug(h) in n["gods"]]} for h in lands],
    "dead": core_md("### The dead and darker powers\n" + section(gods_body, "The dead and darker powers")),
}

core_art = {
    "welcome": art(CORE_KIT, "charted", OPENERS["Welcome to the Charted World"]),
    "nations": art(CORE_KIT, "charted", OPENERS["The nations at a glance"]),
    "gods": art(CORE_KIT, "charted", OPENERS[GODS_CH]),
    "strangers": art(CORE_KIT, "charted", SPOTS_H3["How strangers are treated"], 800),
    "map": art(CORE_KIT, "charted", "map", 2400),
}


# ---- the regional Player's Guides -------------------------------------------------------------
def guide(gid, kit, nation):
    text = clean((kit / "pg.md").read_text(encoding="utf-8"))
    BOOK, openers, spots_h3, spots_h2 = book_art(kit / "build.py")
    chs = [(h, body) for h, body in split(text, 2) if h]
    local = {}
    for h, body in chs:
        local[slug(h)] = f"#/guide/{gid}/{slug(h)}"
        for h3, _ in split(body, 3):
            if h3:
                local[slug(h3)] = f"#/guide/{gid}/{slug(h)}/{slug(h3)}"
    chapters = []
    for h, body in chs:
        html = relink(md(body), local)
        for h3, f in spots_h3.items():
            m = re.search(r"<h3[^>]*>" + re.escape(md_inline(h3)) + "</h3>", html)
            if m:
                html = html[:m.start()] + figure(art(kit, gid, f, 800), "spot") + html[m.start():]
        if h in spots_h2:
            html = figure(art(kit, gid, spots_h2[h]), "spot") + html
        epi, html = epigraph_first(html)
        if h == BOOK.get("plans_after"):
            plans = "".join(figure(art(kit, gid, p, 1600), "plan") for p in ("plan_glasshaven", "plan_kestrel", "plan_tairsey")
                            if (kit / "img" / f"{p}.jpg").exists())
            html += f'<div class="plans">{plans}</div><p class="caption">{BOOK["plans_caption"]}</p>'
        chapters.append({
            "id": slug(h), "title": md_inline(h), "name": plain(h), "epigraph": epi, "html": html,
            "opener": art(kit, gid, openers[h]) if h in openers else None,
            "sections": [{"id": slug(h3), "title": md_inline(h3)} for h3, _ in split(body, 3) if h3],
        })
    title = BOOK["cover_series"]
    return {
        "id": gid, "nation": nation, "title": title, "subtitle": BOOK["cover_subtitle"], "blurb": BOOK["cover_blurb"],
        "cover": web_cover(kit, gid),
        "map": art(kit, gid, "map", 2400), "mapCaption": BOOK["map_caption"],
        "detailMap": art(kit, gid, "map_detail", 2400, turn=True) if (kit / "img" / "map_detail.jpg").exists() else None,
        "detailMapCaption": BOOK.get("detail_map_caption", "").replace(" Turn the book to read it.", ""),
        "chapters": chapters,
    }


def web_cover(kit, gid):
    web_image(kit / "cover.jpg", SITE / "public" / "img" / gid / "cover.jpg", 900)
    return f"img/{gid}/cover.jpg"


guides = [guide(gid, kit, nation) for gid, kit, nation in GUIDES]

world = {"welcome": {"epigraph": welcome_epi, "html": welcome_html, "mapNote": map_note},
         "nationsIntro": {"epigraph": nat_epi, "html": nat_html, "beyond": core_md(beyond)},
         "strangers": core_md(strangers_body.strip()),
         "nations": nations, "gods": gods, "art": core_art, "guides": guides}
OUT.write_text("// Generated by scripts/extract_world.py from the Player's Guides. Do not edit by hand.\n"
               f"export const WORLD = {json.dumps(world, ensure_ascii=False, indent=1)} as const;\n", encoding="utf-8")
print(f"wrote {OUT.relative_to(SITE)}: {len(nations)} nations, {len(lands)} lands' gods, "
      + ", ".join(f"{g['title']} ({len(g['chapters'])} chapters)" for g in guides))
