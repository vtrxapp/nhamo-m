"use client";

import { useEffect } from "react";
import { loadGsap, motionAllowed, setLenis } from "@/lib/motion";

const REVEAL = "[data-lines], [data-rise], [data-part], [data-axis]";

/**
 * Page-wide behaviour: one-shot reveals, header tone, scroll progress,
 * smooth wheel scrolling on desktop and light parallax.
 */
export function MotionRoot() {
  useEffect(() => {
    const html = document.documentElement;
    const cleanups: Array<() => void> = [];

    /* Header tone, header visibility and the plait */
    const toned = Array.from(document.querySelectorAll<HTMLElement>("[data-tone-zone]"));
    const plait = document.querySelector<HTMLElement>(".plait");
    let last = window.scrollY;
    let queued = false;
    const read = () => {
      queued = false;
      const y = window.scrollY;
      const zone = toned.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 36 && r.bottom > 36;
      });
      if (zone) html.dataset.tone = zone.dataset.toneZone;
      html.dataset.scrolled = String(y > window.innerHeight * 0.6);
      if (Math.abs(y - last) > 6) {
        html.dataset.nav = y > last && y > window.innerHeight * 0.5 ? "hidden" : "shown";
        last = y;
      }
      const max = html.scrollHeight - window.innerHeight;
      // The last reveals sit below the trigger line, so the end of the page opens them.
      if (max - y < 80) document.querySelectorAll(REVEAL).forEach((el) => el.classList.add("in"));
      plait?.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : "0");
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    /* A small label that trails the pointer over anything marked data-cursor */
    const tag = document.querySelector<HTMLElement>(".cursor-tag");
    if (tag && window.matchMedia("(pointer: fine)").matches) {
      const onMove = (e: PointerEvent) => {
        const text = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor : undefined;
        tag.classList.toggle("on", Boolean(text));
        if (!text) return;
        tag.textContent = text;
        tag.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));
    }

    if (!motionAllowed()) return () => cleanups.forEach((fn) => fn());

    /* One-shot reveals, including anything React mounts later */
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.classList.add("in");
          seen.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    const watch = (node: ParentNode) => node.querySelectorAll(REVEAL).forEach((el) => seen.observe(el));
    watch(document);
    const added = new MutationObserver((list) =>
      list.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches(REVEAL)) seen.observe(n);
          watch(n);
        }),
      ),
    );
    added.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => seen.disconnect(), () => added.disconnect());

    /* Desktop only: eased wheel and parallax. Touch keeps native scrolling. */
    let dead = false;
    if (window.matchMedia("(pointer: fine) and (min-width: 48rem)").matches) {
      Promise.all([loadGsap(), import("lenis")]).then(([{ gsap, ScrollTrigger }, { default: Lenis }]) => {
        if (dead) return;
        const lenis = new Lenis({ lerp: 0.11, anchors: true });
        setLenis(lenis);
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
            gsap.fromTo(
              el.querySelector(".drift"),
              { yPercent: -5 },
              { yPercent: 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
          });
          gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
            const by = Number(el.dataset.float);
            gsap.fromTo(el, { y: by }, { y: -by, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
          });
          const hero = document.querySelector(".hero");
          if (hero) {
            const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
            gsap.to("[data-hero-drift]", { yPercent: 14, ease: "none", scrollTrigger: st });
            gsap.to("[data-hero-type]", { yPercent: -18, ease: "none", scrollTrigger: st });
          }
        });
        cleanups.push(() => {
          ctx.revert();
          gsap.ticker.remove(tick);
          lenis.destroy();
          setLenis(null);
        });
      });
    }

    return () => {
      dead = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
