# Mohamed Wassim Ezzaim - ePortfolio

Personal ePortfolio: engineering course, projects, international mobility, civic engagement,
activities, career development and CV.

Live site: https://ezzaim-pro.github.io/ezzaim.eportfolio/

## Structure

- `*.html`: one file per page, plain HTML, no build step.
- `eportfolio.css`: the single stylesheet for every page (mobile first).
- `site.js`: starfield background and the mobile menu.
- `ppp.html`: PPP career project, with the slides as a PDF.
- `cv-source/`: editable CVs and cover letter; print each page to PDF from a browser to update `RESUME.pdf` (French), `RESUME EN.pdf` (English) and `Lettre_Motivation_Thales.pdf`.
- `assets/img/`: images, compressed to WebP (photos have a 640 px and a 1200 px version).

## Adding an image

Resize to at most 1200 px wide and export as WebP (quality about 75 to 80), then reference it
with `width`, `height`, `alt` and `loading="lazy"`, like the existing cards.

## Running locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```
