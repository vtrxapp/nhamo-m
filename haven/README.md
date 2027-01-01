# PK Villa Lodge, Zimbabwe: guest house website prototype

A static site for a boutique guest house: plain HTML, CSS and JavaScript, with no build step and no dependencies apart from two Google Fonts. Open `index.html` in a browser, or serve the folder from any static host.

| Page | What it is |
| --- | --- |
| `index.html` | Home: hero, rooms, host story, philosophy, practical info, gallery, location, reviews, FAQ, booking band |
| `room.html#<id>` | One room, chosen by the hash, e.g. `room.html#executive` |
| `book.html#<id>` | Four-step enquiry form; the room in the hash is preselected |

## Changing content

Everything a host would edit is in **`js/config.js`**. No page needs editing for content.

- **Brand**: `brand.name` and `brand.place`. Also find and replace "PK Villa Lodge" in the `<title>` and meta tags at the top of the three HTML files.
- **Contact**: `contact.whatsapp` (digits only, international format), `phone`, `email`, `address`, `mapUrl`. Enquiries are sent by WhatsApp or email, so the enquiry buttons stay disabled until at least one of these is filled in.
- **Rooms**: `rooms[]`. Leave `sleeps`, `beds`, `size` and `rateFrom` as `null` until they are confirmed. A `null` rate shows "Rate on request".
- **Amenities and FAQ**: an item appears on the live site only when `verified: true`, and its `detail` or `a` should state exactly what is true.
- **Reviews and platforms**: real ones only, with the guest's permission. If the list is empty, the section shows an honest empty state.
- **Nearby**: place names. Add a distance or travel time only once it has been checked.
- **Currency**: `stay.currency` (USD). Add others to `otherCurrencies` only if they are accepted. The site never converts prices.

## Photographs

The images in `img/` are **licensed stock photos from Unsplash** (Unsplash License: free to use, attribution appreciated). They **do not show the property**. Each one is captioned "Reference photo", whatever the preview setting, and the footer credits the photographers.

To use real photos:

1. Export each photo at 800 px and 1600 px wide as WebP, e.g. `img/standard-bed-800.webp` and `img/standard-bed-1600.webp`.
2. In `config.js`, replace the entry with `ph('standard-bed', 'Bedroom', 'Describe the photo for screen readers', 'Photographer name', false)`. The final `false` removes the "Reference photo" tag.
3. Delete stock files that are no longer used.

If an entry has no `src`, the site falls back to a drawn concept image (`js/scenes.js`) captioned "Concept image".

## Before launch

- [ ] Set `preview.on: false` and `preview.conceptImages: false` in `config.js`
- [ ] Replace every reference photo with real photos of the property
- [ ] Fill in contact details and test that a WhatsApp and an email enquiry both arrive
- [ ] Add the host's real name, portrait and story, or remove that section
- [ ] Mark amenities and FAQ answers `verified: true` only once they are confirmed, including backup power, backup water and payment methods
- [ ] Set `brand.siteUrl` so the canonical, Open Graph and structured-data tags are complete
- [ ] Have a native speaker check the greeting "Mauya · Siyalemukela · Welcome"
- [ ] Replace "PK Villa Lodge" in the HTML meta tags if the name changes

## Honesty rules built in

- An enquiry is never presented as a confirmed booking. The final step shows a reference number and says the host will reply to confirm availability and the rate.
- Fields left empty are not shown. In preview mode they appear with a "To confirm" tag.
- No reviews, ratings, distances or facilities are shown unless they are entered in the config.

## Accessibility and motion

Pages use semantic landmarks, one `h1` each, labelled form fields with inline errors, visible focus and 48 px touch targets. The menu and photo viewer trap focus and close with Escape. Scroll reveals, parallax, the hero crossfade and letter animations are all turned off when the visitor's system asks for reduced motion.

## Photos of the lodge

Photos supplied by the owner live in `img/pk-*.webp` (800 and 1600 px wide) and are wired in with `own(...)` in `js/config.js`. They carry no "Reference photo" tag. The two remaining stock photos (`hills-dusk`, `lemons`) are marked as reference photos and credited in the footer; replace them when the lodge has its own.

Also in `css/pk.css`: the editorial layer (night and cream sections, split wordmark, cards, footer). It loads after `css/haven.css`.

## Before launch

The amenities in `js/config.js` are marked `verified: true` for the prototype only. Confirm each one, and its wording, with the host before the site goes live, and set any that are not offered back to `false` or remove them.
