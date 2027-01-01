import { shots, type Shot } from "./images";

export type Stylist = { id: string; name: string; speciality: string; intro: string; shot: Shot };

/** Fictional demonstration profiles. */
export const stylists: Stylist[] = [
  { id: "tariro", name: "Tariro", speciality: "Braids and cornrows", intro: "Parts by eye, never in a hurry. Tariro will ask how you sleep, train and wash before she picks up a comb.", shot: shots.twistsPortrait },
  { id: "nyasha", name: "Nyasha", speciality: "Natural hair and treatments", intro: "Nyasha believes most hair is thirsty, not difficult. Expect questions, patience and very good detangling.", shot: shots.shortNatural },
  { id: "thandeka", name: "Thandeka", speciality: "Wigs and silk press", intro: "A hairline perfectionist. Thandeka cuts every unit on the client, in the mirror, in daylight.", shot: shots.shortSmile },
  { id: "rudo", name: "Rudo", speciality: "Bridal and locs", intro: "The calmest person in any bridal suite. Rudo plans backwards from the moment you walk in.", shot: shots.headwrapSmile },
];

/** Fictional sample testimonials, written to show the layout. */
export const voices = [
  { lines: ["I came in with a", "screenshot. I left with", "something better."], who: "Sample client, knotless braids" },
  { lines: ["Nobody told me my hair", "was hard work. They just", "knew what to do."], who: "Sample client, natural styling" },
  { lines: ["Six bridesmaids, one", "morning, and I was the", "most relaxed of all."], who: "Sample client, bridal styling" },
];
