/** The parting: a centre line drawn down through the page's open space. */
export function Axis({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" data-axis className={`axis ${className}`} />;
}
