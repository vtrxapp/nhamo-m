"use client";

import { useState } from "react";
import type { Photo as PhotoType } from "@/content/home";
import { Photo } from "./photo";

/** Tracks the current and outgoing image so one can wipe over the other. */
export function useStage(count: number) {
  const [state, setState] = useState<{
    index: number;
    previous: number | null;
  }>({ index: 0, previous: null });
  const go = (next: number) =>
    setState(({ index, previous }) => {
      const target = (next + count) % count;
      return target === index
        ? { index, previous }
        : { index: target, previous: index };
    });
  return { ...state, go };
}

/**
 * A stack of full-bleed photographs. Only the current, outgoing and (when
 * `preloadNext` is on) upcoming images are mounted, so nothing else downloads.
 */
export function Stage({
  photos,
  index,
  previous,
  sizes,
  preloadNext = false,
  firstIsHero = false,
  onFirstLoad,
}: {
  photos: (PhotoType & { frame?: string })[];
  index: number;
  previous: number | null;
  sizes: string;
  preloadNext?: boolean;
  firstIsHero?: boolean;
  onFirstLoad?: () => void;
}) {
  const next = (index + 1) % photos.length;
  return photos.map((photo, i) => {
    const state =
      i === index ? "active" : i === previous ? "previous" : "waiting";
    if (state === "waiting" && !(preloadNext && i === next)) return null;
    const hero = firstIsHero && i === 0;
    return (
      <div
        key={photo.src.src}
        className="stage-layer"
        data-state={state}
        data-animate={previous !== null}
        aria-hidden={state !== "active"}
      >
        <div
          className={`absolute inset-x-0 bottom-0 ${photo.frame ?? "top-0"}`}
        >
          <Photo
            photo={photo}
            sizes={sizes}
            {...(hero
              ? { preload: true, fetchPriority: "high", onLoad: onFirstLoad }
              : { loading: preloadNext ? ("eager" as const) : undefined })}
          />
        </div>
      </div>
    );
  });
}
