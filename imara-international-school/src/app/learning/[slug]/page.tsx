import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { NextStep } from "@/components/sections/next-step";
import { SampleNote } from "@/components/ui/brand";
import { TextLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { stages } from "@/content/stages";

// Anything not listed is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return stages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/learning/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const stage = stages.find((item) => item.slug === slug);
  return stage ? { title: stage.name, description: stage.intro } : {};
}

export default async function StagePage({
  params,
}: PageProps<"/learning/[slug]">) {
  const { slug } = await params;
  const index = stages.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const stage = stages[index];
  const next = stages[index + 1];

  return (
    <>
      <PageHero
        title={stage.name}
        photo={stage.photo}
        lede={stage.short}
        meta={<p>{stage.range}</p>}
        morph={`stage-${stage.slug}`}
      />
      <section data-tone="ivory" className="px-gutter pt-section pb-section">
        <Reveal>
          <p className="type-lg max-w-[26ch]">{stage.intro}</p>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-14 lg:mt-28 lg:grid-cols-12 lg:items-end">
          <Picture
            photo={stage.second}
            sizes="(min-width: 1024px) 42vw, 92vw"
            className="aspect-[4/5] lg:col-span-5"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="type-md">What the days are like</h2>
            <ul className="mt-6">
              {stage.days.map((day) => (
                <li key={day.title} className="border-t border-earth/45 py-6">
                  <h3 className="type-sm">{day.title}</h3>
                  <p className="mt-1 max-w-[48ch]">{day.text}</p>
                </li>
              ))}
            </ul>
            <h2 className="type-md mt-10">Areas of learning</h2>
            <p className="mt-4 max-w-[48ch] border-t border-earth/45 pt-5">
              {stage.areas.join(", ")}.
            </p>
            <SampleNote className="mt-5 max-w-[54ch] text-earth-deep">
              Concept outline. The school will confirm its curriculum and
              subjects.
            </SampleNote>
          </div>
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-earth/45 pt-6">
          <TextLink href="/learning">All stages</TextLink>
          {next && (
            <TextLink href={`/learning/${next.slug}`}>
              Next: {next.name}
            </TextLink>
          )}
        </div>
      </section>
      <NextStep photo={stages[(index + 2) % stages.length].photo} />
    </>
  );
}
