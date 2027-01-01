"use client";

import Image from "next/image";
import { useRef } from "react";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { shots } from "@/data/images";
import { scrollToY, useGsap } from "@/lib/motion";

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const asTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`;

const stages = [
  { name: "Consultation", time: "09:00", title: ["First, we", "listen."], text: "Tea, a mirror and ten honest minutes. What you want, what your hair can carry, what it will cost.", shot: shots.stylistWindow, wide: true },
  { name: "Preparation", time: "09:20", title: ["Then, water", "and quiet."], text: "Cleanse, condition, detangle from the ends up. Most of a good style happens here.", shot: shots.basins, wide: false },
  { name: "Styling", time: "10:15", title: ["Section", "by section."], text: "Four hands when the style asks for it. Breaks when you ask for them. Nothing pulled tighter than it should be.", shot: shots.cornrowsAtWork, wide: true },
  { name: "The final look", time: "14:30", title: ["And there", "you are."], text: "Edges, oil, a last look from every angle. You leave with care notes on your phone and a reason to go somewhere.", shot: shots.knotlessJoy, wide: false, field: true },
];

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useGsap(ref, ({ gsap, root }) => {
    const layers = gsap.utils.toArray<HTMLElement>(".stage");
    const marks = gsap.utils.toArray<HTMLElement>("[data-mark]");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root.querySelector(".stages"),
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (st) => {
          const now = Math.min(3, Math.floor(st.progress * 4 + 0.12));
          marks.forEach((m, i) => m.toggleAttribute("data-now", i === now));
          // The clock runs while a stage parts open, then rests on its time.
          const at = st.progress * 4;
          const i = Math.max(0, Math.min(2, Math.floor(at - 0.55)));
          const k = Math.max(0, Math.min(1, (at - i - 0.55) / 0.5));
          const [a, b] = [minutes(stages[i].time), minutes(stages[i + 1].time)];
          if (clock.current) clock.current.textContent = asTime(Math.round(a + (b - a) * k));
        },
      },
    });
    layers.forEach((layer, i) => {
      if (i === 0) return;
      const copy = layer.querySelector(".stage-copy");
      tl.to(layers[i - 1].querySelector(".stage-copy"), { opacity: 0, y: -40, duration: 0.18 }, i - 0.45)
        .fromTo(layer, { clipPath: "inset(0% 50%)" }, { clipPath: "inset(0% 0%)", duration: 0.5, ease: "power1.inOut" }, i - 0.4)
        .fromTo(layer.querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 0.9 }, i - 0.4)
        .fromTo(copy, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, i - 0.08);
    });
    tl.to({}, { duration: 0.35 }, 3.65);
    gsap.fromTo("[data-thread]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.querySelector(".stages"), start: "top top", end: "bottom bottom", scrub: true } });
  });

  const jump = (i: number) => {
    const el = ref.current?.querySelector<HTMLElement>(".stages");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((el.offsetHeight - window.innerHeight) * (i + 0.35)) / 4);
  };

  return (
    <section ref={ref} id="experience" data-tone-zone="dark" className="bg-espresso text-ivory" aria-labelledby="experience-title">
      <div className="shell">
        <SectionLabel n="04" aside="One appointment">The MUSA experience</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
      </div>
      <div className="shell grid gap-8 pb-[clamp(3.5rem,7vw,7rem)] pt-5 lg:grid-cols-12 lg:items-end">
        <Lines id="experience-title" className="display display-xl lg:col-span-9" lines={["A day that", "belongs to you."]} />
        <p data-rise className="max-w-[20rem] lg:col-span-3">One appointment for knotless braids, from the door to the mirror. Times are illustrative.</p>
      </div>

      <div className="stages">
        <div className="stages-pin">
          <div className="stage-frame">
          {stages.map((s, i) => (
            <article key={s.name} className={`stage flex items-end ${"field" in s ? "stage-field" : ""}`}>
              <div className="stage-photo absolute inset-0 overflow-hidden">
                <Image src={s.shot.src} alt={s.shot.alt} fill sizes={s.wide ? "(min-width: 768px) 100vw, 210vw" : "(min-width: 768px) 60vw, 100vw"} quality={55} className="object-cover" style={{ objectPosition: s.shot.at }} />
              </div>
              <div aria-hidden="true" className="stage-shade absolute inset-0 bg-linear-to-t from-umber/90 via-umber/35 to-umber/30" />
              <div className="stage-copy shell relative w-full pb-8 md:w-auto md:max-w-[46rem] md:pb-12">
                <p className="label mb-5">{i + 1} · {s.name}<span className="stage-time"> · {s.time}</span></p>
                <h3 className={`display display-xl ${"field" in s ? "md:text-[7.4vw]" : ""}`}>{s.title[0]}<br />{s.title[1]}</h3>
                <p className={`lede mt-6 max-w-[25rem] ${"field" in s ? "md:max-w-[min(25rem,28vw)]" : ""}`}>{s.text}</p>
              </div>
            </article>
          ))}
            <p className="stage-clock" aria-hidden="true"><span ref={clock}>09:00</span></p>
          </div>
          <div className="stage-nav shell relative grid-cols-4 gap-x-4 bg-espresso">
            <div className="col-span-4 h-px bg-ivory/30"><div data-thread className="h-full origin-left scale-x-0 bg-ivory" /></div>
            {stages.map((s, i) => (
              <button
                key={s.name}
                type="button"
                data-mark
                data-now={i === 0 ? "" : undefined}
                onClick={() => jump(i)}
                className="self-start pt-3 text-left opacity-60 transition-opacity duration-500 hover:opacity-100 data-now:opacity-100"
              >
                <span className="block text-[clamp(1.15rem,2.5vw,2.4rem)] font-light leading-none tracking-[-0.045em] tabular-nums">{s.time}</span>
                <span className="label mt-2.5 block max-sm:hyphens-auto max-sm:text-[0.625rem]">{s.name.replace("The final", "Final")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
