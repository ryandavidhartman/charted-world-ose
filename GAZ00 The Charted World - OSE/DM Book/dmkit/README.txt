The Known World — DM's Book: PDF build kit

1. Export the DM's Book doc tab as Markdown and save it here as dm.md
   (doc: https://claude.ai/code/artifact/0177e179-cbd5-4f79-a517-d231387648a2).
2. pip install weasyprint markdown
3. python3 build.py  ->  The_Charted_World_DMs_Book.pdf

Contents: build.py, style.css (same series look as the Gods book), fonts/,
cover.jpg (World Book Cover), img/map.jpg (Thorfinn Tait's Known World map,
downsized to 3000 px; it is placed as a full page after "The Known World at a glance").
Each ## heading starts a new page, except "The Known World at a glance".
Tables with 4+ columns, or a long text column, span both columns.
