# bscode

Design scaffold for building Bootstrap 5.3.* pages with SCSS, served and live-reloaded by
[Vite+](https://viteplus.dev).

The goal is to design with real Bootstrap markup and styles here, then port the
markup/styles into your target frontend framework (Vue, React, Preact, Solid, Svelte,
etc.).

## Structure

```text
bscode/
├── src/                       # Vite root
│   ├── main.ts                # entry: Bootstrap JS/CSS, icons, SCSS
│   ├── pages/
│   │   └── index.html
│   └── assets/
│       ├── images/
│       └── scss/
│           ├── _index.scss    # shared styles
│           └── styles.scss    # SCSS entry
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting started

```bash
npx degit niyamulahsan/bscode myapp
cd myapp
npm install
npm run dev
```

You can also use `vp`:

```bash
vp install
vp dev
```

The dev server opens `http://localhost:5173/pages/index.html`.

## Where to work

| I want to change…  | Edit…                                        |
| ------------------ | -------------------------------------------- |
| Page markup        | `src/pages/*.html`                           |
| Styles / theme     | `src/assets/scss/_index.scss`, `styles.scss` |
| JS entry / imports | `src/main.ts`                                |
| Images             | `src/assets/images/`                         |

## Notes

- `main.ts` loads Bootstrap JS with `import "bootstrap";`, so Bootstrap data-attribute
  components work in this scaffold.
- When porting components into a framework, import Bootstrap APIs directly (for example,
  `import { Modal, Toast } from "bootstrap";`) instead of relying on a `window` global.
- Bootstrap CSS and Bootstrap Icons are imported from `node_modules` in `main.ts`; custom
  SCSS is imported from `./assets/scss/styles.scss`.
- If you switch to compiling Bootstrap from SCSS source for theming, add Bootstrap's
  Sass deprecation silences in `vite.config.ts` as needed.

## Commands

| Command      | What it does                      |
| ------------ | --------------------------------- |
| `vp dev`     | Start the dev server              |
| `vp build`   | Build production files to `dist/` |
| `vp preview` | Preview the production build      |
| `vp check`   | Format, lint, and type-check      |

## License

MIT
