import { photos, type Photo } from "./photos";

export const categories = [
  "Learning",
  "Student Life",
  "Community",
  "Events",
  "Innovation",
  "Environment",
] as const;

export type Article = {
  slug: string;
  title: string;
  category: (typeof categories)[number];
  excerpt: string;
  minutes: number;
  body: string[];
  quote: string;
  photo: Photo;
};

/** Sample writing for demonstration. Replace with the school's own stories. */
export const articles: Article[] = [
  {
    slug: "why-learning-environments-matter",
    title: "Why Learning Environments Matter",
    category: "Learning",
    excerpt:
      "A room tells a child what is expected of them long before a teacher speaks.",
    minutes: 4,
    body: [
      "Walk into a room with one high window and rows of desks facing the front, and you know at once what you are meant to do. Sit, face forward, wait. Walk into a room with low shelves, a long table and a door open to the garden, and the message changes.",
      "Children read rooms quickly. They notice whether the good pencils are within reach, whether there is anywhere quiet, whether their work is on the wall or only the best work is. None of this is on the timetable, and all of it teaches.",
      "This is why we begin with light and sound. A classroom that is bright without glare, and calm without silence, leaves more attention for the work itself. Timber softens noise. Stone keeps a room cool in October. A deep veranda gives a class somewhere to go when the lesson needs more space than four walls.",
      "It is also why the spaces between rooms are generous. Much of what matters in a school day happens on the way to somewhere else, in a doorway or on a step, with a friend or an adult who has a minute to spare.",
      "A good building will never replace a good teacher. What it can do is stay out of the way, and now and then open a door at the right moment.",
    ],
    quote:
      "Much of what matters in a school day happens on the way to somewhere else.",
    photo: photos.veranda,
  },
  {
    slug: "the-importance-of-creativity",
    title: "The Importance of Creativity in Education",
    category: "Innovation",
    excerpt:
      "Making something new is hard, useful work. Children deserve time to practise it.",
    minutes: 3,
    body: [
      "Creativity is often treated as a gift that some children have. Watch a class over a year and it looks far more like a muscle. It grows with use, and it weakens when every task has one right answer.",
      "In the studio, learners meet a kind of problem that other subjects seldom offer. Nobody can tell them whether the drawing is finished. They have to decide, and then defend the decision.",
      "That habit travels. The learner who has reworked a clay pot four times is less afraid of a difficult proof. The one who has written a song knows that the first version is only a way of reaching the second.",
      "So we protect the time. Art, music, design and performance are part of the ordinary week, for every learner, including those who say they cannot draw. Those are often the learners who surprise us.",
    ],
    quote: "Nobody can tell them whether the drawing is finished.",
    photo: photos.artClass,
  },
  {
    slug: "a-day-in-the-life",
    title: "A Day in the Life at Imara",
    category: "Student Life",
    excerpt:
      "From the first bell to the last whistle: one imagined Tuesday on campus.",
    minutes: 5,
    body: [
      "Just after seven, the gravel court is still cool. The early arrivals sit on the veranda steps, comparing homework and finishing breakfast.",
      "Lessons begin with twenty minutes of reading. The whole school does it, teachers too. Then the day opens out: mathematics, languages, a science practical that runs a little long because something turned the wrong colour and everybody wants to know why.",
      "At ten there is fruit under the trees. A group of Form 3 learners has claimed the thatched pavilion to rehearse a debate. Two small boys are watching ants and will need to be fetched.",
      "The afternoon belongs to hands and feet. Studios, workshops, the garden, the track. By four the light has turned gold and the football has become very serious indeed.",
      "The last sound of the day is usually a drum, somewhere behind the hall, and somebody asking for five more minutes.",
    ],
    quote: "The football has become very serious indeed.",
    photo: photos.walkToSchool,
  },
  {
    slug: "building-a-culture-of-curiosity",
    title: "Building a Culture of Curiosity",
    category: "Community",
    excerpt: "Curiosity spreads from adults to children, usually by accident.",
    minutes: 3,
    body: [
      "Children can tell when a teacher is asking a question they already know the answer to. They can also tell when the teacher truly does not know, and would like to. The second kind of question changes a room.",
      "We ask our educators to be learners in public. To say, ‘I am not sure, let us find out’. To have a book on the go and talk about it. To change their minds in front of a class when somebody makes a better point.",
      "Parents are part of this as well. A child who is asked at supper what they wondered about today will begin, sooner or later, to wonder on purpose.",
      "None of it needs equipment. It needs time, a little humility, and a place where a strange question is met with interest.",
    ],
    quote: "The second kind of question changes a room.",
    photo: photos.scholarGlobe,
  },
  {
    slug: "learning-beyond-the-classroom",
    title: "Learning Beyond the Classroom",
    category: "Environment",
    excerpt:
      "What a granite hill can teach in a morning that a textbook cannot in a week.",
    minutes: 4,
    body: [
      "It takes a class about ten minutes to stop talking on a walk, and another ten to start noticing. After that the questions come faster than anyone can write them down.",
      "Why is this rock balanced, and since when? Who was here before us? Why are the trees smaller on this side? A single hill holds geology, history, biology and a fair amount of physical education.",
      "Zimbabwe is generous with classrooms like this. Granite, grassland, river and msasa woodland are all within reach of a school bus, and each one rewards a second visit more than a first.",
      "We plan these days carefully and then leave room in them. The best moment is rarely the one on the worksheet.",
    ],
    quote: "The best moment is rarely the one on the worksheet.",
    photo: photos.kopje,
  },
  {
    slug: "what-to-expect-on-a-visit",
    title: "What to Expect on a School Visit",
    category: "Events",
    excerpt:
      "No polished assembly. An ordinary morning, and time for your questions.",
    minutes: 2,
    body: [
      "Visits are planned for ordinary mornings on purpose. You will see lessons under way, a library in use and, if it has rained, some muddy shoes by the door.",
      "A senior learner leads the walk. They know the shortcuts, and they answer questions more frankly than we do. Your child is welcome to join a class for part of the morning.",
      "We finish with something cool to drink on the veranda and as much time as you need. Bring the questions that worry you as well as the practical ones.",
    ],
    quote: "Bring the questions that worry you as well as the practical ones.",
    photo: photos.timberDoor,
  },
];
