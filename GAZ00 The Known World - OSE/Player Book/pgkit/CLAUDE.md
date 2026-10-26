# The Known World — Player's Guide

Player-facing book in the *Known World* series: character creation, the nations
at a glance, the gods, coinage and tongues, the calendar, history, and
background tables. See the series-wide `CLAUDE.md` one level up
(`GAZ00 The Known World - OSE/CLAUDE.md`) for shared house style and
conventions; this file covers what's specific to this book.

## Files in this folder

- `pg.md`: **the source text of the book.** Edit this, then rebuild. (It was
  exported from a Claude Doc — see `README.txt` — which is now only an archive.)
- `build.py`, `style.css`: turn `pg.md` into `The_Known_World_Players_Guide.pdf`.
- `prepare_images.py`: processes a raw render from `../images/` into a
  build-ready file in `img/` (series-wide rule, see the top-level `CLAUDE.md`).
- `cover.jpg`, `img/`: the cover, the map, and the 5 prepared images.
  `fonts/`: Uncial Antiqua and EB Garamond.
- `../The_Known_World_Players_Guide_Art_Prompts.txt`: image prompts, one file
  name per line followed by its prompt.

## Building the PDF

```
pip install weasyprint markdown
python3 build.py
```

After a successful build, copy `The_Known_World_Players_Guide.pdf` up to
`Player Book/The_Known_World_Players_Guide.pdf` — that copy is the shipped one.

How the build works (more involved than the other two books' builds):
- Each `##` heading is a chapter and starts a new page, except "Names of the
  Known World" and "The calendar", which follow straight on from the chapter
  before them.
- The table of contents nests `###` subheadings under a fixed list of chapters
  (`TOC_SUBS` in `build.py`): Making a character, The nations at a glance, The
  gods of the Known World, Coins and tongues, Background tables.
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
  (`SPOTS_H2`) or before a matching `###` heading (`SPOTS_H3`, currently empty).
  A new image needs an entry in one of these.
- `img/map.jpg` (Thorfinn Tait's *Known World* map, CC BY-NC-SA 4.0, attributed
  in the caption) is inserted as a full-bleed page right after "Welcome to the
  Known World", and is the target of the in-book "the map" cross-reference.

## Preparing new images

Save the original with its numbered file name into `../images/`, then run
`python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...` to write
the processed version into `img/` (crop openers to 2:1; lighten + cream-tint
spots — see the top-level `CLAUDE.md` for the exact rule). Don't pass the cover
or `map.jpg` to the script; they're used unchanged. After processing, add the
new file to `OPENERS`, `SPOTS_H2`, or `SPOTS_H3` in `build.py`.

## Open items

- No line-by-line prose proofread has been done.
- No cross-check has been done against the Gods book or DM's Book for
  consistency of names, dates, or cross-references.
