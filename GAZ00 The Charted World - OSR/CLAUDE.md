# The Charted World (GAZ00, OSR)

GAZ00 is one of 17 units in the full project (see `../CLAUDE.md` at the repo
root for the whole scope and status of the other sixteen) — the only one that
isn't a conversion of an original TSR Gazetteer. It's new material covering
what's common to the whole campaign: a three-book PDF series for an
Old-School Essentials (OSE) take on the Charted World (Mystara), set in 1000
AC. Each book is a self-contained Python/WeasyPrint build in its own kit
folder, with its own `CLAUDE.md` for the details specific to that book.

## The three books

| Book | Kit folder | Shipped PDF |
|---|---|---|
| Player's Guide | `Player Book/pgkit/` | `Player Book/The_Charted_World_Players_Guide.pdf` |
| GM's Book | `GM Book/gmkit/` | `GM Book/The_Charted_World_GMs_Book.pdf` |
| Gods of the Charted World | `gods/source/` | `gods/Gods_of_the_Charted_World.pdf` |

Open a kit folder to work on that book — its `CLAUDE.md` there has the chapter
list, image maps, and open items. This file only covers what's shared across all
three.

## Planning and next steps

- `../NEXT_STEPS.md` (repo root): the current task list, folded in from the
  plan below and checked against the actual `.md` files as of 2026-10-26.
  Start here before picking up new work.
- `../planning/` (repo root): the design-decision record from the project's
  time as a set of Claude Docs — `cosmology-decisions.md` (core cosmology,
  Ys-Morath/Tuath naming, hero/god swaps — the design authority),
  `unified-timeline.md` (the full era-by-era timeline — the dates
  authority), `timeline-faithful-pass.md` and `setting-decisions.md` (older,
  superseded layers kept for reasoning and GM secrets not carried forward
  elsewhere), and `project-overview.md` (session log, with a note at its top
  marking which sections are superseded by this repo's own structure). See
  `../NEXT_STEPS.md`'s Reference section for which source wins when two
  disagree.

## Common build steps

Each kit folder has its own `<name>.md` source, `build.py`, `style.css`,
`cover.jpg`, `img/`, and `fonts/` (Uncial Antiqua + EB Garamond, identical copies
in all three kits). To build any one of them:

```
cd <kit folder>
pip install weasyprint markdown
python3 build.py
```

WeasyPrint needs the Pango/GTK libraries. On Windows, install them as the
WeasyPrint docs describe (e.g. via MSYS2), or run the build under WSL — this
machine's WSL already has them, so only `pip install` is needed there.

After a successful build, copy the new PDF from the kit folder up to the book's
own folder (the paths in the table above) — that's the one treated as "shipped."

## One source of truth

Each book's `.md` file is the real source; edit that, then rebuild. The Player's Guide
kit's `README.txt` still names the old Claude Doc it was exported from — those
docs are now archive-only. Don't edit them expecting it to reach the PDF; re-export over
the `.md` file instead if a doc ever needs to be the source again.

## Publishing a finished PDF to Drive

This repo is the working copy; Google Drive (`/mnt/c/Users/RyanD/Google
Drive/The Known World/...`) is only used as a distribution/sharing copy now
— see `planning/archive/project-overview.md`'s note at its top. If you do copy a
freshly built PDF into a Drive-synced folder: **Drive sync can silently
revert it to the previous version.** Wait a couple of minutes after copying,
then check the file's size against the one you just built; if it reverted,
copy it again.

## Shared house style

- Page: cream `#fbf6ea`, dark red `#8b1a1a` Uncial headings, EB Garamond body,
  two columns.
- Header: "The Charted World" (series name) at top left, chapter title at top
  right. Footer: the individual book's title (not the series name) and the page
  number.
- `style.css` is forked per book from a common base — each adds its own footer
  label and small per-book rules (e.g. the GM's Book and Player's Guide add an
  `h4` level and a full-bleed `mappage` layout that the Gods book doesn't need).
  Keep deltas between the three small and intentional; don't let them drift
  without a reason.
- American spelling throughout ("honor", "armor") — this was flagged as an open
  item during the Gods book's port but all three `.md` files already use
  American spelling, so it's resolved.

## Images

All three books follow the same prepared-image convention (documented in each
kit's own `CLAUDE.md`, with a `prepare_images.py` script in each kit folder):
- **Chapter openers** (`NN_opener_<name>.jpg`, full colour): centre-crop to 2:1.
- **Spot illustrations** (`NN_spot_<name>.jpg`, black ink on white): lighten
  each channel by ×255/232 (capped at 255), then multiply by the paper colour
  `#fbf6ea` so the white paper turns cream.
- Raw/original renders live in each book's own `images/` folder next to its kit
  folder (e.g. `GM Book/images/`), one level up from `img/`.
- The GM's Book and Player's Guide both place `img/map.jpg` as a full-bleed
  page early in the book, captioned "The Charted World, 1000 AC." Since
  2026-10-27 these are the project's own maps from `planning/archive/experimental/`:
  the Player's Guide uses `New World Stylized 4x.jpg` (a 4× Real-ESRGAN upscale of `New World Stylized.jpg`) resized to 3000px wide, and the GM's
  Book uses `New World Hex (Charted).png` (the labeled `New World Hex.png` with its legend title and "Broken Land" key repainted, 2026-11-13), converted to a 2400px JPEG.
  Don't recrop or reprocess them. (The GM's Book's Part III page shows
  `img/map_framed.jpg`, which `gmkit/make_map_frame.py` makes from `map.jpg`.)
- Covers and frontispieces are used unchanged in every book, except the GM's
  Book cover, which `gmkit/make_cover.py` draws (2026-12-12).

## Open items (series-wide)

See `../NEXT_STEPS.md` — it supersedes this section.
