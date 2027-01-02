"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { TextLink } from "@/components/ui/links";
import { experiences } from "@/content/school";

export function StudentLife() {
  const strip = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) =>
    strip.current?.scrollBy({ left: direction * window.innerWidth * 0.6 });

  return (
    <section
      id="student-life"
      data-tone="ivory"
      className="overflow-hidden pt-section pb-section"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 px-gutter">
        <Reveal>
          <h2 className="type-xl max-w-[11ch]">
            A world of experiences to discover.
          </h2>
        </Reveal>
        <div className="flex gap-2 pb-2">
          {(
            [
              [-1, "Previous", ArrowLeft],
              [1, "Next", ArrowRight],
            ] as const
          ).map(([direction, label, Icon]) => (
            <button
              key={label}
              type="button"
              onClick={() => move(direction)}
              aria-label={`${label} experiences`}
              className="grid size-13 place-items-center shadow-[inset_0_0_0_1px_var(--color-earth)] transition-colors duration-500 hover:bg-forest hover:text-ivory"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={strip}
        tabIndex={0}
        aria-label="Life beyond lessons"
        className="strip mt-12 flex snap-x snap-mandatory scroll-px-gutter gap-5 overflow-x-auto scroll-smooth px-gutter lg:mt-20 lg:gap-8"
      >
        {experiences.map((item) => (
          <li
            key={item.name}
            className={`shrink-0 snap-start ${
              item.shape === "wide"
                ? "w-[82vw] sm:w-[62vw] lg:w-[46vw]"
                : "w-[62vw] sm:w-[40vw] lg:w-[26.6vw]"
            }`}
          >
            <figure className="group/look">
              <Picture
                photo={item.photo}
                sizes={
                  item.shape === "wide"
                    ? "(min-width: 1024px) 46vw, 82vw"
                    : "(min-width: 1024px) 27vw, 62vw"
                }
                className="h-[78vw] max-h-[34rem] sm:h-[48vw] lg:h-[35vw] lg:max-h-none"
                still
              />
              <figcaption className="mt-4">
                <h3 className="type-sm">{item.name}</h3>
                <p className="text-quiet text-earth-deep">{item.text}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-10 px-gutter">
        <TextLink href="/student-life">Life beyond lessons</TextLink>
      </div>
    </section>
  );
}
