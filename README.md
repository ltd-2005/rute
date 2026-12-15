# RUTE Møbelverksted

Website for RUTE, a fictional furniture workshop in the invented town of Lysvik on the Norwegian west coast. One main page with 10 sections and 12 nested pages, built to follow the Obys "Grids S03" grid, palette, bars, rail and timings.

## Run it

```
npm install
npm run dev       # local dev server
npm run build     # type check and build into dist/
npm run preview   # serve the built site on http://localhost:4173
```

The built `dist/` folder is plain static files with relative paths, so it works from any folder or a GitHub Pages project URL.

## Publish on GitHub Pages

1. Push this folder to the `main` branch of your repository.
2. In the repository, open Settings > Pages and set Source to "GitHub Actions".
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

## Pages

| File | Page |
| --- | --- |
| index.html | Home: hero, collections index, collection bars, measuring scene, falling sentence, rooms accordion, product cards, journal, showrooms, footer |
| story.html | Our story |
| workshop.html | Workshop |
| collections.html | Collections |
| product.html | Product (Ask dining chair) |
| rooms.html | Rooms |
| journal.html | Journal |
| article.html | Journal story |
| services.html | Services |
| showrooms.html | Showrooms |
| sustainability.html | Sustainability |
| gallery.html | Gallery |
| contact.html | Contact |

## Swapping in real photos

There are exactly 50 image files, `public/images/img-01.jpg` to `img-50.jpg`, and the site uses no others. Each placeholder shows its code, a short description and its aspect ratio. Add `?chips` to any page URL to show the code of every image on that page.

The prompts for all 50 photos are in [`docs/image-prompts.md`](docs/image-prompts.md), one self-contained prompt per slot, grouped into 10 generation batches. Photo numbers follow the batches, so related photos have neighbouring numbers.

Name each generated file with its number first, for example `7-lys-lamp-lit-on-a-desk-at-dusk.jpg`, put them in one folder and run:

```
npm run photos -- path/to/folder          # crop to each slot's ratio, resize, save as img-NN.jpg
npm run photos -- path/to/folder --trim   # also cut away a plain border if a generator added one
```

The script reads only the leading number, so `7-lamp.png`, `07 lamp.webp` and `img-07.jpg` all fill slot 7. It lists any slots still holding placeholders.

The live photos also get the site's look: muted, slightly warm colour, lifted blacks and a fine grain, baked in by `npm run photos:grade -- path/to/folder --margin 130` (the margin trims a generator's corner mark; add `--raw` to skip the grade). A fine ordered-dither screen is then laid over every photo in CSS (`.ph-dt` in `src/fx.css`), so it stays one screen pixel per dot at any size.

To rebuild the prompt file after changing the photo list or `BATCHES` in `src/data.ts`, run `npm run prompts`. The crops it lists come from `scripts/crops.txt`, measured on the built site.

## Swapping in real 3D models

The sofa, chair, stool, lamp, shelf and table are low-poly placeholders built in `src/three.ts`. To use a real model, put a `.glb` file in `public/models/` and name it in `MODEL_FILES` at the top of `src/three.ts`, for example `sofa: 'sofa.glb'`. The model is scaled to fit the same space and keeps the pointer, scroll and drag behaviour.

## Notes

- All copy, names and numbers live in `src/data.ts` and the page files in `src/pages/`.
- Every action button is a decoy. "Add to basket" counts up the basket in the header for the visit, other buttons only animate, and the contact form sends nothing.
- Two fonts: Schibsted Grotesk and IBM Plex Mono, self-hosted through @fontsource.
- Motion: GSAP with ScrollTrigger, SplitText and Flip, Lenis smooth scroll, three.js. With reduced motion turned on, every animation shows its end state.
