# Zhouzhou Ji — Portfolio

React + Vite portfolio with three layout directions.

The navigation includes a dark/light switch: dark uses Studio and light uses Minimal. A manual selection is remembered in this browser, including after a refresh or return visit. The switch also works in the artwork gallery. Explicit `?style=` preview links take priority on initial load; switching updates an existing style parameter without adding a history entry or losing the current section.

## Preview

From this folder:

```powershell
node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173
```

If Node and npm are installed in your terminal, `npm run dev` also works. Install the locked dependencies with `npm ci` when needed.

- `/design-preview`: compare the three directions and preview a phone width
- `/?style=studio`: dark game studio (default)
- `/?style=minimal`: light minimal layout
- `/?style=editorial`: warm editorial layout
- `#gallery`: artwork gallery, with history navigation and full-image viewing

## Editing

- `src/data.js`: project descriptions, contributions, links, artwork, and skills
- `src/App.jsx`: portfolio sections and gallery interactions
- `src/App.css`: shared layout, three themes, and responsive styles
- `src/DesignPreview.jsx` and `.css`: separate design comparison page
- `public/images`: original artwork and the existing gameplay video's public thumbnail
- `vercel.json`: serves the design comparison route when opened directly on Vercel

The numbered Blackjack / WTT graphic covers are typographic project treatments, not application screenshots.

## Checks

```powershell
node node_modules/vite/bin/vite.js build
node node_modules/eslint/bin/eslint.js .
```

## Deployment

This repository is connected to the existing Vercel `portfolio` project. Publish by pushing a reviewed commit to its production branch (`main`), then verify the Vercel deployment status and the live website at https://www.jijerry.xyz/.
