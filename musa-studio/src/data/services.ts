import { shots, type Shot } from "./images";

export type Service = {
  id: string;
  name: string;
  blurb: string;
  /** Fictional demonstration price, USD */
  from: number;
  time: string;
  shot: Shot;
};

export const services: Service[] = [
  { id: "knotless-braids", name: "Knotless Braids", blurb: "Fed in gradually from the root, so they sit flat, move freely and stay gentle on your edges.", from: 45, time: "4–6 hrs", shot: shots.knotlessHoney },
  { id: "boho-braids", name: "Boho Braids", blurb: "Knotless braids with loose curls left out along the length. Softer, fuller, a little undone.", from: 60, time: "5–7 hrs", shot: shots.bohoHalfUp },
  { id: "cornrows", name: "Cornrows", blurb: "Straight back, curved or freehand. Clean parts, even tension, finished with oil at the scalp.", from: 20, time: "1–2 hrs", shot: shots.cornrowsProfile },
  { id: "natural-styling", name: "Natural Hair Styling", blurb: "Wash, detangle and shape. Twist-outs, puffs and defined coils that work with your own texture.", from: 25, time: "1–2 hrs", shot: shots.afroSuit },
  { id: "loc-maintenance", name: "Loc Maintenance", blurb: "Retwist or interlock, a deep cleanse and a style to leave in. Starter locs welcome.", from: 25, time: "2–3 hrs", shot: shots.locsShirt },
  { id: "wig-installation", name: "Wig Installation", blurb: "Braided base, tinted lace, a hairline cut to your face. Bring your own unit or choose with us.", from: 25, time: "1½–2 hrs", shot: shots.wigBodyWave },
  { id: "wig-revamping", name: "Wig Revamping", blurb: "Washed, conditioned, re-plucked and restyled. Drop off a tired unit, collect a new one.", from: 20, time: "2-day drop-off", shot: shots.curlsBack },
  { id: "silk-press", name: "Silk Press", blurb: "Steam, blow-dry and one careful pass of heat. Straight, weightless hair that still reverts.", from: 30, time: "1½–2 hrs", shot: shots.silkPress },
  { id: "hair-treatments", name: "Hair Treatments", blurb: "Protein, moisture or scalp therapy, chosen after we have looked closely at your hair.", from: 20, time: "45–60 min", shot: shots.treatmentOil },
  { id: "bridal-styling", name: "Bridal Styling", blurb: "A trial, a plan and a calm morning. For you, your mother and everyone standing beside you.", from: 120, time: "Trial + half day", shot: shots.twistsUpdo },
];
