import { ViewTransition, type ReactNode } from "react";
import { Fill } from "@/components/ui/picture";
import type { Photo } from "@/content/photos";

/** The opening photograph of every inner page. */
export function PageHero({
  title,
  photo,
  lede,
  meta,
  morph,
}: {
  title: string;
  photo: Photo;
  lede?: ReactNode;
  meta?: ReactNode;
  /** Shares its picture with the card that led here. */
  morph?: string;
}) {
  const picture = (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 ${morph ? "" : "hero-settle"}`}>
        <Fill photo={photo} sizes="100vw" eager decorative />
      </div>
    </div>
  );
  return (
    <section className="relative isolate flex h-[88svh] min-h-[30rem] items-end overflow-hidden bg-forest text-ivory">
      <div className="absolute inset-0 -z-10">
        {morph ? (
          <ViewTransition name={morph} share="morph" default="none">
            {picture}
          </ViewTransition>
        ) : (
          picture
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(27_46_39/0.86)_0%,rgb(27_46_39/0.6)_40%,rgb(27_46_39/0.08)_78%,rgb(27_46_39/0.42)_100%)]" />
      </div>
      <div className="grid w-full gap-x-10 gap-y-6 px-gutter pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
        <div className="lg:col-span-8">
          {meta && <div className="hero-fade mb-5 text-sand-pale">{meta}</div>}
          <h1 className="type-xl">
            <span className="hero-line">
              <span style={{ "--i": 0 } as React.CSSProperties}>{title}</span>
            </span>
          </h1>
        </div>
        {lede && (
          <div className="hero-fade max-w-[44ch] text-[1.125rem] lg:col-span-4 lg:pb-3">
            {lede}
          </div>
        )}
      </div>
    </section>
  );
}
