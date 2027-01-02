import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { SampleNote } from "@/components/ui/brand";
import { TextLink } from "@/components/ui/links";
import { Reveal } from "@/components/ui/motion";
import { articles } from "@/content/journal";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default async function ArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const index = articles.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const article = articles[index];
  const next = articles[(index + 1) % articles.length];
  const middle = Math.ceil(article.body.length / 2);
  const paragraphs = (from: number, to?: number) =>
    article.body.slice(from, to).map((paragraph) => (
      <p key={paragraph} className="mt-7">
        {paragraph}
      </p>
    ));

  return (
    <article data-tone="white">
      <PageHero
        title={article.title}
        photo={article.photo}
        meta={
          <p>
            {article.category}, {article.minutes} minute read
          </p>
        }
        morph={`article-${article.slug}`}
      />
      <div className="px-gutter pt-section pb-section">
        <div className="mx-auto max-w-[41rem] text-[1.1875rem] leading-[1.75]">
          <p className="type-md leading-[1.25]!">{article.excerpt}</p>
          {paragraphs(0, middle)}
        </div>
        <Reveal className="my-14 lg:my-24">
          <blockquote className="type-xl mx-auto max-w-[20ch] text-center text-balance">
            {article.quote}
          </blockquote>
        </Reveal>
        <div className="mx-auto max-w-[41rem] text-[1.1875rem] leading-[1.75]">
          {paragraphs(middle)}
          <SampleNote className="mt-12 text-earth-deep">
            A sample article, written for this demonstration.
          </SampleNote>
          <nav
            aria-label="More stories"
            className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-earth/45 pt-5 text-[1rem]"
          >
            <TextLink href="/journal">All stories</TextLink>
            <TextLink href={`/journal/${next.slug}`}>
              Next: {next.title}
            </TextLink>
          </nav>
        </div>
      </div>
    </article>
  );
}
