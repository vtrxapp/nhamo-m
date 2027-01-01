"use client";

import Image from "next/image";
import { useRef } from "react";
import { shots } from "@/data/images";
import { useGsap } from "@/lib/motion";

/** The headline parts down the middle, as hair does, and the work shows through. */
export function Parting() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, ({ gsap, root }) => {
    const mm = gsap.matchMedia();
    const build = (from: string, axis: "x" | "y", distance: () => string) => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            root.dataset.toneZone = st.progress > 0.5 ? "dark" : "light";
          },
        },
      });
      tl.fromTo(".parting-photo", { clipPath: from }, { clipPath: "inset(0% 0%)", duration: 0.58 }, 0.04)
        .fromTo(".parting-photo img", { scale: 1.3 }, { scale: 1, duration: 0.96 }, 0.04)
        .fromTo(".parting-half-a", { [axis]: 0 }, { [axis]: () => `-${distance()}`, duration: 0.58 }, 0.04)
        .fromTo(".parting-half-b", { [axis]: 0 }, { [axis]: distance, duration: 0.58 }, 0.04)
        .fromTo(".parting-after", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, 0.6)
        .to({}, { duration: 0.14 });
    };
    mm.add("(min-width: 48rem)", () => build("inset(16% 49.93%)", "x", () => "50vw"));
    mm.add("(max-width: 47.99rem)", () => build("inset(49.9% 24%)", "y", () => "50svh"));
  });

  const { src, alt, at } = shots.handsParting;
  return (
    <section ref={ref} className="parting bg-ivory" data-tone-zone="light" aria-labelledby="statement">
      <div className="parting-stage">
        <h2 id="statement" className="sr-only">Beauty is not a routine. It&rsquo;s an experience.</h2>
        <p aria-hidden="true" className="display px-[var(--gutter)] py-10 text-center text-[clamp(3.4rem,15.5vw,6rem)] md:px-0 md:text-[7.9vw]">
          <span className="parting-half parting-half-a">Beauty is not</span>{" "}
          <span className="parting-half parting-half-b">a routine.</span>
        </p>
        <div className="parting-photo">
          <Image src={src} alt={alt} fill sizes="(min-width: 768px) 100vw, 175vw" quality={55} placeholder="blur" className="object-cover" style={{ objectPosition: at }} />
          <div className="absolute inset-0 bg-linear-to-t from-umber/85 via-umber/25 to-umber/20" />
          <div className="parting-after shell absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-10 text-ivory md:flex-row md:items-end md:justify-between md:pb-14">
            <p aria-hidden="true" className="display display-xl">
              It&rsquo;s an
              <br />
              experience.
            </p>
            <p className="max-w-[19rem] pb-2 text-[0.9375rem] leading-relaxed">
              Every style begins with a parting. One clean line, drawn slowly, and everything after it falls into place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
