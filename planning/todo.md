# Work list

The single list of remaining work. Items are in the order we work them,
one at a time. Update it as items finish; the user commits.
Full plan and phases: `fix-plan.md`.
Every infringing item is part of the plan; none is optional.

## Open (in order)

**Done 2026-12-18 (was "Tomorrow first"):**
- a) GM's Book rebuilt; the five redrawn diagrams (printed pp. 20, 23, 48, 118,
  119) checked: current names, no overflow.
- b) Gods book page 6 rebuilt; all five Unmade cards fit ("the Wood-Mother").
- c) Anatomy check of every image in the Gods book (194 portraits and 73 spots,
  plates, openers, dividers). Re-rendered and processed: Circe (169, had three
  arms), Set (40, was nude; now in a kilt), Epimetheus (160, was a duplicate of
  Crius; prompt's mood line changed from "comical" to "earnest, bewildered"),
  Tyche (154, round ears). Kept on purpose: Anhur's four arms; the blurred face
  in `11_opener_veyrecourt`.
- Gods book, GM's Book and Player's Guide (with its Acknowledgments) rebuilt and
  copied to their shipped folders in the repo. Not copied to Drive.

1. Check the rebuilt GM's Book and Gods book page by page (the user does
   this): the nine Vaelstone images, the new Unmade portraits, the Hrimmara,
   Ozmaar and Veshkaal entries.
2. Rewrite the D&DG-derived prose of the Gods book (Phase A item 4).
   **Decided 2026-12-17 (option B):** keep the converted OSE stat lines;
   rewrite only the prose that tracks D&DG (chapter intros, each god's
   description and Powers wording, creature sections), drawn from the real
   myths. Do NOT work region-framing or history changes into this pass: those
   are Phase B. The "D&DG" source column and every D&DG citation are already
   removed from `gods.md`.
   First pass done (2026-12-17): Celtic (Tuath), Amaret (Egyptian), Aurelion
   (Greek), Mistveil, Nonhumans (all but Grokhar's history, see item 5),
   Skaldmark (Norse). **Second pass done 2026-12-18:** the check against D&DG
   (`reference/ddg_ocr.txt`, from the Internet Archive scan's OCR text; script
   `cmp.py` in the session scratchpad: 6-word runs shared with D&DG) flags
   nothing in these six Parts or the Unmade now. Tavoruk (Part IX) reworded too
   (2026-12-18, clear). **Lords of Death done 2026-12-18:** the Judge of the Dead's Powers (it followed D&DG's Yama) rewritten, numbers kept; Anhur's description, Powers and Clerics rewritten (extra arms now only when outnumbered). **Rewrite pass done 2026-12-18:** about 90 entries in Skaldmark, Aurelion, Nonhumans, Tavoruk, Mistveil, Tuath and Amaret had their descriptions, Powers and Clerics rewritten from the myths; all numbers and rules kept. Gods book rebuilt and copied to `gods/`. The word-overlap score is too crude to prove a clean result (it shares myth vocabulary and stat numbers), so a side-by-side read is the only real check. **Ixmorra done 2026-12-18:** her Powers were Lolth's set (a TSR/WotC character, so an IP problem); replaced with a new oath-and-web set; Gods book rebuilt and copied. **Ptah, Heracles and Tlazolteotl redone 2026-12-18** (second look found the first pass too close; rewritten more deeply, Gods book rebuilt and copied). **Full read-through done 2026-12-18:** every rewritten paragraph in the seven D&DG-based Parts was read next to the original, worst matches first, and the close ones rewritten (about 110 more paragraphs). What remains is one-line rule text, which can only be reworded; the stat lines themselves follow D&DG numbers (decision B). Callowmere,
   Corallis, Qasirah, Torghul, Veyrecourt and the Dragon Powers share nothing.
   Paraphrase that follows D&DG's structure is not caught by the check.
   Amaret replacements made: Apshai became Khepri, flame snakes became uraei,
   Minions of Set became the Marked of Set (GM's Book parts 5 and 6 updated);
   `85_portrait_khepri` and the new `40_spot_set` are processed into `img/`.
3. Acknowledgments page: done 2026-12-18 (same text in the GM's Book, Player's
   Guide and Gods book: myths and religions, Howard, Vance, Leiber, Lovecraft;
   not affiliated with Wizards of the Coast). Left for the lawyer: any
   compatibility notice or logo, and whether the Wizards line is wanted at all
   now that the books carry no D&D content.
4. Phase B and C: see `fix-plan.md`. Includes the Umbreth book (shadow elf
   region), which must give the website's Ashen dwarves and Delver gnomes a
   home and a culture.
5. **Phase B items found in the D&DG pass (2026-12-17; do not work them
   before Phase B):**
   - **Appendix B timeline audit.** Compared with `reference/timeline-faithful-pass.md`
     (the GAZ1-14 timeline), 136 of the GM's Book's 240 rows match a Gazetteer
     entry on date and wording: 7 of 11 before 3000 BC (the Ys-Morath rows
     mirror Blackmoor, Tolmani/Xocani mirror Oltecs/Azcans), 33 of 65 in
     2000-500 BC, 12 of 20 in 500 BC-0, 22 of 31 in 0-500 AC, 36 of 47 in
     500-900 AC, 26 of 43 in 900-1000 AC. Only the War of the Gods band
     (3000-2000 BC) is original. Appendix A, the Player's Guide timeline and
     the GAZ01 books carry the same events. Replaced as part of the new world
     timeline (fix-plan item 6).
   - **Grokhar and the orc storyline.** The Gods book entry (Nonhumans) says
     Grokhar's history is "drawn from the Shattered Reach gazetteer": the Quest
     for Steel, the Great Shaman and his floating gri-gri, the Battle of
     Khazrun, ogres at the Marudhar Desert and Ogrefell, the three nations,
     Larkwater, the Painted Orcs sacking the Tavoruk capital. Also Gorvak's
     Great Horde, Ulzhai-Khan, the Obsidian Fang and the Rock of Gorzhul,
     Queen Mozgra, Slobbertusk, Durgash, and the Ghrask/Ghurzak/Durgh Uzzor
     orc rule of the Hollows. It runs through the GM's Book (Part 1 ledger,
     Parts 2 and 6, Appendices A and B, index), the Player's Guide timeline and
     index, the website data, and the Gods book (Grokhar, the Tavoruk
     chapter). Geography problem: the new map puts the orcs in the Red Holds
     (Wide East), Deepcairn is on the Cold West and Tavoruk and Hollowdown on
     the Green South, so the old war on the dwarves, the sack of Tavoruk and the
     orc rule of the Hollows do not work. "Shattered Reach", "Five Hollows",
     Callowmere, Veyrecourt and Caelanthe are not among the 19 regions.
     Proposed (not applied): Grokhar as a Red Holds chieftain who unites the
     hill-tribes under red clay paint and fights the Torghul; the Red Drum
     replaces the gri-gri; new names for Gorvak, Mozgra, Slobbertusk, Durgash
     and the rest. Open decision: what happens to Tavoruk's enslavement.
   - Duke Aurek, the empire's conquest, the baronies and the vampire woods
     are replaced in the GAZ01 conversion to Tuathmor (fix-plan item 9).

## Done

- 2026-12-17: Gods book chapters (Parts I-XII) reordered alphabetically by
  land and renamed to one pattern, "The Gods of <our land or people> (<real
  inspiration>)": Amaret, Aurelion, Callowmere, Corallis, Mistveil Isles,
  Nonhumans' Deities, Qasirah, Skaldmark, Tavoruk Clans, Torghul, Tuath,
  Veyrecourt and Caelanthe. `build.py` PARTS and the GM's Book part7 table
  updated. Draft build: 284 pp.; Part X (Torghul) now ends with a blank page
  that wants a plate. Not shipped.
- 2026-12-17: Callowmere creatures added to the Gods book (`gods.md`, new
  section "Creatures of the Callowmere gods"): Lotan (Yam's seven-headed sea
  serpent, unique), the Rephaim (Ugaritic shades of dead kings, Mot's court)
  and the winged sphinx (temple gate guardian). Written from Ugaritic and
  Phoenician sources only; no Leiber material. No art yet: if the build leaves
  blank pages, add a Rephaim spot (crowned shades feasting at a long table in the
  dark) to fill one. Books NOT rebuilt.
- 2026-12-17: Owlbear (GAZ01 GM's Book encounter table, `ch14.md` line 82)
  KEPT by decision: the word is in common use (Owlbear Rodeo is a popular
  virtual tabletop). Legal status not verified; a question for the lawyer.
- 2026-12-17: Website races Duergar and Svirfneblin renamed Ashen dwarf (`ashen-dwarf`) and Delver gnome (`delver-gnome`); rules unchanged. Planning note: the Umbreth book adds both (see `new-world.md`, Umbreth row).
- 2026-12-17: Website race Drow renamed Shadow elf (id `shadow-elf`), the
  shadow elves of Umbreth already in the books.
- 2026-12-17: Demon names replaced. Hargosh became Andras, Ose and Bifrons
  replace Ommerath and Sepulgaar, all named from the Ars Goetia and Weyer's
  Pseudomonarchia Daemonum (1577), with attribution in the Gods book
  introduction and in the demon-lords entry. Juiblex and Quaolnargn dropped
  (no book uses them). The Gods book intro no longer says "Morrhuun Mythos"
  (a rename error) and no longer cites D&DG for the Unmade. Books NOT rebuilt.
- 2026-12-17: IP scans. Moorcock and Leiber: all five books clean in built
  text; stale Moorcock and Nehwon art prompts deleted. TSR/WotC scan: its
  findings are the demon names (done), the website races (done), the owlbear (kept) and open item 3 above.
- 2026-12-17: The Unmade reworked (Derleth and Lovecraft). Elder Signs became
  Vaelstones, with nine new GM's Book images. Ithaqua became Hrimmara, Cthuga
  became Ozmaar (flame creatures became cinder-wights), Hastur became
  Veshkaal (byakhee became wind-rooks). Cthulhu became Morrhuun,
  Shub-Niggurath became Ishvarra, Yog-Sothoth became Ennuvar, Azathoth became
  Hazruun, Nyarlathotep became Sarhaith, Deep Ones became Tidewrought, Great
  Race became Aeonwrights, Mi-go became Skevrin, shoggoths became the
  Unshaped, the Necronomicon became the Book of Unspeakable Names (by
  Ishmeru the Listener), the Pnakotic Manuscripts became the Seven Fragments
  of Ys. Entries, stats and forms rewritten; the Primordial Ones redesigned;
  all new Gods book portraits and spots rendered and processed. Both books
  rebuilt and shipped. The archive files `gm.md`, `prototype.md` and
  `narrator-profile.md` still carry the old names and were left alone.
- 2026-12-16: Leiber material replaced. The Nehwon chapter became the twelve
  Phoenician and Carthaginian gods of Callowmere (Baal Hammon, Tanit, Melqart,
  Astarte, Eshmun, Reshef, Yam, Mot, Kothar-wa-Khasis, Baal Saphon, Elissa,
  the Pataikoi), with portraits; the GM's Book, Player's Guide and website
  mentions of Kos and Nehwon were fixed.
- 2026-12-15: The Pale Lords, Aelrhyn and the blade reworked (less is more:
  the Rod of Eons replaces the soul-eating blade; the Pale Lords' dragons are
  kept); four images redone.
- 2026-12-15: The D&D/WotC gods renamed. Tiamat is now Kethrazar.
  Darnizhaan's hook restored as Oshkhaleth.
- 2026-12-15: The Moorcock chapter in the Gods book replaced by "The Lords of
  Order and the Chaos Lords", with its art and layout.
