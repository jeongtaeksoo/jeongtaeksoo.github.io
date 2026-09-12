# DTX Insight Portfolio

Personal portfolio for clinical research and AI digital health work. The site presents a career timeline, research projects, publications, skills, and contact links in Korean, English, and Japanese.

This is a static React application. Content lives in the repository; there is no application server or database to configure.

## Run locally

Use Node.js 22.12 or later in the 22.x line and npm. The GitHub Pages workflow uses Node 22, and the locked Vite packages require Node `^20.19.0 || >=22.12.0`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Keep the tracked [`.npmrc`](.npmrc), which sets `legacy-peer-deps=true`, when installing from the lockfile.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run lint` | Run the repository's ESLint rules. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Preview an existing production build locally. |

No API keys or `.env` file are needed for the default site.

## Where to make changes

| Location | Responsibility |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | Order of the main portfolio sections. |
| [`src/components/`](src/components/) | Section layouts, header, contact links, and shared modal. |
| [`public/locales/`](public/locales/) | Korean (`ko`), English (`en`), and Japanese (`ja`) text and content records. |
| [`src/i18n.js`](src/i18n.js) | Language detection, English fallback, and translation loading. |
| [`src/styles/global.css`](src/styles/global.css) | Tailwind CSS 4 theme tokens and global styles. |
| [`src/assets/`](src/assets/) | Profile and research presentation assets imported by the site. |
| [`src/utils/sanitizeHtml.js`](src/utils/sanitizeHtml.js) | DOMPurify helper for inline HTML in translated content. |
| [`docs/plans/`](docs/plans/) | Previous design plans and editing prompts; consult the current source for implemented behavior. |

The stack is React 19, Vite 7, Tailwind CSS 4 with global CSS, Framer Motion, i18next/react-i18next, Lucide React, and DOMPurify. The current styling is not based on CSS Modules.

When editing content, update the corresponding keys and data shape in all three translation files. Check publication titles, dates, author roles, and external links against the underlying source. Some contact URLs are defined directly in [`Contact.jsx`](src/components/Contact.jsx), rather than in translation files.

Reuse [`AccessibleModal.jsx`](src/components/AccessibleModal.jsx) for dialogs so keyboard focus, Escape handling, and focus restoration stay consistent. Preserve the skip link in [`Layout.jsx`](src/components/Layout.jsx), reduced-motion support in [`src/main.jsx`](src/main.jsx), and HTML sanitization when changing those flows.

## Verify a change

For application or content-rendering changes:

```sh
npm run lint
npm run build
npm run preview
```

Check the affected sections in all three languages, at mobile and desktop widths. For dialog changes, also check keyboard navigation, Escape to close, and focus return. Confirm that research images, translation requests, and contact links load in the production preview.

There is no `test` script. The current Pages workflow builds the site but does not run ESLint; run lint locally when changing JavaScript. For documentation-only edits, check the diff and referenced paths without claiming an application build was run.

## GitHub Pages deployment

The tracked [Pages workflow](.github/workflows/deploy-pages.yml) runs on pushes to `main` or manual dispatch. It installs with `npm ci`, builds the site, and deploys `dist/`. Configure **Settings → Pages → Source: GitHub Actions** for that workflow to publish.

For this repository, the configured user-site address is `https://jeongtaeksoo.github.io/`. A workflow file alone does not confirm that a particular deployment is live; check its Actions result and Pages environment.

[`vite.config.js`](vite.config.js) resolves the asset base from `VITE_BASE_PATH`, then `GITHUB_REPOSITORY`, with `/` as the local default. The workflow supplies the appropriate base for a user site or project site. Translation loading currently uses the absolute path `/locales/...`; deploying a copy under a subdirectory also requires checking that path, rather than changing only the Vite base.

## License

© 2025 DTX Insight. All rights reserved.
