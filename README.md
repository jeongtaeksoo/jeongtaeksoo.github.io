# Taeksoo Jeong

[jeongtaeksoo.github.io](https://jeongtaeksoo.github.io/) is my personal portfolio. It features selected projects and an expandable archive of my work in clinical research, publications and presentations.

## Development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

The site uses React, Vite, plain CSS and i18next. The browser language sets the initial language. You can also open the site in [Korean](https://jeongtaeksoo.github.io/?lng=ko), [English](https://jeongtaeksoo.github.io/?lng=en) or [Japanese](https://jeongtaeksoo.github.io/?lng=ja).

## Updating the portfolio

Edit the text in `src/locales/`. Shared journal and conference records live in `src/publications.json`. The project links are in `src/App.jsx` and the career dates and research links are in `src/components/Archive.jsx`.

## Verification and deployment

```sh
npm run lint
npm run build
npm run preview
```

GitHub Actions builds and deploys the site to GitHub Pages on pushes to `main`.

## License

© 2025 DTX Insight. All rights reserved.
