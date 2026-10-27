# Gods of the Known World

A *Deities & Demigods*-style book for the Known World (Mystara), with every god converted to Old-School Essentials (OSE). It is **referee-only**: since 2026-10-27 each god's entry also carries the campaign write-up (nature, appearance, realm, worship, relationships, secrets, hooks) that used to be in the DM's Book, and the book has chapters for the Lords of Death and the Dragon Powers. Players get the player-facing version in each regional Player's Guide. It is one book in the *Known World* series of PDFs — see the series-wide `CLAUDE.md` two levels up (`GAZ00 The Known World - OSE/CLAUDE.md`) for shared house style and conventions across all three books.

## Files in this folder

- `gods.md`: **the source text of the book.** Edit this, then rebuild. It was exported from the Gods doc's current book tab. (That doc still has an older, out-of-date book tab from before Thothia and the Unmade were added — ignore or delete it; `gods.md` is the only source now, doc or no doc.)
- `build.py`, `style.css`: turn `gods.md` into `Gods_of_the_Known_World.pdf`.
- `cover.jpg`, `img/`: the cover and the 43 prepared images. `fonts/`: Uncial Antiqua and EB Garamond.
- `prepare_images.py`: processes a raw render from `../images/` into a build-ready file in `img/`, per the rules below.
- `Gods_of_the_Known_World_Art_Prompts.txt` (images 1–20), `..._2.txt` (21–32), and `..._3.txt` (33–43, Thothia and the Unmade): image prompts, as a file name on one line and the prompt on the next. Every image can now be regenerated from a saved prompt. Note: these prompt files use British spelling ("colour", "armour", "grey") consistently across all three — that's the established convention for this file specifically (prompt text for an image generator, not reader-facing prose), unlike the book text itself.

## Building the PDF

```
pip install weasyprint markdown
python build.py
```

WeasyPrint needs the Pango/GTK libraries. On Windows, install them as the WeasyPrint documentation describes (for example through MSYS2), or run the build under WSL.

How the build works:
- Each `##` heading is a chapter. Every chapter starts a new page except the Introduction and Pantheons of the Known World.
- Stat blocks are found automatically and boxed: the name line ("**Name** (Title) · *Tier* · Alignment"), the AC line, the ability-score line (starting "**S**"), and the "Casts as" line.
- Tables with 6 or more columns span the full page; others sit in a column.
- Chapter openers are matched by a keyword in the chapter title (the `openers` map in `build.py`). Spot illustrations go just before a matching `###` heading (the `spots` map). A new image needs an entry in one of these maps.

## Preparing new images

Save the original with its numbered file name into `../images/`, then run `python3 prepare_images.py NN_opener_name.jpg NN_spot_name.jpg ...` to write the processed version into `img/`:
- **Chapter openers** (`NN_opener_<chapter>.jpg`, full colour, 16:9): centre-crop to exactly 2:1.
- **Spot illustrations** (`NN_spot_<subject>.jpg`, black ink on white): lighten (each channel × 255/232, capped at 255), then multiply by the paper colour #fbf6ea so the white paper turns cream.
- The cover and the frontispiece (`01_frontispiece.jpg`) are used unchanged; don't pass them to the script.
- After processing, add the new file to the `openers` or `spots` map in `build.py` (see above).

## House style

- Page: cream #fbf6ea, dark red #8b1a1a Uncial headings, EB Garamond body, two columns.
- Header: "The Known World" at the top left, chapter title at the top right. Footer: "Gods of the Known World" and the page number.
- American spelling throughout ("honor", "armor") — the book briefly used British spelling after its first export, but the current `gods.md` is already converted and matches the rest of the series.

## Conversion rules (AD&D to OSE)

- Tiers: greater god HD 25–30, THAC0 2 [+17], saves D2 W2 P2 B2 S2; lesser god HD 20–24, THAC0 4 [+15], saves D3 W3 P3 B3 S3; demigod HD 15–19, THAC0 6 [+13], saves D4 W4 P4 B4 S5. Titans use the lesser tier. Heroes use their class level, capped at OSE's maximum.
- Keep the book's hp; HD = hp ÷ 8, clamped to the tier. AC: descending with ascending in brackets (19 − AC).
- Movement: inches × 10 = feet per turn, ÷ 3 per round. AD&D "/" is flying, "//" is swimming.
- Magic resistance becomes spell immunity, capped at 90%.
- Alignment: LG, LN, and NG become Lawful; N, CN, and CG become Neutral; every evil god becomes Chaotic.
- Monster THAC0 follows the OSE monster attack table by HD.
- Descriptions are rewritten in our own words, never copied from the book, and tie each god to its Known World region.
- New pantheons go just before the Quick Reference, and every god also gets a Quick Reference row.

## Decisions already made

- **Regions:** Ierendi (Hawaiian, new), Ethengar (Tengri, new), Ylaruam (Oasis Cities and the Path of the Lamp, new), Thothia (Egyptian), Alfheim, Rockhome, the Five Shires and the Broken Lands (Nonhumans' Deities), Heldann and the northern kingdoms (Norse), Thyatis, Minrothad and the Karameikan nobility (Greek), Karameikos natives (Celtic), Atruaghin Clans (American Indian), Thanegioth (Central American), Glantri (Melnibonéan: the Lords of Law and Chaos), Darokin (Nehwon, plus temples of many lands). The Unmade (the Cthulhu Mythos) is a cross-region chapter of bound, sleeping, or secretly-worshipped beings rather than a single land's pantheon.
- Atruaghin replaces the book's Hiawatha, as a demigod.
- Moorcock's and Leiber's named heroes are removed. Leiber's two wizards appear as the Seven-Eyed Gossip (Glantri) and the Eyeless Witch of the Marsh (Darokin). The Gods of Lankhmar are renamed the Old Gods of the City.
- The thirteen lesser lords of Chaos have invented stats and pacts.
- **Label anything not from *Deities & Demigods*** as new, invented, or a suggested house rule.
- Real faiths (Hawaiian, Tengri, Native, Aztec and Maya) are treated respectfully; the book's darkest details (such as Tlaloc's child sacrifices) are left out.
- The user's other *Known World* books were shared for **style only**; ignore their content about gods.

## Open items

- A line-by-line prose proofread has not been done.
- The `24_spot_gruumsh` image looks like a dwarf; it could be regenerated with "tusked orc face, no beard" added to its prompt.
