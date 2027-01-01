import type { Photo } from "./home";

import early from "@/assets/photos/stage-early.jpg";
import primary from "@/assets/photos/stage-primary.jpg";
import secondary from "@/assets/photos/stage-secondary.jpg";
import advanced from "@/assets/photos/stage-advanced.jpg";

export type Stage = {
  slug: string;
  name: string;
  /** PLACEHOLDER: replace with the school's own ages or grades. */
  range: string;
  summary: string;
  intro: string;
  focus: { title: string; text: string }[];
  photo: Photo;
};

export const stages: Stage[] = [
  {
    slug: "early-childhood-development",
    name: "Early Childhood Development",
    range: "Ages 3 to 5",
    summary:
      "Play, language and the confidence to walk in without looking back.",
    intro:
      "The first years are about feeling safe enough to be curious. Learners explore through play, stories, songs and plenty of time outdoors.",
    focus: [
      {
        title: "Language and stories",
        text: "Listening, speaking and early reading, with room for the languages children bring from home.",
      },
      {
        title: "Play with purpose",
        text: "Sorting, building and pretending, which is how number sense and problem solving begin.",
      },
      {
        title: "Settling in",
        text: "Gentle routines that help young children share, wait, try and ask for help.",
      },
    ],
    photo: {
      src: early,
      alt: "A toddler holding a wooden drum in a sunny courtyard",
      position: "50% 40%",
    },
  },
  {
    slug: "primary-school",
    name: "Primary School",
    range: "Grades 1 to 7",
    summary:
      "Strong reading, writing and number, and a growing list of questions.",
    intro:
      "Primary school builds the foundations everything else rests on, and keeps them interesting. Learners read widely, work with numbers daily and start to take charge of their own work.",
    focus: [
      {
        title: "Firm foundations",
        text: "Daily practice in reading, writing and mathematics until the basics feel natural.",
      },
      {
        title: "Curious about the world",
        text: "Science, heritage and the environment, taught through projects children can see and touch.",
      },
      {
        title: "Trying everything",
        text: "Sport, music, art and clubs, so learners can find out what they enjoy.",
      },
    ],
    photo: {
      src: primary,
      alt: "Three girls leaning over a shared book in a colourful classroom",
      position: "60% 50%",
    },
  },
  {
    slug: "secondary-school",
    name: "Secondary School",
    range: "Forms 1 to 4",
    summary: "Deeper subjects, harder problems and the first real choices.",
    intro:
      "Secondary learners take on more demanding work and more responsibility. Teachers help them manage both, and begin to talk with them about where their strengths may lead.",
    focus: [
      {
        title: "Subject depth",
        text: "Specialist teaching across the sciences, humanities, languages, commerce and the arts.",
      },
      {
        title: "Independent study",
        text: "Planning, revising and asking for help early: habits that outlast any single exam.",
      },
      {
        title: "Leadership in practice",
        text: "Captains, mentors and club organisers, learning to lead by being trusted with something.",
      },
    ],
    photo: {
      src: secondary,
      alt: "Secondary students in white and navy uniforms comparing notes",
    },
  },
  {
    slug: "advanced-level",
    name: "Advanced Level",
    range: "Lower and Upper Sixth",
    summary:
      "Focused study and careful preparation for what comes after school.",
    intro:
      "The final two years are a bridge. Classes are focused, expectations are high and learners are treated as the young adults they are becoming.",
    focus: [
      {
        title: "Specialised study",
        text: "Fewer subjects, studied closely, with regular feedback and discussion.",
      },
      {
        title: "Next steps",
        text: "Guidance on university, training and work, started early enough to be useful.",
      },
      {
        title: "Setting the tone",
        text: "Sixth formers mentor younger learners and help shape the life of the school.",
      },
    ],
    photo: {
      src: advanced,
      alt: "A young man in glasses studying at a library desk",
      position: "45% 40%",
    },
  },
];
