# The Charted World website

The players' website for the Charted World: the nations, the gods each land
honors, the regional Player's Guides to read chapter by chapter, and the
character generator. Only player-facing books feed it, since the site is
public: the DM's Book and *Gods of the Charted World* stay off it.

- **Home** (`#/`): the Player's Guide's welcome, and the world map with a pin
  on every nation.
- **Nations** (`#/nations`, `#/nations/<id>`): the eighteen realms of "The
  nations at a glance"; each page has its ruler, tongue and faith, its
  homeland entries, how it treats strangers, its gods, and a link to its
  regional guide where there is one.
- **Gods** (`#/gods`, `#/gods/<land>`): how the world began, the choosing table,
  and each land's gods as the Player's Guide gives them.
- **Coins and tongues** (`#/tongues`) and **Names** (`#/names`): the Player's
  Guide's chapters, with "Sayings, oaths and curses" and the names table as a
  card per people (`PEOPLES` in the extractor says which nations each people
  lives in; their nation pages show their names and oaths too).
- **Regional guides** (`#/guide/valdren/<chapter>/<section>`): every chapter of
  each regional Player's Guide, with its art, maps and town plans.
- **Make a character** (`#/characters`): the generator, below.

Routes are hash routes, so GitHub Pages serves every page from `index.html`.
Around the pages: search across every nation, god and guide section (press
`/` or Ctrl-K; `src/site/Search.tsx`, indexed in the browser), a full-screen
map viewer with pan and pinch-zoom for the maps and town plans
(`src/site/MapViewer.tsx`), scroll positions remembered for Back, and a
phone menu. The books' black-ink spot art is set straight onto the page and
inverted in dark mode. `index.html` carries the link-preview tags; their
picture (`public/og.jpg`) and the home-screen icon are made by the extractor.
The pages are `src/Site.tsx`; their text is **generated** by
`scripts/extract_world.py` (part of `npm run extract`) into
`src/data/world.generated.ts`, rendering the books' markdown with
Python-Markdown and the books' own heading slugs, so the books' cross-links
point at the site's pages (links to chapters the site doesn't have yet keep
only their text). The same script writes the books' art to `public/img/` as
WebP in two sizes, with each picture's size, a tiny blurred placeholder and
its alt text (`ALT`, written from the art prompts) in the page data. Which homeland entries, strangers row and gods sections
belong to each nation, and each nation's map pin, are in its `NATIONS` list;
a new regional guide needs a line in its `GUIDES`.

## The character generator

The generator walks a player through making an
Old-School Essentials character for the Charted World, following the
*Player's Guide* (GAZ00) step by step, and exports a two-page PDF character
sheet in the books' house style.

```
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run smoke      # render every step for every homeland/class, then write sample PDFs
npm run extract    # re-read the Player's Guide after it changes (see below)
```

## Where it's published

Every push to `main` that touches `player-website/` builds the site and
publishes it to GitHub Pages (`.github/workflows/pages.yml`), at
<https://ryandavidhartman.github.io/charted-world-ose/>. The build sets
`PAGES_BASE` to the repository's path; locally the base is `/`. The official
OSE sheet isn't in the repository; on the published site, players load their
own free copy of it in the browser (see below).

## What it covers

- **Rules:** a per-character choice on the class step.
  - **Classic** (the *Player's Guide*'s default): cleric, fighter, magic-user,
    thief, and the dwarf, elf and halfling as classes.
  - **Advanced Fantasy:** race and class chosen apart. All ten OSE races (human,
    dwarf, elf, gnome, half-elf, halfling; drow, duergar, half-orc and
    svirfneblin marked "DM's permission"), with their ability modifiers,
    minimums, languages, abilities, CON resilience and weapon-size limits, and
    each race's maximum level per class. All nine Advanced classes (acrobat,
    assassin, barbarian, bard, druid, illusionist, knight, paladin, ranger),
    with their skills by level, alignment limits and late spellcasting, and the
    *Player's Guide*'s notes on where each fits in the Charted World.
  - Either way, the *Player's Guide*'s Shaman (Torghul and the Clans of
    Tavoruk) and the lampkeeper (Qasirah), and OSE's optional Advanced hit dice.
- **The *Player's Guide*'s steps:** ability scores (3d6 in order; DM variants and
  manual entry), homeland, class (with ability adjustments and hit points), the
  cleric alignment rule and each god's favored weapon, languages, equipment,
  names, and the background tables (trade, family, debt, keepsake, family's
  story, born under, what you've heard, an oath, a gift from home).
- **Levels 1–14:** level and experience points (level follows XP, or set it
  directly); saves, THAC0, hit dice, hit points (a roll per level to 9th, then
  the fixed bonus), spells per day, thief skills and turning all follow the OSE
  level tables, up to each class's maximum level.
- **Spells at every level:** the full cleric, druid, illusionist and magic-user lists, each
  spell with its duration, range and OSE page. Arcane casters keep a spell book
  per spell level (OSE's standard limits, or the optional advanced spell book)
  and choose what they memorise each day; shamans (with their homeland's swaps)
  and clerics choose what they pray for.
- **PDF export:** a two-page character record sheet laid out like the official
  OSE record sheet (tabbed fields, abilities beside saves, combat and the attack
  matrix, encounters, movement and adventuring skills; then equipment, magic
  items, treasure, notes, coins, encumbrance and experience) in the books' house
  style (`src/pdfRecord.tsx`), a separate spell sheet for casters (one
  section per spell level, with ruled lines for spells learned later; it runs on
  to more pages as the book grows), and the background sheet. Made in the browser with `@react-pdf/renderer`, using the
  books' fonts (Uncial Antiqua and EB Garamond, in `public/fonts/`). The PDF
  library is loaded only when someone exports.
- **The regional Player's Guides** (so far *The March of Valdren*): their
  homelands (ford-children, the Larrani, Brasshollow's gnomes, Valdren's
  halflings) join the homeland step in their own panel, with the book's
  family-standing and people rolls. Choosing any of the region's homelands
  (its two Charted World ones included) adds the going-out-unsung note on the
  Equipment step, the regional names, and the home-town roll (with its class
  and standing modifiers), the region's background table and (where the book
  has one, as Valdren's *Earning your verse*) the verse-you-want table on the
  Background step, and puts standing, home, growing up and the verse, in the
  character's own name, on the background sheet.
- Progress is kept in the browser's local storage.

## The official OSE character sheet

The export can fill in Necrotic Gnome's official, fillable **Old-School Essentials
Character Sheet** (both its standard and its item-encumbrance version), keeping
it editable, and append the Charted World spell and background pages. The sheet
is © Necrotic Gnome and is **not in this repository**. To use it:

1. Download it free from <https://necroticgnome.com/products/old-school-essentials-character-sheet>
   (a zip of two PDFs).
2. Copy them into `public/osr-sheet/` as `standard.pdf` and
   `item-encumbrance.pdf`. The folder is gitignored.

The pages appended after the official sheet (spell sheet, background) are drawn
in the official sheet's look, so the whole PDF matches: white paper, black ink,
black label tabs and condensed capital headings in **Oswald** (SIL Open Font
License, `public/fonts/Oswald-OFL.txt`), with EB Garamond for text. The
Charted World sheet option keeps the books' own house style throughout.

Where the sheet isn't installed (as on the published site), players can use
their own copy: the Sheet step links to Necrotic Gnome's free download and lets
them choose the zip, or either PDF in it. The site recognises each sheet by its
form fields, keeps it in that browser's IndexedDB so it needn't be chosen again
("Forget my copy" clears it), and never uploads it (`src/officialUpload.ts`).
Without either, the site offers only its own Charted World sheet. The filler is in
`src/officialSheet.ts`; it writes the sheet's form fields (see `officialFields`)
in EB Garamond, the books' font.

## Where the data comes from

- `src/data/pg.generated.ts` is **generated** from the *Player's Guide* source,
  `../GAZ00 The Charted World - OSR/Player Book/pgkit/pg.md`, by
  `scripts/extract_pg.py`: the homelands, the homeland lookup, how strangers are
  treated, the gods of each land with their favored weapons and *For clerics*
  lines, names, oaths and sayings, and every background table. Don't edit it by
  hand; run `npm run extract` after the book changes. The script asserts the
  tables' sizes, so a layout change in the book fails loudly.
- `src/data/regions.generated.ts` is **generated** from each regional
  *Player's Guide*'s character chapter by `scripts/extract_regions.py` (also
  run by `npm run extract`): the new homelands, the family, people and
  home-town tables, the background table, the coming-of-age text and the
  names. The rules that tie them to the site (which Charted World homeland
  each new one borrows its classes and faiths from, the races it allows, the
  home-town modifiers) are in `src/data/regions.ts`; the book sentences those
  rules depend on are listed in the extractor's `expect`, so a change in the
  book fails the extract. **A new regional book** needs an entry in the
  extractor's `REGIONS` and one in `regions.ts`'s `RULES`;
  `npm run smoke` (`scripts/smoke-regions.tsx`) then checks every regional
  homeland has classes, gods, a full family story and names.
- `src/data/osr.ts` holds the OSE class rules, ability modifiers, equipment and
  short summaries of the 1st-level spells, from the OSE Player's Book.
- `src/data/osr-tables.generated.ts` holds the OSE level progression tables and
  every cleric, druid, illusionist and magic-user spell (duration, range,
  page). It was extracted once from the OSE Player's Book PDF (in
  `../reference/`, not tracked) and checked against the book: 34 cleric, 34
  druid, 72 illusionist and 72 magic-user spells, every page inside its class's
  chapter.
- `src/data/races.ts` holds the Advanced races (OSE pp. 30–39) and the homelands
  each comes from in the Charted World. `src/data/levels.ts` reads it.
- `src/data/setting.ts` ties them together: which faiths each homeland honors,
  which gods take clerics, the cleric alignment rule (the same exceptions as the
  *Player's Guide*), which classes each homeland produces, and favored weapons
  mapped to OSE weapons.
