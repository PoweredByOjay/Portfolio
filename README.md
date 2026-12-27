# Ojay Graphics portfolio

React + Vite portfolio for David Ojongwa / Ojay Graphics.

## Adding work

All portfolio images live in `src/portfolio/`. Each folder is a category:

```
src/portfolio/
  01 Branding/
  02 Logos/
  03 Flyers/
  04 Digital Design/
```

- **Add a piece:** drop an image (`.jpg`, `.png`, `.webp`, `.avif`, `.gif`) into a folder. It appears in the gallery, counts and lightbox automatically.
- **Add a category:** create a new folder, e.g. `05 T-shirts`. It becomes a new filter tab and service card. The number prefix only sets the order and is hidden on the site.
- **Captions** come from the filename: `QIIT-wall-sign.jpg` shows as "QIIT Wall Sign". Capitals you type are kept.
- **Cover image:** name a file `cover.jpg` (or `.png`) to use it as the category card image. Covers are not shown in the gallery. Without one, the first image is used.
- **PNG logos** with transparent backgrounds are shown on a padded dark tile.
- Optional one-line descriptions for categories live in `src/content.js` (`categoryBlurbs`), along with the client list, experience and tools.

Then push; Vercel rebuilds and the new work is live.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vercel detects Vite automatically. The production output is `dist/`.
