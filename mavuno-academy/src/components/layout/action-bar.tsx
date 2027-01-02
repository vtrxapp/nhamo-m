"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BackToTop } from "@/components/layout/back-to-top";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { whatsappLink } from "@/content/site";

/**
 * Phones only, apart from the back to top button. Keeps the two enquiry routes
 * in reach once the hero has gone, and steps aside for the form, the contact
 * section and the footer. The button rides above the bar when it is showing.
 */
export function ActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hideNear = [
      ...document.querySelectorAll("#enquiry, #contact, body > footer"),
    ];
    const near = new Set<Element>();
    let past = false;
    const update = () => setVisible(past && near.size === 0);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) near.add(entry.target);
        else near.delete(entry.target);
      }
      update();
    });
    hideNear.forEach((element) => observer.observe(element));

    const onScroll = () => {
      past = window.scrollY > window.innerHeight * 0.9;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <BackToTop raised={visible} />
      <div
        inert={!visible}
        className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-green text-white transition-[translate,visibility] duration-500 ease-out-soft md:hidden ${
          visible ? "visible translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <Link
          href="/#enquiry"
          className="flex min-h-14 items-center justify-center bg-gold font-semibold text-green-deep"
        >
          Enquire Now
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-14 items-center justify-center gap-2.5 font-semibold"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
