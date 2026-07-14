# GamecubeJona · Deckscape

The official homepage for GamecubeJona and Deckscape. It introduces the live browser card battler, the RuneScape Statistics and Fifty-Fifty YouTube series, recent videos, and community links.

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

The production build is written to `dist/`.

## Content

Verified copy, destinations, channel details, series links, and fallback videos live in [`src/config.js`](./src/config.js). The latest-video section attempts to read the channel RSS feed through rss2json and falls back to the curated recent uploads in that config if the live feed is unavailable.

## Deployment

GitHub Actions builds and deploys the site to GitHub Pages on pushes to `main`. In repository settings, set **Pages → Source** to **GitHub Actions**.

Deckscape is available at [deckscape.gamecubejona.com](https://deckscape.gamecubejona.com), and the channel is [@GamecubeJona](https://www.youtube.com/@GamecubeJona).
