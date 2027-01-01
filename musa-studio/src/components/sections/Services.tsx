"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BookLink } from "@/components/ui/BookLink";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";

export function Services() {
  const [{ on, was }, set] = useState({ on: 0, was: -1 });
  const show = (i: number) => set((s) => (s.on === i ? s : { on: i, was: s.on }));
  const list = useRef<HTMLOListElement>(null);

  /* Scrolling turns the pages too, so the photographs never wait for a hover. */
  useEffect(() => {
    if (!list.current || !window.matchMedia("(min-width: 64rem)").matches) return;
    const rows = Array.from(list.current.children);
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(rows.indexOf(e.target))),
      { rootMargin: "-46% 0px -52% 0px" },
    );
    rows.forEach((r) => seen.observe(r));
    return () => seen.disconnect();
  }, []);

  return (
    <section id="services" data-tone-zone="light" className="bg-sand pb-[var(--band)]" aria-labelledby="services-title">
      <div className="shell">
        <SectionLabel n="03" aside="Illustrative prices in USD">Services</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <div className="grid items-end pt-5 gap-8 lg:grid-cols-12">
          <Lines id="services-title" className="display display-lg lg:col-span-8" lines={["Ten services.", "None of them rushed."]} />
          <p data-rise className="max-w-[22rem] lg:col-span-4 lg:justify-self-end">
            Prices and times below are fictional, written for this demonstration. In the finished site they would be the studio&rsquo;s own.
          </p>
        </div>

        <div className="mt-[clamp(3rem,5vw,5rem)] grid gap-x-8 lg:grid-cols-12">
          {/* Desktop: a fixed frame that parts to each style as you move down the list */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[5.5rem] h-[min(44rem,calc(100svh-7.5rem))] overflow-hidden bg-champagne">
              {services.map((s, i) => (
                <div key={s.id} className={`svc-shot ${i === on ? "on" : i === was ? "was" : ""}`} aria-hidden={i !== on}>
                  <div>
                    <Image src={s.shot.src} alt={s.shot.alt} fill sizes="(min-width: 1024px) 40vw, 1px" quality={68} className="object-cover" style={{ objectPosition: s.shot.at }} />
                  </div>
                </div>
              ))}
              <p className="note absolute bottom-4 left-4 z-10 bg-ivory px-3 py-1.5 font-semibold tabular-nums">
                {String(on + 1).padStart(2, "0")} of {services.length}
              </p>
            </div>
          </div>

          <ol ref={list} className="svc-list lg:col-span-7">
            {services.map((s, i) => (
              <li
                key={s.id}
                onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
                onFocus={() => show(i)}
                className={`svc grid grid-cols-[6.5rem_1fr] gap-x-5 border-b border-espresso/45 py-6 first:border-t lg:grid-cols-[1fr_auto] lg:gap-x-8 lg:py-7 ${i === on ? "on" : ""}`}
              >
                <div className="relative row-span-2 aspect-[3/4] self-start overflow-hidden lg:hidden">
                  <Image src={s.shot.src} alt={s.shot.alt} fill sizes="(min-width: 1024px) 1px, 104px" quality={55} className="object-cover" style={{ objectPosition: s.shot.at }} />
                </div>
                <div>
                  <h3 className="svc-name display text-[clamp(1.95rem,3.6vw,3.5rem)] !leading-[0.95]">{s.name}</h3>
                  <p className="mt-3 max-w-[27rem] text-[0.9375rem] leading-relaxed">{s.blurb}</p>
                </div>
                <div className="col-start-2 mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 lg:mt-0 lg:flex-col lg:items-end lg:text-right">
                  <p className="flex items-baseline gap-2 lg:items-end lg:gap-3">
                    <span className="label lg:pb-1 lg:text-right">From<span className="max-lg:hidden"><br />USD</span></span>
                    <span className="text-[1.9rem] font-light leading-[0.8] tracking-[-0.06em] tabular-nums lg:text-[clamp(3.4rem,5.2vw,5.4rem)]"><span className="lg:hidden">$</span>{s.from}</span>
                  </p>
                  <p className="label opacity-80 lg:mt-3">{s.time}</p>
                  <i aria-hidden="true" className="basis-full lg:hidden" />
                  <BookLink service={s.id} label={`Book ${s.name}`} className="rule-link label py-2 lg:mt-3">Book</BookLink>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
