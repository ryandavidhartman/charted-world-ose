The Charted World — DM's Book: PDF build kit

1. Edit the source text, in book order: front.md, part1.md ... part7.md,
   appendices.md (and index.md for the index).
2. pip install weasyprint markdown
3. python3 build.py  ->  The_Charted_World_DMs_Book.pdf
   (python3 build_prototype.py part3.md  ->  part3.pdf, to check one Part)

dm.md is the old book's text, kept as an archive; the build does not read it.
CLAUDE.md in this folder lists every file and script, and the layout rules.
