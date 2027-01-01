import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { entries } from "@/data/journal";

export function Journal() {
  return (
    <section id="journal" data-tone-zone="light" className="bg-ivory pb-[var(--band)]" aria-labelledby="journal-title">
      <div className="shell">
        <SectionLabel n="09" aside="Short reads">Journal</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <div className="grid gap-12 pt-5 lg:grid-cols-12 lg:gap-8">
          <Lines id="journal-title" className="display display-lg lg:col-span-6" lines={["Notes for", "the days", <span key="c" className="opacity-60">in between.</span>]} />
          <div className="lg:col-span-6">
            {entries.map((e) => (
              <details key={e.title} name="journal" className="entry border-b border-espresso/45 first:border-t">
                <summary className="grid grid-cols-[1fr_auto] items-baseline gap-5 py-6">
                  <span>
                    <h3 className="font-serif text-[clamp(1.6rem,2.5vw,2.4rem)] leading-tight tracking-[-0.015em]">{e.title}</h3>
                    <span className="label mt-2.5 block opacity-80">{e.kind}, {e.read}</span>
                  </span>
                  <span aria-hidden="true" className="plus font-serif text-[2.2rem] leading-none text-msasa">+</span>
                </summary>
                <div className="max-w-[36rem] space-y-4 pb-8">{e.body.map((p) => <p key={p}>{p}</p>)}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
