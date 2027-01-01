import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { DemoNote } from "@/components/ui/demo-note";
import { ArrowLink } from "@/components/ui/links";
import { articles, formatDate } from "@/content/news";

// Anything not listed below is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default async function ArticlePage({
  params,
}: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const index = articles.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const article = articles[index];
  const next = articles[(index + 1) % articles.length];

  return (
    <article>
      <PageHero
        title={article.title}
        photo={article.photo}
        meta={
          <p>
            <span className="text-gold">{article.category}</span>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
        }
      />
      <div className="mx-auto max-w-[44rem] px-5 pt-16 pb-section lg:pt-24">
        <DemoNote className="text-stone">
          Demonstration article. This event is fictional.
        </DemoNote>
        <p className="display-md mt-8 leading-[1.3]! text-green">
          {article.excerpt}
        </p>
        {article.body.map((paragraph) => (
          <p key={paragraph} className="mt-6 text-lg">
            {paragraph}
          </p>
        ))}
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-green/30 pt-6 text-green">
          <ArrowLink href="/#news">All news</ArrowLink>
          <ArrowLink href={`/news/${next.slug}`}>
            Next: {next.category}
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
