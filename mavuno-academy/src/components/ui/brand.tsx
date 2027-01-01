import { site } from "@/content/site";

/** The M, drawn as two nested chevrons between uprights. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 44V5.5L24 21 44 5.5V44" />
      <path d="M14.5 44V26L24 33.5 33.5 26V44" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Mark className="h-7 w-auto text-gold sm:h-8" />
      <span className="font-display text-[1.2rem] sm:text-[1.35rem] leading-none whitespace-nowrap">
        {site.name}
      </span>
    </span>
  );
}
