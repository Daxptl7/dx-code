# Task Tracker - Home Page Layout & Ratio Fixes

- `[x]` Copy user's PNG image files (normal.png, alt.png, code.png) to public/img/
- `[x]` Setup modular files (home.css, pieces.css, charming.min.js, anime.min.js)
- `[x]` Scoped all selectors in home.css to .home-content and .home-menu to prevent conflicts
- `[x]` Fixed aspect ratio of pieces container in pieces.css to match 1.833 (2816x1536 landscape)
- `[x]` Hidden top left/right global header links on Home page to resolve text overlaps
- `[x]` Updated switchMode click handler in home.js to support clicking inner label elements (spans)
- `[x]` Added background-repeat: no-repeat on .piece to fix image tiling
- `[x]` Added stylesheet cache-busting (?v=2) to index.html to force browser update
- `[x]` Verified index.html structures and dependencies
