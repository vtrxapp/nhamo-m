"use client";

import Image from "next/image";
import { useState } from "react";
import { BookLink } from "@/components/ui/BookLink";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stylists } from "@/data/people";

export function Stylists() {
  const [on, setOn] = useState(0);
  return (
    <section id="stylists" data-tone-zone="dark" className="overflow-hidden bg-msasa pb-[var(--band)] text-ivory" aria-labelledby="stylists-title">
      <div className="shell">
        <SectionLabel n="06" aside="Fictional profiles">Meet your stylist</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <div className="grid items-end pt-5 gap-8 lg:grid-cols-12">
          <Lines id="stylists-title" className="display display-lg lg:col-span-8" lines={["Four pairs of hands.", "One will be yours."]} />
          <p data-rise className="max-w-[22rem] lg:col-span-4 lg:justify-self-end">You see the same person each time, so you never have to explain your hair twice.</p>
        </div>
      </div>

      <ul className="panels mt-[clamp(2.5rem,5vw,5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] scroll-px-[var(--gutter)] [scrollbar-width:none] lg:overflow-visible">
        {stylists.map((s, i) => (
          <li
            key={s.id}
            className={`panel relative flex w-[78vw] max-w-[24rem] shrink-0 snap-start flex-col lg:block lg:w-auto lg:max-w-none lg:overflow-hidden ${i === on ? "on" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
            onFocus={() => setOn(i)}
          >
            <div className="relative aspect-[3/4] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
              <Image src={s.shot.src} alt={s.shot.alt} fill sizes="(min-width: 1024px) 55vw, 78vw" quality={68} placeholder="blur" className="object-cover" style={{ objectPosition: s.shot.at }} />
              <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-t from-umber/85 via-umber/10 to-transparent lg:block" />
            </div>
            <button
              type="button"
              aria-pressed={i === on}
              aria-label={`Show ${s.name}, ${s.speciality}`}
              onClick={() => setOn(i)}
              tabIndex={i === on ? -1 : 0}
              className="panel-spine absolute inset-0 hidden items-end p-5 text-left lg:flex"
            >
              <span className="font-serif text-[2rem] leading-none">{s.name}</span>
            </button>
            <div className="panel-copy pt-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:w-[34rem] lg:max-w-full lg:p-9">
              <h3 className="display text-[clamp(2.6rem,5vw,5rem)]">{s.name}</h3>
              <p className="mt-2 font-semibold">{s.speciality}</p>
              <p className="mt-3 max-w-[26rem]">{s.intro}</p>
              <BookLink stylist={s.id} className="rule-link mt-4 font-semibold">Book with {s.name}</BookLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
