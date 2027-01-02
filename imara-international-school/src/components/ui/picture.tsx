import Image from "next/image";
import type { Photo } from "@/content/photos";
import { Drift, Shutters } from "./motion";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  /** Loads at once, for the first picture on a page. */
  eager?: boolean;
  /** Decorative: the text beside it already says what it shows. */
  decorative?: boolean;
  quality?: 60 | 75;
};

/** A photograph that fills its (positioned) parent. */
export function Fill({
  photo,
  sizes,
  className = "",
  eager,
  decorative,
  quality = 60,
}: Props) {
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      quality={quality}
      placeholder="blur"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.focus }}
    />
  );
}

/** The standard photograph: shutters open, then it drifts with the scroll. */
export function Picture({
  className = "",
  delay,
  still,
  ...photo
}: Props & {
  /** Sizing classes for the frame, e.g. an aspect ratio. */
  className?: string;
  delay?: number;
  /** No drift, for small pictures. */
  still?: boolean;
}) {
  return (
    <Shutters className={className} delay={delay}>
      <div className="breathe absolute inset-0 overflow-hidden">
        {still ? (
          <Fill {...photo} className="" />
        ) : (
          <Drift className="absolute inset-0">
            <Fill {...photo} className="" />
          </Drift>
        )}
      </div>
    </Shutters>
  );
}
