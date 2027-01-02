import type { Room } from "@/content/school";

/*
 * The school drawn as an architect's plan: an old-style stone enclosure, an
 * open court at its centre and four rooms around it. Every wall has a doorway,
 * and one path walks through them all. Shapes are worked out from a few angles
 * so that walls, doorways, photographs and labels always agree.
 */
export const view = { width: 1000, height: 880 };
const centre = { x: 500, y: 440 };
const radius = { x: 462, y: 402 };

const DOOR = { from: 0.53, to: 0.69 };
const INNER = 0.37;

const shapes: Record<
  Exclude<Room["id"], "character">,
  { from: number; to: number; outer: number; label: number }
> = {
  learning: { from: 187, to: 262, outer: 0.86, label: 0.63 },
  creativity: { from: 275, to: 349, outer: 0.9, label: 0.64 },
  community: { from: 2, to: 80, outer: 0.85, label: 0.63 },
  nature: { from: 97, to: 174, outer: 0.91, label: 0.65 },
};

type Point = [number, number];

function at(degrees: number, k: number): Point {
  const a = (degrees * Math.PI) / 180;
  const sway = 1 + 0.03 * Math.sin(3 * a + 0.6) + 0.016 * Math.sin(5 * a);
  return [
    centre.x + radius.x * k * sway * Math.cos(a),
    centre.y + radius.y * k * sway * Math.sin(a),
  ];
}

function arc(from: number, to: number, k: number): Point[] {
  const steps = Math.max(2, Math.ceil(Math.abs(to - from) / 4));
  return Array.from({ length: steps + 1 }, (_, i) =>
    at(from + ((to - from) * i) / steps, k),
  );
}

const f = (n: number) => n.toFixed(1);
const line = (points: Point[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");

const percent = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;

function build(id: Room["id"]) {
  let outline: Point[];
  let walls: string;
  let label: Point;

  if (id === "character") {
    outline = arc(0, 360, 0.255);
    label = [centre.x, centre.y];
    // The court: a colonnade rather than a wall.
    walls = line(outline);
  } else {
    const { from, to, outer, label: k } = shapes[id];
    const middle = (from + to) / 2;
    outline = [...arc(from, to, outer), ...arc(to, from, INNER)];
    label = at(middle, k);
    walls =
      line([at(from, DOOR.to), ...arc(from, to, outer), at(to, DOOR.to)]) +
      line([at(from, DOOR.from), ...arc(from, middle - 9, INNER)]) +
      line([...arc(middle + 9, to, INNER), at(to, DOOR.from)]);
  }

  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const box = {
    x: Math.min(...xs),
    y: Math.min(...ys),
    width: Math.max(...xs) - Math.min(...xs),
    height: Math.max(...ys) - Math.min(...ys),
  };
  return {
    id,
    walls,
    outline: `${line(outline)}Z`,
    /** The same outline in 0 to 1 units, for clipping the photograph. */
    clip: `${outline
      .map(
        ([x, y], i) =>
          `${i ? "L" : "M"}${((x - box.x) / box.width).toFixed(4)} ${((y - box.y) / box.height).toFixed(4)}`,
      )
      .join("")}Z`,
    frame: {
      left: percent(box.x, view.width),
      top: percent(box.y, view.height),
      width: percent(box.width, view.width),
      height: percent(box.height, view.height),
    },
    label: {
      left: percent(label[0] - box.x, box.width),
      top: percent(label[1] - box.y, box.height),
    },
  };
}

export const plan = (
  ["learning", "creativity", "community", "nature", "character"] as const
).map(build);

const ENTRANCE = 88.5;

/** Two courses of stone, laid so that the joints do not line up. */
export const enclosure = [
  line(arc(ENTRANCE + 4, ENTRANCE + 356, 1)),
  line(arc(ENTRANCE + 4, ENTRANCE + 356, 1.032)),
];

/** In through the gate, across the court, then round through every doorway. */
export const walk = line([
  at(ENTRANCE, 1.09),
  ...[0.9, 0.75, 0.61].map((k) => at(ENTRANCE, k)),
  ...arc(ENTRANCE, ENTRANCE + 360, 0.61),
]);

export const trees: { x: number; y: number; r: number }[] = [
  [268, 0.84, 24],
  [355.5, 0.83, 19],
  [180.5, 0.8, 22],
  [96, 1.16, 15],
  [200, 1.13, 17],
  [318, 1.14, 20],
  [40, 1.13, 14],
  [226, 0.95, 11],
].map(([angle, k, r]) => {
  const [x, y] = at(angle, k);
  return { x: Number(f(x)), y: Number(f(y)), r };
});
