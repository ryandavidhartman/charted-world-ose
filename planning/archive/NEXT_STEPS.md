# Next steps

Folded in from `planning/project-overview.md` (the "next session" plan agreed
2026-10-17) and the open items noted while porting the project to Claude Code
and git on 2026-10-26. Each item below was checked against the *current*
`.md` sources before being listed as open — see the note under each.

**Order (decided 2026-10-27, revised 2026-10-29):** items 1–7 are done
(item 7 finished 2026-10-29). The three GAZ00 books are good but not yet
great, so items 8–11 (a quality pass on each book, then a deep proofread)
come next, in that order. The March of Valdren books (item 12) wait until
those are done and the user says so. (All done; item 12 begun 2026-11-29.)


## 1. Build the Shaman class (done 2026-10-27)

Decided (2026-10-26, spell list confirmed 2026-10-27): a base **Shaman**
class, an OSE druid variant (*Player's Book* p52): alignment as the god allows,
leather + wooden shield + the god's favored weapon, the drum as holy symbol,
a 7th-level spirit journey, turns spirits/ghosts instead of undead, casting
from the **druid list with a few level-matched swaps for cleric spells**.

Built 2026-10-27:
- **Player's Guide, *Appendix: The Shaman*** (last chapter, one page): the
  base class, plus the playable **Torghul** shaman (böö/udgan; a western
  tenger as patron, read through omens; *warp wood*, *tree shape*, *speak
  with plants*, *pass plant* → *bless*, *remove curse*, *protection from evil 10'
  radius*, *commune*) and the **clan shaman** of Tavoruk (vision relics,
  true name vs charm, duty to the clan; *heat metal*, *water breathing*,
  *protection from plants and animals* → *bless*, *remove curse*, *commune*). The homeland entries,
  *Classes in the Known World* and both "For shamans" lines now point to it;
  the holy symbols there are now drums (sky-disc / clan animal).
- **GM's Book, *Rules of the Known World* → Classes:** the broken *"Shaman —
  OSE Druid Variant"* reference is fixed, and two NPC write-ups added:
  **Shadow-elf shamans** (Aelvorn, Neutral, max 9th, crystal-star symbol,
  kingmakers since Tarasfir, the "older than the sun" secret, Lolth's
  outcasts; *entangle*, *tree shape*, *speak with plants*, *pass plant* → *light*,
  *continual light*, *protection from evil 10' radius*, *commune*) and
  **Humanoid shamans** (level caps per god, reversed spells, Grokhar vs
  Gruumsh, +1 HD per 2 levels, the Unmade answering those who reach too deep).
- **Gods book:** the Eternal Sky's *Shamans* section is now a pointer; the
  Tavoruk, humanoid and Aelvorn entries point to the new write-ups.

Checked 2026-10-27 against the *OSE Player's Book* (May 2026 edition, now
in `reference/`): weapons, armor, hit die and spell names match. Two swaps
named spells the druid list doesn't have (*plant door*, *dissolve*) and were
replaced with *speak with plants* (4th) and *protection from plants and
animals* (5th). The appendix now also says which of the druid's own
abilities a shaman keeps (shape change, charm immunity, pass without trace
and path-finding in home terrain, languages) and drops the druid's
nine/three/one limit at 12th level and above.

Balance checked under item 3 (2026-10-27): spirit journey once a month;
the clan shaman's true-name protection from 7th level.

## 2. GM's Book usability review (done 2026-10-27, three rounds)

The Player's Guide went through a fresh-eyes review loop (new-player
walkthrough agent + editor agent + canon/secrets checker, fix only
serious/medium findings, stop after 3 rounds or a clean pass). The GM's Book
review asks "can a referee find things fast?" instead.

Round 1 (a single read-through, not the agent loop) fixed:
- The contents page now lists each chapter's sections (two columns, one page).
- In-book cross-references are links with page numbers, as in the Player's Guide.
- The secrets register follows the at-a-glance table's nation order, and gained
  rows, from material already in the books, for Deepcairn, Callowmere,
  Torghul, the Tavoruk clans and Caelanthe. The Five Hollows and Kesaria have
  no secrets anywhere yet; their regional books should add them.
- The at-a-glance table's Gazetteer column is gone (GAZ numbers are internal).
- Kelvin → Kestrel, and missed "Stefan" → Aurek (timeline, PG name list).

Round 2 (2026-10-27, the three-agent loop: referee walkthrough, editor,
canon/secrets checker) fixed the serious and medium findings: a stray
"[image: …]" placeholder printing on p. 4; the secrets register split to
one secret per row, with two Player's-Guide leaks reworded (the Tuath's
Nekharan past, Arawn and the Tuath's dead); the gods-by-region table now
names each region's Gods-book chapter; *Where the gods are strong* is
summarized under Clerics and faith; the Unmade's name rule and the humanoid
shamans' level caps are bullets; dragon enmity is "as old as the War of the
Gods" (both books); Dread Island renamed (now Greyholm, see round 3), Torghul Khanate
(singular), Hjartar League; timeline fixes (Deepcairn 1492, Marrow's title).

Decided after round 2 (2026-10-27): "the Pale Ones" are elves and human
settlers alike (GAZ3 says so; both books aligned); Vardon Mercer and
"Emirates of Qasirah" kept, name-mapping.md corrected; the last TSR place
names in GAZ00 renamed and added to name-mapping.md (Bramton, Alderwick,
Qarasu Valley, the Red Holds, Ogrefell, Ravenhorn Pass, Saltrest, Maldred's
Landing, Cinderholm, the Eldwood, the Wailani), plus leftover "Sardal" →
Stonegate.
Round 3 (2026-10-27) found nothing serious. Fixed: a doubled sentence in
Shadow-elf shamans; three more register rows split to one secret each, and
the Shattered Reach row now says where the stolen Elder Sign is (unknown);
the gods-by-region chapter column completed (Callowmere, Saltmere); the
526 AC truce clarified; small grammar fixes. Renamed leftovers: Sea of Dread
→ Sea of Ashmaw, Council of Dread → Council of the Isles, the Sylvan lands →
the Eldwood, Sitting Drool → Slobbertusk, Kraal → the Bonepit, Ottar →
Ragnvald, Finnbogi → Hrolf, Bridenfjord → Skarnfjord, Vyalia → the Ithiel,
and the PG's elf name examples. **Canon correction:** GAZ9's history places
Minroth's colony, the slave trade and the Silver Purge on Trader's Isle and
the "Colony Islands" (the Minrothad chain), not on the southern Isle of
Dread, so the early rename had wrongly put Maldred's colony, New Caelanthe, the Silver
Purge (on Dread Island, now Greyholm) and the halfling revolt on the far
southern Isle of Ashmaw; all moved back to the Saltmere isles.

The items the review deferred are now item 5 below.

## 3. Rules check + cross-book consistency pass (done 2026-10-27)

- **Old Faith takes druids only, except Diancecht (Lawful) and Arawn
  (Chaotic)**, and **Lampkeepers are Lawful or Neutral**: ✅ spot-checked
  2026-10-26.
- **Every Gods-book stat block (189)** checked by script against the tier
  table and the conversion appendix. Fixed: Clanggedin (HD 24, +12 damage),
  Dumathoin (+14), Abbathor (HD 19). The rules text now matches the book's
  practice: gods keep their myth's AC (the tier AC column is "typical"), and
  damage uses the AD&D Strength bonus. Lolth (two forms) and Hate (a fog)
  are deliberate exceptions.
- **The Shaman's balance** against the druid it is built on (OSE balances
  the druid against the cleric). Decided: the clan shaman's true-name charm
  protection starts at 7th level, replacing the druid's fairy-charm
  immunity; the spirit journey works at most once a month; the god's
  favored weapon stays.
- **Cross-book pass** (scripted, all three books): every link and section
  reference resolves; every god's alignment in the Player's Guide matches
  the Gods book; every date matches unified-timeline.md; British "sabre"
  → "saber". The GM's Book had its own canon check in item 2.

## 4. Smooth the god entries moved from the GM's Book (done 2026-10-27)

The GM's Book's god write-ups (~16,000 words) were moved into *Gods of the
Known World* mechanically, so 37 entries had a *Deities & Demigods*-derived
description followed by the campaign's **Nature**/**Appearance**/**Symbol and
associations**. Done:
- **Doubled text trimmed** in all 37: sentences in Nature and Appearance that
  repeated the description were cut (Ra's Nature had been near-verbatim; Garl's
  Appearance was dropped entirely).
- **Contradictions reconciled:** Erlik Khan's palace is iron, not felt (the
  Player's Guide's shaman text fixed too); Arawn lives in Annwn beneath the
  world-oak, not on an island; Hades is no longer both dark-skinned and pale;
  Rillifane no longer both green- and bark-skinned; Ptah's mummy form is
  "how Amaret's temples show him".
- **Symbols:** "Symbol and associations" became **Associations** in 32 entries,
  so no entry names a second symbol against its stat block's; extra emblems
  read "also shown as…" (Odin, Arawn).
- **Hand-placed notes** (Celtic, Greek and humanoid intros, Spirits of the
  steppe, Yog-Sothoth, Azathoth) rewritten to read cleanly: no repeats, no
  fragments, no self-reference.
- **Quick Reference:** Callowmere's row reads "Death (the Collector)"; a new
  short list, *Powers without statistics in this book*, covers the Judge of
  the Dead (Lawful, by the conversion rule from Yama's LN), the Collector,
  Tiamat and Bahamut, each with where its statistics are. The Founders stay
  out (wizards, not gods).
- "grey" → "gray" throughout.

Also new: **each regional Player's Guide needs a player-facing gods
section**, because the Gods book is referee-only (see the root
`CLAUDE.md`). Add it to each regional book's outline when that book starts.

## 5. GM's Book items deferred from its review (done 2026-10-27)

- **Repeated tellings.** *The shape of history* now gives Ys-Morath's rise
  and fall in a few sentences with page-numbered links to *Ys-Morath and the
  Ysari* and *The Working of the Unending Crown*, which keep the full story.
  Appendix A is copied into every regional book, so it must stand alone: it
  keeps the full story, but the 210-word Working row is split into five short
  dated rows (the Working, Fire, Ice, the southern elves, Aelrhyn's blade).
  Nekhara's fall was already short in the history summary; its chapter and
  its Appendix A row keep their versions for the same reason.
- **Glossary.** New chapter *Names to know* (one page, before Appendix A):
  19 one-off factions, places and orders, each glossed only from what the
  timeline, the Gods book and the Player's Guide already say, with the
  regional book it belongs to. The secrets register links to it.
- **Rulers.** Amaret's row names Pharaoh Nebkharu XXIII. New rows for the
  Skaldmark Freeholds (free farmers' holds, no king) and the Mistveil Isles.
  New names, in both the GM's Book and the Player's Guide and added to
  name-mapping.md: Sultan Nasir al-Hakim (Qasirah; GAZ2 leaves the sultan
  unnamed), King Sigurd Ragnvaldsson (Vesthavn) and King Ulfar Ironbrow
  (Austrheim). Kesaria's government and Kharesh's faith stay a dash: no
  source says.

The GM's Book is now 30 pages.

## 6. Finish the TSR → new-name changeover (done 2026-10-27)

The text of all three GAZ00 books, `unified-timeline.md` and
`cosmology-decisions.md` uses `planning/name-mapping.md` throughout.
- **Image filenames renamed** (2026-10-27), in both each book's `images/`
  and `img/` folders, with the build scripts and art-prompt files updated:
  `02_opener_corallis`, `03_opener_torghul`, `04_opener_qasirah`,
  `09_opener_tavoruk`, `10_opener_mistveil`, `11_opener_veyrecourt`,
  `12_opener_callowmere`, `37_opener_amaret`, `43_spot_grokhar` (Gods book)
  and `gm03_opener_nekhara` (GM's Book). `32_spot_elenoin_grahluk` keeps its
  name: the Elenoin and Grahluk are Moorcock's, not TSR's.
- **Art prompts:** checked; the prompt texts never used TSR names, only their
  filename headers did, and those are fixed.
- **Kit docs:** the GAZ00, GM's Book and Player's Guide `CLAUDE.md` files no
  longer describe the old Atlas of Mystara map.
- **Higher-resolution Stylized map (2026-10-27).** `New World Stylized.jpg`
  (1200×896) was upscaled 4× with Real-ESRGAN (`RealESRGAN_x4plus`, chosen
  over the anime model, which flattened texture) to `experimental/New World
  Stylized 4x.jpg` (4800×3584). The Player's Guide's `img/map.jpg` is that
  master resized to 3000px wide (about 350 dpi at page width). Lettering
  stays crisp. Two labels on the master were then corrected by script:
  "EMIRATE OF QASIRAH" → "EMIRATES OF QASIRAH" (the map's own S from QASIRAH,
  set on the label's arc) and the malformed "Sahrun Waste" (redrawn in
  Linux Biolinum Italic at the same angle, with a matching glow). The user
  also smoothed the Aurelion–Corventis road by hand. `New Stylized Map No Names.jpg` (a fresh, unlabeled
  generation with different geography) is kept but unused.
- `setting-decisions.md` and `timeline-faithful-pass.md` keep the TSR names
  on purpose (a background log, and a TSR-faithful record). The old Atlas map
  (`charted-world-8-150dpi.png`) is still in the GM's Book's and Player's
  Guide's `images/` folders, unused.

## 7. Consistency check across the three GAZ00 books (done 2026-10-29, two rounds)

A full read of the GM's Book, *Gods of the Known World* and the Player's
Guide against each other, done after items 4–6 because those change all
three. Item 3's pass was scripted (links, section references, alignments,
dates); this one reads for meaning:
- **Facts agree.** Every god, place, people, event and secret is described
  the same way wherever it appears: same names, dates, alignments, ranks,
  relationships and outcomes. The authorities still win when two disagree
  (`unified-timeline.md` for dates, `cosmology-decisions.md` for design,
  `name-mapping.md` for names).
- **Each book keeps to its readers.** Nothing in the Player's Guide reveals
  a secret from the GM's Book's register or the Gods book. The GM's Book
  and the Gods book don't contradict what players are told, except where a
  secret deliberately does.
- **Terms and rules match.** The same name for the same thing (e.g. the Old
  Faith, the Binding, the Lords of Death), and the same rule wherever it is
  restated (the Shaman, *Where the gods are strong*, the calendar).
- **Cross-references land.** Every pointer from one book to another names a
  section that exists and says what the pointer claims.

Round 1 (2026-10-29): the GM's Book and Player's Guide read in full; in the
Gods book, the framing chapters (Introduction, Pantheons, the Lords of
Death, the Dragon Powers, the Unmade), every pantheon introduction, every
**In the Known World** paragraph, and every entry the other two books point
to. Fixed:
- **Gods book.** The Maker no longer sets beastmen among the first peoples
  (the Ysari bred them, 4500 BC); Thoth no longer gives Amaret its name
  (a Thothia leftover, three places); Erlik Khan is "the Judge Below", as in
  the Player's Guide, not a second "Judge of the Dead"; two broken
  "**Using him.** ." lines (Erlik Khan, Arawn); Kakatal now has secret human
  followers, as his own entry and the secrets register say; Donblas was
  driven out of Veyrecourt, not the whole world; the Mistveil gods were born
  of prayer like every pantheon, and the "parallel world" is their priests'
  teaching; Callowmere's Death entry names the Lords of Necessity and the
  Shadowland as Callowmere's names for the Lords of Death and the Land of the
  Dead; "the Church of Valdren" dropped from Hades; Set's entry carries the
  Set-or-Nyarlathotep doubt; Grokhar's self-referencing "Statistics" line
  cut; the Founders kept the Collector waiting "for generations" (since 829
  AC), not centuries; the Path of the Lamp says its followers call the Lamp
  the Maker's light; the Pantheons table gains a Caelanthe row; "Hin" →
  Hollowfolk (Yondalla).
- **Player's Guide.** "Galen Vasquel founds the Guilds" → the Saltmere
  Compact; the Callowmere kings row is 21–88 AC, not 21–122; the 360 AC
  slave-trade row reworded to match the GM's Book; Amaret's ruler named
  (Nebkharu XXIII); the worked example no longer places Dún Lavv in the
  hills (it lies beneath Kestrel, a secret).
- **GM's Book.** Nothing needed changing.

Kept as descriptive names, like Black Eagle Barony: the Order of the
Griffon, the Order of the White Drake, the Followers of the Air and of the
Fire.

Round 2 (2026-10-29): the rest of the Gods book read line by line (every
description, powers and clerics paragraph; stat lines were checked by
script in item 3), plus a script comparing the Quick Reference with the
entries (they agree). Fixed:
- **Corallis:** the Mana rule and Lono's Makahiki now name the Trial of the
  Fire Mountain, not a "royal tournament".
- **Qasirah:** the chapter assumed one Emir ruling the land; it now speaks
  of the emirs' houses (Dushara, *Faith in conflict*, a hook) and the
  Emirates, and the great spring and Bel's temple are Al-Qasir's.
- **Cleric alignments:** three gods allowed clerics of the opposed
  alignment, against the Player's Guide's rule: Hel and Tobadzistsini are
  now Neutral or Chaotic, Quetzalcoatl Lawful or Neutral.
- **Hades is Lawful** (decided 2026-10-29), as `setting-decisions.md` had
  it for the Mysteries of Hades: stat block, clerics, Quick Reference, the
  conversion appendix's tyrant-of-order note, and the Player's Guide.
- **Veyre's saints** (decided 2026-10-29): Saint Vesk of the Locks and
  Teodric of the Cup are Veyre's names for Votishal and Issek of the Jug.
- **Smaller fixes:** Thor is the Reaches' most popular god, not just
  Vesthavn's and Austrheim's (his entry also says Sundvik); Frey rules
  Álfheim, which Norse traders say is Sylvaine, and Skirnir is teleported
  to Frey's realm, not to Sylvaine (a mechanical rename); Saltmere is
  Aurelion's trading partner, not "closely allied" (it signed neutrality
  pacts in 950 AC); Corellon's talisman is a crescent moon throughout;
  Tezcatlipoca's history no longer appears twice; Darnizhaan's "Dead Gods"
  are Veyrean lore, not fact; Misha has no priests but is honored by
  Caelanthe's wizards (he had "no human worshippers"); the Kelmain entry's
  "elected dictator" (Glantri's) is now the council of wizard-princes.
- **Player's Guide:** the clan shaman no longer gives Shakak shamans (the
  Gods book says no one prays to him).

## 8. GM's Book rework (done 2026-11-12: written, illustrated, laid out and indexed; begun 2026-10-29)

The weakest of the three books: hard to follow and, worse, boring.

**Diagnosis (2026-10-29).** Over half the words (about 9,500 of 17,800)
are Appendix A's date tables, filling pages 19–29; the same history is
told four or five times (the Unmade's waking in five places); the order
puts effects before causes (nations, then history, then cosmology) and
names before their introductions; the prose is dense summary and bullet
lists, with 55 parenthesized dates; designer's notes ("a nod to Elric")
sit in the in-world text; the cosmology chapter is mostly pointers to the
Gods book; no art after p. 17, no sidebars or quotations. The canon itself
is clean after item 7, so text can be moved freely.

**What the book is for (decided 2026-10-29).** The regional GM's Books are
the *campaign* books. This book is optional reference for the whole world,
for referees who want to deep-dive: not needed to run a game, but it must
be easy to find things in and, above all, **fun to read and browse**. Page
count is no constraint.

**Decided so far (2026-10-29):**
- **A framing narrator** who retells many other voices: a **Saltmere
  merchant-scholar** who buys lore like cargo (every quoted source says
  where it came from and what it cost), raised Maldredist and searching
  for the name of their own forgotten god (Ptah, which only a truth box
  tells the referee). Their most important correspondent is an **Amaret
  temple-scribe**, whose letters appear as quoted voices: solemn where the
  merchant is wry, Amaret's memory of Nekhara, and unknowingly serving a
  pharaoh who serves the Night Spider. Their friendship runs through the
  book as a slow-burn story.
- **The reader always knows who is speaking.** Fixed looks, shown on a
  *How to read this book* page: the narrator (body text), quoted voices
  (indented italic with attribution), **The truth** (boxed, dark red,
  always canon; follows wherever the narrator is wrong in a way that
  matters), **Behind the curtain** (small sidebar for designer's notes),
  and plain rules text with no narrator.
- **Timeline:** Appendix A becomes a condensed timeline (copied into every
  regional book); a new Appendix B holds the full detailed timeline (this
  book only); the calendar becomes Appendix C, the NPC shaman classes
  Appendix D.

**Structure (approved 2026-10-29):** How to read this book;
the narrator's preface; Part I, the world beyond the world (cosmology
first); Part II, the ages (history told once, one spread per age, more for
Ys-Morath and Nekhara); Part III, the lands (half a page per nation in the
narrator's voice); Part IV, relics and lost places; Part V, mysteries
(evidence and two or three possible answers each); Part VI, for the
referee (the secrets register, extended with how each secret might come
out, and a d100 rumor table); Part VII, rules; the appendices; an index
that absorbs *Names to know*. Each major topic is a self-contained spread:
art, an in-world quotation, the story as prose, the truth, who knows,
echoes in the regional books, and a few seeds.

**Working order (approved 2026-10-29):** (1) narrator profile and style sheet, with
names for both characters and the box styles in `style.css`; (2) a
prototype spread (suggested: *The Working of the Unending Crown*) built to
PDF, to judge look and voice before committing; (3) write the book part by
part, reviewing each; (4) art list and prompts; (5) index and final
layout.

**Step 1, narrator profile: approved 2026-10-29.** See
`GAZ00 The Charted World - OSR/GM Book/narrator-profile.md`: Hesper Cadwell,
a Saltmere merchant-prince, narrates *A Ledger of the Known World*; her
correspondent is Khaemthot, a scribe of Thoth in Edrenne (Amaret's capital,
newly named). Their story ends as a Part V Mystery, the letter that never
came. The style sheet there fixes the look of each voice; the box styles
are in `style.css` (scoped to `section.spread`, so the current book is
unchanged).

**Step 2, prototype spread: done 2026-10-29.** *The Working of the
Unending Crown*, in `GM Book/gmkit/prototype.md`, built by
`build_prototype.py` to `prototype.pdf` (two pages; build output, not
tracked). The user: "very good", Hesper's wit "nice", the layout good,
"a STRONG start", but too much lore at once, so it needs careful editing.
Four rules against density (one revelation per truth box, five or six new
names per spread, room between ideas, one story per spread) are now in
`narrator-profile.md`'s style sheet. Build notes: a floated drop cap and
`column-span` both crash WeasyPrint here, so the chapter opens with a
raised initial and the build script moves the ledger strip below the
columns; the ibis is U+1315E from the bundled Noto Sans Egyptian
Hieroglyphs font (OFL). The elf's Ilvarethi quotation was cut to fit and
belongs on the Ysari spread.

**Pick up here (stopped for the night 2026-10-29):**
1. ~~Revise the prototype against the four density rules~~ (done
   2026-10-30): the Working's spread now has two one-line truth boxes
   (the Ysari and the three Unmade, pointing to *The Binding*; then the
   crown and the blade), and *What the Ice Kept* is its own spread (the
   lamps under the ice, the astronomer's journal, Corallis's fire-ships,
   one truth box). `build_prototype.py` now builds any number of spreads,
   each with an optional opener and spot; the second has no colour opener
   yet, so the sleeper spot stands in. Both lean spreads run about a page
   and a half.
2. ~~Decide the length rule~~ (decided 2026-10-30): every ordinary
   spread is exactly two pages with one opener, the spare half-page filled
   by a spot or one more quoted voice, never more lore; four-page features
   for Ys-Morath, Nekhara and the Binding. Recorded in
   `narrator-profile.md`. The art list (step 4) must allow an opener and a
   spot for every spread.
3. ~~Step 3's spread list~~ (drafted 2026-10-30):
   `GAZ00 The Charted World - OSR/GM Book/spread-list.md` lists every
   spread of Parts I–V (title, its one story, pages; about 95 pages) and
   maps each section of the current book to its new home. Decided with
   it: Part III is four nations to a spread; *The god with no name* is a
   Part V mystery answered in a truth box; the Working keeps only the
   crown, and the sword gets IV.2, *Aelrhyn's blade* (the prototype is
   updated to match). Next: write Part I, spread by spread, reviewing
   each.
   **Part I, in progress (2026-10-30):** drafts go in `gmkit/part1.md`,
   built by `python3 build_prototype.py part1.md` (art now set by
   `<!-- opener: -->` and `<!-- spot: -->` comments after each `##`).
   I.1 *The Silence of the Maker* approved and committed. I.2 was too
   dense, so it is now two spreads (2026-10-30): I.2 *The Things That
   Were Never Made* (the names) and I.3 *The Watch No One Remembers* (the
   animals and the forgotten watches), both drafted, awaiting review; the
   spread list is renumbered to match. I.3 still needs an opener on the art list.
   I.2 and I.3 approved and committed 2026-10-30. I.4 *The Binding*
   (feature) drafted, awaiting review: its text fills about two and a
   half pages, so the four pages need two more pictures (a large one of
   the five witnesses or the prisons, and the Elder Sign in the dwarf's box).
   I.4 committed 2026-10-30. I.5 *How a God Is Made, and How One Dies*
   drafted (no art yet: needs an opener); approved and committed.
   I.6 *Raised by Prayer* (needs an opener) approved and committed.
   I.7 *When a Prayer Reaches the Wrong Ear* drafted, awaiting review
   (needs an opener), approved and committed. I.8 *The Council of the
   Dead* (needs an opener) approved and committed. I.9 *The Dragons'
   Grudge* (needs an opener) approved and committed. I.10 *Small Gods
   of Springs and Doorways* drafted, awaiting review (needs an opener):
   the last spread of Part I.
   I.10 approved and committed: **Part I is drafted** (ten spreads).
   **Part I art list (2026-10-30):** 17 new prompts, `gm09`–`gm25`,
   appended to `GM Book/The_Charted_World_GMs_Book_Art_Prompts.txt` in the
   existing style (openers told to keep the subject in the middle band,
   since spreads crop them to a shallow strip). Every spread gets an
   opener and a spot:

   | Spread | Opener | Spot |
   |---|---|---|
   | I.1 The Silence of the Maker | gm09 maker (new) | gm08 secrets |
   | I.2 The Things That Were Never Made | gm04 cosmology | gm10 wax (new) |
   | I.3 The Watch No One Remembers | gm11 headland (new) | gm12 lamp (new) |
   | I.4 The Binding (feature) | gm01 history | gm06 seal; gm13 Elder Sign; gm14 witnesses (new) |
   | I.5 How a God Is Made | gm15 temples (new) | gm16 ship shrine (new) |
   | I.6 Raised by Prayer | gm17 Red Orcs (new) | gm18 orc guard (new) |
   | I.7 When a Prayer Reaches the Wrong Ear | gm19 false hero (new) | gm20 mirror (new) |
   | I.8 The Council of the Dead | gm21 stranger (new) | gm07 lords |
   | I.9 The Dragons' Grudge | gm22 dragons (new) | gm23 old man (new) |
   | I.10 Small Gods of Springs and Doorways | gm24 spring (new) | gm25 whale (new) |

   **Rendered and placed 2026-10-30.** All 17 prepared into `img/` and set
   in `part1.md`; every ordinary spread now fills exactly two pages, and
   *The Binding* three (with three spots). Hesper's look (now in
   `narrator-profile.md`) holds across the deathbed and spring paintings.
   An opener's crop can be moved with a second word in its comment
   (`<!-- opener: gm22_opener_dragons.jpg 15% -->`, used to keep Tiamat's
   heads in the strip). Known mismatch: in `gm21` the gray stranger stands
   by the door, while the text has it sitting in the chair.
   **Front matter drafted 2026-10-30** (`gmkit/front.md`): *How to Read
   This Book* (one page: the book's purpose, Hesper named at once, the
   five voices with a sample of each, the spreads and the ledger strip)
   and Hesper's preface, *To Whoever Buys This Ledger* (her one admission
   of the nameless god, how she met Khaemthot, signed Thawmoon 1000 AC).
   Build with `python3 build_prototype.py front.md part1.md` to
   `draft.pdf`. The preface has its frontispiece (`gm26`, Hesper at her
   desk in Brinehold) and Khaemthot's full reply to her plan ("write it
   down, then"); its epigraph is now a Saltmere factors' saying.
   `prepare_images.py` now crops renders wider than 2:1 at the sides
   instead of padding them.
   **Part II, in progress (2026-11-01):** drafts go in `gmkit/part2.md`
   (`python3 build_prototype.py part2.md`). II.1 *Ys-Morath* (feature)
   drafted, awaiting review: a new first half, *The Pale Lords* (the
   nursery threat, Ys, the ivory dragon-ship carving, the Morathine
   adept's "strays", the elf vintner's *Ilvarethi*; two truth boxes, the
   beastmen and the Ysari kinship), then the prototype's *Working*, with
   the Ysari reveal moved out of its first truth box and the adept no
   longer introduced twice. Art swap: `gm02` (the Working's ritual and
   falling star) stays on the Working; *The Pale Lords* gets two new
   prompts, `gm27_opener_ys` and `gm28_spot_ivory`, rendered and placed
   2026-11-01; the spread fills its two pages.
   *What the Ice Kept* stays in `prototype.md` until Part IV.
   II.1 committed 2026-11-01. II.2 *The Kin Who Never Speak of It*
   drafted, awaiting review: the elves' walking-song on Hesper's own
   isles, a Saltmere elf shipwright's drunken account of the debt (truth
   box: Ithaqua collected the southern homeland), the ones who stayed in
   Pyrrhenna (left unanswered, since canon does not say what became of
   them), Khaemthot on hiding versus forgetting, and the first Tree of
   Life. Art prompts `gm29_opener_long_walk` and `gm30_spot_shipwright`
   rendered and placed 2026-11-01; the spread fills its two pages.
   II.2 committed 2026-11-01. II.3 *The Children of the Slave-Pens*
   drafted, awaiting review: a goblin teller's *Running* (the pens, the
   flight north to the Rimewastes, the empire burning behind them, the
   gods born of hunted things' prayers, the gathering at Grakmur); one
   truth box (the beastmen's gods are their own); the first *Elsewhere
   in this age* line in a ledger strip. Art prompts `gm31_opener_running`
   and `gm32_spot_teller` rendered and placed 2026-11-01; the spread
   fills its two pages.
   II.3 committed 2026-11-01. II.4 *The Day the Ground Opened* drafted,
   awaiting review: Hesper rides the Reach's rim in 990 AC; Gorvak's
   Great Horde and Ulzhai-Khan's double betrayal; the black years and
   the Land of Black Sand; the vanished Veyrecourt elves as a cheap rumor,
   then two truth boxes (the elves broke the Black Goat's seal; Ulzhai-Khan
   is Hastur's lich). Art prompts `gm33_opener_ground_opened` and
   `gm34_spot_tower` rendered and placed 2026-11-01; the spread fills
   its two pages.
   II.4 committed 2026-11-01. II.5 *A God Made in the Dark* drafted,
   awaiting review: a shadow elf buys lavender at Hesper's stall (988 AC);
   an exile in Callowmere tells of going down from the burning hills, the
   Spider Queen's city of Umbreth drowned in fire, two hundred years of
   praying to no one, and the Light Below answering in the City of the
   Stars; one truth box (Aelvorn was born of their prayers in 1104 BC).
   Art prompts `gm35_opener_city_of_stars` and `gm36_spot_lavender`
   rendered and placed 2026-11-01; the spread fills its two pages.
   II.5 committed 2026-11-01. II.6 *The King Who Became a God* drafted,
   awaiting review: the Plateau as land lifted; a clan priest's three
   evenings (Tavotzin refuses to kneel to the Smoking Mirror, the long
   life and the Turtle Clan woman who waited, the return and the raising,
   pointing to *Raised by Prayer* for the orcs and the ascension); the
   pale stranger, and one truth box (he is Itzaran, a Veyrecourt elf).
   Art prompts `gm37_opener_plateau` and `gm38_spot_waiting` rendered
   and placed 2026-11-01; the spread fills its two pages.
   II.6 committed 2026-11-01. II.7 *Nekhara* (feature) drafted, awaiting
   review. *The River Kings*: the chiseled name on Hesper's desert stone,
   the river and its gods, the Sabuti, the empire's height and Maldred
   (Hesper lingers, then stops herself), the first gnolls; Khaemthot's
   letters of 983 and 984. *The Forgetting*: the faceless pharaoh's statue
   (truth box: it was Nyarlathotep), the edict, Khaemthot's Windmoon 997
   eulogy in full (the letter the How to Read page quotes, with the keys
   to the lower archive), and who forgot. Khaemthot says Amaret was spared
   because its priests burned the edict unread; canon gives no reason,
   so this is his account. Art: `gm03` stays on *The Forgetting*;
   `gm39_opener_river`, `gm40_spot_cartouche` and `gm41_spot_faceless`
   rendered and placed 2026-11-01. *The Forgetting* fills its two pages;
   *The River Kings* (no ledger strip) left page 16 half empty, so it got
   one more voice (Hesper's mother's winter tale of Maldred) and a second
   spot, `gm42_spot_maldred` (rendered and placed 2026-11-01; page 16
   is now about four-fifths full).
   II.7 committed 2026-11-01. **Decided 2026-11-01:** the Celtic gods
   are the Tuath's old gods returning (born in the War of the Gods, kept
   alive through the Sabuti centuries by the hill clans' druids);
   recorded in `planning/setting-decisions.md` and the timeline.
   II.8 *The Song of the Hound* drafted, awaiting review: the Song heard
   by a hill druid's hearth (983 AC); the Sabuti leaving; Hesper's
   "changed suppliers" note and the druid's "We came home" (truth box:
   the old gods returning); the ford, the standing stone and the raven;
   the Aurelian written copy against the sung Song. Art prompts
   `gm43_opener_ford` and `gm44_spot_hearth` rendered and placed
   2026-11-01; the spread fills its two pages.
   II.8 committed 2026-11-01. II.9 *The First Crown* drafted, awaiting
   review: AC as "after a murder"; the tribes' crossing with their gods,
   three centuries of piracy, two of Caelanthine rule; Cassian and
   Andrion's revolt; the Aurelian story of Cassian's madness against a
   Caelanthine wizard's, which Hesper wrote off as sour grapes (truth
   box: Andrion's invention); Elsewhere: Stonegate Pass, Thessara's fall.
   Art prompts `gm45_opener_crowning` and `gm46_spot_coin` rendered (as PNGs)
   and placed 2026-11-01, the opener's crop moved to the top (`0%`) to keep
   Andrion's crown; the spread fills its two pages. `prepare_images.py`
   now takes `.png` originals and always writes a `.jpg` to `img/`.
   II.10 *The Fire-keepers Come South* drafted 2026-11-02: the Morathine's one principality under the Haalendoorn in
   1000 AC; thirty-four centuries at the edge of the ice (a Northern
   skald's fires on the ice); the walk south in 395 AC (the II.1
   fire-adept's "take back a throne"); the adept's claim that the fire
   is now their own (truth box: still Cthuga's; their pacts are with
   Kakatal, and no one can be sure which answers); "the Pale Ones";
   Brael (450 AC) and the Torghul raid (585 AC); Khaemthot's Brightmoon
   998 letter ("It is keeping someone"; the queen reads Hesper's letters
   now). New names: Haalendoorn, Brael, Kakatal. Art prompts `gm47_opener_fire_keepers` and
   `gm48_spot_ember` rendered and placed 2026-11-02 (the renders came as
   JPEGs); the spread fills its two pages (`part2.md`, 24 pages). Kept (2026-11-02): the
   queen reading the letters "as a matter of course", and Hesper's
   Corallis jab in the Elsewhere line.
   **Pick up here (2026-11-07):** Part II is finished: II.1–II.14 are
   drafted, illustrated and committed in `part2.md` (32 pages, its
   planned length; II.14 *The Year of the Thousand* closes it).
   **Part III, in progress (2026-11-07):** drafts go in `gmkit/part3.md`
   (`python3 build_prototype.py part3.md`; a `<!-- wide -->` comment sets
   a spread full width, for the glance table). Decided: shallow openers
   on the four-nation spreads, a seeds-only ledger strip (one seed per
   nation), the full-bleed map added at final layout (see
   `spread-list.md`). The opening (*The Known World at a Glance*, the
   table as rules text) and III.1 *The Southern Coast* (Valdren, the Five
   Hollows, Corallis, Saltmere; truths: the Cult of the Hound's spells
   come from the Dagda; a cult of the drowned one behind the Maldred
   slaving houses) are drafted, illustrated and committed (4 pages).
   III.2 *The Heartlands* (Callowmere, Sylvaine, Tavoruk, Qasirah;
   truths: Callowmere's welcome hides the Unmade's cults; the Preceptors'
   new teacher is Nyarlathotep) is drafted, illustrated and committed
   (6 pages so far). III.3 *The Broken Middle* (the Shattered Reach,
   the shadow elves, Veyrecourt, the Torghul Khanate; truths:
   Shub-Niggurath feeds Durgash's ambitions in dreams; the Ten Thousand
   Fists are sponsored by the Torghul) is drafted, illustrated and
   committed (8 pages so far). III.4 *The North* (Deepcairn, the
   Northern Reaches, the Skaldmark Freeholds; truths: Abbathor's hidden
   cult in Deepcairn; Ragnarok is a garbled memory of Ys-Morath's fall
   and the War of the Gods; a freeholder's voice fills the spare space)
   is drafted, illustrated and committed (10 pages so far). III.5 *The
   Empires of the East* (Aurelion, Caelanthe, Amaret; truths:
   Nyarlathotep feeds the Storm Soldiers' creed; Kakatal's secret cellar
   shrines in Caelanthe; the pharaoh serves the Night Spider, with
   Khaemthot's letter praising him, per the narrator profile; the queen's
   own secret is left for V.2) is drafted, illustrated and committed
   (12 pages so far). III.6 *Beyond the Map's Edge* (Kesaria, Kharesh,
   the Mistveil Isles; Kesaria's government and Kharesh's faith stay
   unknown to Hesper, as canon leaves them; one truth: the Mistveil gods
   were born of prayer) is drafted, illustrated and committed. Part III
   is finished at 14 pages, its planned length.
   **Part IV, in progress (2026-11-07):** drafts go in `gmkit/part4.md`
   (`python3 build_prototype.py part4.md`). IV.1 *What the Ice Kept* is
   ported from `prototype.md` (approved 2026-10-30) with only a bold
   lead added to its truth box (decided 2026-11-07), keeping
   its spot `gm05_spot_sleeper`, with its new colour opener
   `gm69_opener_ice` placed; it fits two pages, and is committed.
   IV.2 *Aelrhyn's Blade* (the three swords Hesper was offered; decided:
   the cheapest, a beggar's on Brinehold quay in 995, was real, and every
   soul it takes goes to Cthuga; recorded in the secrets register and the
   decision log) is drafted, illustrated and committed (4 pages so far).
   IV.3 *Fragments of Eternity* (vampirism, Vellodrin's page, the
   Veyrecourt princes who buy the Lords' writing; one truth: vampirism
   is a failed Ysari working tested on slaves) is drafted, illustrated
   and committed (6 pages so far). IV.4 *A Book I Would Not Buy* (the
   Necronomicon offered to Hesper in Callowmere in 990, which she
   refused; its buyer Osric Pell torn apart in 991; decided: the copy was
   a true translation and vanished, now in the secrets register and the
   decision log) is drafted, illustrated and committed (8 pages so far;
   `gm74_opener_book` is cropped at 15% to keep both faces).
   IV.5 *The Lost Valley* (2026-11-08) is drafted: Khaemthot asks Hesper,
   for the queen's collection, for a page from the Sabuti temple-city
   (the profile's Part IV beat); she buys a black stone tablet from the
   valley's human rebels in 998 and sees the city from a ridge; the queen
   keeps it. Decided: the temple keeps the Sabuti's eyewitness record of
   Nekhara's fall and the faceless pharaoh (V.2 stays open); its rites are
   only hinted, in a seed. In the secrets register and the decision log.
   New name: Ronan. Art `gm76_opener_valley` and `gm77_spot_jackal_post`
   rendered and placed 2026-11-08; it fits two pages (10 pages so far),
   and is committed. IV.6 *The Drowned Dreamer* (2026-11-08) is drafted:
   in 993 Hesper pulls the kahuna Nalani from a drifting canoe, and by
   Kanaloa's law Nalani owes her what the kahuna know (the drowned city,
   the shared dreams) and tells of a boy of her village who changed at
   twenty-one and swam down to the fish-folk; Hesper calls it a Corallian
   sorrow and is told to count the young men of her own island. One
   truth, from canon: villages from Corallis to Saltmere's poorer isles
   trade brides to the Deep Ones and are the heart of the drowned one's
   cult. New name: Nalani. Art `gm78_opener_canoe` (cropped at 10% to keep
   Hesper's face) and `gm79_spot_footprints` rendered and placed
   2026-11-08; it fits two pages (12 pages so far). Kept (2026-11-08): the hint
   that Hesper's own island trades with the Deep Ones (decision log).
   Committed. IV.7 *The Sleepers in the Sand* (2026-11-08) is drafted: a
   rumor told as one, since the secrets register says no one living
   knows. In 951 the Sahruni guide Tariq, nineteen, wakes after a
   sandstorm in a black-stone city built for beings that do not walk,
   and finds a motionless, dustless ridged cone in its hall; the sand
   covers the city again, and he draws thirty maps of it, no two alike,
   before he dies in 985. Hesper bought them from his son (988). One
   truth, from canon: the Great Race froze themselves in time in buried
   cities under the deep desert; their bond with the Unmade is unknown.
   New name: Tariq. Art `gm80_opener_city` (cropped at 25% to show
   the round doorway) and `gm81_spot_sleeper_hall` rendered and placed
   2026-11-08; it fits two pages (14 pages so far), and is committed.
   IV.8 *The Jungle Empire* (2026-11-08) is drafted: in 982, at a river
   town on the jungle's edge, the town and the quiet men in black pamper
   Hesper's cabin boy Tam Fenwick and offer gold to keep him a year "as
   they would care for a god"; an old woman of the river folk gives her a
   green feather and "Take him home. Tonight."; she sails at midnight.
   One truth, from canon: the Xocani priesthood still rules the ruins
   under Itzaran and sacrifices a pampered captive each year. New name:
   Tam Fenwick. Art `gm82_opener_river_town` and
   `gm83_spot_feather` rendered and placed 2026-11-08; it fits two pages.
   It closes Part IV (16 pages, its planned length), and is committed.
   **Part V, in progress (2026-11-08):** drafts go in `gmkit/part5.md`
   (`python3 build_prototype.py part5.md`). Format decided: Hesper's
   evidence and guesses, then a new *The answers* box (`.answers` in
   `style.css`) giving the referee each option. V.1 *The Missing Seal*
   is drafted: the Veyrecourt wizard's family chronicle (996), the warm
   star-shaped stone at a dead prince's auction in 997 (outbid by a
   nameless servant), and Ulzhai-Khan riding into the Reach to search
   for it; answers: a Veyrecourt vault, or the lich's tower. No new
   names. Art `gm84_opener_auction` and
   `gm85_spot_star_stone` rendered and placed 2026-11-08; it fits two
   pages.
   V.1 is committed (c4b7a2e).
   V.2 *The Night Spider's Master* (2026-11-10) is drafted: Hesper sees
   it only by laying Khaemthot's letters out in order. Evidence: the
   Frostmoon 999 letter on Set's restored night rites; Ankhesi, an exiled
   priestess of Bast (the palace cats left in 997; "who gives a jackal
   eight legs?"); captain Wenna Thorne's Minion of Set turning snake on
   the palace stair (999); a new letter (Thawmoon 1000): the queen taught
   the priests Set's hymns from memory, in a form seen only on a shelf
   from the last pharaohs' reign. Answers: Set; Nyarlathotep wearing his
   face; both. Decided: the cult is named for the queen (secrets register,
   decision log). Art `gm86_opener_night_temple` (cropped
   at 10% to keep the spider shadow and the god's statue) and
   `gm87_spot_snake_quay` rendered and placed 2026-11-10; it fits two
   pages.
   Committed (6ea7207).
   V.3 *How Long the Binding Holds* (2026-11-10) is drafted: Hesper
   measures the Binding as a merchant would. The Brinehold underwriters'
   loss book (keeper Oswin Marrable) shows *cause unknown* losses south
   of Corallis rising from one a decade to eleven in ten years, most in
   dead calms; she asks the three canon wardens (Nalani; the druid of
   Valdren from *The Binding*; a Deepcairn watch-priest whose tremor
   tally is mostly from under the Reach), and each count is rising; her
   sailing master no longer looks at certain southern stars. Answers:
   the Black Goat's prison first (with the orc war around 1020, Durgash
   its herald); the drowned city first; slowly, everywhere. No new canon.
   New name: Oswin Marrable. Art `gm88_opener_loss_book` (cropped at
   15% to keep both faces and the lights on the water) and
   `gm89_spot_tally_wall` rendered and placed 2026-11-10; it fits two
   pages. Committed (e7e1430).
   V.4 *The God with No Name* (2026-11-10) is drafted: Hesper breaks
   her preface's promise. What Maldredists know of their god; her climb
   of Cinderholm's mountain in 999 to the summit shrine, whose Nekharan
   lintel has its name chiseled out; Khaemthot's 985 letter (the line
   naming Maldred's god is cut from Amaret's copy of the colony's
   ship-lists); an outer-isles cleric's dream of a small green man
   wrapped in white who offers a key (Ptah as Amaret paints him); her
   three guesses (a sea god; Maldred himself; one of Nekhara's gods,
   all forty-one of which she has prayed to once by name). Truth box:
   Ptah; Maldred dead beneath the mountain, soul with Osiris. Decided:
   the edict reached the colony; the summit shrine (decision log). No
   new names. Art `gm90_opener_summit_shrine` (cropped
   at 0%, the top edge, to keep the chiseled panel) and `gm91_spot_key`
   rendered and placed 2026-11-10; it fits two pages. Committed
   (e7bda6e).
   V.5 *The Letter That Never Came* (2026-11-10) is drafted and closes
   the narrated book. Epigraph echoes the preface letter ("Write it
   down, then"). Khaemthot's last letter (Bloommoon 1000): he found the
   name on a mason's mark the edict missed, and will send it another
   way, not in a letter read in the palace. Silence; Hesper's captain
   is told at the temple door he is at work in the lower archive
   (Haymoon); the queen writes in Embermoon that he is well and much
   occupied, and that she looks forward to meeting Hesper. Hesper sails
   for Edrenne in Windmoon 1000 (paying off III.5), leaving the ledger
   with her factor; she has left its last page blank for the name.
   Answers: the letter was taken; he was turned; he is hiding and the
   letter is still at sea. Decision log updated. No new names. Art
   `gm92_opener_lower_archive` (cropped at 8% to keep the queen's face
   and leave out a faint scrawl in the render's top-left corner) and
   `gm93_spot_sea_chest` rendered and placed 2026-11-10; it fits two
   pages. Part V is finished at 10 pages, its planned length. Next free art number is gm94.
   Decided (2026-11-10): at final layout, add a nearly blank cream page
   after V.5, before Part VI, with one empty ruled line: the ledger's
   last page, left blank for the name.
   V.5 committed (40d7a33); Part V is finished.
   **Part VI, for the referee (2026-11-10):** drafted in
   `gmkit/part6.md` (`python3 build_prototype.py part6.md`), no narrator.
   Decided: the register is entries by region (at-a-glance order), each
   secret followed by a small detail line (`p.meta` in `style.css`):
   who knows, how it might come out, and the spread that tells it
   (titles now; page numbers at final layout); the register was audited
   against every truth and answers box in Parts I–V, adding the secrets
   those spreads created (the beastmen's origin, Aelrhyn under the ice,
   the plague, the wardens, the starved gods, the Deep One villages, the
   Maldred slaving cult, Tiamat and Bahamut, Grokhar, the Xocani and
   Itzaran, the Mistveil gods, Khaemthot and the mason's stone). Secrets
   with no spread (Dún Lavv under Kestrel, the Iron Ring, the Voice of
   the Founders, Livia, Caelanthe's fire door) point to their regional
   GM's Books. Then a full-width d100 rumor table, each rumor marked
   T/F/P (53/27/20) with the spread it points to. 8 pages (register
   5, rumors 3, with art). Decided: an opener for each section and an
   ink spot for the register (the rumor table fills its three pages
   exactly, so its spot was dropped). `build_prototype.py` gained
   `<!-- spot: end file -->` for a spot after a spread's last text.
   Art `gm95_spot_padlocked_ledger` and `gm96_opener_tavern` rendered
   and placed 2026-11-10, then `gm94_opener_strongbox` (cropped at 25%
   to keep the moon in the window); Part VI is 8 pages with all its art.
   Part VI committed (cb186eb).
   **Part VII (2026-11-10):** drafted in `gmkit/part7.md`, built from
   the old `gm.md` as planned (confirmed with the user: the gods-by-
   region table stays in the GM's Book, per the 2026-10-27 decision).
   *The Gods by Region* (full width): a short intro, the principles not
   told in Part I (demons, alignment, naming) plus the two Unmade table
   rules (speaking a name, warning signs), and the region table.
   *Rules of the Known World*: unchanged but for a one-line intro (to
   carry the drop cap); links now styled red (`style.css`). The NPC shaman
   classes moved, as planned, to Appendix D, begun in
   `gmkit/appendices.md`. Decided: an opener for each chapter and an
   ink spot after the gods table. 4 pages. Art `gm97_opener_temples`,
   `gm98_spot_wayside_shrine` and `gm99_opener_campfire` rendered and
   placed 2026-11-12 (campfire opener shifted to 30% so every head and
   the fire both show); still 4 pages.
   Part VII committed 2026-11-12 (fe0cb6d).
   **Appendices drafted 2026-11-12** (`gmkit/appendices.md`, 15 pp with
   art): A, *The Timeline in Brief* (new; 2 pp, about 75 dated entries in
   a compact red-date format, `.brief` and `h3.tl` in `style.css`; it is
   the one copied into every regional GM's Book, so it points to "Appendix
   B of *The Known World GM's Book*" by name); B, *The Full Timeline*
   (moved unchanged from `gm.md`; already matches Parts I–VII); C, *The
   Calendar*; D, *NPC Shaman Classes*. Decided: A about 2 pages; an opener
   for each appendix. Every Part II "Elsewhere in this age" item has an
   entry in A. Art `gm100_opener_frieze`, `gm101_opener_chroniclers`,
   `gm102_opener_calendar`, `gm103_opener_shamans` rendered and placed
   2026-11-12 (crops shifted: frieze 20%, chroniclers 30%, shamans 0% to
   keep the crystal star). Next free art number is gm104.
   Appendices committed 2026-11-12 (2e732f0).
   **The ledger's last page** (2026-11-12): a `<!-- blank-page -->`
   marker in V.5 makes `build_prototype.py` add a page after the spread
   with no running heads or folio, only one faint ruled line
   (`section.blankleaf`, `@page blankleaf` in `style.css`). Part V is now
   11 pages. Carry the marker over when the builders are merged.
   **Final layout (2026-11-12):** `build.py` now builds the whole new book
   (front.md, part1–7.md, appendices.md) into one PDF, shipped to `GM
   Book/` (145 pp; `gm.md` is now an archive). Decided: a **two-page
   divider** per Part (painting left, title page listing its spreads
   right; Part III's painting is the map); **automatic page references**
   for italic spread titles (230 of them; none inside quoted voices,
   letters or epigraphs); **facing pages**: every spread starts on a
   left-hand page. Fixed one dangling reference (*Ys-Morath* → *The Pale
   Lords*, I.1). Cover tagline now *A Ledger of the Known World*. Divider
   art `gm104_divider_beyond`, `gm105_divider_ages`,
   `gm106_divider_relics`, `gm107_divider_mysteries` (Hesper at 55),
   `gm108_divider_referee`, `gm109_divider_rules` awaits rendering
   (portrait 3:4; prompts at the end of the art prompts file); until
   then each shows a dark page with its title. Next free art number is
   gm110. Four filler pages keep the rhythm: after *The Binding*
   (3 pp), *The Secrets Register*, *Rumors*, and *The Calendar* (1 p).
   Final layout committed (477cc60).
   **Plates (2026-11-12):** decided, the four filler pages get full-page
   ink drawings. A `<!-- plate: file -->` marker in a spread puts one on
   the page after it (skipped, leaving the page plain, until `img/` has
   the file; `_plate_` files are prepared like spots); tested with a
   stand-in, the book stays 145 pp. Markers placed for
   `gm110_plate_war_of_gods` (The Binding), `gm111_plate_eavesdropper`
   (The Secrets Register), `gm112_plate_quayside` (Rumors),
   `gm113_plate_astronomer` (The Calendar). Next free art number is gm114.
   Dividers gm104–109 rendered and placed 2026-11-12 (3:4, trimmed to
   8.5:11; gm106–109 are 896×1200, fine on screen but soft if printed).
   gm109 re-rendered 2026-11-12 without the banner lettering (the first
   render had god names on its banners). Plates gm110–113 rendered and
   placed the same night; each fills the page its spread leaves, and the
   book stays 145 pp with no blank filler pages left (only the intended
   pair after V.5). All art for item 8 is in. Next free art number is
   gm114.
   **The index (2026-11-12):** decided, a fully glossed who's who.
   `gmkit/index.md` holds 205 entries (people, peoples, places, powers,
   orders, relics), each with a one-line gloss drawn from the book's own
   text, and absorbs all 19 *Names to know* entries; `gm.md` is now an
   archive only. `build.py` finds each entry's pages in two layout passes
   (block ids, so line breaks never move) and bolds the home spread. The
   index is 4 pages; the book is 149 pp. While indexing, fixed a slip in
   Part VI: Kestrel is Baron Rowan Kestrel's town, not "the duke's own
   capital" (that is Glasshaven).
   **Item 8 is complete** (committed faa602d): every Part, the
   appendices, the art, the final layout and the index.
   **TSR leftovers renamed (2026-11-12/13).** An audit of every name in
   the three books against the text of the original Gazetteers found ~85
   distinctive TSR names still in use (Honor Island, Black Eagle Barony,
   Fort Doom, the Preceptors, the Night Spider, Tarasfir, Hindon...).
   Decided: rename every distinctive one, including those Section D had
   kept; keep plain phrases (Senate, Golden Age, Tree of Life). Applied
   across all three books, the index and the planning docs from
   `planning/name-mapping.md` Section G; curtain boxes and "Replaces X"
   notes keep their TSR citations. **The setting is now the Charted
   World** (the Known World is TSR's own term): book titles, covers,
   running heads and captions changed; folder, file and Drive names keep
   "Known World" as internal labels. Three GM's Book spreads were
   retitled (*The Black Weaver's Master*, *The Dream of the Green
   Sands*, *The Sealed Glen*). All three PDFs rebuilt (GM's Book still
   149 pp). The GM's hex map legend read "THE CONTINENTAL MAP M-1" and
   "Broken Land" (TSR's); repainted 2026-11-13 as "THE CHARTED WORLD" and
   "Badlands" in `planning/experimental/New World Hex (Charted).png`
   (URW Bookman, matched to the original lettering), which now feeds
   `img/map.jpg`; the original PNG is untouched.
   **Pick up here:** item 9 (below). Renders may land in
   `images/` or in `C:\Users\RyanD\Downloads`, usually as PNG
   (sometimes with a doubled dot, `name..png`) with a `:Zone.Identifier`
   file to delete: convert to a quality-95 JPEG of the right name in
   `images/`, delete the PNG, run `prepare_images.py`, and check each
   opener's crop (`<!-- opener: file NN% -->`).
   Earlier, on 2026-11-01, three open questions were settled: the fate of the
   elves who stayed in Pyrrhenna stays open (II.2's seed softened to a
   whaler's unproven rumor); Khaemthot's reason for Amaret's survival
   (the edict burned unread) stays his own account, not canon; `gm45` is
   kept as it is.
   Six more answered the same night: Lolth's whisper to the outcasts stays
   unspoken (II.5); one ledger strip per feature; *Elsewhere* stays in the
   strip; the white-pelted beastmen and the sentry reading of
   He-Who-Watches stay; the Blue Knife's reveal is now an *Elsewhere*
   sentence in *The Forgetting*; future PNG renders are converted to
   quality-95 JPEG in `images/` before committing.
4. Before the real book uses the spread markup, fold `build_prototype.py`'s
   handling (md_in_html, attr_list, the ledger strip) into `build.py`.

## 9. Gods book: art and layout (done 2026-11-22; added 2026-10-29, planned 2026-11-15)

- **More art:** count which entries have no illustration, then write an art
  list with prompts, in the same style as the existing art.
- **Organization and layout:** how the pantheons are grouped and ordered;
  a layout within each entry (stat block, write-up, hooks) that is easy to
  scan; page flow and breaks.

**Survey (2026-11-15).** 122 pp, ~80,000 words, 199 statted beings (63
greater, ~88 lesser, ~33 demigods, 6 titans, ~17 heroes) plus creatures;
median entry 224 words (about ¼ page). Art: frontispiece, 13 openers, 28
spots, very uneven (Greek 32 entries/2 spots, Norse 25/2, Callowmere and
Tavoruk 1 each; Lords of Death and Dragon Powers none). No dividers, plates
or facing pages.

**Decided (2026-11-15):**
- **Order:** keep the current pantheon order; make the Quick Reference
  match it.
- **Full GM's Book system:** each pantheon is a **Part** with a two-page
  divider (painting left, title page listing its gods right); the existing
  2:1 openers stay on each chapter's first page; Parts start on a
  left-hand page; full-page **plates** fill the gaps where a Part runs
  short; automatic page references; a who's-who index.
- **Lords of Death, Dragon Powers and the Unmade** share one Part (working
  title *Powers Beyond the Lands*), one divider, each keeping or getting
  its own opener.
- **Greater gods (63) each start a new page** with a half-page portrait;
  lesser gods, demigods, titans and heroes flow after them in two columns,
  each with a column-width portrait kept with its stat block. Expect ~280 pp.
- **Portraits for all 199 statted beings** (~170 new). Creatures and holy
  beasts appear in plates, not portraits.

**Steps:**
1. Port the GM's Book build to the Gods book: Parts and placeholder
   dividers, facing pages, greater-god page starts, portrait slots (with
   placeholders), plates, page references, index. Build to see the real
   page count and where plates are needed.
2. Art list with prompts: portraits (half-page for greater gods, column for
   the rest), dividers, plates sized to the gaps step 1 finds, openers for
   the Lords of Death and the Dragon Powers.
3. Render, prepare and place the art in batches.

**Step 1 done (2026-11-15).** `build.py` rewritten (see the Gods kit's
`CLAUDE.md`); `--draft` shows placeholders and reports plate gaps. Draft:
242 pp, 198 statted beings (the Master Types section holds several
demigods in one entry: give it a plate, not portraits). The first try at a
4.3in square greater-god portrait left 44 of 63 greater-god pages a third
or more empty, so it is now **full width, 5.3in tall (draw landscape,
~4:3)**, which a median entry just fills. Column portraits 2.4in square.
Blank pages before the next divider (plates): after Amaret, Nonhumans,
Mistveil, the Lords of Death and the Dragon Powers (5; recheck once art is
in). No openers yet for the Lords of Death and the Dragon Powers. Missing
art: 193 pieces (portraits, 13 dividers, 2 openers), plus plates. The
shipped `../Gods_of_the_Known_World.pdf` keeps the old layout; ship only
once the art is in.

**Step 2 decisions (2026-11-15):** greater-god portraits are **black ink**
like the spots; prompts go **one Part at a time** (portraits and its
divider; the user renders, then they're placed and checked) into
`Gods_of_the_Charted_World_Art_Prompts_4.txt`. Part I (Corallis) prompts
written: 44_divider_corallis, 45–53 portraits (Kāne, Kanaloa, Kū, Lono
landscape 4:3; Hina, Nāmaka, Hiʻiaka, Kamapuaʻa, Milu square). Pele and
Māui reuse their spots. Next free number: 54.
All 29 original ink spots (13–32, 34–36, 38–43) were re-rendered by the
user and re-prepared 2026-11-15; the kit PDF was rebuilt without
placeholders (198 pp, greater-god pages half empty until their portraits
exist). The shipped `gods/Gods_of_the_Known_World.pdf` is still the old
122-page layout: ask before shipping.
**Part I placed (2026-11-17):** 44–53 rendered, prepared and built (kit
PDF 200 pp; Part I is pp. 8–18, divider crop fine, greater-god pages now
full). New cover (prompt saved in `_4`) and frontispiece rendered and
placed the same day; cover title cut to 46pt to fit the frame. Part II (Torghul) prompts
written: 54_divider_torghul, 55–61 portraits (Tengri, Etügen landscape;
Ülgen, Umay, Kizagan, Kün Ana and Ay Ata, Geser square; Erlik Khan reuses
spot 30). Next free number: 62. **Part II placed (2026-11-17):** kit PDF 202 pp,
Part II pp. 20–29. Now that Part I has its art it ends on p. 18, so a
sixth plate gap opened after Corallis (p. 19); plate gaps are now after
Parts I, IV, V, X, the Lords of Death and the Dragon Powers. Part III (Qasirah) prompts
written: 62_divider_qasirah, 63–70 portraits (Bel, Baalshamin, Dushara
landscape; Yarhibol, Aglibol, al-ʻUzza, Manat, Arsu and Azizu square;
Allat reuses spot 21). Next free number: 71. **Part III placed
(2026-11-20):** 62–70 rendered, prepared and built (kit PDF 204 pp, Part
III pp. 30–41; divider and greater-god crops fine; plate gaps unchanged).
Part IV (Amaret) prompts written (2026-11-20): 71_divider_amaret (Thoth's
temple library by night, names chiselled away, a far-off phoenix), 72–85
square portraits (Osiris, Isis, Horus, Thoth, Ptah, Bast, Nephthys, Seker,
Shu, Tefnut, Geb, Anhur, Bes, Apshai). No greater gods here (the starved
gods are a tier down), but the user chose to give Ra a half-page anyway, as
the pantheon's king: `MAJOR = {'Ra'}` in `build.py`, and 86_portrait_ra
(landscape) replaces spot 38 once it exists (a new portrait now wins over a
`PORTRAIT_ALIASES` spot). Anubis and Set reuse spots 39–40; Apep, the
Minions of Set, flame snakes and the phoenix carry no tier and get no
portrait. Next free number: 87. **Part IV placed (2026-11-20):** 71–86
rendered, prepared and built (kit PDF 208 pp, Part IV pp. 42–57; divider
and Ra's half-page fine). Part IV now ends on p. 57 with no blank after it,
so the plate gap after Amaret closed: plate gaps are now after Parts I, V,
X, the Lords of Death and the Dragon Powers. Part V (Nonhumans) prompts
written (2026-11-20): 87_divider_nonhumans (a cross-section: the elves'
tree of life above, the shadow elves' crystal cavern below its roots,
Lolth's webs at the bottom), 88–108 portraits (Corellon Larethian, Garl
Glittergold, Yondalla, Maglubiyet landscape; the rest square), plus
109–110, landscape portraits for Moradin and Gruumsh that would replace
spots 23–24 in their half-page frames, as Ra's did. **Rule (user,
2026-11-20):** every greater god with an old spot gets a new landscape
portrait in its own Part (Thor, Athena, Dagda, Raven, Quetzalcoatl still
to come); the old spots stay in `images/`, unused.
Aelvorn and Grokhar reuse spots 42–43. Next free number: 111.
**Part V placed (2026-11-21):** before rendering, the user had 91
(Corellon) redrawn as glade worship in a forest amphitheatre, and 97
(Kurtulmak, plus his cameo in 94) redrawn as the old-school dog-headed
kobold, not the dragon-like kind. 87–110 rendered, prepared and built
(draft Part V pp. 58–80, plate gap after it unchanged); Moradin and
Gruumsh now use 109–110 instead of spots 23–24. Committed (d40cfff).
Part VI (Norse) prompts written (2026-11-21): 111_divider_norse
(Yggdrasil from the gods' halls down through a fjord farmstead to the
Norns' well and Hel's gate, distinct from the fjord-and-bridge opener),
112–122 landscape portraits for the eleven greater gods (Thor's new one in
his goat chariot over a Sundvik farmstead, replacing spot 13), 123–136
square portraits for the lesser gods, the Norns, Surtur, Thrym and the
three heroes. The creatures of the gods aren't statted and get no
portraits (Fenris keeps spot 19). Committed (406e6e2), with a redone
99_portrait_grolantor. Part VII (Greek) prompts written (2026-11-21):
137_divider_greek (the war of the gods against the titans, the titans
half-formed as the Unmade; distinct from the Olympus opener), 138–147
landscape portraits for the ten greater gods (Athena's new one with a
legion and its general, replacing spot 25; Hades keeps his entry here),
148–169 square portraits for the lesser gods, Prometheus, the six other
titans, Heracles and the seven heroes. Creatures (Cerberus keeps spot 26)
get none. Next free number: 170. Committed (e5874d6) with the titans and
giant-lords canon decision (see `planning/setting-decisions.md`,
2026-11-21). **Parts VI and VII placed (2026-11-21):** 111–169 rendered,
prepared and built (draft Part VI pp. 81–107, Part VII pp. 108–135; no
new plate gaps); 159_portrait_crius followed the same evening. Thor and
Athena now use 114 and 142 instead of spots 13 and 25. Committed
(b16e778). Part VIII (Celtic) prompts written (2026-11-21):
170_divider_celtic (Dagda's storm above, Arawn's underworld below, a Tuath
village between with an Aurelian road and temple at its edge; distinct
from the druid-grove opener), 171–177 landscape portraits for the seven
greater gods (Dagda's at his feast with the cauldron, replacing spot 29),
178–184 square portraits for Brigit, Diancecht, Dunatis, Goibhnie, the
Morrigan, Cú Chulainn (bound to the stone at the Ford) and Math.
Scáthach keeps spot 41; the Wild Hunt keeps spot 18. Next free number:
185. Before rendering, Nuada became the Silver Arm (made by Diancecht),
in the book and in prompt 176 (see `planning/setting-decisions.md`).
**Part VIII placed (2026-11-21):** 170–184 rendered, prepared and built
(draft Part VIII pp. 136–153, no new plate gap); Dagda now uses 171
instead of spot 29. Committed (fa7107e). Part IX (Tavoruk) prompts
written (2026-11-21): 185_divider_tavoruk (the season-turning fire rite,
spirit-animals rising in the smoke, Shakak far off; distinct from the
plateau-and-thunderbird opener), 186–188 landscape portraits for Raven
(replacing spot 27), Snake-Man and Shakak, 189–198 square portraits for
the six lesser gods, Tavoruk and the three heroes; every prompt carries
the fictional-culture, no-stereotype line. The Thunder Bird isn't statted
and gets none. Next free number: 199. **Part IX placed (2026-11-21):** 185–198
rendered, prepared and built (draft Part IX pp. 154–165, no new plate
gap); Raven now uses 186 instead of spot 27. The divider's shaman wears a
feathered headdress despite the prompt; the user chose to keep it.
Committed (705ff6e). Part X (Mistveil Isles) prompts written
(2026-11-21): 199_divider_mistveil (four priests facing the four
directions atop a pyramid as the sky opens onto the gods' parallel world;
distinct from the pyramid-and-serpent opener), 200–206 landscape
portraits for the seven greater gods (Quetzalcoatl's and
Mictlantecuhtli's replace spots 16 and 31, extending the old-spot rule to
Mictlantecuhtli), 207–212 square portraits for the five lesser gods and
the Hero Twins. Every prompt ends "respectful, with no caricature and no
gore". Next free number: 213. Before rendering, prompt 212 was
corrected (2026-11-22): the Twins play the ballgame with hip yokes and
kneepads, hitting the ball with their hips, and their blowguns lie at the
court's edge. **Part X placed (2026-11-22):** 199–212 rendered, prepared
and built (draft Part X pp. 166–182, no new plate gap); Quetzalcoatl and
Mictlantecuhtli now use 200 and 203 instead of spots 16 and 31.
Committed (b56ceec). Part XI (Veyrecourt) prompts written
(2026-11-22): 213_divider_veyrecourt (a sky split between the realm of
Law and the realm of Chaos, a lone wizard-prince on a peak between them;
distinct from the summoning-circle opener), 214–216 landscape portraits
for Arioch, Xiombarg and Donblas, 217–228 square portraits for the six
lesser gods and the six Master Types. The thirteen lesser lords of Chaos
share spot 17 and get none. Next free number: 229. **Next:** the user
renders 213–228, then place, check, and write Part XII (Callowmere).
**Part XI placed (2026-11-22):** 213–228 rendered, prepared and built
(draft Part XI pp. 183–200). The six Master Types sat as bold paragraphs
inside one section, which the build doesn't portrait; each now has its
own `###` heading (the shared "In the Charted World" line moved into the
section's intro), so the book has 204 statted beings, not 198. Part XI
now ends on a blank page: a new plate gap, six in all (after I, V, X, XI,
Lords of Death, Dragon Powers). The user kept Xiombarg's revealing
portrait as rendered, and her text now says "a slim young woman".
Committed (4d92e89). Part XII (Callowmere) prompts written (2026-11-22):
229_divider_callowmere (Godsland's floating temple-islands over the
night city, a thief on a rooftop looking up; distinct from the
street-of-temples opener), 230–231 landscape portraits for Death and
Kos, 232–242 square portraits for the six lesser gods and the five
demigods. The Eyeless Witch keeps spot 20. Next free number: 243.
Before rendering, prompt 230 was revised (2026-11-22): checked against
D&DG (7' tall, cadaverous) and the messenger of Leiber's "The Bleak
Shore", Death is bald with a domed white forehead, in black robes, his
small pale messenger at his elbow. **Part XII placed (2026-11-22):**
229–242 rendered, prepared and built (draft Part XII pp. 201–215, no new
plate gap). Still missing (9): Part XIII's divider, the Lords of Death
and Dragon Powers openers, and portraits for Hastur, Ithaqua, Cthuga,
Shub-Niggurath, Yog-Sothoth and Azathoth. Committed (6498374). Part XIII (Powers Beyond the Lands) prompts
written (2026-11-22): 243_divider_beyond (a traveler at the world's edge
above the road to the twilight land, the two Dragon Powers circling, the
bound Unmade beyond the stars), 244_opener_lords_of_death (the council of
eight Lords in session, each drawn from its own entry, the Collector
behind them), 245_opener_dragon_powers (Bahamut and Tiamat over a burned
Ysari dragon ship), 246–251 portraits in book order: Hastur, Cthuga,
Yog-Sothoth and Azathoth landscape; Ithaqua and Shub-Niggurath square.
Next free number: 252. **Part XIII placed (2026-11-22):** 243–251
rendered, prepared and built; `--draft` now reports no missing art.
Checking the PDF page by page shows only four blank pages, after Parts I,
V, X and XI (pdf pp. 19, 81, 183, 201): the build's "blank page after"
flags for the Lords of Death and the Dragon Powers are false, since it
ignores chapters that start inside a Part. Committed (f35ae90). Plate
prompts written (2026-11-22), one per blank page, each drawn from the
Part it closes: 252_plate_nightmarchers (after I), 253_plate_nonhuman_faiths
(after V: stone giants, centaurs, lizard men, sea peoples),
254_plate_lost_pyramid (after X) and 255_plate_creatures_of_law_and_chaos
(after XI: Nihrain horse, clakars, vulture lions, Kelmain, Myyrrhn vs
giant owls). Next free number: 256. **Plates placed (2026-11-22):** 252–255
rendered, prepared and marked at the end of each Part's last chapter;
they fill pdf pp. 19, 81, 183 and 201, facing the next divider (244 pp.,
unchanged). 253 left out the sea-folk figure (kept as is, 2026-11-23); the rest match. **Item 9's
art is complete.** The `--draft` report now counts chapters inside a
Part and plates as page starts, so it flags no false blank pages. The
new 244-page PDF shipped to `gods/` (2026-11-22), replacing the old
layout. The Callowmere divider (229) was re-rendered (2026-11-22): the
first render's thief had both arms on one side; the prompt now fixes the
pose (skull raised in the near hand, far hand on the tiles) and the PDF
was rebuilt and reshipped. **Next:** NEXT_STEPS item 10 (Player's Guide
polish).

## 10. Player's Guide polish (done 2026-11-23; added 2026-10-29)

The strongest book, so the lightest touch: carry over what items 8–9 teach
about layout and voice, so the three books read as a set.

Planned 2026-11-23 (33 pp., 5 pieces of art, against ~115 and ~256 in the
other books). Four parts, all approved: **more art** (openers pg06
making a character, pg07 nations, pg08 background tables, pg09 Shaman;
ink spots pg10 campfire map before *Classes*, pg11 gate guard before *How
strangers are treated*, pg12 Tuath druid before *Valdren: the Old Faith*,
pg13 Norse offering before *The Fjordlands*, pg14 naming register at
*Names*, pg15 halfling rising before *The age of risings*, pg16 Stonegate
Pass before *The road to the Crowning*, pg17 Livia and the Senate before
*0–500 AC*, pg18 keepsake before *A gift from home*, pg19 the worked
example's Tuath cleric of Diancecht at *A worked example*); **layout
faults** (p. 33 holds only two lines; half-empty pages), fixed partly by
where the art lands; **a short index/glossary** for players; and **one
or two Hesper Cadwell epigraphs**, the book's own voice otherwise
unchanged. No Parts or dividers: too short to need them. Opener prompts
pg06–09 and spot prompts pg10–19 written 2026-11-23
(`Player Book/The_Charted_World_Players_Guide_Art_Prompts.txt`).

**Art placed 2026-11-23.** All 14 rendered; 13 placed (book now 35 pp.,
the two-line last page gone: the Shaman appendix ends half-way down
p. 35). pg17 (Livia) left out, since it pushed the history's 1000 AC row
onto a page of its own; saved for the Aurelion (GAZ15) Player's Guide.
Kept as rendered, by decision: pg06's cleric wears a cross-in-circle
pendant, and pg14's niche statue looks like a Madonna. `SPOTS_H3` in
`build.py` never matched (headings carry ids); fixed. **Next:** the short
index or glossary, then the Hesper epigraphs. pg04 (market) and pg05
(festival) re-rendered by the user the same day, as fading vignettes
to match the new spots; layout unchanged.

**Index done 2026-11-23** (`pgkit/index.md`, ~115 entries over pp. 36–37,
book now 37 pp.): lands, places, peoples, figures, gods and faiths,
events, and everyday terms, each glossed only from the Player's Guide's
own text; the GM's Book index code, adapted (homes are `##`/`###`
headings; `-` lists only the home page, for words such as the Aurelian
tongue that appear everywhere).

**Hesper epigraphs done 2026-11-23**: four, under the titles of *Welcome*
(full attribution: merchant-prince of Saltmere, *A Ledger of the Charted
World*, 1000 AC), *The nations at a glance*, *Coins and tongues* and *The
history* (attributed "Hesper Cadwell" alone). Player-safe lines in her
trader's voice; the chapters keep the book's own voice. Same markup and
style as the GM's Book's epigraphs (`<div class="epigraph" markdown="1">`,
`{: .attr }`; the build now loads `attr_list` and `md_in_html` and puts an
epigraph under the opener, above any spot). Layout unchanged, 37 pp.
**Item 10 is done.** Next: item 11, the deep proofread (note from the
index: "Aurelion, Empire of" has an odd break after "crowned").

## 11. Deep proofread of all three GAZ00 books (done 2026-11-23; added 2026-10-29)

Last, because items 8–10 change much of the text. Line by line through
the GM's Book, *Gods of the Known World* and the Player's Guide: typos,
grammar, awkward or unclear sentences, consistent style (American spelling,
capitalization, italics, number formats), and layout faults in the built
PDFs (bad breaks, widows, overflowing tables, misplaced art).

Begun 2026-11-23. **Rules agreed:** typos, grammar, punctuation and
consistency are fixed directly; any rewording of an awkward or unclear
sentence is collected per book for the user's yes/no. Order: Player's
Guide, GM's Book, Gods book, each read in order and committed when done,
then its PDF checked page by page. **Scripted sweep (all three books):**
six British spellings fixed (afterward, catalog, amphitheaters, aging ×2,
defenses, mustache) and sceptre → scepter ×6 (including the Gods book's
*Scepter of the Gods*). Kept by decision: "worshipper" (consistent
throughout), "axe", the names Greyholm, Greyspines and the Grey Lantern
(spelled so in name-mapping.md), and Hesper's "gaol" (her voice).

**Player's Guide proofread done 2026-11-23.** Fixed: "the Reaches" →
the Fjordlands (a missed rename; also once in the Gods book),
Hollowfolk spelled one way, a **For clerics** label bolded, "The
Saltmere Compact opened its ports … it has", Tavoruk Plateau
capitalized, "(p. 52)", and the History epigraph's curly quotes.
Approved rewrites: the fighters' "which one, and who there", the
shamans' "secret tongue of their own people's shamans", and "the
character's hit die". Layout: `###` headings were justified, stretching
two-line headings; now left-aligned (`style.css`). Every page checked;
37 pp.

**GM's Book proofread done 2026-11-23.** The text was very clean; fixed:
missed renames ("the Reaches" once more; TSR's Ten Thousand Fists, left
as "Fists" three times, now the Hidden Hand), and a check of all 355 old
names in name-mapping.md found no others; two letters dated "Leafmoon",
a month that doesn't exist (now Bloommoon 994 and Seedmoon 999); the
Painted Orcs came "six winters", not a year, after Grokhar's death; Al-Sahir
took the village of Al-Qasir, not "Qasirah"; Appendix A no longer calls
Appendix B part of another book; Osric Pell bought the book in 990, not
991; the Nashid's index gloss now matches the text (Al-Sahir's journey).
Consistency: lampkeeper and the plateau lowercase, Saltmere isles,
southwest, lizard men, "An Anvil Isle", "Nekhara's own hymns", and all 29
sentence-case cross-references set to the spread titles' title case (243
already were). Kept: "the Wind Walker" (Ithaqua's formal title) beside
the sailors' "wind that walks". Approved rewrites: the dwarf's guard's
attribution, the First Crown's doubled "two hundred years", and rumor 99's
"merchant-prince". Two article slips in the Gods book fixed on the way (an
Iron Crow officer, a Gilded Chain raid). **Next:** the Gods book.

**Gods book proofread done 2026-11-23; item 11 is done, and with it
GAZ00.** Fixed: the last missed renames ("the Reaches" in Odin's entry;
"the official Charted World's cosmology", where the rename hit a phrase
meaning TSR's Known World); the druids' festivals dated by real months,
now 1 Mistmoon, Floodmoon, Seedmoon and Embermoon; Xiombarg's symbol
"young woman" (her 2026-11-22 rewording had missed it); the Shattered
Reach made singular (three places); Corellon's campaign write-up made
gender-neutral to match its D&DG section; the tenggeri numbers spelled
out and "ger" → "yurt"; the Rat God "it"; a split list in the
introduction. Checked and kept: Elderwold (the mapped name for
Canolbarth; the Eldwood is elsewhere) and the Isle of Ashmaw in the
Mistveil Isles (it is TSR's Isle of Dread). Approved rewrites: Bel's
"one of that mortal's rolls", Yarhibol's duplicated toll sentence cut,
Jormungandr's "Thor will kill the serpent", and the Dragons of Melniboné
ridden by the Ysari. Serial commas stay mixed across the books, by
decision. All three PDFs rebuilt and checked page by page (PG 37, GM's
Book 149, Gods 244 pp.) and shipped.


## 12. March of Valdren (Karameikos) regional books (begun 2026-11-29)

**Decided 2026-11-29:** a fresh write in GAZ00's style and canon, using the
October drafts and GAZ1 as a quarry (keep draft passages that still fit,
renamed); about **32 pages** for the Player's Guide and **64** for the GM's
Book, like GAZ1's own split; the GM's Book has **a new local narrator**
(Hesper Cadwell may appear in epigraphs as the link to GAZ00); the Player's
Guide comes first. Folder: `GAZ01 The March of Valdren - OSR/`.

**Steps** (one at a time, each reported before the next):
1. **Plan and names** (done 2026-11-29; names approved 2026-11-29). The draft
   images turned out to be scans of GAZ1's own art, plans and maps; they're
   in `reference/gaz01/` with the GAZ1 PDF, its map scans and the October
   drafts. Only the draft cover (`images/valdren_cover_draft.jpg`) is the
   user's own art. Proposed names: `planning/name-mapping.md`, "Valdren (GAZ1
   regional books)".
2. **Player's Guide kit** (done 2026-11-29): `Player Book/pgkit/` with
   GAZ00's build (book settings gathered in a `BOOK` block), style and
   fonts, a skeleton `pg.md` of the outline, and the draft cover. The map
   page uses the new overview map, `images/valdren_overview_map.png`, our
   own redraw of GAZ1's overview from its geography (`tools/redraw/`).
   The cover was the user's painting, its map relettered "Mara's Rest"
   (now `valdren_cover_old.jpg`; the original is `valdren_cover_draft.jpg`).
   Replaced 2026-12-05 by the ford cover (`images/valdren_cover.jpg`, prompt
   in the art-prompts file), with a dark wash over its top so the title reads.
   Decided 2026-12-03: the detailed map of Valdren (GAZ1's big hex map) gets
   redrawn as our own art, like the overview. Open: the Glasshaven city plan.
3. **Write the Player's Guide**, a chapter at a time, with art prompts.
   Decided 2026-12-03: chapters 1–5 first, then the big map before chapter
   6; epigraphs in local voices (Hesper stays in the GM's Book); above all,
   make it fun to read. Done so far: ch. 1 *Welcome to the March* (with its
   opener art), ch. 2 *The Song of the Hound* (with its opener art; keeps the
   Irish-myth tales of how the Hound got his name and his marriages), ch. 3
   *History as the Valdrenese tell it* (the Tuath's telling, the Aurelians',
   and a two-tellings table; with its opener art, trimmed to fit), ch. 4
   *The peoples of Valdren* (drafted 2026-12-04: the Tuath and their great
   clans, the Aurelians, ford-children, what they say about each other, the
   Larrani and Ithiel, Brasshollow, the halflings; opener rendered), ch. 5 *The gods of Valdren* (drafted 2026-12-04: the Old
   Faith, the Temple of the Twelve as the empire's state temple, the
   Mysteries of Hades as the Duke's church, the Cult of the Hound, other
   gods and spirits, a note for priests; opener rendered). With their openers,
   ch. 4 and 5 run three pages each (the third about half full). The detailed
   map is redrawn (2026-12-04, `tools/redraw/extract_detail.py` +
   `redraw_detail.py` + `gaz01_detail.json` →
   `images/valdren_detail_map.png`): tinted hexes with ink symbols, the
   national border only (baronies as labels), a key with the scale bar,
   Dún Scáith and the Sealed Glen left off; it sits full-page, turned
   sideways, after ch. 6. Its new place names are approved (2026-12-04, in
   `planning/name-mapping.md`). Ch. 4 and 5 keep three pages (decided
   2026-12-04). The caravan opener's gnomes carry muskets: the user will
   re-render it from the revised prompt 4. Ch. 6 *The land* drafted
   2026-12-04 (the high country, the forests, the wet places, rivers and
   coast with the Glasswater as the Bolga of the Song (canon, decided
   2026-12-04; the GM's Book says which of the three villages has the real
   ford), the Duke's roads with
   a travel-times table, the ruins; opener rendered; fits two pages). Decided 2026-12-04 for ch. 7:
   Glasshaven gets both a redrawn district plan (from GAZ1's Specularum
   plan, drawn fresh in our style) and a painted bird's-eye view; Kestrel
   and Tairsey get small redrawn plans too (from GAZ1's Kelvin and
   Threshold), so ch. 7 grows to about 7 pages. Text first, then the maps.
   Its ~40 new town names approved 2026-12-04 (name-mapping, "Town names
   for ch. 7"). Ch. 7 text drafted 2026-12-04 (the towns-at-a-glance table,
   Glasshaven district by district, Kestrel, Tairsey, the baronies and
   estates, Larrandel and Brasshollow, the keeps, the Iron Crow Barony as
   refugees tell it): three pages with its opener (Glasshaven from above,
   rendered). Glasshaven back on the coast on all three maps (fixed
   2026-12-04): the overview and detailed maps had it inland of the
   Glasswater's mouth; the city plan (`images/glasshaven_plan.png`, from
   `tools/redraw/extract_city.py` + `redraw_city.py` +
   `gaz01_glasshaven.json`) is extended south to show the river mouth and
   Silverglass Bay (the sea bay; the walled pool inside is "the harbor").
   Kestrel's and Tairsey's plans redrawn too (2026-12-04; `gaz01_kestrel.json`,
   `gaz01_tairsey.json`; Kestrel turned north-up, GAZ1 drew it sideways):
   all three share one full page after ch. 7. Ch. 8 *Government, law and
   money* drafted 2026-12-04 (who rules, ranks and titles, the Duke's Law
   with its seven classes of crime, trials, open court, the Tuath's old
   law of blood-prices, coins and taxes; three pages, the third half
   full, before its opener; art prompt 8 written, not yet rendered).
   Coin names approved 2026-12-04: the gold hound, silver tower, copper cub;
   ch. 8 may run to four pages once its opener is in (decided 2026-12-04).
   Ch. 9 *The calendar, festivals and customs* drafted 2026-12-04 (the dark
   and bright halves, the weather, a festival table: New Year and the
   Millennium, the four Tuath festivals, which are also the Duke's tax days,
   Caravan Week, Ford Day on Lughnasadh, the Duke's Birthday; dress, food,
   greetings, weddings, funerals; two full pages before its opener; art
   prompt 9 written, not yet rendered). Ford Day, Caravan Week and the
   tax-day joke kept, and ch. 9 may take three pages with its opener
   (decided 2026-12-04). Ch. 10 *Making a Valdrenese character* drafted
   2026-12-04 (more homelands: ford-children, the Larrani, Brasshollow
   gnomes, halflings; going out unsung, which replaces GAZ1's Shearing
   (the youth is left out of the family's chant of names until sung back
   in; chosen 2026-12-04); family standing, people and home-town tables after GAZ1's; a
   d12 growing-up table; names; three pages, the third half full, before
   its opener; art prompt 10 written). Ch. 11 *Common knowledge and
   rumors* drafted 2026-12-04 (advice from home, a d20 table of this year's
   rumors, a glossary; two pages, the second half full; art prompt 11
   written). The build now lets dice tables over 12 rows break across
   columns. Ch. 8 now introduces the Shroud. Appendix drafted 2026-12-04:
   condensed from the GAZ00 *Player's Guide* history, not the GM's Book
   Appendix A, which is referee-only (decided 2026-12-04); Valdren's entries
   flagged; two pages. Every chapter is now drafted (34 pp. before the
   openers for ch. 8–11 are rendered). Index filled 2026-12-04 (`index.md`,
   about 120 glossed entries, player-safe; two pages; the book is now 35
   pp.). Still to come: the renders for prompts 4 (re-render), 8, 9, 10 and
   11 (the user's).
4 (in progress). **Review round 1** (2026-12-04; new-player walkthrough,
   editor, canon/secrets checker). Canon clean of secrets and TSR names.
   Fixed: Cult of the Hound clerics (clerics of the Hound praying in the
   Duke's name), Diancecht introduced, family-story rows for ford-children,
   Larrani and gnomes, the people roll only if no homeland chosen, the
   home-town modifiers, the Dark Age undead, Brasshollow 8,000, Caravan
   Week, the army review on the Duke's birthday, the elder Rowan Kestrel,
   Westgate Row and the plan's markets, Vardhold in the keeps, the detail
   map (Tairsey's lake, Kestrel and Dromore as towns, the Larrani label),
   index glosses and hyphenation, and a dozen wording slips. Decided: the
   March is autonomous but pays the Emperor a yearly levy, which the Duke
   pays early (matches GAZ00); ford-children are "a good many, more every
   year" (Hesper's line stands as her opinion); the review's coinages are
   approved (name-mapping). Noted, unchanged: the overview map fills half
   of p. 4; the Glasshaven opener shows the Beacon on sea rocks. 36 pp.
   **Review round 2** (2026-12-04): nothing serious from the walkthrough;
   canon clean of TSR names, secrets kept. Fixed: the roll order (standing
   before homeland, home town after class), the home-town table kept whole,
   the Kestrel row for magic-users, 00 = 100, name lists cleared of NPC
   names, a family-story row for halflings, the Iron Crow southwest of
   Brannock, the p. 21 runover (chapter 7 ends on p. 20 again), the
   Mysteries' quarter of the March explained, "the old rite", the Sabuti's
   valley, the druids (not the Song) say the hill gods never left, Tuath
   weddings sealed before Goibhnie's hearth, and a dozen wording slips.
   Decided: the castle's Lower Court is now the **Petition Hall**; the
   eastern keep is **Greywatch** (GAZ00's Vardhold is elsewhere); Larrani
   family stories roll 1d4 (Sylvaine rows 1–2, Clann Mara's revolt, the
   Iron Crow's war); GAZ00's Player's Guide gains "Diancecht spear"
   (rebuilt). 35 pp.
   **Review round 3** (2026-12-04, the last): nothing serious from the
   walkthrough (all seven first-session questions answerable from the
   contents, index and maps). Fixed: the Song's Hound "died", not "fell";
   the wedding order; the Brasshollow gnome homeland given its bullets, an
   oath and a 1d4 family-story row from the book's own history; peace-tying
   made a Class 1 crime; Tairsey 6 days; the House of Keys southeast of the
   harbor; two appendix slips against GAZ00 (the halflings' Risings, the
   Ventrel and Vasquel islands); "the Tuath say" the Hound comes; index
   entries for newcomers (coins, festivals, petitions, thieves' guild,
   Petition Hall); the Fennick Hills label by Brasshollow; a dozen wording
   slips. Index page numbers mark where a paragraph starts, by design.
   Decided: GAZ1's "townsmaster" becomes the **reeve** (Glasshaven's Lord
   Reeve). **Step 4 done.**
   **Art matched to GAZ00** (2026-12-04): the prompts file's "house style as in
   GAZ00" was wrong (GAZ00's openers are saturated oil-painting style, ours
   ink and wash), so `prepare_images.py` now grades every opener toward
   GAZ00's colour (openers 1–7 regraded), the prompts file gives a corrected
   opener line, and seven black-and-white spots in GAZ00's spot style are
   rendered and placed (S1–S7), one per text-heavy chapter, with openers 4
   (re-render) and 8–11. 40 pp.
   **Tone pass (2026-12-04):** 56 lines rewritten to cut gags and comic
   exaggeration (the dye-works, the fish's opinion, the road curves...),
   keeping the peoples' sayings and the wit that comes from character.
   **Engagement ideas (decided 2026-12-04):** "People you might meet" (named
   Valdrenese with reputations and rumors) goes in the GM's Book; "Prices and
   goods of the March" becomes a Player's Guide appendix; in-world tales
   become one large story told across all the gazetteers (shape to be settled).
   **Engagement rework (begun 2026-12-04):** an audit found the dull parts are
   catalogues, procedure and chronicle (about 8–10 pp., mostly ch. 7–8). The
   fix: chapters keep what has a conflict, a person or a question; complete
   reference moves to appendices. Done: Glasshaven (eight places with something
   happening; new appendix *Glasshaven street by street*); the law chapter
   (arrest, trial, sentence, open court from the character's side; new appendix
   *Ranks, crimes and taxes*); the gods list (customs and sayings per god,
   from the Gods book; Dunatis added); the rest of ch. 7 (Kestrel, the baronies,
   the towns, the keeps sharpened to their hooks); the land chapter (the high
   country and forests); the history (summaries turned into moments: Conaire
   and the Sabuti's hill, the Larrani race, the captain's report, the Duke's
   ride; the two-tellings table's c. 0 AC row dropped to fit); ch. 4's peoples
   (the Larrani's trees for dead human friends, the Caravan's guard season,
   the halfling inns' room that is never let). Every flagged section is done
   (41 pp.). The overview map gained towns, a key, a scale bar and a
   *Valdren and its neighbors* text (map_note.md).
   **Fresh-eyes review (2026-12-04):** reader 7.5/10 overall ("a strong
   small-press OSE regional book"), editor 8 prose / 7.5 consistency, canon
   9 with secrets clean. Mechanical fixes done (the peace-tie class, index
   glosses, Brigit's sacred flame, the Song's summer night, Dún Mara's size,
   repeats); the gnoll king is hyena-headed and rumor 5 no longer hints at
   Kestrel. Done: *Who's hiring, and whose side you're on* (ch. 11: the
   four old quarrels and ten employers). Done: Brannock (its own section,
   Saoirse's story) and the Iron Crow Barony (refugees' accounts, the Crow's
   Talons, Muddlesford, four theories of why the Duke allows it). Done: the "nobody"
   tic (38 → 28; the shrugs became competing beliefs). Done: Silvanus, Nuada and
   Oghma (gods list and index); the history appendix cut to Valdren and its
   map's neighbors, its names glossed. Done: the layout (the festival table
   whole, the ruins rebuilt with the Varkoszy spot, early jargon explained, the
   plan's markets in the text). Every review item is done.
   **New order (decided 2026-12-05):** (1) an *Appendix: Prices in the March*
   (done: five tables of local goods and services in gp, 44 pp.); (2) the
   cross-gazetteer story is **cancelled**: improving the content itself
   matters more; (3) a fresh-eyes review of this Player's Guide; (4) the same
   for the three GAZ00 books; (5) then the GM's Book (step 5).
   **Review round 2 (2026-12-05):** reader 8/10, editor 8.5/7.5, canon 8.
   Mechanical fixes done (prices appendix contradictions, repeats, index +26);
   the Song no longer names the hill clans (a referee secret); the gnoll king
   is hyena-headed in canon too (timeline, Gods book, GAZ00 GM's Book). Done: players'
   questions (*Your class in the March*, *Where the work is found*). Done: the flat
   sections (rivers, ministers, Pelleran's lost ship, Lady Mairéad's family
   business, dress and table). Done: Kestrel travel days and the layout (price tables kept
   whole, the history title shortened). Round 2 is finished; next, step 4 of
   the new order: fresh-eyes reviews of the GAZ00 Player's Guide, then the GM's
   Book, then the Gods book.
   **Paused 2026-12-05** after the GAZ00 Player's Guide's reader and editor
   reports (7.5/10; 8.5/8), canon check stopped, to take up an outside
   editorial review of the Valdren Player's Guide (8.4/10). Chosen from it, one
   at a time: a front-of-book briefing (done: *Ten things to know first*, with
   a hurry-up character box and *Saying the names*); tax, treasure and XP and
   Kestrel's spellbook question (done: each share taxed, kept magic items not,
   XP before tax; Kestrel seals spellbooks at the gate); low-level jobs and a party-connections table (done: *Small jobs going this
   week*, d10; *Before the first game: how you know each other*, d10);
   going out unsung for everyone (done); fewer clever endings (done: 14 of ~27 quips cut or made plain, sad or
   frightening); serious gnomes (done: Brasshollow's three worries, no singing locks or comic
   names); the
   Temple of the Twelve's local goals, Lord Ciarán's rumor, maps as files
   (all done 2026-12-05; maps.py writes The_March_of_Valdren_Maps.pdf). Next:
   the user rereads the Valdren PDFs; then back to the GAZ00 reviews (the
   Player's Guide's reader and editor reports are in; rerun its canon check).
   Also for the GAZ00 GM's Book: it still says "Black Eagle Barony", "Fort Doom" and
   "Fools' Ford" (`gm.md` lines 26, 367, 666), where Valdren has the Iron Crow Barony.
   **Second outside review** (2026-12-05, `Valdren_Revised_Review_and_Commercial_Roadmap.pdf`
   in the user's Downloads, 9.1/10). Its "chronology error" isn't one (two thousand years since
   the Hound's 1000 BC). Done: connection consent, the Iron Crow row no longer ties Chaotic to
   the baron, tax paid on the next festival morning, job pay vs. treasure, "Spells and the law"
   (Duke's Law), Caoimhe/Oisín/Tadhg in "Saying the names" (Imbolc dropped for room), ivory
   cover title and larger subtitle; the Aurelian counterweight (the house book and the Lamp
   Supper, in The Aurelians; the first winter's fever is new canon, approved). Then "Earning your verse" (six verses, the Nessa example,
   a ruled verse record; 46 pp.); "Four March folk" (Orla ní Néill, Stephanos Valens,
   Niall Corvinus, Brisa Lanternwright) at the chapter's end. Then an every/nobody pass (16 flat claims about
   whole peoples varied by age, region and degree). All of the review's chosen items are done.
   For the GAZ01 GM's Book (from the same review): faction sheets with a public face, private
   aim, resources, internal split, current action, escalation trigger and two ways to
   intervene, on a four-step clock; rumor truths and a rumor-to-location index; encounter
   tables by terrain and road; a calendar of events without the party; a keyed referee map
   with hex IDs; a starter adventure (the widow's cellar or the dead man who comes home);
   Iron Crow's truth, officers and backers. Part II (commercial: playtests, rights,
   storefront) is out of scope for now, by the user's choice.
   **GAZ00 reviews resumed** (2026-12-05). Player's Guide: reader 7.5, editor 8.5/8, canon 9.
   Mechanical fixes done: Set's temple reopened (999 AC), Nephthys/Seker/Geb listed, Hel's and
   Aphrodite's and Maldredism's favored weapons, Abbathor's 5th-level cap, elves and dwarves by
   land, Wailani in Corallis's line, the earlier Aurelian wave in Valdren, typos, TSR leftovers
   in the name tables (Torson, Ironshield, Abdallah ibn Hamid, Nouvelle Averoigne; Veyrecourt's
   sample principality is now Valmorne, a placeholder until GAZ03), and 26 index entries.
   Then the content fixes, all done 2026-12-05: a *Choosing a god* table by land, each faith's
   quarrel up front, the Aurelian rules first, Vidar/Magni/Modi; the **Skaldmark Freeholds** as
   the 18th realm (a Fjordlands choice, not a 17th homeland: the generator expects 16), each
   nation's "In brief" as its 1000 AC tension, and a festival table (new names: Sailing Day,
   the Gathering; the Trial of the Fire Mountain in Brightmoon; Yule's boar oaths); the Hollows
   in 989, gnomes (Brasshollow) and half-elves, Hesper introduced, Veyrecourt's secret clerics,
   Callowmere's Death and Old Gods, Siobhan's mace; Saltmere's Merellis/Sylwenna/Ventrels
   explained, repeated phrases varied; layout (strangers table kept whole, index tightened):
   38 pp. **The GAZ00 Player's Guide review is finished; next the GM's Book** (include the
   Black Eagle/Fort Doom/Fools' Ford names in `gm.md`), then the Gods book.
   **GAZ00 GM's Book review done 2026-12-05** (reader 8.5 fun / 7 use, editor 8, canon 8). The
   Black Eagle names live only in the archived `gm.md`, which no longer builds. Fixed: Hesper's
   plateau visit, the preface redated to Harvestmoon, Set's 999 reopening in Appendices A and B,
   Mirabel Ventrel an elf, TSR leftovers renamed (the Hearthcrown, Fort Harrowell, Haddon
   Saltblood, the Battle of Cinder Tor), canon calls logged in `planning/setting-decisions.md`
   (Gilded Chain/Hastur, Lolth a goddess, Maldredism spreading, Valdren per GAZ01, the
   Hollows' raiders paid by the Iron Crow). Part III's weak nations rebuilt around a person or
   conflict; Part II's peace anchored on two traders; Part VII's rules made table rules. New
   referee tools in Part VI: an answer key to the PG's d20 rumors, *The Year of the Thousand,
   Month by Month* (with the festivals), *Who's Who, and Where the Seeds Are*. A tics pass,
   curly quotes (markdown `smarty`, with `plain()` keeping ids, cross-references and the index
   matching), the At a Glance table on one page, ~25 index entries and search names (Pale
   Lords, Light Below, Wind Walker, Spider Queen). Plates moved so no spread leaves a blank
   page: 156 pp. Not done (user's choice): a find-by-subject index. **Next: the Gods book
   review**, then the GAZ01 GM's Book.
   **GAZ00 Gods book review done 2026-12-05** (278 pp.). Fixed: Lolth a goddess (clerics are
   shadow elf outcasts; the setting has no drow), the Trial of the Fire Mountain in Brightmoon
   apart from Lono's winter Makahiki, Set's temple open but the pharaoh's devotion secret, Death
   and the Collector one being, missing cleric alignments and favored weapons, Epimetheus a
   god. A rules note for every stat block in *Using Deities* (hp, "fights as", 3 attacks every
   2 rounds, weapons with no damage, tier defaults), with ~30 repeated "+N weapons" lines cut.
   **Every god now has a Charted World stake and hooks** (77 hooks paragraphs became 198), with
   fuller rewrites for the flagged ones; new canon logged in `planning/setting-decisions.md`
   (the titans' bronze wall and the Children of the Golden Age, the Mistveil's New Fire in
   1000 AC, Darnizhaan the nameless empire's last god, Pyaray's Chaos fleet). The PG's god
   table now says it lists the gods clerics most often serve. Quick Reference: Caelanthe and
   Kesaria headings, Death (the Collector) as one row. Curly quotes and primes at build time
   (`smarty` plus `plain()`/`smarten()` in `build.py`); runts closed where that removed a blank
   page; creature name lines kept in their stat blocks; appendix title shortened. Four new
   plates, 256 (the first prayer), 257 (Set's night rites), 258 (the song of the end), 259 (the
   Street of the Gods), fill the last four blank pages (before Part I and after Parts IV, VI and
   XII); the book has no blank pages now. Next free
   Gods art number 260. **Next: the GAZ01 GM's Book.**
   Art prompts: `Player Book/The_March_of_Valdren_Players_Guide_Art_Prompts.txt`.
4. **Review the Player's Guide** (fresh-eyes rounds as in item 13), build and
   ship.
5. **GM's Book** (begun 2026-12-06; narrator profile and the Iron Crow
   prototype done): narrator profile and a prototype spread first, then the
   chapters, art, review and ship.
   **Ch. 1 How to Use This Book drafted 2026-12-07** (`gmkit/ch1.md`, 2 pp.): what you need, the
   March's three troubles in 1000 AC, *If you have one evening*, the four narrators each with
   where they go wrong, the faction sheets and clocks (decided: a way in stops a clock; undoing
   the last step sets it back one), the usual things. Four portrait prompts (P1-P4, black-and-
   white spots) in `GM Book/The_March_of_Valdren_GMs_Book_Art_Prompts.txt`, for the space on
   page 2; rendered and placed 2026-12-07 (small, floated beside each narrator's paragraph;
   `gmkit/prepare_images.py` greys them, since Gormlaith's torc came out gold). Next: ch. 2
   *The True History* (Gormlaith).
   **Ch. 2 The True History drafted 2026-12-07** (`gmkit/ch2.md`, 3 pp. before art, budget 4):
   a sheet up top (what it settles, what's still loaded, where it goes next), then Gormlaith from
   the Sabuti to 1000 AC, seven truth boxes. Decided (in `setting-decisions.md`): her war-song sent
   Clann Mara out early; Ruairc's masked killers in 970 were the first Shroud (Anluan Ó Ruairc one
   of them); the Mara Oak keeps the old rite; Tuath servants went into the Sealed Glen. GAZ1 check:
   Mairéad is the dead chief's widow (Magda was "the young wife"). Art: her portrait reused; opener
   5 (the war-song) and spot 6 (the watch) rendered and placed 2026-12-07: 3 pp. Still open:
   which village has the real ford (ch. 8). Next: ch. 3 *The Truth Behind the Faiths*.
   **Ch. 3 The Truth Behind the Faiths drafted 2026-12-07** (`gmkit/ch3.md`, 2 pp. of text, 3 with
   art): a sheet (each faith's truth in a line), then Gormlaith on the groves, the Twelve, the House
   of Keys, the Cult and the spirits, six truth boxes. Her bias corrected: Jorvane, not the
   Mysteries, kept the peace (GAZ1's "cork in the bottleneck of church schism"); Orsinius's grove
   list is real. New: the Temple's high priest writes monthly to Aurelion, read by the Senate party.
   Opener 7 (two faiths at one bier) and spot 8 (the ravens) rendered and placed 2026-12-07: 3 pp. Names
   approved 2026-12-07: Eithne of the Mara Oak, Hierarch Demetrios Lykaon (a third, "Stelios of
   Tairsey", was withdrawn: GAZ1's Sherlane is already Edric Varne); the Temple secret kept (logged). Next: ch. 4 *Powers and Factions* (Sarantos).
   **Ch. 4 Powers and Factions drafted 2026-12-07** (`gmkit/ch4.md`, 9 pp. before art, budget 10):
   a sheet of the quarrels and where the clocks touch, Sarantos's note to his successor, then twelve
   factions, each a sheet, a four-step clock and his assessment (the Iron Crow prototype folded in,
   its subheads now h4). The builder (`build_prototype.py`) now sets any `###` + sheet + clock
   across the page mid-chapter (`.fullblock`). Clocks cross: Iron Crow 3 = Temple 4; Cult 4 = the
   Iron Crow's provocation; Low Court 2 frees the Temple's letters; Mara 4 breaks Gormlaith; court 4
   (Korvane marches) gives Aurelion its pretext. Sarantos is wrong about the Cult (he funds it), the
   groves (the Mara Oak makes policy), the Chain's master (Hastur), the Shroud's age (970) and Brión.
   Decided: Irina's match is Ailill Tighearnach; names Tadhg Ó Faoláin and Knight-Commander
   Nikephoros Galanis. Opener 9 (the Long Quay) and spot 10 (Sparrow) rendered and placed 2026-12-07: 9 pp.
   Next: ch. 5 *The Year Without You*.
   **Ch. 5 The Year Without You drafted 2026-12-07** (`gmkit/ch5.md`, 2 pp., budget 2): Sarantos's
   month-by-month table of 1000 AC if no one interferes, every clock step placed on its moon and
   festival (the envoy lands on Ford Day; Korvane and the baron meet in Harvestmoon; the Dún rises
   at the Duke's Birthday; the Grey Lantern turns on the groves at Samhain), rules for using it,
   *What Frostmoon looks like*, and a tick-box tracker of all twelve clocks with their triggers.
   Spot 11 (Sarantos's calendar board) rendered and placed 2026-12-07. Next: ch. 6 *People of the
   March* (Ruadhán).
   **Ch. 6 People of the March drafted 2026-12-07** (`gmkit/ch6.md`, 5 pp. of a 10-page budget):
   Ruadhán's casebook, each entry a line for the table (wants, will, way in), his evidence ("Before
   me:") and an OSE stat block from GAZ1's levels and gear, capped at 14 (stat lines generated from
   the OSE class tables). Twenty-three blocks: the High House, the clans, the faiths, over the border;
   a table of thirteen lesser folk and one of the four narrators. Grey Lantern knights are paladins
   (Galanis, Sorcha); Gormlaith is a bard. Fixes made on the way: ch. 3's "Stelios of Tairsey" was
   GAZ1's Sherlane, who is already Edric Varne, so the name is withdrawn; ch. 4's Cult sheet now
   names Patriarch Seanán (GAZ1's Sergyev) as its founder. The builder now sets a `lesser` table
   across the page, and a heading no longer swallows the sections before it. Opener 12 (a village
   assize) and spot 13 (Lady Mairéad) rendered and placed 2026-12-07: 6 pp. with the art. Decided with the user: keep 5 pp. (spare pages to later chapters); Grey Lantern knights are paladins, its priests clerics; Phorion's nephews and Kestrel backing Orsinius kept. 
   **Ch. 7 The Towns in Depth drafted 2026-12-07** (`gmkit/ch7.md`, 4 pp. of a 7-page budget):
   Ruadhán's referee's Glasshaven, a new plan (`images/glasshaven_gm_plan.png`, from
   `tools/redraw/gaz01_glasshaven_gm.json`: the Player's Guide's numbers 1-9 kept, 10-21 added, keyed
   in the text, two-digit rings widened in `redraw_city.py`), then each town: a line for the table,
   his cases there, and truth boxes for Kestrel's ban (a binding under the castle, 979) and Tairsey's
   Old Stones (a Sabuti temple, the watchers' meeting place). Kestrel: wizards dream there (an Unmade under the rivers; decided after five tries, no more bindings). The Tidefort chains the Water Gate; the
   Mara Oak's watch is a stone-covered well under the oak. The builder now sets a map plate across the
   page. Opener 14 (Brannock's palisade) and spot 15 (the Undercroft) rendered and placed 2026-12-07: 5 pp.
   Next: ch. 8 *The wild places* (Gormlaith).
   **Ch. 8 The Wild Places drafted 2026-12-10** (`gmkit/ch8.md`, 4 pp. before art, budget 5): a sheet,
   a full-width table of the wild places (who holds each, what is wrong in 1000 AC, the way in), then
   Gormlaith on the Gloamwood (Ghazrak's hobgoblins hold the charcoal burners and are making steel; the
   Iron Crow has a man in his camp), Lough Aisling and the Ithiel, the Corrachs and the Sealed Glen
   (a Glen scout spoke to her in the oldest Tuathian at the Cragmoor fair; the next envoy will ask for
   her), the Greyspine "troll" (Commander Gaius Corvinus of Greywatch, working a secret gold seam),
   Dún Laoch under Castle Kestrel (Rowan's diggers break in by Brightmoon; its lowest hall holds the
   first, lapsed watch over what sleeps beneath the rivers), the real ford and Dún Scáith's shore-fort.
   Decided 2026-12-10: **the real ford is at Kestrel**, under the Ashbrook Bridge, and the Hound's stone
   (with the belt's groove) lies in the castle's river wall; the three claimant villages, Ravenstone,
   Cloghane and Áthboy, are all wrong; Gormlaith has kept it secret eleven years. GAZ1's Krakatos is
   Scáthach's shore-fort, where the bridge begins. Opener 16 (Ford Day at Ravenstone) and spot 17 (the
   stone in the wall) rendered and placed 2026-12-10: 4 pp., one under budget. Next: ch. 9 *The Dark of the Land* (Sorcha).
   **Ch. 9 The Dark of the Land drafted 2026-12-10** (`gmkit/ch9.md`, 4 pp. before art, budget 6): a
   sheet, a full-width threat table (what, where, what it really is, what works), then Sorcha's field
   reports: her brother Donal and her four rules; ghouls; the hill-fort chiefs (wights keeping their
   burial oath; a clansman who sings the chief's name lays him); the Alderwash river-woman's feud with
   the order (knights crossing it are thrown; a Tuath offering at the mill-ford ends it); the moors
   (the boy Fintan chained in his mother Úna's byre since Haymoon 999, bitten on purpose by the trapper
   Lochlann; the chain gives at the full moon nearest Samhain 1000; Alessa Varne can cure him quietly;
   Sorcha has not reported it); Varkoszy Keep (GAZ1's key; the lord refused to die, the Collector tied
   him to the ruin; Sorcha lost Sir Theodotus there in 993); Dubhros (Ciarán has ruled three hundred
   years and feeds on the condemned of his own court, and the village keeps him by choice; Sir Aelius
   Dorotheos, the seventh dead knight, 998; his three coffins, the third under the miller's floor; if
   the order rides in force it fights the villagers); Gallowkeep (Sorcha's visit in 997: the gallows,
   the surety children's tower, Ciarán's windowless room; the baron and Ciarán both want the order
   gone). Stat blocks: Lochlann, the last lord of Varkoszy, Ciarán. Opener 18 (dusk at Dubhros) and
   spot 19 (the boy in the byre) rendered and placed 2026-12-10: 5 pp., one under budget. Next: ch. 10 *The Dead Man Who Comes Home*.
   **Ch. 10 The Dead Man Who Comes Home drafted 2026-12-10** (`gmkit/ch10.md`, 4 pp. before art, budget
   6): a starter adventure for 1st level, needing nothing else in the book. Sorcha's case (Bloommoon
   1000; she is called to Varkoszy and leaves the party in charge for six days), then the book: Tomás Ó
   Duibhne, a thatcher, saw a Gilded Chain cell carry captives into a sea cave under Gannet Head and was
   thrown from the cliff; he comes home each night and sets a place for each person taken since. Cell:
   Breck the fisherman; the reeve Garbhán Ó Néill takes the Chain's silver (why no Dromore case reached
   Ruadhán in two years). Night-by-night table of what the dead man does; clue table; Gannet Head; the
   keyed sea cave; the *Fair Livia* (Pelleran's "sold" ship) comes at the new moon for Gallowkeep.
   Decided 2026-12-10: **Niamh ní Lorcáin is Lord Lorcan's daughter**, taken on night 2 on her way
   to Dún Scáith. Endings: Tomás goes when the captives come home; Lorcan sends the reeve to Ruadhán;
   Sorcha asks the party to Dubhros. Leads to all three troubles (the ship, Gallowkeep's harbor fee,
   the dead). A keyed plan of the sea cave, our own (no source), drawn with the new `tools/redraw/draw_cave.py` from `gaz01_seacave.json` (raw `GM Book/images/seacave_gm_plan.png`), set across the page: 5 pp. before art. Opener 20 (supper) and spot 21 (the pen) rendered and placed 2026-12-10: 5 pp., one under budget. Next: ch. 11 *More
   Adventures* (Ruadhán).
   **Ch. 11 More Adventures drafted 2026-12-10** (`gmkit/ch11.md`, 5 pp. before art, budget 6):
   Ruadhán's rules for special service (41 sent, 34 back, two now knights); the truth behind the
   Player's Guide's ten small jobs (the Glen's envoy above Edgeford, a Master of the Hunt's grey stallion,
   Shroud masks bound for Kestrel, Lochlann at the Weirs, a ring-chief walking, the clerk's Cult kin,
   a Varkoszy victim risen at Brannock); hooks by level (1–3, 4–6, 7–10, 11–14), each pointing to its
   chapter or clock; two special-service scenarios: *The Crossing* (2–4: Muiris the guide sells refugees
   to a Chain cell at the Ash Hollow; Varro the Talon deserter) and *Under Castle Kestrel* (4–6: Dún
   Laoch's upper halls, six keyed areas; its watchers are wights who stand aside for Gormlaith's verse,
   all but their captain at the stair down to the well; wizards sleepwalk toward it). Ch. 8 changed to
   match: the diggers break into Dún Laoch's upper halls, not the lowest. Opener 22 (the sentence) and
   spot 23 (the watchers) rendered and placed 2026-12-10: 5 pp., one under budget. Next: ch. 12 *Rumors* (the book).
   **Ch. 12 Rumors drafted 2026-12-10** (`gmkit/ch12.md`, 2 pp., budget 2): the book's voice; the
   truth behind each of the Player's Guide's twenty rumors (True / Half / False), who could tell a
   character, and where it goes; a note on starting rumors from the factions' clocks. Decided with the
   user: **Telamon** is 110, looks fifty by a potion of longevity he brews each decade, came to Dún Mara
   as an imperial clerk in 912, heard Kestrel's voice in 975 and advised the old baron's ban;
   **Mordrecht** has gone to Kestrel's Wagon Garth under another name to listen to the voice, and has
   begun to answer. Rumor 2 is the Iron Crow's lie about Saoirse; 17 is Ghazrak's hobgoblins (King
   Dorvin arming quietly); 18's spearhead is Dún Laoch's, at Cloghane. Spot 24 (Omen Lane) rendered and
   placed 2026-12-10: 2 pp. Next: ch. 13 *Secrets at a Glance* (Sarantos).
   **Ch. 13 Secrets at a Glance drafted 2026-12-10** (`gmkit/ch13.md`, 2 pp., budget 2): Sarantos's note
   to his successor, then the book's table of every truth in chapters 2–12 (36 lines under the past,
   the faiths, the powers, the land and the dead): the secret and its chapter, who knows it and whether
   Sarantos does (yes, suspects, wrong, no), and what happens if it comes out, with the clock step. A
   new `secrets` table class in the builder (`build_prototype.py`, `style.css`): the secret gets half
   the width, 8 pt type, and the table may break across pages. Spot 25 (the box with three locks)
   rendered and placed 2026-12-10 (top cropped and faded by hand to drop a beard; see the prompt file). Next: ch. 14 *Appendices* (the keyed referee map, encounter tables, the
   condensed timeline, index).
   **Ch. 14 Appendices drafted 2026-12-10** (`gmkit/ch14.md`, 6 pp. now, 7 with the index; budget 7):
   A, the referee's map: our redraw of GAZ1's hex map with every hex numbered (CCRR, column then
   row; odd columns sit half a hex lower) and twenty places keyed in red, then the key (hex, place,
   what is there, chapter). `tools/redraw/redraw_detail.py` gained `hex_ids` and `keyed` spec keys;
   the spec is `tools/redraw/gaz01_detail_gm.json` (adds Ravenstone, Cloghane and Áthboy as villages
   on the river below Kestrel); output `GM Book/images/valdren_gm_map.png`, rotated into
   `gmkit/img/gm_map_referee.jpg` as a full-page plate. B, encounters: OSE check chances by
   terrain, then six tables (roads, forests, hills and moors, mountains, the Rotmire and rivers,
   coast and sea), each result with what they want, tied to the book's factions. C, the March in
   one table: what is told beside what happened, 1000 BC to 1000 AC (Ciarán c. 700, Varkoszy
   c. 800, Telamon 912). New `mapkey` and `enc` table classes. D, the index: a placeholder; it
   needs the whole book assembled. Next: assemble the GM's Book (build.py, cover, contents, the
   index), then the review rounds.
   **GM's Book assembled 2026-12-10**: `gmkit/build.py` builds the whole book, 62 pp. (budget ~72):
   cover, contents (each chapter with its teller), chapters 1–14, and a three-column index from
   `gmkit/index.md` (about 125 entries with referee's glosses; homes may be ##, ### or ####
   headings). Italic chapter titles become page references (184 of them). The appendices' own
   Appendix D placeholder is gone: the index follows them. `gmkit/CLAUDE.md` written. The cover
   prompt is written (the real ford at night, Gormlaith's hand on the Hound's stone, Sarantos on the
   wall above, something asleep under the river); until it is rendered the cover is plain dark. **Cover placed 2026-12-10**: rewritten as an edit of the
   Player's Guide cover (attached as a reference image): the same ford at night, a hooded woman with a lantern
   and a rider passing her a sealed letter. The first, lore-coded version was set aside.
   Next: the review rounds (as GAZ00's: a read-through for fun and
   consistency, a rules pass on the stat blocks, a proofread).
   **Review round 1 (2026-12-10)**: referee walkthrough (fun 8.5, use 6.5), editor (prose 8.5,
   mechanics 7.5), canon (7.5; no TSR leftovers, no secrets in the PG). Decided with the user: the
   *Fair Livia*: a Ruairc clerk sold her course to pirates, who sold her to the Chain through a Long
   Quay ship-broker; Ciarán spends the dark of each moon at Gallowkeep, three nights, and keeps a
   fourth coffin in the windowless room; the Iron Crow's backers are a Senate party, the Emperor
   tolerating them; Dún Laoch's lowest hall is a plain watch-place (a pool and a bench), the
   watchers' rule cut. Fixed: a **stops it** row on every faction sheet and a clock rule that uses
   the calendar's dates; the starter's reeve sends for a priest (night 4) and the ship's timing; ch11's
   dead-end hooks answered (the Ruairc grave-digger, the old wizard's diary, the widow's bread); the
   Kestrel truth box names Telamon and Mordrecht; a Varkoszy Keep key; the March's own coins
   (hound, tower, cub); the burners taken just before the New Year; the Sabuti envoy and the Glen's
   war; who-knows cells in *Secrets at a Glance*; Telamon to Glasshaven in 912; Ghursag's gift made
   the wolf's curse; the Grey Lantern's knight a paladin; contents list the sections of six
   chapters; the index gained ~30 entries and better glosses. 65 pp.
   **Review round 2 (2026-12-10)**: referee (fun 8.5, use 7.5), editor (prose 8.5, mechanics 7),
   canon (8). Decided with the user: the sheets, clocks and calendar are the book's own voice (true),
   with Sarantos's assessment after each; the gold: prospectors pan the south, Arrius's seam is in the
   north; Corvinus and Varro renamed (Commander Quintus Arrius, Jost). Four batches done: corrections
   (THAC0s, saves, XP on every monster, armored movement, vampire rules, canon one-liners, Kestrel
   truth box split, index); table content (Brother Tiernan the priest, Silas Marrick the Chain's
   go-between, the Senate party's letters to Aulus Sentius, Jorvane dies in Haymoon, the Chain's
   backward trigger, calendar events, nine stat lines, a Kestrel at-a-glance box, a Greywatch
   heading, the Dún Laoch pool's payoff); dull spots (Pennath: Ita Breslin and Greywatch's men;
   Larrandel/Brasshollow: the Chain on the Brackwood paths, Dorvin arming); a tic pass. 70 pp.
   Not done: the tracker's months and stops-it column; a Gallowkeep key; the Sabuti envoy's season
   (Thawmoon vs GAZ00's passes opening in Seedmoon); "nobody"/"no one" still ~70.

**Player's Guide outline (~32 pp.)**: what a native knows, no secrets.
1. Welcome to the March (1)
2. *The Song of the Hound*: the Tuath epic as the bards tell it (2)
3. History as the Valdrenese tell it: the Tuath's story and the Aurelians'
   (2)
4. The peoples: the Tuath, the Aurelians, the Larrani and Ithiel elves, the
   gnomes of Brasshollow, the halflings from the Hollows (3)
5. The gods of Valdren, as a native believes: the Old Faith and its druids,
   the Temple of the Twelve, the Mysteries of Hades, the Cult of the Hound (3)
6. The land, its roads and its wild places, with the map (2)
7. Towns and baronies: Glasshaven (with a city plan and a painted view), Kestrel and Tairsey (with plans),
   Brannock, Pelleran, Dromore, Rathmore, Pennath, Mara's Rest, Larrandel,
   Brasshollow, and the Iron Crow Barony as rumor (7)
8. Government, law, money and taxes (3)
9. The calendar, festivals and customs (2)
10. Making a Valdrenese character: homeland notes, Valdren background
    tables, names (3)
11. Common knowledge and rumors; glossary (2)
12. Appendix: the condensed timeline (from GAZ00's GM's Book, App. A) (3)

**GM's Book outline (~72 pp.)** (revised 2026-12-06): the campaign book for
the region, told by four narrators with no frame around them (profile:
`GAZ01 The March of Valdren - OSR/GM Book/narrator-profile.md`). **Ilias
Sarantos**, Keeper of the Duke's Letters (the spymaster, who reports to the
Duchess); **Gormlaith ní Mhara**, last ollamh of Clann Mara (the druid-bard);
**Ruadhán Valerius**, a ford-child circuit judge; **Dame Sorcha** of the Grey
Lantern (the Player's Guide's unnamed knight). Each is sure of what they
know and wrong about something; truth boxes say what. Chapters are built
for running: what the referee needs at the table comes first. Hesper
appears only in epigraphs.
1. How to use this book; the four narrators (the book) (2)
2. The true history (Gormlaith) (4)
3. The truth behind the faiths, pointing to *Gods of the Charted World*
   (Gormlaith) (3)
4. Powers and factions (Sarantos) (10): the Duke's court, Clann Ruairc and
   the Shroud, Clann Tighearnach, Clann Mara, the Low Court, the Iron Crow,
   the Temple, the Old Faith, the Cult of the Hound, the Grey Lantern, the
   Gilded Chain, the Sabuti. Each a faction sheet (public face, private aim,
   resources, internal split, doing now, escalation trigger, two ways in)
   with a four-step clock, then his assessment. **Pattern: the Iron Crow
   prototype** (`GM Book/gmkit/prototype.md`, approved 2026-12-06).
5. The year without you: a calendar of 1000 AC if the party does nothing
   (Sarantos) (2)
6. People of the March, with OSE stats (Ruadhán) (10)
7. The towns in depth: Glasshaven keyed, each community (Ruadhán) (7)
8. The wild places: the Gloamwood, the Corrach Mountains and the Sealed
   Glen, Dún Laoch beneath Kestrel, Dún Scáith; the real ford of the Song
   (Gormlaith) (5)
9. The dark of the land: monsters, the undead, Varkoszy Keep, Lord Ciarán of
   Dubhros (Sorcha) (6)
10. Starter adventure: *The Dead Man Who Comes Home* (Sorcha's case, then
    the book) (6)
11. More adventures: hooks by level; two short scenarios as special-service
    jobs (Ruadhán) (6)
12. Rumors: the truth behind each Player's Guide rumor, and where it can be
    learned (the book) (2)
13. Secrets at a glance (Sarantos) (2)
14. Appendices: the keyed referee map with hex IDs; encounter tables by
    terrain and road; the condensed timeline; index (the book) (7)

Decided 2026-12-06 (in `planning/setting-decisions.md`): the Emperor's
leash on the Iron Crow (friends in the Senate; the Duke can't move, the
party can, and is rewarded untraceably); Lord Ciarán, a vampire, dines at
Gallowkeep, and the baron is mortal; one grove still keeps the old rite in
secret. Since settled: the rite is the Mara Oak's (ch. 2), and the real
ford is at Kestrel, not any of the three villages (ch. 8).

**Background (before 2026-11-29).**

`GAZ01 The Grand Duchy of Karameikos - OSE/` already has
`Karameikos_GMs_Book.pdf` and `Karameikos_Players_Guide.pdf`, but they're
dated **Oct 11**, before the Oct 16–17 cosmology/naming decisions. They
almost certainly still use the original gazetteer names (Halav, Petra,
Zirchev, Traladaran, Blackmoor, etc.) rather than the Tuath/Celtic names
decided afterward (Cú Chulainn, Scáthach, the Master of the Hunt, Tuath,
Ys-Morath — see `planning/cosmology-decisions.md`). This wasn't ported into
the new git repo; it's still only in the old Google Drive location. Treat
this as a rework of existing drafts, not a from-scratch write — and it's
explicitly the *last* item in the agreed order, after items 1–11 above.
Since 2026-10-27 the rework must also apply `planning/name-mapping.md`
(Karameikos → March of Valdren, Specularum → Glasshaven, and so on), and add
new names there for every place GAZ1 needs that GAZ00 never mentioned.

## 13. Fresh-eyes review of the three GAZ00 books (done 2026-11-29; begun 2026-11-28)

The user asked for one more fresh-eyes pass on each finished book, one at a
time: the GM's Book, then the Gods book, then the Player's Guide. Same loop
as item 2: three reviewers read the shipped PDF cold (a referee walkthrough,
an editor, a canon/secrets checker); fix serious and medium findings, ask
about anything that adds canon or touches another book; stop after three
rounds or a clean pass.

**GM's Book, round 1 (2026-11-28).** Fixed: the map pointer (p. 66), the
Torghul register link, Saltmere's age ("my own nation"), the Galerius index
alias, who wore Qagwaaz's face, the Collector secret (sages guess Death is
the Collector; the secret is that it serves the council), gnolls dropped
from 1700 BC (here and in the timeline), Amaret's cut record, and smaller
wording fixes. Decided: the plague's origin is public, the secret is that
Ulzhai-Khan sent it; Set's old temples stood empty until the pharaoh reopened
one in 999 (Gods book changed). Added: a See column (entry and secrets
pages) in the at-a-glance table, index entries for every head of state, a
"wants" line per ruler in Part III, and a "Might come out" for every
register entry. Build: a page reference already inside parentheses prints
", p. N". The Gods book and Player's Guide each had a one-line change and
still need rebuilding.

**GM's Book, round 2 (2026-11-28).** One serious slip (Hesper's two shadow
elves were a buyer and an exile, not two exiles), fixed with the new
Ilthenor line. Aligned the Collector and Ulzhai-Khan "Who knows" lines, Set's
temple "empty since before anyone can remember", the Gilded Chain gist;
about 45 index entries (Abbathor, Ragnarok, Muddlesford, the Clans of
Tavoruk, every god in the Gods by Region table); a "wants" line for the
pharaoh; the whaler renamed Captain Ingvar. Gods book: "the Ring" → "the
Chain", the Black Weaver's "or both". The book is now 150 pages.

**GM's Book, round 3 (2026-11-28): clean.** Canon checker and referee found
nothing serious; the editor found a duplicated Erlik Khan index entry (fixed)
and two wording slips. Fixed besides: "in Hastur's name" (not "the King's"),
Hesper had "meant to for months" to sail, four more index entries
(Goibhnie, the Seven-Eyed Gossip, the Old Gods of the City, the Judge of the
Dead), a 999 AC timeline row for Set's temple, and small glosses. **The
GM's Book review is done.** Next: the Gods book (rebuild its PDF first; it
has changes from these rounds).

**Gods book, round 1 (2026-11-28).** The editor's ~30 wording and stat
fixes (Hate's and the Minions of Set's THAC0, Aphrodite, Prometheus,
Donblas's rod, Set's daughter). Decided and done: **Cú Chulainn is a
demigod** raised by prayer who takes clerics (Celtic chapter gains *Clerics
of the Old Faith*; PG updated); spell immunity by tier for the Akua, Eternal
Sky and Oasis gods; real stat blocks for the Judge of the Dead (from D&DG's
Yama), Tiamat and Bahamut (classic AD&D numbers, converted), and the
Founders; Surtur and Thrym's aspect exception; a **favored-weapon house
rule** (Using Deities, and the PG) with non-OSE weapons mapped; non-OSE
cleric spells defined or swapped; the PG's Norse and Greek For clerics lines
gain their restrictions; Clerics lines for every core god; **full write-ups
for the 34 gods** the GM's Book's Gods by Region table names (Lugh, Tyr,
Loki, Hermes, Kanaloa, Tavoruk, Gruumsh, …). Also: Ragnarok aligned in the
GM's Book with the 2026-11-21 decision (a memory and a warning); the
Pantheons table uses chapter names; the index gains the Judge, Collector,
Tiamat, Bahamut, Founders, Gossip, Eyeless Witch and Inpu, and bolds only an
entry's own page. Not done (user's choice): attack damage for the 21 blocks
that lack it. The book is now 266 pages.

**Gods book, round 2 (2026-11-28).** Fixed round 1's own slips: the
Founders' leftover "Statistics: None", Tavoruk's "fifteen centuries" (now
twenty-five, with his c. 800 BC return and the plateau's raising per the
timeline), Allat vs Baalshamin, Anubis weighing hearts, the Gossip's hook,
the Judge's staff; 18 new write-ups reordered so *In the Charted World*
follows Realm. **Qagwaaz corrected to the timeline in all books:**
Tezcatlipoca himself wore the hero's face (GM's Book round 1 had wrongly
made it his priests). Added: a *Dragon powers in play* rule for Tiamat and
Bahamut, Clerics lines for Grome and Straasha, the Cult of the Hound's
cleric rules, page links for chapter titles with a parenthetical; Ragnarok
as a warning in Odin and Hel; the Storm King dropped from the GM's Book's
notable powers; the PG's Greek clerics: only Poseidon's may ride.

**Gods book, round 3 (2026-11-28): clean.** No serious findings from any
reviewer. Fixed the mediums: Ithaqua's and Grokhar's repeated sentences, a
line saying the Unmade's tiers set only their numbers (not the gods' common
powers), Stoneribs noted as raised by prayer but still a hero, and the PG's
Caelanthe line (Grome and Straasha take no clerics); minor fixes besides
(Surtur waits in Muspelheim, Cthuga's repeated palace line, the Collector's
pointer). **The Gods book review is done.** Next: the Player's Guide.

**Player's Guide, round 1 (2026-11-28).** No leaks of referee secrets.
Fixed: the cleric alignment rule now matches the Gods book exactly (most
Lawful and Chaotic gods take only their own alignment; exceptions listed),
in the PG and the GM's Book's Rules; the two older "two Tuath gods take
clerics" passages; druids-only and priestless gods flagged; the Greek
other-faiths rule and the demihuman cleric caps; Caelanthe's amber arrow,
Odin's eye; secrets softened (the Xocani priests, the northern saying,
Cassian); Sylvaine clans named (Aerlinn, Thornvale, Feyrith); Thalorien
beside the elven gods, as belief; the shaman's turning defined; Saltmere's
850 AC explained (also in the GM's Book); index entries for Tengri, Zeus,
the Hound, Elves, Dwarves, Halflings. Decided: **each land's gods section
lists its favored weapons**, from the Gods book's Clerics lines, mapped to
OSE weapons. Gods book: the Mysteries of Hades' black key.

**Player's Guide, round 2 (2026-11-29; interrupted by a usage limit and
resumed).** No leaks; the alignment rule and every favored weapon verified
against the Gods book. Fixed: the shaman appendix's old "must not oppose"
alignment line (now points to the rule); round 1's "trades and trades";
Cassian's madness in the timeline as hearsay; player-facing faith rules
brought over from the Gods book (Thor's hammers, the Hound's vow, Athena's
zeal, the lampkeepers' forbids and turning); the Aurelian other-faiths rule
defined (sharing rites, spells or counsel; traveling together is allowed);
OSE weapon names; Kū and the Feyrith added.

**Player's Guide, round 3 (2026-11-29): clean.** No serious findings and no
leaks. Fixed: cleric rules given their own *Rules:* label; the other-faiths
rule defined the same way in both books (no rites, spells or counsel with
priests of other faiths, druids and shamans included; traveling and
fighting together allowed; the Gods book's shared meal now only the
strictest priests' custom); Odin's healing sleep, "temple or grove", Kū's
weapons, the Torghul bow for shamans. **The Player's Guide review is done,
and with it item 13: all three GAZ00 books have had three fresh-eyes
rounds.** The Gods book is now 268 pages.

## 14. Character generator site: ideas (backlog, added 2026-11-29)

The site (`player-website/`, live at
<https://ryandavidhartman.github.io/charted-world-osr/>) covers Classic and
Advanced OSE, the official sheet and the house record sheet. Ideas for later,
in the order recommended on 2026-11-29 (not scheduled; pick up when the user
asks):

- [ ] **"Roll me a character" button.** One click: scores, a fitting
  homeland and class, hit points, gold and gear, background rolls and a name
  from the homeland's names table.
- [ ] **A "who you are" paragraph.** Weave the background rolls (trade,
  family, debt, keepsake, ancestor, birth month, rumor) into a short story
  for the background page.
- [ ] **Level-up mode.** Enter new XP; walk through the new hit die, saves,
  THAC0, spell slots and skills; re-export.
- [ ] **A party view.** Keep several characters in the browser; show the
  party side by side (languages covered, turning, infravision, total HP).
- [ ] **Share a character as a link.** Pack the character into a URL (no
  server, no account).
- [ ] **A homeland's eye view.** After choosing a homeland: home on the map,
  its neighbors, how strangers fare there, a saying from that land.
- [ ] **A portrait on the sheet.** The player adds an image (kept in the
  browser) that prints in the record sheet's portrait space.
- [ ] **Visible dice.** Show the dice as they roll, with a keep-or-reroll
  moment under the GM variants.
- [ ] **Quick-start equipment packs** per class, priced within starting gold.
- [ ] **Print-friendly summary cards** (AC, HP, attacks, saves) for the table.

Small rules gaps left out so far:

- [ ] OSE's optional human racial abilities (Advanced: blessed hit points,
  decisiveness, leadership; +1 CHA, +1 CON).
- [ ] The bard's extra language at 4th, 6th, 8th… level.
- [ ] The official sheet's **Title** field (a level title) is left blank.

## 15. The Charted World website (begun 2026-12-06)

The character generator grew into a players' website (`player-website/`,
same address). Decided 2026-12-06: **players only** (no GM's Book or Gods
book content; the site is public), **text generated from the books**
(`scripts/extract_world.py`), built **one slice at a time**, with the books'
art in web-sized copies.

- [x] Slice 1: the shell (home page with the clickable world map, site
  navigation, the generator as one section), the nations (a page each) and
  the gods (a page per land), and the March of Valdren Player's Guide
  chapter by chapter.
- [x] Visual refresh (2026-12-06): hero home page, slim header with a
  phone menu, search, a map viewer, map close-ups on the cards, WebP art,
  reading progress, scroll memory, link previews, dark-mode ink art.
- [x] Slice 2 (2026-12-06): Coins and tongues (with the oaths as a card per
  people) and Names; each nation's page gains its peoples' names and oaths.
- [ ] Next slices, one at a time: the calendar; the history; the background
  tables (perhaps as a roller); the Shaman appendix. The nav has six links
  now; past seven it wants grouping (a "World" menu, say).

## 16. GAZ00 GM's Book: presentation pass (added 2026-12-12)

Goal: easier to use at the table and more fun to browse, without rewriting
approved text. Diagnosis (2026-12-12, all 156 pp. reviewed): the base design
is good, but ~60 spreads share one template (banner, two columns, cream
boxes), so it browses monotonously and nothing on a page says where you
are. Done one item at a time, in this order.

- [x] 1. **Add colored Part tabs to the page edges.** (Done 2026-12-12.) One color band per
  Part, visible on the closed book. CSS only; sets the Part colors used later.
- [x] 2. **Style the book as Hesper's ledger.** (Done 2026-12-12.) A receipt box per spread
  (what she bought, from whom, for what); Khaemthot's letters set as letters;
  a few margin notes in her hand. Receipt and note text needs approval.
  Letters done 2026-12-12 (a bordered sheet, dateline at right, signed
  with the ibis; CSS only). Receipt box dropped 2026-12-12: the
  attribution lines already give every price. Ten margin notes in her
  hand added 2026-12-12 (approved text; `.hand` blocks, brown ink, tilted;
  written in autumn 1000 before she sails; no page moved).
- [x] 3. **Design a sigil for each nation.** (Done 2026-12-12.) Used by items 5, 6 and 10.
  All 21 rendered from prompts gm114–gm134 (national colors, muted
  armorial-roll roundels) and cut out by `prepare_images.py` as 400px
  transparent PNGs in `gmkit/img/`. Not yet placed anywhere.
- [x] 4. **Draw the maps.** (Done 2026-12-12.) Full-spread maps for Part II (Ys-Morath at its
  height, Nekhara, the migrations); a regional map per Part III spread.
  Part III done 2026-12-12: five crops of the labelled hex map
  (`gmkit/make_region_maps.py`, gm135–gm139) replace the region
  spreads' spots, no page moved; East has an arrow to the off-map
  Caelanthe and Isle of Daybreak; Beyond the Map's Edge has no map. The
  five displaced spots are kept for item 9's art spread. Part II done
  2026-12-12: three map plates drawn by `gmkit/make_history_maps.py`
  over the hex map, each with a key (rendered maps were tried and
  rejected): Ys-Morath and the north (layout of the land beyond the
  map approved 2026-12-12: Ys on a headland of the Northern Sea, the
  empire due north of our map, today's ice over its northern half,
  Frostholm across the Great Bay, the Rimewastes far north-east,
  Grakmur and the Cradle on its southern fringe), Nekhara (the lost
  river's course is new) and the Long Walk. The Ys render is a plate
  of its own before the Ys-Morath map. Part II grew 6 pages (156 → 162).
  Revised the same day after review: the Ys-Morath map shows the book's
  whole map (today's names, faint borders) below the north at the same
  scale; Nekhara's land reaches the southern sea so every red arrow starts
  inside it; the Long Walk is redrawn zoomed out over a newly approved
  layout of the south and west: the southern continent across the Sea of
  Ashmaw (its north coast the Southern Wilds), Pyrrhenna in its west, the
  elves' first homeland under the polar ice; west of the map Kesaria, a
  desert, Kharesh beyond it, and the Eldwood far to the north-west. The
  north, south and west layouts are recorded in `planning/setting-decisions.md` (*Beyond the map*).
- [x] 5. **Add a "where and when" strip under each spread title.** (Done 2026-12-12.)
  Became a cartouche over each opener's lower corner (no page moved): a
  small copy of the hex map with a red dot, or an arrow at its edge for
  places beyond it, and the date. Every spread in Parts I-V has one; the
  general Part I spreads and *Aelrhyn's Blade* show the date only. The
  one-line summary was dropped: the epigraphs already do it. Markers
  `<!-- where: x,y date -->` (or `where-right`); `gmkit/make_locators.py`
  draws the maps.
- [x] 6. **Add a timeline ribbon to the Part II spreads.** (Done 2026-12-12.)
  A thin band over the foot of each Part II opener: Appendix A's ages to
  scale, 4000 BC to 1000 AC, with the story's span (read from its
  cartouche date) marked in red. No page moved. Also done the same day:
  Part II reordered into date order, and a new cover drawn by
  `gmkit/make_cover.py` (the ledger, with the painted map burned into
  leather and the sigils round it).
- [x] 7. **Draw diagrams for the cosmology and lineages.** (Done 2026-12-12.)
  Drawn by `gmkit/make_diagrams.py`: *The Shape of the World* (a plate
  after *The Binding*: the Maker, the gods and the dragon gods, spirits,
  mortals, the Land of the Dead, the Unmade's prisons with the lost seal),
  *How a God Lives and Dies* (in the column of *How a God Is Made*, in
  place of the ship-shrine spot, kept for item 9) and *The Children of
  Ys-Morath* (a plate after *The Children of the Slave-Pens*: the Ysari,
  the elves' lines, the beastmen and their descendants, the thralls and
  the Morathine). The book grew 4 pages (162 to 166).
- [x] 8. **Redesign the Part opener pages.** (Done 2026-12-12.) The
  painting stays on the left; the facing title page now carries it washed
  back into the paper, full bleed (`gmkit/make_dvbg.py`), with the
  contents on a framed paper panel over it: a large numeral, the title,
  and each spread with its cartouche date. No page moved. Also: the map on
  Part III's divider lost its old TSR border for the house frame
  (`gmkit/make_map_frame.py`).
- [x] 9. **Add a few spreads that break the template.** (Done 2026-12-13.) A map spread, an
  art spread with captions, a letter page.
  Map spread done 2026-12-13: after *The Charted World at a Glance*, the
  hex map's lands across two full-bleed pages in the house frame
  (`gmkit/make_map_spread.py`), with *The Nations* on the right page: each
  nation's sigil, name and page, by region (`<!-- map-spread -->`,
  `NATIONS` in `build.py`). The book grew 2 pages (166 to 168).
  An inside cover (a plain page after the cover) was added the same day,
  so Chrome's two-page view pairs the spreads. Art spread done 2026-12-13:
  *Pictures I Paid For* closes Part III, the six spare ink spots (gm16,
  58, 60, 62, 64, 66) with captions in Hesper's voice (approved; new: the
  ship's boy of the *Kittiwake*, who drew them for a copper each), each
  pointing to its spread. The book grew 2 pages (169 to 171, counting the
  inside cover). Letter page done 2026-12-13: Khaemthot's first letter
  (Mistmoon 970) on the blank page facing *How to Read This Book*
  (`<!-- letterpage -->` in `front.md`), no page moved. Approved new canon:
  the forged scroll Hesper sold him copied a hymn to a god who "opens the
  ways", its name cut away (Ptah, Maldred's god; neither of them knows);
  the forger put Thoth's name to it; Hesper bought it in Brinehold from a
  man who would not say where he had it, and has asked ever since.
- [x] 10. **Make the long tables easier to scan.** (Done 2026-12-13.) Sigils and era shading in
  the d100 rumors and Appendix B; a visual timeline before Appendix B.
  Rumors and Appendix B done 2026-12-13: each rumor row has a bar in its
  See spread's Part color (sigils dropped: few rumors are about one
  nation); each Appendix B era heading has a thin ribbon of the ages with
  that era in red, and the running header names the era. No page moved.
  The visual timeline page was dropped (agreed 2026-12-13): Appendix A
  and the era ribbons already do its work.
- [x] 11. **Add a question-led finder page at the front.** (Done 2026-12-13.)
  *When a Player Asks*: 21 approved questions, each with its spread and
  page, on the second contents page, which held only the Index line
  (`FINDER` in `build.py`). No page moved.
- [x] 12. **Fill or close up the underfilled pages.** (Done 2026-12-13.)
  Four plates (gm147-150) fill the blank pages that the new map and
  diagram plates had forced in Parts I and II; nine spots (gm151-159) sit
  large below the ledger strip of each spread whose last page was two
  thirds empty (`<!-- spot: foot ... -->`). No page moved (171). The only
  blank page left is the ruled leaf after *The Letter That Never Came*.

## 17. Rework the D&D/TSR/WotC-originated material in all five books (added 2026-12-13)

Scope: D&D/TSR/WotC only (not Mystara, Chaosium or Moorcock). Found by a scan of
the GAZ00 GM's Book on 2026-12-13; the same names recur in the Gods book (about
190 mentions), GAZ00 GM's Book (about 170), GAZ00 Player's Guide (about 60) and
GAZ01 Player's Guide (11); the GAZ01 GM's Book has none.

**Approach (decided 2026-12-13):** a legally defensible nod. Each god keeps its
role and feel in the pantheon, gets a new original name (no sound-alikes) and a
rewritten look, signature details and story. A real lawyer should confirm
before anything is sold.

**The 17 gods in the GM's Book:** Tiamat, Bahamut, Corellon, Rillifane
Rallathil, Deep Sashelas, Moradin, Dumathoin, Abbathor, Yondalla, Garl
Glittergold, Gruumsh, Maglubiyet, Kurtulmak, Lolth, and the demon lords
Yeenoghu, Demogorgon and Orcus. Also: the D&D-specific details (Tiamat's five
heads of five colors, Bahamut's old man with seven golden canaries, the
platinum-dragon knightly orders); the source notes that say a thing is taken
from *Deities & Demigods* (GM's Book `part1.md:347`, `part2.md:598`,
`part5.md:170` and `351`, `part7.md:12`, and others, 15 in all); "BECMI" and
"Basic/Expert" (`part7.md:50`); the word "Gazetteer" as a TSR product term.

**Order:**
1. Draft a new name, role and one-line portrayal for each of the 17; the user
   approves them name by name. Record the approved table in
   `planning/name-mapping.md`.
2. Apply it to the GAZ00 GM's Book, and in the same pass to the Gods book
   entries for those 17, the GAZ00 Player's Guide and the GAZ01 Player's Guide,
   so the books never disagree. Reword the source notes and the BECMI and
   Gazetteer lines. Update the generated and secondary files: the website's
   data (`npm run extract`, `setting.ts`), the art prompts, `make_diagrams.py`,
   both `index.md` files, the Gods book's `build.py`. Check which portraits show
   the old versions (the platinum dragon, the five-headed dragon). Rebuild all
   five books, check the GM's Book first, search source and PDFs for leftover
   old names, update the Drive copies.
3. Later: the Gods book's deeper rework. It also holds 11 more D&D deities not
   in the GM's Book (Clanggedin, Hruggek, Grolantor, Vaprak, Laogzed, Skerrit,
   Skoraeus Stonebones, Semuanya, Eadro, Blibdoolpoolp, Sekolah), the source
   notes (31) and the appendix titled "Converting AD&D to OSR Rules". The goal
   is no D&D gods left in the Gods book. Open: the Callowmere chapter is
   *Deities & Demigods*' Nehwon pantheon (Fritz Leiber, not TSR's own): ask the
   user whether it belongs in this pass.

The internal notes in `planning/` and this file still use the old names; leave
them unless the user says otherwise.

**Pick up here:** step 1, draft the 17 names.

## Reference

**Which source to trust, when two disagree:**
- **Dates and events:** `planning/unified-timeline.md` (the Campaign
  Rewrite) is the authority. The GM's Book's Appendix A is a condensed
  derivative of it, not the other way around.
- **Design decisions** (cosmology, naming, god/hero swaps): `planning/
  cosmology-decisions.md` is the authority.
- **Names:** `planning/name-mapping.md` is the authority for every TSR →
  new name (decided 2026-10-27). The maps are `experimental/New World
  Stylized.jpg` (Player's Guide) and the labeled `New World Hex.png` (GM's
  Book). The `.txt` drafts in `experimental/` are superseded by
  `name-mapping.md`.
- **Everything else in `planning/`** (`project-overview.md`,
  `timeline-faithful-pass.md`, `setting-decisions.md`, `experimental/`;
  also `reference/each-nation-in-half-a-page.pdf`, a TSR page kept out of
  git) is background, not canon to
  override either of the above. `setting-decisions.md` carries its own
  banner saying so, but is kept for its GM secrets and flavor detail — see
  its own entry below. The still-older docs it names in turn (World
  Backbone, Pantheon, The Book of Gods and Fiends, the early Player's Guide
  and Karameikos drafts, the Punchlist, the Handoff Brief, the Desktop
  Handoff) predate the current cosmology, were explicitly retired by the
  user on 2026-10-13, and shouldn't override anything either.
- **The Radiance — not actually a conflict, despite looking like one.**
  `setting-decisions.md` says the Radiance (GAZ3's buried artifact of
  advanced pre-catastrophe technology, with a radiation-based explanation)
  is "cut entirely" (2026-10-08). That's final and unqualified: **all of
  Blackmoor as a technologically advanced civilization is gone**, full
  stop, replaced everywhere by Ys-Morath (sorcery and pacts, not devices).
  Confirmed again by the user 2026-10-26. `cosmology-decisions.md`'s "Open
  threads" entry — something in Glantri possibly being the bleeding heart
  of an Unmade — is a *different, unrelated* idea that happens to reuse the
  name "Radiance." It was never a proposal to revive the cut tech artifact,
  so there's nothing here for the source hierarchy to resolve. If that open
  thread is ever written up, give it a different name to stop the two from
  reading as the same decision.

- `planning/project-overview.md` — where things lived before the git move
  (now superseded by this repo's own structure — see the note at its top),
  and the full session log this plan was drawn from.
- `planning/cosmology-decisions.md` — the design rulebook (the Maker, the
  Unmade as the Cthulhu Mythos beings, gods born from prayer, Ys-Morath
  replacing Blackmoor, the Tuath names, hero/god swaps).
- `planning/unified-timeline.md` — the full era-by-era campaign timeline
  (exported 2026-10-26 from the live Claude Doc, and updated the same day:
  fixed two stale placeholder-register rows that still said Aelvorn and
  Wogar weren't in the Gods book — they were added 2026-10-17 — and an
  American-spelling pass), with a Change column per row (Kept / Rewritten /
  New / Cut, some with a dated note), a Source column naming the
  originating gazetteer, review notes per era, and a Placeholder register
  at the end. The GM's Book's Appendix A timeline is a condensed derivative
  of this; this file has the reasoning and sourcing Appendix A doesn't
  carry.
- `planning/timeline-faithful-pass.md` — the predecessor doc: a more literal
  chronology straight from the Gazetteers, before the campaign's own
  cosmology was applied. Superseded by `unified-timeline.md` for anything
  the two disagree on.
- `planning/setting-decisions.md` — the design doc one layer further back
  than `cosmology-decisions.md`: the original Demonic Grimoire/fiend-based
  framework (Infernus, Avaraz, Ghursag, etc.) that the Unmade later
  replaced. Its framework is superseded, but it's kept for material that
  wasn't carried forward anywhere else: the full "Working of the Unending
  Crown" mechanics (Aelrhyn the White, the Unending Crown artifact, why
  Avaraz froze Ys-Morath instead of ending it, Honor Island's Observatory
  secretly fed by the sleepers' dreams), GM secrets (Al-Kalim trapped in
  Enki's deep, the Night Spider is Set, vampirism's Ysari origin, Koriszegy,
  the Iron Ring), and a long dated decision log with flavor details for
  gods already in the current books (Odin, Thor, Zeus, Athena, Ra, Ptah,
  Thoth, and others). Also confirms the full intended project scope: a core
  pair plus the Gods book (done), then sixteen regional book pairs — one
  per nation, Karameikos and Darokin explicitly named as the first two in
  line.
