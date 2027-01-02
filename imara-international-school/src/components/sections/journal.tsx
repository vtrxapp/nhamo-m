import { ViewTransition } from "react";
import { Reveal } from "@/components/ui/motion";
import { Picture } from "@/components/ui/picture";
import { SmartLink, TextLink } from "@/components/ui/links";
import { SampleNote } from "@/components/ui/brand";
import { articles } from "@/content/journal";

export function Journal() {
  const [lead, ...rest] = articles;
  return (
    <section
      id="journal"
      data-tone="white"
      className="px-gutter pt-section pb-section"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <h2 className="type-xl max-w-[15ch]">
          Ideas, experiences and perspectives.
        </h2>
        <TextLink href="/journal">All stories</TextLink>
      </Reveal>

      <div className="mt-14 grid gap-x-10 gap-y-14 lg:mt-24 lg:grid-cols-12">
        <SmartLink
          href={`/journal/${lead.slug}`}
          className="group/look block lg:col-span-6"
        >
          <ViewTransition
            name={`article-${lead.slug}`}
            share="morph"
            default="none"
          >
            <div>
              <Picture
                photo={lead.photo}
                sizes="(min-width: 1024px) 48vw, 92vw"
                className="aspect-[5/6]"
              />
            </div>
          </ViewTransition>
          <p className="mt-5 text-earth-deep">{lead.category}</p>
          <h3 className="type-lg mt-1 max-w-[14ch]">{lead.title}</h3>
          <p className="mt-3 max-w-[46ch]">{lead.excerpt}</p>
        </SmartLink>

        <ul className="lg:col-span-5 lg:col-start-8 lg:self-end">
          {rest.map((article) => (
            <li key={article.slug} className="border-t border-earth/45">
              <SmartLink
                href={`/journal/${article.slug}`}
                className="group/look grid grid-cols-[1fr_6.5rem] gap-5 py-6 sm:grid-cols-[1fr_9rem]"
              >
                <div>
                  <p className="text-quiet text-earth-deep">
                    {article.category}
                  </p>
                  <h3 className="type-md mt-1">
                    <span className="rule-link-quiet pb-0!">
                      {article.title}
                    </span>
                  </h3>
                </div>
                <Picture
                  photo={article.photo}
                  sizes="9rem"
                  className="aspect-[4/5]"
                  decorative
                  still
                />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
      <SampleNote className="mt-12 text-earth-deep">
        Sample writing, for demonstration.
      </SampleNote>
    </section>
  );
}
