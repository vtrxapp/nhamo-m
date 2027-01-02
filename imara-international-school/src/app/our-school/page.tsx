import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { NextStep } from "@/components/sections/next-step";
import { SampleNote } from "@/components/ui/brand";
import { TextLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { photos } from "@/content/photos";
import { educators, values } from "@/content/school";

export const metadata: Metadata = {
  title: "Our School",
  description:
    "The thinking behind Imara International School: its name, its values and the people who shape it.",
};

export default function OurSchoolPage() {
  return (
    <>
      <PageHero
        title="A school that feels like somewhere."
        photo={photos.campusFacade}
        lede="Proudly African, rooted in Zimbabwe, and curious about everywhere else."
      />

      <section
        data-tone="ivory"
        className="grid gap-x-10 gap-y-14 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <Reveal className="lg:col-span-6">
          <h2 className="type-xl">Imara means strong.</h2>
          <div className="mt-8 grid max-w-[50ch] gap-5 text-[1.125rem]">
            <p>
              The word is Swahili. It describes something firm and steady, like
              a wall that has been built well or a friend who stays.
            </p>
            <p>
              It is the quality we hope a child carries out of the gate: steady
              enough to be curious, and confident enough to be kind.
            </p>
            <p>
              So the school is built that way too. Stone that holds the cool of
              the morning. Timber that softens a loud corridor. Gardens that
              take years, and are worth it.
            </p>
          </div>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Picture
            photo={photos.stoneColumn}
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="aspect-[4/5]"
          />
        </div>
      </section>

      <section
        data-tone="sand"
        className="grid gap-x-10 gap-y-12 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="type-xl max-w-[9ch]">What we hold on to.</h2>
            </Reveal>
            <Picture
              photo={photos.seniors}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="mt-10 aspect-[6/5] lg:w-[85%]"
              still
            />
          </div>
        </div>
        <ul className="lg:col-span-7">
          {values.map((value) => (
            <li
              key={value.name}
              className="grid gap-x-10 gap-y-1 border-t border-earth/45 py-6 sm:grid-cols-2 sm:items-baseline lg:py-8"
            >
              <h3 className="type-md">{value.name}</h3>
              <p className="max-w-[36ch]">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section data-tone="ivory" className="pt-section pb-section">
        <div className="px-gutter">
          <Reveal>
            <h2 className="type-xl max-w-[13ch]">
              People first, then everything else.
            </h2>
          </Reveal>
        </div>
        <div className="mt-14 lg:mt-20 lg:pr-[16vw]">
          <Picture
            photo={photos.teacherDesk}
            sizes="(min-width: 1024px) 84vw, 100vw"
            className="aspect-[5/4] lg:aspect-[2/1]"
          />
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 px-gutter lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {educators.map((person) => (
            <li key={person.name} className="border-t border-earth/45 pt-5">
              <h3 className="type-sm">{person.name}</h3>
              <p className="text-quiet text-earth-deep">{person.role}</p>
              <p className="mt-3 leading-[1.55]">‘{person.quote}’</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-12 gap-y-4 px-gutter">
          <TextLink href="/#people">Meet the community</TextLink>
          <SampleNote className="max-w-[48ch] text-earth-deep">
            Sample profiles. These people and their words are invented.
          </SampleNote>
        </div>
      </section>

      <NextStep photo={photos.entranceCourt} />
    </>
  );
}
