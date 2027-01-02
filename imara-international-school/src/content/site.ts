/**
 * Everything a school would change first: name, contact details, links.
 *
 * Imara International School is fictional. Every contact value here is a
 * placeholder. Set `contactIsPlaceholder` to false once the real details are
 * in, and the "placeholder" labels disappear from the site.
 */
export const site = {
  name: "Imara International School",
  shortName: "Imara",
  tagline: "Rooted in possibility. Growing without limits.",
  statement:
    "An environment where learning, nature and imagination come together to shape confident, curious and capable individuals.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://imara-international-school.example"),
  location: "Harare, Zimbabwe",
  copyrightYear: 2027,
  builtBy: { name: "zvikolabz.dev", href: "https://zvikolabz.dev" },

  contactIsPlaceholder: true,
  phone: { display: "+263 00 000 0000", href: "tel:+263000000000" },
  email: "admissions@example.com",
  hours: "Monday to Friday, 07:30 to 16:30",
  /**
   * International format, digits only, e.g. "263771234567". While empty, the
   * WhatsApp buttons open WhatsApp and let the visitor choose a contact.
   */
  whatsappNumber: "",
  whatsappMessage:
    "Hello Imara International School, I would like to find out more about admissions.",

  /** Replace with the school's own profiles. */
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;

export const nav = [
  { label: "Our School", href: "/our-school" },
  { label: "Learning", href: "/learning" },
  { label: "Campus", href: "/campus" },
  { label: "Student Life", href: "/student-life" },
  { label: "Admissions", href: "/admissions" },
  { label: "News and Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
