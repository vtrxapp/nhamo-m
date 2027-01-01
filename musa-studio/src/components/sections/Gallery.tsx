"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { BookLink } from "@/components/ui/BookLink";
import { Axis } from "@/components/ui/Axis";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { categories, looks, type Category } from "@/data/gallery";
import { services } from "@/data/services";
import { lockScroll, withTransition } from "@/lib/motion";

const FIRST = 12;

export function Gallery() {
  const [filter, setFilter] = useState<Category>("All");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [shared, setShared] = useState<string | null>(null);
  const box = useRef<HTMLDialogElement>(null);

  const matching = filter === "All" ? looks : looks.filter((l) => l.category === filter);
  const shown = filter === "All" && !all ? matching.slice(0, FIRST) : matching;
  const look = open === null ? null : shown[open];

  const choose = (c: Category) => withTransition(() => flushSync(() => setFilter(c)));

  /* The thumbnail itself grows into the full view, then shrinks home again. */
  const expand = (i: number) => {
    flushSync(() => setShared(shown[i].id));
    withTransition(() => {
      flushSync(() => {
        setShared(null);
        setOpen(i);
      });
      box.current?.showModal();
      lockScroll(true);
    });
  };
  const dismiss = () => {
    const id = look?.id ?? null;
    withTransition(() => {
      box.current?.close();
      lockScroll(false);
      flushSync(() => {
        setOpen(null);
        setShared(id);
      });
    }).finally(() => setShared(null));
  };
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + shown.length) % shown.length));

  return (
    <section id="gallery" data-tone-zone="light" className="bg-ivory pb-[var(--band)]" aria-labelledby="gallery-title">
      <div className="shell">
        <SectionLabel n="05" aside="Select a look to open it">Gallery</SectionLabel>
        <Axis className="h-[clamp(4rem,8vw,8rem)]" />
        <div className="pt-5">
          <Lines id="gallery-title" className="display display-xl" lines={["Worn by you,", <span key="e" className="opacity-60">not by us.</span>]} />
        </div>

        <div role="group" aria-label="Filter looks by style" className="-mx-[var(--gutter)] mt-10 flex gap-x-6 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => choose(c)}
              className="min-h-11 shrink-0 border-b border-transparent text-[1.0625rem] opacity-70 transition-opacity hover:opacity-100 aria-pressed:border-msasa aria-pressed:font-semibold aria-pressed:text-msasa aria-pressed:opacity-100"
            >
              {c}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{matching.length} looks in {filter}</p>

        <ul className="wall mt-10 md:mt-14" data-filtered={filter === "All" ? undefined : ""}>
          {shown.map((l, i) => (
            <li key={l.id}>
              <button type="button" data-cursor="Open" onClick={() => expand(i)} className="group block w-full text-left" aria-label={`Open ${l.title}, ${l.category}`}>
                <div style={{ viewTransitionName: shared === l.id ? "look" : undefined } as CSSProperties}>
                  <Photo shot={l.shot} sizes={`(min-width: 768px) ${[42, 25, 33, 25, 42, 25][i % 6]}vw, ${i % 5 === 0 ? 92 : 45}vw`} quality={55} />
                </div>
                <span className="relative mt-3 flex flex-wrap items-baseline justify-between gap-x-4 pt-2">
                  <i aria-hidden="true" className="tag-line absolute inset-x-0 top-0 h-px bg-msasa" />
                  <span className="font-serif text-[1.35rem] leading-tight">{l.title}</span>
                  <span className="label opacity-80">{l.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {filter === "All" && !all ? (
          <div className="mt-16 text-center">
            <button type="button" className="btn" onClick={() => setAll(true)}>Show {looks.length - FIRST} more looks</button>
          </div>
        ) : null}
      </div>

      <dialog
        ref={box}
        aria-label={look ? `${look.title}, ${look.category}` : "Look"}
        className="lightbox fixed inset-0 h-dvh w-full bg-espresso text-ivory"
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {look ? (
          <div className="grid h-full grid-rows-[1fr_auto] md:grid-cols-[1fr_minmax(18rem,26rem)] md:grid-rows-1">
            <div className="relative min-h-0 md:m-8" style={{ viewTransitionName: "look" } as CSSProperties}>
              <Image key={look.id} src={look.shot.src} alt={look.shot.alt} fill sizes="(min-width: 768px) 64vw, 100vw" quality={68} placeholder="blur" className="object-cover md:object-contain" style={{ objectPosition: look.shot.at }} />
            </div>
            <div className="flex flex-col justify-between gap-5 p-[var(--gutter)] pb-7 md:py-8 md:pl-0">
              <button type="button" onClick={dismiss} className="min-h-11 self-end font-semibold max-md:absolute max-md:right-4 max-md:top-4 max-md:rounded-full max-md:bg-espresso/85 max-md:px-5">Close</button>
              <div>
                <p className="note opacity-75">{look.category}</p>
                <h3 className="display display-md mt-2">{look.title}</h3>
                <p className="mt-4 hidden max-w-[22rem] opacity-85 md:block">{look.shot.alt}.</p>
                <BookLink service={look.service} onClick={dismiss} className="btn btn-ivory mt-6">
                  Book {services.find((s) => s.id === look.service)?.name.toLowerCase()}
                </BookLink>
              </div>
              <div className="flex items-center gap-6 font-semibold">
                <button type="button" onClick={() => step(-1)} className="rule-link min-h-11">Previous</button>
                <button type="button" onClick={() => step(1)} className="rule-link min-h-11">Next</button>
                <span className="note ml-auto tabular-nums opacity-75">{(open ?? 0) + 1} of {shown.length}</span>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
