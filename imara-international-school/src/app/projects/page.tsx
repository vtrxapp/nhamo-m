import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { NextStep } from "@/components/sections/next-step";
import { ProjectGrid } from "@/components/sections/project-grid";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "Projects and Experiences",
  description:
    "Six projects that show how learning at Imara turns into something real.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects and experiences."
        photo={photos.drummers}
        lede="Moments that become meaningful experiences."
      />
      <section data-tone="white" className="px-gutter pt-section pb-section">
        <ProjectGrid heading="h2" />
      </section>
      <NextStep photo={photos.artClass} />
    </>
  );
}
