import Image from "next/image";
import type { CSSProperties } from "react";
import type { Shot } from "@/data/images";

type Props = {
  shot: Shot;
  sizes: string;
  className?: string;
  /** Slow vertical parallax inside the frame (desktop) */
  drift?: boolean;
  /** Skip the parting reveal */
  still?: boolean;
  delay?: number;
  quality?: 55 | 68;
};

/** A framed photograph that opens from a centre parting as it enters view. */
export function Photo({ shot, sizes, className = "", drift, still, delay, quality = 68 }: Props) {
  const img = (
    <Image src={shot.src} alt={shot.alt} fill sizes={sizes} quality={quality} placeholder="blur" style={{ objectPosition: shot.at }} />
  );
  return (
    <div
      className={`part ${className}`}
      data-part={still ? undefined : ""}
      data-drift={drift ? "" : undefined}
      style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}
    >
      <div className="part-in">{drift ? <div><div className="drift">{img}</div></div> : <div>{img}</div>}</div>
    </div>
  );
}
