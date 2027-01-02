"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Scroll motion without an animation library, to keep the page light on slow
 * connections. Everything is visible in the HTML. Only once this code is
 * running does it hide what is still below the fold, so nobody waits for a
 * script to read the page. The movement itself is in globals.css.
 */

/** Calls back once, when the element first scrolls into view from below. */
export function watchOnce(
  element: Element,
  { onWait, onSeen }: { onWait: () => void; onSeen: () => void },
) {
  let waiting = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (waiting) onSeen();
        observer.disconnect();
      } else if (!waiting && entry.boundingClientRect.top > 0) {
        waiting = true;
        onWait();
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    return watchOnce(element, {
      onWait: () => (element.dataset.entrance = "waiting"),
      onSeen: () => (element.dataset.entrance = "seen"),
    });
  }, []);
  return ref;
}

type EntranceProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
};

const delayStyle = (delay: number) =>
  ({ "--delay": `${delay}s` }) as CSSProperties;

/** Text and small blocks: a short rise, once. */
export function Reveal({ children, className = "", delay = 0 }: EntranceProps) {
  return (
    <div
      ref={useEntrance()}
      className={`reveal ${className}`}
      style={delayStyle(delay)}
    >
      {children}
    </div>
  );
}

/**
 * Photography: uncovered by the chevron wipe. The observer sits on the outer
 * box because a fully clipped element never counts as visible.
 */
export function Wipe({ children, className = "", delay = 0 }: EntranceProps) {
  return (
    <div ref={useEntrance()} className={className} style={delayStyle(delay)}>
      <div className="wipe-in h-full">{children}</div>
    </div>
  );
}

/** Drifts its child against the scroll. The parent frame does the cropping. */
export function Parallax({
  children,
  className = "",
  amount = 6,
}: {
  children: ReactNode;
  className?: string;
  /** Travel in percent of the frame, each way. */
  amount?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = frame.current;
    if (!box || reducedMotion()) return;
    let request = 0;
    const draw = () => {
      request = 0;
      const { top, height } = box.getBoundingClientRect();
      const progress =
        (window.innerHeight - top) / (window.innerHeight + height);
      const y = (Math.min(1, Math.max(0, progress)) * 2 - 1) * amount;
      if (layer.current) {
        layer.current.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
      }
    };
    const onScroll = () => {
      request ||= requestAnimationFrame(draw);
    };
    // Only listens while the frame is near the screen.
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
  }, [amount]);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div
        ref={layer}
        className="parallax absolute inset-x-0"
        style={{ top: `-${amount + 1}%`, bottom: `-${amount + 1}%` }}
      >
        {children}
      </div>
    </div>
  );
}
