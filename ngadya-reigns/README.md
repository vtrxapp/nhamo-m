# Ngadya Reigns Investments: website

Static site: plain HTML, CSS and JavaScript, no build step. Open `index.html`,
or serve the folder with any static host.

## Editing content

- **Sectors, opportunities and insights:** `js/content.js`. Every listing is marked
  `sample: true` until it is replaced with a real, approved one.
- **Photos:** give any sector, opportunity or insight an `image` path (plus `alt`
  and `credit`) in `js/content.js`. Without one, generated monochrome line artwork is shown.
- **Where we work:** the `places` list in `js/content.js` drives the particle image
  on the home, About and Contact pages. Each place has an `image` the particles are
  drawn from (monochrome maps from Natural Earth data, in `assets/img/particles/`).
  A photo can replace any of them; strong black-and-white pictures work best.
- **Contact details:** fill `site.email`, `phone`, `whatsapp` and `address` in
  `js/content.js`. Once `email` is set, the enquiry forms open a pre-filled email to that address,
  and the email rows in the menu and on the Contact page become links.
  Until then the forms run in preview mode and send nothing.
- **Placeholders:** search the HTML for `class="ph"`. Each one marks a fact that
  still has to be supplied, such as the founder's biography or the regulatory status.

## Design and motion

- One typeface (Instrument Sans, medium weight), ink on white with charcoal sections,
  thin rules and small centred section labels. Scrolling is plain: nothing changes as you scroll.
- On page load the first lines settle in and a band of light passes once through the page title.
  The gold crown in the header glints on load and on hover.
- `js/particles.js` draws the crown (home) and the maps (Where we work) as live particles
  (WebGL2). Clicking the image scatters it and it re-forms; choosing a place assembles the next map.
- Visitors who ask their system for reduced motion, and browsers without WebGL2, see still images instead.
