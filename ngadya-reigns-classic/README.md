# Ngadya Reigns Investments: website

Static site: plain HTML, CSS and JavaScript, no build step. Open `index.html`,
or serve the folder with any static host.

## Editing content

- **Sectors, opportunities and insights:** `js/content.js`. Every listing is marked
  `sample: true` until it is replaced with a real, approved one.
- **Photos:** give any sector, opportunity or insight an `image` path (plus `alt`
  and `credit`) in `js/content.js`. Without one, a generated gold-on-navy plate is shown.
- **Contact details:** fill `site.email`, `phone`, `whatsapp` and `address` in
  `js/content.js`. Once `email` is set, the enquiry forms open a pre-filled email to that address.
  Until then they run in preview mode and send nothing.
- **Placeholders:** search the HTML for `class="ph"`. Each one marks a fact that
  still has to be supplied, such as the founding year, the founder's biography or the regulatory status.

## Motion

- `js/ambient.js` draws the background that changes as you scroll. Each section picks
  its artwork with `data-scene` (`threads`, `coursing`, `rings`, `aurora`, `peaks`, `none`).
- The crown intro plays once per browser session.
- Everything is static for visitors who ask their system for reduced motion.

## Photos

`assets/img/sectors/` is in colour. `agriculture.jpg` and `cleaning.jpg` were supplied by the client side: confirm permission to publish them before launch. The rest are Unsplash (Unsplash License) illustrations.
