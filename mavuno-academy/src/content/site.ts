/**
 * Everything a school would change first: name, contact details, links.
 *
 * Mavuno Academy is a fictional school. Contact values are placeholders. Set
 * `contactIsPlaceholder` to false once the real details are in, and the
 * "placeholder" labels disappear from the site.
 */
export const site = {
  name: "Mavuno Academy",
  tagline: "Building minds. Shaping futures.",
  description:
    "An environment where curiosity is encouraged, character is developed and every learner is given the opportunity to reach their potential.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://mavuno-academy.example"),
  location: "Harare, Zimbabwe",
  copyrightYear: 2027,
  builtBy: { name: "zvikolabz.dev", href: "https://zvikolabz.dev" },

  contactIsPlaceholder: true,
  phone: { display: "+263 00 000 0000", href: "tel:+263000000000" },
  email: "admissions@example.com",
  /**
   * International format, digits only, e.g. "263771234567". While empty, the
   * WhatsApp buttons open WhatsApp and let the visitor choose a contact.
   */
  whatsappNumber: "",
  whatsappMessage:
    "Hello Mavuno Academy, I would like to find out more about admissions.",
  /** Paste a Google Maps embed URL here to replace the map placeholder. */
  mapEmbedUrl: "",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Harare%2C%20Zimbabwe",

  socials: [
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;

export const nav = [
  { label: "Our School", href: "/#our-school" },
  { label: "Academics", href: "/#academics" },
  { label: "Student Life", href: "/#student-life" },
  { label: "Our Campus", href: "/#campus" },
  { label: "News", href: "/#news" },
  { label: "Admissions", href: "/#admissions" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
