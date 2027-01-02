import { activities, admissionsSteps, campusSpaces } from "./home";
import { site, whatsappLink } from "./site";
import { stages } from "./stages";

/**
 * The chat assistant. It matches keywords to the answers below. There is no AI
 * service behind it, so it costs nothing to run, sends nothing anywhere and can
 * only say what is written here.
 *
 * To teach it something, add a topic. `keywords` are whole words or phrases.
 */
export type Answer = {
  text: string;
  list?: readonly string[];
  links?: readonly { label: string; href: string }[];
};

type Topic = { question: string; keywords: string[]; answer: Answer };

const enquire = { label: "Start an enquiry", href: "/#enquiry" };
const visit = { label: "Book a school visit", href: "/#visit" };
const whatsapp = { label: "Ask on WhatsApp", href: whatsappLink() };

/** For things a real school would decide. Never invent these. */
const undecided = (subject: string): Answer => ({
  text: `${subject} This is a concept website for a fictional school, so I have no real details to give. A working school would publish them here.`,
  links: [whatsapp, enquire],
});

const topics = {
  apply: {
    question: "How do I apply?",
    keywords: [
      "apply",
      "application",
      "admission",
      "admissions",
      "enrol",
      "enroll",
      "enrolment",
      "register",
      "registration",
      "join",
      "process",
      "steps",
      "place",
      "places",
      "vacancy",
      "vacancies",
      "documents",
    ],
    answer: {
      text: "Applying takes five steps, and the first is a short enquiry.",
      list: admissionsSteps.map((step) => step.title),
      links: [enquire, visit],
    },
  },
  visit: {
    question: "Can we visit?",
    keywords: [
      "visit",
      "visits",
      "tour",
      "open day",
      "see the school",
      "come and see",
      "look around",
      "appointment",
    ],
    answer: {
      text: "Yes, please do. Walk the campus, meet teachers and ask anything. Tell us when suits you and choose “Book a school visit” on the form.",
      links: [visit],
    },
  },
  stages: {
    question: "Which classes do you offer?",
    keywords: [
      "classes",
      "class",
      "stages",
      "stage",
      "levels",
      "grades",
      "forms",
      "programme",
      "programmes",
      "academics",
      "subjects",
      "years old",
      "year old",
      "age",
      "ages",
      "how old",
    ],
    answer: {
      text: "Mavuno has four stages, from early childhood to Advanced Level. The ages and grades are placeholders for a school to edit.",
      list: stages.map((stage) => `${stage.name}: ${stage.range}`),
      links: [{ label: "See academics", href: "/#academics" }],
    },
  },
  fees: {
    question: "What are the fees?",
    keywords: [
      "fee",
      "fees",
      "cost",
      "costs",
      "price",
      "prices",
      "how much",
      "pay",
      "payment",
      "payments",
      "tuition",
      "usd",
      "zig",
      "ecocash",
      "deposit",
      "scholarship",
      "scholarships",
      "bursary",
      "bursaries",
    ],
    answer: undecided("Fees have not been set."),
  },
  location: {
    question: "Where are you?",
    keywords: [
      "where",
      "location",
      "located",
      "address",
      "directions",
      "map",
      "harare",
      "find you",
    ],
    answer: {
      text: `Mavuno is imagined in ${site.location}. There is no campus address yet, because the school is fictional.`,
      links: [{ label: "See contact details", href: "/#contact" }],
    },
  },
  contact: {
    question: "How do I reach you?",
    keywords: [
      "contact",
      "phone",
      "telephone",
      "call",
      "email",
      "whatsapp",
      "number",
      "talk",
      "speak",
      "human",
      "person",
      "someone",
      "reach",
    ],
    answer: {
      text: "WhatsApp is the quickest way to reach a person. You can also send an enquiry from this site.",
      links: [whatsapp, enquire],
    },
  },
  life: {
    question: "What happens outside class?",
    keywords: [
      "sport",
      "sports",
      "soccer",
      "football",
      "rugby",
      "cricket",
      "netball",
      "athletics",
      "swimming",
      "music",
      "drama",
      "choir",
      "art",
      "arts",
      "club",
      "clubs",
      "debate",
      "chess",
      "coding",
      "activities",
      "extracurricular",
      "outside class",
    ],
    answer: {
      text: "Plenty. Learning carries on well past the last bell:",
      list: activities.map((activity) => activity.name),
      links: [{ label: "See life at Mavuno", href: "/#student-life" }],
    },
  },
  campus: {
    question: "What is the campus like?",
    keywords: [
      "campus",
      "facility",
      "facilities",
      "library",
      "lab",
      "labs",
      "laboratory",
      "laboratories",
      "classroom",
      "classrooms",
      "hall",
      "grounds",
      "buildings",
    ],
    answer: {
      text: "These are the spaces shown on the site. They are concept photographs, not real Mavuno facilities.",
      list: campusSpaces.map((space) => space.name),
      links: [{ label: "Look around the campus", href: "/#campus" }],
    },
  },
  boarding: {
    question: "Do you have boarding?",
    keywords: ["boarding", "boarder", "boarders", "hostel", "dormitory"],
    answer: undecided("Boarding has not been decided."),
  },
  transport: {
    question: "Is there school transport?",
    keywords: ["transport", "bus", "buses", "kombi", "pick up", "drop off"],
    answer: undecided("School transport has not been decided."),
  },
  uniform: {
    question: "What is the uniform?",
    keywords: ["uniform", "uniforms", "blazer", "dress code"],
    answer: undecided("The uniform has not been decided."),
  },
  results: {
    question: "Which exams do learners write?",
    keywords: [
      "zimsec",
      "cambridge",
      "exam",
      "exams",
      "examination",
      "examinations",
      "curriculum",
      "syllabus",
      "results",
      "pass rate",
      "accredited",
      "accreditation",
    ],
    answer: undecided(
      "The curriculum and exam board have not been chosen, and the figures on the home page are demonstration numbers.",
    ),
  },
  dates: {
    question: "When does term start?",
    keywords: [
      "term",
      "terms",
      "calendar",
      "holiday",
      "holidays",
      "opening hours",
      "hours",
      "what time",
      "deadline",
      "closing date",
    ],
    answer: undecided("Term dates and school hours have not been set."),
  },
  news: {
    question: "What is happening at school?",
    keywords: ["news", "event", "events", "happening", "sports day"],
    answer: {
      text: "The news section has six sample articles, from sports day to the admissions open day.",
      links: [{ label: "Read the news", href: "/#news" }],
    },
  },
} satisfies Record<string, Topic>;

const stageKeywords: Record<string, string[]> = {
  "early-childhood-development": [
    "ecd",
    "early childhood",
    "preschool",
    "pre school",
    "nursery",
    "creche",
    "kindergarten",
    "toddler",
    "3 years old",
    "4 years old",
    "5 years old",
    "3 year old",
    "4 year old",
    "5 year old",
  ],
  "primary-school": ["primary", "primary school", "grade", "junior school"],
  "secondary-school": [
    "secondary",
    "secondary school",
    "high school",
    "form",
    "o level",
    "ordinary level",
  ],
  "advanced-level": [
    "a level",
    "a levels",
    "advanced level",
    "sixth form",
    "lower sixth",
    "upper sixth",
    "form 5",
    "form 6",
  ],
};

const allTopics: Topic[] = [
  ...Object.values(topics),
  ...stages.map((stage) => ({
    question: `Tell me about ${stage.name}`,
    keywords: stageKeywords[stage.slug] ?? [],
    answer: {
      text: `${stage.name} (${stage.range}, placeholder). ${stage.intro}`,
      links: [
        { label: "Read more", href: `/academics/${stage.slug}` },
        enquire,
      ],
    },
  })),
];

export const greeting: Answer = {
  text: `Hello, and welcome to ${site.name}. Ask me about admissions, classes or visiting, or pick a question.`,
};

/** Offered as buttons. Order matters: the first few show at the start. */
export const suggestions = [
  topics.apply,
  topics.stages,
  topics.fees,
  topics.visit,
  topics.life,
  topics.location,
  topics.contact,
].map((topic) => topic.question);

const clean = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()} `;

const has = (message: string, phrases: string[]) =>
  phrases.some((phrase) => message.includes(` ${phrase} `));

export function reply(input: string): Answer {
  const message = clean(input);

  const exact = allTopics.find((topic) => clean(topic.question) === message);
  if (exact) return exact.answer;

  let best: Topic | null = null;
  let bestScore = 0;
  for (const topic of allTopics) {
    // Longer phrases are more specific, so "form 5" beats "form".
    const score = topic.keywords.reduce(
      (sum, word) =>
        message.includes(` ${word} `) ? sum + word.split(" ").length ** 2 : sum,
      0,
    );
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  if (best) return best.answer;

  if (has(message, ["thanks", "thank you", "tatenda", "maita", "siyabonga"])) {
    return { text: "You are welcome. I am here if anything else comes up." };
  }
  if (
    has(message, [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "mhoro",
      "mhoroi",
      "makadii",
      "makadini",
      "sawubona",
      "salibonani",
    ])
  ) {
    return { text: "Hello. What would you like to know about the school?" };
  }

  return {
    text: "I do not have an answer for that one. You can ask the same question on WhatsApp, or try one of these.",
    links: [
      {
        label: "Ask on WhatsApp",
        href: whatsappLink(`Hello ${site.name}, I have a question: ${input}`),
      },
    ],
  };
}
