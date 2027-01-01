# MUSA STUDIO

A website concept for a fictional hair salon in Harare, designed and built by ZvikoLabz. Next.js App Router, TypeScript, Tailwind CSS, GSAP and Lenis. There is no backend.

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Deploying on Vercel

Create a separate project from this repository and set its **Root Directory** to `musa-studio`. The portfolio at the repository root is not affected. Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain.

## What is fictional

Prices, durations, stylists, client quotes, opening hours and contact details are all placeholders, and the page labels them so.

| To change | Edit |
| --- | --- |
| WhatsApp, email, Instagram, map, hours | `src/data/site.ts` |
| Services and prices | `src/data/services.ts` |
| Stylists and quotes | `src/data/people.ts` |
| Gallery looks | `src/data/gallery.ts` |
| Journal notes | `src/data/journal.ts` |
| Photos, alt text and crops | `src/data/images.ts` |

WhatsApp links use `https://wa.me/?text=…` with no number, so the demo never messages a stranger. Put a number in `whatsapp()` to go live.

The booking form validates and ends on a demo message. It stores and sends nothing.

## Photography

The photos are stock from [Unsplash](https://unsplash.com/license), cropped and colour graded. The people shown have no connection to this concept. Replace the photos with the salon's own work before any real launch.

| File | Unsplash CDN ID |
| --- | --- |
| `afro-smoke.jpg` | `photo-1519699047748-de8e457a634e` |
| `afro-suit.jpg` | `photo-1748290880596-2a2c80530bc0` |
| `basins.jpg` | `photo-1637777269327-c4d5c7944d7b` |
| `boho-half-up.jpg` | `photo-1690561115659-bfdb29e0007d` |
| `braids-macro.jpg` | `photo-1757866332825-42368c1105e8` |
| `bridal-prep.jpg` | `photo-1758739011301-0d348a60d32e` |
| `cornrows-at-work.jpg` | `photo-1763048208932-cbe149724374` |
| `cornrows-hoops.jpg` | `photo-1624823574478-acf031dec181` |
| `cornrows-mono-profile.jpg` | `photo-1673470907547-1c0c6a996095` |
| `curls-back.jpg` | `photo-1665923148259-3340e61d3ff2` |
| `curls-field.jpg` | `photo-1643166224998-aeea3c5172f2` |
| `curls-laugh.jpg` | `photo-1508002366005-75a695ee2d17` |
| `curls-salon.jpg` | `photo-1664099160144-f6991681878d` |
| `hands-parting.jpg` | `photo-1757866332661-d82bb649dbb8` |
| `headwrap-smile.jpg` | `photo-1530785602389-07594beb8b73` |
| `interior-dark.jpg` | `photo-1600948836101-f9ffda59d250` |
| `knotless-back.jpg` | `photo-1663851071150-b6617bbee927` |
| `knotless-honey.jpg` | `photo-1658497730270-b5f4fef00ae1` |
| `knotless-joy.jpg` | `photo-1572955304332-bf714bd49add` |
| `locs-sunlight.jpg` | `photo-1646492856943-cede40951410` |
| `locs-white-shirt.jpg` | `photo-1653263169788-9332cdbf07f5` |
| `parts-geometry.jpg` | `photo-1594254773847-9fce26e950bc` |
| `ponytail-sleek.jpg` | `photo-1523824921871-d6f1a15151f1` |
| `portrait-afro-coat.jpg` | `photo-1632765854612-9b02b6ec2b15` |
| `portrait-braids-mono.jpg` | `photo-1664629153252-9eb12c921438` |
| `portrait-cornrow-gold.jpg` | `photo-1613730317928-246094cb6a82` |
| `portrait-short-natural.jpg` | `photo-1531123897727-8f129e1688ce` |
| `short-natural-smile.jpg` | `photo-1611432579699-484f7990b127` |
| `silhouette-braids.jpg` | `photo-1539701938214-0d9736e1c16b` |
| `silk-press-iron.jpg` | `photo-1711504041983-26992adf63bc` |
| `sleek-wet.jpg` | `photo-1747979022469-43e0f3d7641f` |
| `stylist-at-window.jpg` | `photo-1780514153358-f501ce9251b7` |
| `treatment-oil.jpg` | `photo-1608571423902-eed4a5ad8108` |
| `twists-downcast.jpg` | `photo-1616166183781-0fdd2ef83374` |
| `twists-portrait.jpg` | `photo-1614173968962-0e61c5ed196f` |
| `twists-updo-white.jpg` | `photo-1577806934037-32d94e326e84` |
| `wig-body-wave.jpg` | `photo-1784812222534-325e3423425c` |

Fonts: Cormorant Garamond and Manrope, both under the SIL Open Font License (`src/fonts`).
