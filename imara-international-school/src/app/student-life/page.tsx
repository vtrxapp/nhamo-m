import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { NextStep } from "@/components/sections/next-step";
import { SampleNote } from "@/components/ui/brand";
import { TextLink } from "@/components/ui/links";
import { Picture } from "@/components/ui/picture";
import { photos } from "@/content/photos";
import { experiences } from "@/content/school";

export const metadata: Metadata = {
  title: "Student Life",
  description:
    "Sport, music, art, science, clubs, leadership and community projects at Imara.",
};

const places = [
  "lg:col-span-7 lg:-ml-[var(--spacing-gutter)]",
  "max-lg:mr-[20%] lg:col-span-4 lg:col-start-9 lg:mt-40",
  "lg:col-span-7 lg:col-start-2",
  "lg:col-span-6 lg:col-start-7 lg:-mr-[var(--spacing-gutter)]",
  "max-lg:ml-[20%] lg:col-span-4 lg:col-start-2 lg:-mt-32",
  "lg:col-span-6 lg:col-start-7 lg:mt-20",
  "lg:col-span-8 lg:col-start-3",
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        title="Life beyond lessons."
        photo={photos.footballDusk}
        lede="The part of school that people remember: teams, rehearsals, experiments and the walk home."
      />
      <section data-tone="ivory" className="px-gutter pt-section pb-section">
        <ul className="grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-28">
          {experiences.map((item, i) => (
            <li key={item.name} className={places[i]}>
              <figure>
                <Picture
                  photo={item.photo}
                  sizes={
                    item.shape === "wide"
                      ? "(min-width: 1024px) 58vw, 92vw"
                      : "(min-width: 1024px) 32vw, 74vw"
                  }
                  className={
                    item.shape === "wide" ? "aspect-[4/3]" : "aspect-[4/5]"
                  }
                />
                <figcaption className={i === 0 ? "lg:pl-gutter" : undefined}>
                  <h2 className="type-lg mt-5">{item.name}</h2>
                  <p className="mt-1">{item.text}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-x-12 gap-y-4 border-t border-earth/45 pt-6">
          <TextLink href="/projects">Projects and experiences</TextLink>
          <SampleNote className="max-w-[48ch] text-earth-deep">
            Concept activities, shown as examples of what a school could offer.
          </SampleNote>
        </div>
      </section>
      <NextStep photo={photos.dance} />
    </>
  );
}
