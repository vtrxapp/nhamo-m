import type { StaticImageData } from "next/image";

import heroLawn from "@/assets/photos/hero-lawn.jpg";
import heroLaughter from "@/assets/photos/hero-laughter.jpg";
import heroRace from "@/assets/photos/hero-race.jpg";
import lifeSport from "@/assets/photos/life-sport.jpg";
import lifeMusic from "@/assets/photos/life-music.jpg";
import lifeScience from "@/assets/photos/life-science.jpg";
import lifeClubs from "@/assets/photos/life-clubs.jpg";
import lifeArts from "@/assets/photos/life-arts.jpg";
import lifeCommunity from "@/assets/photos/life-community.jpg";
import campusClassroom from "@/assets/photos/campus-classroom.jpg";
import campusLab from "@/assets/photos/campus-lab.jpg";
import campusLibrary from "@/assets/photos/campus-library.jpg";
import campusSport from "@/assets/photos/campus-sport.jpg";
import campusAssembly from "@/assets/photos/campus-assembly.jpg";
import campusOutdoor from "@/assets/photos/campus-outdoor.jpg";
import campusCommon from "@/assets/photos/campus-common.jpg";
import communityLearners from "@/assets/photos/community-learners.jpg";
import communityTeachers from "@/assets/photos/community-teachers.jpg";
import communityParents from "@/assets/photos/community-parents.jpg";
import communityAlumni from "@/assets/photos/community-alumni.jpg";
import communityWider from "@/assets/photos/community-wider.jpg";
import studentTinashe from "@/assets/photos/student-tinashe.jpg";
import studentRudo from "@/assets/photos/student-rudo.jpg";
import studentChiedza from "@/assets/photos/student-chiedza.jpg";
import studentTawanda from "@/assets/photos/student-tawanda.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position, for crops that need steering. */
  position?: string;
};

/**
 * `frame` extends the photograph above the top of the hero, which lifts the
 * faces clear of the headline.
 */
export const heroScenes: (Photo & { label: string; frame?: string })[] = [
  {
    label: "Belong",
    src: heroLawn,
    alt: "Four students in white and khaki uniforms talking on the lawn beside a colonnaded school building",
    position: "62% 100%",
    frame: "-top-[46%] lg:-top-[24%]",
  },
  {
    label: "Learn",
    src: heroLaughter,
    alt: "Students in white shirts laughing together in a busy classroom",
    position: "56% 50%",
    frame: "-top-[40%] lg:-top-[24%]",
  },
  {
    label: "Strive",
    src: heroRace,
    alt: "Two sprinters driving out of the bend on an athletics track, with spectators in the stand behind them",
    position: "50% 40%",
  },
];

/**
 * DEMONSTRATION FIGURES. None of these describe a real school.
 * `value` is the part that counts up; `prefix` and `suffix` stay still.
 */
export const stats = [
  {
    prefix: "",
    value: 98,
    suffix: "%",
    label: "Examination success rate",
    note: "Demonstration figure",
  },
  {
    prefix: "1:",
    value: 15,
    suffix: "",
    label: "Teacher-to-learner ratio",
    note: "Illustrative figure",
  },
  {
    prefix: "",
    value: 12,
    suffix: "+",
    label: "Extracurricular activities",
    note: "Demonstration figure",
  },
  {
    prefix: "",
    // Matches the four programmes in stages.ts. Keep the two in step.
    value: 4,
    suffix: "",
    label: "Educational stages",
    note: "Illustrative figure",
  },
];

export const activities: (Photo & { name: string; text: string })[] = [
  {
    name: "Sport and Athletics",
    text: "Training, teamwork and the nerve to line up at the start.",
    src: lifeSport,
    alt: "A sprinter in a numbered vest running in front of a full stand",
    position: "50% 35%",
  },
  {
    name: "Music and Performing Arts",
    text: "From first notes to the school stage.",
    src: lifeMusic,
    alt: "A young man concentrating as he plays the violin",
    position: "50% 25%",
  },
  {
    name: "Science and Technology",
    text: "Questions tested by hand.",
    src: lifeScience,
    alt: "A student in a lab coat and safety glasses setting up a flask",
    position: "50% 30%",
  },
  {
    name: "Clubs and Societies",
    text: "Coding, debate, chess and whatever learners start next.",
    src: lifeClubs,
    alt: "Two pupils working together at a laptop on a wooden desk",
  },
  {
    name: "Arts and Creativity",
    text: "Time and room to make things.",
    src: lifeArts,
    alt: "A student painting at an easel beside a bright window",
    position: "60% 40%",
  },
  {
    name: "Community Engagement",
    text: "Work that leaves something behind.",
    src: lifeCommunity,
    alt: "A hand pressing soil around a newly planted seedling",
  },
];

export const campusSpaces: (Photo & { name: string; text: string })[] = [
  {
    name: "Library",
    text: "Long tables, full shelves and enough quiet to finish a chapter.",
    src: campusLibrary,
    alt: "A long wooden reading table in front of full bookshelves",
  },
  {
    name: "Classrooms",
    text: "Bright rooms arranged so that every learner can see and be seen.",
    src: campusClassroom,
    alt: "Rows of desks facing a green chalkboard in a sunlit classroom",
    position: "50% 62%",
  },
  {
    name: "Science laboratories",
    text: "Space to measure, test, get it wrong and try again.",
    src: campusLab,
    alt: "Students working with physics apparatus in a laboratory",
  },
  {
    name: "Sports facilities",
    text: "Track and field for the serious runner and the first-timer.",
    src: campusSport,
    alt: "Runners rounding the bend of a red athletics track",
    position: "50% 62%",
  },
  {
    name: "Assembly hall",
    text: "Where the whole school meets, listens and celebrates.",
    src: campusAssembly,
    alt: "A speaker addressing students in khaki uniforms in a school hall",
  },
  {
    name: "Outdoor learning",
    text: "Lessons move under the trees when the weather asks for it.",
    src: campusOutdoor,
    alt: "A teacher leading a lesson for seated pupils beneath tall trees",
    position: "50% 68%",
  },
  {
    name: "Common areas",
    text: "Places to sit down with friends between lessons.",
    src: campusCommon,
    alt: "Students working at round tables in a shared study area",
    position: "50% 60%",
  },
];

export const community: (Photo & { name: string; text: string })[] = [
  {
    name: "Learners",
    text: "Older pupils look out for younger ones, and friendships cross year groups.",
    src: communityLearners,
    alt: "Pupils in blue shirts posing and laughing together under a shelter",
    position: "50% 30%",
  },
  {
    name: "Teachers",
    text: "Adults who know each learner by name, and notice when something changes.",
    src: communityTeachers,
    alt: "A teacher standing with three students in white and khaki uniforms in a garden",
  },
  {
    name: "Parents and guardians",
    text: "Partners in the work, kept informed and welcome on campus.",
    src: communityParents,
    alt: "A mother hugging her laughing daughter outdoors",
    position: "50% 30%",
  },
  {
    name: "Alumni",
    text: "Former learners who come back to advise, encourage and open doors.",
    src: communityAlumni,
    alt: "Two young men in formal dress on a graduation day",
    position: "50% 40%",
  },
  {
    name: "The wider community",
    text: "Neighbours, artists and elders who bring culture and experience to school.",
    src: communityWider,
    alt: "A drummer playing among a crowd at a cultural gathering",
  },
];

export const partnership = [
  {
    title: "Parental involvement",
    text: "Children do better when home and school speak to each other. We want regular conversations, not one meeting a term.",
  },
  {
    title: "Mentorship",
    text: "Every learner should have an older student or adult to turn to, for schoolwork and for everything around it.",
  },
  {
    title: "Community development",
    text: "Service is part of learning. Projects are chosen with our neighbours, so the work is useful to them.",
  },
];

/** FICTIONAL PROFILES. Names, stories and interests are invented. */
export const students: (Photo & {
  name: string;
  stage: string;
  story: string;
  interest: string;
})[] = [
  {
    name: "Tinashe",
    stage: "Primary School",
    story:
      "Tinashe asks why until somebody runs out of answers. His class now keeps a wall of questions, and half of them are his.",
    interest: "Wants to know how bridges stay up",
    src: studentTinashe,
    alt: "Portrait of a smiling boy in a white shirt and tie",
    position: "50% 30%",
  },
  {
    name: "Rudo",
    stage: "Secondary School",
    story:
      "Rudo joined the debate club to get over her nerves. She still gets them. She has learned to speak anyway.",
    interest: "Hopes to study law",
    src: studentRudo,
    alt: "Portrait of a girl in a beret, white collar and striped tie",
    position: "50% 25%",
  },
  {
    name: "Tawanda",
    stage: "Primary School",
    story:
      "Tawanda is happiest outdoors. He looks after the class vegetable bed and reports on it, in detail, every Monday.",
    interest: "Growing things, and football",
    src: studentTawanda,
    alt: "Portrait of a smiling boy sitting with his classmates",
    position: "50% 50%",
  },
  {
    name: "Chiedza",
    stage: "Advanced Level",
    story:
      "Chiedza balances three sciences with a place in the choir. She says one keeps her careful and the other keeps her calm.",
    interest: "Aims to become an engineer",
    src: studentChiedza,
    alt: "A student in a pinafore and white shirt standing on the school lawn",
    position: "50% 75%",
  },
];

export const admissionsSteps = [
  {
    title: "Make an enquiry",
    text: "Tell us about your child and the year you have in mind.",
  },
  {
    title: "Arrange a school visit",
    text: "Walk the campus, meet teachers and ask anything.",
  },
  {
    title: "Submit an application",
    text: "Complete the form and share the documents we ask for.",
  },
  {
    title: "Meet the admissions team",
    text: "A relaxed conversation with you and your child.",
  },
  {
    title: "Receive an admissions decision",
    text: "We write to you with the outcome and what happens next.",
  },
];

/** Years offered in the enquiry form. */
export const entryYears = ["2027", "2028", "2029", "2030"];
