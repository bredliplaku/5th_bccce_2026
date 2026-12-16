# BCCCE 2027

The website for the **5th International Balkans Conference on Challenges of Civil Engineering (BCCCE 2027)**, organised by the Department of Civil Engineering at EPOKA University, with the Academy of Sciences of Albania as co-organiser. The conference takes place in Tirana, Albania, on **13–15 May 2027**.

This repository is a static, no-build HTML/CSS/JS site.

## Project structure

Each top-level topic lives in its own folder with a consistent pair of files:

```
<page>/
├── index.html     # Full standalone page (header, hero, footer, nav)
└── section.html   # Same content only, isolated for embedding elsewhere
```

| Folder | Page |
|---|---|
| `/` | Home |
| `topics/` | Conference topics / tracks |
| `partners/` | Hosts & partners |
| `speakers/` | Keynote speakers |
| `committee/` | Organising & scientific committee |
| `venue/` | Conference venue (index only, no `section.html`) |
| `call/` | Call for papers / author guidelines |
| `register/` | Registration & fees |
| `sponsors/` | Sponsorship packages |
| `contact/` | Contact information |
| `downloads/` | Paper templates (index only, no `section.html`) |

### The `index.html` / `section.html` split

- **`index.html`** is the real page as visitors see it on this site: full `<head>`, shared header/footer injected by `scripts.js`, site-wide `styles.css`, and site navigation.
- **`section.html`** is a self-contained "isolated" copy of the same content (own `<style>` block scoped under `.isolated-content`, no dependency on `scripts.js`/`styles.css`) meant to be pasted into an external CMS/page builder without inheriting the host page's styles.

Because the content is duplicated, **when you edit a page's content, update both files** to keep them in sync.

Notes for `section.html` files:
- Every `section.html` starts its `<style>` block with the same **section base** (colour variables, CMS resets, links, `.sec-title` title bar, `.sec-heading`, `.lead`, `.panel`, `.badge`, `.btn`, `.note`, `.list`), followed by that page's own rules. The welcome section (root `section.html`) uses only the first part. Keep the copies in step when you change the base.
- Design: the CMS's own font (Arial, no web fonts), EPOKA blue `#00539F` with gold accents, framed panels with tinted headers, single-colour inline SVG icons (no icon font), gold badges for roles. No shadows, rainbow colours or emoji. The one carousel ("Why Sponsor?" in `sponsors/section.html`) advances every 6 s, pauses on hover or keyboard focus, and stays still for visitors who ask their system for reduced motion. Title bars are not selectable (`user-select: none`).
- The host CMS sets 12px, `color: #000`, `font-weight: normal` and `float: left` directly on `p`, `div` and `td`, and a red underline on `a:hover`. The base overrides these by scoping every rule under `.isolated-content`; keep that when creating new sections.
- The CMS loads no icon font. If a section ever needs Font Awesome icons (`<i class="fa-…">`), it must include the Font Awesome stylesheet itself.

## Shared assets

- **`styles.css`** — site-wide styles used by every `index.html`.
- **`miscellaneous/`** — logos and images. The organiser/sponsor strip and the partner carousel are defined in `scripts.js`; partners are listed alphabetically.
- **`scripts.js`** — injects the shared header, sponsors carousel, and footer into any page with `#site-header` / `#site-sponsors` / `#site-footer` placeholders, resolves asset paths via `<meta name="base-path">`, and implements the mobile menu, scroll navbar, carousels, language switcher, global search overlay, and an "Add to Calendar" (`.ics`) generator for timeline dates.
- **`signature.html`** — a standalone Gmail signature template (open in a browser, copy/paste into Gmail settings — not part of the live site).

## Committee data

`committee/index.html` and `committee/section.html` fetch the International Scientific Committee list at runtime from a Google Apps Script endpoint (`BRAIN_URL`), cache it in `localStorage`, and render it client-side. The Local Organising Committee is hard-coded in the HTML.

## Downloads

`downloads/` holds the author paper templates, listed on the Paper Templates page (`downloads/index.html`, under **Authors** in the menu). The Call for Papers page links to the identical copies hosted on bccce.epoka.edu.al:
- `BCCCE2027_Paper_Template.docx` — MS Word template
- `BCCCE2027_Paper_Template.tex` — self-contained LaTeX template (compiles with pdfLaTeX, no external images required)

## License

MIT — see [LICENSE](LICENSE).
