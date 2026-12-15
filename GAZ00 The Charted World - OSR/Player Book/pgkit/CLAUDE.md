# The Charted World — Player's Guide

Player-facing book in the *Charted World* series: character creation, the nations
at a glance, the gods, coinage and tongues, the calendar, history, and
background tables. See the series-wide `CLAUDE.md` one level up
(`GAZ00 The Charted World - OSR/CLAUDE.md`) for shared house style and
conventions; this file covers what's specific to this book.

## Files in this folder

- `pg.md`: **the source text of the book.** Edit this, then rebuild. (It was
  exported from a Claude Doc — see `README.txt` — which is now only an archive.)
- `build.py`, `style.css`: turn `pg.md` into `The_Charted_World_Players_Guide.pdf`.
- `index.md`: the index, one line per entry (term | names to look for | gloss |
  home heading). Glosses use only what this book tells players. The build
  finds the pages; see the file's header for the format.
- `prepare_images.py`: processes a raw render from `../images/` into a
  build-ready file in `img/` (series-wide rule, see the top-level `CLAUDE.md`).
- `cover.jpg`, `img/`: the cover, the map, and the 18 prepared images
  (pg01–16, pg18–19). pg17 (Livia before the Senate) was rendered but
  left out: it pushed the history's last row onto a page of its own. Its raw
  render stays in `../images/`, saved for the Empire of Aurelion (GAZ15)
  Player's Guide.
  `fonts/`: Uncial Antiqua and EB Garamond.
- `../The_Charted_World_Players_Guide_Art_Prompts.txt`: image prompts, one file
  name per line followed by its prompt.

## Building the PDF

```
pip install weasyprint markdown
python3 build.py
```

After a successful build, copy `The_Charted_World_Players_Guide.pdf` up to
`Player Book/The_Charted_World_Players_Guide.pdf` — that copy is the shipped one.

How the build works (more involved than the other two books' builds):
- Each `##` heading is a chapter and starts a new page, except "Names of the
  Charted World" and "The calendar", which follow straight on from the chapter
  before them.
- The table of contents nests `###` subheadings under a fixed list of chapters
  (`TOC_SUBS` in `build.py`): Making a character, The nations at a glance, The
  gods of the Charted World, Coins and tongues, Background tables.
- In-book links (`[text](#slug)`) get a `xref` CSS class so WeasyPrint can
  resolve them to page numbers.
- A bold, short paragraph directly above a table becomes that table's caption,
  keeping them glued together across a page break.
- Tables with 3+ columns span both columns. A short reference table (its first
  header is exactly `d<N>`, `Homeland`, or `Class or race`) is instead kept
  narrow and whole in one column, tagged with the `keep` class, so it doesn't
  stretch to full width or split awkwardly.
- Chapter openers are placed under the `##` title by an exact match in the
  `OPENERS` dict. Spot illustrations go right after a chapter's `##` heading
  (`SPOTS_H2`) or before the `###` heading whose text matches (`SPOTS_H3`).
  A new image needs an entry in one of these.
- **The index** is built as in the GM's Book: every text block gets an id,
  the book is laid out once to read off which page each mention starts on,
  then laid out again with the index filled in at the back (so no earlier
  page moves). An entry's home is any `##` or `###` heading's text; the page
  it starts on prints in bold. The build stops if a home names no heading,
  and prints any entry that matched no page. Takes about 40 seconds.
- `img/map.jpg` (`planning/archive/experimental/New World Stylized 4x.jpg`, resized to 3000px wide)
  is inserted as a full-bleed page right after "Welcome to the
  Charted World", and is the target of the in-book "the map" cross-reference.

## Preparing new images

Save the original with its numbered file name into `../images/`, then run
`python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...` to write
the processed version into `img/` (crop openers to 2:1; lighten + cream-tint
spots — see the top-level `CLAUDE.md` for the exact rule). Don't pass the cover
or `map.jpg` to the script; they're used unchanged. After processing, add the
new file to `OPENERS`, `SPOTS_H2`, or `SPOTS_H3` in `build.py`.

## Open items

- Line-by-line proofread done 2026-11-23 (NEXT_STEPS item 11).
- Cross-book consistency check: done 2026-10-29, two rounds (see
  `../../../NEXT_STEPS.md`, item 7).
