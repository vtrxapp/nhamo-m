import { ViewTransition } from "react";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { Arrow, SmartLink } from "@/components/ui/links";
import { stages } from "@/content/stages";

/**
 * Four stages, each taller than the one before: the school's promise of growth
 * is in the layout itself. On phones they grow in width instead.
 */
const growth = [
  { ratio: "lg:h-[21vw]", width: "max-lg:w-[64%]" },
  { ratio: "lg:h-[27vw]", width: "max-lg:w-[76%]" },
  { ratio: "lg:h-[33vw]", width: "max-lg:w-[88%]" },
  { ratio: "lg:h-[39vw]", width: "max-lg:w-full" },
];

export function Stages() {
  return (
    <section
      id="learning"
      data-tone="sage"
      className="px-gutter pt-section pb-section"
    >
      <Reveal className="relative z-10 lg:-mb-[12vw]">
        <p>Learning, in every form</p>
        <h2 className="type-xl mt-4 max-w-[10ch]">
          Different paths. One shared purpose.
        </h2>
      </Reveal>

      <ol className="mt-14 grid gap-x-5 gap-y-14 lg:mt-0 lg:grid-cols-4 lg:items-start xl:gap-x-8">
        {stages.map((stage, i) => (
          <li key={stage.slug} className={`${growth[i].width} lg:mt-auto`}>
            <SmartLink
              href={`/learning/${stage.slug}`}
              className="group/look block"
            >
              <ViewTransition
                name={`stage-${stage.slug}`}
                share="morph"
                default="none"
              >
                <div>
                  <Picture
                    photo={stage.photo}
                    sizes="(min-width: 1024px) 24vw, 92vw"
                    className={`aspect-[4/5] lg:aspect-auto ${growth[i].ratio}`}
                    delay={i * 0.1}
                  />
                </div>
              </ViewTransition>
              <div className="lg:min-h-56">
                <p className="mt-5 text-earth-deep">{stage.range}</p>
                <h3 className="type-md mt-1">{stage.name}</h3>
                <p className="mt-2 max-w-[34ch]">{stage.short}</p>
                <span className="mt-3 inline-flex min-h-11 items-center gap-3 font-semibold">
                  <span className="rule-link-quiet">Learn more</span>
                  <Arrow />
                </span>
              </div>
            </SmartLink>
          </li>
        ))}
      </ol>
    </section>
  );
}
