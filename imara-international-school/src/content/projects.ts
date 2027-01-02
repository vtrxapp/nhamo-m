import { photos, type Photo } from "./photos";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  learn: string[];
  photo: Photo;
  second: Photo;
};

/** Fictional projects that show how the school could tell these stories. */
export const projects: Project[] = [
  {
    slug: "innovation-lab",
    title: "The Innovation Lab",
    category: "Science and technology",
    summary:
      "A workshop where learners build working answers to small, real problems.",
    body: [
      "Each group begins with something that does not work well: a gate that will not stay shut, a tank that nobody remembers to check, a bag that is too heavy. They watch it for a week before they are allowed to fix it.",
      "Then they sketch, build, test and start again. Teachers help with tools and safety, and keep their opinions about the design to themselves until they are asked.",
      "At the end of term, each team presents the thing they made and the version that failed most usefully.",
    ],
    learn: [
      "Design and prototyping",
      "Electronics and measurement",
      "Explaining a decision",
    ],
    photo: photos.robotics,
    second: photos.scienceBench,
  },
  {
    slug: "community-garden",
    title: "The Community Garden",
    category: "Environment",
    summary:
      "Beds of maize, beans and greens, shared between classes and families.",
    body: [
      "Every class looks after one bed for a year. They choose what to plant, keep a diary of rain and growth, and learn from the grandparents who come on Saturdays.",
      "The garden feeds other subjects too. Mathematics measures it, science studies its soil, and art returns to it in every season.",
      "What is harvested is cooked and eaten together, which is the lesson most learners remember.",
    ],
    learn: [
      "Growing food",
      "Soil, water and seasons",
      "Sharing work and harvest",
    ],
    photo: photos.soilHands,
    second: photos.gardenCanopy,
  },
  {
    slug: "annual-arts-showcase",
    title: "The Annual Arts Showcase",
    category: "Arts and performance",
    summary:
      "One evening when the courtyards become galleries and the lawn becomes a stage.",
    body: [
      "Painting hangs along the covered walk. Music moves from one courtyard to the next. Families walk through the school in the cool of the evening and meet the work where it was made.",
      "Learners run the evening themselves, from lighting to programme notes. The youngest perform first, while it is still light.",
      "Drumming, dance and song from across Zimbabwe sit beside new work by learners, as parts of one evening.",
    ],
    learn: [
      "Rehearsal and performance",
      "Curating an exhibition",
      "Running a live event",
    ],
    photo: photos.dance,
    second: photos.drummers,
  },
  {
    slug: "young-leaders",
    title: "The Young Leaders Programme",
    category: "Leadership",
    summary:
      "Seniors take on a real responsibility, and learn to hand it over well.",
    body: [
      "Each senior chooses a part of school life to look after: a reading group, a sports team, a younger class, a courtyard. They meet a mentor every fortnight to talk about what is hard.",
      "The programme values quiet leadership as much as confident speech. Listening, keeping a promise and admitting a mistake are all discussed openly.",
      "In the final term they train the person who comes after them. That handover is the last piece of assessed work.",
    ],
    learn: [
      "Responsibility",
      "Listening and mediation",
      "Planning and handover",
    ],
    photo: photos.seniors,
    second: photos.seniorPortrait,
  },
  {
    slug: "sports-festival",
    title: "The Inter-School Sports Festival",
    category: "Sport",
    summary:
      "A long day of athletics, football and netball with neighbouring schools.",
    body: [
      "Teams arrive early, while the track is still cool. Events are mixed so that learners spend the day with people they have not met before.",
      "There is competition, and it is taken seriously. There is also a shared lunch, a relay drawn from mixed schools and a prize for the best supporter.",
      "Learners who prefer not to compete officiate, report, photograph and keep the day running on time.",
    ],
    learn: ["Teamwork", "Training and recovery", "Hosting guests"],
    photo: photos.runners,
    second: photos.footballDusk,
  },
  {
    slug: "environmental-learning",
    title: "The Environmental Learning Project",
    category: "Environment",
    summary:
      "A year of fieldwork on one landscape: its granite, grasses, water and birds.",
    body: [
      "A group of learners adopts one piece of country and returns to it once a month. They draw it, map it, record its birds and measure its stream.",
      "The granite is the constant. Around it everything changes, and by the third visit most learners have stopped asking what they are supposed to be looking for.",
      "The year ends with a field guide, written and illustrated by the group, for whoever walks there next.",
    ],
    learn: ["Observation and field notes", "Mapping", "Conservation"],
    photo: photos.kopje,
    second: photos.sunriseMasvingo,
  },
];
