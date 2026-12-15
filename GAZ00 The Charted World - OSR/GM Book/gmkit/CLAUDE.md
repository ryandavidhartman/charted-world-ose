# The Charted World — GM's Book

Referee-facing book in the *Charted World* series: history, cosmology, the Unmade,
and the secrets register common to every land. Since 2026-10-27 its Cosmology
chapter keeps only the principles and the gods-by-region table, with short
pointers for the Unmade, the Lords of Death and the dragon powers; every
god's full write-up lives in *Gods of the Charted World*. See the series-wide
`CLAUDE.md` one level up (`GAZ00 The Charted World - OSR/CLAUDE.md`) for shared
house style and conventions; this file covers what's specific to this book.

## Files in this folder

- **The source text**, in book order: `front.md` (How to Read This Book,
  Hesper's preface), `part1.md` … `part7.md` (one file per Part), and
  `appendices.md` (A–D). Edit these, then rebuild. The book was rebuilt
  this way in NEXT_STEPS item 8 (2026-10-29 to 2026-11-12); see
  `../spread-list.md` and `../narrator-profile.md` for its plan and voices.
- `index.md`: the index, a glossed who's who: one line per entry (term,
  names to look for, gloss, optional home spread). The build finds the
  pages.
- `gm.md`: the **old** book's text, an archive only (its *Names to know*
  glossary now lives in the index). It no longer reaches the PDF.
- `build.py`, `style.css`: build the whole book into
  `The_Charted_World_GMs_Book.pdf`. `build_prototype.py` builds one file or a
  few into `<file>.pdf` (quicker for checking a single Part).
- `prepare_images.py`: processes a raw render from `../images/` into a
  build-ready file in `img/` (openers, spots, and Part dividers).
- `make_region_maps.py`: cuts the five Part III regional maps (gm135–139)
  out of the labelled hex map. `make_history_maps.py`: draws the Part II
  history maps (gm140–142: Ys-Morath, Nekhara, the Long Walk) over the
  no-names hex map, with the 1000 AC borders, cities and roads taken out.
  Rerun either after changing it; their output goes straight to `img/`.
- `make_cover.py`: draws `cover.jpg` (2026-12-12): Hesper's ledger in
  leather, gilt and brass, the painted map (`planning/archive/experimental/New
  World Stylized 4x.jpg`) burned into a tan leather panel, and the 21
  sigils round it, each on its land's side. `--color` sets the painted map
  in as it is. The old painted cover is `../images/World Book Cover.jpg`.
- `make_diagrams.py`: draws the three diagrams (16.7): gm144–146 are transparent PNGs. gm144 *The Shape
  of the World* (plate after *The Binding*), gm145 *How a God Lives and
  Dies* (in place of a spot in *How a God Is Made*), gm146 *The Children of
  Ys-Morath* (plate after *The Children of the Slave-Pens*). gm160 *How the Mysteries Meet* and gm161 *What
  Is Fixed, and What Is Yours* (2026-12-13) face each other at the start of
  Part V (`<!-- plate-before: -->` on *The Missing Seal*).
- `make_dvbg.py`: draws the backgrounds of the Part title pages (16.8):
  each Part's painting (Part III: the framed map) washed back into the
  paper, `img/dvbg_<art>.jpg`. build.py sets them on the title pages'
  `@page` rules; the contents sit on a framed paper panel over them, each
  spread with its cartouche date.
- `make_map_frame.py`: crops the old TSR-style border off `img/map.jpg`
  and sets the map in the house frame (red double rule, corner lozenges)
  as `img/map_framed.jpg`, used on Part III's divider page.
- `make_map_spread.py`: draws the map spread (16.9), `img/mapspread_left.jpg`
  and `_right.jpg`: the hex map's lands across two pages in the house
  frame. `<!-- map-spread -->` in a spread puts it after that spread;
  build.py sets the nations' sigils and pages (`NATIONS`) on the right.
- `make_locators.py`: draws the small maps in the "where and when"
  cartouches over the openers (`<!-- where: x,y date -->` markers).
- `cover.jpg`, `img/`, `fonts/`: the cover, the map and the prepared art;
  Uncial Antiqua and EB Garamond.
- `../The_Charted_World_GMs_Book_Art_Prompts.txt`: image prompts, one file name
  per line followed by its prompt.

## Building the PDF

```
pip install weasyprint markdown
python3 build.py              # whole book with its index, about 2.5 minutes
python3 build_prototype.py part3.md   # one Part, to part3.pdf
```

After a successful build, copy `The_Charted_World_GMs_Book.pdf` up to
`GM Book/The_Charted_World_GMs_Book.pdf`; that copy is the shipped one.
The build adds a plain page after the cover (an inside cover), so Chrome's
two-page view, which puts odd pages on the left, shows the spreads paired.
Chrome's page box then reads one more than the printed page number.

How the build works (the docstring at the top of `build.py` has the markers):
- Each `##` heading is a **spread** and starts a new page. Art goes in
  comments right after the `##`: `<!-- opener: file.jpg [NN%] -->`,
  `<!-- spot: <h3-id or end> file.jpg -->`; `<!-- wide -->` drops the two
  columns; `<!-- blank-page -->` adds the ledger's blank last leaf (V.5).
- **Facing pages:** every spread but the first starts on a left-hand page;
  where a Part runs odd, WeasyPrint adds a plain page (`@page :blank`).
- **Parts:** each opens with a two-page divider (`PARTS` in `build.py`): a
  full-page painting on the left (`gmNNN_divider_*.jpg`; until it exists, a
  dark page with the title in a band) and a title page listing the Part's
  spreads on the right. Part III's painting is the map (`img/map.jpg`, the
  labeled hex map, `planning/archive/experimental/New World Hex (Charted).png`,
  as a 2400px JPEG).
- **Thumb tabs:** each Part (and the appendices and the index) has a colored
  tab on the outer page edge, one slot lower per Part (`TABS` in `build.py`).
  The build puts each Part's pages on named pages (`pII`, `pII-plate`,
  `pII-dvtitle`, `pII-blankleaf`) and writes their `@page` rules; the
  contents shows each Part's color. Full-bleed dividers and the plain filler
  pages WeasyPrint adds carry no tab.
- **Hesper's margin notes:** `<div class="hand" markdown="1">…</div>` after
  a paragraph sets a short note in her hand (brown, tilted, at the column's
  edge). Ten exist; they are approved text, written in autumn 1000.
- **Page references:** italic text that exactly matches a spread title
  (any case) gets "(p. N)", except a spread naming itself and anything in a
  quoted voice, letter or epigraph. Explicit `[links](#id)` get one too.
- The contents page lists the front matter, each Part with its spreads,
  the appendices and the index.
- **The index** (`index.md`) is built in two passes: every paragraph,
  list item and table cell gets an id, the build notes which entries each
  one mentions, lays the book out, reads off the page each starts on, and
  lays it out again with the index filled in at the back (so no earlier
  page moves). Ids rather than inserted anchors, because an extra inline
  element can shift line breaks. A mention in a paragraph that crosses a
  page break counts for the page it starts on. An entry's home spread is
  always listed, in bold. An entry that matches no page is reported when
  building. The whole build takes about two and a half minutes.

## Preparing new images

Save the original with its numbered file name into `../images/`, then run
`python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...` to write
the processed version into `img/` (crop openers to 2:1 and dividers to
8.5:11; cut sigils, `NN_sigil_<nation>.png`, out along their outer ring
as 400px transparent PNGs; lighten + cream-tint spots — see the top-level `CLAUDE.md` for the
exact rule). A `.png` original
is fine: the prepared file is always written as a `.jpg` of the same name,
which is what the markdown refers to. Don't pass the cover
or `map.jpg` to the script; they're used unchanged. After processing, add its
marker to the spread (openers and spots) or its name to `PARTS` (dividers).

## Open items

- Line-by-line proofread done 2026-11-23 (NEXT_STEPS item 11).
- Cross-book consistency check: done 2026-10-29, two rounds (see
  `../../../NEXT_STEPS.md`, item 7).
