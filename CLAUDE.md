# Known World OSR — project scope

The full project: convert **every one of the fourteen original TSR Gazetteers**
(GAZ1–14), plus Thyatis and Alphatia from the *Dawn of the Emperors* boxed set
(split into GAZ15 and GAZ16), into new Old-School Essentials books — **plus an
entirely new GAZ00**, covering what's common to the whole campaign rather than
converting any single original gazetteer. That's 17 units in total. GAZ00 is
the only one finished so far.

Each regional gazetteer (GAZ01–16) becomes a **Player's Guide + DM's Book
pair** — no separate Gods book per region; `Gods of the Known World` (part of
GAZ00) already covers every land's pantheon. GAZ00 itself is the exception,
with three books instead of two (DM's Book, Player's Guide, and the Gods book).

**Gods: who reads what** (decided 2026-10-27). `Gods of the Known World` is
**referee-only**: every god's stats, powers and clerics, followed by its
campaign write-up (nature, realm, worship, relationships, secrets, hooks),
plus the Lords of Death and the Dragon Powers. The GAZ00 DM's Book keeps
only the cosmology's principles and the gods-by-region table, and points
there. **Each regional Player's Guide gets its own player-facing gods
section**: what a native of that land knows and believes about its gods,
with no secrets, since players aren't meant to read the Gods book.

## Status

| # | Gazetteer (TSR) | New name | Status |
|---|---|---|---|
| 00 | The Known World (new, campaign-wide) | — | ✅ Done — three books, in this repo (`GAZ00 The Charted World - OSR/`) |
| 01 | Karameikos | March of Valdren | 🟡 In progress (begun 2026-11-29): plan and names done (`NEXT_STEPS.md` item 12); folder `GAZ01 The March of Valdren - OSR/`. The October drafts are reference only (`reference/gaz01/`) |
| 02 | Ylaruam | Emirates of Qasirah | ⬜ Not started |
| 03 | Glantri | Principalities of Veyrecourt | ⬜ Not started |
| 04 | Ierendi | Kingdom of Corallis | ⬜ Not started |
| 05 | Alfheim | Sylvaine | ⬜ Not started |
| 06 | Rockhome | Deepcairn | ⬜ Not started |
| 07 | Northern Reaches | Skaldmark, Vesthavn, Austrheim, Sundvik | ⬜ Not started |
| 08 | Five Shires | The Five Hollows | ⬜ Not started |
| 09 | Minrothad | Saltmere Compact | ⬜ Not started |
| 10 | Orcs of Thar | The Shattered Reach | ⬜ Not started |
| 11 | Darokin | Republic of Callowmere | 🟡 ~50 character/location images prepared in Drive, no text, no PDFs, no build kit yet — earlier stage than Karameikos |
| 12 | Ethengar | Torghul Khanate | ⬜ Not started |
| 13 | Shadow Elves | The shadow elves (Umbreth) | ⬜ Not started |
| 14 | Atruaghin | Clans of Tavoruk | ⬜ Not started |
| 15 | Thyatis | Empire of Aurelion | ⬜ Not started (source: the *Dawn of the Emperors* boxed set, not yet split from Alphatia) |
| 16 | Alphatia | Empire of Caelanthe | ⬜ Not started (same source as 15) |

Per `planning/setting-decisions.md`'s 2026-10-13 decision log entry, the
agreed order is **Karameikos, then Darokin**, and only after GAZ00's own
`NEXT_STEPS.md` items 1–11 are finished. **All eleven are done as of
2026-11-23**: 1–7 by 2026-10-29 (the Shaman class, the DM's Book usability
review, the rules/consistency pass, smoothing the god entries, the DM's
Book's deferred items, the name changeover and the consistency check
across the three GAZ00 books), then 8 the DM's Book rework (2026-11-12),
9 the Gods book's art and layout (2026-11-22), 10 the Player's Guide
polish and 11 the deep proofread of all three books (both 2026-11-23).
GAZ00 is complete; Karameikos (March of Valdren) is next.

The gazetteer numbers and TSR titles in the first column are internal
labels only. Every book uses the new names, which
`planning/name-mapping.md` lists in full (decided 2026-10-27).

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

## Shared project files (apply across all 17 units, not just GAZ00)

- `NEXT_STEPS.md` — currently all GAZ00 items; will grow per-gazetteer
  sections as regional work starts.
- `planning/` — cosmology, timeline, and design decisions apply campaign-wide,
  not just to GAZ00. Every regional book should be checked against
  `planning/cosmology-decisions.md` and `planning/unified-timeline.md` the
  same way GAZ00's books are.
- `reference/` — gitignored; personal copies of copyrighted source material
  (the original Gazetteers, D&DG, X1, the OSE Demonic Grimoire). Grows as
  each gazetteer's `(Basic)` folder gets its PDF copied in, on demand, not
  all at once.
