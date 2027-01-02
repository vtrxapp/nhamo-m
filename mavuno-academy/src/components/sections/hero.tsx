"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/links";
import { FULL_BLEED } from "@/components/ui/photo";
import { Stage, useStage } from "@/components/ui/stage";
import { heroScenes } from "@/content/home";
import { site } from "@/content/site";

export function Hero() {
  const { index, previous, go } = useStage(heroScenes.length);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const [preload, setPreload] = useState(false);

  // The next scene waits its turn, so it never competes with the first screen
  // on a slow connection.
  const onFirstLoad = () => {
    setReady(true);
    window.setTimeout(() => setPreload(true), 2500);
  };

  return (
    <section
      data-hero
      aria-label="Welcome to Mavuno Academy"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-green-deep text-white"
    >
      <Stage
        photos={heroScenes}
        index={index}
        previous={previous}
        sizes={FULL_BLEED}
        preloadNext={preload}
        firstIsHero
        onFirstLoad={onFirstLoad}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-3 bg-[linear-gradient(to_top,rgb(11_40_33/0.94)_0%,rgb(11_40_33/0.7)_34%,rgb(11_40_33/0.12)_68%,rgb(11_40_33/0.5)_100%)]"
      />

      <div className="relative z-4 px-gutter pt-32">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h1 className="display-hero">
            <span className="hero-line">
              <span style={{ animationDelay: "0.15s" }}>Where potential</span>
            </span>
            <span className="hero-line">
              <span style={{ animationDelay: "0.27s" }}>
                becomes possibility.
              </span>
            </span>
          </h1>

          <div
            className="hero-appear mt-7 flex flex-col gap-7 lg:mt-0 lg:w-[clamp(22rem,28vw,26rem)] lg:shrink-0 lg:pb-3"
            style={{ animationDelay: "0.65s" }}
          >
            <p className="lede max-w-[36ch]">
              A place to discover your strengths, challenge your thinking and
              prepare for the future.
            </p>
            <div className="flex gap-3 max-lg:flex-wrap">
              <ButtonLink
                href="/#our-school"
                variant="gold"
                className="max-sm:flex-1 lg:flex-1 lg:px-2 whitespace-nowrap"
              >
                Explore Mavuno
              </ButtonLink>
              <ButtonLink
                href="/#enquiry"
                variant="outline"
                className="max-sm:flex-1 lg:flex-1 lg:px-2 whitespace-nowrap"
              >
                Admissions Enquiry
              </ButtonLink>
            </div>
          </div>
        </div>

        <div
          className="hero-appear mt-9 flex items-center gap-x-1 md:gap-x-10 border-t border-white/30 py-5 lg:mt-10"
          style={{ animationDelay: "0.85s" }}
        >
          <p className="small hidden whitespace-nowrap md:block">
            {site.location}
          </p>

          <div
            role="group"
            aria-label="Hero photographs"
            className="flex flex-1 items-center gap-4 md:max-w-md"
          >
            {heroScenes.map((scene, i) => (
              <button
                key={scene.label}
                type="button"
                onClick={() => go(i)}
                aria-current={i === index}
                className="small group flex-1 py-2.5 text-left"
              >
                <span
                  className={
                    i === index
                      ? "font-semibold"
                      : "text-white/80 transition-colors group-hover:text-white"
                  }
                >
                  {scene.label}
                </span>
                <span className="mt-2 block h-0.5 overflow-hidden bg-white/35">
                  {i === index && (
                    <span
                      key={`${index}-${ready}`}
                      className="block h-full origin-left bg-gold"
                      onAnimationEnd={() => go(index + 1)}
                      style={
                        ready
                          ? {
                              animation: "fill 7s linear both",
                              animationPlayState: paused ? "paused" : "running",
                            }
                          : undefined
                      }
                    />
                  )}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="grid size-11 shrink-0 place-items-center motion-reduce:hidden"
              aria-label={paused ? "Play photographs" : "Pause photographs"}
            >
              {paused ? (
                <Play aria-hidden="true" className="size-4" />
              ) : (
                <Pause aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>

          <a
            href="#our-school"
            className="small ml-auto flex items-center gap-4 whitespace-nowrap max-md:px-3"
          >
            <span className="max-md:sr-only">Scroll</span>
            <span
              aria-hidden="true"
              className="block h-9 w-px overflow-hidden bg-white/30"
            >
              <span className="block h-full w-px animate-[drip_2.4s_var(--ease-wipe)_infinite] bg-white" />
            </span>
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="frieze relative z-4 text-gold" />
    </section>
  );
}
