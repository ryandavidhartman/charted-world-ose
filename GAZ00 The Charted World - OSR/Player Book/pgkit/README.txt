The Known World — Player's Guide: PDF build kit

1. Export the Player's Guide doc tab as Markdown and save it here as pg.md
   (doc: https://claude.ai/code/artifact/81192d51-c383-4b77-b97d-6680b9f9e208).
2. pip install weasyprint markdown
3. python3 build.py  ->  The_Charted_World_Players_Guide.pdf

Contents: build.py, style.css (same series look as the Gods book), fonts/,
cover.jpg (World Book Cover), img/map.jpg (Thorfinn Tait's Known World map,
downsized to 3000 px; it is placed as a full page after "The nations at a glance").
Each ## heading starts a new page, except the nations, names and calendar sections.
Tables with 4+ columns, or a long text column, span both columns.
