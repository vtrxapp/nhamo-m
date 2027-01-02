import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/links";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

/*
 * The opening photograph, cropped separately for upright screens. Its frame is
 * sized like object-fit: cover, by hand, so that the lamps can be placed on
 * the windows in percentages and stay there at every screen size.
 */
const wide = getImageProps({
  ...photos.heroDusk,
  sizes: "(min-aspect-ratio: 16/9) 100vw, 178vh",
  quality: 60,
}).props;
const tall = getImageProps({
  src: photos.heroDuskTall.src,
  alt: photos.heroDusk.alt,
  sizes: "(max-aspect-ratio: 12/25) 100vw, 60vh",
  quality: 60,
}).props;

type Lamp = { x: number; y: number; w: number; h: number };
const lampsWide: Lamp[] = [
  { x: 27.6, y: 41, w: 9, h: 46 },
  { x: 42, y: 40, w: 12, h: 46 },
  { x: 58.6, y: 48, w: 5, h: 40 },
];
const lampsTall: Lamp[] = [
  { x: 28, y: 41, w: 34, h: 34 },
  { x: 86, y: 48, w: 16, h: 30 },
];

function Lamps({ lamps, className }: { lamps: Lamp[]; className: string }) {
  return (
    <div className={`hero-lamps absolute inset-0 ${className}`}>
      {lamps.map(({ x, y, w, h }) => (
        <span
          key={x}
          className="absolute -translate-1/2 mix-blend-screen"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${w}%`,
            height: `${h}%`,
            background:
              "radial-gradient(closest-side, rgb(255 178 84 / 0.5), rgb(240 140 50 / 0.2) 55%, transparent)",
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="sticky top-0 isolate h-svh min-h-[34rem] overflow-hidden bg-forest-deep text-ivory">
      <div className="hero-settle absolute inset-0 -z-20">
        <div className="absolute top-1/2 left-1/2 aspect-[16/9] h-[max(100%,56.25vw)] min-w-full -translate-1/2 portrait:aspect-[12/25] portrait:h-[max(100%,208.4vw)]">
          <picture>
            <source
              media="(orientation: portrait)"
              srcSet={tall.srcSet}
              sizes={tall.sizes}
            />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- art direction through getImageProps, which carries the alt text */}
            <img
              {...wide}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </picture>
          <Lamps lamps={lampsWide} className="portrait:hidden" />
          <Lamps lamps={lampsTall} className="landscape:hidden" />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(27_46_39/0.9)_0%,rgb(27_46_39/0.62)_34%,rgb(27_46_39/0.06)_64%,rgb(27_46_39/0.5)_100%)]" />

      <div className="sink flex h-full flex-col justify-end px-gutter pb-7 lg:pb-9">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className="type-hero lg:col-span-8">
            {["A place to", "grow into who", "you can become."].map(
              (line, i) => (
                <span key={line} className="hero-line">
                  <span style={{ "--i": i } as CSSProperties}>{line} </span>
                </span>
              ),
            )}
          </h1>
          <div className="hero-fade lg:col-span-4 lg:pb-3">
            <p className="max-w-[40ch] text-[1.0625rem] leading-[1.6]">
              {site.statement}
            </p>
            <div className="mt-6 flex gap-3">
              <ButtonLink
                href="#our-school"
                variant="ivory"
                className="max-sm:flex-auto max-sm:px-3!"
              >
                Discover Imara
              </ButtonLink>
              <ButtonLink
                href="/admissions"
                variant="line"
                className="max-sm:flex-auto max-sm:px-3!"
              >
                Explore Admissions
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="hero-fade mt-7 flex items-center justify-between border-t border-ivory/30 pt-4 text-[0.95rem] lg:mt-10">
          <p>Zimbabwe</p>
          <a
            href="#our-school"
            aria-label="Scroll to begin"
            className="flex items-center gap-3"
          >
            Scroll
            <span
              aria-hidden="true"
              className="relative block h-6 w-px bg-ivory/30"
            >
              <span className="scroll-cue absolute inset-0 bg-ivory" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
