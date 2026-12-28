# Ngadya Reigns Investments: website

This is the chosen design for the site. The earlier navy-and-gold design is kept in
`../ngadya-reigns-classic/` for reference.

Static site: plain HTML, CSS and JavaScript, no build step. Open `index.html`,
or serve the folder with any static host.

## Editing content

- **Sectors, opportunities and insights:** `js/content.js`. Every listing is marked
  `sample: true` until it is replaced with a real, approved one.
- **Photos:** give any sector, opportunity or insight an `image` path (plus `alt`
  and `credit`) in `js/content.js`. Without one, generated monochrome line artwork is shown.
- **Areas of operation:** the `places` list in `js/content.js` (Harare, Cape Town and
  London) drives the particle image on the home, About and Contact pages. Each place has an `image` the particles are
  drawn from (monochrome maps from Natural Earth data, in `assets/img/particles/`).
  A photo can replace any of them; strong black-and-white pictures work best.
- **Contact details:** `site.email`, `phone` (Harare), `phoneCapeTown` and `whatsapp` in
  `js/content.js`. The pages show labels (Call Harare, Call Cape Town, WhatsApp, Email us)
  rather than the raw details; every link marked `data-site` takes its target from these
  values. The enquiry forms open a pre-filled email to `site.email`; if it is emptied,
  they fall back to preview mode and send nothing.
- **Our story:** written in `about.html`, in the founders' words.
- **Placeholders:** search the HTML for `class="ph"`. Each one marks a fact that
  still has to be supplied, such as the founders' biographies, Xola Dube's photo or the
  regulatory status.

## Prototype content

This build is a prototype. Founder biographies, the response time and the privacy page are
sample text, tagged `class="ph"`; opportunities and insights are samples. The pages carry
`noindex`: remove it (in the page head) when real content replaces the samples.

Sector photos in `assets/img/sectors/` come from Unsplash (Unsplash License), converted to
black and white. They are illustrative and do not show the firm, its people or its deals.

## Design and motion

- One typeface (Instrument Sans, medium weight), ink on white with charcoal sections,
  thin rules and small centred section labels. Scrolling is plain: nothing changes as you scroll.
- On page load the first lines settle in and a band of light passes once through the page title.
  The gold crown in the header glints on load and on hover.
- `js/particles.js` draws the crown (home) and the maps (areas of operation) as live particles
  (WebGL2). Clicking the image scatters it and it re-forms; choosing a place assembles the next map.
- Visitors who ask their system for reduced motion, and browsers without WebGL2, see still images instead.
  If the browser drops the graphics context later, the still image comes back.
