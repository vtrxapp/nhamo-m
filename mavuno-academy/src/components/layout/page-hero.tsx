import type { ReactNode } from "react";
import { FULL_BLEED, Photo } from "@/components/ui/photo";
import type { Photo as PhotoType } from "@/content/home";

/** Dark band at the top of every inner page, so the clear header stays legible. */
export function PageHero({
  title,
  meta,
  photo,
  children,
}: {
  title: string;
  meta?: ReactNode;
  photo?: PhotoType;
  children?: ReactNode;
}) {
  return (
    <div
      data-hero
      className={`relative flex items-end overflow-hidden bg-green text-white ${
        photo ? "min-h-[82svh]" : ""
      }`}
    >
      {photo && (
        <>
          <Photo
            photo={photo}
            sizes={FULL_BLEED}
            preload
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_40_33/0.94),rgb(11_40_33/0.45)_50%,rgb(11_40_33/0.5))]"
          />
        </>
      )}
      <div className="hero-appear relative px-gutter pt-40 pb-12 lg:pt-52 lg:pb-16">
        {meta && <div className="mb-4">{meta}</div>}
        <h1 className="display-xl max-w-[18ch]">{title}</h1>
        {children}
      </div>
    </div>
  );
}
