# prernakundu.github.io

Personal research website. Plain HTML and CSS with no build step: GitHub Pages
serves the files as they are (`.nojekyll` turns Jekyll off).

## Pages

| URL | File |
|---|---|
| `/` | `index.html` |
| `/research/` | `research/index.html` |
| `/data/` | `data/index.html` |
| `/cv/` | `cv/index.html` (download link + PDF preview of `files/Prerna_Kundu_CV.pdf`) |

`about/` and `resources/` only redirect old links.
`files/Prerna_Kundu_CV_Website.pdf` is a copy of the CV kept for old links.

## Common edits

- **Add a paper:** copy an `<article class="paper">` block in
  `research/index.html`. Give its abstract a new unique `id`, and point the
  Abstract button's `data-toggle` at that id.
- **Update the CV:** replace both PDFs in `files/`.
- **Change colours or fonts:** edit `:root` at the top of `assets/css/site.css`.
  After any CSS change, bump the `?v=` number on the `site.css` link in every
  page so browsers don't keep the old stylesheet.
- **Update the "Updated" date:** it is in the footer of each page.

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000.
