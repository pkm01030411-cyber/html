# CLAUDE.md

This file provides guidance for AI assistants working with this codebase.

## Project Overview

This is a **static HTML5 website** — a frontend-only project with no backend, build tools, or package manager. It displays a splash/landing page featuring three cat images (Mew, Siesta, Tiger) with a "HELLOWORLD" heading.

- **License**: MIT (Copyright 2020-present Cloudtype, Inc.)
- **No runtime dependencies**, no JavaScript, no build step required.

## Repository Structure

```
html/
├── index.html          # Single entry point — the entire page
├── css/
│   ├── style.css       # Main stylesheet (~824 lines): utilities, layout systems, flexbox, buttons, forms
│   └── about.css       # Page-specific styles for #about section and .cat components
├── images/
│   ├── mew.png         # 350×350 PNG (cat avatar)
│   ├── siesta.png      # 260×260 PNG (cat avatar)
│   └── tiger.png       # 360×360 PNG (cat avatar)
├── README.md           # Minimal project title only
└── CLAUDE.md           # This file
```

## Tech Stack

| Layer      | Technology                             |
|------------|----------------------------------------|
| Markup     | HTML5 (no templating engine)           |
| Styling    | Plain CSS3 (no preprocessor)           |
| Fonts      | Google Fonts — Open Sans, Roboto       |
| JavaScript | **None**                               |
| Build      | **None** — files served as-is          |
| Package mgr| **None**                               |

## Development Workflow

There is no build or compile step. To develop:

1. Open `index.html` directly in a browser, or serve it with any static file server:
   ```bash
   # Python
   python3 -m http.server 8080

   # Node (npx)
   npx serve .
   ```
2. Edit HTML/CSS files and reload the browser.
3. No transpilation, bundling, or compilation required.

## CSS Architecture & Conventions

### style.css — Utility Framework

`style.css` acts as a self-contained utility/framework layer. Key sections:

#### Utility Classes

Spacing utilities follow the pattern `{property}{direction}{size}`:
- Properties: `m` (margin), `p` (padding)
- Directions: `t` (top), `b` (bottom), `l` (left), `r` (right), `v` (vertical), `h` (horizontal), omit for all sides
- Sizes: `0`, `5`, `10`, `15` (pixels)

Examples: `.mt10`, `.pb5`, `.mh15`, `.p0`

#### Attribute-Based Flexbox System

Flexbox is applied via **HTML attributes**, not classes:

```html
<!-- Vertical flex container, centered -->
<div flexbox="vertical" align="center">
  <div flex="1">...</div>
  <div flex="2">...</div>
</div>
```

Available attributes:
- `[flexbox]` — enables flex, default direction is column
- `[flexbox~="horizontal"]` / `[flexbox~="vertical"]`
- `[flexbox~="wrap"]` / `[flexbox~="reverse"]`
- `[flex]` / `[flex="1"…"12"]` / `[flex="none"]` / `[flex="auto"]`
- `[align="start|center|end"]` — cross-axis (align-items)
- `[justify="start|center|end|space-around"]` — main-axis (justify-content)
- `[align-self="start|center|end|stretch"]`

#### Layout Modes

Three body-level layout modes are defined. Apply as a class on `<body>`:

| Class            | Description                                                             |
|------------------|-------------------------------------------------------------------------|
| `layout-default` | Fixed header, fixed right sidebar (250px dark), scrollable content area |
| `layout-fluid`   | Table-based layout, full-width, with left sidebar                       |
| `layout-card`    | Absolute-positioned card with overlay sidebar                           |

Modifier classes for `layout-default`:
- `.sidebar-open` — slides content left by 250px (sidebar reveal)
- `.overlay` — hides header (fullscreen/immersive mode)

#### Other Utilities

| Class / Selector | Purpose                              |
|------------------|--------------------------------------|
| `.hidden`        | `display: none !important`           |
| `.block`         | `display: block !important`          |
| `.wide`          | Full-width block                     |
| `.rel`           | `position: relative`                 |
| `.fit`           | Absolutely fills parent (TRBL = 0)   |
| `.fixed`         | `position: fixed`                    |
| `.antialiased`   | Font smoothing + kerning             |
| `.nosel`         | Disable text selection               |
| `.z0`–`.z5`      | z-index scale                        |
| `.btn`           | Pill-shaped button base              |
| `.btn-green`     | Green variant                        |
| `.btn-blue`      | Blue variant                         |
| `.btn-red`       | Amber/red variant                    |
| `.fadeInRight`   | CSS animation (slide in from right)  |
| `form.form > input` | Styled text inputs                |

### about.css — Page Styles

Styles the `#about` section and `.cat` components:

- `#about` — Full-viewport dark overlay (`#232323`), vertically centered content via inline-block trick
- `#about > .frame` — Centered content wrapper
- `.cat` — Inline-block avatar unit with 1s CSS transition; starts translated 30px down, then `.cat.start` class triggers the entrance animation (transform → 0)
- `.cat > .picture` — 90×90 circular image container with border and box-shadow
- `#about > .frame h2` — Large (3.5em), light-weight Roboto heading with wide letter-spacing, white at 39% opacity

## HTML Structure

```html
<body>
  <section class="center">        <!-- Outermost layout wrapper -->
    <aside class="sidebar"></aside>        <!-- Right/left sidebar (empty, styled by layout mode) -->
    <section class="contents">             <!-- Scrollable content area -->
      <section id="page" class="page">    <!-- Page container (1000px centered in layout-default) -->
        <section id="about">              <!-- Full-viewport about/splash section -->
          <section class="frame">         <!-- Centered content frame -->
            <h2>...</h2>
            <div class="cat">...</div>    <!-- Repeated for each cat -->
          </section>
        </section>
      </section>
    </section>
  </section>
</body>
```

The `body` element has **no layout class** by default, so the page renders without the fixed header, sidebar, or any layout-mode specific behavior. Adding `class="layout-default"` (or similar) to `<body>` activates a full layout.

## Key Conventions

1. **No JavaScript** — all interactivity (if any is added) should be done in plain CSS where possible; otherwise add a separate `.js` file in a `js/` directory.
2. **Attribute selectors for layout** — use the existing `[flexbox]`/`[flex]`/`[align]`/`[justify]` attribute system instead of inventing new flexbox classes.
3. **Utility classes for spacing** — prefer `.mt10`, `.pb5`, etc. over inline styles.
4. **All vendor prefixes required** — the CSS uses `-webkit-`, `-moz-`, `-ms-` prefixes throughout for broad browser compatibility; maintain this pattern.
5. **Image alt text** — all `<img>` elements must have meaningful `alt` attributes.
6. **Semantic HTML** — use `<section>`, `<aside>`, `<header>`, `<footer>` appropriately.
7. **New pages** — add new CSS in `css/` with a descriptive name (e.g., `css/dashboard.css`) and link from `index.html`.
8. **New images** — place PNG/JPEG assets in `images/`.

## Animations

One named animation is defined in `style.css`:

- **`fadeInRight`** — slides element in from the right (`translateX(100%)` → `none`) with opacity fade. Apply with class `.fadeInRight`. Combine with animation duration/delay as needed.

The `.cat` entrance animation in `about.css` is triggered by adding the `.start` class to `.cat` elements (transforms from `translate(0, 30px)` to `translate(0, 0)` over 1s).

## No Testing or CI

There are no automated tests, linters, or CI pipelines. Manual browser testing is the only verification method at present.

## Git

- Remote: `origin` (local proxy at `127.0.0.1:39247`)
- Main branch: `master`
- Initial commit: `9f1d2fb` (Dec 2, 2025)
