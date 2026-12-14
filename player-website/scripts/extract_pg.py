#!/usr/bin/env python3
"""Extract the Player's Guide's character-creation data into TypeScript.

Reads ../GAZ00 The Charted World - OSR/Player Book/pgkit/pg.md and writes
src/data/pg.generated.ts. Run it again whenever the Player's Guide changes:

    python3 scripts/extract_pg.py

The text keeps the book's inline markdown (**bold**, *italic*, [links](#x));
the site renders it with src/lib/inline.tsx.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
PG = HERE.parent.parent / "GAZ00 The Charted World - OSR" / "Player Book" / "pgkit" / "pg.md"
OUT = HERE.parent / "src" / "data" / "pg.generated.ts"

md = PG.read_text(encoding="utf-8")
lines = md.split("\n")


def section(start, stop):
    """Lines from the heading that starts with `start` up to (not incl.) the one starting with `stop`."""
    i = next(k for k, l in enumerate(lines) if l.startswith(start))
    j = next(k for k in range(i + 1, len(lines)) if lines[k].startswith(stop))
    return lines[i + 1:j]


def table_rows(block):
    """Rows of every markdown table in a block, header and divider rows dropped."""
    rows, seen_header = [], False
    for l in block:
        if not l.startswith("|"):
            seen_header = False
            continue
        cells = [c.strip() for c in l.strip().strip("|").split("|")]
        if not seen_header:
            seen_header = True          # the header row
            continue
        if all(set(c) <= set("-: ") for c in cells):
            continue                    # the divider row
        rows.append(cells)
    return rows


def unbold(s):
    return re.sub(r"^\*\*(.*)\*\*$", r"\1", s.strip())


def slug(s):
    s = re.sub(r"[^\w\s-]", "", unbold(s).lower())
    return re.sub(r"[\s_]+", "-", s).strip("-")


def after_label(block, label):
    """The lines that follow a bold paragraph label like **Your family.**"""
    i = next(k for k, l in enumerate(block) if l.startswith(f"**{label}"))
    j = next((k for k in range(i + 1, len(block)) if block[k].startswith(("**", "#"))), len(block))
    return block[i:j]


# ---- homelands -------------------------------------------------------------
homelands = []
cur = None
for l in section("### Homelands of the Charted World", "### Homeland lookup"):
    m = re.match(r"^\*\*(.+?)\.\*\* (.*)$", l)
    if m:
        cur = {"name": m.group(1), "id": slug(m.group(1)), "intro": m.group(2)}
        homelands.append(cur)
        continue
    m = re.match(r"^- \*\*(.+?):?\*\*:? (.*)$", l)
    if m and cur:
        key = {"Common classes": "commonClasses", "Common class": "commonClasses", "Others assume": "othersAssume",
               "Why adventure?": "whyAdventure", "From home": "fromHome"}.get(m.group(1), slug(m.group(1)))
        cur[key] = m.group(2)
    elif l.strip() and cur and not l.startswith("-") and not l.startswith("#"):
        cur["intro"] += " " + l.strip()

others = next(h for h in homelands if h["name"] == "Others")
homelands.remove(others)
# The lookup table lists the homelands in the same order as the entries, under
# their short names (Aurelion, not The Empire of Aurelion); its slug is the id
# every other table (family story, strangers) keys on.
rows = table_rows(section("### Homeland lookup", "### Classes in the Charted World"))
assert len(rows) == len(homelands)
for h, (name, tongue, faith) in zip(homelands, rows):
    h.update({"id": slug(name), "shortName": unbold(name), "tongue": tongue, "faith": faith})

# ---- classes in the Charted World -------------------------------------------
class_notes = {}
for l in section("### Classes in the Charted World", "## The nations at a glance"):
    m = re.match(r"^\*\*(Clerics|Fighters|Magic-users|Thieves|Dwarves|Elves|Halflings)\*\* (.*)$", l)
    if m:
        class_notes[m.group(1).lower()] = l

strangers = []
for row in table_rows(section("### How strangers are treated", "## The gods of the Charted World")):
    land, *vals = row
    strangers.append({"land": unbold(land), "strangers": vals[0], "demihumans": vals[1],
                      "spellcasters": vals[2], "foreignClerics": vals[3]})

# ---- gods ------------------------------------------------------------------
gods_block = section("### The gods of each land", "## Coins and tongues")
faiths, cur = [], None
for l in gods_block:
    if l.startswith("### "):
        cur = {"title": l[4:].strip(), "id": slug(l[4:]), "lines": []}
        faiths.append(cur)
    elif cur is not None and l.strip():
        cur["lines"].append(l.strip())
for f in faiths:
    gods = []
    for l in f["lines"]:
        if l.startswith("**For ") or l.startswith("**Favored weapons"):
            continue
        for m in re.finditer(r"\*\*([^*]+?)\*\* \(([LNC])\)", l):
            gods.append({"name": m.group(1), "alignment": m.group(2)})
    f["gods"] = gods
    f["favoredWeapons"] = {}
    for l in f["lines"]:
        if l.startswith("**Favored weapons"):
            body = l[l.rfind("**") + 2:].strip().rstrip(".")   # after the bold label, whatever its note
            for part in body.split("; "):
                m = re.match(r"(.+?) ((?:war hammer|battle axe|short sword|hand axe|none \(spells only\)|[a-z]+)(?: or (?:battle axe|short sword|hand axe|[a-z]+))?)(?: \(.*\))?$", part.strip())
                if m:
                    f["favoredWeapons"][m.group(1)] = m.group(2)
    f["forClerics"] = [l for l in f["lines"] if l.startswith("**For ")]
    f["text"] = [l for l in f["lines"] if not l.startswith("**For ") and not l.startswith("**Favored weapons")]
    del f["lines"]

rule_par = next(l for l in section("### The gods of each land", "### Valdren") if l.startswith("Every people honors"))
# the book points to its "Choosing a god" table; the site lists only the gods you may serve instead
TABLE = ": the table below lists the gods each land's clerics most often serve, who may serve them and their favored weapon. A few lesser gods also take clerics; ask your DM."
assert TABLE in rule_par, "the gods rule no longer points to its table"
rule_par = rule_par.replace(TABLE, ". The gods offered here are the ones your alignment may serve.")

# ---- names and sayings -------------------------------------------------------
names = []
for people, how, given, family in table_rows(section("## Names of the Charted World", "## The calendar")):
    names.append({"people": unbold(people), "how": how,
                  "given": [g.strip() for g in given.split(",")], "family": family})
sayings = []
for people, oaths, says in table_rows(section("### Sayings, oaths and curses", "## Names of the Charted World")):
    sayings.append({"people": unbold(people), "oaths": oaths, "sayings": says})

# ---- background tables --------------------------------------------------------
bg = section("## Background tables", "## A worked example")


def dtable(label):
    """A d-table under a bold label; two-column (d, text, d, text) tables are unfolded."""
    out = {}
    for row in table_rows(after_label(bg, label)):
        for k in range(0, len(row) - 1, 2):
            if row[k].isdigit():
                out[int(row[k])] = row[k + 1]
    return [out[k] for k in sorted(out)]


trade = dtable("Your trade.")
family = dtable("Your family.")
debt = dtable("Something you owe")
keepsake = dtable("Something you carry")
ancestor = dtable("What your ancestor did.")
story = {}
for row in table_rows(section("### Your family's story", "**What your ancestor did")):
    story[slug(row[0])] = row[1:5]
born = [{"month": m, "season": s, "folk": f}
        for _, m, s, f in table_rows(section("### Born under", "### What you've heard"))]
heard = [t for _, t in table_rows(section("### What you've heard", "### A gift from home"))]
gift_rule = " ".join(l for l in section("### A gift from home", "## A worked example") if l.strip())

data = {
    "homelands": homelands, "othersNote": others["intro"], "classNotes": class_notes, "strangers": strangers,
    "faiths": faiths, "faithRule": rule_par, "names": names, "sayings": sayings,
    "background": {"trade": trade, "family": family, "debt": debt, "keepsake": keepsake,
                   "familyStory": story, "ancestor": ancestor, "bornUnder": born,
                   "heard": heard, "giftRule": gift_rule},
}
for k, n in [("trade", 20), ("family", 12), ("debt", 12), ("keepsake", 20), ("ancestor", 6), ("heard", 20)]:
    assert len(data["background"][k]) == n, (k, len(data["background"][k]))
assert all({"commonClasses", "othersAssume", "whyAdventure", "fromHome"} <= set(h) for h in homelands), "homeland bullets"
assert len(born) == 12 and len(homelands) == 16 and all(len(v) == 4 for v in story.values())

OUT.write_text(
    "// Generated by scripts/extract_pg.py from the Player's Guide (pg.md). Do not edit by hand.\n"
    "/* eslint-disable */\n"
    f"export const PG = {json.dumps(data, ensure_ascii=False, indent=1)} as const;\n",
    encoding="utf-8")
print(f"wrote {OUT.relative_to(HERE.parent)}: {len(homelands)} homelands, {len(faiths)} faith sections, "
      f"{sum(len(f['gods']) for f in faiths)} god mentions")
for f in faiths:
    print(" ", f["id"], len(f["gods"]), "gods,", len(f["favoredWeapons"]), "weapons")
