import { useId } from "react";

/* One centre line per letter. Nested strokes turn each into five parallel rows. */
const LETTERS = [
  "M42 250V43L167 160 292 43V250",
  "M394 0V133A75 75 0 0 0 544 133V0",
  "M838 42H687.5A41.5 41.5 0 0 0 687.5 125H766.5A41.5 41.5 0 0 1 766.5 208H612",
  "M875 320 1010 43 1145 320",
];
const BAR = "M948 196H1072";
const WIDTH = 84;

/** Stroke widths, outermost first, alternating ink and gap. */
function bands(gap: number, count = 5) {
  const row = (WIDTH - gap * 4) / 5;
  const out: Array<{ w: number; ink: boolean }> = [];
  let w = row * count + gap * (count - 1);
  while (w > 0.01) {
    out.push({ w, ink: true });
    w -= row * 2;
    if (w > 0.01) out.push({ w, ink: false });
    w -= gap * 2;
  }
  return out;
}

type Props = {
  className?: string;
  gap?: number;
  /** Ink the surroundings instead, so whatever sits behind shows through the letters */
  cutout?: boolean;
  /** Plait the rows on when the page opens */
  draw?: boolean;
};

/** MUSA, drawn as cornrows. */
export function Wordmark({ className = "", gap = 4.5, cutout, draw }: Props) {
  const id = useId();
  const ink = cutout ? "#000" : "#fff";
  const off = cutout ? "#fff" : "#000";
  const five = bands(gap);
  const letter = (d: string, i: number, rows = five) =>
    rows.map(({ w, ink: on }) => (
      <path key={`${i}-${w}`} d={d} pathLength={1} stroke={on ? ink : off} strokeWidth={w} className={draw ? "row" : undefined} style={draw ? { animationDelay: `calc(var(--base) + ${0.1 + i * 0.13}s)` } : undefined} />
    ));
  return (
    <svg viewBox="0 0 1158 250" className={className} aria-hidden="true">
      <mask id={id} maskUnits="userSpaceOnUse" x="-4" y="-4" width="1166" height="258">
        <rect x="-4" y="-4" width="1166" height="258" fill={off} />
        <g fill="none" strokeLinejoin="round">
          {letter(BAR, 3, bands(gap, 3))}
          {LETTERS.map((d, i) => letter(d, i))}
        </g>
      </mask>
      <rect x="-4" y="-4" width="1166" height="258" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}
