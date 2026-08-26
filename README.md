# maellepomies.github.io

Personal academic website built with [Quarto](https://quarto.org/), in the style of [academicpages](https://academicpages.github.io/).

## Structure

- `index.qmd` — About / home page
- `cv.qmd` — CV
- `projects.qmd` + `projects/*.qmd` — Projects (auto-listing)
- `publications.qmd` + `publications.bib` — Publications (auto-generated from BibTeX)
- `posts.qmd` + `posts/*/index.qmd` — Blog (auto-listing)
- `styles.scss` — Custom theme
- `_quarto.yml` — Site config (navbar, sidebar, theme)

## Local development

```bash
quarto preview
```

This starts a live-reloading local server (usually http://localhost:4200).

## Adding content

**New project** — add a new folder or `.qmd` file under `projects/`, with a YAML header (`title`, `description`, `date`, `categories`, `image`). It appears automatically on the Projects page.

**New publication** — add a BibTeX entry to `publications.bib` (export it from Google Scholar → "Cite → BibTeX", or from Zotero/Mendeley). It appears automatically on the Publications page, formatted in APA style.

**New blog post** — create `posts/your-post-slug/index.qmd` with a YAML header (`title`, `description`, `date`, `categories`, `image`). It appears automatically on the Blog page.

**Photo / images** — replace the placeholder images in `assets/` (`profile.jpg`) and in each `projects/*.qmd` / `posts/*/` folder.

## Deployment

GitHub Actions (`.github/workflows/publish.yml`) automatically renders the site and publishes it to the `gh-pages` branch on every push to `main`.

One-time setup in the GitHub repo settings:

1. Go to **Settings → Pages**
2. Under **Build and deployment → Source**, select **Deploy from a branch**
3. Branch: `gh-pages`, folder: `/ (root)`

After the first successful Action run, the site will be live at `https://maellepomies.github.io/`.
