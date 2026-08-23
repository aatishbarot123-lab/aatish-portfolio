# Aatish Parmar — Portfolio

A one-page portfolio for **Aatish Parmar**, Photoshop image editor and photo retoucher
(Ahmedabad, India). Eight before/after production samples, services, experience and contact
details.

**Live site:** https://YOUR-USERNAME.github.io/aatish-portfolio/

## What's in here

```
index.html      the whole page
style.css       styling (light + dark, responsive)
script.js       lightbox + footer year
images/         eight before/after samples
```

No build step, no dependencies, no framework. Plain HTML/CSS/JS, which is all GitHub Pages
needs to serve it.

## Running it locally

Open `index.html` in a browser, or serve it over HTTP:

```bash
npx serve .
```

## Adding a new sample

1. Drop the image into `images/` with a descriptive name, e.g. `09-hair-masking-portrait.jpg`.
2. Copy one `<figure class="card">` block in `index.html` and change four things:
   - the `data-src` on the `<button>`
   - the `src` on the `<img>`
   - the `alt` text (describe what changed — this is what screen readers and Google read)
   - the `<h3>`, the `<p>` and the `<li>` tags in `figcaption`

The grid reflows on its own, so nothing else needs touching.

## Notes

- Images are shown as single files with `BEFORE | AFTER` already inside them, so there is no
  slider to maintain. Clicking a card opens the full-size version in a lightbox.
- On screens under 700px the lightbox renders the image at 820px wide and lets you pan
  sideways, otherwise the two halves are too small to compare on a phone.
- Keep images around 1600px wide and under ~150KB each. Pages has a soft 1GB repo limit and
  large images will make the site feel slow on mobile data.
