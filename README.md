# Fluid Design Clamp Utility

A zero-dependency browser tool that generates production-ready CSS `clamp()` expressions for fluid, responsive typography.

**[Live demo →](https://fluid-design-css.surge.sh/)**

<!-- Screenshot: open index.html, set defaults, and capture the tool with the output and live preview visible -->

---

## Why use it

Hardcoded font sizes break at arbitrary breakpoints:

```css
/* Fragile — snaps abruptly at 768px */
h1 { font-size: 32px; }
@media (min-width: 768px) { h1 { font-size: 72px; } }
```

`clamp()` lets the size grow smoothly between two screen widths, with hard limits at both ends:

```css
/* Fluid — scales linearly from 32px @ 400px viewport → 72px @ 1400px viewport */
h1 { font-size: clamp(2rem, 4vw + 1rem, 4.5rem); }
```

No media queries. No layout jumps. Works in all modern browsers.

---

## How it works

The tool draws a straight line between your two size/screen-width pairs and converts it into the three parts of a `clamp()`:

| Part | Role |
|------|------|
| `min` | Minimum size in `rem` — used below the min screen width |
| `preferred` | Linear `vw` expression — scales as the viewport grows |
| `max` | Maximum size in `rem` — capped above the max screen width |

You supply pixel values; the tool converts everything to `rem` automatically using your root font size.

---

## Getting started

No build step, no package manager, no dependencies.

**Option 1 — open the file directly:**

```
open index.html
```

**Option 2 — serve locally (recommended, enables clipboard API):**

```bash
python3 -m http.server
# then visit http://localhost:8000
```

---

## Usage

1. Set your **root font size** (default: `16px`).
2. Enter the **minimum** and **maximum** target sizes in pixels.
3. Enter the **minimum** and **maximum** screen widths in pixels.
4. The `clamp()` value updates instantly as you type.
5. Click **Copy to Clipboard** and paste it directly into your CSS.

**Example with defaults:**

| Input | Value |
|-------|-------|
| Root font size | `16px` |
| Min size | `32px` |
| Max size | `72px` |
| Min screen | `400px` |
| Max screen | `1400px` |
| **Output** | **`clamp(2rem, 4vw + 1rem, 4.5rem)`** |

The live preview below the output renders the expression at your actual browser width so you can see the result immediately.

---

## Formula reference

```
slope         = (maxSize - minSize) / (maxScreen - minScreen)
vwCoefficient = slope × 100
remOffset     = (minSize - slope × minScreen) / rootFontSize

preferred = {vwCoefficient}vw + {remOffset}rem   (sign flips when offset is negative)

result = clamp(minSize/root rem, preferred, maxSize/root rem)
```

For the default values:

```
slope         = (72 - 32) / (1400 - 400)  = 0.04
vwCoefficient = 0.04 × 100                = 4
remOffset     = (32 - 0.04 × 400) / 16   = 16 / 16 = 1

→ clamp(2rem, 4vw + 1rem, 4.5rem)
```

---

## Project structure

```
fluid-design-util/
├── index.html   # UI — inputs, output display, live preview
├── script.js    # Core logic — generateFluidClamp(), copyToClipboard()
└── styles.css   # Styles
```

---

## Contributing

Issues and pull requests are welcome. Keep changes focused and avoid adding dependencies.

## License

License TBD.
