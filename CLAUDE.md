# CLAUDE.md

This file documents the codebase structure, conventions, and development guidance for AI assistants working on this project.

## Project Overview

A minimal static HTML/CSS website featuring a cat photo gallery landing page. There is no build toolchain, no JavaScript framework, no package manager, and no server-side code. All files are served directly from disk or a static file server.

## Repository Structure

```
html/
├── index.html          # Single-page entry point
├── css/
│   ├── style.css       # Core utility/layout stylesheet (824 lines)
│   └── about.css       # About/landing section styles (91 lines)
├── images/
│   ├── mew.png         # Cat photo (350×350 RGBA PNG)
│   ├── siesta.png      # Cat photo (260×260 RGBA PNG)
│   └── tiger.png       # Cat photo (360×360 RGBA PNG)
├── README.md
├── LICENSE             # MIT, Cloudtype Inc.
└── CLAUDE.md           # This file
```

## Technology Stack

| Layer      | Technology          |
|------------|---------------------|
| Markup     | HTML5               |
| Styles     | CSS3 (vanilla)      |
| Fonts      | Google Fonts (Open Sans, Roboto) via `@import` |
| JavaScript | None                |
| Build      | None                |
| Package mgr| None                |
| Testing    | None                |

## Key File Details

### `index.html`

The sole HTML page. Structure:

```
body
└── section.center
    ├── aside.sidebar          (empty; styled per layout mode)
    └── section.contents
        └── section#page.page
            └── section#about
                └── section.frame
                    ├── h2  "HELLO WORLD"
                    └── div.cat × 3  (Mew, Siesta, Tiger)
```

- Loads `css/style.css` then `css/about.css` — order matters; `about.css` overrides base styles for `#about`.
- No `<script>` tags. No JavaScript.
- No `<meta name="viewport">` currently present; add one if responsive work is needed.

### `css/style.css`

Core utility library. Major sections:

#### Utility classes

Spacing helpers follow the pattern `{property}{side}{amount}`:

| Prefix | Property  | Sides: none=all, `t`=top, `b`=bottom, `l`=left, `r`=right, `v`=vertical, `h`=horizontal |
|--------|-----------|------------------------------------------------------------------------------------------|
| `m`    | margin    | amounts: 0, 5, 10, 15 (px)                                                              |
| `p`    | padding   | amounts: 0, 5, 10, 15 (px)                                                              |

Examples: `.mt10`, `.ph5`, `.mb0`.

Other utilities: `.hidden`, `.block`, `.wide`, `.rel`, `.fit`, `.fixed`, `.antialiased`, `.noborder`, `.nosel`, `.z0`–`.z5`.

#### Flexbox attribute system

Layout is driven by HTML attributes (not classes) on container elements:

```html
<!-- vertical flex (default direction) -->
<div flexbox> … </div>

<!-- horizontal flex -->
<div flexbox="horizontal"> … </div>

<!-- horizontal, wrapping, reversed -->
<div flexbox="horizontal wrap reverse"> … </div>

<!-- alignment -->
<div flexbox align="center" justify="center"> … </div>

<!-- flex children -->
<div flex>        <!-- flex: 1 -->
<div flex="2">    <!-- flex: 2 -->
<div flex="none"> <!-- no flex -->
<div flex="auto"> <!-- flex-basis: auto -->
```

Supported `flexbox` values (space-separated): `horizontal`, `vertical`, `wrap`, `reverse`, `inline`.
Supported `align` values: `start`, `center`, `end`, `center center`.
Supported `justify` values: `start`, `center`, `end`, `space-around`/`distribute`, `center center`.
`[flex]` supports numeric values 1–12 plus `auto` and `none`.

#### Layout modes

Applied as a class on `<body>`:

| Class            | Description                                                                 |
|------------------|-----------------------------------------------------------------------------|
| `layout-default` | Fixed header, fixed right sidebar (250 px, dark), scrollable content area   |
| `layout-fluid`   | Table-based layout, sidebar on the left as `table-cell`                     |
| `layout-card`    | Absolutely-positioned sidebar + page layers                                 |

The current `index.html` uses **none** of these body classes, so layout rules do not apply.

#### Sidebar toggle (layout-default)

Adding `sidebar-open` to `<body>` slides header and content left by 250 px via `translateX(-250px)`.

Adding `overlay` to `<body>` hides the fixed header (`translateY(-65px)`) and removes the top margin from content.

#### Animation

`@keyframes fadeInRight` — slides element in from the right while fading opacity 0→1. Apply with class `.fadeInRight`.

#### Buttons

```html
<a class="btn">default</a>
<a class="btn btn-green">green</a>
<a class="btn btn-blue">blue</a>
<a class="btn btn-red">amber/orange</a>
```

Height: 37 px, pill border-radius, no fill (outline style).

#### Forms

```html
<form class="form">
  <input type="text" placeholder="…">
</form>
```

Full-width block inputs with subtle border.

### `css/about.css`

Styles for `#about` and its children.

- `#about` is `position: fixed`, full-viewport, dark background `#232323`, `z-index: 900`.
- Vertical centering achieved via `#about:before` inline-block trick (100% height pseudo-element).
- `.frame` is `display: inline-block; vertical-align: middle`.
- `.cat` — inline-block cards with 90×90 circular image containers and a slide-up entrance animation (`transform: translate(0, 30px)` → `translate(0, 0)` via `.cat.start` class toggle).
- The `.cat.start` class is intended to be added via JavaScript to trigger the entrance animation (no JS is currently present, so cats appear at their animated end-state immediately since `opacity: 1` is set on both states).

## Development Workflow

### Viewing the site

Open `index.html` directly in a browser. No server or build step required.

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Or serve with any static server, e.g.:
python3 -m http.server 8080
```

### Making changes

1. Edit HTML in `index.html`.
2. Edit shared utility styles in `css/style.css`.
3. Edit about-section styles in `css/about.css`.
4. Place new images in `images/` and reference them with relative paths.
5. Reload the browser — no compilation needed.

### Adding pages

This project currently has no routing. To add pages:
- Create new `.html` files at the root and link to them with `<a href="page.html">`.
- Create a corresponding CSS file in `css/` and `<link>` it from that page.

### Git

Branch naming follows `claude/<description>` for AI-assisted work. The `master` branch is the default.

## CSS Conventions

- **No preprocessor.** Do not introduce SASS, LESS, or PostCSS without discussion.
- **Attribute-based flexbox.** Use `flexbox`/`flex` attributes for layout containers; reserve class-based flex only for one-off cases.
- **Utility classes before custom rules.** Prefer `.mt10`, `.ph5`, etc. over writing new spacing declarations.
- **Vendor prefixes included.** `style.css` targets older browsers with `-webkit-`, `-ms-` prefixes. Maintain this pattern when adding new properties that require prefixing.
- **No `!important` except utilities.** `.hidden`, `.block`, `.wide` use `!important` by design; avoid elsewhere.
- **z-index scale.** Use `.z0`–`.z5` classes (0–5) for general stacking. `#about` sits at `z-index: 900`; `section.overlay` at `999`.
- **Color convention.** Base text: `rgba(0,0,0,0.39)`. Links inherit. Dark sidebar background: `#222230`. About background: `#232323`.

## HTML Conventions

- HTML5 doctype (`<!doctype html>`), `utf-8` charset.
- Semantic sectioning: use `<section>`, `<aside>`, `<header>`, `<footer>` appropriately.
- Images require `alt` attributes.
- Indentation: 2 spaces.

## What This Project Does Not Have

The following are intentionally absent; do not add them without explicit instruction:

- JavaScript / TypeScript
- npm / package.json
- CSS frameworks (Bootstrap, Tailwind, etc.)
- Build tools (Webpack, Vite, Parcel, etc.)
- Linters or formatters
- Tests
- CI/CD pipelines
- A `<meta name="viewport">` tag (add if responsive design work begins)
