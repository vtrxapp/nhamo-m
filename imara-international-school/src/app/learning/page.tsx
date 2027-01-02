import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { NextStep } from "@/components/sections/next-step";
import { SampleNote } from "@/components/ui/brand";
import { Arrow, SmartLink } from "@/components/ui/links";
import { Picture } from "@/components/ui/picture";
import { photos } from "@/content/photos";
import { stages } from "@/content/stages";

export const metadata: Metadata = {
  title: "Learning",
  description:
    "Four stages, from early childhood to Advanced Level, connected by one shared purpose.",
};

export default function LearningPage() {
  return (
    <>
      <PageHero
        title="Learning, in every form."
        photo={photos.libraryCurve}
        lede="Four stages with their own character, connected so that no child has to start again."
      />
      <section data-tone="ivory" className="px-gutter pt-section pb-section">
        <ol className="grid gap-y-20 lg:gap-y-36">
          {stages.map((stage, i) => (
            <li key={stage.slug}>
              <SmartLink
                href={`/learning/${stage.slug}`}
                className="group/look grid gap-x-10 gap-y-7 lg:grid-cols-12 lg:items-end"
              >
                <ViewTransition
                  name={`stage-${stage.slug}`}
                  share="morph"
                  default="none"
                >
                  <div
                    className={
                      i % 2
                        ? "lg:order-2 lg:col-span-6 lg:col-start-7"
                        : "lg:col-span-6"
                    }
                  >
                    <Picture
                      photo={stage.photo}
                      sizes="(min-width: 1024px) 48vw, 92vw"
                      className="aspect-[6/5]"
                      eager={i === 0}
                    />
                  </div>
                </ViewTransition>
                <div
                  className={
                    i % 2
                      ? "lg:col-span-5 lg:col-start-1 lg:row-start-1"
                      : "lg:col-span-5 lg:col-start-8"
                  }
                >
                  <p className="text-earth-deep">{stage.range}</p>
                  <h2 className="type-xl mt-2">{stage.name}</h2>
                  <p className="mt-5 max-w-[44ch]">{stage.intro}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-3 font-semibold">
                    <span className="rule-link-quiet">Learn more</span>
                    <Arrow />
                  </span>
                </div>
              </SmartLink>
            </li>
          ))}
        </ol>
        <SampleNote className="mt-20 max-w-[60ch] text-earth-deep">
          Ages and year groups are examples. Curriculum, examination boards and
          accreditation are left for the school to confirm.
        </SampleNote>
      </section>
      <NextStep photo={photos.scholarGlobe} />
    </>
  );
}
