"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { whatsappLink } from "@/content/site";

/**
 * Back to top and WhatsApp. They arrive once the opening photograph has gone,
 * and WhatsApp steps aside for the enquiry form and footer, which offer it too.
 */
export function Dock() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      setNear(onScreen.size > 0);
    });
    document
      .querySelectorAll("#enquiry, body > footer")
      .forEach((element) => observer.observe(element));

    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.95);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  // The home page is long. Skip most of it and glide only the last screen.
  const toTop = () => {
    window.scrollTo({
      top: Math.min(window.scrollY, window.innerHeight * 1.2),
      behavior: "instant",
    });
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  const state = (visible: boolean) =>
    visible ? "visible opacity-100" : "invisible translate-y-6 opacity-0";

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-30 flex items-center gap-2 sm:right-6 sm:bottom-6">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        inert={!past || near}
        className={`pointer-events-auto flex h-12 items-center gap-2.5 bg-ivory px-4 font-semibold text-forest shadow-[0_6px_30px_rgb(27_46_39/0.22)] transition-[translate,opacity,visibility,background-color] duration-700 ease-settle hover:bg-white ${state(past && !near)}`}
      >
        <WhatsAppIcon className="size-5" />
        Talk to us
      </a>
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        inert={!past}
        className={`pointer-events-auto grid size-12 place-items-center bg-forest-deep text-ivory shadow-[inset_0_0_0_1px_rgb(167_178_160/0.5)] transition-[translate,opacity,visibility,background-color] duration-700 ease-settle hover:bg-earth-deep ${state(past)}`}
      >
        <ArrowUp aria-hidden="true" strokeWidth={1.5} className="size-5" />
      </button>
    </div>
  );
}
