# zabolotny.de

Website of Serge Zabolotny (GEO, local SEO, AI automation, Dresden). Static HTML/CSS/JS, deployed on Vercel.

## Pages and languages

German at the root, English `/en/`, Russian `/ru/`, Ukrainian `/ua/`. Files marked `GENERATED` are not edited by hand.

| Pages | Source | Generator |
|---|---|---|
| Home, `/projekte/` | `content/home.mjs`, `scripts/home.mjs`, `css/home.css`, `js/home.js` | `build-pages.mjs` |
| Cases, notes, services, feeds, sitemap block | `content/*.mjs` | `build-pages.mjs` |
| Interactive Kernbohr case | `content/tour.mjs`, `scripts/tour.mjs`, `js/case.js`, `css/page.css` | `build-pages.mjs` |
| About (`/ueber-mich/`, `/{en,ru,ua}/about/`) | `ueber-mich/index.html`, `js/i18n.js` | `build-i18n.mjs` |

After changing a source, regenerate and commit:

```bash
node scripts/build-i18n.mjs && node scripts/build-pages.mjs
```

`llms.txt` is maintained by hand. A GitHub Action (`.github/workflows/i18n-check.yml`) fails if generated pages are out of date.

## Icons and social images

`favicon.svg`, `favicon.ico`, `apple-touch-icon.png` are the "SZ" monogram. Social images: `node scripts/build-og.mjs` and `node scripts/build-og-pages.mjs` (need Playwright).

## AI chat (Cloudflare Worker)

`worker/ai-chat.js` is the source of the "Ask AI about Serge" proxy. It is deployed manually:
Cloudflare → Workers & Pages → `zabolotny` → Edit code → paste → Deploy.
Secrets: `GROQ_API_KEY` (required), `GROQ_MODEL` (optional, overrides the default model).

## CV (PDF)

`resume-de.pdf` / `resume-en.pdf` (and `resume.pdf` = German, kept for old links) are generated:

```bash
pip install reportlab --break-system-packages
python3 scripts/build-cv.py
```

Content lives in the `CONTENT` dict of `scripts/build-cv.py`. The German page links `resume-de.pdf`, EN/RU/UA link `resume-en.pdf`.

## Project thumbnails

`assets/thumbs/*.webp` (800×500) are screenshots of the project sites, taken from local builds of their repositories. They are listed in `SHOTS` (content/home.mjs) and in the project cards of `ueber-mich/index.html`. Entries without a screenshot show a name tile.

## Photos on the home page (optional slots)

A slot is rendered only when its file exists. Add the file, then run `node scripts/build-pages.mjs` and commit.

| File | Size | Where |
|---|---|---|
| `assets/photos/kernbohr-baustelle.webp` | 1200×800 | Kernbohr case block on the home page (only with permission, no faces) |
| `assets/photos/telegram-hinweis.webp` | 1200×800 | same block; hide all personal data first |
| `assets/thumbs/dreamdeck.webp` | 800×500 | DreamDeck card on the projects page (replaces the name tile) |
| `assets/thumbs/salcutan.webp` | 800×500 | Trockenbauservice Salcutan card |

Captions and alt texts for photos: `content/media.mjs`. Icons: `content/icons.mjs`.
