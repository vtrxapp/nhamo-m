import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { JournalIndex } from "@/components/sections/journal-index";
import { SampleNote } from "@/components/ui/brand";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "News and Journal",
  description:
    "Ideas, experiences and perspectives from a school that likes to think out loud.",
};

export default function JournalPage() {
  return (
    <>
      <PageHero
        title="Ideas, experiences and perspectives."
        photo={photos.benchStone}
        lede="Notes from classrooms, studios, gardens and the long walk between them."
      />
      <section
        data-tone="white"
        className="px-gutter pt-16 pb-section lg:pt-24"
      >
        <JournalIndex />
        <SampleNote className="mt-20 text-earth-deep">
          Sample writing, for demonstration.
        </SampleNote>
      </section>
    </>
  );
}
