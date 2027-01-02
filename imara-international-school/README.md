# Imara International School

A website concept by ZvikoLabz for a fictional independent school in Zimbabwe.
_Rooted in possibility. Growing without limits._

```bash
npm install
npm run dev
```

`npm run build` makes the production site, `npm run lint` checks the code.

## The idea

The school is presented the way an architecture publication presents a building.

- **Light between columns.** Photographs open through four narrowing shutters,
  like light arriving between the stone columns in the first picture.
- **One sheet of paper.** The background glides between ivory, sand, sage and
  white as you read. Only the environment section and footer are solid green.
- **A plan instead of a diagram.** Learning, creativity, community, nature and
  character are rooms in one walled school, joined by doorways and a path.
- **Growth in the layout.** The four stages stand taller as learners get older.

## Changing the content

Everything a school would edit is in `src/content`, away from the design.

| File            | What it holds                                                        |
| --------------- | -------------------------------------------------------------------- |
| `site.ts`       | Name, phone, email, WhatsApp, social links, web address              |
| `school.ts`     | Environments, spaces, gallery, materials, activities, people, values |
| `stages.ts`     | The four stages, with ages and year groups                           |
| `projects.ts`   | Projects and experiences                                             |
| `admissions.ts` | Steps, questions, checklist, documents                               |
| `journal.ts`    | Articles                                                             |
| `photos.ts`     | Photographs, descriptions and focal points                           |

Put new photographs in `src/assets/photos` and register them in `photos.ts`.

## Before a real school uses it

- Replace the placeholder contact details in `site.ts`, then set
  `contactIsPlaceholder` to `false`. Set `url` to the real address.
- Connect the enquiry form (`sections/enquiry-form.tsx`) and newsletter
  (`layout/newsletter.tsx`). Both are demonstrations: they check what is typed,
  show a message, and send nothing.
- Replace the sample people, projects, articles, programmes and facilities.
- Add fees and documents to the space kept for them on the admissions page.
- Replace the privacy policy and the photographs (see `CREDITS.md`).

## Built for slow connections

There is no animation library. Motion is CSS with a few small observers, and the
text is in the HTML before any script runs. Photographs are served as AVIF or
WebP at the size each screen needs, and load as they are approached. Pages are
fetched when a link is tapped, not before. Visitors who ask for reduced motion
get a still page.

Built with Next.js, TypeScript, Tailwind CSS and Lucide icons.
