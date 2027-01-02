import Image from "next/image";
import type { Photo as PhotoType } from "@/content/home";

/**
 * For full-bleed frames. Tall phone crops could use more pixels than this, but
 * the difference hardly shows and doubles the download.
 */
export const FULL_BLEED = "100vw";

/** Fills its (positioned) parent. */
export function Photo({
  photo,
  sizes,
  className = "",
  ...rest
}: {
  photo: PhotoType;
  sizes: string;
  className?: string;
  preload?: boolean;
  fetchPriority?: "high";
  loading?: "eager";
  onLoad?: () => void;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      quality={60}
      placeholder="blur"
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.position }}
      {...rest}
    />
  );
}
