"use client";

import { useEffect, useState } from "react";

/** Appears once the visitor is well down the page. */
export function BackToTop({ raised }: { raised: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The home page is long. Skip most of it and glide only the last screen, so
  // the trip is quick from anywhere.
  const toTop = () => {
    window.scrollTo({
      top: Math.min(window.scrollY, window.innerHeight * 1.2),
      behavior: "instant",
    });
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      inert={!visible}
      className={`back-to-top fixed right-3 bottom-4 z-30 grid size-12 place-items-center bg-green-deep text-gold shadow-[inset_0_0_0_1px_var(--color-gold)] transition-[translate,opacity,visibility,background-color,color] duration-500 ease-out-soft hover:bg-gold hover:text-green-deep active:bg-gold active:text-green-deep ${
        visible ? "visible opacity-100" : "invisible translate-y-6 opacity-0"
      } ${visible && raised ? "max-md:-translate-y-14" : ""}`}
    >
      {/* The chevrons of the frieze, pointing up. */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="size-6"
        aria-hidden="true"
      >
        <path d="m5 12.5 7-6 7 6" />
        <path d="m5 18.5 7-6 7 6" />
      </svg>
    </button>
  );
}
