"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useId, useRef, type KeyboardEvent, type TouchEvent } from "react";
import { Reveal } from "@/components/ui/motion";
import { Stage, useStage } from "@/components/ui/stage";
import { campusSpaces } from "@/content/home";

export function Campus() {
  const { index, previous, go } = useStage(campusSpaces.length);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const space = campusSpaces[index];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = campusSpaces.length - 1;
    const target = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
    tabs.current[target]?.focus();
  };

  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = ({ touches }: TouchEvent) => {
    touch.current =
      touches.length === 1
        ? { x: touches[0].clientX, y: touches[0].clientY }
        : null;
  };
  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    if (!touch.current) return;
    const x = changedTouches[0].clientX - touch.current.x;
    const y = changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.3) {
      go(index + (x < 0 ? 1 : -1));
    }
  };

  return (
    <section
      id="campus"
      aria-labelledby="campus-heading"
      className="bg-green-deep text-white"
    >
      <Reveal className="flex flex-col gap-6 px-gutter pt-section pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <h2 id="campus-heading" className="display-xl max-w-[11ch]">
          Spaces that inspire possibility.
        </h2>
        <p className="max-w-[40ch] text-white/85">
          Concept photographs and descriptions. They suggest how a campus could
          be presented and do not show real Mavuno facilities.
        </p>
      </Reveal>

      <div className="relative">
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative aspect-4/5 touch-pan-y touch-pinch-zoom overflow-hidden sm:aspect-4/3 lg:aspect-auto lg:h-[min(92svh,960px)]"
        >
          <Stage
            photos={campusSpaces}
            index={index}
            previous={previous}
            sizes="100vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-3 bg-linear-to-t from-green-deep/95 via-green-deep/25 to-transparent lg:bg-linear-to-r lg:from-green-deep/95 lg:via-green-deep/65 lg:via-35%"
          />
          <div className="absolute inset-x-0 bottom-0 z-4 px-gutter pb-7 lg:left-auto lg:w-[30rem] lg:pb-14">
            <p
              key={index}
              className="display-md animate-[appear_0.7s_0.25s_var(--ease-out-soft)_both] lg:hidden"
            >
              {space.name}
            </p>
            <p
              key={space.name}
              className="lede mt-2 max-w-[32ch] animate-[appear_0.7s_0.35s_var(--ease-out-soft)_both] lg:ml-auto"
            >
              {space.text}
            </p>
          </div>
        </div>

        {/* Wide screens: a list of spaces over the photograph. */}
        <div
          role="tablist"
          aria-label="Campus spaces"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="absolute bottom-14 left-gutter z-4 hidden flex-col items-start lg:flex"
        >
          {campusSpaces.map((item, i) => (
            <button
              key={item.name}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => go(i)}
              className={`py-1.5 text-left font-display text-[clamp(1.9rem,2.9vw,3.1rem)] leading-[1.12] transition-[color,translate] duration-500 ease-out-soft ${
                i === index
                  ? "translate-x-4 text-gold"
                  : "text-white/75 hover:translate-x-2 hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Small screens: swipe, or step through with arrows. */}
        <div className="flex items-center justify-between px-gutter py-5 lg:hidden">
          <p aria-live="polite" className="small">
            <span className="sr-only">{space.name}, </span>
            {index + 1} of {campusSpaces.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous space"
              className="grid size-12 place-items-center border border-white/50 active:bg-white/15"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next space"
              className="grid size-12 place-items-center bg-gold text-green-deep active:bg-white"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
