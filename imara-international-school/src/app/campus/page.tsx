import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CampusGallery } from "@/components/sections/campus-gallery";
import { NextStep } from "@/components/sections/next-step";
import { SampleNote } from "@/components/ui/brand";
import { Reveal } from "@/components/ui/motion";
import { photos } from "@/content/photos";
import { spaces } from "@/content/school";

export const metadata: Metadata = {
  title: "Campus",
  description:
    "Stone, timber, shade and light: a walk through the buildings, courtyards and gardens of Imara.",
};

export default function CampusPage() {
  return (
    <>
      <PageHero
        title="Built for slow mornings and big ideas."
        photo={photos.campusPillars}
        lede="Stone, timber, shade and light. Every room has a door to the garden."
      />
      <section data-tone="ivory" className="pt-section pb-section">
        <Reveal className="px-gutter pb-16 lg:pb-28">
          <h2 className="type-xl max-w-[14ch] lg:ml-[33.333%]">
            Take the long way round.
          </h2>
          <p className="mt-6 max-w-[46ch] lg:ml-[33.333%]">
            Choose any photograph to see it full screen, then keep walking with
            the arrows or a swipe.
          </p>
        </Reveal>
        <CampusGallery />
      </section>

      <section
        data-tone="sand"
        className="grid gap-x-10 gap-y-10 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <Reveal className="lg:col-span-4">
          <h2 className="type-lg max-w-[10ch]">Eight kinds of space.</h2>
          <SampleNote className="mt-6 max-w-[38ch] text-earth-deep">
            This is a fictional campus. The list and photographs are examples,
            ready to be replaced with real facilities.
          </SampleNote>
        </Reveal>
        <ul className="lg:col-span-8">
          {Object.values(spaces).map((space) => (
            <li
              key={space.name}
              className="grid gap-x-10 gap-y-1 border-t border-earth/45 py-5 sm:grid-cols-2 sm:items-baseline"
            >
              <h3 className="type-md">{space.name}</h3>
              <p className="max-w-[38ch]">{space.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <NextStep photo={photos.pathEvening} title="See it in real light." />
    </>
  );
}
