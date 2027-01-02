# Mavuno Academy

A concept website for a fictional private school in Harare, Zimbabwe, designed
and built by [zvikolabz.dev](https://zvikolabz.dev). Next.js (App Router),
TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build`, `npm run lint` and `npm start` do what you would expect. Every
page is generated at build time, so there is no server to maintain.

## Change the content

All words, figures and photographs live in `src/content`; you should rarely need
to touch a component.

| To change | Edit |
| --- | --- |
| School name, phone, email, WhatsApp number, map, social links, footer credit | `site.ts` |
| Hero photographs, statistics, student life, campus, community, student stories, admissions steps, entry years | `home.ts` |
| Academic programmes, ages and grades | `stages.ts` |
| News articles | `news.ts` |
| What the chat assistant knows | `assistant.ts` |
| Colours, type sizes and motion | `src/app/globals.css` |

To add a news article, add an entry to `articles` in `news.ts`. Its page, the
home page listing and the sitemap follow.

## Before a real school uses it

- **Contact details.** Replace the placeholders in `site.ts`, then set
  `contactIsPlaceholder` to `false` to remove the on-page labels.
- **WhatsApp.** Set `whatsappNumber` (digits only, such as `263771234567`).
  While it is empty, the buttons open WhatsApp without a recipient.
- **Enquiry form.** It validates and shows a success screen but sends nothing.
  Connect it in `onSubmit` in `src/components/sections/enquiry-form.tsx`, then
  rewrite the demonstration notes and the privacy page.
- **Chat assistant.** It matches keywords to the answers in `assistant.ts` and
  has no AI service behind it. Replace the answers marked `undecided` (fees,
  boarding, transport, uniform, exams, term dates) with real ones.
- **Demonstration content.** The statistics, student stories, news, campus
  spaces, ages and fees are all placeholders.
- **Photography.** See `CREDITS.md`.

## Deploy

This folder is a self-contained app. On Vercel, create a project from the
repository and set **Root Directory** to `mavuno-academy`. Set
`NEXT_PUBLIC_SITE_URL` to the final address (for example
`https://www.example.ac.zw`) so the sitemap and share previews use it.
