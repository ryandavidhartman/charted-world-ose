# The March of Valdren (GAZ01, OSR)

The regional books for Valdren (TSR's Karameikos): a Player's Guide (~32 pp.)
and a GM's Book (~64 pp.), written fresh in GAZ00's style and canon. The plan,
outlines and steps are in `../NEXT_STEPS.md` item 12; the names are in
`../planning/archive/name-mapping.md` ("Valdren (GAZ1 regional books)").

- `images/`: the user's own art for these books: `valdren_cover.jpg` (the
  cover, the ford, 2026-12-05), `valdren_cover_old.jpg` (the earlier cover,
  its painted map relettered "Mara's Rest"), `valdren_cover_draft.jpg` (that
  one as painted for the October drafts) and
  `valdren_overview_map.png` and `valdren_detail_map.png` (our redraws of
  GAZ1's overview map and its big hex map).
  The GM's Book's own art is in `GM Book/images/`, including
  `valdren_gm_map.png`, the referee's map (the detail map with hex numbers and
  keyed sites: `tools/redraw/gaz01_detail_gm.json`).
- Sources (not in git, in `../reference/gaz01/`): TSR's GAZ1 PDF and map
  scans, the October 2026 drafts (pre-rename; a quarry, not a source of
  canon), and the images those drafts used, which are GAZ1's own art.
  The maps' work data lives there too: `overview_work/`, `detail_work/` and
  `city_work/`, as `tools/redraw/` wrote them (rerun its scripts to remake
  any map).
- Kits to come: `Player Book/pgkit/` and `GM Book/gmkit/`, each built the
  GAZ00 way (see `../GAZ00 The Charted World - OSR/CLAUDE.md`).

The character generator (`../player-website/`) reads the Player's Guide's
chapter *Making a Valdrenese character*: after changing that chapter, run
`npm run extract` and `npm run smoke` there (its README says how).

Canon comes from GAZ00 first: `../planning/cosmology-decisions.md`,
`../planning/archive/unified-timeline.md`, and the three GAZ00 books. Where GAZ1 and
GAZ00 disagree, GAZ00 wins; ask the user when it's a new call.
