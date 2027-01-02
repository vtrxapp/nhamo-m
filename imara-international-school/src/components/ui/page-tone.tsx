"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Two things that watch the whole page:
 *
 * 1. The paper colour. Sections carry data-tone, and the page glides to the
 *    tone of whichever one crosses the middle of the screen. All tones are
 *    pale, so dark text stays readable throughout.
 * 2. Touch focus. Phones have no hover, so photographs and links would sit
 *    still there. Whatever passes mid-screen gets the same movement instead.
 */
export function PageTone() {
  const pathname = usePathname();

  useEffect(() => {
    const tones = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            document.body.dataset.tone = (target as HTMLElement).dataset.tone;
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    delete document.body.dataset.tone;
    document
      .querySelectorAll("main [data-tone]")
      .forEach((section) => tones.observe(section));

    let focus: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      focus = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            target.toggleAttribute("data-in-focus", isIntersecting);
          }
        },
        { rootMargin: "-30% 0px -30% 0px" },
      );
      document
        .querySelectorAll("main .breathe, main .rule-link-quiet")
        .forEach((element) =>
          focus?.observe(element.closest("a, button, figure") ?? element),
        );
    }
    return () => {
      tones.disconnect();
      focus?.disconnect();
    };
  }, [pathname]);

  return null;
}
