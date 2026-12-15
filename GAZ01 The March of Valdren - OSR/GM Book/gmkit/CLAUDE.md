# The March of Valdren — GM's Book

The referee's regional book for Valdren (~64 pp.): the truth behind the Player's Guide, told by four
narrators (`../narrator-profile.md`). Plan and outline: `../../../NEXT_STEPS.md` item 12. Names:
`../../../planning/archive/name-mapping.md`. House style: `../../../GAZ00 The Charted World - OSR/CLAUDE.md`.

## Files

- `ch1.md` … `ch14.md`: **the source text**, one chapter each. Edit these, then rebuild.
- `build.py`: the whole book (`The_March_of_Valdren_GMs_Book.pdf`, gitignored; copy it up to `../`
  to ship): cover, contents (each chapter with its teller, from its narrator line), the chapters,
  and the index. Italic text that is exactly a chapter title becomes a page reference, "(p. N)".
  Takes about a minute (it lays the book out twice, for the index's page numbers).
- `build_prototype.py`: one chapter or a few, fast (`python3 build_prototype.py ch9.md`), laid
  out exactly as the whole book. Its docstring lists the markers (opener, spot, plate, wide).
- `index.md`: the glossed index (term | names | gloss | home heading, which may be a ##, ### or
  #### heading). Glosses may tell secrets: this is the referee's book.
- `style.css`: GAZ00's GM's Book style, plus this book's table classes: `lesser`, `secrets`,
  `mapkey`, `enc` (full width; the last three may break across pages).
- `cover.jpg`: the cover painting (prompt COVER in `../The_March_of_Valdren_GMs_Book_Art_Prompts.txt`).
  Until it exists the cover is plain dark.
- `img/`: the art, from `../images/*.png` by `prepare_images.py`. The referee's map,
  `img/gm_map_referee.jpg`, is `../images/valdren_gm_map.png` turned 90° (north to the page's
  left); remake it with `../../../tools/redraw/redraw_detail.py` and the spec
  `gaz01_detail_gm.json`. The Glasshaven referee's plan and the sea cave are `redraw_city.py`
  and `draw_cave.py`.
