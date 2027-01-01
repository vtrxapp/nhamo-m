import Image from "next/image";
import type { Photo as PhotoType } from "@/content/home";

/**
 * For full-bleed frames. On phones these are tall, so the photograph is scaled
 * to the height and needs more pixels than the screen is wide.
 */
export const FULL_BLEED = "(max-width: 767px) 170vw, 100vw";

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
