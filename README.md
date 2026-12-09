# Press Station 75

A standalone, static multi-page gaming publication designed for GitHub Pages. It uses plain HTML, CSS, and JavaScript; no build step or server is required.

## Pages

- `index.html` — home page
- `locker-codes/index.html` — searchable/filterable community code directory
- `gta-6/guide/index.html` — five chapter checklists with optional cutoff and transition details
- `gta-6/cheats/index.html` — searchable reference to all 61 reported D-pad cheats, with unlock requirements and explanations after the quick list
- `gta-6/secrets/index.html` — separate spoiler-marked secrets page
- `articles/index.html` — editable article index
- `articles/read.html` — shared article reader
- `content/articles.json` — article content, rendered by the article pages
- `.pages.yml` — no-code Pages CMS editing form for adding and updating articles

- `plans/index.html` — ClipThat75 plans
- `about/index.html` — creator bio, editorial policy, site use, and privacy

All internal links are relative so they work when GitHub Pages hosts the site under a repository path.

## Adding a verified locker code

Edit `assets/js/codes-data.js` and add an object to `window.LOCKER_CODES`:

```js
{
  game: "Game name",
  title: "Short reward or event title",
  code: "CODE-HERE",
  reward: "What the player receives",
  platforms: ["PlayStation", "Xbox"],
  expiresAt: "2026-12-31", // YYYY-MM-DD; use an empty string if unknown
  verifiedAt: "2026-12-07", // YYYY-MM-DD
  sourceUrl: "https://official-source.example/code-details",
  notes: "Optional redemption detail"
}
```

Only add a code after checking the code, reward, platform, and source. Keep source links on HTTPS. The page calculates expiration status from `expiresAt`, supports text/game/platform/status filters, and provides a copy button. When the list is empty, the page explains that no entries have been verified yet. The suggestion form creates a downloadable draft; it does not transmit submissions because this is a static site without an inbox/backend.

## Preview locally

Open `index.html` in a browser. To preview the full site with a local server, run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

Push these files to a dedicated repository, then choose **Settings → Pages → Deploy from a branch**, select `main` and `/(root)`, and save. The repository must contain `index.html` at its top level.

## Add an article without editing code

The article list and reader use `content/articles.json`. For a visual editor, sign in at [Pages CMS](https://app.pagescms.org/) with the GitHub account that can write to the Press Station repository, install its GitHub App for that repository, and open the repository. The `.pages.yml` file provides a Blog Articles form with a rich-text editor. Add an item with a unique lowercase slug, title, date, category, short preview, and body, then save. Pages CMS commits the article data to GitHub, and the article index updates from that file. Future public visibility follows the repository and Pages settings.
