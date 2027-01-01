import { shots, type Shot } from "./images";

export const categories = ["All", "Knotless", "Boho", "Cornrows", "Natural", "Silk press", "Wigs", "Bridal", "Locs"] as const;
export type Category = (typeof categories)[number];

export type Look = { id: string; title: string; category: Exclude<Category, "All">; shot: Shot; service: string };

export const looks: Look[] = [
  { id: "joy", title: "All the way down", category: "Knotless", shot: shots.knotlessJoy, service: "knotless-braids" },
  { id: "low-bun", title: "Swept low", category: "Cornrows", shot: shots.cornrowsHoops, service: "cornrows" },
  { id: "halo", title: "Halo at dusk", category: "Natural", shot: shots.curlsField, service: "natural-styling" },
  { id: "half-up", title: "Half up, half free", category: "Boho", shot: shots.bohoHalfUp, service: "boho-braids" },
  { id: "sunlit", title: "Locs in low sun", category: "Locs", shot: shots.locsSunlight, service: "loc-maintenance" },
  { id: "crown", title: "Silver crown", category: "Bridal", shot: shots.twistsUpdo, service: "bridal-styling" },
  { id: "copper", title: "Copper ends", category: "Wigs", shot: shots.wigBodyWave, service: "wig-installation" },
  { id: "glass", title: "Glass", category: "Silk press", shot: shots.sleekWet, service: "silk-press" },
  { id: "curve", title: "The curve", category: "Cornrows", shot: shots.cornrowsProfile, service: "cornrows" },
  { id: "fine", title: "Fine lines", category: "Knotless", shot: shots.knotlessBack, service: "knotless-braids" },
  { id: "volume", title: "Full volume", category: "Natural", shot: shots.afroSmoke, service: "natural-styling" },
  { id: "rope", title: "Rope and diamond", category: "Boho", shot: shots.twistsDowncast, service: "boho-braids" },
  { id: "length", title: "Long ponytail", category: "Silk press", shot: shots.ponytailSleek, service: "silk-press" },
  { id: "spiral", title: "Spiral set", category: "Wigs", shot: shots.curlsSalon, service: "wig-revamping" },
  { id: "morning-of", title: "The morning of", category: "Bridal", shot: shots.bridalPrep, service: "bridal-styling" },
  { id: "white-shirt", title: "White shirt", category: "Locs", shot: shots.locsShirt, service: "loc-maintenance" },
  { id: "geometry", title: "Geometry", category: "Cornrows", shot: shots.partsGeometry, service: "cornrows" },
  { id: "amber", title: "Amber", category: "Knotless", shot: shots.knotlessHoney, service: "knotless-braids" },
];
