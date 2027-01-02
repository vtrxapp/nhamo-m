import { SmartLink } from "@/components/ui/links";
import { ArrowRight } from "lucide-react";
import { Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { stages } from "@/content/stages";

/* Each stage stands taller than the last, so the row climbs with the learner
   and the headline takes the space above the younger years. */
const heights = [
  "lg:h-[clamp(190px,17vw,300px)]",
  "lg:h-[clamp(260px,24vw,420px)]",
  "lg:h-[clamp(380px,35vw,620px)]",
  "lg:h-[clamp(500px,46vw,800px)]",
];

/* Landscape photos in tall frames are scaled to the height, so they need more
   pixels than the column is wide. */
const sizes = [
  "(min-width: 1024px) 24vw, 76vw",
  "(min-width: 1024px) 36vw, 80vw",
  "(min-width: 1024px) 53vw, 80vw",
  "(min-width: 1024px) 69vw, 80vw",
];

export function Academics() {
  return (
    <section
      id="academics"
      aria-labelledby="academics-heading"
      className="relative pt-section pb-section"
    >
      <Reveal className="px-gutter lg:absolute lg:z-1 lg:w-[calc(50%-1rem)]">
        <h2
          id="academics-heading"
          className="display-lg text-green lg:text-[clamp(3rem,5vw,5.5rem)]"
        >
          Every stage is a new opportunity to grow.
        </h2>
      </Reveal>

      <ul
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter lg:mt-0 lg:grid lg:grid-cols-4 lg:grid-rows-[auto_auto] lg:gap-x-5 lg:overflow-visible"
        tabIndex={-1}
      >
        {stages.map((stage, i) => (
          <li
            key={stage.slug}
            className="w-[76vw] max-w-[22rem] shrink-0 snap-start lg:row-span-2 lg:grid lg:w-auto lg:max-w-none lg:grid-rows-subgrid"
          >
            <SmartLink
              href={`/academics/${stage.slug}`}
              className="group block lg:row-span-2 lg:grid lg:grid-rows-subgrid"
            >
              <Wipe delay={i * 0.12} className="lg:self-end">
                <div
                  className={`zoom relative aspect-4/5 overflow-hidden lg:aspect-auto ${heights[i]}`}
                >
                  <Photo photo={stage.photo} sizes={sizes[i]} />
                </div>
              </Wipe>
              <div className="pt-5">
                <p className="small text-bronze">{stage.range} (placeholder)</p>
                <h3 className="display-md mt-1.5 text-green lg:min-h-[2.3em]">
                  {stage.name}
                </h3>
                <p className="mt-2.5 max-w-[34ch]">{stage.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2.5 font-semibold text-green">
                  <span className="link-line">Learn more</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4.5 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5"
                  />
                </span>
              </div>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
