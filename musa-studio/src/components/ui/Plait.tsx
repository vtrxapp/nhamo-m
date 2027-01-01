import { useId } from "react";

const STRANDS = "M2.4 1.2 6.6 8M9.6 8.2 5.4 15";

/** Flat-drawn plait. Also reads as the chevron frieze at Great Zimbabwe. */
export function PlaitMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 30" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M2.4 1.6 6.6 8M9.6 8.2 5.4 15M2.4 15.2 6.6 22M9.6 22.2 5.4 28.6" />
    </svg>
  );
}

export function PlaitLine({ vertical = true, className = "" }: { vertical?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={id} width="12" height="14" patternUnits="userSpaceOnUse" patternTransform={vertical ? undefined : "rotate(-90)"}>
          <path d={`${STRANDS}M2.4 15.2 6.6 22M9.6 -5.8 5.4 1`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
