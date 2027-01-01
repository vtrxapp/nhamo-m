import Image from "next/image";
import type { CSSProperties } from "react";
import { BookLink } from "@/components/ui/BookLink";
import { Lines } from "@/components/ui/Lines";
import { Wordmark } from "@/components/ui/Wordmark";
import { shots } from "@/data/images";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  const { src, alt } = shots.cornrowGold;
  return (
    <section id="top" data-tone-zone="dark" className="hero relative h-svh min-h-[41rem] overflow-hidden bg-[#1e180e] text-ivory">
      <div className="hero-photo absolute inset-x-0 top-5 h-[min(68svh,150vw)] md:inset-y-0 md:left-[56%] md:right-auto md:h-auto md:w-[min(56%,74svh)] md:-translate-x-1/2">
        <div className="absolute inset-0 md:-bottom-[10%]" data-hero-drift>
          <Image src={src} alt={alt} fill preload sizes="(min-width: 768px) 48vw, 100vw" quality={68} className="object-cover object-[50%_0%]" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[66%] bg-linear-to-t from-[#1e180e] from-45% via-[#1e180e]/70 via-72% to-transparent md:h-[42%] md:from-10% md:via-[#1e180e]/45 md:via-50%" />

      <div className="shell relative flex h-full flex-col pb-5 max-md:justify-end md:pt-[clamp(6rem,13svh,8rem)]">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6" data-hero-type>
            <Lines as="h1" bare lines={["Your hair.", "Your expression."]} className="display text-[clamp(3.3rem,min(6.9vw,13svh),8rem)]" />
          </div>
          <div className="md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10">
            <p data-h style={d(0.5)} className="lede max-w-[22rem]">Thoughtful styling. Exceptional care. Beauty that feels like you.</p>
            <div data-h style={d(0.62)} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-7 md:flex-col md:items-start">
              <BookLink className="btn btn-ivory whitespace-nowrap">Book an appointment</BookLink>
              <a href="#services" className="rule-link label">See prices</a>
            </div>
          </div>
        </div>

        <div data-h style={d(0.85)} className="hero-place label mb-4 mt-7 flex items-end justify-between md:mt-auto">
          <p>Harare, Zimbabwe<br /><span className="opacity-70">17.8° S, 31.0° E</span></p>
          <p className="flex items-end gap-3 text-right">Scroll<i className="scroll-thread max-md:hidden" aria-hidden="true" /></p>
        </div>
        <Wordmark draw className="block h-auto w-full" />
      </div>
    </section>
  );
}
