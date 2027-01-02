/** Set as type, like lettering cut above a doorway. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`block leading-none ${className}`}>
      <span className="block font-display text-[1.85rem] leading-[0.8] font-semibold tracking-[0.2em]">
        IMARA
      </span>{" "}
      <span className="mt-2 block text-[0.72rem] leading-none font-medium tracking-[0.045em]">
        International School
      </span>
    </span>
  );
}

/** Small print that keeps demonstration content honest. */
export function SampleNote({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-[0.875rem] leading-relaxed ${className}`}>{children}</p>
  );
}
