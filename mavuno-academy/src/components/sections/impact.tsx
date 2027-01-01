import { DemoNote } from "@/components/ui/demo-note";
import { stats } from "@/content/home";
import { CountUp } from "./count-up";

export function Impact() {
  const [lead, ...rest] = stats;

  return (
    <section
      aria-labelledby="impact-heading"
      className="overflow-hidden bg-green px-gutter py-section text-white"
    >
      <h2 id="impact-heading" className="sr-only">
        Our impact
      </h2>
      <div className="grid gap-y-14 lg:grid-cols-12 lg:items-end lg:gap-x-10">
        <dl className="flex flex-col-reverse lg:col-span-7">
          <dt className="lede mt-2 lg:mt-6">
            {lead.label}
            <span className="small block text-gold">{lead.note}</span>
          </dt>
          <dd className="-ml-[0.04em] font-display text-[clamp(8.5rem,26vw,27rem)] leading-[0.82] tracking-[-0.04em]">
            <CountUp {...lead} />
          </dd>
        </dl>

        <dl className="lg:col-span-5">
          {rest.map((stat) => (
            <div
              key={stat.label}
              className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-end gap-5 border-t border-white/25 py-6 lg:py-7"
            >
              <dt className="order-2 pb-1.5 leading-snug">
                {stat.label}
                <span className="small mt-1 block text-gold">{stat.note}</span>
              </dt>
              <dd className="font-display text-[clamp(4rem,8vw,8rem)] leading-[0.9] tracking-[-0.03em]">
                <CountUp {...stat} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <DemoNote className="mt-14 max-w-[62ch] text-white/85">
        These figures are placeholders that show how the section works. They do
        not describe a real school and have not been verified.
      </DemoNote>
    </section>
  );
}
