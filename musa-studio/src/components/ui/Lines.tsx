import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  id?: string;
  delay?: number;
  /** Set when a parent animates the lines itself */
  bare?: boolean;
};

/** A headline with authored line breaks; each line rises from its own mask. */
export function Lines({ as: Tag = "h2", lines, className, id, delay, bare }: Props) {
  return (
    <Tag
      id={id}
      className={className}
      data-lines={bare ? undefined : ""}
      style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}
    >
      {lines.map((line, i) => (
        <span className="line" key={i} style={{ "--i": i } as CSSProperties}>
          <span>
            {line}
            {i < lines.length - 1 ? " " : null}
          </span>
        </span>
      ))}
    </Tag>
  );
}
