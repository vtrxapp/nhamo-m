import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { DemoNote } from "@/components/ui/demo-note";
import { ArrowLink, ButtonLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { stages } from "@/content/stages";

// Anything not listed below is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return stages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/academics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const stage = stages.find((item) => item.slug === slug);
  return stage ? { title: stage.name, description: stage.intro } : {};
}

export default async function StagePage({
  params,
}: PageProps<"/academics/[slug]">) {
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
        meta={<p className="text-gold">{stage.range} (placeholder)</p>}
      />

      <section className="grid gap-y-12 px-gutter pt-section pb-section lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="lg:col-span-5">
          <p className="display-md max-w-[24ch] leading-[1.3]! text-green">
            {stage.intro}
          </p>
          <DemoNote className="mt-8 max-w-[44ch] text-stone">
            Concept content. Curriculum details, subjects and examination boards
            can be added once the school confirms them.
          </DemoNote>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          {stage.focus.map((item) => (
            <Reveal key={item.title} className="border-t border-green/30 py-8">
              <h2 className="display-md text-green">{item.title}</h2>
              <p className="mt-3 max-w-[56ch]">{item.text}</p>
            </Reveal>
          ))}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-green/30 pt-8">
            <ButtonLink href="/#enquiry" variant="green">
              Enquire about this stage
            </ButtonLink>
            {next ? (
              <ArrowLink
                href={`/academics/${next.slug}`}
                className="text-green"
              >
                Next: {next.name}
              </ArrowLink>
            ) : (
              <ArrowLink href="/#academics" className="text-green">
                All programmes
              </ArrowLink>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
