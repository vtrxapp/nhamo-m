"use client";

import { useState } from "react";
import { SmartLink } from "@/components/ui/links";
import { Picture } from "@/components/ui/picture";
import { articles, categories } from "@/content/journal";

type Filter = "All" | (typeof categories)[number];

const places = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-40",
  "lg:col-span-4 lg:col-start-2",
  "lg:col-span-6 lg:col-start-7 lg:mt-24",
  "lg:col-span-5",
  "lg:col-span-5 lg:col-start-8 lg:mt-32",
];
const ratios = [
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[5/6]",
  "aspect-[6/5]",
  "aspect-square",
  "aspect-[4/5]",
];

export function JournalIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = articles.filter(
    (article) => filter === "All" || article.category === filter,
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter stories by category"
        className="strip -mx-[var(--spacing-gutter)] flex gap-7 overflow-x-auto px-gutter lg:gap-10"
      >
        {(["All", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`min-h-12 shrink-0 font-medium transition-colors duration-500 ${
              filter === category ? "" : "text-earth-deep"
            }`}
          >
            <span
              className={
                filter === category
                  ? "rule-link-quiet bg-size-[100%_1px]!"
                  : "rule-link-quiet"
              }
            >
              {category}
            </span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "story" : "stories"}
      </p>
      <ul
        key={filter}
        className="mt-12 grid gap-x-10 gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-y-28"
      >
        {shown.map((article, i) => (
          <li
            key={article.slug}
            className={shown.length > 1 ? places[i % 6] : "lg:col-span-8"}
          >
            <SmartLink
              href={`/journal/${article.slug}`}
              className="group/look block"
            >
              <Picture
                photo={article.photo}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className={shown.length > 1 ? ratios[i % 6] : "aspect-[3/2]"}
              />
              <p className="mt-5 text-earth-deep">
                {article.category}, {article.minutes} minute read
              </p>
              <h2 className="type-lg mt-1 max-w-[18ch]">
                <span className="rule-link-quiet pb-0!">{article.title}</span>
              </h2>
              <p className="mt-3 max-w-[46ch]">{article.excerpt}</p>
            </SmartLink>
          </li>
        ))}
      </ul>
    </>
  );
}
