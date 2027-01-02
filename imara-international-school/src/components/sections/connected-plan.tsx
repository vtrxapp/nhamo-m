"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/motion";
import { Fill } from "@/components/ui/picture";
import { rooms, type Room } from "@/content/school";
import { enclosure, plan, trees, view, walk } from "./plan-geometry";

const roomById = Object.fromEntries(
  rooms.map((room) => [room.id, room]),
) as Record<Room["id"], Room>;

export function ConnectedPlan() {
  const [active, setActive] = useState<Room["id"]>("learning");

  return (
    <section
      data-tone="sand"
      className="overflow-hidden px-gutter pt-section pb-section"
    >
      <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="type-lg max-w-[15ch]">
              Every room opens onto another.
            </h2>
            <p className="mt-5 max-w-[38ch]">
              A plan of how we think about school. Walk through it: choose a
              room to look inside.
            </p>
          </Reveal>

          <div
            aria-live="polite"
            className="mt-10 grid border-t border-earth/50 pt-6 max-lg:hidden"
          >
            <Descriptions active={active} />
          </div>
        </div>

        <Reveal className="-mx-3 lg:col-span-8 lg:mx-0">
          <div
            className="relative"
            style={{ aspectRatio: `${view.width} / ${view.height}` }}
          >
            <svg
              viewBox={`0 0 ${view.width} ${view.height}`}
              className="absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                {plan.map(({ id, clip }) => (
                  <clipPath
                    key={id}
                    id={`room-${id}`}
                    clipPathUnits="objectBoundingBox"
                  >
                    <path d={clip} />
                  </clipPath>
                ))}
              </defs>
              <g fill="none" stroke="var(--color-earth)" strokeWidth="11">
                <path d={enclosure[0]} strokeDasharray="27 2.5 19 2.5 34 2.5" />
                <path
                  d={enclosure[1]}
                  strokeDasharray="21 2.5 31 2.5 17 2.5"
                  strokeDashoffset="14"
                  opacity="0.72"
                />
              </g>
              {trees.map(({ x, y, r }) => (
                <g key={`${x}-${y}`} stroke="var(--color-forest)">
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    fill="var(--color-sage)"
                    fillOpacity="0.55"
                    strokeOpacity="0.55"
                  />
                  <circle cx={x} cy={y} r="1.6" fill="var(--color-forest)" />
                </g>
              ))}
            </svg>

            {plan.map(({ id, frame, label }) => {
              const room = roomById[id];
              const on = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(id)}
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setActive(id)
                  }
                  onFocus={() => setActive(id)}
                  style={{ ...frame, clipPath: `url(#room-${id})` }}
                  className="absolute bg-ivory outline-none"
                >
                  <span
                    className={`absolute inset-0 transition-[opacity,scale] duration-[1.1s] ease-settle ${
                      on ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                  >
                    <Fill
                      photo={room.photo}
                      sizes="(min-width: 1024px) 28vw, 44vw"
                      decorative
                    />
                    <span className="absolute inset-0 bg-forest-deep/50" />
                  </span>
                  <span
                    style={label}
                    className={`absolute -translate-1/2 font-display text-[clamp(1.15rem,2.3vw,2.35rem)] leading-none font-semibold transition-colors duration-700 ${
                      on ? "text-ivory" : "text-forest"
                    }`}
                  >
                    {room.name}
                  </span>
                </button>
              );
            })}

            {/* Walls and path are drawn over the photographs. */}
            <svg
              viewBox={`0 0 ${view.width} ${view.height}`}
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
              fill="none"
              stroke="var(--color-forest)"
            >
              {plan.map(({ id, walls }) =>
                id === "character" ? (
                  <path
                    key={id}
                    d={walls}
                    strokeWidth="9"
                    strokeDasharray="9 19"
                  />
                ) : (
                  <path key={id} d={walls} strokeWidth="7" />
                ),
              )}
              <path
                d={walk}
                className="walk"
                pathLength={1}
                stroke="var(--color-sand)"
                strokeWidth="3.5"
                strokeLinejoin="round"
                style={{ mixBlendMode: "multiply" }}
              />
            </svg>
          </div>
        </Reveal>

        <div
          aria-live="polite"
          className="grid border-t border-earth/50 pt-6 lg:hidden"
        >
          <Descriptions active={active} />
        </div>
      </div>
    </section>
  );
}

/** All five share one cell, so the page never jumps when the room changes. */
function Descriptions({ active }: { active: Room["id"] }) {
  return rooms.map((room) => (
    <div
      key={room.id}
      className={`col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-700 ease-settle ${
        active === room.id ? "visible" : "invisible translate-y-3 opacity-0"
      }`}
    >
      <h3 className="type-md">{room.name}</h3>
      <p className="mt-3 max-w-[42ch]">{room.text}</p>
      <p className="text-quiet mt-4 max-w-[42ch] text-earth-deep">
        {room.opensOnto}
      </p>
    </div>
  ));
}
