"use client";

import { useState } from "react";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { shots } from "@/data/images";
import { voices } from "@/data/people";

export function Voices() {
  const [i, setI] = useState(0);
  const go = (by: number) => setI((n) => (n + by + voices.length) % voices.length);
  const v = voices[i];
  return (
    <section data-tone-zone="dark" className="bg-[#1d1716] text-ivory" aria-labelledby="voices-title">
      <div className="grid lg:min-h-svh lg:grid-cols-12">
        <div className="max-lg:order-2 lg:col-span-4">
          <Photo shot={shots.braidsMono} drift sizes="(min-width: 1024px) 34vw, 100vw" className="aspect-[4/5] w-full lg:aspect-auto lg:h-full" />
        </div>
        <div className="shell flex flex-col justify-between gap-14 py-[clamp(4rem,7vw,7rem)] lg:col-span-8 lg:pl-[clamp(2rem,6vw,7rem)]">
          <div className="label flex justify-between gap-6">
            <h2 id="voices-title"><span className="tabular-nums">08 / 10</span><span className="mx-2">·</span>Client love</h2>
            <span className="text-right">Fictional samples</span>
          </div>
          <figure aria-live="polite" className="min-h-[18rem] sm:min-h-[24rem] lg:min-h-0">
            <blockquote key={i} className="voice">
              <Lines as="p" bare className="display text-[clamp(2.5rem,6.3vw,7rem)] !leading-[0.96]" lines={v.lines} />
            </blockquote>
            <figcaption className="mt-8 opacity-85">{v.who}</figcaption>
          </figure>
          <div className="flex items-center gap-7 font-semibold">
            <button type="button" className="rule-link min-h-11" onClick={() => go(-1)}>Previous</button>
            <button type="button" className="rule-link min-h-11" onClick={() => go(1)}>Next</button>
            <span className="note ml-auto tabular-nums opacity-80">{i + 1} of {voices.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
