"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Picture } from "@/components/ui/picture";
import { gallery } from "@/content/school";

/** Where each photograph hangs. Repeats if the school adds more. */
const hang = [
  "col-span-2 lg:col-span-9 lg:-ml-[var(--spacing-gutter)]",
  "col-span-1 lg:col-span-3 lg:self-end",
  "col-span-1 max-lg:mt-10 lg:col-span-4 lg:col-start-2",
  "col-span-2 lg:col-span-7 lg:col-start-6 lg:mt-28",
  "col-span-1 lg:col-span-4",
  "col-span-2 max-lg:order-none lg:col-span-7 lg:col-start-6 lg:self-end lg:-mr-[var(--spacing-gutter)]",
  "col-span-1 lg:col-span-4 lg:col-start-3",
  "col-span-1 max-lg:mt-10 lg:col-span-5 lg:col-start-8 lg:mt-24",
  "col-span-2 max-lg:mr-[18%] lg:col-span-4 lg:col-start-1",
  "col-span-2 lg:col-span-8 lg:col-start-5 lg:self-end",
  "col-span-1 lg:col-span-3 lg:col-start-2",
  "col-span-1 max-lg:mt-10 lg:col-span-4 lg:col-start-5 lg:mt-20",
  "col-span-1 lg:col-span-3 lg:col-start-10",
  "col-span-1 max-lg:mt-10 lg:col-span-4 lg:col-start-1",
  "col-span-2 lg:col-span-8 lg:col-start-5 lg:self-end lg:-mr-[var(--spacing-gutter)]",
];
const ratio = {
  wide: "aspect-[16/10]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
};

export function CampusGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const [from, setFrom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);

  const open = (i: number) => {
    setFrom(1);
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = useCallback((step: 1 | -1) => {
    setFrom(step);
    setIndex((i) =>
      i === null ? i : (i + step + gallery.length) % gallery.length,
    );
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };
  const onPointerUp = (event: PointerEvent) => {
    if (swipe.current === null) return;
    const distance = event.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(distance) > 48) go(distance < 0 ? 1 : -1);
  };

  const item = index === null ? null : gallery[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-12 px-gutter lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
        {gallery.map((entry, i) => (
          <li key={entry.caption} className={hang[i % hang.length]}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`View full screen: ${entry.caption}`}
              className="group/look block w-full cursor-zoom-in text-left"
            >
              <Picture
                photo={entry.photo}
                sizes={
                  entry.shape === "wide"
                    ? "(min-width: 1024px) 66vw, 100vw"
                    : "(min-width: 1024px) 32vw, 50vw"
                }
                className={ratio[entry.shape]}
                still={entry.shape === "square"}
              />
              <span
                className={`text-quiet mt-3 block ${
                  hang[i % hang.length].includes("lg:-ml") ? "lg:pl-gutter" : ""
                }`}
              >
                <span className="rule-link-quiet">{entry.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Campus gallery"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-forest-deep text-ivory"
      >
        {item && index !== null && (
          <div className="flex h-full flex-col">
            <div
              className="relative min-h-0 flex-1 touch-pan-y overflow-hidden select-none"
              onPointerDown={(event) => (swipe.current = event.clientX)}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipe.current = null)}
            >
              <div
                key={index}
                className="lightbox-photo absolute inset-0 sm:inset-x-gutter sm:top-8"
                style={{ "--from": from } as CSSProperties}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  fill
                  sizes="100vw"
                  quality={75}
                  placeholder="blur"
                  loading="eager"
                  draggable={false}
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 px-gutter py-4 sm:py-6">
              <p aria-live="polite" className="type-sm leading-tight">
                {item.caption}
                <span className="text-quiet block font-sans font-normal text-sage tabular-nums">
                  {index + 1} of {gallery.length}
                </span>
              </p>
              <div className="flex gap-2">
                <LightboxButton
                  label="Previous photograph"
                  onClick={() => go(-1)}
                >
                  <ArrowLeft strokeWidth={1.5} className="size-5" />
                </LightboxButton>
                <LightboxButton label="Next photograph" onClick={() => go(1)}>
                  <ArrowRight strokeWidth={1.5} className="size-5" />
                </LightboxButton>
                <LightboxButton
                  label="Close"
                  onClick={() => dialog.current?.close()}
                >
                  <X strokeWidth={1.5} className="size-5" />
                </LightboxButton>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function LightboxButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-12 place-items-center shadow-[inset_0_0_0_1px_rgb(167_178_160/0.5)] transition-colors duration-500 hover:bg-ivory hover:text-forest"
    >
      {children}
    </button>
  );
}
