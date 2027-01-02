"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Scroll motion without an animation library, to keep the page light on slow
 * connections. Everything is visible in the HTML. Only once this code is
 * running does it hide what is still below the fold, so nobody waits for a
 * script before they can read. The movement itself is in globals.css.
 */

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Marks an element "waiting" below the fold, then "seen" as it arrives. */
function useEntrance<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    let waiting = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (waiting) element.dataset.entrance = "seen";
          observer.disconnect();
        } else if (entry.boundingClientRect.top > 0) {
          if (!waiting) element.dataset.entrance = "waiting";
          waiting = true;
        } else if (waiting) {
          // Jumped past it: show it without ceremony.
          element.dataset.entrance = "seen";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const delayStyle = (delay: number) =>
  ({ "--delay": `${delay}s` }) as CSSProperties;

type EntranceProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
};

/** Text and small blocks: a short rise, once. */
export function Reveal({ children, className = "", delay = 0 }: EntranceProps) {
  return (
    <div
      ref={useEntrance<HTMLDivElement>()}
      className={`reveal ${className}`}
      style={delayStyle(delay)}
    >
      {children}
    </div>
  );
}

/**
 * Photographs: four shutters in the paper colour narrow to nothing, like light
 * arriving between stone columns. Needs a positioned, sized className.
 */
export function Shutters({
  children,
  className = "",
  delay = 0,
}: EntranceProps) {
  return (
    <div
      ref={useEntrance<HTMLDivElement>()}
      className={`relative overflow-hidden ${className}`}
      style={delayStyle(delay)}
    >
      {children}
      <span className="shutters" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={{ "--i": i } as CSSProperties} />
        ))}
      </span>
    </div>
  );
}

/**
 * Lets a photograph drift inside its frame as the page moves. Browsers with
 * scroll-driven animations do this in CSS alone; the rest get this small
 * script, so it looks the same on every phone.
 */
export function Drift({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = frame.current;
    const layer = box?.firstElementChild as HTMLElement | null;
    if (
      !box ||
      !layer ||
      reducedMotion() ||
      CSS.supports("animation-timeline: view()")
    ) {
      return;
    }
    let request = 0;
    const draw = () => {
      request = 0;
      const { top, height } = box.getBoundingClientRect();
      const progress =
        (window.innerHeight - top) / (window.innerHeight + height);
      const y = Math.min(1, Math.max(0, progress)) * 10 - 5;
      layer.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      request ||= requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.removeEventListener("scroll", onScroll);
        if (entry.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          draw();
        }
      },
      { rootMargin: "10% 0px" },
    );
    observer.observe(box);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(request);
    };
  }, []);

  return (
    <div ref={frame} className={`drift overflow-hidden ${className}`}>
      <div className="absolute inset-x-0 -inset-y-[7%]">{children}</div>
    </div>
  );
}
