# Gods of the Charted World

A *Deities & Demigods*-style book for the Charted World (Mystara), with every god converted to Old-School Essentials (OSE). It is **referee-only**: since 2026-10-27 each god's entry also carries the campaign write-up (nature, appearance, realm, worship, relationships, secrets, hooks) that used to be in the GM's Book, and the book has chapters for the Lords of Death and the Dragon Powers. Players get the player-facing version in each regional Player's Guide. It is one book in the *Charted World* series of PDFs — see the series-wide `CLAUDE.md` two levels up (`GAZ00 The Charted World - OSR/CLAUDE.md`) for shared house style and conventions across all three books.

## Files in this folder

- `gods.md`: **the source text of the book.** Edit this, then rebuild. It was exported from the Gods doc's current book tab. (That doc still has an older, out-of-date book tab from before Thothia and the Unmade were added — ignore or delete it; `gods.md` is the only source now, doc or no doc.)
- `build.py`, `style.css`: turn `gods.md` into `Gods_of_the_Charted_World.pdf` (copy it up to `../` to ship).
- `cover.jpg`, `img/`: the cover and the prepared images (43 before item 9). `fonts/`: Uncial Antiqua and EB Garamond.
- `prepare_images.py`: processes a raw render from `../images/` into a build-ready file in `img/`, per the rules below.
- `Gods_of_the_Charted_World_Art_Prompts.txt` (images 1–20), `..._2.txt` (21–32), `..._3.txt` (33–43, Thothia and the Unmade), and `..._4.txt` (44 on, item 9's portraits, dividers and plates, one Part at a time): image prompts, as a file name on one line and the prompt on the next. Every image can now be regenerated from a saved prompt. Note: these prompt files use British spelling ("colour", "armour", "grey") consistently across all three — that's the established convention for this file specifically (prompt text for an image generator, not reader-facing prose), unlike the book text itself.

## Building the PDF

```
pip install weasyprint markdown
python build.py
```

WeasyPrint needs the Pango/GTK libraries. On Windows, install them as the WeasyPrint documentation describes (for example through MSYS2), or run the build under WSL.

How the build works (since NEXT_STEPS item 9, 2026-11-15: the GM's Book system; the docstring at the top of `build.py` has the details):
- `python3 build.py --draft` shows a labeled dashed box wherever art is still missing, and prints each Part's last page and whether a blank page follows it (a place for a plate). Without `--draft`, missing art is simply left out. A full build takes about 80 seconds (two layout passes, for the index).
- **Front and back:** the Introduction, Using Deities and Pantheons chapters come first; the Quick Reference, the Appendix and the index come last.
- **Parts:** every pantheon chapter is a Part (`PARTS` in `build.py`, I–XIII, in the book's existing order). Part XIII, *Powers Beyond the Lands*, holds the Lords of Death, the Dragon Powers and the Unmade. Each Part opens with a two-page divider: a full-page painting on a left-hand page (`img/NNN_divider_<name>.jpg`, the name being the last word of the `divider_*` art name in `PARTS`; until it exists, a dark page with the title in a band) and, facing it, a title page listing the Part's beings with page numbers, greater gods in bold. A Part's later chapters start on a left-hand page.
- **Entries:** a `###` whose first paragraph is a stat-block name line with a tier (Greater god, Lesser god, Demigod, Titan, Hero) is a statted being (204 of them) and gets a portrait. A tiered name line that is not the first paragraph under its own `###` gets no portrait. **Greater gods** start a new page: their name, a full-width portrait 5.3in tall (draw them landscape, about 4:3), then stat block and write-up in two columns; a short (under 80 words) un-statted section just before one moves to the new page with it. **Everyone else** gets a 2.4in square column portrait, kept together with the name and stat block.
- **Portraits** are found by file name: `img/NNN_portrait_<slug>.jpg`, the slug being the entry's name in ASCII, lowercase, with a leading "The" dropped and other characters as underscores (Māui → `maui`, Kün Ana and Ay Ata → `kun_ana_and_ay_ata`). No build edit is needed. Older spots that already show a being are reused through `PORTRAIT_ALIASES`.
- **Spots** for un-statted sections (and the Tengri sky horse) are in `SPOTS`. **Openers** are in `OPENERS`, or found as `img/NNN_opener_<slug of the chapter title>.jpg`.
- **Plates:** `<!-- plate: NNN_plate_x.jpg -->` anywhere in a chapter puts a full-page ink plate on the page after it, for a blank page before the next divider.
- **Page references:** italic text that exactly matches a chapter or entry title gets "(p. N)" (not inside stat blocks or the entry itself).
- **Index:** generated, not hand-kept: every statted being, glossed by its title, tier and Part, with each page its name appears on and its own entry in bold. Names that are common words (`NO_SEARCH`: Set, Death, Hate, Pan…) list only their own entry.
- Stat blocks are found automatically and boxed: the name line ("**Name** (Title) · *Tier* · Alignment"), the AC line, the ability-score line (starting "**S**"), and the "Casts as" line. Tables with 6 or more columns span the full page.

## Preparing new images

Save the original with its numbered file name into `../images/`, then run `python3 prepare_images.py NNN_portrait_name.jpg ...` to write the processed version into `img/` (a `.png` original is fine; the output is always a `.jpg` of the same name):
- **Chapter openers** (`NN_opener_<chapter>.jpg`, full colour): centre-crop to exactly 2:1.
- **Part dividers** (`NNN_divider_<name>.jpg`, full colour): centre-crop to 8.5:11.
- **Spots, portraits and plates** (`_spot_`, `_portrait_`, `_plate_`; black ink on white): lighten (each channel × 255/232, capped at 255), then multiply by the paper colour #fbf6ea so the white paper turns cream.
- The cover and the frontispiece (`01_frontispiece.jpg`) are used unchanged; don't pass them to the script.
- Portraits and dividers need no build edit; a plate needs its marker in `gods.md`, a spot its `SPOTS` entry.
- `img/260_plate_shape_of_the_world.png` and `img/261_spot_god_cycle.png` are copies of the GM's Book diagrams (gm144, gm145; transparent PNGs, so the page's paper shows through), drawn by `GM Book/gmkit/make_diagrams.py`; recopy them after redrawing. They are not prepared images: copy them as they are. The god cycle sits in *Where the gods are strong* as a raw `<figure>` in `gods.md`, because the front chapters don't use `SPOTS`.

## House style

- Page: cream #fbf6ea, dark red #8b1a1a Uncial headings, EB Garamond body, two columns.
- Header: "The Charted World" at the top left, chapter title at the top right. Footer: "Gods of the Charted World" and the page number.
- American spelling throughout ("honor", "armor") — the book briefly used British spelling after its first export, but the current `gods.md` is already converted and matches the rest of the series.

## Conversion rules (AD&D to OSE)

- Tiers: greater god HD 25–30, THAC0 2 [+17], saves D2 W2 P2 B2 S2; lesser god HD 20–24, THAC0 4 [+15], saves D3 W3 P3 B3 S3; demigod HD 15–19, THAC0 6 [+13], saves D4 W4 P4 B4 S5. Titans use the lesser tier. Heroes use their class level, capped at OSE's maximum.
- Keep the book's hp; HD = hp ÷ 8, clamped to the tier. AC: descending with ascending in brackets (19 − AC).
- Movement: inches × 10 = feet per turn, ÷ 3 per round. AD&D "/" is flying, "//" is swimming.
- Magic resistance becomes spell immunity, capped at 90%.
- Alignment: LG, LN, and NG become Lawful; N, CN, and CG become Neutral; every evil god becomes Chaotic.
- Monster THAC0 follows the OSE monster attack table by HD.
- Descriptions are rewritten in our own words, never copied from the book, and tie each god to its Charted World region.
- New pantheons go just before the Quick Reference, and every god also gets a Quick Reference row.

## Decisions already made

- **Regions:** Ierendi (Hawaiian, new), Ethengar (Tengri, new), Ylaruam (Oasis Cities and the Path of the Lamp, new), Thothia (Egyptian), Alfheim, Rockhome, the Five Shires and the Broken Lands (Nonhumans' Deities), Heldann and the northern kingdoms (Norse), Thyatis, Minrothad and the Karameikan nobility (Greek), Karameikos natives (Celtic), Atruaghin Clans (American Indian), Thanegioth (Central American), Glantri (Melnibonéan: the Lords of Law and Chaos), Darokin (Nehwon, plus temples of many lands). The Unmade (the Cthulhu Mythos) is a cross-region chapter of bound, sleeping, or secretly-worshipped beings rather than a single land's pantheon.
- Atruaghin replaces the book's Hiawatha, as a demigod.
- Moorcock's and Leiber's named heroes are removed. Leiber's two wizards appear as the Seven-Eyed Gossip (Glantri) and the Eyeless Witch of the Marsh (Darokin). The Gods of Lankhmar are renamed the Old Gods of the City.
- The thirteen lesser lords of Chaos have invented stats and pacts.
- **Label anything not from *Deities & Demigods*** as new, invented, or a suggested house rule.
- Real faiths (Hawaiian, Tengri, Native, Aztec and Maya) are treated respectfully; the book's darkest details (such as Tlaloc's child sacrifices) are left out.
- The user's other *Charted World* books were shared for **style only**; ignore their content about gods.
- The `24_spot_vashnak` image stays as it is (decided 2026-10-27); since 2026-11-21 Vashnak's entry uses the new landscape portrait `110_portrait_vashnak` instead, and the old spot is unused.

## Open items

- Line-by-line proofread done 2026-11-23 (NEXT_STEPS item 11).
