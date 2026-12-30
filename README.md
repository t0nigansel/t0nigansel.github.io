# www.tgansel.com

Personal website of Toni Gansel, hosted on Cloudflare Workers (static assets).

The site is intentionally static: edit the HTML files, `styles.css` and `i18n.js`.

Design: the home page opens with an agent run. An injected instruction in a PDF
triggers a payment call, which is denied. The steps are the
`.run` list in `index.html`, their text is `index.run.*` in `i18n.js`; colours and
type (Figtree) live in `styles.css`.
The original Web 1.0 version is kept unchanged under `retro/` (noindex).

## Deploy

```sh
npx wrangler deploy
```

`wrangler.jsonc` serves the repository root as static assets and binds the custom
domains `www.tgansel.com` and `tgansel.com` (the apex redirects to www via a
Cloudflare redirect rule). Files listed in `.assetsignore` are not uploaded.

## Adding a project

Professional projects (clients, employers) are the `.work` list in `#referenzen`, text
`index.work.*` in `i18n.js`. The cards in `#projekte` are spare-time projects only.

The site is a one-pager. Add a `.card` to `#proj-list` on the home page and its
text to `i18n.js` as `index.proj.<name>` (both `de` and `en`). Lists marked
`data-show="6"` (projects, certificates, publications) show six entries and fold
the rest behind a button, so order them best first. The old subpage URLs
redirect via `_redirects`.

## Local preview

```sh
npx wrangler dev
```

## LinkedIn articles

The Publikationen section appends the LinkedIn posts from `articles.json` (newest first)
after the Fachartikel.
To refresh it, run `tools/linkedin-articles.js` in the browser console on your
LinkedIn "Articles" activity page (instructions at the top of the file) and
replace `articles.json` with what it copies. Fachartikel (PDFs) stay in
`index.html` (`#art-list`).
