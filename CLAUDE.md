# The Charted World (OSR) — project guide

**Start here: `planning/todo.md`** — the one ordered work list. Work it one
item at a time. `planning/README.md` says what every other planning file is.

## What this is

A commercial-quality tabletop RPG setting for Old-School Essentials-compatible
play, called **The Charted World**: an invented, Earth-sized world with four
inhabited continents (the Cold West, the Middle Lands, the Wide East, the
Green South), two polar landmasses and 19 regions. Layout and approved names:
`planning/new-world.md`. Draft maps: `planning/world-draft/`. Generator:
`tools/worldgen/`.

The goal is a book that is fun to read and can be sold. The original plan
(converting the fourteen TSR Gazetteers) was replaced on 2026-12-14 after an
IP review: the old design sat too close to TSR's Mystara and to Moorcock,
Leiber and Derleth. **The old region list, status table and TSR numbering
(GAZ01–16) are retired.** The 19-region list is the plan.

## IP rules (decided 2026-12-14; full text and audit in `planning/ip-rules.md`)

1. Archetypes may repeat (elves, dwarves, Vikings, Romans); founding
   stories, distinctive institutions and political relationships must be new.
2. New map from scratch.
3. No Mystara-specific inventions.
4. History starts from real historical models, not from the Gazetteers.
5. Design first; compare against the Gazetteers only afterward, once.
6. No Moorcock, Leiber or Derleth names or portrayals (a few logged nods are
   allowed: `planning/nods.md`).
7. Gods from real mythology, with stats and prose written by us, not adapted
   from *Deities & Demigods*.
8. An asset register for every image, map and font; a lawyer reviews before
   release.

**Keep:** the cosmology and theology, the ledger format and narrator, the
referee-only truth boxes, the Secrets Register.

## The books

**Finished, but being revised onto the new world** (plan: `planning/fix-plan.md`):
GAZ00 *The Charted World* (GM's Book, Player's Guide, and the Gods book, in
`GAZ00 The Charted World - OSR/`) and GAZ01 *The March of Valdren* (Player's
Guide and GM's Book, in `GAZ01 The March of Valdren - OSR/`; to become Tuathmor).

**Not yet written:** regional books for the other regions of the 19-region
list. Which regions get a book pair is decided region by region. Each nation's
story is designed first (rule 5), then written. Each regional book is a
**Player's Guide + GM's Book pair**, with no separate Gods book per region.

**Gods: who reads what** (decided 2026-10-27). `Gods of the Charted World` is
**referee-only**: every god's stats, powers and clerics, followed by its
campaign write-up (nature, realm, worship, relationships, secrets, hooks).
The GM's Book keeps only the cosmology's principles and the gods-by-region
table. **Each regional Player's Guide gets its own player-facing gods
section**: what a native of that land knows and believes, with no secrets.

Each book kit follows the pattern in `GAZ00 The Charted World - OSR/CLAUDE.md`:
its own top-level folder, a kit subfolder with `<name>.md`, `build.py`,
`style.css`, `fonts/`, `img/`, and its own `CLAUDE.md`.

## Where things are

- `planning/` — see `planning/README.md`. Current files are in the folder
  root; `planning/archive/` holds the old Mystara-derived world and the
  finished pre-rebuild history (`NEXT_STEPS.md`). **Archive files are not
  authoritative.** Check new work against `planning/ip-rules.md`,
  `planning/new-world.md` and `planning/cosmology-decisions.md`.
- `reference/` — gitignored; personal copies of copyrighted source material
  (the original Gazetteers, D&DG, X1, the OSE Demonic Grimoire, the faithful-
  pass timeline). Never track these in git.
- `tools/worldgen/` — the map generator.

## Drive folder naming — what to trust, what to leave out of git

In `/mnt/c/Users/RyanD/Google Drive/The Known World/`, each gazetteer has up
to two folders:
- **`GAZxx ... (Basic)`** — the **original TSR Gazetteer**, a copyrighted,
  commercially published product (PDF, often with a map zip). This is
  reference material to convert *from*, never content to track in git. Treat
  it exactly like the books already in `reference/`: a personal copy, kept
  local, gitignored. (Confirmed by checking one: `GAZ02 ... (Basic)` holds
  `GAZ2-9194-The_Emirates_of_Ylaruam.pdf` — a TSR product code, same pattern
  as the Deities & Demigods and X1 PDFs already in `reference/`.)
- **`GAZxx ... - OSR`** — **this project's own converted content**: your
  prose, your prepared art, eventually a build kit. This is what gets
  migrated into this repo, the same way GAZ00 was (see
  `GAZ00 The Charted World - OSR/CLAUDE.md` for exactly how that migration and
  its build pipeline work — every future gazetteer should follow the same
  pattern: its own top-level folder here, named `GAZxx <new name> - OSR`
  (both the repo and Drive use the generic OSR label; the Drive folders
  were renamed from `- OSE` on 2026-12-13),
  its own kit subfolder with
  `<name>.md`/`build.py`/`style.css`/`fonts/`/`img/`, its own `CLAUDE.md`).

When a `- OSR` folder's `images/` mixes your own prepared art with scans from
the original product (as `GAZ11 Darokin - OSR/images/` currently does), sort
that out *before* migrating: your art goes into the repo, the scans go into
`reference/` instead.

