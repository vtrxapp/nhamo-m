"use client";

import { useEffect, useRef, useState } from "react";
import { Fill } from "@/components/ui/picture";
import { environments } from "@/content/school";

/** Where each text stands in the frame, so that no two scenes sit alike. */
const places = [
  "items-end justify-start",
  "items-end justify-end",
  "items-center justify-end",
  "items-end justify-start",
];

/**
 * One photograph fills the screen and becomes the next as the words pass over
 * it: four environments, experienced as one place.
 */
export function Environments() {
  const [active, setActive] = useState(0);
  const texts = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            setActive(Number((target as HTMLElement).dataset.scene));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    texts.current
      ?.querySelectorAll("[data-scene]")
      .forEach((text) => observer.observe(text));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-x-clip bg-forest-deep text-ivory">
      <div className="sticky top-0 h-svh overflow-hidden">
        {environments.map((environment, i) => (
          <div
            key={environment.name}
            className={`absolute inset-0 transition-[opacity,scale] duration-[1.4s] ease-settle ${
              i <= active ? "opacity-100" : "opacity-0"
            } ${i === active ? "scale-100" : "scale-[1.06]"}`}
          >
            <Fill photo={environment.photo} sizes="100vw" />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(27_46_39/0.5),rgb(27_46_39/0.14)_50%,rgb(27_46_39/0.5)_72%,rgb(27_46_39/0.82))]" />

        <ol
          aria-hidden="true"
          className="absolute inset-x-gutter top-24 grid grid-cols-4 gap-2 text-[0.95rem] sm:gap-5"
        >
          {environments.map((environment, i) => (
            <li
              key={environment.name}
              className={`transition-opacity duration-700 ${
                i === active ? "opacity-100" : "opacity-75"
              }`}
            >
              <span className="relative mb-3 block h-px bg-ivory/35">
                <span
                  className={`absolute inset-0 origin-left bg-ivory transition-transform duration-[1.2s] ease-open ${
                    i <= active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
              <span className="max-sm:text-[0.8rem]">
                {environment.name.split(" ")[0]}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div ref={texts} className="relative z-10 -mt-[100svh]">
        <div
          data-scene={0}
          className="isolate flex min-h-svh flex-col justify-center px-gutter pt-40 pb-28"
        >
          <div className="carried w-fit">
            <p className="text-[1.125rem]">
              One school. A connected experience.
            </p>
            <h2 className="type-xl mt-5 max-w-[13ch]">
              Learning doesn’t begin and end in a classroom.
            </h2>
          </div>
        </div>
        {environments.map((environment, i) => (
          <div
            key={environment.name}
            data-scene={i}
            className={`isolate flex min-h-svh px-gutter pt-40 pb-28 ${places[i]}`}
          >
            <div className="carried max-w-[30rem]">
              <h3 className="type-lg">{environment.name}</h3>
              <p className="mt-4 max-w-[38ch] text-[1.125rem]">
                {environment.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
