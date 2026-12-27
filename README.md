# Ink & Aether — Personal Portfolio Website

A personal portfolio site for Alexandra Curry, showcasing writing, character art, game design, and coding work. Built with plain HTML, CSS, and vanilla JavaScript, and deployed via GitHub Pages with a custom domain.

🔗 **Live site:** [alexandracurry.dev](https://alexandracurry.dev)

---

## Files

| File | Description |
|---|---|
| `index.html` | Home page — intro, selected work, about section, and contact links |
| `writing.html` | Writing samples and character profiles |
| `art.html` | Character art and illustration gallery with lightbox viewer |
| `gamedesign.html` | TTRPG campaigns and digital games, playable in the browser |
| `coding.html` | Coding projects and technical work (no projects listed yet) |
| `styles.css` | Shared stylesheet for the entire site |
| `search.js` | Shared search entries and search code, loaded by every page |

---

## Features

- **Site-wide search** — every page includes a search bar that covers content across all pages, powered by one shared file (`search.js`)
- **Tabs and filters** — the Writing page is split into tabs, and the Writing, Art, and Game Design pages can be filtered by category
- **Playable games** — games on the Game Design page launch inside the page, with links to open them in a new tab or view the source
- **Lightbox image viewer** — click any art piece to view it enlarged
- **Direct links to pieces** — a link such as `gamedesign.html#game-boids` opens that specific card
- **Scroll-reveal animations** — content fades/slides in as you scroll
- **Responsive design** — adapts to mobile and desktop layouts
<!-- - **Live RP Feed** — a real-time feed of messages from a Discord roleplay channel, displayed on the Writing page -->

---

<!-- LIVE RP FEED (disabled)

## Live RP Feed Setup

The "Live RP Feed" tab on `writing.html` connects to a small Discord bot + Socket.io server that listens for messages in a specific Discord channel and broadcasts them to the website in real time.

**This requires the bot server to be running and publicly accessible.** The bot code is maintained separately (not included in this repo).

1. Uncomment the blocks marked `LIVE RP FEED (disabled)` in `writing.html` and `styles.css`, the Live RP Feed tab button in `writing.html`, and the "Live RP Feed" entry in `search.js`
2. Deploy the bot server (e.g., to [Railway](https://railway.app)) so it runs 24/7
3. Update the Socket.io connection URL in `writing.html` (currently `http://localhost:3000`):
   ```js
   const socket = io('https://your-bot-url.com'); // must be HTTPS
   ```
4. If the bot server isn't reachable, the feed will stay on "⬤ Connecting..." (or show "⬤ Disconnected" if the connection drops) — the rest of the site is unaffected

---
-->

## Updating Search

All search entries live in the `searchIndex` array in `search.js`. Add an entry once and it appears on every page:

```js
{
  title: 'My New Project',
  page: 'gamedesign.html#game-mynewproject',
  section: 'Game Design · Digital',
  snippet: 'Short description that shows in the results.'
},
```

The part after `#` is the `id` of the card to open. Leave it off to link to the top of the page.

Any new page needs the search box markup from an existing page, plus this line before `</body>`:

```html
<script src="search.js"></script>
```

---

## 🖼️ Adding Images

Images are organized under the `images/` directory:

```
images/
├── art/        # Character art and illustrations
└── profile/    # Personal/profile photos
```

To add new art:
1. Drop the image file into `images/art/`
2. In `art.html`, copy an existing `.art-card`, then update its `id`, category, image path, alt text, title, and description
3. Add an entry to `search.js` so the piece is searchable site-wide

---

## Placeholder Content

Unfinished template cards are commented out rather than deleted. To use one:
1. Search the HTML files for `PLACEHOLDER`
2. Remove the `<!-- PLACEHOLDER` line and its matching `-->`
3. Replace the template text with real content
4. Add an entry to `search.js`

Some filter buttons are commented out because nothing uses them yet: the filter bar in `coding.html`, and the Concept / Environment and Visual Design buttons in `art.html`. Uncomment them when there is content to filter.

---

## Deployment (GitHub Pages + Custom Domain)

This site is deployed via GitHub Pages with a custom domain (`alexandracurry.dev`) through Namecheap.

**DNS Configuration (Namecheap → Advanced DNS):**

| Type | Host | Value |
|---|---|---|
| A Record | @ | 185.199.108.153 |
| A Record | @ | 185.199.109.153 |
| A Record | @ | 185.199.110.153 |
| A Record | @ | 185.199.111.153 |
| CNAME Record | www | `<username>.github.io` |

A `CNAME` file containing `alexandracurry.dev` must exist in the repo root.

**To deploy changes:**
1. Push changes to the repo's default branch (or the branch configured for Pages)
2. GitHub Pages automatically rebuilds and redeploys the site
3. Changes typically go live within 1–2 minutes (hard-refresh your browser to bypass cache)

---

## Local Development

No build tools required — this is a static site.

1. Clone the repo
2. Open any `.html` file directly in a browser, or run a simple local server:
   ```bash
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080`

---

## Notes

- All internal links use relative paths (e.g., `writing.html`, `images/art/alura.png`) so the site works correctly under a custom domain
- Keep `search.js` and `styles.css` in the same folder as the HTML files, since every page loads both
