# www.tgansel.com

Personal website of Toni Gansel, hosted on Cloudflare Workers (static assets).

The site is intentionally static: edit the HTML files, `styles.css` and `i18n.js`.

Design: a transit map. Three lines (AI blue, security red, quality green) meet at
the portrait on the home page; colours and type (Figtree) live in `styles.css`.
The original Web 1.0 version is kept unchanged under `retro/` (noindex).

## Deploy

```sh
npx wrangler deploy
```

`wrangler.jsonc` serves the repository root as static assets and binds the custom
domains `www.tgansel.com` and `tgansel.com` (the apex redirects to www via a
Cloudflare redirect rule). Files listed in `.assetsignore` are not uploaded.

## Adding a project

Add another `<article class="service-card project-card">` to `projects.html`
and its texts to `i18n.js` under `proj.<name>.*` (both `de` and `en`).
On the home page, add a `.card` in the `#projekte` section with `index.proj.<name>`.

## Local preview

```sh
npx wrangler dev
```

## LinkedIn articles

`articles.html` builds its LinkedIn list from `articles.json` (newest first).
To refresh it, run `tools/linkedin-articles.js` in the browser console on your
LinkedIn "Articles" activity page (instructions at the top of the file) and
replace `articles.json` with what it copies. Fachartikel (PDFs) stay in
`articles.html`.
