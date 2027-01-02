import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { SampleNote } from "@/components/ui/brand";
import { TextLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [first, ...rest] = project.body;

  return (
    <article>
      <PageHero
        title={project.title}
        photo={project.photo}
        lede={project.summary}
        meta={<p>{project.category}</p>}
        morph={`project-${project.slug}`}
      />
      <div
        data-tone="ivory"
        className="grid gap-x-10 gap-y-14 px-gutter pt-section pb-section lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <Reveal>
            <p className="type-md max-w-[36ch]">{first}</p>
          </Reveal>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-7 max-w-[58ch] text-[1.125rem]">
              {paragraph}
            </p>
          ))}
          <h2 className="type-md mt-14">What learners practise</h2>
          <ul className="mt-5 max-w-[36rem]">
            {project.learn.map((item) => (
              <li key={item} className="border-t border-earth/45 py-3.5">
                {item}
              </li>
            ))}
          </ul>
          <SampleNote className="mt-8 max-w-[52ch] text-earth-deep">
            A fictional project, written to show how the school could tell this
            kind of story.
          </SampleNote>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Picture
            photo={project.second}
            sizes="(min-width: 1024px) 32vw, 92vw"
            className="aspect-[4/5] lg:sticky lg:top-28"
          />
        </div>
      </div>
      <nav
        aria-label="More projects"
        className="flex flex-wrap justify-between gap-x-10 gap-y-2 px-gutter pb-16"
      >
        <TextLink href="/projects">All projects</TextLink>
        <TextLink href={`/projects/${next.slug}`}>Next: {next.title}</TextLink>
      </nav>
    </article>
  );
}
