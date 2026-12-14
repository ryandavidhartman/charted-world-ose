# Known World (OSE homebrew) — project overview

> **2026-10-26 note:** this file is kept as-written from the session that
> produced it (2026-10-17), as a record. Since then the project moved from
> Google Drive + Claude Docs to this git repo (`~/dev/source/charted-world-osr`,
> pushed to `github.com/ryandavidhartman/charted-world-osr`, renamed from `known-world-ose` on 2026-11-29 and from `charted-world-ose` on 2026-12-13). That means the
> **"Where things live"** and **"Practical notes"** sections below — the Drive
> paths, the Claude Doc links, the doc-export/asset-upload workflow, the
> Drive-sync warning — describe the *old* workflow and no longer apply. For
> the current structure and build steps, see the `CLAUDE.md` at this repo's
> root and in each book's kit folder. See `NEXT_STEPS.md` at the repo root
> for this plan's open items checked against the current files.

Goal: rework TSR's classic Known World / Mystara Gazetteers into a homebrew setting using Old-School Essentials rules.

## Where things live
- Google Drive root: "Known World" folder (id 1T5zsIE3Jhpg8EJ5esBDwh7i-dFbYeUvY); synced on the user's PC at C:\Users\RyanD\Google Drive\The Known World (reachable when the session is linked to the computer).
  - GAZ00 The Charted World - OSR/ → DM Book/ (The_Known_World_DMs_Book.pdf, 48 pp with 8 images, rebuilt 2026-10-17; DM_PDF_build_kit.zip; images/), Player Book/ (The_Known_World_Players_Guide.pdf, 30 pp with 5 images, rebuilt 2026-10-17 after proofread; PG_PDF_build_kit.zip), gods/ (Gods_of_the_Known_World.pdf, Gods_PDF_build_kit.zip, images/)
  - GAZ01 Karameikos - OSR, GAZ11 Darokin - OSR, GAZ15 Dawn of the Emperors (source), Summary/ (Deities & Demigods PDF 35 MB, X1 Isle of Dread, Known World map, Original Time Line.pdf, OSE Demonic Grimoire, "Each nation in half a page")
- Claude Docs (source of truth for each book):
  - "Gods of the Known World": https://claude.ai/code/artifact/f6adfb1d-ebc2-4b9f-8a04-825fbdd679da (tabs: book text 4e872d64-2e51 [node a677e71b-42cc; replaced 2026-10-17, old tab 5b21a5ac deleted], Handoff notes, Art prompts)
  - "The Known World — Player's Guide": https://claude.ai/code/artifact/81192d51-c383-4b77-b97d-6680b9f9e208 (one tab, file 7e6d9af1-d31e, node 889d5cd1-4baa)
  - "The Known World — DM's Book": https://claude.ai/code/artifact/0177e179-cbd5-4f79-a517-d231387648a2 (one tab, 9fe0892b-2c16; includes Appendix A timeline and Appendix B calendar)
  - "Unified Timeline of the Known World — Campaign Rewrite": https://claude.ai/code/artifact/9f82096c-272a-41bb-8c1d-0f391ad023ec (working timeline with Change/Source columns and notes; the DM's Book Appendix A is derived from it)
  - Older planning docs exist too (World Backbone, Setting Decisions, Pantheon, The Book of Gods and Fiends, Player's Guide, Karameikos books). They predate the current cosmology.
- Cosmology, naming and timeline decisions: claude/cosmology-decisions.md

## Status (as of 2026-10-17)
- Gods book: FINISHED 2026-10-17. 105-page PDF with 43 images, proofread, in the gods folder with its build kit. Includes the Unmade chapter, the Gods of Thothia chapter (Egyptian, veiled), and the Scáthach, Aelvorn and Wogar entries. D&DG stat oddities evened out (Kū five aspects, Hunapu medium range 300', Roofdrak HD 19 (150 hp), Haaashastaak I 3).
- Timeline rebuilt for the new cosmology and the Celtic Tuath (Campaign Rewrite doc and DM's Book Appendix A).
- DM's Book doc fully reconciled (2026-10-17): For the referee, At a glance, history chapters, Cosmology (gods by region, the Unmade instead of fiends, dragon powers, Lords of Death, spirits), Rules, secrets register and Appendix A. PDF rebuilt from it (46 pages) on 2026-10-17.
- DM's Book build kit made 2026-10-17 (DM Book/DM_PDF_build_kit.zip): export the tab as markdown → dm.md, python3 build.py. Same series look as the Gods kit; the map is placed by the script after "At a glance".

- Player's Guide reconciled 2026-10-17: Gods-book pantheons and alignments; Tuath (Celtic names); Pale Lords of Ys-Morath legend; 'How the world began' (each faith has its own creation myth; the shared memory is the War of the Gods and the chained 'things beneath'; the Maker is only a sages' idea, which the Path of the Lamp claims); hero swaps and history rows matched to the timeline; no Nithia, Unmade names or prayer-born gods (those stay DM secrets). Build: pgkit (export tab → pg.md, python3 build.py); map placed after 'The nations at a glance'.

## Next session (paused 2026-10-17)
1. Gods book is finished.
2. Player's Guide reconciled and rebuilt (2026-10-17) with a build kit.
3. Combined proofread of DM's Book + Player's Guide DONE 2026-10-17: DM god alignments corrected to the Gods book (Demeter, Balder/Bragi/Frey/Freya Lawful; Hecate Chaotic); Ardhrim removed; Sind's "Maker" renamed "the Artificer"; three PG secret leaks removed; American spelling throughout. Both PDFs rebuilt (DM 46 pp, PG 14 pp).
   Follow-ups fixed the same day: timeline rows put in date order; dwarven count is 1492 years since Sardal Pass (492 BC); halfling/gnome pantheon cell filled; ability checks cited as an OSE optional rule (no page number); Mictlan founded c. 1468 BC.
4. Art DONE 2026-10-17: DM's Book 8 images (dm01–dm08), Player's Guide 5 (pg01–pg05); prompts in each doc's Art prompts tab and as *_Art_Prompts.txt in each folder; raw images in each folder's images/. build.py places them via SPOTS_H3 / SPOTS_H2 / OPENERS maps.
5. Player's Guide gained a chapter 'Making a character of the Known World' (2026-10-17, ~8 pp, placed before the history): step-by-step, 17 homeland entries (Speaks / Common classes / Others assume / Why adventure / From home), classes in the world + Advanced classes table, faith table (asks/forbids/symbol/enemies), background d20/d12 tables, 'What you've heard' d20 rumors, 'How you'll be treated' table, optional 'gift from home' rule, worked example (Siobhan ní Bhriain, Tuath cleric of Brigit).
   Split rule agreed: the core Player's Guide gives enough to CHOOSE a homeland; each regional Player's Guide gives enough to LIVE there (regions, social class, local institutions, temples and sects, regional background and rumor tables, local law, larger regional rules, a 'local hero' example).
6. Chargen chapter moved right after Welcome and wired to the rest of the book (2026-10-17): 12 steps with 'Look it up' pointers; 'Read next' line in each of the 16 homelands; 'For your character' shaded prompt boxes (blockquotes) opening Nations, Gods, Coins, Names, Calendar, History; new sections 'Your family's story' (events per homeland keyed to the history + d6 'What your ancestor did') and 'Born under' (d12 month omens); worked example ends with a 'Known World background' table (entry / where it comes from / Siobhan). PG style.css has blockquote styling.
7. PG usability loop (agreed 2026-10-17): implement -> fresh-eyes review (new-player walkthrough agent + editor agent + canon/secrets checker) -> fix only broken/confusing/inconsistent findings, log taste notes -> stop when no serious/medium findings or after 3 automated rounds. Human checkpoints: after round 1 (structure + 'decisions for you') and at the end.
   Round 1 DONE: new order Welcome(+map) / Making a character (one-page Core 1-7 + optional background 8-12, homelands, Homeland lookup table: tongue/coins/faith, classes) / nations (+How strangers are treated) / gods (per-faith 'For clerics' asks/forbids/symbol/enemies; faith table removed) / coins / names / calendar / history / Background tables appendix (trade, family, debt, keepsake, family story d4 table + d6 ancestor, Born under with season, What you've heard, A gift from home, worked example, blank Known World background sheet). Auto page numbers on cross-refs (markdown links + WeasyPrint target-counter). Build: toc slug ids, TOC subsections for chargen & appendix, table captions, sheet page.
   Coin names verified in gazetteers: Thyatis lucin/asterius/denarius, Alphatia crown/mirror/judge, Glantri ducat/sovereign/penny, Ylaruam dinar/dirham/fal, Ierendi geleva/sana/cokip, Shires yellow/star(steel)/point, Rockhome trader/star/stone, Ethengar tangs, Darokin daro. Invented/assumed: N. Reaches hacksilver, Minrothad any coin, Atruaghin barter, Thothia Alphatian coin; oaths for Minrothad/Atruaghin/Thothia; Minrothad names row.
8. Usability loop DONE (rounds 2-4, 2026-10-17). Regional coin names REMOVED from the PG at the user's request (belong in regional books; general gp/sp/cp rule kept). Gods chapter now has an h3 per land (in contents). Old Faith fix: most Tuath gods take druids only; only Diancecht (L) and Arawn (C) take clerics; worked example Siobhan is now a Lawful cleric of Diancecht with 6 hp. Step 4 notes god-specific cleric rules and lampkeepers (Lawful/Neutral, serve the Lamp). Secrets softened (Pale Lords/ice, Morathine 'fire-wizards', Ys-Morath causality). Layout: wide tables >=3 cols, dice/lookup tables kept whole with captions, TOC with subsections in two columns.
   Resolved 2026-10-17 (user decisions): Old Faith druid-only rule stands. Shamans (Ethengar, Atruaghin) are a DRUID VARIANT in all three books (Gods book 'Shamans' section in the Eternal Sky chapter gives the rules: any alignment the god allows, leather/wooden shield + god's favored weapon, drum, spirit journey at 7th+, turn ghosts/spirits only). Gods book gained full entries for Clanggedin (L, lesser), Dumathoin (N, lesser), Abbathor (C, demigod) + Quick Reference rows, and is now in American spelling (107 pp). DM timeline: Great School of Magic; 858 republic becomes the Principalities.
9. NEXT SESSION (plan agreed 2026-10-17 evening): finish the three world books before Karameikos.
   a. Shamans: build specific shaman variants per region. Regions with shamans: Ethengar (sky/spirit shamans, böö/udgan), Atruaghin clans (clan shamans, medicine bundles, vision quests), and possibly humanoids of the Broken Lands; shadow elves (Aelvorn's shamans) are a 4th candidate. User leans to an APPENDIX IN THE PLAYER'S GUIDE. Claude's view: base Shaman class (druid variant: alignment per god, leather + wooden shield + god's favored weapon, drum, spirit journey 7th+, turn spirits only) + Ethengar and Atruaghin variants in a PG appendix (playable homelands); humanoid and shadow-elf shamans (NPC/DM-permission) in the DM's Book; Gods book keeps only god-specific perks and points to the appendix (remove the duplicated rules from its Eternal Sky 'Shamans' section). Fix the DM's Book reference to a separate 'Shaman — OSE Druid Variant' doc (may not exist) to point at the new appendix.
   b. One review round on the DM's Book (usability: can a DM find things fast?) with fresh-eyes agents, same severity rules as the PG loop.
   c. Rules check of new Gods-book material (shaman rules, Clanggedin, Dumathoin, Abbathor) and a cross-book consistency pass (Old Faith druid-only, lampkeepers L/N, shamans).
   d. Then: Karameikos regional books (Tuath names; regional coins live there now).
- Google Drive sync often reverts a freshly committed PDF to the previous version: after committing, wait ~2 minutes, check the size with device_bash, and re-commit with force if it reverted.
- The cloud workspace (/home/claude/kit, /home/claude/dmkit) may be gone in a new session: rebuild the kits from the zips in the gods and DM Book folders (stage, unzip; fonts and images are inside).

## Practical notes
- The Drive connector can't download files over 10 MB. Link the session to the user's computer (desktop app) and read the synced Drive folder, or have the user attach files.
- Large rewrites of a Claude Doc: write the markdown locally, upload it as an asset to the doc's artifact (Artifact publish with asset:true, one file per call), create a blob record ({"asset": id}), then `update` with an insert whose source is {"as":"markdown","from":{"kind":"blob","id":"blob/…"}} (one blob per update call), and delete the old blocks by id with ifRev. Get top-level ids from a saved full `view` read.
- Export a tab: `export` with the tab's file id (not its node id); the markdown is base64 in data.bytes_b64.
- Gods build: export main tab as markdown → gods.md, pip install weasyprint markdown, python3 build.py.
- Image prep for new art: openers centre-cropped to 2:1 (1376×688); ink spots converted to greyscale, levels lightened (v×255/228), then multiplied by #fbf6ea.
