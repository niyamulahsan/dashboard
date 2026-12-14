# dashboard (bscode)

Bootstrap 5.3 dashboard scaffold with SCSS, dark/light theming, and
[Vite+](https://viteplus.dev).

A small starter for building dashboard-style pages with real Bootstrap markup and
SCSS, then porting the markup/styles into your target frontend framework (Vue,
React, Svelte, etc.) if needed.

## Features

- Dashboard layout (sidebar + header + content + footer) using CSS grid
- Bootstrap 5.3 + Bootstrap Icons
- Light/dark mode (`data-bs-theme`) with a theme toggle
- Palette-based theming (`_palette.scss`) wired into Bootstrap SCSS
- Responsive sidebar (desktop collapse + mobile offcanvas)
- Multi-page Vite setup

## Structure

```text
src/                          # Vite root
├── main.ts                   # entry: Bootstrap JS/CSS, icons, theme/sidebar JS
├── pages/
│   ├── index.html            # dashboard
│   ├── blank.html            # sample page
│   ├── nested.html           # nested menu example
│   ├── nested-deep.html      # nested-in-nested menu example
│   └── login.html            # standalone login page
└── assets/
    ├── images/
    └── scss/
        ├── custom.scss       # SCSS entry (imports Bootstrap + partials)
        ├── _palette.scss     # color palettes (edit this to change theme)
        ├── _theme.scss       # emits CSS vars for light/dark + app tokens
        ├── _fonts.scss       # font faces
        ├── _base.scss        # base/custom styles
        ├── _layout.scss      # dashboard layout + sidebar menu styles
        └── _scrollbar.scss   # custom scrollbar
```

## Getting started

```bash
npm install
npm run dev
```

You can also use `vp`:

```bash
vp install
vp dev
```

The dev server opens the configured page (see `vite.config.ts`).

## Where to work

| I want to change...                      | Edit                              |
| ---------------------------------------- | --------------------------------- |
| Page markup                              | `src/pages/*.html`                |
| Color palette / theme colors             | `src/assets/scss/_palette.scss`   |
| Theme token output (light/dark CSS vars) | `src/assets/scss/_theme.scss`     |
| Layout / sidebar / header styles         | `src/assets/scss/_layout.scss`    |
| Base styles                              | `src/assets/scss/_base.scss`      |
| Fonts                                    | `src/assets/scss/_fonts.scss`     |
| Scrollbar                                | `src/assets/scss/_scrollbar.scss` |
| JS entry / imports / UI behavior         | `src/main.ts`                     |
| Images                                   | `src/assets/images/`              |
| Vite/build config                        | `vite.config.ts`                  |

## Theming

- Default mode is set by `data-bs-theme` on `<html>` (and can be toggled in the UI; the choice is saved in `localStorage`).
- Edit `src/assets/scss/_palette.scss` to change the color set. The light palette is passed into Bootstrap at compile time (`custom.scss`), and `_theme.scss` emits CSS variables for light/dark switching.
- Use Bootstrap vars (`--bs-*`) or app vars (`--app-*`) in custom styles.

## Notes

- `main.ts` loads Bootstrap JS with `import "bootstrap";`, so Bootstrap data-attribute components (dropdown, offcanvas, collapse, etc.) work.
- Pages are static HTML files with duplicated layout/sidebar markup; when adding a menu/page, update the relevant pages and `vite.config.ts` build inputs.
- `login.html` is a standalone page (no dashboard sidebar layout).

## Commands

| Command                          | What it does                      |
| -------------------------------- | --------------------------------- |
| `npm run dev` / `vp dev`         | Start the dev server              |
| `npm run build` / `vp build`     | Build production files to `dist/` |
| `npm run preview` / `vp preview` | Preview the production build      |
| `npm run check` / `vp check`     | Format, lint, and type-check      |

## License

MIT
