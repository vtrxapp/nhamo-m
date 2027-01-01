"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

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
  const inView = useInView(box, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = digits.current;
    if (!node || reduced) return;
    if (!inView) {
      node.textContent = "0";
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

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
