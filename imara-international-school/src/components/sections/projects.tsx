import { Reveal } from "@/components/ui/motion";
import { ProjectGrid } from "./project-grid";

export function Projects() {
  return (
    <section
      id="projects"
      data-tone="white"
      className="px-gutter pt-section pb-section"
    >
      <Reveal className="mb-16 lg:mb-28">
        <h2 className="type-xl max-w-[14ch] lg:ml-auto lg:text-right">
          Moments that become meaningful experiences.
        </h2>
      </Reveal>
      <ProjectGrid />
    </section>
  );
}
