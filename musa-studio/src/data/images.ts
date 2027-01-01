import type { StaticImageData } from "next/image";
import afroCoat from "@/assets/portrait-afro-coat.jpg";
import afroSmoke from "@/assets/afro-smoke.jpg";
import afroSuit from "@/assets/afro-suit.jpg";
import basins from "@/assets/basins.jpg";
import bohoHalfUp from "@/assets/boho-half-up.jpg";
import braidsMacro from "@/assets/braids-macro.jpg";
import braidsMono from "@/assets/portrait-braids-mono.jpg";
import bridalPrep from "@/assets/bridal-prep.jpg";
import cornrowGold from "@/assets/portrait-cornrow-gold.jpg";
import cornrowsAtWork from "@/assets/cornrows-at-work.jpg";
import cornrowsHoops from "@/assets/cornrows-hoops.jpg";
import cornrowsProfile from "@/assets/cornrows-mono-profile.jpg";
import curlsBack from "@/assets/curls-back.jpg";
import curlsField from "@/assets/curls-field.jpg";
import curlsLaugh from "@/assets/curls-laugh.jpg";
import curlsSalon from "@/assets/curls-salon.jpg";
import handsParting from "@/assets/hands-parting.jpg";
import headwrapSmile from "@/assets/headwrap-smile.jpg";
import interiorDark from "@/assets/interior-dark.jpg";
import knotlessBack from "@/assets/knotless-back.jpg";
import knotlessHoney from "@/assets/knotless-honey.jpg";
import knotlessJoy from "@/assets/knotless-joy.jpg";
import locsShirt from "@/assets/locs-white-shirt.jpg";
import locsSunlight from "@/assets/locs-sunlight.jpg";
import partsGeometry from "@/assets/parts-geometry.jpg";
import ponytailSleek from "@/assets/ponytail-sleek.jpg";
import shortNatural from "@/assets/portrait-short-natural.jpg";
import shortSmile from "@/assets/short-natural-smile.jpg";
import silhouette from "@/assets/silhouette-braids.jpg";
import silkPress from "@/assets/silk-press-iron.jpg";
import sleekWet from "@/assets/sleek-wet.jpg";
import stylistWindow from "@/assets/stylist-at-window.jpg";
import treatmentOil from "@/assets/treatment-oil.jpg";
import twistsDowncast from "@/assets/twists-downcast.jpg";
import twistsPortrait from "@/assets/twists-portrait.jpg";
import twistsUpdo from "@/assets/twists-updo-white.jpg";
import wigBodyWave from "@/assets/wig-body-wave.jpg";

export type Shot = {
  src: StaticImageData;
  alt: string;
  /** object-position, so each crop keeps the hair in frame */
  at?: string;
};

const shot = (src: StaticImageData, alt: string, at?: string): Shot => ({ src, alt, at });

export const shots = {
  cornrowGold: shot(cornrowGold, "Woman with neat cornrows drawn back from her face, lit in warm gold against a dark olive backdrop", "50% 8%"),
  handsParting: shot(handsParting, "A stylist's hands parting natural hair into clean square sections beside finished braids", "60% 58%"),
  afroCoat: shot(afroCoat, "Portrait of a woman with a full, rounded afro wearing a dark wool coat", "50% 30%"),
  interiorDark: shot(interiorDark, "Dark salon wall with round mirrors above black styling chairs", "40% 60%"),
  stylistWindow: shot(stylistWindow, "A stylist working on a seated client's hair beside a bright window", "72% 40%"),
  basins: shot(basins, "Row of salon wash basins and reclining chairs in black and white", "60% 75%"),
  cornrowsAtWork: shot(cornrowsAtWork, "Two stylists finishing a client's cornrows, in black and white", "60% 40%"),
  silhouette: shot(silhouette, "Silhouette of a woman with long braids lifting her face to a pale sky", "0% 70%"),
  braidsMono: shot(braidsMono, "Black and white portrait of a woman with braids gathered high, looking into the camera", "40% 30%"),
  headwrapSmile: shot(headwrapSmile, "Smiling woman wearing a patterned headwrap", "50% 22%"),
  shortNatural: shot(shortNatural, "Woman with short natural hair, her hand resting at her collar", "50% 20%"),
  shortSmile: shot(shortSmile, "Smiling woman with short curls and hoop earrings in a white top", "52% 30%"),
  twistsPortrait: shot(twistsPortrait, "Woman with long chunky twists resting her head to one side", "60% 24%"),
  braidsMacro: shot(braidsMacro, "Close view of braids growing from precise square parts", "50% 50%"),
  knotlessHoney: shot(knotlessHoney, "Woman with waist-length honey-blonde knotless braids", "50% 25%"),
  knotlessJoy: shot(knotlessJoy, "Smiling woman with long braids and a top knot, wearing a geometric patterned top", "50% 14%"),
  knotlessBack: shot(knotlessBack, "Long, fine braids falling down the back of a white knit", "50% 30%"),
  bohoHalfUp: shot(bohoHalfUp, "Profile of a woman with textured braids worn half up, loose lengths framing her face", "50% 30%"),
  twistsDowncast: shot(twistsDowncast, "Woman with long rope twists looking down, a clean diamond part at the crown", "50% 20%"),
  cornrowsHoops: shot(cornrowsHoops, "Profile of a woman with cornrows swept into a low bun and a large hoop earring", "50% 45%"),
  cornrowsProfile: shot(cornrowsProfile, "Black and white profile of a woman with curved cornrows and a hoop earring", "50% 45%"),
  partsGeometry: shot(partsGeometry, "Geometric parts and braids seen from above", "45% 60%"),
  afroSuit: shot(afroSuit, "Woman with a sculpted afro wearing a sharp black suit", "30% 20%"),
  afroSmoke: shot(afroSmoke, "Beauty portrait of a woman with voluminous natural curls", "50% 35%"),
  curlsField: shot(curlsField, "Woman with a wide halo of auburn natural curls, outdoors at dusk", "50% 25%"),
  curlsLaugh: shot(curlsLaugh, "Laughing woman with shoulder-length natural curls", "50% 25%"),
  silkPress: shot(silkPress, "Smiling woman with long, glossy straight hair holding a flat iron", "42% 30%"),
  sleekWet: shot(sleekWet, "Woman with sleek, straight, wet-look hair in bright sunlight", "50% 25%"),
  ponytailSleek: shot(ponytailSleek, "Woman with a long sleek ponytail over her shoulder and a printed skirt", "50% 18%"),
  wigBodyWave: shot(wigBodyWave, "Woman touching long body-wave lengths with copper ends, styled half up", "50% 35%"),
  curlsBack: shot(curlsBack, "Defined spiral curls falling past the shoulders, seen from behind", "24% 40%"),
  curlsSalon: shot(curlsSalon, "Freshly set long spiral curls seen from behind", "62% 30%"),
  treatmentOil: shot(treatmentOil, "Amber bottle of hair oil on a turned wooden stand, leaf shadows behind", "50% 70%"),
  bridalPrep: shot(bridalPrep, "Woman with closed eyes being prepared for an occasion by a beauty artist", "62% 40%"),
  twistsUpdo: shot(twistsUpdo, "Profile of a woman with silver-white braids wrapped into a high crown", "40% 30%"),
  locsShirt: shot(locsShirt, "Woman with long, full locs in a white off-shoulder shirt", "50% 25%"),
  locsSunlight: shot(locsSunlight, "Woman running a hand through her locs in low sunlight", "60% 40%"),
} satisfies Record<string, Shot>;
