"use client";

import { useEffect, useRef } from "react";
import { watchOnce } from "@/components/ui/motion";

/**
 * Counts up once when scrolled into view. The final figure is what the server
 * renders and what assistive technology reads.
 */
export function CountUp({
  prefix,
  value,
  suffix,
}: {
  prefix: string;
  value: number;
  suffix: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = digits.current;
    if (
      !node ||
      !box.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let request = 0;
    const count = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1800);
        node.textContent = String(Math.round(value * (1 - (1 - t) ** 4)));
        if (t < 1) request = requestAnimationFrame(step);
      };
      request = requestAnimationFrame(step);
    };
    const stop = watchOnce(box.current, {
      onWait: () => (node.textContent = "0"),
      onSeen: count,
    });
    return () => {
      stop();
      cancelAnimationFrame(request);
      node.textContent = String(value);
    };
  }, [value]);

  const final = `${prefix}${value}${suffix}`;
  return (
    <span ref={box} className="relative inline-block whitespace-nowrap">
      {/* Holds the final width so nothing shifts while counting. */}
      <span aria-hidden="true" className="invisible">
        {final}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {prefix}
        <span ref={digits}>{value}</span>
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
