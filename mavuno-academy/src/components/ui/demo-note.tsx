import type { ReactNode } from "react";

/** Marks sample content so nobody mistakes it for fact. */
export function DemoNote({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`small flex items-start gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="mt-[0.45em] h-2 w-2 shrink-0 rotate-45 border border-current"
      />
      <span>{children}</span>
    </p>
  );
}
