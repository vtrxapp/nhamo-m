export const nav = [
  { href: "#services", label: "Services" },
  { href: "#studio", label: "Our Studio" },
  { href: "#gallery", label: "Gallery" },
  { href: "#journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Concept placeholders. Swap these for real details when the studio is real.
 * The WhatsApp link deliberately carries no number: it opens the visitor's own
 * WhatsApp with the message written, so a demo never messages a stranger.
 */
export const contact = {
  whatsappDisplay: "+263 7X XXX XXXX",
  emailDisplay: "hello@musastudio.example",
  instagramDisplay: "@musastudio.concept",
  instagramHref: "https://www.instagram.com/",
  mapHref: "https://www.google.com/maps/place/Harare,+Zimbabwe",
};

export const whatsapp = (message: string) =>
  `https://wa.me/?text=${encodeURIComponent(message)}`;

export const hours = [
  ["Tuesday to Friday", "08:00 – 18:00"],
  ["Saturday", "07:30 – 17:00"],
  ["Sunday", "By appointment"],
  ["Monday", "Closed"],
] as const;
