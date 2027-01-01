/** Section number and name on the left, one quiet fact on the right. */
export function SectionLabel({ n, children, aside, as: Tag = "p" }: { n: string; children: string; aside?: string; as?: "p" | "h2" }) {
  return (
    <div className="label flex items-baseline justify-between gap-6 pt-5">
      <Tag><span className="tabular-nums">{n} / 10</span><span className="mx-2">·</span>{children}</Tag>
      {aside ? <p className="text-right">{aside}</p> : null}
    </div>
  );
}
