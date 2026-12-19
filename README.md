# sfxarfn.github.io

Astro source for https://sfxarfn.github.io. GitHub Actions builds this branch and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Layout

- `src/layouts/BaseLayout.astro`: the `<head>` for every page: canonical URL, title, description, Open Graph and Twitter tags, JSON-LD, theme script, stylesheets.
- `src/site.ts`: site name, default social image, and the Google Search Console verification code.
- `src/pages/`: one file per page. Title, description and JSON-LD sit at the top of each file.
- `src/partials/`: page body markup.
- `public/`: copied as-is: fonts, images and CSS under `assets/`, `og.png`, `robots.txt`, and the standalone apps (`atelier`, `cr`, `deckhand`, `loko-coffee`, `purple-sector`, `robocar`, `taxpro-test`, `url-parser`).
- `@astrojs/sitemap` writes `sitemap-index.xml` on build.

This source was rebuilt from the published output on 19 Dec 2026. Page bodies are the original rendered HTML, so the built pages match the live site exactly; only the `<head>` SEO tags changed.
