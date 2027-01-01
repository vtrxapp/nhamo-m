"use client";

import { useEffect, type RefObject } from "react";
import type Lenis from "lenis";

type Gsap = typeof import("gsap").gsap;
type Trigger = typeof import("gsap/ScrollTrigger").ScrollTrigger;

let loading: Promise<{ gsap: Gsap; ScrollTrigger: Trigger }> | null = null;

/** GSAP is fetched after first paint so it never competes with the hero image. */
export function loadGsap() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return loading;
}

export const motionAllowed = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("motion");

/** Run a scoped GSAP setup once the library is in; reverted on unmount. */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (tools: { gsap: Gsap; ScrollTrigger: Trigger; root: HTMLElement }) => void,
) {
  useEffect(() => {
    if (!motionAllowed() || !scope.current) return;
    const root = scope.current;
    let dead = false;
    let ctx: { revert: () => void } | undefined;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return;
      ctx = gsap.context(() => setup({ gsap, ScrollTrigger, root }), root);
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
    // Setup runs once per mount by design.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

let lenis: Lenis | null = null;
export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: motionAllowed() ? "smooth" : "auto" });
}

/** Hold the page still while a full-screen dialog is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/** Shared-element transitions where supported, an instant swap elsewhere. */
export function withTransition(update: () => void) {
  if (motionAllowed() && "startViewTransition" in document) {
    const t = document.startViewTransition(update);
    t.ready.catch(() => {});
    t.finished.catch(() => {});
    return t.finished;
  }
  update();
  return Promise.resolve();
}
