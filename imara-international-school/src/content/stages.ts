import { photos, type Photo } from "./photos";

export type Stage = {
  slug: string;
  name: string;
  /** Editable. Shown wherever the stage appears. */
  range: string;
  short: string;
  intro: string;
  /** Three things a learner does in this stage. */
  days: { title: string; text: string }[];
  /** Broad areas only. Add the school's real curriculum when it is confirmed. */
  areas: string[];
  photo: Photo;
  second: Photo;
};

export const stages: Stage[] = [
  {
    slug: "early-childhood",
    name: "Early Childhood Development",
    range: "Ages 3 to 5",
    short: "First friendships, first questions, and a great deal of mud.",
    intro:
      "The youngest learners meet the school through their hands. They pour, stack, plant, sing and listen, close to adults who know them well.",
    days: [
      {
        title: "Play with a purpose",
        text: "Blocks, water and sand become counting, balance and patience.",
      },
      {
        title: "Stories out loud",
        text: "Songs and stories in more than one language, every day.",
      },
      {
        title: "Time in the garden",
        text: "A morning outdoors, whatever the season is doing.",
      },
    ],
    areas: [
      "Language and storytelling",
      "Early number",
      "Movement",
      "Music",
      "Outdoor discovery",
    ],
    photo: photos.earlyYears,
    second: photos.steppingStones,
  },
  {
    slug: "primary",
    name: "Primary Education",
    range: "Grades 1 to 7",
    short: "Strong foundations in reading, number and noticing.",
    intro:
      "Primary years build the habits that everything else stands on: reading widely, thinking in order, working with others and finishing what was started.",
    days: [
      {
        title: "A calm start",
        text: "Each day opens with reading, before anything else is asked.",
      },
      {
        title: "Learning by doing",
        text: "Fractions in the kitchen garden, history in the courtyard.",
      },
      {
        title: "Something of their own",
        text: "An afternoon each week for art, music, sport or making.",
      },
    ],
    areas: [
      "Languages and literacy",
      "Mathematics",
      "Science and environment",
      "Heritage and society",
      "Arts",
      "Sport",
    ],
    photo: photos.primaryDesk,
    second: photos.pavilion,
  },
  {
    slug: "secondary",
    name: "Secondary Education",
    range: "Forms 1 to 4",
    short: "Wider subjects, deeper friendships, a stronger voice.",
    intro:
      "Secondary learners take on specialist subjects and real responsibility. They learn to hold an argument, change their mind and explain why.",
    days: [
      {
        title: "Specialist rooms",
        text: "Laboratories, studios and workshops in regular use.",
      },
      {
        title: "A mentor",
        text: "One adult who follows each learner through all four years.",
      },
      {
        title: "Work that is seen",
        text: "Exhibitions, performances and debates with a real audience.",
      },
    ],
    areas: [
      "Languages and literature",
      "Mathematics",
      "Sciences",
      "Humanities",
      "Technology and design",
      "Arts",
      "Sport",
    ],
    photo: photos.secondary,
    second: photos.scienceBench,
  },
  {
    slug: "advanced-level",
    name: "Advanced Level",
    range: "Forms 5 and 6",
    short: "Independent study, and the confidence to choose what comes next.",
    intro:
      "The final two years feel closer to a small university. Seniors choose fewer subjects, go further into each one, and help to lead the school.",
    days: [
      {
        title: "Seminar learning",
        text: "Small groups around a table, with preparation expected.",
      },
      {
        title: "Independent work",
        text: "A long piece of research or making, chosen by the learner.",
      },
      {
        title: "What comes next",
        text: "Guidance on university, work and the world beyond school.",
      },
    ],
    areas: [
      "Sciences",
      "Mathematics",
      "Commerce",
      "Humanities",
      "Arts",
      "Independent research",
    ],
    photo: photos.seniorPortrait,
    second: photos.libraryTall,
  },
];
