import type { Photo } from "./home";

import sports from "@/assets/photos/news-sports.jpg";
import science from "@/assets/photos/news-science.jpg";
import culture from "@/assets/photos/news-culture.jpg";
import leadership from "@/assets/photos/news-leadership.jpg";
import outreach from "@/assets/photos/news-outreach.jpg";
import openDay from "@/assets/photos/news-openday.jpg";

export type Article = {
  slug: string;
  category: string;
  /** ISO date. Sample dates for demonstration. */
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  photo: Photo;
};

/** DEMONSTRATION CONTENT. None of these events took place. The first leads. */
export const articles: Article[] = [
  {
    slug: "annual-sports-day",
    category: "Sport",
    date: "2026-10-16",
    title: "Annual Sports Day brings every house to the track",
    excerpt:
      "Sprints, relays and a very loud tug of war. A sample report on the day the whole school turns out to cheer.",
    body: [
      "This sample story shows how the school might report on Annual Sports Day: a short opening that sets the scene, followed by the moments families will want to remember.",
      "A real article would name the events, thank the staff and parents who helped, and share results once they have been confirmed.",
      "Photographs do much of the work in a story like this one. Choose a strong lead image and keep the text brief.",
    ],
    photo: {
      src: sports,
      alt: "A lone runner on the lanes of a red athletics track below an empty stand",
    },
  },
  {
    slug: "science-and-innovation-exhibition",
    category: "Academics",
    date: "2026-09-24",
    title: "Science and Innovation Exhibition opens the lab doors",
    excerpt:
      "Learners explain their experiments to the toughest audience there is: their parents.",
    body: [
      "This sample story introduces an exhibition where learners present projects to families and visitors.",
      "A real article might follow two or three projects from first idea to finished display, and explain what each learner discovered along the way.",
    ],
    photo: {
      src: science,
      alt: "A flask of green liquid beside a handwritten formula",
    },
  },
  {
    slug: "cultural-celebration",
    category: "Culture",
    date: "2026-08-28",
    title: "A day of music, dance and language",
    excerpt:
      "Our Cultural Celebration puts heritage at the centre of the school field.",
    body: [
      "This sample story describes a day given over to performance, food and language, with learners and families taking part together.",
      "A real article could explain the meaning behind a dance or song, in the words of the people who performed it.",
    ],
    photo: {
      src: culture,
      alt: "Children dancing on a field in front of white marquees",
    },
  },
  {
    slug: "student-leadership-programme",
    category: "Leadership",
    date: "2026-07-09",
    title: "Student Leadership Programme welcomes a new group",
    excerpt: "The first session was about listening. Speaking comes later.",
    body: [
      "This sample story introduces a programme that gives learners practice in responsibility, public speaking and working with others.",
      "A real article would set out who can take part, what they will do and how to apply.",
    ],
    photo: {
      src: leadership,
      alt: "A young man speaking to a group in a library",
      position: "50% 35%",
    },
  },
  {
    slug: "community-outreach",
    category: "Community",
    date: "2026-06-05",
    title: "Planting day with our neighbours",
    excerpt:
      "Community Outreach starts with a spade, a seedling and a conversation.",
    body: [
      "This sample story covers a tree-planting morning shared by learners and local residents.",
      "A real article would credit the partners involved and report back later on how the trees are doing.",
    ],
    photo: {
      src: outreach,
      alt: "A man holding a seedling ready for planting",
      position: "60% 40%",
    },
  },
  {
    slug: "admissions-open-day",
    category: "Admissions",
    date: "2026-05-15",
    title: "Admissions Open Day: come and look around",
    excerpt: "Tour the campus, meet the teachers and bring your questions.",
    body: [
      "This sample story invites families to visit the school.",
      "A real article would give the date, time, parking details and a link to book. Until then, the enquiry form on the home page shows how a booking could work.",
    ],
    photo: {
      src: openDay,
      alt: "A modern school block behind a large tree at dusk",
      position: "50% 60%",
    },
  },
];

const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string) {
  return formatter.format(new Date(iso));
}
