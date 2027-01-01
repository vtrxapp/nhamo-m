"use client";

import {
  LazyMotion,
  MotionConfig,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

const loadFeatures = () =>
  import("motion/react").then((module) => module.domAnimation);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

const soft = [0.22, 0.8, 0.24, 1] as const;

/** Text and small blocks: a short rise, once. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: soft }}
    >
      {children}
    </m.div>
  );
}

const closed = "polygon(0% -14%, 100% -14%, 100% -14%, 50% 0%, 0% -14%)";
const open = "polygon(0% -14%, 100% -14%, 100% 100%, 50% 114%, 0% 100%)";

/**
 * Photography: uncovered by the chevron wipe. The observer sits on the outer
 * box because a fully clipped element never counts as visible.
 */
export function Wipe({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      initial="closed"
      whileInView="open"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      <m.div
        className="wipe-in h-full"
        variants={{ closed: { clipPath: closed }, open: { clipPath: open } }}
        transition={{ duration: 1.2, delay, ease: [0.7, 0, 0.18, 1] }}
      >
        {children}
      </m.div>
    </m.div>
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
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${amount}%`, `${amount}%`],
  );

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <m.div
        className="parallax absolute inset-x-0"
        style={{ y, top: `-${amount + 1}%`, bottom: `-${amount + 1}%` }}
      >
        {children}
      </m.div>
    </div>
  );
}
