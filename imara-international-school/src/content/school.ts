import { photos, type Photo } from "./photos";

/*
 * The school itself: its environments, spaces, materials, activities and
 * people. Imara is fictional, so all of this is demonstration content. Edit
 * it here and the pages follow.
 */

/* ---------------------------------------------- four connected environments */

export type Environment = { name: string; text: string; photo: Photo };

export const environments: Environment[] = [
  {
    name: "Learning environments",
    text: "Thoughtfully designed spaces that encourage concentration, exploration and intellectual curiosity.",
    photo: photos.libraryCurve,
  },
  {
    name: "Natural environments",
    text: "Outdoor spaces that connect learners to nature, sustainability and the world around them.",
    photo: photos.gardenCanopy,
  },
  {
    name: "Creative environments",
    text: "Places and experiences where learners can experiment, express themselves and discover new interests.",
    photo: photos.studioLight,
  },
  {
    name: "Community environments",
    text: "A welcoming culture that connects learners, educators, parents and the wider community.",
    photo: photos.seniors,
  },
];

/* ------------------------------------------------- the interactive school plan */

export type Room = {
  id: "learning" | "creativity" | "community" | "nature" | "character";
  name: string;
  text: string;
  opensOnto: string;
  photo: Photo;
};

export const rooms: Room[] = [
  {
    id: "learning",
    name: "Learning",
    text: "Good questions come first. Classrooms, library and laboratories are arranged so that an idea can be followed from one room into the next.",
    opensOnto:
      "Opens onto Creativity, where what has been learned is put to use.",
    photo: photos.libraryTall,
  },
  {
    id: "creativity",
    name: "Creativity",
    text: "Making is a way of thinking. Studios and stages give every learner somewhere to try, fail, adjust and try again.",
    opensOnto: "Opens onto Community, because work is made to be shared.",
    photo: photos.studioLight,
  },
  {
    id: "community",
    name: "Community",
    text: "Parents, educators, learners and neighbours meet in the same courtyards. Children learn who they are among people who know their name.",
    opensOnto: "Opens onto Nature, which the whole school looks after.",
    photo: photos.morningWalk,
  },
  {
    id: "nature",
    name: "Nature",
    text: "The garden is the largest room in the school. Weather, soil, trees and seasons are part of the timetable.",
    opensOnto: "Opens onto Learning, where observation becomes understanding.",
    photo: photos.steppingStones,
  },
  {
    id: "character",
    name: "Character",
    text: "At the centre is an open court that every other room looks into. Honesty, courage and care are practised here daily, by everyone.",
    opensOnto: "Opens onto everything.",
    photo: photos.kopje,
  },
];

/* ------------------------------------------------------------------- campus */

export type Space = { name: string; text: string; photo: Photo };

export const spaces: Record<
  | "courtyards"
  | "classrooms"
  | "library"
  | "labs"
  | "outdoor"
  | "studios"
  | "sport"
  | "assembly",
  Space
> = {
  courtyards: {
    name: "Landscaped courtyards",
    text: "Every building opens onto planting, shade and somewhere to sit.",
    photo: photos.campusFacade,
  },
  classrooms: {
    name: "Contemporary classrooms",
    text: "Timber, daylight and quiet.",
    photo: photos.classroomDesks,
  },
  library: {
    name: "Library and reading spaces",
    text: "Three levels of books around one set of reading steps.",
    photo: photos.libraryTall,
  },
  labs: {
    name: "Science and technology laboratories",
    text: "Benches for careful work and room for big experiments.",
    photo: photos.scienceBench,
  },
  outdoor: {
    name: "Outdoor learning areas",
    text: "Lessons move under thatch when the weather asks for it.",
    photo: photos.pavilion,
  },
  studios: {
    name: "Creative studios",
    text: "Soft south light, easels and permission to make a mess.",
    photo: photos.painter,
  },
  sport: {
    name: "Sports facilities",
    text: "Track, courts and open fields.",
    photo: photos.runners,
  },
  assembly: {
    name: "Assembly and community spaces",
    text: "A tall, bright hall for gathering, performance and debate.",
    photo: photos.galleryHall,
  },
};

/** The campus gallery, in viewing order. `shape` sets each frame. */
export const gallery: {
  photo: Photo;
  caption: string;
  shape: "wide" | "tall" | "square";
}[] = [
  {
    photo: photos.heroDusk,
    caption: "The main building at dusk",
    shape: "wide",
  },
  { photo: photos.entranceCourt, caption: "Entrance court", shape: "tall" },
  {
    photo: photos.veranda,
    caption: "The veranda and gravel court",
    shape: "tall",
  },
  {
    photo: photos.libraryCurve,
    caption: "Reading steps in the library",
    shape: "wide",
  },
  { photo: photos.stoneColumn, caption: "Stone meets timber", shape: "tall" },
  { photo: photos.lawn, caption: "The long lawn", shape: "wide" },
  { photo: photos.benchStone, caption: "A quiet bench", shape: "square" },
  { photo: photos.pavilion, caption: "The outdoor classroom", shape: "square" },
  { photo: photos.galleryHall, caption: "The upper hall", shape: "tall" },
  { photo: photos.studioLight, caption: "The painting studio", shape: "wide" },
  { photo: photos.timberWalk, caption: "The covered walk", shape: "tall" },
  {
    photo: photos.campusPillars,
    caption: "The garden building",
    shape: "tall",
  },
  { photo: photos.stoneWall, caption: "The stone room", shape: "square" },
  {
    photo: photos.steppingStones,
    caption: "The way to the garden",
    shape: "square",
  },
  {
    photo: photos.campusFacade,
    caption: "Classrooms across the lawn",
    shape: "wide",
  },
];

/* -------------------------------------------------- materials and sustainability */

export type Material = {
  name: string;
  programme: string;
  text: string;
  photo: Photo;
};

/** Concept programmes. None of these is a claim about an existing scheme. */
export const materials: Material[] = [
  {
    name: "Stone",
    programme: "Recycling",
    text: "What lasts, and what we choose to use again.",
    photo: photos.stoneIvy,
  },
  {
    name: "Timber",
    programme: "Outdoor classrooms",
    text: "Lessons held under a roof without walls.",
    photo: photos.timber,
  },
  {
    name: "Leaf",
    programme: "Gardens and tree planting",
    text: "Each year group plants a tree and looks after it.",
    photo: photos.leaf,
  },
  {
    name: "Soil",
    programme: "Agriculture and food awareness",
    text: "Maize, beans and greens, from seed to lunch table.",
    photo: photos.soilHands,
  },
  {
    name: "Water",
    programme: "Water conservation",
    text: "Reading the tank, mending the tap, planting for the dry months.",
    photo: photos.water,
  },
  {
    name: "Sunlight",
    programme: "Environmental clubs",
    text: "Learners measure, question and propose what changes next.",
    photo: photos.sunlight,
  },
];

/* ------------------------------------------------------------- student life */

export const experiences: {
  name: string;
  text: string;
  photo: Photo;
  shape: "wide" | "tall";
}[] = [
  {
    name: "Sport and athletics",
    text: "Late light, red earth, one more goal.",
    photo: photos.footballDusk,
    shape: "wide",
  },
  {
    name: "Art and design",
    text: "Looking closely, then drawing what is there.",
    photo: photos.artClass,
    shape: "tall",
  },
  {
    name: "Music and performance",
    text: "Drums heard across the lawn.",
    photo: photos.drummers,
    shape: "wide",
  },
  {
    name: "Science and innovation",
    text: "A machine that did not work yesterday.",
    photo: photos.robotics,
    shape: "wide",
  },
  {
    name: "Leadership",
    text: "Seniors who listen before they speak.",
    photo: photos.seniorPortrait,
    shape: "tall",
  },
  {
    name: "Clubs and societies",
    text: "Reading by the water, debating by the door.",
    photo: photos.readingWater,
    shape: "wide",
  },
  {
    name: "Community projects",
    text: "Work that stays useful after we leave.",
    photo: photos.planting,
    shape: "wide",
  },
];

/* ------------------------------------------------------------------- people */

export const community = [
  { name: "Educators", text: "who notice how each child learns" },
  { name: "School leadership", text: "with an open door" },
  { name: "Learners", text: "who are expected to ask" },
  { name: "Parents and guardians", text: "who are part of the day" },
  { name: "Alumni", text: "who come back to help" },
  { name: "The wider community", text: "on whose ground we stand" },
] as const;

/** Invented people, shown as examples. Replace with real staff, with consent. */
export const educators: {
  name: string;
  role: string;
  quote: string;
  photo: Photo;
}[] = [
  {
    name: "Ruva Chikore",
    role: "Head of school",
    quote: "I want to know what a child did today that surprised them.",
    photo: photos.portraitRuva,
  },
  {
    name: "Farai Dube",
    role: "Library and humanities",
    quote: "The right book at the right moment changes a whole term.",
    photo: photos.portraitFarai,
  },
  {
    name: "Sekai Moyo",
    role: "Mathematics",
    quote: "Show me where you got stuck. That is where we begin.",
    photo: photos.portraitSekai,
  },
  {
    name: "Tendai Ncube",
    role: "Garden and environment",
    quote: "You cannot rush a seedling, or a seven year old.",
    photo: photos.portraitTendai,
  },
];

/* ------------------------------------------------------------------- values */

export const values = [
  {
    name: "Academic excellence",
    text: "Careful, ambitious work, at a pace that lets understanding settle.",
  },
  {
    name: "Curiosity",
    text: "Questions are marked as highly as answers.",
  },
  {
    name: "Personal development",
    text: "Each learner is known well, and measured against their own yesterday.",
  },
  {
    name: "Creativity",
    text: "Time and space to make things that did not exist before.",
  },
  {
    name: "Leadership and character",
    text: "Responsibility given early, with someone close by.",
  },
  {
    name: "Environmental awareness",
    text: "Care for this ground, its water and its trees.",
  },
  {
    name: "Cultural identity",
    text: "Our languages, music and histories are part of every subject.",
  },
  {
    name: "Belonging",
    text: "No child eats lunch alone unless they want to.",
  },
  {
    name: "A global future",
    text: "Confident at home, and ready for anywhere.",
  },
] as const;
