import Image from "next/image";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { shots, type Shot } from "@/data/images";

const principles = [
  { n: "01", name: "Craft", shona: "Unyanzvi", text: "Clean parts, even tension, finished ends. Work that still looks considered in week four.", shot: shots.braidsMacro, drop: "" },
  { n: "02", name: "Care", shona: "Hanya", text: "We look at your hair before we touch it, and tell you honestly what it needs first.", shot: shots.treatmentOil, drop: "md:mt-28" },
  { n: "03", name: "Confidence", shona: "Chivimbo", text: "You should recognise yourself in the mirror. Only more so.", shot: shots.curlsLaugh, drop: "md:mt-56" },
];

/** A photograph cut like a msasa leaf, set inside a line of type. */
function Leaf({ shot, at }: { shot: Shot; at?: string }) {
  return (
    <span className="leaf">
      <Image src={shot.src} alt="" fill sizes="(min-width: 768px) 180px, 110px" quality={68} style={{ objectPosition: at ?? shot.at }} />
    </span>
  );
}

export function Philosophy() {
  return (
    <section id="studio" aria-label="Our studio">
      <div data-tone-zone="light" className="shell overflow-hidden bg-ivory pb-[var(--band)]">
        <SectionLabel n="02" aside="Harare">Our studio</SectionLabel>
        <Axis className="h-[clamp(4rem,9vw,9rem)]" />
        <Lines
          as="h3"
          className="display py-6 text-[clamp(2.75rem,7.1vw,8rem)] !leading-[1.02]"
          lines={[
            <span key="a">A house for <Leaf shot={shots.knotlessHoney} at="45% 42%" /> braids,</span>,
            <span key="b">for curls <Leaf shot={shots.curlsField} at="50% 26%" /> and locs, <Leaf shot={shots.locsShirt} at="50% 40%" /></span>,
            <em key="c">shaped around you.</em>,
          ]}
        />
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />

        <div className="grid gap-y-12 border-t border-espresso pt-6 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-5">
            <Photo shot={shots.afroCoat} drift sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[4/5]" />
          </div>
          <div className="flex flex-col justify-between gap-14 md:col-span-5 md:col-start-7">
            <div data-rise className="space-y-6 text-[clamp(1.2rem,1.75vw,1.75rem)] leading-[1.42] tracking-[-0.015em]">
              <p>MUSA STUDIO was imagined for women who plan their week around their hair, and deserve a place that plans around them.</p>
              <p className="opacity-70">A chair that is ready when you arrive. Someone who listens before they part. No lost afternoons, and no surprises when you pay.</p>
            </div>
            <div className="grid grid-cols-5 items-end gap-5">
              <Photo shot={shots.interiorDark} delay={0.15} sizes="(min-width: 768px) 24vw, 56vw" className="col-span-3 aspect-square" />
              <p data-rise className="note col-span-2">Our rust is borrowed from the msasa tree, whose new leaves arrive red each spring, just before the rains.</p>
            </div>
          </div>
        </div>
      </div>

      <div data-tone-zone="dark" className="shell overflow-hidden bg-espresso pb-[var(--band)] text-ivory">
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <Lines as="h3" className="display display-lg py-5" lines={["Three things", <span key="b" className="opacity-60">we never rush.</span>]} />
        <ul className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-x-5 gap-y-14 md:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.n} className={`${p.drop} ${["max-md:mr-[18%]", "max-md:ml-[18%]", "max-md:mr-[18%]"][i]}`}>
              <Photo shot={p.shot} delay={i * 0.12} sizes="(min-width: 768px) 32vw, 78vw" className="aspect-[4/5]" />
              <p className="label mt-4 flex justify-between"><span>{p.n}</span><span lang="sn" className="text-champagne">{p.shona}</span></p>
              <h4 className="display mt-4 text-[clamp(2.6rem,4.2vw,4.4rem)]">{p.name}</h4>
              <p className="mt-3 max-w-[20rem] opacity-85">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
