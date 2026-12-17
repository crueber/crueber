# chris.rueber.us

Long-form Warm Workshop static site for Chris Rueber (`N0ZSY`), hosted on GitHub Pages from `site/` with `CNAME` pointing to `chris.rueber.us`.

## Structure

- `index.html` — Semantic page shell, metadata/OG tags, and inline theme boot script (`light` / `dark`).
- `css/styles.css` — Warm Workshop light (Parchment) and dark (Espresso) theme tokens, responsive layouts, and modal styles.
- `js/data.js` — Single source of truth (`window.WORKSHOP_DATA`) for all 15 featured apps, Radio & Side Projects, Contributions, Tech Philosophy, and Connect links.
- `js/app.js` — Renders all sections, filtering/search, modal detail view, theme switcher, and click-to-reveal email.
- `assets/` — Self-contained copies of the README app badges (`badge-*.png`), screenshots (`thumb-*.png`), cropped workshop artwork (`art-*.png`), and Open Graph card (`og-card.png`) synced from the root `assets/` directory.

## Local Preview

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:8080/` in a browser. Zero build step and zero external runtime dependencies.
