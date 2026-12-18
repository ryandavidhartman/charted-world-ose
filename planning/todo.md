# Work list

The single list of remaining work. Items are in the order we work them,
one at a time. Update it as items finish; the user commits.
Full plan and phases: `fix-plan.md`.

## Open (in order)

1. (Done 2026-12-15) Replace the old Moorcock god names with the new ones in
   the GM's Book, Player's Guide, GAZ01 books (none found), the Gods book
   build files, the player website and `cosmology-decisions.md`.
2. (Done 2026-12-15, closed by the user) Gods book art and layout for the
   new chapter: 20 images + 6 spots placed, old art deleted, "In play"
   sections, "Pacts at a glance" table and "Choosing a patron" added.
3. Rework the Pale Lords, Aelrhyn and the blade. PRINCIPLE: less is
   more (see `ys-morath-rework.md`). Sub-steps, in order:
   a+b. (DONE 2026-12-15) GM's Book Part 2 chapters "The Pale Lords" and
      "The Working of the Unending Crown": original text, with the waxen
      look, Thalmorin, and the rod.
   c. (DONE 2026-12-15) Rod of Eons: power A, "will not let a thing end";
      what it saves stays as it was, wound and all. Part 4 rewritten.
   d. (DONE 2026-12-15) Every other mention: GM's Book, Gods book, planning
      docs, website (nothing to change), Player's Guides (nothing to
      change). DECIDED: the Pale Lords' dragons are KEPT; change none.
   e. (DONE 2026-12-15) Four images redone and processed into `img/`: gm27, gm70, gm71, gm155. User approved them as they are. Next: rebuild the GM's Book to check.
4. Rename the D&D/WotC gods. DONE (names approved 2026-12-14, applied to the
   live books; table in `archive/name-mapping.md` sections G and G2).
   Tiamat's new name Ashkarra was changed to **Kethrazar** on 2026-12-15
   (it clashed with Ashkarun). REMAINING: Juiblex and Quaolnargn (D&D
   demons, now only in `cosmology-decisions.md` line 20) need new names;
   approve each name first.
5. Darnizhaan's hook: RESTORED 2026-12-15 as **Oshkhaleth** (Lesser god,
   Veyrecourt chapter of the Gods book, p. 237; portrait 285 in place).
   The old name and stats came from Deities & Demigods; the hook is ours.
6. Phase A item 2: replace the Leiber material (Gods of Callowmere,
   including the Eyeless Witch).
   DECIDED 2026-12-15: replace the Nehwon chapter with the Phoenician and
   Carthaginian pantheon (real mythology; Callowmere is a merchant republic
   like Tyre and Carthage). Next: choose the gods and map them to the old
   slots, one at a time; drop the Eyeless Witch and all Leiber names.
   APPROVED LIST (12): Baal Hammon (Greater), Tanit, Melqart, Astarte, Eshmun,
   Reshef, Yam, Mot, Kothar-wa-Khasis, Baal Saphon (Lesser), Elissa and the
   Pataikoi (Demigods). No Moloch. Tiers and alignments settled per entry.
   PROGRESS 2026-12-15 (new chapter in `gods.md`, Callowmere): opening
   (intro, merchant faith, Thieves' Guild, House of Shields) and entries
   Baal Hammon, Tanit, Melqart, Astarte, Eshmun, Reshef, Yam, Mot, Kothar-wa-Khasis, Baal Saphon, Elissa, the Pataikoi are IN (all 12 written)
   (Mot sits before the old Death entry, which is deleted with the other
   Nehwon entries). The old Nehwon entries and creatures (14 + 10) were DELETED
   2026-12-16 (backup: scratchpad only). TO DO: decide on Callowmere creatures; (Saint Vesk/Teodric lines DONE: now Melqart and Eshmun); (Death/Collector cross-ref DONE: now Mot); (line 172 note and line 72 DONE and line 58 DONE); (`build.py` edits DONE 2026-12-16, incl. stale Kethrazar/Orvathen anchors; old Nehwon art DELETED 2026-12-16, recoverable from git); GM's
   Book and Player's Guide mentions of Kos and Nehwon (EDITED 2026-12-16 in part1/3/6/7, index, pg.md; website DID have them (generated data and `setting.ts`), fixed 2026-12-16; books rebuilt and shipped 2026-12-16; `gm.md` is an archive and was left alone); (DONE 2026-12-16: portraits for all 12; Gods book rebuilt, 282 pp.; Quick Reference Callowmere table rewritten and built 2026-12-16) (prompts written 2026-12-16: `gods/source/Gods_of_the_Charted_World_Art_Prompts_6.txt`, files 286-297; rendered and processed into `img/` 2026-12-16; Pataikoi redone and approved); rebuild.
7. Phase A item 3: rework the Unmade (Derleth and Lovecraft).
   PROGRESS 2026-12-16: Derleth cuts and replacements, one at a time, each
   designed with the user first. DONE: Elder Signs -> **Vaelstones** (gray-green
   palm-sized stone with a thumb-sized hollow, made from stones the first
   worshippers prayed over; text renamed in Gods book, GM's Book, notes; books
   NOT rebuilt). Nine images (gm04, gm06, gm12, gm13, gm33, gm84, gm85, gm104,
   gm106; prompts in `GAZ00 The Charted World - OSR/GM Book/GM_Book_Art_Prompts_Vaelstone.txt`; gm124 stays)
   RENDERED and processed into `gmkit/img/` 2026-12-17; GM's Book rebuilt 2026-12-17. Ithaqua -> **Hrimmara, the Long Winter**
   DONE 2026-12-17 (renamed everywhere live; Gods book entry rewritten; portrait 247 rendered and processed into
   `gods/source/img/` 2026-12-17, old Ithaqua portrait deleted; books NOT rebuilt;
   Hastur's line "servant Hrimmara" and the archive `gm.md`/`prototype.md`/`narrator-profile.md` still say Ithaqua).
   Cthuga -> **Ozmaar** (flame creatures -> cinder-wights) and Hastur -> **Veshkaal, the King Unnamed**
   (byakhee -> wind-rooks): DONE 2026-12-17 in text (Gods book entries rewritten with new stats; renamed in GM's Book,
   GAZ01 index/ch4/ch13, cosmology-decisions); portrait prompts 246 and 248 in `Art_Prompts_4.txt` TO RENDER (old portraits deleted);
   books NOT rebuilt; archive `gm.md`/`prototype.md`/`narrator-profile.md` unchanged. Lovecraft-origin NAMES renamed 2026-12-17 (text only, live files):
   Cthulhu -> Morrhuun, Shub-Niggurath -> Ishvarra (Mother Beneath the Wood), Yog-Sothoth -> Ennuvar, Azathoth -> Hazruun,
   Nyarlathotep -> Sarhaith, Deep Ones -> Tidewrought, Great Race -> Aeonwrights, Mi-go -> Skevrin, shoggoths -> the Unshaped,
   Necronomicon -> Book of Unspeakable Names (Ishmeru the Listener), Pnakotic Manuscripts -> Seven Fragments of Ys.
   Forms and stats of all five Unmade and the four creature races REWRITTEN 2026-12-17 (Gods book; Ishmeru's death changed in
   Gods book and GM's Book part 4). ALL Gods book images for the new names rendered and processed 2026-12-17 (33 opener, 34 Morrhuun, 35 Sarhaith, 36 Tidewrought,
   246 Veshkaal, 247 Hrimmara, 248 Ozmaar, 249 Ishvarra, 250 Ennuvar, 251 Hazruun); no art for Skevrin, Aeonwrights,
   Unshaped, wind-rooks, cinder-wights, Primordial Ones (redesigned). Gods book and GM's Book REBUILT and shipped 2026-12-17.
8. Phase A item 4: rewrite the gods' stats and prose independent of
   *Deities & Demigods*. This includes the "D&DG" source table and the
   chapter structure that follows D&DG (gods.md lines 151-169, 5588, 5698).
9. Cleanse the OSE Demonic Grimoire demon names (Hargosh the Howling,
   Ommerath the Twinned Prince, Sepulgaar the Grave-Prince: gods.md lines
   1956 and 2130, GM's Book part7.md line 12, cosmology-decisions.md line 20).
   Replace them with original names, or confirm the OSE license covers them.
10. Cleanse TSR/WotC race names from the player website: Drow, Duergar and
    Svirfneblin in `player-website/src/data/races.ts`, `setting.ts` and `osr.ts`.
11. Cleanse the owlbear (TSR monster) from the GAZ01 GM's Book table,
    `GAZ01 ... /GM Book/gmkit/ch14.md` line 82.
12. Phase A item 5: acknowledgments page and branding notes. (The GM's Book
    acknowledgment was reworded 2026-12-17: no Moorcock; Howard, Vance,
    Lovecraft, Leiber named; no D&D or Gazetteer. Lawyer to review.)
13. Phase B and C: see `fix-plan.md`.

IP scans done 2026-12-17: Moorcock and Leiber, all five books clean in built
text (stale art prompts deleted). TSR/WotC scan: items 8 to 11 above.
Every infringing item is part of the plan; none is optional.

## Done

- 2026-12-15: Phase A item 1, the Gods book chapter "The Lords of Order and
  the Chaos Lords" replaces the Moorcock chapter (`gods/source/gods.md`;
  PDF rebuilt, 273 pages).
