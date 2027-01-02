import { SmartLink } from "@/components/ui/links";
import { ArrowRight } from "lucide-react";
import { DemoNote } from "@/components/ui/demo-note";
import { Reveal, Wipe } from "@/components/ui/motion";
import { Photo } from "@/components/ui/photo";
import { articles, formatDate, type Article } from "@/content/news";

function Meta({ article }: { article: Article }) {
  return (
    <p className="small">
      <span className="font-semibold text-bronze">{article.category}</span>
      <span aria-hidden="true" className="mx-2 text-stone">
        /
      </span>
      <time dateTime={article.date} className="text-stone">
        {formatDate(article.date)}
      </time>
    </p>
  );
}

function ReadMore() {
  return (
    <span className="mt-3 inline-flex items-center gap-2.5 font-semibold text-green">
      <span className="link-line">Read more</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4.5 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5"
      />
    </span>
  );
}

export function News() {
  const [lead, ...rest] = articles;

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="px-gutter pt-section pb-section"
    >
      <Reveal className="flex flex-col gap-5 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
        <h2 id="news-heading" className="display-lg text-green">
          What&rsquo;s happening at Mavuno.
        </h2>
        <DemoNote className="max-w-[36ch] text-stone">
          Sample articles. These events and dates are demonstration content.
        </DemoNote>
      </Reveal>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <article className="lg:col-span-7">
          <SmartLink
            href={`/news/${lead.slug}`}
            className="group block lg:sticky lg:top-28"
          >
            <Wipe>
              <div className="zoom relative aspect-4/3 overflow-hidden">
                <Photo
                  photo={lead.photo}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                />
              </div>
            </Wipe>
            <div className="pt-6">
              <Meta article={lead} />
              <h3 className="display-lg mt-2.5 max-w-[18ch]">{lead.title}</h3>
              <p className="lede mt-4 max-w-[48ch]">{lead.excerpt}</p>
              <ReadMore />
            </div>
          </SmartLink>
        </article>

        <ul className="border-t border-charcoal/25 lg:col-span-5">
          {rest.map((article) => (
            <li key={article.slug} className="border-b border-charcoal/25">
              <SmartLink
                href={`/news/${article.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_clamp(96px,11vw,168px)] gap-5 py-6"
              >
                <div>
                  <Meta article={article} />
                  <h3 className="mt-2 font-display text-[1.35rem] leading-[1.2]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-[0.975rem] leading-normal max-sm:hidden">
                    {article.excerpt}
                  </p>
                  <ReadMore />
                </div>
                <div className="zoom relative aspect-4/5 self-start overflow-hidden">
                  <Photo photo={article.photo} sizes="320px" />
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
