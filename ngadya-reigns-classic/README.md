# Ngadya Reigns Group: website

Static site: plain HTML, CSS and JavaScript, no build step. Open `index.html`,
or serve the folder with any static host.

## Editing content

- **Sectors, opportunities and insights:** `js/content.js`. The cards describe
  types of opportunity and topics. Add `ref` and `country` only for a real, authorised listing.
  The group trades and supplies goods and services: do not add investment or capital content.
- **Photos:** give any sector, opportunity or insight an `image` path (plus `alt`
  and `credit`) in `js/content.js`. Without one, a gold-on-navy pattern is shown.
- **Contact details:** fill `site.email`, `phone`, `whatsapp` and `address` in
  `js/content.js`. Once `email` is set, the enquiry forms open a pre-filled email to that address.
- **Legal text:** the footer disclaimer and `privacy.html` still need a legal review.

## Motion

- `js/ambient.js` draws the background that changes as you scroll. Each section picks
  its artwork with `data-scene` (`threads`, `coursing`, `rings`, `aurora`, `peaks`, `none`).
- The crown intro plays once per browser session.
- The "We connect suppliers with businesses" sentence on the home page changes by itself while it is on screen. Its words are in `index.html` (`data-connect`).
- The city slideshow on the home page is in `index.html` (`data-slides`), with photos in `assets/img/cities/`.
- `js/crown.js` draws the gold particle crown on the home page. Wide screens show it to the right of the title, tablets beside the title and phones above it.
- The back to top button is added to every page by `js/site.js`.
- Everything is static for visitors who ask their system for reduced motion, except that sentence, where the words fade.

## Photos

`assets/img/sectors/` is in colour. `agriculture.jpg` and `cleaning.jpg` were supplied by the client side: confirm permission to publish them before launch. The rest are Unsplash (Unsplash License) illustrations.

`assets/img/cities/` holds the slideshow photos, all from Unsplash (Unsplash License): Harare by Tatenda Mapigoti, Cape Town by Jamar Cromwell, London by David Monaghan.
