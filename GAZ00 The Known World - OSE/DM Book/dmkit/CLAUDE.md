# The Known World — DM's Book

Referee-facing book in the *Known World* series: history, cosmology, the Unmade,
and the secrets register common to every land. Since 2026-10-27 its Cosmology
chapter keeps only the principles and the gods-by-region table, with short
pointers for the Unmade, the Lords of Death and the dragon powers; every
god's full write-up lives in *Gods of the Known World*. See the series-wide
`CLAUDE.md` one level up (`GAZ00 The Known World - OSE/CLAUDE.md`) for shared
house style and conventions; this file covers what's specific to this book.

## Files in this folder

- `dm.md`: **the source text of the book.** Edit this, then rebuild. (It was
  exported from a Claude Doc — see `README.txt` — which is now only an archive.)
- `build.py`, `style.css`: turn `dm.md` into `The_Known_World_DMs_Book.pdf`.
- `prepare_images.py`: processes a raw render from `../images/` into a
  build-ready file in `img/` (series-wide rule, see the top-level `CLAUDE.md`).
- `cover.jpg`, `img/`: the cover, the map, and the 8 prepared images.
  `fonts/`: Uncial Antiqua and EB Garamond.
- `../The_Known_World_DMs_Book_Art_Prompts.txt`: image prompts, one file name
  per line followed by its prompt.

## Building the PDF

```
pip install weasyprint markdown
python3 build.py
```

After a successful build, copy `The_Known_World_DMs_Book.pdf` up to
`DM Book/The_Known_World_DMs_Book.pdf` — that copy is the shipped one.

How the build works:
- Each `##` heading is a chapter and starts a new page, except "The Known World
  at a glance", which follows straight on from the chapter before it.
- Tables with 4+ columns, or with a long text column (3+ columns and an average
  cell length over 90 characters), span both columns; others sit in one column.
- Chapter openers are placed under the `##` title by an exact match in the
  `OPENERS` dict in `build.py`. Spot illustrations go just before a matching
  `###` heading (`SPOTS_H3`) or right after a chapter's `##` heading
  (`SPOTS_H2`). A new image needs an entry in one of these.
- `img/map.jpg` (the labeled hex map, `planning/experimental/New World
  Hex.png` as a 2400px JPEG) is inserted as a full-bleed page right after "The Known World
  at a glance".

## Preparing new images

Save the original with its numbered file name into `../images/`, then run
`python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...` to write
the processed version into `img/` (crop openers to 2:1; lighten + cream-tint
spots — see the top-level `CLAUDE.md` for the exact rule). A `.png` original
is fine: the prepared file is always written as a `.jpg` of the same name,
which is what the markdown refers to. Don't pass the cover
or `map.jpg` to the script; they're used unchanged. After processing, add the
new file to `OPENERS`, `SPOTS_H2`, or `SPOTS_H3` in `build.py`.

## Open items

- No line-by-line prose proofread has been done.
- Cross-book consistency check: done 2026-10-29, two rounds (see
  `../../../NEXT_STEPS.md`, item 7).
