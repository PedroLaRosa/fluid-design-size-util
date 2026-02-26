# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

No build step or package manager. Open `index.html` directly in a browser, or serve it locally:

```bash
python3 -m http.server
# then open http://localhost:8000
```

## Architecture

This is a single-page static utility with no dependencies: `index.html`, `script.js`, `styles.css`.

**Core logic** lives in `script.js`:

- `generateFluidClamp(rootFontSize, minSize, maxSize, minScreen, maxScreen)` — the main calculation. Derives a linear slope between the two screen-width breakpoints, converts to `vw` coefficient + `rem` offset, and returns a `clamp(minRem, Xvw ± Yrem, maxRem)` string.
- `calculateClamp()` — reads DOM inputs, calls `generateFluidClamp`, updates the output element, and applies the result as `font-size` on the live preview element.
- Inputs fire `calculateClamp` on every `input` event (real-time updates), and the page initializes with a default calculation on `DOMContentLoaded`.

The commented-out validation block in `calculateClamp()` was intentionally disabled — restore it only if re-adding input validation is explicitly requested.
