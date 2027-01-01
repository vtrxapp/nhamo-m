"use client";

import { useRef, type CSSProperties } from "react";
import { BookLink } from "@/components/ui/BookLink";
import { PlaitMark } from "@/components/ui/Plait";
import { contact, nav, whatsapp } from "@/data/site";
import { lockScroll } from "@/lib/motion";

function Logo() {
  return (
    <a href="#top" className="flex min-h-11 items-center gap-2.5 font-serif text-[1.45rem] leading-none tracking-[-0.01em]" aria-label="MUSA STUDIO, back to top">
      <PlaitMark className="h-7 w-auto" />
      <span>MUSA STUDIO</span>
    </a>
  );
}

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const open = () => {
    menu.current?.showModal();
    lockScroll(true);
  };
  const close = () => menu.current?.close();

  return (
    <header className="site-head fixed inset-x-0 top-0 z-50">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-9 text-[0.9375rem] font-medium">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="quiet-link inline-block py-2">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <BookLink className="btn !min-h-11 !px-4 !py-2 text-sm sm:!px-5">
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book an appointment</span>
          </BookLink>
          <button type="button" onClick={open} aria-haspopup="dialog" className="min-h-11 pl-3 text-[0.9375rem] font-semibold lg:hidden">
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        className="menu fixed inset-0 h-dvh w-full overflow-hidden bg-transparent text-ivory"
        aria-label="Menu"
        onClose={() => lockScroll(false)}
      >
        <i className="menu-half absolute inset-y-0 left-0 w-[50.2%] bg-espresso" aria-hidden="true" />
        <i className="menu-half absolute inset-y-0 right-0 w-[50.2%] bg-espresso" aria-hidden="true" />
        <div className="shell relative flex h-full flex-col overflow-y-auto">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <span className="flex items-center gap-2.5 font-serif text-[1.45rem] leading-none">
              <PlaitMark className="h-7 w-auto" />
              MUSA STUDIO
            </span>
            <button type="button" onClick={close} className="min-h-11 pl-4 text-[0.9375rem] font-semibold">Close</button>
          </div>
          <ul className="my-auto py-6">
            {nav.map((l, i) => (
              <li key={l.href} className="menu-item" style={{ "--i": i } as CSSProperties}>
                <a href={l.href} onClick={close} className="display block py-2.5 text-[clamp(2.7rem,13vw,4.5rem)]">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="menu-item grid gap-5 pb-8" style={{ "--i": 6 } as CSSProperties}>
            <BookLink onClick={close} className="btn btn-ivory w-full">Book an appointment</BookLink>
            <div className="note flex justify-between">
              <a className="rule-link" href={whatsapp("Hello MUSA STUDIO, I have a question about my hair.")} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
              <a className="rule-link" href={contact.instagramHref} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
