import { ViewTransition } from "react";
import { Picture } from "@/components/ui/picture";
import { Arrow, SmartLink } from "@/components/ui/links";
import { projects } from "@/content/projects";

/** Each project has its own proportions and its own place on the page. */
const layout = [
  {
    place: "lg:col-span-7",
    ratio: "aspect-[4/3] lg:aspect-[3/2]",
    sizes: "(min-width: 1024px) 58vw, 92vw",
  },
  {
    place: "lg:col-span-4 lg:col-start-9 lg:mt-56",
    ratio: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 32vw, 92vw",
  },
  {
    place: "max-lg:mr-[16%] lg:col-span-4 lg:col-start-2",
    ratio: "aspect-[5/6]",
    sizes: "(min-width: 1024px) 32vw, 78vw",
  },
  {
    place: "lg:col-span-6 lg:col-start-7 lg:mt-32",
    ratio: "aspect-[6/5]",
    sizes: "(min-width: 1024px) 50vw, 92vw",
  },
  {
    place: "max-lg:ml-[16%] lg:col-span-4",
    ratio: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 32vw, 78vw",
  },
  {
    place: "lg:col-span-7 lg:col-start-6 lg:mt-24",
    ratio: "aspect-[4/3] lg:aspect-[3/2]",
    sizes: "(min-width: 1024px) 58vw, 92vw",
  },
];

export function ProjectGrid({
  heading: Heading = "h3",
}: {
  /** The level below whatever heading introduces the grid. */
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
      {projects.map((project, i) => (
        <li key={project.slug} className={layout[i].place}>
          <SmartLink
            href={`/projects/${project.slug}`}
            className="group/look block"
          >
            <ViewTransition
              name={`project-${project.slug}`}
              share="morph"
              default="none"
            >
              <div>
                <Picture
                  photo={project.photo}
                  sizes={layout[i].sizes}
                  className={layout[i].ratio}
                />
              </div>
            </ViewTransition>
            <p className="mt-5 text-earth-deep">{project.category}</p>
            <Heading className="type-lg mt-1">{project.title}</Heading>
            <p className="mt-3 max-w-[42ch]">{project.summary}</p>
            <span className="mt-2 inline-flex min-h-11 items-center gap-3 font-semibold">
              <span className="rule-link-quiet">Discover more</span>
              <Arrow />
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
