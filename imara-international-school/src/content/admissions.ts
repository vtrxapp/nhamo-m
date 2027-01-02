export const steps = [
  {
    title: "Make an enquiry",
    text: "Tell us a little about your child and the year you have in mind.",
  },
  {
    title: "Discover the school",
    text: "We send information about the stage you are interested in and answer your first questions.",
  },
  {
    title: "Arrange a visit",
    text: "Walk the campus on an ordinary school day and see a lesson in progress.",
  },
  {
    title: "Submit an application",
    text: "Complete the application form and share your child’s most recent school report.",
  },
  {
    title: "Meet the admissions team",
    text: "A relaxed conversation with you and your child, before any decision is made.",
  },
] as const;

/** Edit each year. */
export const entryYears = ["2027", "2028", "2029", "Not sure yet"] as const;

/** Concept answers. Confirm each one before the site is used for a real school. */
export const faqs = [
  {
    question: "When can my child join?",
    answer:
      "Most families join at the start of the school year in January. Places during the year depend on space in the class. Tell us when you would like to start and we will talk it through.",
  },
  {
    question: "Is there an entrance test?",
    answer:
      "We ask to see recent school work and spend time with your child. For older year groups there may be a short written exercise, so that we can place learners well.",
  },
  {
    question: "What does it cost?",
    answer:
      "Fees are not shown on this concept site. A real school would publish its fee structure and payment options here, with a document to download.",
  },
  {
    question: "Can we visit before applying?",
    answer:
      "Yes, and we recommend it. Visits happen during the school day, so you can see the school as it really is.",
  },
  {
    question: "Do you support children who learn differently?",
    answer:
      "Please tell us early about anything that helps your child to learn. We will be open about what the school can and cannot provide.",
  },
] as const;

/** What a family is usually asked for. Editable. */
export const checklist = [
  "A copy of the child’s birth certificate",
  "The most recent school report",
  "A passport-size photograph",
  "Contact details for a parent or guardian",
] as const;

/** Space kept for files a real school would add. */
export const documents = [
  "School prospectus",
  "Fee structure",
  "Application form",
  "Uniform list",
] as const;
