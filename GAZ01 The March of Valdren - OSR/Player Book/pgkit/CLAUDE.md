# The March of Valdren — Player's Guide

The player-facing regional book for Valdren (~32 pp.): what a native knows and
believes, no secrets. Plan, outline and steps: `../../../NEXT_STEPS.md` item 12.
Names: `../../../planning/archive/name-mapping.md` ("Valdren (GAZ1 regional books)").
House style and conventions: `../../../GAZ00 The Charted World - OSR/CLAUDE.md`.

## Files

- `pg.md`: **the source text.** Edit this, then rebuild. The first two lines
  (title, then a date line) are dropped by the build.
- `build.py`, `style.css`: GAZ00's Player's Guide build. Everything specific to
  this book is in the `BOOK` settings at the top of `build.py`: titles, cover
  text, which chapter the map follows, the chapters whose `###` headings go in
  the contents, and where each piece of art goes (`openers`, `spots_h2`,
  `spots_h3`). A new image needs an entry there.
- `index.md`: the glossed index (term | names | gloss | home heading), as in
  GAZ00. Glosses use only what this book tells players.
- `cover.jpg`: `../../images/valdren_cover.jpg`, the ford cover (raw render
  `../images/cover_ford.png`). `style.css` lays a dark wash over its top fifth
  (the `.cover` background's gradient) so the red title reads on the sunset.
  The earlier cover is `valdren_cover_old.jpg`.
- `img/map.jpg`: `../../images/valdren_overview_map.png`, our own redrawn
  overview (`../../../tools/redraw/redraw_hexmap.py` with `gaz01_overview.json`,
  which places the main towns and draws the key and scale bar), saved as JPEG.
- `map_note.md`: the short *Valdren and its neighbors* text the build sets under
  the overview map, on the same page. Not indexed.
- `img/map_detail.jpg`: `../../images/valdren_detail_map.png` turned 90° (north
  to the page's left), the full-page detailed map after the chapter named in
  `BOOK['detail_map_after']`. Remake the PNG with
  `../../../tools/redraw/redraw_detail.py` (spec `gaz01_detail.json`), then
  rotate it into `img/` again.
- `img/plan_glasshaven.jpg`, `plan_kestrel.jpg`, `plan_tairsey.jpg`: the town
  plans (`../../images/*_plan.png`, from `../../../tools/redraw/redraw_city.py`
  with `gaz01_glasshaven.json`, `gaz01_kestrel.json`, `gaz01_tairsey.json`),
  sharing one page after the chapter in `BOOK['plans_after']`.
- `maps.py`: writes `The_March_of_Valdren_Maps.pdf` (gitignored), the five maps
  (overview, detail, three town plans) one to a page, upright, from
  `../../images/`. Rerun it after remaking any map, and copy it up beside the
  guide.
- `prepare_images.py`: turns raw renders in `../images/` into build-ready files
  in `img/`, as in GAZ00. `CROP_TOP` sets an opener's crop offset when the
  centre crop would cut something off. Unlike GAZ00's, it also **grades every
  opener** toward GAZ00's colour (`grade()`: saturation scaled toward
  `TARGET_SAT`, a little contrast and warmth), since our openers render paler;
  always place openers through it, never by copying a render into `img/`.
  The art's style lines (openers, and GAZ00's black-and-white spot line) are
  at the top of `../The_March_of_Valdren_Players_Guide_Art_Prompts.txt`.
- `fonts/`: Uncial Antiqua and EB Garamond.

## Building

```
python3 build.py      # writes The_March_of_Valdren_Players_Guide.pdf (not tracked in git)
```
After every build, copy the PDF up to `../The_March_of_Valdren_Players_Guide.pdf`:
that's the shipped copy the user opens. Both are gitignored.

The build lays the book out twice (the second pass fills in the index's page
numbers), as in GAZ00.
