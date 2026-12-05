#!/usr/bin/env python3
"""Extract the regional Player's Guides' character-creation chapters into TypeScript.

Each regional Player's Guide (GAZ01 onward) has a chapter that adds to the Charted World
Player's Guide: more homelands, tables for a character's family and home, a table for the
background steps, and names. This reads each one listed in REGIONS and writes
src/data/regions.generated.ts. Run it (npm run extract) whenever a regional book changes.

Only text and tables come from the books. The rules that tie them to the site (which base
homeland a regional one borrows, the home-town modifiers...) are in src/data/regions.ts; the
book sentences they depend on are listed under "expect" below, so a change in the book fails
here, loudly, rather than leaving the site quietly out of step.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = HERE.parent / "src" / "data" / "regions.generated.ts"

REGIONS = [
    {
        "id": "valdren",
        "name": "The March of Valdren",
        "book": "The March of Valdren Player's Guide",
        "pg": ROOT / "GAZ01 The March of Valdren - OSE" / "Player Book" / "pgkit" / "pg.md",
        "chapter": "## Making a Valdrenese character",
        "sizes": {"homelands": 4, "standing": 8, "people": 3, "home": 5, "growing": 12, "verse": 6},
        "expect": [
            "Roll 1d20. Add 2 if you are a cleric, 4 if you are a magic-user, and 2 if your family is comfortable, "
            "4 if wealthy (titled or not), or 6 if very wealthy or the Duke's kin.",
            "roll 1d100 and add half your standing roll (round down). The Duke's kin are Aurelian.",
            "Roll 1d100 and note the roll; 00 counts as 100.",
            "Gnomes are Advanced characters",
        ],
    },
]


def table_rows(block):
    rows, seen = [], False
    for l in block:
        if not l.startswith("|"):
            seen = False
            continue
        cells = [c.strip() for c in l.strip().strip("|").split("|")]
        if not seen:
            seen = True
            continue
        if all(set(c) <= set("-: ") for c in cells):
            continue
        rows.append(cells)
    return rows


def slug(s):
    s = re.sub(r"[^\w\s-]", "", re.sub(r"\*", "", s).lower())
    return re.sub(r"[\s_]+", "-", s).strip("-")


def span(r):
    """'01–30' -> [1, 30]; '00' -> [100, 100]; '91+' -> [91, 999]; '7' -> [7, 7]."""
    r = r.replace("–", "-")
    if r.endswith("+"):
        return [int(r[:-1]), 999]
    a, _, b = r.partition("-")
    lo, hi = int(a), int(b or a)
    return [100 if lo == 0 else lo, 100 if hi == 0 else hi]


def sub(lines, start, stops=("## ", "### ")):
    """Lines after the heading `start`, up to the next heading of any listed kind."""
    i = next(k for k, l in enumerate(lines) if l.startswith(start))
    j = next((k for k in range(i + 1, len(lines)) if lines[k].startswith(stops)), len(lines))
    return lines[i + 1:j]


def after_label(block, label):
    i = next(k for k, l in enumerate(block) if l.startswith(f"**{label}"))
    j = next((k for k in range(i + 1, len(block)) if block[k].startswith(("**", "#"))), len(block))
    return block[i:j]


def paras(block):
    """Plain paragraphs of a block (no tables, lists, headings or html)."""
    out, cur = [], []
    for l in block + [""]:
        if not l.strip() or l.startswith(("|", "<", "#", "- ", ">")):
            if cur:
                out.append(" ".join(cur))
            cur = []
        else:
            cur.append(l.strip())
    return out


BULLET_KEYS = {"Common classes": "commonClasses", "Others assume": "othersAssume", "Why adventure?": "whyAdventure",
               "From home": "fromHome", "Native tongue and faith": "tongueFaith", "Your family's story": "storyText"}


def story_of(text):
    """The family-story rule in a homeland's text, as four entries: {text} or {row, n} or {either: [...]}."""
    m = re.search(r"roll on either parent's row, (\w+) or (\w+)", text)
    if m:
        return {"either": [m.group(1), m.group(2)]}
    m = re.search(r"on 1–2, use that roll on the ([\w ]+?) row; on 3, (.+?); on 4, (.+?)\.(?: |$)", text)
    if m:
        return {"rows": [{"row": m.group(1), "n": 0}, {"row": m.group(1), "n": 1}, {"text": m.group(2)}, {"text": m.group(3)}]}
    m = re.search(r"roll 1d4: 1, (.+?); 2, (.+?); 3, (.+?); 4, (.+?)\.$", text)
    if m:
        return {"rows": [{"text": m.group(k)} for k in range(1, 5)]}
    m = re.search(r"use the ([\w ]+?) row", text)
    if m:
        return {"rows": [{"row": m.group(1), "n": k} for k in range(4)]}
    raise SystemExit(f"no family-story rule in: {text[:80]}")


def region(cfg):
    md = cfg["pg"].read_text(encoding="utf-8")
    flat = re.sub(r"\s+", " ", md)
    for e in cfg["expect"]:
        assert e in flat, f"{cfg['id']}: the book no longer says: {e}"
    lines = md.split("\n")
    i = lines.index(cfg["chapter"])
    j = next(k for k in range(i + 1, len(lines)) if lines[k].startswith("## "))
    ch = lines[i + 1:j]

    # ---- homelands
    homes, cur = [], None
    for l in sub(ch, "### More homelands"):
        m = re.match(r"^\*\*(.+?)\.\*\* (.*)$", l)
        if m:
            cur = {"name": m.group(1), "id": slug(m.group(1)), "intro": m.group(2).strip()}
            homes.append(cur)
            continue
        m = re.match(r"^- \*\*(.+?):?\*\*:? (.*)$", l)
        if m and cur:
            cur[BULLET_KEYS.get(m.group(1).rstrip(":"), slug(m.group(1)))] = m.group(2)
    for h in homes:
        h["story"] = story_of(h.get("storyText") or h["intro"])
        oath = re.search(r'Your favorite oath is "([^"]+)"', h.get("tongueFaith", ""))
        if oath:
            h["oaths"] = [oath.group(1)]

    # ---- coming of age, and the starting gold
    unsung_block = sub(ch, "### Going out unsung")
    unsung = [p for p in paras(unsung_block) if not p.startswith("**Your starting gold")]
    gold = next(p for p in paras(unsung_block) if p.startswith("**Your starting gold"))
    unsung_title = "Going out unsung"

    # ---- family and home
    fam = sub(ch, "### Your family and your home")
    fam_paras = paras(fam)
    standing = [{"span": span(r[0]), "family": r[1], "purse": r[2]} for r in table_rows(after_label(fam, "Your family's standing."))]
    people = [{"span": span(r[0]), "people": r[1]} for r in table_rows(after_label(fam, "Your people."))]
    home = [{"span": span(r[0]), "home": r[1]} for r in table_rows(after_label(fam, "Your home town."))]
    rules = {k: next(p for p in fam_paras if p.startswith(f"**{k}")) for k in ("Your family's standing.", "Your people.", "Your home town.")}
    standing_note = next(p for p in fam_paras if p.startswith("If *Your family*"))
    intro = [p for p in fam_paras if not p.startswith("**") and p != standing_note]

    # ---- growing up
    grow_title = next(l[4:] for l in ch if l.startswith("### Growing up"))
    growing = [r[1] for r in table_rows(sub(ch, f"### {grow_title}"))]
    grow_intro = paras(sub(ch, f"### {grow_title}"))[0]

    # ---- the verse you want (optional in a book: a region without the section has none)
    verse = None
    vt = next((l[4:] for l in ch if l.startswith("### ") and "verse" in l.lower()), None)
    if vt:
        vb = sub(ch, f"### {vt}")
        verse = {"title": vt, "intro": paras(vb)[0], "rows": [r[1] for r in table_rows(vb)]}

    # ---- names
    nb = sub(ch, next(l for l in ch if l.startswith("### ") and "names" in l.lower()))
    names, cur = [], None
    for l in nb:
        m = re.match(r"^\*\*(.+?)\*\*\.? ?(.*)$", l)
        if m:
            who = m.group(1).rstrip(".")
            text = m.group(2).strip()
            cur = {"people": who, "how": text, "lists": {}}
            names.append(cur)
            continue
        m = re.match(r"^- \*\*(.+?):\*\* (.*)$", l)
        if m and cur:
            cur["lists"][m.group(1)] = m.group(2)
    # a paragraph can hold two peoples (**Larrani** ... **Brasshollow** ...): split them
    split = []
    for n in names:
        bits = re.split(r" (?=\*\*[A-Z])", n["how"])
        split.append({**n, "how": bits[0]})
        for b in bits[1:]:
            m = re.match(r"^\*\*(.+?)\*\*\.? ?(.*)$", b)
            split.append({"people": m.group(1).rstrip("."), "how": m.group(2), "lists": {}})
    for n in split:
        n["given"] = []
        if not n["lists"]:
            m = re.search(r": ([^:]+)\.$", n["how"])
            if m:
                n["lists"]["Names"] = m.group(1)
                n["how"] = n["how"][:m.start()] + "."
    for n in split:   # the names a "pick one" button draws from
        n["given"] = [x.strip() for k in ("Men", "Women", "Names") if k in n["lists"] for x in n["lists"][k].split(",")]
    names_intro = paras(nb)[0]

    out = {
        "id": cfg["id"], "name": cfg["name"], "book": cfg["book"],
        "chapterIntro": paras(ch[ch.index("</div>") + 1:])[0],
        "homelands": homes,
        "unsung": {"title": unsung_title, "text": unsung, "gold": gold},
        "family": {"intro": intro, "standingRule": rules["Your family's standing."], "standing": standing,
                   "standingNote": standing_note, "peopleRule": rules["Your people."], "people": people,
                   "homeRule": rules["Your home town."], "home": home},
        "growing": {"title": grow_title, "intro": grow_intro, "rows": growing},
        "verse": verse,
        "names": {"intro": names_intro, "peoples": split},
    }
    got = {"homelands": len(homes), "standing": len(standing), "people": len(people), "home": len(home), "growing": len(growing),
           "verse": len(verse["rows"]) if verse else 0}
    assert got == cfg["sizes"], (cfg["id"], got)
    assert all(len(h["story"].get("rows", [1] * 4)) == 4 for h in homes)
    assert all(n["lists"] for n in split), [n["people"] for n in split if not n["lists"]]
    return out


data = [region(r) for r in REGIONS]
OUT.write_text(
    "// Generated by scripts/extract_regions.py from the regional Player's Guides. Do not edit by hand.\n"
    "/* eslint-disable */\n"
    f"export const REGIONS_PG = {json.dumps(data, ensure_ascii=False, indent=1)} as const;\n",
    encoding="utf-8")
for r in data:
    print(f"wrote {r['id']}: {len(r['homelands'])} homelands ({', '.join(h['id'] for h in r['homelands'])}); "
          f"names for {', '.join(n['people'] for n in r['names']['peoples'])}")
