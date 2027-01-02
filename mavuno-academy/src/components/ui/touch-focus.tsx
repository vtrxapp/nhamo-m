"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Phones and tablets have no hover, so photographs, arrows and underlines
 * would sit still there. On touch screens this marks whichever item is passing
 * the middle of the screen, and globals.css gives it the same movement.
 */
export function TouchFocus() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;

    const items = new Set(
      [...document.querySelectorAll("main .zoom, main .link-line")].map(
        (element) => element.closest("a, button, figure") ?? element,
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-in-focus", isIntersecting);
        }
      },
      { rootMargin: "-32% 0px -32% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
