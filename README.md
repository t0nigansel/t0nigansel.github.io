# www.tgansel.com

Personal website of Toni Gansel, hosted on Cloudflare Workers (static assets).

The site is intentionally static: edit the HTML files, `styles.css` and `i18n.js`.

## Deploy

```sh
npx wrangler deploy
```

`wrangler.jsonc` serves the repository root as static assets and binds the custom
domains `www.tgansel.com` and `tgansel.com` (the apex redirects to www via a
Cloudflare redirect rule). Files listed in `.assetsignore` are not uploaded.

## Adding a project

Add another `<article class="service-card project-card">` to the `#projekte`
section in `index.html` and its texts to `i18n.js` (both `de` and `en`).

## Local preview

```sh
npx wrangler dev
```
