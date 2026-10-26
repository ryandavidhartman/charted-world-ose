# Next steps

Folded in from `planning/project-overview.md` (the "next session" plan agreed
2026-10-17) and the open items noted while porting the project to Claude Code
and git on 2026-10-26. Each item below was checked against the *current*
`.md` sources before being listed as open — see the note under each.

## 1. Build the Shaman class (not started)

The plan: a base **Shaman** class (an OSE druid variant) in a **Player's
Guide appendix**, with region-specific variants there (Ethengar, Atruaghin)
and the humanoid / shadow-elf versions as DM-only material in the **DM's
Book**. The Gods book's own Shamans write-up should then shrink to a pointer
at the appendix instead of repeating the rules, and a broken DM's Book
reference should be fixed.

Checked against the current files (2026-10-26) — **none of this is done yet**:
- `gods/source/gods.md`: the Eternal Sky chapter still has the *full* inline
  "### Shamans" section (alignment, armor/shield, the drum, spirit journey,
  turning spirits) — not trimmed to a pointer.
- `Player Book/pgkit/pg.md`: no Shaman appendix exists. Several passages
  (Ethengar and Atruaghin homeland entries, the cleric section) say "a
  variant of the druid; ask your DM" with nothing to point to yet.
- `DM Book/dmkit/dm.md` line ~1374 still has the broken reference: *"see
  Shaman — OSE Druid Variant"* — that document doesn't exist anywhere in the
  project. This needs to point at the new PG appendix once it exists.

## 2. DM's Book usability review (not started)

The Player's Guide went through a fresh-eyes review loop (new-player
walkthrough agent + editor agent + canon/secrets checker, fix only
serious/medium findings, stop after 3 rounds or a clean pass). The DM's Book
never got the equivalent pass, framed around "can a referee find things
fast?" instead of "can a new player follow this?"

## 3. Rules check + cross-book consistency pass (partly spot-checked, not complete)

Named checkpoints from `planning/cosmology-decisions.md`:
- **Old Faith takes druids only, except Diancecht (Lawful) and Arawn
  (Chaotic), who also take clerics.** ✅ Spot-checked 2026-10-26 — `gods.md`
  has this exactly right (every other Celtic god says "Druids only";
  Diancecht's line reads "Druids and Lawful clerics"; Arawn has no druid-only
  restriction). The Player's Guide's worked example (Siobhan, a Lawful
  cleric of Diancecht, 6 hp) matches it too.
- **Lampkeepers are Lawful or Neutral.** ✅ Spot-checked 2026-10-26 — `gods.md`
  states this directly under the Path of the Lamp.
- **The newer Gods-book material** (the Shaman rules, and the new Clanggedin,
  Dumathoin, Abbathor entries) hasn't had a rules-balance check against the
  OSE conversion rules in the top-level `CLAUDE.md`.
- No broader pass has been run across all three books for terminology,
  calendar dates, or cross-references beyond the two points above.

## 4. Karameikos regional books (drafted pre-rename, needs updating — not started)

`GAZ01 The Grand Duchy of Karameikos - OSE/` already has
`Karameikos_DMs_Book.pdf` and `Karameikos_Players_Guide.pdf`, but they're
dated **Oct 11**, before the Oct 16–17 cosmology/naming decisions. They
almost certainly still use the original gazetteer names (Halav, Petra,
Zirchev, Traladaran, Blackmoor, etc.) rather than the Tuath/Celtic names
decided afterward (Cú Chulainn, Scáthach, the Master of the Hunt, Tuath,
Ys-Morath — see `planning/cosmology-decisions.md`). This wasn't ported into
the new git repo; it's still only in the old Google Drive location. Treat
this as a rework of existing drafts, not a from-scratch write — and it's
explicitly the *last* item in the agreed order, after 1–3 above are done.

## Other open items (from each book's own CLAUDE.md)

- **Gods of the Known World:** no line-by-line prose proofread yet;
  `24_spot_gruumsh` reads as a dwarf, not an orc, and could be regenerated
  with "tusked orc face, no beard" added to its prompt; images 33–43
  (Thothia, the Unmade) are built and wired into `build.py` but have no
  saved prompts in the art-prompt `.txt` files.
- **DM's Book / Player's Guide:** no line-by-line prose proofread yet.

## Reference

- `planning/project-overview.md` — where things lived before the git move
  (now superseded by this repo's own structure — see the note at its top),
  and the full session log this plan was drawn from.
- `planning/cosmology-decisions.md` — the design rulebook (the Maker, the
  Unmade as the Cthulhu Mythos beings, gods born from prayer, Ys-Morath
  replacing Blackmoor, the Tuath names, hero/god swaps). The source to check
  future content against for consistency.
