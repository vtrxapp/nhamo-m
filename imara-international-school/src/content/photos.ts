import type { StaticImageData } from "next/image";
import artClass from "@/assets/photos/art-class.jpg";
import benchStone from "@/assets/photos/bench-stone.jpg";
import campusFacade from "@/assets/photos/campus-facade.jpg";
import campusPillars from "@/assets/photos/campus-pillars.jpg";
import classroomDesks from "@/assets/photos/classroom-desks.jpg";
import dance from "@/assets/photos/dance.jpg";
import drummers from "@/assets/photos/drummers.jpg";
import earlyYears from "@/assets/photos/early-years.jpg";
import entranceCourt from "@/assets/photos/entrance-court.jpg";
import footballDusk from "@/assets/photos/football-dusk.jpg";
import galleryHall from "@/assets/photos/gallery-hall.jpg";
import gardenCanopy from "@/assets/photos/garden-canopy.jpg";
import heroDusk from "@/assets/photos/hero-dusk.jpg";
import heroDuskTall from "@/assets/photos/hero-dusk-tall.jpg";
import kopje from "@/assets/photos/kopje.jpg";
import lawn from "@/assets/photos/lawn.jpg";
import leaf from "@/assets/photos/leaf.jpg";
import learnerSmile from "@/assets/photos/learner-smile.jpg";
import libraryCurve from "@/assets/photos/library-curve.jpg";
import libraryTall from "@/assets/photos/library-tall.jpg";
import morningWalk from "@/assets/photos/morning-walk.jpg";
import painter from "@/assets/photos/painter.jpg";
import pathEvening from "@/assets/photos/path-evening.jpg";
import pavilion from "@/assets/photos/pavilion.jpg";
import planting from "@/assets/photos/planting.jpg";
import portraitFarai from "@/assets/photos/portrait-farai.jpg";
import portraitRuva from "@/assets/photos/portrait-ruva.jpg";
import portraitSekai from "@/assets/photos/portrait-sekai.jpg";
import portraitTendai from "@/assets/photos/portrait-tendai.jpg";
import primaryDesk from "@/assets/photos/primary-desk.jpg";
import readingWater from "@/assets/photos/reading-water.jpg";
import robotics from "@/assets/photos/robotics.jpg";
import runners from "@/assets/photos/runners.jpg";
import scholarGlobe from "@/assets/photos/scholar-globe.jpg";
import scienceBench from "@/assets/photos/science-bench.jpg";
import secondary from "@/assets/photos/secondary.jpg";
import seniorPortrait from "@/assets/photos/senior-portrait.jpg";
import seniors from "@/assets/photos/seniors.jpg";
import soilHands from "@/assets/photos/soil-hands.jpg";
import steppingStones from "@/assets/photos/stepping-stones.jpg";
import stoneColumn from "@/assets/photos/stone-column.jpg";
import stoneIvy from "@/assets/photos/stone-ivy.jpg";
import stoneWall from "@/assets/photos/stone-wall.jpg";
import studioLight from "@/assets/photos/studio-light.jpg";
import sunlight from "@/assets/photos/sunlight.jpg";
import sunriseMasvingo from "@/assets/photos/sunrise-masvingo.jpg";
import teacherDesk from "@/assets/photos/teacher-desk.jpg";
import terrace from "@/assets/photos/terrace.jpg";
import timber from "@/assets/photos/timber.jpg";
import timberDoor from "@/assets/photos/timber-door.jpg";
import timberWalk from "@/assets/photos/timber-walk.jpg";
import veranda from "@/assets/photos/veranda.jpg";
import walkToSchool from "@/assets/photos/walk-to-school.jpg";
import water from "@/assets/photos/water.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position: the part to keep when the frame crops. */
  focus?: string;
};

/**
 * Every photograph on the site, by name. To use the school's own pictures,
 * replace the file in src/assets/photos and update its description here.
 */
export const photos = {
  artClass: {
    src: artClass,
    alt: "A boy pausing to think in front of his easel in an art class",
    focus: "45% 50%",
  },
  benchStone: {
    src: benchStone,
    alt: "A timber bench against a stone wall, in dappled light",
  },
  campusFacade: {
    src: campusFacade,
    alt: "A timber and stone school building seen across an open lawn",
  },
  campusPillars: {
    src: campusPillars,
    alt: "Two tall stone piers framing the glass entrance of a garden building",
  },
  classroomDesks: {
    src: classroomDesks,
    alt: "Timber desks and stools beside a tall classroom window",
  },
  dance: {
    src: dance,
    alt: "A young dancer performing outdoors with arms outstretched",
    focus: "50% 30%",
  },
  drummers: {
    src: drummers,
    alt: "A line of young drummers performing outside a brick building",
    focus: "60% 50%",
  },
  earlyYears: {
    src: earlyYears,
    alt: "Two small children in blue checked uniforms leaning on a desk together",
    focus: "50% 30%",
  },
  entranceCourt: {
    src: entranceCourt,
    alt: "The main entrance, with a tall timber door, white stone piers and a planted path",
  },
  footballDusk: {
    src: footballDusk,
    alt: "Young people playing football on red earth in late golden light",
    focus: "45% 50%",
  },
  galleryHall: {
    src: galleryHall,
    alt: "A bright upper hall with a timber ceiling, looking down over a double-height space",
  },
  gardenCanopy: {
    src: gardenCanopy,
    alt: "A garden terrace seen through the leaves of an old tree",
  },
  heroDusk: {
    src: heroDusk,
    alt: "The school at dusk: tall stone columns and warm, lamplit windows among garden trees",
    focus: "45% 50%",
  },
  heroDuskTall: {
    src: heroDuskTall,
    alt: "Stone columns and lamplit windows at the school entrance at dusk",
  },
  kopje: {
    src: kopje,
    alt: "Balancing granite boulders in warm light, high above a wooded valley",
    focus: "62% 50%",
  },
  lawn: {
    src: lawn,
    alt: "A wide lawn with a timber pergola, edged by trees",
    focus: "40% 60%",
  },
  leaf: { src: leaf, alt: "Rain on a dark green leaf" },
  learnerSmile: {
    src: learnerSmile,
    alt: "A pupil with a school bag smiling over her shoulder, with classmates behind her",
    focus: "60% 35%",
  },
  libraryCurve: {
    src: libraryCurve,
    alt: "A timber library with curved reading steps and lit shelves on three levels",
  },
  libraryTall: {
    src: libraryTall,
    alt: "Timber library shelves rising over two floors, with an open stair",
  },
  morningWalk: {
    src: morningWalk,
    alt: "Two girls walking arm in arm across a field, ahead of their classmates",
    focus: "60% 35%",
  },
  painter: {
    src: painter,
    alt: "A student drawing at an easel, looking up",
    focus: "75% 30%",
  },
  pathEvening: {
    src: pathEvening,
    alt: "Evening light on a timber screen at the end of a planted path",
  },
  pavilion: {
    src: pavilion,
    alt: "A round thatched pavilion in a garden, used for lessons outdoors",
  },
  planting: {
    src: planting,
    alt: "A woman bending to plant a seedling in red soil",
    focus: "40% 50%",
  },
  portraitFarai: {
    src: portraitFarai,
    alt: "A man in glasses and a pale blue jumper, smiling in a library",
    focus: "50% 25%",
  },
  portraitRuva: {
    src: portraitRuva,
    alt: "A woman in a dark green dress with her arms folded",
    focus: "50% 30%",
  },
  portraitSekai: {
    src: portraitSekai,
    alt: "A woman in a grey blazer standing beside a desk in a classroom",
    focus: "50% 20%",
  },
  portraitTendai: {
    src: portraitTendai,
    alt: "A man laughing and raising a hand in front of a green hedge",
    focus: "50% 25%",
  },
  primaryDesk: {
    src: primaryDesk,
    alt: "A girl looking up in thought over an open exercise book",
    focus: "45% 35%",
  },
  readingWater: {
    src: readingWater,
    alt: "A student reading on a grassy bank beside the water",
    focus: "70% 40%",
  },
  robotics: {
    src: robotics,
    alt: "Two students in safety glasses adjusting a small machine",
    focus: "35% 50%",
  },
  runners: {
    src: runners,
    alt: "Two runners jogging side by side on a red clay track",
    focus: "60% 30%",
  },
  scholarGlobe: {
    src: scholarGlobe,
    alt: "A student writing at a bright desk beside an old globe",
    focus: "40% 40%",
  },
  scienceBench: {
    src: scienceBench,
    alt: "A student in goggles and gloves working with laboratory glassware",
    focus: "65% 40%",
  },
  secondary: {
    src: secondary,
    alt: "Secondary students in white shirts and backpacks, listening together",
    focus: "60% 40%",
  },
  seniorPortrait: {
    src: seniorPortrait,
    alt: "A senior student with long braids, in a white shirt and red tie",
    focus: "50% 25%",
  },
  seniors: {
    src: seniors,
    alt: "Five senior students in white shirts standing together outdoors",
    focus: "50% 35%",
  },
  soilHands: {
    src: soilHands,
    alt: "Two hands pressing soil around a young plant",
  },
  steppingStones: {
    src: steppingStones,
    alt: "Stepping stones crossing a shaded lawn",
  },
  stoneColumn: {
    src: stoneColumn,
    alt: "A rough stone column meeting a timber ceiling",
  },
  stoneIvy: {
    src: stoneIvy,
    alt: "A dry stone wall with a climbing plant growing over it",
  },
  stoneWall: {
    src: stoneWall,
    alt: "A pale stone garden room under a low timber roof",
  },
  studioLight: {
    src: studioLight,
    alt: "A young woman painting at an easel in a sunlit studio",
    focus: "35% 50%",
  },
  sunlight: {
    src: sunlight,
    alt: "The shadow of a palm leaf on a warm plaster wall",
  },
  sunriseMasvingo: {
    src: sunriseMasvingo,
    alt: "Acacia trees in silhouette against a sunrise in Masvingo, Zimbabwe",
    focus: "50% 60%",
  },
  teacherDesk: {
    src: teacherDesk,
    alt: "A teacher leaning in to help two pupils with their work",
    focus: "45% 22%",
  },
  terrace: {
    src: terrace,
    alt: "A garden path leading to timber steps and a pergola casting striped shade",
  },
  timber: { src: timber, alt: "Weathered timber boards with leaves in front" },
  timberDoor: {
    src: timberDoor,
    alt: "A tall timber door between white stone piers, with stepping stones across the lawn",
  },
  timberWalk: { src: timberWalk, alt: "A timber walkway under a reed roof" },
  veranda: {
    src: veranda,
    alt: "A timber veranda with a reed roof, open to a shaded gravel courtyard",
  },
  walkToSchool: {
    src: walkToSchool,
    alt: "A boy in a pale blue uniform walking under a tree with his backpack",
    focus: "45% 60%",
  },
  water: { src: water, alt: "Rings spreading from a single drop of water" },
} satisfies Record<string, Photo>;
