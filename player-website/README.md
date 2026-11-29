# Charted World character generator

A React + TypeScript + Vite site that walks a player through making a 1st-level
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

## What it covers

- **Rules:** OSE Classic Fantasy (cleric, fighter, magic-user, thief, and the
  dwarf, elf and halfling as classes), plus the *Player's Guide*'s Shaman (Torghul
  and the Clans of Tavoruk) and the lampkeeper (Qasirah). Advanced Fantasy is not
  supported yet.
- **The *Player's Guide*'s steps:** ability scores (3d6 in order; DM variants and
  manual entry), homeland, class (with ability adjustments and hit points), the
  cleric alignment rule and each god's favored weapon, languages, equipment,
  names, and the background tables (trade, family, debt, keepsake, family's
  story, born under, what you've heard, an oath, a gift from home).
- **Levels 1–14:** level and experience points (level follows XP, or set it
  directly); saves, THAC0, hit dice, hit points (a roll per level to 9th, then
  the fixed bonus), spells per day, thief skills and turning all follow the OSE
  level tables, up to each class's maximum level.
- **Spells at every level:** the full cleric, druid and magic-user lists, each
  spell with its duration, range and OSE page. Arcane casters keep a spell book
  per spell level (OSE's standard limits, or the optional advanced spell book)
  and choose what they memorise each day; shamans (with their homeland's swaps)
  and clerics choose what they pray for.
- **PDF export:** a character sheet, a separate spell sheet for casters (one
  section per spell level, with ruled lines for spells learned later; it runs on
  to more pages as the book grows), and the background sheet. Made in the browser with `@react-pdf/renderer`, using the
  books' fonts (Uncial Antiqua and EB Garamond, in `public/fonts/`). The PDF
  library is loaded only when someone exports.
- Progress is kept in the browser's local storage.

## The official OSE character sheet

The export can fill in Necrotic Gnome's official, fillable **Old-School Essentials
Character Sheet** (both its standard and its item-encumbrance version), keeping
it editable, and append the Charted World spell and background pages. The sheet
is © Necrotic Gnome and is **not in this repository**. To use it:

1. Download it free from <https://necroticgnome.com/products/old-school-essentials-character-sheet>
   (a zip of two PDFs).
2. Copy them into `public/ose-sheet/` as `standard.pdf` and
   `item-encumbrance.pdf`. The folder is gitignored.

The pages appended after the official sheet (spell sheet, background) are drawn
in the official sheet's look, so the whole PDF matches: white paper, black ink,
black label tabs and condensed capital headings in **Oswald** (SIL Open Font
License, `public/fonts/Oswald-OFL.txt`), with EB Garamond for text. The
Charted World sheet option keeps the books' own house style throughout.

Without them, the site offers only its own Charted World sheet. The filler is in
`src/officialSheet.ts`; it writes the sheet's form fields (see `officialFields`)
in EB Garamond, the books' font.

## Where the data comes from

- `src/data/pg.generated.ts` is **generated** from the *Player's Guide* source,
  `../GAZ00 The Known World - OSE/Player Book/pgkit/pg.md`, by
  `scripts/extract_pg.py`: the homelands, the homeland lookup, how strangers are
  treated, the gods of each land with their favored weapons and *For clerics*
  lines, names, oaths and sayings, and every background table. Don't edit it by
  hand; run `npm run extract` after the book changes. The script asserts the
  tables' sizes, so a layout change in the book fails loudly.
- `src/data/ose.ts` holds the OSE class rules, ability modifiers, equipment and
  short summaries of the 1st-level spells, from the OSE Player's Book.
- `src/data/ose-tables.generated.ts` holds the OSE level progression tables and
  every cleric, druid and magic-user spell (duration, range, page). It was
  extracted once from the OSE Player's Book PDF (in `../reference/`, not
  tracked) and checked against the book: 34 cleric, 34 druid and 72 magic-user
  spells, every page inside its class's chapter. `src/data/levels.ts` reads it.
- `src/data/setting.ts` ties them together: which faiths each homeland honors,
  which gods take clerics, the cleric alignment rule (the same exceptions as the
  *Player's Guide*), which classes each homeland produces, and favored weapons
  mapped to OSE weapons.
